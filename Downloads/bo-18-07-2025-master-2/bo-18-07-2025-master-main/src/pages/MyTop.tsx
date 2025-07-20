import React, { useState, useEffect } from "react";
import SwipeCards from "@/components/mytop/SwipeCards";
import CreateTop3Modal from "@/components/mytop/CreateTop3Modal";
import PopularTopsModal from "@/components/mytop/PopularTopsModal";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useSupabaseTable } from "@/hooks/useSupabaseTable";
import { Player, SharedTop } from '@/types/types';
import { Trophy, Heart, Sparkles, Users, TrendingUp, Flame } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

function MyTop() {
  const [likedPlayers, setLikedPlayers] = useState<Player[]>([]);
  const [mySharedTops, setMySharedTops] = useState<SharedTop[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showPopularModal, setShowPopularModal] = useState(false);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [popularTab, setPopularTab] = useState<'trending' | 'recent' | 'my-tops'>('trending');
  const { toast } = useToast();

  // Charger les joueurs depuis Supabase
  const {
    data: playersData,
    loading,
    error
  } = useSupabaseTable<Player>('players', undefined, 'id, slug, name, position, club, photo, votes, country, age, ranking, trend');

  // Déclencher les modals automatiquement selon le nombre de likes
  useEffect(() => {
    if (likedPlayers.length === 3) {
      setShowCreateModal(true);
      toast({
        title: "🏆 Top 3 prêt !",
        description: "Créez votre Top 3 personnalisé maintenant",
      });
    }
  }, [likedPlayers.length, toast]);

  const handleLike = (player: Player) => {
    if (likedPlayers.length >= 3) {
      toast({
        title: "✋ Limite atteinte",
        description: "Maximum 3 joueurs dans votre Top 3",
        variant: "destructive"
      });
      return;
    }
    if (!likedPlayers.find(p => p.id === player.id)) {
      setLikedPlayers(prev => [...prev, player]);
      setSwipeDirection('right');
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentPlayerIndex(prev => (prev + 1) % playersData.length);
        setIsAnimating(false);
        setSwipeDirection(null);
      }, 300);
      toast({
        title: `❤️ ${player.name} ajouté !`,
        description: `${likedPlayers.length + 1}/3 joueurs dans votre Top 3`,
      });
    }
  };

  const handleDislike = () => {
    setSwipeDirection('left');
    setIsAnimating(true);
    
    setTimeout(() => {
      setCurrentPlayerIndex(prev => (prev + 1) % playersData.length);
      setIsAnimating(false);
      setSwipeDirection(null);
    }, 300);
  };

  const handleRemoveLike = (id: string) => {
    setLikedPlayers(prev => prev.filter(p => p.id !== id));
    toast({
      title: "🗑️ Joueur retiré",
      description: "Joueur supprimé de votre sélection",
    });
  };

  const handleReorder = (newOrder: Player[]) => {
    setLikedPlayers(newOrder);
  };

  const handleValidateTop = (orderedPlayers: Player[]) => {
    const newTop: SharedTop = {
      id: `mytop-${Date.now()}`,
      userId: "current-user",
      userName: "Vous",
      userAvatar: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=50&h=50&fit=crop",
      title: `Mon Top 3 personnalisé`,
      players: orderedPlayers,
      topType: "top3",
      likes: 0,
      shares: 0,
      createdAt: new Date(),
      isLiked: false,
      comments: [],
      commentCount: 0
    };
    setMySharedTops(prev => [newTop, ...prev]);
    setShowCreateModal(false);
    setPopularTab('my-tops');
    setShowPopularModal(true);
    toast({
      title: "🎉 Top 3 créé avec succès !",
      description: `Votre Top 3 a été publié`,
    });
  };

  const handleCloseCreate = () => setShowCreateModal(false);
  const handleClosePopular = () => setShowPopularModal(false);
  const handleContinueSwipe = () => setShowCreateModal(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-neutral-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white">Chargement des joueurs...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-neutral-900 flex items-center justify-center">
        <div className="text-center text-red-400">
          <p>Erreur: {error}</p>
          <p className="text-sm mt-2">Vérifiez votre connexion</p>
        </div>
      </div>
    );
  }

  const currentPlayer = playersData[currentPlayerIndex];

  return (
    <div className="h-screen bg-gradient-to-br from-black via-zinc-900 to-neutral-900 relative overflow-x-hidden flex flex-col pb-24">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,191,36,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(251,191,36,0.05),transparent_40%)]" />

      {/* Header social moderne */}
      <header className="relative z-10 px-4 pt-4 pb-2 flex flex-col gap-2 items-center sm:px-6 sm:pt-8 sm:pb-4">
        <div className="flex items-center gap-3 w-full justify-between">
          <div className="flex items-center gap-3">
            <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=50&h=50&fit=crop" alt="avatar" className="w-10 h-10 rounded-full border-2 border-primary/60 shadow" />
            <div>
              <h1 className="text-2xl font-bold text-white">Mon Top 3 Ballon d'Or</h1>
              <p className="text-xs text-zinc-400">Sélectionne tes 3 favoris 2025</p>
            </div>
          </div>
          <Button
            className="rounded-full bg-gradient-to-r from-primary to-accent text-white font-bold shadow-lg px-4 py-2 text-sm hover:scale-105 transition"
            onClick={() => setShowCreateModal(true)}
            disabled={likedPlayers.length !== 3}
          >
            Créer mon Top 3
          </Button>
        </div>
        {/* Progress bar moderne */}
        <div className="w-full mt-2 bg-white/10 rounded-full h-2 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-pink-500 to-primary transition-all duration-500"
            style={{ width: `${(likedPlayers.length / 3) * 100}%` }}
          />
        </div>
      </header>

      {/* Sélection façon bulle/story moderne - placée au-dessus des cartes */}
      {likedPlayers.length > 0 && (
        <div className="w-full flex justify-center gap-2 px-1 animate-fade-in mb-2">
          {likedPlayers.map((player, idx) => (
            <div key={player.id} className="flex flex-col items-center group">
              <div className={`relative w-12 h-12 rounded-full border-2 shadow-lg transition-all duration-200 bg-gradient-to-br from-primary/60 to-accent/40 flex items-center justify-center group-hover:scale-105 ${idx === 0 ? 'border-yellow-400' : idx === 1 ? 'border-gray-400' : 'border-amber-600'}`}>
                <img src={player.photo} alt={player.name} className="w-10 h-10 rounded-full object-cover" />
                {/* Badge de rang */}
                <div className={`absolute -top-2 -right-2 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shadow-md ${idx === 0 ? 'bg-yellow-400 text-black' : idx === 1 ? 'bg-gray-400 text-white' : 'bg-amber-600 text-white'}`}>{idx + 1}</div>
              </div>
              <div className="text-[10px] text-white mt-1 font-semibold truncate max-w-[48px] text-center drop-shadow-sm">
                {player.name}
              </div>
              <button onClick={() => handleRemoveLike(player.id)} className="text-red-400 text-xs mt-1 opacity-80 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-400 rounded-full transition">
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
      {/* Zone de swipe moderne, social cards */}
      <div className="flex-1 flex flex-col items-center justify-center px-1 py-2 gap-2 w-full max-w-md mx-auto min-h-0">
        {currentPlayer ? (
          <div className="w-full flex justify-center">
            <SwipeCards
              players={[currentPlayer]}
              onLike={handleLike}
              onDislike={handleDislike}
              likedIds={likedPlayers.map(p => p.id)}
            />
          </div>
        ) : (
          <div className="text-center text-white opacity-70">Plus de joueurs à swiper !</div>
        )}
      </div>

      {/* Actions bar style Tinder */}
      <div className="fixed bottom-24 left-0 right-0 z-20">
        <div className="flex items-center justify-center gap-6 px-6">
          {/* Bouton Dislike */}
          <Button
            size="lg"
            className="w-16 h-16 rounded-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 shadow-2xl border-4 border-white/20"
            onClick={handleDislike}
          >
            <span className="text-2xl">✕</span>
          </Button>

          {/* Bouton Tops populaires */}
          <Button
            size="lg"
            variant="outline"
            className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20"
            onClick={() => setShowPopularModal(true)}
          >
            <TrendingUp className="w-6 h-6 text-white" />
          </Button>

          {/* Bouton Super Like */}
          <Button
            size="lg"
            className="w-12 h-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 shadow-2xl border-4 border-white/20"
            onClick={() => handleLike(currentPlayer)}
          >
            <span className="text-xl">⭐</span>
          </Button>

          {/* Bouton Like */}
          <Button
            size="lg"
            className="w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 shadow-2xl border-4 border-white/20"
            onClick={() => handleLike(currentPlayer)}
          >
            <Heart className="w-8 h-8 text-white" />
          </Button>
        </div>
      </div>

      {/* Modales */}
      <CreateTop3Modal
        isOpen={showCreateModal}
        onClose={handleCloseCreate}
        likedPlayers={likedPlayers}
        onRemoveLike={handleRemoveLike}
        onReorder={handleReorder}
        onValidate={handleValidateTop}
        onContinueSwipe={handleContinueSwipe}
      />
      <PopularTopsModal
        isOpen={showPopularModal}
        onClose={handleClosePopular}
        sharedTops={mySharedTops}
        initialTab={popularTab}
      />
    </div>
  );
}

export default MyTop;