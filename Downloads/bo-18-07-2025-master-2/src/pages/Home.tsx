import React from 'react';
import { useState, useEffect, useMemo } from "react";
import { PlayerCard } from "@/components/player/PlayerCard";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { ErrorState } from "@/components/common/ErrorState";
import { LiveScoreWidget, NewsFeed } from "@/components/ui/football-features";
import { PlayerDetailsModal } from "@/components/ui/player-details-modal";
import { NotificationCenter } from "@/components/ui/notification-center";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useSupabaseTable } from "@/hooks/useSupabaseTable";
import { useBallonDorOdds } from "@/hooks/useBallonDorOdds";
import { Link } from "react-router-dom";
import type { Player } from "@/types";
import { Trophy } from "lucide-react";
import playersData from '@/data/players.json';

function getCountdown(targetDate: Date) {
  const now = new Date();
  const diff = Math.max(0, targetDate.getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export default function Home() {
  const { isAuthenticated } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<any>(null);
  const [showPlayerDetails, setShowPlayerDetails] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3);
  const { toast } = useToast();

  // Forcer l'utilisation des données locales pour les cotes bookmakers (comme dans Ranking)
  const players = playersData as Player[];
  
  // Hook pour les vraies cotes du Ballon d'Or 2025
  const { 
    odds: bookmakerOdds, 
    topFavorites,
    loading: oddsLoading, 
    error: oddsError, 
    lastUpdate: oddsLastUpdate, 
    isLive,
    refreshOdds,
    refreshLiveOdds 
  } = useBallonDorOdds(players);

  // Top 5 calculé selon les vraies cotes bookmakers (comme dans Ranking)
  const top5Ranking = useMemo(() => {
    if (!players || players.length === 0) {
      return [];
    }

    return players
      .sort((a, b) => {
        const oddsA = bookmakerOdds[a.id]?.odds || 999;
        const oddsB = bookmakerOdds[b.id]?.odds || 999;
        return oddsA - oddsB; // Tri par cotes croissantes (meilleure cote = favori)
      })
      .slice(0, 5)
      .map((player, index) => ({
        ...player,
        rank: index + 1,
        odds: bookmakerOdds[player.id]?.odds || 999,
        bookmaker: bookmakerOdds[player.id]?.bookmaker || 'Unknown',
        confidence: bookmakerOdds[player.id]?.confidence || 0
      }));
  }, [players, bookmakerOdds]);

  const handleViewDetails = (player: Player) => {
    setSelectedPlayer(player);
    setShowPlayerDetails(true);
  };

  const ceremonyDate = new Date("2025-10-30T20:00:00");
  const [countdown, setCountdown] = useState(() => getCountdown(ceremonyDate));
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getCountdown(ceremonyDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [ceremonyDate]);

  const handleVote = async (playerId: string) => {
    console.log('Vote enregistré pour le joueur:', playerId);
    
    toast({
      title: "Vote enregistré",
      description: "Votre vote a été pris en compte",
    });
  };

  const handleNotificationClick = () => {
    setShowNotifications(true);
    setNotificationCount(0); // Reset notification count when opened
  };

  return (
    <>
      <header className="bg-card/95 backdrop-blur-md border-b border-border/50 sticky top-0 z-40">
        <div className="flex items-center justify-between p-4 mx-auto max-w-md">
          <div className="flex items-center gap-3">
            <Trophy className="w-10 h-10 text-primary animate-float" />
            <div>
              <h1 className="text-gradient-gold font-bold text-lg">Ballon d'Or</h1>
              <p className="text-xs text-muted-foreground">2025</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button 
              size="sm" 
              variant="ghost" 
              className="relative"
              onClick={handleNotificationClick}
            >
              <Bell className="w-5 h-5" />
              {notificationCount > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center animate-pulse">
                  <span className="text-xs text-primary-foreground font-bold">
                    {notificationCount}
                  </span>
                </div>
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Contenu principal */}
      <main className="mx-auto p-4 space-y-6 animate-fade-in max-w-md">
        {/* Countdown moderne */}
        <div className="flex flex-col items-center justify-center gap-2 py-4">
          <div className="flex items-center gap-3 bg-gradient-to-r from-gold/20 via-primary/10 to-accent/20 rounded-xl px-6 py-3 shadow-lg">
            <svg className="w-8 h-8 text-gold animate-glow" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>
            <div className="flex flex-col items-center">
              <span className="text-gradient-gold font-bold text-lg">Cérémonie officielle</span>
              <span className="text-xs text-muted-foreground">30 Octobre 2025, 20h00</span>
            </div>
          </div>
          <div className="flex gap-4 mt-2 text-center">
            <div className="flex flex-col items-center">
              <span className="text-2xl font-extrabold text-gradient-gold">{countdown.days}</span>
              <span className="text-xs text-muted-foreground">Jours</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-extrabold text-gradient-gold">{String(countdown.hours).padStart(2, '0')}</span>
              <span className="text-xs text-muted-foreground">Heures</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-extrabold text-gradient-gold">{String(countdown.minutes).padStart(2, '0')}</span>
              <span className="text-xs text-muted-foreground">Min</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-extrabold text-gradient-gold">{String(countdown.seconds).padStart(2, '0')}</span>
              <span className="text-xs text-muted-foreground">Sec</span>
            </div>
          </div>
        </div>
        {/* Section Hero */}
        <div className="text-center space-y-4">
          
          <div>
            <h2 className="text-2xl font-bold text-gradient-gold mb-2">
              Votez pour votre favori
            </h2>
            <p className="text-muted-foreground">
              Découvrez les candidats au Ballon d'Or 2025 et participez aux votes de la communauté
            </p>
          </div>
        </div>

        {/* Loading state */}
        {oddsLoading && (
          <div className="text-center py-8">
            <LoadingSpinner size="lg" text="Chargement des cotes..." />
          </div>
        )}

        {/* Error state */}
        {oddsError && (
          <ErrorState 
            title="Erreur de chargement des cotes"
            message={oddsError}
            onRetry={() => window.location.reload()}
          />
        )}



        {/* Top 5 Classement réel */}
        {!oddsLoading && players.length > 0 && (
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-xl font-bold mb-2 text-gradient-gold">Top 5 Cotes Bookmakers</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Cotes réelles du Ballon d'Or 2025
              {isLive && (
                <span className="ml-2 text-green-500">🔴 Live</span>
              )}
            </p>
          </div>
          <div className="grid gap-4">
            {top5Ranking.map((player, index) => (
              <PlayerCard
                key={`${player.name}-${player.ranking}`}
                player={player}
                onViewDetails={handleViewDetails}
                variant="default"
                displayType="bookmakers"
                bookmakerOdds={player.odds}
                bookmaker={player.bookmaker}
                confidence={player.confidence}
              />
            ))}
          </div>
        </div>
        )}

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-muted to-card p-6 rounded-2xl text-center space-y-4 border border-border/50">
          <h3 className="text-xl font-bold text-gradient-gold">
            Votre vote compte !
          </h3>
          <p className="text-sm text-muted-foreground">
            Rejoignez des milliers de fans et votez pour le prochain Ballon d'Or
          </p>
          <Link to="/ranking" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 btn-golden w-full">
            Découvrir tous les candidats
          </Link>
        </div>
      </main>

      {/* Modales */}

      <PlayerDetailsModal
        player={selectedPlayer}
        isOpen={showPlayerDetails}
        onClose={() => setShowPlayerDetails(false)}
        onVote={handleVote}
        onLike={() => {}}
      />

      <NotificationCenter
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
      />
    </>
  );
}