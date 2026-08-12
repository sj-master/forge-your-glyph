import React, { useState, useMemo } from "react";
import { Languages, ArrowRight } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { translators } from "@/lib/textStyles";
import CopyButton from "@/components/shared/CopyButton";
import { motion } from "framer-motion";

const translatorOptions = [
  { key: "morse", label: "Morse Code", icon: "·−" },
  { key: "binary", label: "Binary", icon: "01" },
  { key: "braille", label: "Braille", icon: "⠃" },
  { key: "bubbleText", label: "Bubble Text", icon: "ⓑ" },
  { key: "wideText", label: "Wide Text", icon: "Ｗ" },
  { key: "smallCaps", label: "Small Caps", icon: "ᴀ" },
  { key: "upsideDown", label: "Upside Down", icon: "ɐ" },
  { key: "zalgo", label: "Zalgo", icon: "Z̴" },
  { key: "strikethrough", label: "Strikethrough", icon: "a̶" },
];

export default function Translator() {
  const [input, setInput] = useState("Hello World");
  const [active, setActive] = useState("morse");

  const results = useMemo(() => {
    if (!input.trim()) return [];
    return translatorOptions.map(opt => ({
      ...opt,
      output: translators[opt.key](input),
    }));
  }, [input]);

  const activeResult = results.find(r => r.key === active);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#00C7D9]/10 flex items-center justify-center">
            <Languages className="w-5 h-5 text-[#00C7D9]" />
          </div>
          Character Translator
        </h1>
        <p className="text-white/40">Transform text into Morse, binary, braille, zalgo & more</p>
      </div>

      {/* Input */}
      <div className="glass rounded-2xl p-6 mb-6 glow-cyan">
        <Textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type your text here..."
          className="bg-white text-black rounded-xl border-0 mb-0 placeholder:text-gray-400 min-h-[80px] resize-none text-lg"
        />
      </div>

      {/* Translator Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {translatorOptions.map(opt => (
          <button
            key={opt.key}
            onClick={() => setActive(opt.key)}
            className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
              active === opt.key
                ? "bg-[#00C7D9]/10 text-[#00C7D9] border border-[#00C7D9]/20"
                : "glass text-white/50 hover:text-white"
            }`}
          >
            <span className="font-mono text-base">{opt.icon}</span>
            {opt.label}
          </button>
        ))}
      </div>

      {/* Active Result */}
      {activeResult && (
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-6 mb-6"
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-medium text-[#00C7D9]">{activeResult.label}</p>
            <CopyButton text={activeResult.output} />
          </div>
          <div className="bg-[#0A0A0B] rounded-xl p-5 font-mono text-lg break-all leading-relaxed">
            {activeResult.output}
          </div>
        </motion.div>
      )}

      {/* All Results */}
      <div className="space-y-3">
        <p className="text-xs text-white/30 uppercase tracking-wider font-medium">All Translations</p>
        {results.filter(r => r.key !== active).map((r, i) => (
          <div key={r.key} className="glass glass-hover rounded-xl p-4 flex items-center justify-between gap-4 group">
            <div className="min-w-0 flex-1">
              <p className="text-xs text-white/30 mb-1">{r.label}</p>
              <p className="font-mono text-sm truncate">{r.output}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setActive(r.key)}
                className="text-white/20 hover:text-[#00C7D9] transition-colors opacity-0 group-hover:opacity-100"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <CopyButton text={r.output} />
            </div>
          </div>
        ))}
      </div>

      {!input.trim() && (
        <div className="text-center py-20 text-white/20">
          <Languages className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p>Type something to see all translations</p>
        </div>
      )}
    </div>
  );
}