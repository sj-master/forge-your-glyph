import React, { useState } from "react";
import { Crown, Check, Zap, Sparkles, Building2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useToast } from "@/components/ui/use-toast";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    icon: Zap,
    color: "#ffffff",
    features: [
      "Unlimited symbol browsing",
      "20 AI generations/month",
      "Basic text styles",
      "Copy & paste tools",
      "Ad-supported",
    ],
    cta: "Current Plan",
    disabled: true,
  },
  {
    name: "Creator",
    price: "$4.99",
    period: "/month",
    icon: Sparkles,
    color: "#00C7D9",
    popular: true,
    features: [
      "500 AI generations/month",
      "Premium text styles",
      "Username generator",
      "Bio generator",
      "No ads",
      "Save collections",
      "Priority support",
    ],
    cta: "Start Creating",
    plan: "creator",
  },
  {
    name: "Pro",
    price: "$12.99",
    period: "/month",
    icon: Crown,
    color: "#7C5BFA",
    features: [
      "Unlimited AI generations",
      "All premium styles",
      "Symbol art generator",
      "Logo text export (PNG/SVG)",
      "HD downloads",
      "Chrome extension access",
      "Advanced analytics",
    ],
    cta: "Go Pro",
    plan: "pro",
  },
  {
    name: "Business",
    price: "$49",
    period: "/month",
    icon: Building2,
    color: "#00C7D9",
    features: [
      "Everything in Pro",
      "Brand text generators",
      "API access",
      "Commercial license",
      "Custom branding kits",
      "Team collaboration",
      "Dedicated support",
    ],
    cta: "Contact Sales",
    plan: "business",
  },
];

export default function Pricing() {
  const [loadingPlan, setLoadingPlan] = useState(null);
  const { toast } = useToast();

  const handleCheckout = async (plan) => {
    if (!plan) return;
    setLoadingPlan(plan);
    try {
      const response = await base44.functions.invoke('create-checkout', { plan });
      if (response.data?.redirectUrl) {
        window.location.href = response.data.redirectUrl;
      } else {
        toast({ title: "Checkout error", description: "No redirect URL returned", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Checkout failed", description: err.message, variant: "destructive" });
    }
    setLoadingPlan(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-medium text-[#00C7D9] mb-6">
          <Crown className="w-3 h-3" />
          Simple Pricing
        </div>
        <h1 className="text-4xl sm:text-5xl font-black mb-4">
          Choose Your
          <span className="bg-gradient-to-r from-[#00C7D9] to-[#7C5BFA] bg-clip-text text-transparent"> Identity</span>
        </h1>
        <p className="text-white/40 text-lg max-w-xl mx-auto">
          Start free. Upgrade when you need unlimited AI power.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`rounded-2xl p-6 flex flex-col relative ${
              plan.popular
                ? "border-2 border-[#00C7D9]/30 bg-gradient-to-b from-[#00C7D9]/5 to-transparent glow-cyan"
                : "glass"
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#00C7D9] text-black text-xs font-bold">
                Most Popular
              </div>
            )}
            <div className="mb-6">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: `${plan.color}15` }}>
                <plan.icon className="w-5 h-5" style={{ color: plan.color }} />
              </div>
              <h3 className="text-lg font-bold mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black">{plan.price}</span>
                <span className="text-white/30 text-sm">{plan.period}</span>
              </div>
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {plan.features.map((f, fi) => (
                <li key={fi} className="flex items-start gap-2 text-sm text-white/60">
                  <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: plan.color }} />
                  {f}
                </li>
              ))}
            </ul>

            <Button
              disabled={plan.disabled || loadingPlan === plan.plan}
              onClick={() => handleCheckout(plan.plan)}
              className={`w-full h-11 rounded-xl font-bold ${
                plan.popular
                  ? "bg-gradient-to-r from-[#00C7D9] to-[#00A8BD] text-black hover:opacity-90"
                  : plan.name === "Pro"
                    ? "bg-gradient-to-r from-[#7C5BFA] to-[#B5A4FD] text-black hover:opacity-90"
                    : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
              }`}
            >
              {loadingPlan === plan.plan ? (
                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Redirecting...</>
              ) : plan.cta}
            </Button>
          </motion.div>
        ))}
      </div>

      {/* FAQ-like trust section */}
      <div className="mt-20 text-center">
        <p className="text-white/30 text-sm">
          Cancel anytime · No hidden fees · Instant access
        </p>
      </div>
    </div>
  );
}