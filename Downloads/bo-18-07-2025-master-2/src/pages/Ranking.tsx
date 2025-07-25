import React, { useState, useEffect, useMemo } from 'react';
import { Trophy, Medal, Award, TrendingUp, Users, Newspaper, ChevronRight, BarChart3, RefreshCw } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useSupabaseTable } from '@/hooks/useSupabaseTable';
import { useBallonDorOdds } from '@/hooks/useBallonDorOdds';
import { Player } from '@/types';
import playersData from '@/data/players.json';
import { PlayerDetailsModal } from '@/components/ui/player-details-modal';

export default function Ranking() {
  const [activeTab, setActiveTab] = useState("community");
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const { toast } = useToast();
  const { data: supabasePlayers, refetch } = useSupabaseTable('players', { orderBy: { column: 'ranking', ascending: true } });

  // Utiliser les données Supabase pour les votes (filtre Fans) et les données locales pour les cotes bookmakers
  const supabasePlayersWithVotes = supabasePlayers as Player[] || [];
  const localPlayersForOdds = playersData as Player[];
  
  // Log pour déboguer les données des joueurs
  console.log('Supabase players (for votes):', supabasePlayersWithVotes.length);
  console.log('Local players (for odds):', localPlayersForOdds.length);
  console.log('Top 5 Supabase players with votes:', supabasePlayersWithVotes.slice(0, 5).map(p => ({ name: p.name, ranking: p.ranking, votes: p.votes, id: p.id })));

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
  } = useBallonDorOdds(localPlayersForOdds);

  // Mémoriser les probabilités médias basées sur le classement
  const mediaProbs = useMemo(() => {
    if (!localPlayersForOdds || localPlayersForOdds.length === 0) {
      return {};
    }

    const mediaResults: Record<string, number> = {};
    
    // Trier les joueurs par ranking
    const sortedPlayers = [...localPlayersForOdds].sort((a, b) => (a.ranking || 999) - (b.ranking || 999));
    
    sortedPlayers.forEach((p, index) => {
      // Pourcentage décroissant selon le rang (meilleur rang = plus haut pourcentage)
      mediaResults[p.id] = Math.max(5, 25 - index * 0.5);
    });

    return mediaResults;
  }, [localPlayersForOdds]);

  // Mémoriser les classements pour éviter les recalculs
  const rankings = useMemo(() => {
    // Utiliser Supabase pour les votes (filtre Fans) et local pour les autres
    const playersForVotes = supabasePlayersWithVotes.length > 0 ? supabasePlayersWithVotes : localPlayersForOdds;
    const playersForOthers = localPlayersForOdds;

    if (!playersForVotes || playersForVotes.length === 0) {
      return {
        communityRanking: [],
        mediaRanking: [],
        bookmakersRanking: []
      };
    }

    // Trier par votes pour le classement communauté (fans) - utiliser Supabase
    const communityRanking = [...playersForVotes]
      .sort((a, b) => (b.votes || 0) - (a.votes || 0))
      .map((p, i) => ({ 
        ...p, 
        points: 5000 - i * 100, 
        rank: i + 1 
      }));

    // Variante pour les médias (basée sur le ranking officiel) - utiliser local
    const mediaRanking = [...playersForOthers]
      .sort((a, b) => (a.ranking || 999) - (b.ranking || 999))
      .map((p, i) => ({ 
        ...p, 
        points: 4800 - i * 90, 
        percentage: mediaProbs[p.id] || 0,
        rank: i + 1 
      }));

    // Variante pour les bookmakers (basée sur les vraies cotes du Ballon d'Or) - utiliser local
    const bookmakersRanking = [...playersForOthers]
      .sort((a, b) => {
        const oddsA = bookmakerOdds[a.id]?.odds || 999;
        const oddsB = bookmakerOdds[b.id]?.odds || 999;
        return oddsA - oddsB; // Tri par cotes croissantes (meilleure cote = favori)
      })
      .map((p, i) => ({ 
        ...p, 
        points: 4700 - i * 80, 
        odds: bookmakerOdds[p.id]?.odds || 999,
        bookmaker: bookmakerOdds[p.id]?.bookmaker || 'Unknown',
        confidence: bookmakerOdds[p.id]?.confidence || 0,
        rank: i + 1 
      }));

    // Log pour déboguer
    console.log('Bookmakers ranking top 5:', bookmakersRanking.slice(0, 5).map(p => ({ 
      name: p.name, 
      odds: p.odds, 
      bookmaker: p.bookmaker,
      ranking: p.ranking 
    })));

    return { communityRanking, mediaRanking, bookmakersRanking };
  }, [supabasePlayersWithVotes, localPlayersForOdds, mediaProbs, bookmakerOdds]);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-5 h-5 text-yellow-500" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />;
      case 3:
        return <Award className="w-5 h-5 text-amber-600" />;
      default:
        return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>;
    }
  };

  // Mémoriser le classement actuel
  const currentRanking = useMemo(() => {
    switch (activeTab) {
      case "media":
        return rankings.mediaRanking;
      case "bookmakers":
        return rankings.bookmakersRanking;
      default: // fans
        return rankings.communityRanking;
    }
  }, [activeTab, rankings]);
  
  const top3 = currentRanking.slice(0, 3);

  return (
    <div className="ranking-page">
      {/* Header mobile-first */}
      <header className="bg-card/95 backdrop-blur-md border-b border-border/50 sticky top-0 z-40">
        <div className="flex items-center justify-between p-4 mx-auto max-w-xl">
          <div className="flex items-center gap-3">
            <Trophy className="w-10 h-10 text-primary animate-float" />
            <div>
              <h1 className="text-gradient-gold font-bold text-lg">Classement</h1>
              <p className="text-xs text-muted-foreground">Ballon d'Or 2025</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="text-right">
              <div className="text-sm font-bold text-foreground">
                {activeTab === "community" 
                  ? currentRanking.reduce((sum, p) => sum + (p.votes || 0), 0).toLocaleString()
                  : currentRanking.length
                }
              </div>
              <div className="text-xs text-muted-foreground">
                {activeTab === "community" ? "Votes" : "Candidats"}
                {activeTab === "community" && supabasePlayersWithVotes.length > 0 && (
                  <span className="text-green-500 ml-1">• Live</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Contenu principal mobile-first */}
      <main className="mx-auto p-4 space-y-6 animate-fade-in max-w-xl min-h-screen w-full">
        {/* Filtres */}
        <div className="space-y-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-muted p-1 rounded-xl">
              <TabsTrigger 
                value="community" 
                className="data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-lg transition-all duration-200 text-xs"
              >
                <Users className="w-4 h-4 mr-1" />
                Fans
              </TabsTrigger>
              <TabsTrigger 
                value="media" 
                className="data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-lg transition-all duration-200 text-xs"
              >
                <Newspaper className="w-4 h-4 mr-1" />
                Médias
              </TabsTrigger>
              <TabsTrigger 
                value="bookmakers" 
                className="data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-lg transition-all duration-200 text-xs"
              >
                <TrendingUp className="w-4 h-4 mr-1" />
                Cotes
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {(supabasePlayersWithVotes.length > 0 || localPlayersForOdds.length > 0) && (
          <>
            {/* Top 3 Podium */}
            <div className="space-y-4">
              <div className="text-center">
                <h2 className="text-xl font-bold text-gradient-gold mb-2">Top 3</h2>
                <p className="text-sm text-muted-foreground">
                  {activeTab === "community" && "Les favoris de la communauté"}
                  {activeTab === "media" && "Les favoris des médias"}
                  {activeTab === "bookmakers" && "Cotes réelles du Ballon d'Or 2025"}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 podium-container">
                {/* 2ème place */}
                <div className="flex flex-col items-center order-2">
                  <div 
                    className="relative group cursor-pointer transform hover:scale-105 transition-all duration-300 w-full"
                    onClick={() => {
                      setSelectedPlayer(top3[1]);
                      setModalOpen(true);
                    }}
                  >
                    <div className="relative p-3 text-center w-full bg-card/50 rounded-xl border border-border/50">
                      <Avatar className="w-12 h-12 mx-auto mb-2 ring-2 ring-slate-300 dark:ring-slate-600">
                        <AvatarImage src={top3[1]?.photo} alt={top3[1]?.name} />
                        <AvatarFallback className="bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                          {top3[1]?.name.slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <Medal className="w-4 h-4 text-slate-400 mx-auto mb-1" />
                      <div className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">2ème</div>
                      <div className="text-xs font-semibold text-foreground leading-tight px-1">
                        {top3[1]?.name}
                      </div>
                      
                      {/* Métriques selon le filtre */}
                      {activeTab === "community" && (
                        <div className="flex items-center justify-center gap-1 mt-1">
                          <Users className="w-3 h-3 text-slate-400" />
                          <span className="text-xs text-slate-400 font-medium">{top3[1]?.votes || 0}</span>
                        </div>
                      )}
                      {activeTab === "media" && (
                        <div className="flex items-center justify-center gap-1 mt-1">
                          <Newspaper className="w-3 h-3 text-slate-400" />
                          <span className="text-xs text-slate-400 font-medium">
                            {mediaProbs[top3[1]?.id] !== undefined ? mediaProbs[top3[1]?.id].toFixed(1) + '%' : '…'}
                          </span>
                        </div>
                      )}
                      {activeTab === "bookmakers" && (
                        <div className="flex items-center justify-center gap-1 mt-1">
                          <TrendingUp className="w-3 h-3 text-slate-400" />
                          <span className="text-xs text-slate-400 font-medium">
                            {oddsLoading ? '...' : (bookmakerOdds[top3[1]?.id]?.odds !== undefined ? bookmakerOdds[top3[1]?.id].odds.toFixed(1) : '…')}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* 1ère place (centrale et plus grande) */}
                <div className="flex flex-col items-center order-1">
                  <div 
                    className="relative group cursor-pointer transform hover:scale-105 transition-all duration-300 w-full"
                    onClick={() => {
                      setSelectedPlayer(top3[0]);
                      setModalOpen(true);
                    }}
                  >
                    <div className="relative p-3 text-center w-full bg-gradient-to-b from-primary/20 to-transparent rounded-xl border border-primary/30">
                      <Avatar className="w-16 h-16 mx-auto mb-2 ring-2 ring-primary/50">
                        <AvatarImage src={top3[0]?.photo} alt={top3[0]?.name} />
                        <AvatarFallback className="bg-primary/20 text-primary">
                          {top3[0]?.name.slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <Trophy className="w-5 h-5 text-primary mx-auto mb-1 animate-pulse" />
                      <div className="text-xs font-bold text-primary mb-1">1er</div>
                      <div className="text-sm font-bold text-foreground leading-tight px-1">
                        {top3[0]?.name}
                      </div>
                      
                      {/* Métriques selon le filtre */}
                      {activeTab === "community" && (
                        <div className="flex items-center justify-center gap-1 mt-1">
                          <Users className="w-3 h-3 text-primary" />
                          <span className="text-xs text-primary font-medium">{top3[0]?.votes || 0}</span>
                        </div>
                      )}
                      {activeTab === "media" && (
                        <div className="flex items-center justify-center gap-1 mt-1">
                          <Newspaper className="w-3 h-3 text-primary" />
                          <span className="text-xs text-primary font-medium">
                            {mediaProbs[top3[0]?.id] !== undefined ? mediaProbs[top3[0]?.id].toFixed(1) + '%' : '…'}
                          </span>
                        </div>
                      )}
                      {activeTab === "bookmakers" && (
                        <div className="flex items-center justify-center gap-1 mt-1">
                          <TrendingUp className="w-3 h-3 text-primary" />
                          <span className="text-xs text-primary font-medium">
                            {oddsLoading ? '...' : (bookmakerOdds[top3[0]?.id]?.odds !== undefined ? bookmakerOdds[top3[0]?.id].odds.toFixed(1) : '…')}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* 3ème place */}
                <div className="flex flex-col items-center order-3">
                  <div 
                    className="relative group cursor-pointer transform hover:scale-105 transition-all duration-300 w-full"
                    onClick={() => {
                      setSelectedPlayer(top3[2]);
                      setModalOpen(true);
                    }}
                  >
                    <div className="relative p-3 text-center w-full bg-card/50 rounded-xl border border-border/50">
                      <Avatar className="w-12 h-12 mx-auto mb-2 ring-2 ring-amber-500/30">
                        <AvatarImage src={top3[2]?.photo} alt={top3[2]?.name} />
                        <AvatarFallback className="bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300">
                          {top3[2]?.name.slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <Award className="w-4 h-4 text-amber-600 mx-auto mb-1" />
                      <div className="text-xs font-bold text-amber-600 dark:text-amber-400 mb-1">3ème</div>
                      <div className="text-xs font-semibold text-foreground leading-tight px-1">
                        {top3[2]?.name}
                      </div>
                      
                      {/* Métriques selon le filtre */}
                      {activeTab === "community" && (
                        <div className="flex items-center justify-center gap-1 mt-1">
                          <Users className="w-3 h-3 text-amber-600" />
                          <span className="text-xs text-amber-600 font-medium">{top3[2]?.votes || 0}</span>
                        </div>
                      )}
                      {activeTab === "media" && (
                        <div className="flex items-center justify-center gap-1 mt-1">
                          <Newspaper className="w-3 h-3 text-amber-600" />
                          <span className="text-xs text-amber-600 font-medium">
                            {mediaProbs[top3[2]?.id] !== undefined ? mediaProbs[top3[2]?.id].toFixed(1) + '%' : '…'}
                          </span>
                        </div>
                      )}
                      {activeTab === "bookmakers" && (
                        <div className="flex items-center justify-center gap-1 mt-1">
                          <TrendingUp className="w-3 h-3 text-amber-600" />
                          <span className="text-xs text-amber-600 font-medium">
                            {oddsLoading ? '...' : (bookmakerOdds[top3[2]?.id]?.odds !== undefined ? bookmakerOdds[top3[2]?.id].odds.toFixed(1) : '…')}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Classement complet */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-foreground">Classement Complet</h3>
                                  <div className="flex items-center gap-2">

                    {activeTab === "bookmakers" && (
                    <div className="flex items-center gap-1">
                      {oddsLoading && (
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <RefreshCw className="w-3 h-3 animate-spin" />
                          <span>Chargement...</span>
                        </div>
                      )}
                      {oddsError && !oddsLoading && (
                        <div className="text-xs text-amber-500 max-w-20 truncate" title={oddsError}>
                          ⚠️ Erreur
                        </div>
                      )}
                      {isLive && !oddsLoading && !oddsError && (
                        <div className="text-xs text-green-500 max-w-16 truncate" title="Cotes en temps réel">
                          🔴 Live
                        </div>
                      )}
                      {oddsLastUpdate && !oddsLoading && !oddsError && (
                        <div className="text-xs text-muted-foreground max-w-24 truncate">
                          {new Date(oddsLastUpdate).toLocaleTimeString()}
                        </div>
                      )}
                      <div className="flex gap-1">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={refreshOdds}
                          disabled={oddsLoading}
                          className="h-6 px-2 flex-shrink-0"
                          title="Actualiser les cotes"
                        >
                          <RefreshCw className={`w-3 h-3 ${oddsLoading ? 'animate-spin' : ''}`} />
                        </Button>

                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
                    <BarChart3 className="w-3 h-3" />
                    <span>{currentRanking.length} joueurs</span>
                  </div>
                </div>
              </div>

              <div className="grid gap-3">
                {currentRanking.map((player, index) => (
                  <Card 
                    key={player.id} 
                    className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-border/50 hover:border-border player-card"
                    onClick={() => {
                      setSelectedPlayer(player);
                      setModalOpen(true);
                    }}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-center gap-3 w-full">
                        {/* Rang avec icône */}
                        <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-muted rounded-lg">
                          {getRankIcon(player.rank)}
                        </div>
                        
                        {/* Avatar et infos joueur */}
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <Avatar className="w-10 h-10 ring-2 ring-border flex-shrink-0">
                            <AvatarImage src={player.photo} alt={player.name} />
                            <AvatarFallback className="bg-muted text-muted-foreground">
                              {player.name.slice(0, 2)}
                            </AvatarFallback>
                          </Avatar>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors truncate">
                                {player.name}
                              </h4>
                              {/* Badge trophées */}
                              {player.trophies && player.trophies.total > 0 && (
                                <Badge variant="secondary" className="text-xs bg-primary/20 text-primary border-primary/30 flex-shrink-0">
                                  <Trophy className="w-3 h-3 mr-1" />
                                  {player.trophies.total}
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground truncate">
                              {player.club}
                            </p>
                            <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                              <span>{player.stats?.goals || 0} buts</span>
                              <span>•</span>
                              <span>{player.stats?.assists || 0} passes</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Métriques selon le filtre */}
                        <div className="flex items-center gap-2 flex-shrink-0">
                          {activeTab === "community" && (
                            <div className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded-lg">
                              <Users className="w-3 h-3 text-primary" />
                              <span className="font-semibold text-primary text-xs">
                                {player.votes || 0}
                              </span>
                            </div>
                          )}
                          {activeTab === "media" && (
                            <div className="flex items-center gap-1 bg-purple-500/10 px-2 py-1 rounded-lg">
                              <Newspaper className="w-3 h-3 text-purple-500" />
                              <span className="font-semibold text-purple-500 text-xs">
                                {mediaProbs[player.id] !== undefined ? mediaProbs[player.id].toFixed(1) + '%' : '…'}
                              </span>
                            </div>
                          )}
                          {activeTab === "bookmakers" && (
                            <div className="flex items-center gap-1 bg-green-500/10 px-2 py-1 rounded-lg">
                              <TrendingUp className="w-3 h-3 text-green-500" />
                              <div className="flex flex-col">
                                <span className="font-semibold text-green-500 text-xs">
                                  {player.odds !== undefined ? player.odds.toFixed(1) : '…'}
                                </span>
                                <div className="flex items-center gap-1">
                                  <span className="text-xs text-green-600/70">
                                    {player.bookmaker || 'Unknown'}
                                  </span>
                                  {player.confidence && (
                                    <div 
                                      className="w-1 h-1 rounded-full"
                                      style={{
                                        backgroundColor: player.confidence >= 80 ? '#10b981' : 
                                                       player.confidence >= 60 ? '#f59e0b' : '#ef4444'
                                      }}
                                      title={`Confiance: ${player.confidence}%`}
                                    />
                                  )}
                                </div>
                              </div>
                            </div>
                          )}
                          
                          {/* Flèche pour indiquer l'interactivité */}
                          <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors flex-shrink-0" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Statistiques */}
            <Card className="bg-gradient-to-r from-muted to-card border-border/50">
              <CardContent className="p-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-xl font-bold text-foreground mb-1">
                      {currentRanking.reduce((sum, p) => sum + (p.votes || 0), 0).toLocaleString()}
                    </div>
                    <div className="text-xs text-muted-foreground">Total votes</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-foreground mb-1">
                      {currentRanking.length}
                    </div>
                    <div className="text-xs text-muted-foreground">Candidats</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </main>

      <PlayerDetailsModal
        player={selectedPlayer}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onVote={async (playerId) => {
          console.log('Vote enregistré pour le joueur:', playerId);
          try {
            await refetch();
            toast({
              title: "Vote enregistré !",
              description: "Le classement a été mis à jour",
            });
          } catch (error) {
            console.error('Erreur lors du rafraîchissement:', error);
          }
        }}
        onLike={() => {}}
      />
    </div>
  );
}