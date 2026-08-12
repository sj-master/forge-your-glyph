import React, { useState, useEffect } from "react";
import { Store, Search, Star, Download, Crown, Sparkles, Loader2, Check } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";
import { textStyles } from "@/lib/textStyles";

const categories = ["All", "Gaming", "Luxury", "Gothic", "Cute", "Cyberpunk", "Minimal", "Professional", "Retro", "Anime"];

const sampleBundles = [
  {
    title: "Elite Gaming Names Pack",
    description: "50 premium gaming-style text transforms with brackets, swords, and dark aesthetic frames.",
    category: "Gaming",
    price: 2.99,
    style_count: 50,
    preview_text: "꧁༺Shadow Slayer༻꧂",
    creator_name: "NeonForge",
    downloads: 1240,
    rating: 4.9,
    is_featured: true,
  },
  {
    title: "Luxury Brand Aesthetics",
    description: "30 elegant script and decorative styles for premium brand identities and luxury bios.",
    category: "Luxury",
    price: 4.99,
    style_count: 30,
    preview_text: "✦ 𝒜𝓊𝓇𝒶 𝐸𝓁𝒾𝓉𝑒 ✦",
    creator_name: "LuxTypes",
    downloads: 890,
    rating: 5.0,
    is_featured: true,
  },
  {
    title: "Gothic Dark Arts",
    description: "25 fraktur and dark decorative styles for gothic usernames and mysterious profiles.",
    category: "Gothic",
    price: 1.99,
    style_count: 25,
    preview_text: "☩ 𝕲𝖑𝖞𝖕𝖍 𝕱𝖔𝖗𝖌𝖊 ☩",
    creator_name: "DarkMuse",
    downloads: 654,
    rating: 4.7,
  },
  {
    title: "Kawaii Cute Collection",
    description: "40 adorable flower, star, and heart-framed styles perfect for cute profiles.",
    category: "Cute",
    price: 2.49,
    style_count: 40,
    preview_text: "✿ Strawberry Pixie ✿",
    creator_name: "PixelBloom",
    downloads: 1530,
    rating: 4.8,
    is_featured: true,
  },
  {
    title: "Cyberpunk Hacker Kit",
    description: "35 glitch, matrix, and wide-text styles for cyberpunk and tech-savvy identities.",
    category: "Cyberpunk",
    price: 3.49,
    style_count: 35,
    preview_text: "【ＮｅｏＮｅｔ】",
    creator_name: "CyberGlyph",
    downloads: 720,
    rating: 4.6,
  },
  {
    title: "Anime Aesthetic Pack",
    description: "45 Japanese-inspired decorative styles with anime symbols and aesthetic frames.",
    category: "Anime",
    price: 3.99,
    style_count: 45,
    preview_text: "『桜 Sakura 』",
    creator_name: "OtakuType",
    downloads: 980,
    rating: 4.9,
  },
  {
    title: "Minimal Pro Signatures",
    description: "20 clean small-caps and bold styles for professional profiles and email signatures.",
    category: "Professional",
    price: 1.99,
    style_count: 20,
    preview_text: "ᴀᴘᴇx ᴄᴏɴsᴜʟᴛɪɴɢ",
    creator_name: "CleanType",
    downloads: 410,
    rating: 4.5,
  },
  {
    title: "Retro Vintage Vault",
    description: "30 old-English, upside-down, and retro decorative styles for nostalgic branding.",
    category: "Retro",
    price: 2.99,
    style_count: 30,
    preview_text: "⸎ 𝕺𝖑𝖉 𝕰𝖓𝖌𝖑𝖎𝖘𝖍 ⸎",
    creator_name: "RetroForge",
    downloads: 530,
    rating: 4.7,
  },
];

