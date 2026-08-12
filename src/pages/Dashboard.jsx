import React, { useState, useEffect } from "react";
import { LayoutDashboard, Type, AtSign, FileText, Search, Heart, Trash2, Crown, Zap, Shield, AlertTriangle } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CopyButton from "@/components/shared/CopyButton";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";

const typeIcons = {
  fancy_text: Type,
  username: AtSign,
  bio: FileText,
  symbol_art: Search,
  translation: Search,
};
const typeColors = {
  fancy_text: "#00C7D9",
  username: "#7C5BFA",
  bio: "#00C7D9",
  symbol_art: "#7C5BFA",
  translation: "#00C7D9",
};

export default function Dashboard() {
  const [creations, setCreations] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [allCreations, allFavs, me] = await Promise.all([
        base44.entities.Creation.list('-created_date', 50),
        base44.entities.FavoriteSymbol.list('-created_date', 50),
        base44.auth.me(),
      ]);
      setCreations(allCreations);
      setFavorites(allFavs);
      setUser(me);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const deleteCreation = async (id) => {
    await base44.entities.Creation.delete(id);
    setCreations(prev => prev.filter(c => c.id !== id));
    toast({ title: "Deleted" });
  };

  const deleteFav = async (id) => {
    await base44.entities.FavoriteSymbol.delete(id);
    setFavorites(prev => prev.filter(f => f.id !== id));
  };

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDeleteAccount = async () => {
    setDeleting(true);
    try {
      await base44.functions.invoke("delete-account", {});
      await base44.auth.logout("/login");
    } catch (err) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
      setDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  const stats = {
    total: creations.length,
    texts: creations.filter(c => c.type === "fancy_text").length,
    usernames: creations.filter(c => c.type === "username").length,
    bios: creations.filter(c => c.type === "bio").length,
    symbols: favorites.length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-[#00C7D9] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Welcome */}
      <div className="glass rounded-2xl p-6 mb-8 glow-cyan">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold mb-1">
              Welcome back{user?.full_name ? `, ${user.full_name}` : ""} ✨
            </h1>
            <p className="text-white/40 text-sm">
              You have {stats.total} creations and {stats.symbols} saved symbols
            </p>
          </div>
          <Link to="/pricing">
            <Button className="bg-gradient-to-r from-[#00C7D9] to-[#7C5BFA] text-black font-bold rounded-xl hover:opacity-90">
              <Crown className="w-4 h-4 mr-1.5" />
              Upgrade Plan
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {[
          { label: "Styled Texts", value: stats.texts, icon: Type, color: "#00C7D9" },
          { label: "Usernames", value: stats.usernames, icon: AtSign, color: "#7C5BFA" },
          { label: "Bios", value: stats.bios, icon: FileText, color: "#00C7D9" },
          { label: "Symbols", value: stats.symbols, icon: Heart, color: "#7C5BFA" },
        ].map(stat => (
          <div key={stat.label} className="glass rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
              <span className="text-xs text-white/40">{stat.label}</span>
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="creations">
        <TabsList className="bg-[#1A1A1C] border border-white/5 mb-6">
          <TabsTrigger value="creations" className="data-[state=active]:bg-[#00C7D9]/10 data-[state=active]:text-[#00C7D9]">
            My Creations
          </TabsTrigger>
          <TabsTrigger value="symbols" className="data-[state=active]:bg-[#7C5BFA]/10 data-[state=active]:text-[#7C5BFA]">
            Saved Symbols
          </TabsTrigger>
        </TabsList>

        <TabsContent value="creations">
          {creations.length === 0 ? (
            <div className="text-center py-16 text-white/20">
              <LayoutDashboard className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p className="mb-4">No creations yet</p>
              <Link to="/generator">
                <Button variant="outline" className="border-white/10 text-white/60">Start Creating</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {creations.map((c, i) => {
                const Icon = typeIcons[c.type] || Type;
                const color = typeColors[c.type] || "#00C7D9";
                return (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.02 }}
                    className="glass glass-hover rounded-xl p-4 flex items-center justify-between gap-4 group"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${color}15` }}>
                        <Icon className="w-4 h-4" style={{ color }} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm truncate font-medium">{c.output_text}</p>
                        <p className="text-xs text-white/30">{c.style} · {c.type?.replace("_", " ")}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <CopyButton text={c.output_text} />
                      <button onClick={() => deleteCreation(c.id)} className="text-white/20 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="symbols">
          {favorites.length === 0 ? (
            <div className="text-center py-16 text-white/20">
              <Heart className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p className="mb-4">No saved symbols yet</p>
              <Link to="/symbols">
                <Button variant="outline" className="border-white/10 text-white/60">Browse Symbols</Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-3">
              {favorites.map((f, i) => (
                <div key={f.id} className="glass rounded-xl aspect-square flex items-center justify-center text-2xl relative group cursor-pointer" onClick={() => { navigator.clipboard.writeText(f.symbol); toast({ title: "Copied!", description: f.symbol }); }}>
                  {f.symbol}
                  <button
                    onClick={(e) => { e.stopPropagation(); deleteFav(f.id); }}
                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-2.5 h-2.5 text-white" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Security */}
      <div className="mt-8 glass rounded-2xl p-6 border border-red-500/10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-lg bg-red-500/10 flex items-center justify-center">
            <Shield className="w-4 h-4 text-red-400" />
          </div>
          <div>
            <h3 className="font-bold">Security</h3>
            <p className="text-xs text-white/40">Manage your account security and data</p>
          </div>
        </div>

        {showDeleteConfirm ? (
          <div className="rounded-xl bg-red-500/5 border border-red-500/20 p-4">
            <div className="flex items-start gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
              <p className="text-sm text-white/70">
                This will permanently delete your account and all associated data. This action cannot be undone.
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={handleDeleteAccount}
                disabled={deleting}
                className="bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl"
              >
                {deleting ? (
                  <><div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-1.5" /> Deleting...</>
                ) : (
                  "Yes, Delete Forever"
                )}
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowDeleteConfirm(false)}
                className="border-white/10 text-white/60"
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <Button
            variant="outline"
            onClick={() => setShowDeleteConfirm(true)}
            className="border-red-500/20 text-red-400 hover:bg-red-500/10 hover:text-red-400"
          >
            <Trash2 className="w-4 h-4 mr-1.5" />
            Delete Account
          </Button>
        )}
      </div>
    </div>
  );
}