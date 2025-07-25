import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { X, Vote, Heart, Trophy, Star, Calendar, TrendingUp, TrendingDown, Target, Users } from "lucide-react";
import { usePlayerActions } from "@/hooks/usePlayerActions";
import { useVoteSync } from "@/hooks/useVoteSync";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useModalScrollClose } from "@/hooks/useModalScrollClose";
import { cn } from "@/lib/utils";
import type { Player } from "@/types";
import { supabase } from "@/lib/supabase";

// Fonction pour générer des stats mockées réalistes
function generateMockStats(playerName: string, position: string) {
  const baseStats = {
    goals: 0,
    assists: 0,
    matches: Math.floor(Math.random() * 40) + 20,
    rating: (Math.random() * 2 + 7).toFixed(1),
    trophies: ["Ligue 1", "Champions League"],
    whyFavorite: "Performances exceptionnelles cette saison avec des statistiques impressionnantes et une constance remarquable dans les grands matchs."
  };

  // Ajuster les stats selon la position
  if (position.toLowerCase().includes('attaquant') || position.toLowerCase().includes('ailier')) {
    baseStats.goals = Math.floor(Math.random() * 25) + 15;
    baseStats.assists = Math.floor(Math.random() * 10) + 5;
  } else if (position.toLowerCase().includes('milieu')) {
    baseStats.goals = Math.floor(Math.random() * 10) + 5;
    baseStats.assists = Math.floor(Math.random() * 15) + 10;
  } else {
    baseStats.goals = Math.floor(Math.random() * 5) + 1;
    baseStats.assists = Math.floor(Math.random() * 8) + 3;
  }

  return baseStats;
}

interface Player {
  id: string;
  name: string;
  position: string;
  club: string;
  photo: string;
  votes: number;
  isLiked?: boolean;
  stats?: {
    goals: number;
    assists: number;
    matches: number;
    rating: number;
  };
  trophies?: {
    club: string[];
    national: string[];
    total: number;
  };
  reason?: string;
}

interface PlayerDetailsModalProps {
  player: Player | null;
  isOpen: boolean;
  onClose: () => void;
  onVote: (playerId: string) => void;
  onLike: (playerId: string) => void;
}

const API_FOOTBALL_KEY = "abf38b7caa9a0897743e7f59ca1029fd";
const API_FOOTBALL_URL = "https://v3.football.api-sports.io";



