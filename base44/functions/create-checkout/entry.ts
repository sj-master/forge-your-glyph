import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

const PLAN_CONFIG = {
  creator: { name: "GlyphForge Creator", price: "4.99", description: "500 AI generations, premium styles, no ads" },
  pro: { name: "GlyphForge Pro", price: "12.99", description: "Unlimited AI, logo exports, HD downloads" },
  business: { name: "GlyphForge Business", price: "49", description: "Brand generators, API access, commercial license" },
};

Deno.serve(async (req) => {
  try {
    const origin = req.headers.get('Origin') || '';
    const body = await req.json();
    const { plan } = body;

    if (!plan || !PLAN_CONFIG[plan]) {
      return Response.json({ error: 'Invalid plan. Choose: creator, pro, or business' }, { status: 400 });
    }

    const config = PLAN_CONFIG[plan];
    const apiKey = Deno.env.get("WIX_PAYMENTS_API_KEY");
    const siteId = Deno.env.get("WIX_PAYMENTS_SITE_ID");

    if (!apiKey || !siteId) {
      console.error("Missing WIX_PAYMENTS_API_KEY or WIX_PAYMENTS_SITE_ID");
      return Response.json({ error: 'Payment configuration missing' }, { status: 500 });
    }

    const postFlowUrl = origin ? `${origin}/pricing` : 'https://glyphforge.ai/pricing';
    const thankYouPageUrl = origin ? `${origin}/thank-you` : 'https://glyphforge.ai/thank-you';

    const checkoutBody = {
      cart: {
        items: [{
          name: config.name,
          quantity: 1,
          price: config.price,
          subscriptionInfo: {
            subscriptionSettings: {
              frequency: "MONTH",
            },
            title: config.name,
            description: config.description,
          },
        }],
      },
      callbackUrls: {
        postFlowUrl,
        thankYouPageUrl,
      },
    };

    const response = await fetch(
      "https://www.wixapis.com/payments/platform/v1/checkout-sessions/construct",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": apiKey,
          "wix-site-id": siteId,
        },
        body: JSON.stringify(checkoutBody),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Wix checkout error:", JSON.stringify(data));
      return Response.json({ error: data.message || 'Failed to create checkout session' }, { status: response.status });
    }

    const checkoutSession = data.checkoutSession;

    // Persist pending subscription record
    const base44 = createClientFromRequest(req);
    await base44.asServiceRole.entities.Subscription.create({
      checkout_id: checkoutSession.id,
      plan,
      status: "pending",
      price: config.price,
    });

    return Response.json({ redirectUrl: checkoutSession.redirectUrl });
  } catch (error) {
    console.error("Checkout error:", error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});