export default function Marketplace() {
  const [bundles, setBundles] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sort, setSort] = useState("popular");
  const [loading, setLoading] = useState(true);
  const [purchased, setPurchased] = useState(new Set());
  const { toast } = useToast();

  useEffect(() => {
    loadBundles();
  }, []);

  const loadBundles = async () => {
    setLoading(true);
    try {
      const data = await base44.entities.StyleBundle.list('-downloads', 50);
      if (data.length === 0) {
        // Seed sample bundles
        await base44.entities.StyleBundle.bulkCreate(sampleBundles);
        setBundles(sampleBundles);
      } else {
        setBundles(data);
      }
    } catch (err) {
      setBundles(sampleBundles);
    }
    setLoading(false);
  };

  const filtered = bundles
    .filter(b => {
      if (activeCategory !== "All" && b.category !== activeCategory) return false;
      if (search) {
        const q = search.toLowerCase();
        return b.title.toLowerCase().includes(q) || b.creator_name?.toLowerCase().includes(q) || b.description?.toLowerCase().includes(q);
      }
      return true;
    })
    .sort((a, b) => {
      if (sort === "popular") return (b.downloads || 0) - (a.downloads || 0);
      if (sort === "price-low") return (a.price || 0) - (b.price || 0);
      if (sort === "price-high") return (b.price || 0) - (a.price || 0);
      if (sort === "rating") return (b.rating || 0) - (a.rating || 0);
      return 0;
    });

  const handlePurchase = async (bundle) => {
    if (purchased.has(bundle.id)) return;
    // For free bundles, unlock instantly
    if (bundle.price === 0) {
      const newPurchased = new Set(purchased);
      newPurchased.add(bundle.id);
      setPurchased(newPurchased);
      await base44.entities.StyleBundle.update(bundle.id, { downloads: (bundle.downloads || 0) + 1 });
      toast({ title: "Unlocked!", description: `${bundle.title} added to your collection` });
      return;
    }
    // Paid bundles — redirect to checkout
    try {
      const res = await base44.functions.invoke("create-checkout", {
        plan: "bundle",
        bundle_id: bundle.id,
        bundle_title: bundle.title,
        amount: bundle.price,
      });
      if (res.data?.checkoutUrl) {
        window.location.href = res.data.checkoutUrl;
      }
    } catch (err) {
      toast({ title: "Checkout failed", description: err.message, variant: "destructive" });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00C7D9]/20 to-[#7C5BFA]/20 flex items-center justify-center">
            <Store className="w-5 h-5 text-[#00C7D9]" />
          </div>
          Creator Marketplace
        </h1>
        <p className="text-white/40">Browse and purchase custom text style bundles from top creators</p>
      </div>

      {/* Featured banner */}
      <div className="rounded-2xl p-6 mb-8 bg-gradient-to-r from-[#00C7D9]/10 via-[#7C5BFA]/10 to-[#00C7D9]/10 border border-[#00C7D9]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#00C7D9]/20 text-[#00C7D9] text-xs font-bold mb-2">
            <Crown className="w-3 h-3" /> EARN 80% REVENUE
          </div>
          <h2 className="text-xl font-bold mb-1">Become a Creator</h2>
          <p className="text-sm text-white/50">List your style bundles and earn money on every sale.</p>
        </div>
        <Button className="bg-gradient-to-r from-[#00C7D9] to-[#7C5BFA] text-black font-bold rounded-xl hover:opacity-90 shrink-0">
          <Sparkles className="w-4 h-4 mr-1.5" />
          Start Selling
        </Button>
      </div>

      {/* Filters */}
      <div className="glass rounded-2xl p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <Input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search bundles, creators, styles..."
              className="pl-10 bg-[#0A0A0B] border-white/5 h-11 rounded-xl"
            />
          </div>
          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger className="h-11 rounded-xl bg-[#0A0A0B] border-white/5 sm:w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">Most Popular</SelectItem>
              <SelectItem value="rating">Top Rated</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat ? "bg-[#7C5BFA] text-white" : "bg-white/5 text-white/50 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 text-[#00C7D9] animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((bundle, i) => (
            <motion.div
              key={bundle.id || i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`glass glass-hover rounded-2xl p-5 flex flex-col group ${
                bundle.is_featured ? "border border-[#00C7D9]/20" : ""
              }`}
            >
              {bundle.is_featured && (
                <div className="absolute -top-2 right-4 px-2 py-0.5 rounded-full bg-[#00C7D9] text-black text-[10px] font-bold">
                  ⭐ FEATURED
                </div>
              )}

              {/* Preview */}
              <div className="bg-[#0A0A0B] rounded-xl p-6 mb-4 text-center min-h-[80px] flex items-center justify-center">
                <span className="text-xl font-bold truncate">{bundle.preview_text}</span>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#7C5BFA]/15 text-[#7C5BFA] font-medium">{bundle.category}</span>
                  <span className="text-[10px] text-white/30">{bundle.style_count} styles</span>
                </div>
                <h3 className="font-bold text-base mb-1">{bundle.title}</h3>
                <p className="text-xs text-white/40 mb-3 line-clamp-2">{bundle.description}</p>

                <div className="flex items-center gap-3 mb-4 text-xs text-white/40">
                  <span className="flex items-center gap-1">
                    <span className="w-4 h-4 rounded-full bg-gradient-to-br from-[#00C7D9] to-[#7C5BFA] flex items-center justify-center text-[8px] font-bold text-black">
                      {bundle.creator_name?.[0] || "C"}
                    </span>
                    {bundle.creator_name}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400" fill="currentColor" />
                    {bundle.rating?.toFixed(1)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Download className="w-3 h-3" />
                    {bundle.downloads}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-lg font-bold">
                  {bundle.price === 0 ? "Free" : `$${bundle.price.toFixed(2)}`}
                </span>
                <Button
                  onClick={() => handlePurchase(bundle)}
                  disabled={purchased.has(bundle.id)}
                  size="sm"
                  className={`rounded-xl font-bold ${
                    purchased.has(bundle.id)
                      ? "bg-green-500/20 text-green-400"
                      : "bg-gradient-to-r from-[#00C7D9] to-[#7C5BFA] text-black hover:opacity-90"
                  }`}
                >
                  {purchased.has(bundle.id) ? (
                    <><Check className="w-3.5 h-3.5 mr-1" /> Owned</>
                  ) : (
                    bundle.price === 0 ? "Get Free" : "Buy Now"
                  )}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div className="text-center py-20 text-white/20">
          <Store className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p>No bundles found. Try a different search.</p>
        </div>
      )}
    </div>
  );
}