import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Type, AtSign, FileText, Search } from "lucide-react";

const tabs = [
  { label: "Generator", path: "/generator", icon: Type },
  { label: "Usernames", path: "/usernames", icon: AtSign },
  { label: "Bios", path: "/bios", icon: FileText },
  { label: "Symbols", path: "/symbols", icon: Search },
];

export default function TabBar() {
  const location = useLocation();

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass border-t border-white/5"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-center justify-around h-14">
        {tabs.map((tab) => {
          const active = location.pathname === tab.path;
          return (
            <Link
              key={tab.path}
              to={tab.path}
              className="flex flex-col items-center gap-0.5 px-3 py-1.5"
            >
              <div className={`rounded-lg p-0.5 ${active ? "glow-phoenix" : ""}`}>
                <tab.icon
                  className={`w-5 h-5 ${active ? "text-[#FF6B00]" : "text-white/40"}`}
                />
              </div>
              <span
                className={`text-[10px] font-medium ${active ? "text-[#FF6B00]" : "text-white/40"}`}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}