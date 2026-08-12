import React from "react";
import { Check, Sparkles, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function ThankYou() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="max-w-md text-center"
      >
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00C7D9] to-[#7C5BFA] flex items-center justify-center mx-auto mb-6 glow-cyan">
          <Check className="w-10 h-10 text-black" strokeWidth={3} />
        </div>
        <h1 className="text-3xl font-bold mb-3">Payment Confirmed!</h1>
        <p className="text-white/50 mb-2">Your subscription is being activated.</p>
        <p className="text-white/30 text-sm mb-8 flex items-center justify-center gap-2">
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          This may take a few seconds...
        </p>
        <div className="space-y-3">
          <Link to="/generator">
            <Button className="w-full bg-gradient-to-r from-[#00C7D9] to-[#7C5BFA] text-black font-bold h-12 rounded-xl hover:opacity-90">
              <Sparkles className="w-4 h-4 mr-2" />
              Start Creating
            </Button>
          </Link>
          <Link to="/dashboard">
            <Button variant="outline" className="w-full border-white/10 text-white/60 hover:text-white h-12 rounded-xl">
              Go to Dashboard
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}