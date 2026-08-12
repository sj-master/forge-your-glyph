import React, { useState } from "react";
import { Share2, X, Twitter, Instagram, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ShareBar({ text, label = "Share", className = "" }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareText = `${text}\n\n✨ Made with GlyphForge AI — https://glyphforge.ai`;

  const shareToTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`, "_blank");
  };
  const shareToReddit = () => {
    window.open(`https://www.reddit.com/submit?title=${encodeURIComponent("Check out my GlyphForge creation")}&text=${encodeURIComponent(shareText)}`, "_blank");
  };
  const shareToWhatsApp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, "_blank");
  };
  const shareToTelegram = () => {
    window.open(`https://t.me/share/url?url=https://glyphforge.ai&text=${encodeURIComponent(shareText)}`, "_blank");
  };
  const copyShareLink = () => {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  const nativeShare = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: "GlyphForge AI", text: shareText }); } catch (e) {}
    } else {
      copyShareLink();
    }
  };

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 text-white/50 hover:text-[#00C7D9] hover:bg-[#00C7D9]/10 transition-all"
      >
        <Share2 className="w-3 h-3" />
        {label}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-2 z-50 glass rounded-2xl p-3 w-64 shadow-2xl">
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="text-xs font-semibold text-white/60 uppercase tracking-wider">Share to</span>
              <button onClick={() => setOpen(false)} className="text-white/30 hover:text-white">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2 mb-3">
              <button onClick={shareToTwitter} className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white/5 transition-colors">
                <Twitter className="w-4 h-4 text-white/70" />
                <span className="text-[10px] text-white/50">X</span>
              </button>
              <button onClick={shareToReddit} className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white/5 transition-colors">
                <span className="text-base leading-none">📱</span>
                <span className="text-[10px] text-white/50">Reddit</span>
              </button>
              <button onClick={shareToWhatsApp} className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white/5 transition-colors">
                <span className="text-base leading-none">💬</span>
                <span className="text-[10px] text-white/50">WhatsApp</span>
              </button>
              <button onClick={shareToTelegram} className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white/5 transition-colors">
                <span className="text-base leading-none">✈️</span>
                <span className="text-[10px] text-white/50">Telegram</span>
              </button>
            </div>
            <div className="space-y-2">
              <Button onClick={copyShareLink} variant="outline" size="sm" className="w-full border-white/10 text-white/60 hover:text-white">
                {copied ? <Check className="w-3.5 h-3.5 mr-1.5 text-green-400" /> : <Copy className="w-3.5 h-3.5 mr-1.5" />}
                {copied ? "Copied!" : "Copy with credit"}
              </Button>
              <Button onClick={nativeShare} size="sm" className="w-full bg-gradient-to-r from-[#00C7D9] to-[#7C5BFA] text-black font-semibold">
                <Share2 className="w-3.5 h-3.5 mr-1.5" />
                Share via device
              </Button>
            </div>
            <p className="text-[10px] text-white/30 text-center mt-3">
              Free shares include a GlyphForge credit. <br/>Pro users share watermark-free.
            </p>
          </div>
        </>
      )}
    </div>
  );
}