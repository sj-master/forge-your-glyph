import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Zap, Menu, X, Crown, LayoutDashboard, Type, AtSign, FileText, Search, Languages, Store } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Generator", path: "/generator", icon: Type },
  { label: "Usernames", path: "/usernames", icon: AtSign },
  { label: "Bios", path: "/bios", icon: FileText },
  { label: "Symbols", path: "/symbols", icon: Search },
  { label: "Translator", path: "/translator", icon: Languages },
  { label: "Marketplace", path: "/marketplace", icon: Store },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="hidden md:block fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00C7D9] to-[#7C5BFA] flex items-center justify-center">
            <Zap className="w-4 h-4 text-black" />
          </div>
          <span className="font-bold text-lg tracking-tight">GlyphForge</span>
          <span className="text-[10px] font-mono text-[#00C7D9] bg-[#00C7D9]/10 px-1.5 py-0.5 rounded">AI</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                location.pathname === item.path
                  ? "text-[#00C7D9] bg-[#00C7D9]/10"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/dashboard">
            <Button variant="ghost" size="sm" className="text-white/60 hover:text-white">
              <LayoutDashboard className="w-4 h-4 mr-1.5" />
              Dashboard
            </Button>
          </Link>
          <Link to="/pricing">
            <Button size="sm" className="bg-gradient-to-r from-[#00C7D9] to-[#7C5BFA] text-black font-semibold hover:opacity-90">
              <Crown className="w-3.5 h-3.5 mr-1.5" />
              Upgrade
            </Button>
          </Link>
        </div>

        <button className="md:hidden text-white/60" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden glass border-t border-white/5 p-4 space-y-1">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                location.pathname === item.path
                  ? "text-[#00C7D9] bg-[#00C7D9]/10"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-white/5 flex gap-2">
            <Link to="/dashboard" className="flex-1" onClick={() => setMobileOpen(false)}>
              <Button variant="outline" size="sm" className="w-full border-white/10 text-white/70">Dashboard</Button>
            </Link>
            <Link to="/pricing" className="flex-1" onClick={() => setMobileOpen(false)}>
              <Button size="sm" className="w-full bg-gradient-to-r from-[#00C7D9] to-[#7C5BFA] text-black font-semibold">Upgrade</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}