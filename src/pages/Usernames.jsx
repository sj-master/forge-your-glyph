import React, { useState } from "react";
import { AtSign, Sparkles, Loader2, Heart, RefreshCw, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { base44 } from "@/api/base44Client";
import CopyButton from "@/components/shared/CopyButton";
import CopyAllButton from "@/components/shared/CopyAllButton";
import ShareBar from "@/components/shared/ShareBar";
import GenerationCounter from "@/components/shared/GenerationCounter";
import { motion } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";

const games = ["Any Game", "Valorant", "Fortnite", "Minecraft", "League of Legends", "Apex Legends", "Call of Duty", "Overwatch", "Roblox", "GTA Online"];
const vibes = ["Dark", "Cool", "Cute", "Toxic", "Chill", "Edgy", "Funny", "Mystical", "Legendary", "Minimal"];

export default function Usernames() {
  const [keyword, setKeyword] = useState("");
  const [game, setGame] = useState("Any Game");
  const [vibe, setVibe] = useState("Cool");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [genUsed, setGenUsed] = useState(0);
  const [favorites, setFavorites] = useState(new Set());
  const [bulkMode, setBulkMode] = useState(false);
  const { toast } = useToast();

  const generate = async () => {
    if (!keyword.trim()) return;
    setLoading(true);
    try {
      const count = bulkMode ? 100 : 30;
      const res = await base44.integrations.Core.InvokeLLM({
        prompt: `Generate ${count} unique, creative gaming/social media usernames based on the keyword "${keyword}". Game context: ${game}. Vibe/style: ${vibe}. Include variations with: special characters, numbers, x's, underscores, symbols like ツ or ꧁꧂. Make them memorable and brandable. Mix short (4-8 chars) and medium (8-16 chars) names. Return as JSON.`,
        response_json_schema: {
          type: "object",
          properties: {
            usernames: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  style: { type: "string" }
                }
              }
            }
          }
        }
      });
      setResults(res.usernames || []);
      setGenUsed(prev => prev + 1);
    } catch (err) {
      toast({ title: "Generation failed", description: err.message, variant: "destructive" });
    }
    setLoading(false);
  };

  const toggleFav = async (username) => {
    const newFavs = new Set(favorites);
    if (newFavs.has(username)) {
      newFavs.delete(username);
    } else {
      newFavs.add(username);
      await base44.entities.Creation.create({
        type: "username",
        input_text: keyword,
        output_text: username,
        style: vibe,
        platform: game,
        is_favorite: true,
      });
    }
    setFavorites(newFavs);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#7C5BFA]/10 flex items-center justify-center">
            <AtSign className="w-5 h-5 text-[#7C5BFA]" />
          </div>
          AI Username Generator
        </h1>
        <p className="text-white/40">Generate legendary gaming & creator usernames with AI</p>
      </div>

      {/* Input */}
      <div className="glass rounded-2xl p-6 mb-6 glow-purple">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <Input
            value={keyword}
            onChange={e => setKeyword(e.target.value)}
            placeholder="Keyword (e.g. Phoenix, Shadow)"
            className="sm:col-span-2 bg-white text-black h-12 rounded-xl border-0 placeholder:text-gray-400"
          />
          <Select value={game} onValueChange={setGame}>
            <SelectTrigger className="h-12 rounded-xl bg-[#1A1A1C] border-white/10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {games.map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={vibe} onValueChange={setVibe}>
            <SelectTrigger className="h-12 rounded-xl bg-[#1A1A1C] border-white/10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {vibes.map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mt-4">
          <div className="flex items-center gap-4">
            <GenerationCounter used={genUsed} limit={20} />
            <button
              onClick={() => setBulkMode(!bulkMode)}
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                bulkMode
                  ? "bg-[#7C5BFA]/20 text-[#7C5BFA] border border-[#7C5BFA]/30"
                  : "bg-white/5 text-white/50 hover:text-white border border-white/5"
              }`}
            >
              <Layers className="w-4 h-4" />
              Bulk Mode {bulkMode ? "ON" : "OFF"}
            </button>
          </div>
          <Button
            onClick={generate}
            disabled={loading || !keyword.trim()}
            className="bg-gradient-to-r from-[#7C5BFA] to-[#00C7D9] text-black font-bold h-12 px-8 rounded-xl hover:opacity-90"
          >
            {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
            {bulkMode ? "Generate 100 Names" : "Generate Names"}
          </Button>
        </div>
        {bulkMode && (
          <p className="text-xs text-[#7C5BFA] mt-3 flex items-center gap-1.5">
            <Layers className="w-3 h-3" />
            Bulk mode generates a large batch of 100 usernames at once. Use "Copy All" to grab them all instantly.
          </p>
        )}
      </div>

      {/* Results */}
      {results.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4 gap-2">
            <p className="text-sm text-white/40">{results.length} usernames generated</p>
            <div className="flex items-center gap-2">
              <ShareBar text={results.map(r => r.name).join("\n")} label="Share" />
              <CopyAllButton items={results} />
              <Button variant="ghost" size="sm" onClick={generate} disabled={loading} className="text-white/40 hover:text-white">
                <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
                Regenerate
              </Button>
            </div>
          </div>
          <div className={`grid gap-3 ${bulkMode ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"}`}>
            {results.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.01 }}
                className="glass glass-hover rounded-xl p-3 sm:p-4 flex items-center justify-between gap-2 group"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-semibold truncate text-sm sm:text-base">{r.name}</p>
                  <p className="text-xs text-white/30 truncate">{r.style}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => toggleFav(r.name)}
                    className={`transition-colors ${favorites.has(r.name) ? "text-pink-400" : "text-white/20 hover:text-pink-400 opacity-0 group-hover:opacity-100"}`}
                  >
                    <Heart className="w-4 h-4" fill={favorites.has(r.name) ? "currentColor" : "none"} />
                  </button>
                  <CopyButton text={r.name} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {results.length === 0 && !loading && (
        <div className="text-center py-20 text-white/20">
          <AtSign className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p>Enter a keyword and generate unique usernames</p>
        </div>
      )}
    </div>
  );
}