import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Vote, Eye, TrendingUp, TrendingDown, Trophy, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import type { Player } from "@/types/database";
import { supabase } from "@/lib/supabase";

interface PlayerCardProps {
  player: Player;
  variant?: "default" | "compact" | "featured";
  showActions?: boolean;
  onViewDetails?: (player: Player) => void;
  className?: string;
  displayType?: "votes" | "bookmakers";
  bookmakerOdds?: number;
  bookmaker?: string;
  confidence?: number;
}

export function PlayerCard({ 
  player, 
  variant = "default", 
  showActions = true,
  onViewDetails,
  className,
  displayType = "votes",
  bookmakerOdds,
  bookmaker,
  confidence
}: PlayerCardProps) {
  const navigate = useNavigate();
  const [voteCount, setVoteCount] = useState<number | null>(player.votes || 0);

  // Synchronisation votes Supabase
  useEffect(() => {
    if (!player || !supabase) return;
    let isMounted = true;
    const fetchVotes = async () => {
      try {
        const { count, error } = await supabase
          .from("user_votes")
          .select("*", { count: "exact", head: true })
          .eq("player_id", player.id);
        
        if (isMounted) {
          // Utiliser le count de Supabase ou la valeur de player.votes comme fallback
          const voteCount = !error && typeof count === 'number' ? count : (player.votes || 0);
          setVoteCount(voteCount);
        }
      } catch (error) {
        console.error('Erreur lors de la récupération des votes:', error);
        if (isMounted) {
          setVoteCount(player.votes || 0);
        }
      }
    };
    fetchVotes();
    const interval = setInterval(fetchVotes, 10000);
    return () => { isMounted = false; clearInterval(interval); };
  }, [player]);



  const handleViewDetails = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onViewDetails) {
      onViewDetails(player);
    } else if (player.slug) {
      navigate(`/player/${player.slug}`);
    }
  };

  const getTrendIcon = () => {
    if (!player.trend) return null;
    return player.trend === 'up' ? (
      <TrendingUp className="w-4 h-4 text-green-500" />
    ) : player.trend === 'down' ? (
      <TrendingDown className="w-4 h-4 text-red-500" />
    ) : null;
  };

  const cardVariants = {
    default: "card-golden group cursor-pointer hover:scale-[1.02] transition-all duration-300",
    compact: "bg-card/50 border border-border/50 rounded-lg hover:bg-card transition-colors",
    featured: "card-golden relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-primary/5 before:to-accent/5"
  };

  if (variant === "compact") {
    return (
      <div className={cn(cardVariants.compact, className)}>
        <div className="flex items-center gap-3 p-3">
          <Avatar className="w-12 h-12">
            <AvatarImage src={player.photo} alt={player.name} />
            <AvatarFallback>{player.name.slice(0, 2)}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold truncate">{player.name}</h4>
            <p className="text-sm text-muted-foreground truncate">{player.club}</p>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="outline" className="text-xs">{player.position}</Badge>
              {player.ranking && (
                <span className="text-xs text-muted-foreground">#{player.ranking}</span>
              )}
              {/* Badge trophées pour version compacte */}
              {player.trophies && player.trophies.total > 0 && (
                <Badge className="bg-yellow-500/90 text-yellow-900 text-xs font-bold flex items-center gap-1">
                  <Trophy className="w-2 h-2" />
                  {player.trophies.total}
                </Badge>
              )}
            </div>
          </div>
          
          <div className="text-right">
            <div className="flex items-center gap-1">
              {displayType === "bookmakers" ? (
                <>
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium text-green-500">
                    {player.bookmakerOdds ? player.bookmakerOdds.toFixed(1) : "…"}
                  </span>
                </>
              ) : (
                <>
                  <Vote className="w-4 h-4 text-primary" />
                  <span 
                    className="text-sm font-medium transition-all duration-300"
                    key={voteCount} // Force re-render pour animation
                  >
                    {voteCount !== null ? voteCount.toLocaleString() : (player.votes || 0).toLocaleString()}
                  </span>
                </>
              )}
            </div>
            {getTrendIcon()}
          </div>
        </div>
      </div>
    );
  }

  return (
    <Card className={cn(cardVariants[variant], className)}>
      <CardContent className="p-0">
        {/* Image du joueur */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img 
            src={player.photo} 
            alt={player.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge className="bg-primary/90 text-primary-foreground text-xs">
              {player.position}
            </Badge>
            {player.ranking && (
              <Badge variant="secondary" className="text-xs">
                #{player.ranking}
              </Badge>
            )}
            {/* Badge trophées */}
            {player.trophies && player.trophies.total > 0 && (
              <Badge className="bg-yellow-500/90 text-yellow-900 text-xs font-bold flex items-center gap-1">
                <Trophy className="w-3 h-3" />
                {player.trophies.total}
              </Badge>
            )}
          </div>
          
          {/* Trend et votes/cotes */}
          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            {getTrendIcon()}
            <div className="flex items-center gap-1 bg-black/40 backdrop-blur-sm rounded-full px-2 py-1">
                          {displayType === "bookmakers" ? (
              <>
                <TrendingUp className="w-3 h-3 text-green-400" />
                <div className="flex flex-col items-end">
                  <span className="text-xs text-white font-medium">
                    {bookmakerOdds ? bookmakerOdds.toFixed(1) : "…"}
                  </span>
                  {bookmaker && (
                    <span className="text-xs text-green-300/80">
                      {bookmaker}
                    </span>
                  )}
                  {confidence && (
                    <div 
                      className="w-1 h-1 rounded-full mt-1"
                      style={{
                        backgroundColor: confidence >= 80 ? '#10b981' : 
                                       confidence >= 60 ? '#f59e0b' : '#ef4444'
                      }}
                      title={`Confiance: ${confidence}%`}
                    />
                  )}
                </div>
              </>
            ) : (
                <>
                  <Vote className="w-3 h-3 text-primary" />
                  <span 
                    className="text-xs text-white font-medium transition-all duration-300"
                    key={voteCount} // Force re-render pour animation
                  >
                    {voteCount !== null ? voteCount.toLocaleString() : "…"}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Informations */}
        <div className="p-4 space-y-3">
          <div>
            <h3 className="font-bold text-lg text-gradient-gold leading-tight">
              {player.name}
            </h3>
            <p className="text-sm text-muted-foreground">{player.club}</p>
            {player.country && player.age && (
              <p className="text-xs text-muted-foreground mt-1">
                {player.country} • {player.age} ans
              </p>
            )}
            
            {/* Affichage des trophées */}
            {player.trophies && player.trophies.total > 0 && (
              <div className="mt-2 space-y-1">
                <div className="flex items-center gap-1 text-xs text-yellow-600 font-medium">
                  <Trophy className="w-3 h-3" />
                  <span>{player.trophies.total} trophée{player.trophies.total > 1 ? 's' : ''} (2024-25)</span>
                </div>
                
                {/* Trophées club */}
                {player.trophies.club.length > 0 && (
                  <div className="text-xs text-muted-foreground">
                    <span className="font-medium">Club:</span> {player.trophies.club.join(', ')}
                  </div>
                )}
                
                {/* Trophées nationaux */}
                {player.trophies.national.length > 0 && (
                  <div className="text-xs text-muted-foreground">
                    <span className="font-medium">Sélection:</span> {player.trophies.national.join(', ')}
                  </div>
                )}
              </div>
            )}
            
            {/* Affichage des distinctions individuelles */}
            {player.individual_awards && player.individual_awards.length > 0 && (
              <div className="mt-2 space-y-1">
                <div className="flex items-center gap-1 text-xs text-blue-600 font-medium">
                  <Award className="w-3 h-3" />
                  <span>Distinctions individuelles</span>
                </div>
                <div className="space-y-1">
                  {player.individual_awards.slice(0, 3).map((award, index) => (
                    <div key={index} className="text-xs text-muted-foreground flex items-center gap-1">
                      <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                      <span>{award}</span>
                    </div>
                  ))}
                  {player.individual_awards.length > 3 && (
                    <div className="text-xs text-blue-500 font-medium">
                      +{player.individual_awards.length - 3} autres distinctions
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          {showActions && (
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 btn-golden-outline"
                onClick={handleViewDetails}
              >
                <Eye className="w-4 h-4 mr-2" />
                Voir fiche
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}