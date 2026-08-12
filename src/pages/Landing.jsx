import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Zap, Type, AtSign, FileText, Search, Languages, ArrowRight, Sparkles, Crown, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const tools = [
  { icon: Type, label: "Fancy Text", desc: "Transform text into 50+ aesthetic styles", path: "/generator", color: "#00C7D9" },
  { icon: AtSign, label: "Usernames", desc: "AI-generated gaming & creator names", path: "/usernames", color: "#7C5BFA" },
  { icon: FileText, label: "Bio Generator", desc: "Styled bios for every platform", path: "/bios", color: "#00C7D9" },
  { icon: Search, label: "Symbol Search", desc: "100,000+ Unicode symbols & emoji", path: "/symbols", color: "#7C5BFA" },
  { icon: Languages, label: "Translator", desc: "Morse, binary, zalgo & more", path: "/translator", color: "#00C7D9" },
];

const demoStyles = [
  { label: "Gothic", text: "𝕲𝖑𝖞𝖕𝖍𝕱𝖔𝖗𝖌𝖊" },
  { label: "Luxury", text: "𝒢𝓁𝓎𝓅𝒽ℱℴ𝓇ℊℯ" },
  { label: "Gaming", text: "꧁༺GlyphForge༻꧂" },
  { label: "Cyber", text: "【G⌐¥₱h₣ðrGe】" },
  { label: "Aesthetic", text: "Ｇｌｙｐｈ Ｆｏｒｇｅ" },
];

export default function Landing() {
  const [demoIndex, setDemoIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const target = demoStyles[demoIndex].text;
    setDisplayText("");
    let i = 0;
    const interval = setInterval(() => {
      setDisplayText(target.slice(0, i + 1));
      i++;
      if (i >= target.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, [demoIndex]);

  useEffect(() => {
    const cycle = setInterval(() => {
      setDemoIndex(prev => (prev + 1) % demoStyles.length);
    }, 4000);
    return () => clearInterval(cycle);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(demoStyles[demoIndex].text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,199,217,0.08)_0%,transparent_70%)]" />
        <div className="max-w-5xl mx-auto px-4 pt-24 pb-20 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-medium text-[#00C7D9] mb-8">
              <Sparkles className="w-3 h-3" />
              AI-Powered Digital Identity Platform
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-6">
              Turn Any Text Into
              <br />
              <span className="bg-gradient-to-r from-[#00C7D9] to-[#7C5BFA] bg-clip-text text-transparent">
                Something Legendary
              </span>
            </h1>

            <p className="text-white/50 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              AI-powered fonts, symbols, emojis, usernames, and digital identities.
              Create your style in seconds.
            </p>
          </motion.div>

          {/* Live Demo */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto mb-12"
          >
            <div className="glass rounded-2xl p-6 glow-cyan">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs text-white/30 font-mono">{demoStyles[demoIndex].label}</span>
                <div className="flex-1" />
                <button onClick={handleCopy} className="text-white/30 hover:text-[#00C7D9] transition-colors">
                  {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="text-2xl sm:text-4xl font-bold min-h-[56px] flex items-center justify-center cursor-blink">
                {displayText}
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/generator">
              <Button size="lg" className="bg-gradient-to-r from-[#00C7D9] to-[#7C5BFA] text-black font-bold px-8 text-base hover:opacity-90 h-12">
                <Zap className="w-4 h-4 mr-2" />
                Create Your Style
              </Button>
            </Link>
            <Link to="/symbols">
              <Button size="lg" variant="outline" className="border-white/10 text-white/70 hover:text-white hover:bg-white/5 h-12 px-8">
                Browse Symbols
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="max-w-5xl mx-auto px-4 pb-24">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Forge Your Digital Identity</h2>
          <p className="text-white/40">Everything you need to stand out online</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.path}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Link to={tool.path}>
                <div className="glass glass-hover rounded-2xl p-6 transition-all duration-300 group cursor-pointer h-full">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: `${tool.color}15` }}>
                    <tool.icon className="w-5 h-5" style={{ color: tool.color }} />
                  </div>
                  <h3 className="font-semibold text-base mb-1">{tool.label}</h3>
                  <p className="text-sm text-white/40">{tool.desc}</p>
                  <div className="mt-4 flex items-center gap-1 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: tool.color }}>
                    Try it <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}

          {/* Pricing CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <Link to="/pricing">
              <div className="rounded-2xl p-6 bg-gradient-to-br from-[#00C7D9]/10 to-[#7C5BFA]/10 border border-[#00C7D9]/20 hover:border-[#00C7D9]/40 transition-all duration-300 group cursor-pointer h-full">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00C7D9]/20 to-[#7C5BFA]/20 flex items-center justify-center mb-4">
                  <Crown className="w-5 h-5 text-[#00C7D9]" />
                </div>
                <h3 className="font-semibold text-base mb-1">Go Pro</h3>
                <p className="text-sm text-white/40">Unlimited AI generations & premium styles</p>
                <div className="mt-4 flex items-center gap-1 text-xs font-medium text-[#00C7D9] opacity-0 group-hover:opacity-100 transition-opacity">
                  View plans <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-[#00C7D9] to-[#7C5BFA] flex items-center justify-center">
              <Zap className="w-3 h-3 text-black" />
            </div>
            <span className="text-sm font-semibold">GlyphForge AI</span>
          </div>
          <p className="text-xs text-white/30">© 2026 GlyphForge. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}