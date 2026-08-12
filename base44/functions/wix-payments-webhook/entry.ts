import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';
import jwt from 'npm:jsonwebtoken@9.0.2';

Deno.serve(async (req) => {
  try {
    const publicKey = Deno.env.get("WIX_PAYMENTS_WEBHOOK_PUBLIC_KEY");
    if (!publicKey) {
      console.error("Missing WIX_PAYMENTS_WEBHOOK_PUBLIC_KEY");
      return Response.json({ error: 'Webhook public key missing' }, { status: 500 });
    }

    const requestBody = await req.text();

    // Step 1: Verify JWT signature — fail closed
    const rawPayload = jwt.verify(requestBody, publicKey, { algorithms: ["RS256"] });

    // Step 2: Parse double-nested JSON
    const event = JSON.parse(rawPayload.data);
    const eventData = JSON.parse(event.data);

    const base44 = createClientFromRequest(req);

    if (event.eventType === "wix.ecom.v1.order_approved") {
      const order = eventData.actionEvent.body.order;
      const checkoutId = order.checkoutId;
      const buyerEmail = order.buyerInfo?.email || '';
      const totalAmount = order.priceSummary?.total?.amount || '';

      // Find the pending subscription by checkout_id
      const subscriptions = await base44.asServiceRole.entities.Subscription.filter({ checkout_id: checkoutId });

      for (const sub of subscriptions) {
        const updates = { status: "active" };
        if (buyerEmail) updates.buyer_email = buyerEmail;

        // Store subscription ID from line items
        for (const lineItem of (order.lineItems || [])) {
          if (lineItem.subscriptionInfo?.id) {
            updates.subscription_id = lineItem.subscriptionInfo.id;
            break;
          }
        }

        await base44.asServiceRole.entities.Subscription.update(sub.id, updates);
        console.log(`Subscription activated: checkout=${checkoutId}, plan=${sub.plan}`);
      }

      // Update or create UserProfile for the buyer
      if (buyerEmail) {
        const tierMap = { creator: "creator", pro: "pro", business: "business" };
        const plan = subscriptions[0]?.plan;
        if (plan && tierMap[plan]) {
          const limitMap = { creator: 500, pro: 99999, business: 99999 };
          const existing = await base44.asServiceRole.entities.UserProfile.filter({ buyer_email: buyerEmail });
          if (existing.length > 0) {
            await base44.asServiceRole.entities.UserProfile.update(existing[0].id, {
              subscription_tier: tierMap[plan],
              generations_limit: limitMap[plan],
              generations_used: 0,
              billing_cycle_start: new Date().toISOString(),
            });
          } else {
            await base44.asServiceRole.entities.UserProfile.create({
              buyer_email: buyerEmail,
              subscription_tier: tierMap[plan],
              generations_limit: limitMap[plan],
              generations_used: 0,
              billing_cycle_start: new Date().toISOString(),
            });
          }
        }
      }

    } else if (event.eventType === "wix.ecom.subscription_contracts.v1.subscription_contract_canceled") {
      const subscriptionContract = eventData.actionEvent.body.subscriptionContract;
      const subscriptionId = subscriptionContract.id;

      const subs = await base44.asServiceRole.entities.Subscription.filter({ subscription_id: subscriptionId });
      for (const sub of subs) {
        await base44.asServiceRole.entities.Subscription.update(sub.id, { status: "canceled" });
        console.log(`Subscription canceled: ${subscriptionId}`);
      }

    } else if (event.eventType === "wix.ecom.subscription_contracts.v1.subscription_contract_expired") {
      const subscriptionContract = eventData.actionEvent.body.subscriptionContract;
      const subscriptionId = subscriptionContract.id;

      const subs = await base44.asServiceRole.entities.Subscription.filter({ subscription_id: subscriptionId });
      for (const sub of subs) {
        await base44.asServiceRole.entities.Subscription.update(sub.id, { status: "expired" });
        console.log(`Subscription expired: ${subscriptionId}`);
      }
    }

    return Response.json({ received: true }, { status: 200 });
  } catch (error) {
    console.error("Webhook error:", error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});