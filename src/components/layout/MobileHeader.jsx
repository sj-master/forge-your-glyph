import React from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { ArrowLeft, Zap } from "lucide-react";

export default function MobileHeader() {
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname === "/") return null;

  return (
    <header
      className="md:hidden fixed top-0 left-0 right-0 z-50 glass border-b border-white/5"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="h-14 flex items-center justify-between px-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-white/60 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Back</span>
        </button>
        <Link to="/" className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-gradient-to-br from-[#00C7D9] to-[#7C5BFA] flex items-center justify-center">
            <Zap className="w-3 h-3 text-black" />
          </div>
          <span className="font-bold text-sm">GlyphForge</span>
        </Link>
      </div>
    </header>
  );
}