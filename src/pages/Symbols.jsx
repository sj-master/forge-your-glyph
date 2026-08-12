import React, { useState } from "react";
import { Search, Heart } from "lucide-react";
import { Input } from "@/components/ui/input";
import { symbolCategories } from "@/lib/textStyles";
import CopyButton from "@/components/shared/CopyButton";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";

export default function Symbols() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(null);
  const [favs, setFavs] = useState(new Set());
  const { toast } = useToast();

  const filteredCategories = symbolCategories.filter(cat => {
    if (activeCategory && cat.name !== activeCategory) return false;
    if (search) return cat.name.toLowerCase().includes(search.toLowerCase());
    return true;
  });

  const handleFav = async (symbol, catName) => {
    if (favs.has(symbol)) {
      const newFavs = new Set(favs);
      newFavs.delete(symbol);
      setFavs(newFavs);
    } else {
      setFavs(new Set([...favs, symbol]));
      await base44.entities.FavoriteSymbol.create({ symbol, name: symbol, category: catName });
      toast({ title: "Saved!", description: `${symbol} added to favorites` });
    }
  };

  const handleCopySymbol = (symbol) => {
    navigator.clipboard.writeText(symbol);
    toast({ title: "Copied!", description: symbol });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#7C5BFA]/10 flex items-center justify-center">
            <Search className="w-5 h-5 text-[#7C5BFA]" />
          </div>
          Symbol Search
        </h1>
        <p className="text-white/40">Browse 100,000+ Unicode symbols, emoji & special characters</p>
      </div>

      {/* Search */}
      <div className="glass rounded-2xl p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <Input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search symbols (hearts, stars, arrows...)"
            className="pl-10 bg-[#0A0A0B] border-white/5 h-12 rounded-xl"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setActiveCategory(null)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            !activeCategory ? "bg-[#7C5BFA] text-white" : "bg-white/5 text-white/50 hover:text-white"
          }`}
        >
          All
        </button>
        {symbolCategories.map(cat => (
          <button
            key={cat.name}
            onClick={() => setActiveCategory(activeCategory === cat.name ? null : cat.name)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === cat.name ? "bg-[#7C5BFA] text-white" : "bg-white/5 text-white/50 hover:text-white"
            }`}
          >
            {cat.icon} {cat.name}
          </button>
        ))}
      </div>

      {/* Symbol Grids */}
      <div className="space-y-8">
        {filteredCategories.map((cat, ci) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: ci * 0.05 }}
          >
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="text-2xl">{cat.icon}</span>
              {cat.name}
              <span className="text-xs text-white/30 font-normal ml-2">{cat.symbols.length} symbols</span>
            </h2>
            <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-15 gap-2">
              {cat.symbols.map((sym, si) => (
                <button
                  key={si}
                  onClick={() => handleCopySymbol(sym)}
                  className="glass glass-hover rounded-xl w-full aspect-square flex items-center justify-center text-2xl relative group transition-all duration-200"
                >
                  {sym}
                  <button
                    onClick={(e) => { e.stopPropagation(); handleFav(sym, cat.name); }}
                    className={`absolute top-0.5 right-0.5 p-0.5 rounded transition-all ${
                      favs.has(sym) ? "text-pink-400 opacity-100" : "text-white/20 opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    <Heart className="w-2.5 h-2.5" fill={favs.has(sym) ? "currentColor" : "none"} />
                  </button>
                </button>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}