export const PlayerDetailsModal = ({ 
  player, 
  isOpen, 
  onClose, 
  onVote, 
  onLike 
}: PlayerDetailsModalProps) => {
  const { toast } = useToast();
  const { user } = useAuth();
  const { voteForPlayer } = usePlayerActions();
  
  // Hook pour la fermeture par scroll
  const modalRef = useModalScrollClose({
    isOpen,
    onClose,
    threshold: 80,
    enabled: true
  });
  
  // State pour les stats API
  const [playerStats, setPlayerStats] = useState<any>(null);
  const [loadingStats, setLoadingStats] = useState(false);
  const [statsError, setStatsError] = useState<string | null>(null);
  const [isVoting, setIsVoting] = useState(false);
  const [voteCount, setVoteCount] = useState<number | null>(null);
  const { handleVoteWithSync } = useVoteSync();


  useEffect(() => {
    if (!player) return;
    
    // Utiliser directement les données du joueur depuis Supabase
    const playerStats = {
      goals: player.stats?.goals || 0,
      assists: player.stats?.assists || 0,
      matches: player.stats?.matches || 0,
      rating: player.stats?.rating || 0,
      trophies: player.stats?.trophies || [],
      whyFavorite: player.reason || "Performances exceptionnelles cette saison."
    };
    
    console.log('Processed playerStats:', playerStats);
    setPlayerStats(playerStats);
    setStatsError(null);
  }, [player]);

  // Synchronisation votes Supabase - utiliser la même source que Ranking
  useEffect(() => {
    if (!player || !supabase) return;
    let isMounted = true;
    const fetchVotes = async () => {
      try {
        // Utiliser la même source que Ranking (table players)
        const { data, error } = await supabase
          .from("players")
          .select("votes")
          .eq("id", player.id)
          .single();
        
        if (isMounted) {
          if (!error && data) {
            setVoteCount(data.votes || 0);
          } else {
            // Fallback sur la valeur du player
            setVoteCount(player.votes || 0);
          }
        }
      } catch (error) {
        console.error('Erreur lors de la récupération des votes:', error);
        if (isMounted) {
          setVoteCount(player.votes || 0);
        }
      }
    };
    fetchVotes();
    const interval = setInterval(fetchVotes, 5000); // Rafraîchir plus fréquemment
    return () => { isMounted = false; clearInterval(interval); };
  }, [player]);



  if (!player) return null;

  // Utiliser les stats du joueur ou des valeurs par défaut
  const stats = playerStats || {
    goals: 0,
    assists: 0,
    matches: 0,
    rating: 0,
    trophies: [],
    whyFavorite: "Aucune information disponible."
  };

  const handleVote = async () => {
    if (!player) return;
    
    setIsVoting(true);
    
    try {
      const success = await handleVoteWithSync(
        player.id, 
        player.name,
        async () => {
          // Callback de succès pour synchroniser les données depuis Supabase
          try {
            const { data, error } = await supabase
              .from("players")
              .select("votes")
              .eq("id", player.id)
              .single();
            
            if (!error && data) {
              setVoteCount(data.votes || 0);
            } else {
              // Fallback sur l'incrémentation locale
              setVoteCount(prev => (prev || 0) + 1);
            }
          } catch (error) {
            console.error('Erreur lors de la synchronisation des votes:', error);
            // Fallback sur l'incrémentation locale
            setVoteCount(prev => (prev || 0) + 1);
          }
          onVote(player.id);
        }
      );
      
      if (!success) {
        // Le vote a échoué ou l'utilisateur a déjà voté
        // Pas besoin de mettre à jour le compteur
      }
    } catch (error) {
      console.error('Erreur lors du vote:', error);
    } finally {
      setIsVoting(false);
    }
  };

  const handleLike = () => {
    onLike(player.id);
  };



  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        ref={modalRef}
        className="modal-smooth-close max-w-md mx-auto max-h-[90vh] overflow-y-auto p-0 bg-background border-border"
      >
        <DialogTitle className="sr-only">
          Détails du joueur {player.name}
        </DialogTitle>
        <DialogDescription className="sr-only">
          Détails complets du joueur sélectionné
        </DialogDescription>
        {/* Header avec photo */}
        <div className="relative">
          <div className="aspect-[4/3] overflow-hidden">
            <img 
              src={player.photo} 
              alt={player.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          </div>
          
          {/* Bouton fermer */}
          <Button
            size="sm"
            variant="ghost"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/40 text-white hover:bg-black/60"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </Button>

          {/* Infos principales */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">
                  {player.name}
                </h2>
                <div className="flex items-center gap-2">
                  <Badge className="bg-primary/90 text-primary-foreground">
                    {player.position}
                  </Badge>
                  <span className="text-white/80 text-sm">{player.club}</span>
                </div>
              </div>
              

            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Tabs */}
          <Tabs defaultValue="stats" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-muted/50">
              <TabsTrigger value="stats" className="text-xs">
                Statistiques
              </TabsTrigger>
              <TabsTrigger value="info" className="text-xs">
                Informations
              </TabsTrigger>
            </TabsList>

            <TabsContent value="stats" className="space-y-4 mt-6">

              {/* Stats de la saison */}
              <div>
                <h3 className="font-semibold text-gradient-gold mb-3">
                  Saison 2024-2025
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <Card className="card-golden">
                    <CardContent className="p-3 text-center">
                      <Target className="w-6 h-6 text-primary mx-auto mb-2" />
                      <div className="text-xl font-bold text-gradient-gold">
                        {stats.goals}
                      </div>
                      <div className="text-xs text-muted-foreground">Buts</div>
                    </CardContent>
                  </Card>
                  <Card className="card-golden">
                    <CardContent className="p-3 text-center">
                      <Users className="w-6 h-6 text-primary mx-auto mb-2" />
                      <div className="text-xl font-bold text-gradient-gold">
                        {stats.assists}
                      </div>
                      <div className="text-xs text-muted-foreground">Passes</div>
                    </CardContent>
                  </Card>
                  <Card className="card-golden">
                    <CardContent className="p-3 text-center">
                      <Calendar className="w-6 h-6 text-primary mx-auto mb-2" />
                      <div className="text-xl font-bold text-gradient-gold">
                        {stats.matches}
                      </div>
                      <div className="text-xs text-muted-foreground">Matchs</div>
                    </CardContent>
                  </Card>
                  <Card className="card-golden">
                    <CardContent className="p-3 text-center">
                      <Star className="w-6 h-6 text-primary mx-auto mb-2" />
                      <div className="text-xl font-bold text-gradient-gold">
                        {stats.rating}
                      </div>
                      <div className="text-xs text-muted-foreground">Note</div>
                    </CardContent>
                  </Card>
                </div>
              </div>
              {/* Trophées */}
              <div>
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-yellow-500" />
                  Trophées cette saison
                  {player?.trophies && player.trophies.total > 0 && (
                    <Badge className="bg-yellow-500/90 text-yellow-900 text-xs font-bold">
                      {player.trophies.total}
                    </Badge>
                  )}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {player?.trophies && player.trophies.total > 0 ? (
                    <>
                      {/* Trophées club */}
                      {player.trophies.club.length > 0 && (
                        <div className="w-full mb-2">
                          <span className="text-xs text-muted-foreground font-medium">Club:</span>
                        </div>
                      )}
                      {player.trophies.club.map((trophy, index) => (
                        <Badge key={`club-${index}`} variant="outline" className="btn-golden-outline">
                          <Trophy className="w-3 h-3 mr-1" />
                          {trophy}
                        </Badge>
                      ))}
                      {/* Trophées nationaux */}
                      {player.trophies.national.length > 0 && (
                        <div className="w-full mb-2 mt-3">
                          <span className="text-xs text-muted-foreground font-medium">Sélection:</span>
                        </div>
                      )}
                      {player.trophies.national.map((trophy, index) => (
                        <Badge key={`national-${index}`} variant="outline" className="btn-golden-outline bg-blue-500/10 border-blue-500/20">
                          <Trophy className="w-3 h-3 mr-1" />
                          {trophy}
                        </Badge>
                      ))}
                    </>
                  ) : (
                    <span className="text-xs text-muted-foreground">Aucun trophée</span>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="info" className="space-y-4 mt-6">
              {/* Pourquoi favori */}
              <div>
                <h3 className="font-semibold text-gradient-gold mb-3">
                  Pourquoi est-il favori ?
                </h3>
                <Card className="card-golden">
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {player?.reason || "Aucune information disponible."}
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Votes */}
              <div>
                <h4 className="font-medium mb-3">Votes de la communauté</h4>
                <Card className="card-golden">
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Vote className="w-5 h-5 text-primary" />
                      <span className="text-2xl font-bold text-gradient-gold">
                        {voteCount !== null ? voteCount.toLocaleString() : "…"}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      votes reçus au total
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Bouton de vote */}
          <Button
            className={`btn-golden w-full py-3 relative overflow-hidden ${
              isVoting ? 'animate-pulse' : ''
            }`}
            onClick={handleVote}
            disabled={isVoting}
          >
            {isVoting ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                Vote en cours...
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <Vote className="w-5 h-5" />
                Voter pour {player.name}
              </div>
            )}
            
            {isVoting && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 animate-[shimmer_2s_ease-in-out]" />
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};