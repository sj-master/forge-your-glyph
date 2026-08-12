import React from "react";
import { Zap } from "lucide-react";
import { Link } from "react-router-dom";

export default function GenerationCounter({ used = 0, limit = 20 }) {
  const pct = Math.min((used / limit) * 100, 100);
  const isLow = pct >= 80;

  return (
    <div className="glass rounded-xl p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 text-sm">
          <Zap className="w-3.5 h-3.5 text-[#00C7D9]" />
          <span className="text-white/60">AI Generations</span>
        </div>
        <span className={`text-sm font-mono font-semibold ${isLow ? "text-amber-400" : "text-white/80"}`}>
          {used}/{limit}
        </span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${isLow ? "bg-amber-400" : "bg-gradient-to-r from-[#00C7D9] to-[#7C5BFA]"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {isLow && (
        <Link to="/pricing" className="text-xs text-amber-400 hover:text-amber-300 mt-2 inline-block">
          Upgrade for more →
        </Link>
      )}
    </div>
  );
}