import React, { useState } from "react";
import { FileText, Sparkles, Loader2, Heart, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { base44 } from "@/api/base44Client";
import CopyButton from "@/components/shared/CopyButton";
import CopyAllButton from "@/components/shared/CopyAllButton";
import ShareBar from "@/components/shared/ShareBar";
import GenerationCounter from "@/components/shared/GenerationCounter";
import { motion } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";

const platforms = ["Instagram", "TikTok", "Discord", "Steam", "Twitch", "X (Twitter)", "YouTube", "LinkedIn"];
const vibes = ["Professional", "Aesthetic", "Funny", "Mysterious", "Motivational", "Gamer", "Creator", "Minimal", "Luxury"];

export default function Bios() {
  const [about, setAbout] = useState("");
  const [platform, setPlatform] = useState("Instagram");
  const [vibe, setVibe] = useState("Creator");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [genUsed, setGenUsed] = useState(0);
  const [bulkMode, setBulkMode] = useState(false);
  const { toast } = useToast();

  const generate = async () => {
    if (!about.trim()) return;
    setLoading(true);
    try {
      const count = bulkMode ? 20 : 6;
      const res = await base44.integrations.Core.InvokeLLM({
        prompt: `Generate ${count} creative, eye-catching social media bios for ${platform}. The person is about: "${about}". Style/vibe: ${vibe}. Each bio should use emojis, Unicode symbols, and line breaks. Keep them within platform character limits. Make them stand out and feel premium. Return as JSON.`,
        response_json_schema: {
          type: "object",
          properties: {
            bios: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  bio: { type: "string" },
                  style: { type: "string" }
                }
              }
            }
          }
        }
      });
      setResults(res.bios || []);
      setGenUsed(prev => prev + 1);
    } catch (err) {
      toast({ title: "Generation failed", description: err.message, variant: "destructive" });
    }
    setLoading(false);
  };

  const saveBio = async (bio) => {
    await base44.entities.Creation.create({
      type: "bio",
      input_text: about,
      output_text: bio.bio,
      style: bio.style,
      platform,
      is_favorite: true,
    });
    toast({ title: "Saved!", description: "Added to your collection" });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#00C7D9]/10 flex items-center justify-center">
            <FileText className="w-5 h-5 text-[#00C7D9]" />
          </div>
          AI Bio Generator
        </h1>
        <p className="text-white/40">Create stunning bios for every platform</p>
      </div>

      <div className="glass rounded-2xl p-6 mb-6 glow-cyan">
        <Textarea
          value={about}
          onChange={e => setAbout(e.target.value)}
          placeholder="Tell us about yourself (e.g. gamer, content creator, entrepreneur, photographer...)"
          className="bg-white text-black rounded-xl border-0 mb-3 placeholder:text-gray-400 min-h-[80px] resize-none"
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <Select value={platform} onValueChange={setPlatform}>
            <SelectTrigger className="h-11 rounded-xl bg-[#1A1A1C] border-white/10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {platforms.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={vibe} onValueChange={setVibe}>
            <SelectTrigger className="h-11 rounded-xl bg-[#1A1A1C] border-white/10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {vibes.map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button
            onClick={generate}
            disabled={loading || !about.trim()}
            className="bg-gradient-to-r from-[#00C7D9] to-[#7C5BFA] text-black font-bold h-11 rounded-xl hover:opacity-90"
          >
            {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
            {bulkMode ? "Generate 20 Bios" : "Generate Bios"}
          </Button>
        </div>
        <div className="flex items-center gap-4 mt-4">
          <GenerationCounter used={genUsed} limit={20} />
          <button
            onClick={() => setBulkMode(!bulkMode)}
            className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
              bulkMode
                ? "bg-[#00C7D9]/20 text-[#00C7D9] border border-[#00C7D9]/30"
                : "bg-white/5 text-white/50 hover:text-white border border-white/5"
            }`}
          >
            <Layers className="w-4 h-4" />
            Bulk Mode {bulkMode ? "ON" : "OFF"}
          </button>
        </div>
        {bulkMode && (
          <p className="text-xs text-[#00C7D9] mt-3 flex items-center gap-1.5">
            <Layers className="w-3 h-3" />
            Bulk mode generates 20 bio ideas at once. Use "Copy All" to grab them all instantly.
          </p>
        )}
      </div>

      {results.length > 0 && (
        <div className="flex items-center justify-end gap-2 mb-4">
          <ShareBar text={results.map(b => b.bio).join("\n\n")} label="Share All" />
          <CopyAllButton items={results.map(b => b.bio)} label="Copy All Bios" />
        </div>
      )}

      <div className="space-y-4">
        {results.map((bio, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass glass-hover rounded-2xl p-6 group"
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <p className="text-xs text-[#00C7D9] font-medium">{bio.title}</p>
                <p className="text-xs text-white/30">{bio.style} · {platform}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => saveBio(bio)} className="text-white/20 hover:text-pink-400 transition-colors opacity-0 group-hover:opacity-100">
                  <Heart className="w-4 h-4" />
                </button>
                <ShareBar text={bio.bio} label="Share" />
                <CopyButton text={bio.bio} />
              </div>
            </div>
            <div className="bg-[#0A0A0B] rounded-xl p-4 font-mono text-sm whitespace-pre-line leading-relaxed">
              {bio.bio}
            </div>
          </motion.div>
        ))}
      </div>

      {results.length === 0 && !loading && (
        <div className="text-center py-20 text-white/20">
          <FileText className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p>Describe yourself and choose a platform to generate bios</p>
        </div>
      )}
    </div>
  );
}