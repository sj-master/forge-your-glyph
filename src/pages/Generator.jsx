import React, { useState, useMemo } from "react";
import { Type, Sparkles, Heart, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { base44 } from "@/api/base44Client";
import { textStyles, styleCategories } from "@/lib/textStyles";
import CopyButton from "@/components/shared/CopyButton";
import GenerationCounter from "@/components/shared/GenerationCounter";
import { motion } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";

export default function Generator() {
  const [inputText, setInputText] = useState("Phoenix Gaming");
  const [activeCategory, setActiveCategory] = useState("All");
  const [aiResults, setAiResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [genUsed, setGenUsed] = useState(0);
  const { toast } = useToast();

  const filteredStyles = useMemo(() => {
    if (activeCategory === "All") return textStyles;
    return textStyles.filter(s => s.category === activeCategory);
  }, [activeCategory]);

  const results = useMemo(() => {
    if (!inputText.trim()) return [];
    return filteredStyles.map(style => ({
      name: style.name,
      category: style.category,
      output: style.transform(inputText),
    }));
  }, [inputText, filteredStyles]);

  const handleAIGenerate = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    try {
      const res = await base44.integrations.Core.InvokeLLM({
        prompt: `Generate 8 creative and unique styled versions of the text "${inputText}". Use Unicode characters, special symbols, decorative brackets, and emoji to create visually stunning text art variations. Each should feel different: luxury, gaming, cute, gothic, cyberpunk, anime, retro, hacker. Return as JSON.`,
        response_json_schema: {
          type: "object",
          properties: {
            styles: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  output: { type: "string" },
                  category: { type: "string" }
                }
              }
            }
          }
        }
      });
      setAiResults(res.styles || []);
      setGenUsed(prev => prev + 1);
      // Save to creations
      for (const style of (res.styles || []).slice(0, 3)) {
        await base44.entities.Creation.create({
          type: "fancy_text",
          input_text: inputText,
          output_text: style.output,
          style: style.name,
        });
      }
    } catch (err) {
      toast({ title: "Generation failed", description: err.message, variant: "destructive" });
    }
    setLoading(false);
  };

  const saveFavorite = async (output, name) => {
    await base44.entities.Creation.create({
      type: "fancy_text",
      input_text: inputText,
      output_text: output,
      style: name,
      is_favorite: true,
    });
    toast({ title: "Saved!", description: "Added to your collection" });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#00C7D9]/10 flex items-center justify-center">
            <Type className="w-5 h-5 text-[#00C7D9]" />
          </div>
          Fancy Text Generator
        </h1>
        <p className="text-white/40">Transform any text into 50+ aesthetic Unicode styles</p>
      </div>

      {/* Input Area */}
      <div className="glass rounded-2xl p-6 mb-6 glow-cyan">
        <div className="flex flex-col sm:flex-row gap-3">
          <Input
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            placeholder="Enter your text..."
            className="flex-1 bg-white text-black h-12 text-lg font-medium rounded-xl border-0 placeholder:text-gray-400"
          />
          <Button
            onClick={handleAIGenerate}
            disabled={loading || !inputText.trim()}
            className="bg-gradient-to-r from-[#00C7D9] to-[#7C5BFA] text-black font-bold h-12 px-6 rounded-xl hover:opacity-90"
          >
            {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
            AI Generate
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <GenerationCounter used={genUsed} limit={20} />
          <div className="glass rounded-xl p-4">
            <p className="text-xs text-white/40 mb-3 font-medium uppercase tracking-wider">Categories</p>
            <div className="space-y-1">
              {styleCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                    activeCategory === cat
                      ? "bg-[#00C7D9]/10 text-[#00C7D9] font-medium"
                      : "text-white/50 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-3 space-y-3">
          {/* AI Results */}
          {aiResults.length > 0 && (
            <div className="mb-6">
              <p className="text-xs text-[#00C7D9] font-medium uppercase tracking-wider mb-3 flex items-center gap-2">
                <Sparkles className="w-3 h-3" /> AI Generated
              </p>
              <div className="grid gap-3">
                {aiResults.map((r, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="glass glass-hover rounded-xl p-4 flex items-center justify-between gap-4 group"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#7C5BFA] font-medium mb-1">{r.name}</p>
                      <p className="text-lg truncate">{r.output}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button onClick={() => saveFavorite(r.output, r.name)} className="text-white/20 hover:text-pink-400 transition-colors">
                        <Heart className="w-4 h-4" />
                      </button>
                      <CopyButton text={r.output} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Unicode Results */}
          {results.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
              className="glass glass-hover rounded-xl p-4 flex items-center justify-between gap-4 group"
            >
              <div className="min-w-0 flex-1">
                <p className="text-xs text-white/30 font-medium mb-1">
                  <span className="text-white/20">{r.category}</span> · {r.name}
                </p>
                <p className="text-lg truncate">{r.output}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => saveFavorite(r.output, r.name)} className="text-white/20 hover:text-pink-400 transition-colors opacity-0 group-hover:opacity-100">
                  <Heart className="w-4 h-4" />
                </button>
                <CopyButton text={r.output} />
              </div>
            </motion.div>
          ))}

          {!inputText.trim() && (
            <div className="text-center py-20 text-white/20">
              <Type className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p>Type something above to see it transformed</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}