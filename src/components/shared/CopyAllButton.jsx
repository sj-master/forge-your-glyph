import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyAllButton({ items, className = "", label = "Copy All" }) {
  const [copied, setCopied] = useState(false);

  const handleCopyAll = () => {
    const text = items.map(item =>
      typeof item === "string" ? item : (item.name || item.bio || item.output || "")
    ).join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      onClick={handleCopyAll}
      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
        copied
          ? "bg-green-500/20 text-green-400 border border-green-500/30"
          : "bg-[#00C7D9]/10 text-[#00C7D9] border border-[#00C7D9]/20 hover:bg-[#00C7D9]/20"
      } ${className}`}
    >
      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
      {copied ? "Copied All!" : label}
    </button>
  );
}