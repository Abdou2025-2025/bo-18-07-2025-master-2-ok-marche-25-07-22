import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Medal, Award, TrendingUp, Users, Newspaper } from "lucide-react";
import { PlayerDetailsModal } from "@/components/ui/player-details-modal";
import { useSupabaseTable } from "@/hooks/useSupabaseTable";
import { useToast } from "@/hooks/use-toast";
import type { Player } from "@/types";
import playersData from "@/data/players.json";

export default function Ranking() {
  const [activeTab, setActiveTab] = useState("community");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [mediaProbs, setMediaProbs] = useState<Record<string, number>>({});
  const [bookmakerOdds, setBookmakerOdds] = useState<Record<string, number>>({});
  const { toast } = useToast();

  // Utiliser les données Supabase en temps réel
  const { data: supabasePlayers, loading, error, refetch } = useSupabaseTable('players', {
    select: '*',
    orderBy: { column: 'votes', ascending: false }
  });

  // Fallback vers les données locales si Supabase n'est pas disponible
  const players = (supabasePlayers as Player[]) || playersData as Player[];

  // Générer les probabilités médias et cotes bookmakers (données mockées)
  useEffect(() => {
    const results: Record<string, number> = {};
    players.forEach((p) => {
      results[p.id] = Math.random() * 20 + 5; // Mock data
    });
    setMediaProbs(results);
  }, [players]);

  useEffect(() => {
    const results: Record<string, number> = {};
    players.forEach((p) => {
      results[p.id] = Math.random() * 10 + 1; // Mock data
    });
    setBookmakerOdds(results);
  }, [players]);

  // Créer les différents classements
  const createRankings = (players: Player[]) => {
    // Trier par votes pour le classement communauté (fans)
    const communityRanking = players
      .sort((a, b) => (b.votes || 0) - (a.votes || 0)) // Tri décroissant par votes
      .map((p, i) => ({ 
        ...p, 
        points: 5000 - i * 100, 
        percentage: Math.max(5, 25 - i), 
        rank: i + 1 
      }));

    // Variante pour les médias (léger décalage)
    const mediaRanking = players
      .sort((a, b) => (a.ranking || 999) - (b.ranking || 999))
      .map((p, i) => ({ 
        ...p, 
        points: 4800 - i * 90, 
        percentage: Math.max(4, 24 - i), 
        rank: i + 1 
      }));

    // Variante pour les bookmakers
    const bookmakersRanking = players
      .sort((a, b) => (a.ranking || 999) - (b.ranking || 999))
      .map((p, i) => ({ 
        ...p, 
        points: 4700 - i * 80, 
        percentage: Math.max(3, 23 - i), 
        rank: i + 1 
      }));

    return { communityRanking, mediaRanking, bookmakersRanking };
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>;
    }
  };

  const getTrendColor = (trend: string | undefined) => {
    if (!trend) return "text-muted-foreground";
    if (trend.includes("+")) return "text-green-500";
    if (trend.includes("-")) return "text-red-500";
    return "text-muted-foreground";
  };

  const getCurrentRanking = () => {
    if (!players || players.length === 0) return [];
    
    const { communityRanking, mediaRanking, bookmakersRanking } = createRankings(players);
    
    switch (activeTab) {
      case "media":
        return mediaRanking;
      case "bookmakers":
        return bookmakersRanking;
      default: // fans
        return communityRanking;
    }
  };
  
  const currentRanking = getCurrentRanking();

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card/95 backdrop-blur-md border-b border-border/50 sticky top-0 z-40 relative overflow-hidden">
        {/* Particules flottantes en arrière-plan */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-4 left-4 w-2 h-2 bg-primary/30 rounded-full animate-float" style={{ animationDelay: '0s' }}></div>
          <div className="absolute top-8 right-8 w-1 h-1 bg-secondary/40 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-12 left-1/2 w-1.5 h-1.5 bg-accent/30 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-6 right-1/4 w-1 h-1 bg-primary/20 rounded-full animate-float" style={{ animationDelay: '0.5s' }}></div>
        </div>
        
        <div className="p-4 max-w-md mx-auto relative z-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Trophy className="w-8 h-8 text-primary animate-glow" />
            <h1 className="text-2xl font-bold text-gradient-gold">Classement</h1>
          </div>
          
          {/* Filtres modernes avec thème noir et doré premium */}
          <div className="relative w-full filter-slide">
            {/* Effet de fond avec gradient doré animé */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/15 to-primary/20 rounded-2xl blur-xl animate-pulse"></div>
            
            {/* Container principal des filtres */}
            <div className="relative bg-black/40 backdrop-blur-xl border border-primary/30 rounded-2xl p-1.5 shadow-[0_8px_32px_rgba(45,100,60,0.3)]">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-transparent border-0 p-0 gap-1">
                  
                  {/* Filtre Fans */}
                  <TabsTrigger 
                    value="community" 
                    className="group relative flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-500 ease-out bg-gradient-to-r from-black/60 to-card/80 border border-primary/20 hover:border-primary/40 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/30 data-[state=active]:to-accent/40 data-[state=active]:border-primary/50 data-[state=active]:shadow-[0_0_25px_rgba(45,100,60,0.4)] data-[state=active]:scale-105 hover:scale-102 hover:shadow-[0_4px_20px_rgba(45,100,60,0.3)] text-muted-foreground data-[state=active]:text-primary-foreground"
                  >
                    {/* Effet de brillance dorée au hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
                    
                    {/* Icône avec animation */}
                    <div className="relative z-10">
                      <Users className="w-5 h-5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 group-hover:text-primary data-[state=active]:text-primary" />
                    </div>
                    
                    {/* Texte avec animation */}
                    <span className="relative z-10 hidden sm:inline transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-primary data-[state=active]:text-primary-foreground">
                      Fans
                    </span>
                    <span className="relative z-10 sm:hidden transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-primary data-[state=active]:text-primary-foreground">
                      Fans
                    </span>
                    
                    {/* Indicateur actif doré */}
                    {activeTab === 'community' && (
                      <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full animate-pulse shadow-[0_0_10px_rgba(45,100,60,0.6)]"></div>
                    )}
                  </TabsTrigger>
                  
                  {/* Filtre Médias */}
                  <TabsTrigger 
                    value="media" 
                    className="group relative flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-500 ease-out bg-gradient-to-r from-black/60 to-card/80 border border-primary/20 hover:border-primary/40 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/30 data-[state=active]:to-accent/40 data-[state=active]:border-primary/50 data-[state=active]:shadow-[0_0_25px_rgba(45,100,60,0.4)] data-[state=active]:scale-105 hover:scale-102 hover:shadow-[0_4px_20px_rgba(45,100,60,0.3)] text-muted-foreground data-[state=active]:text-primary-foreground"
                  >
                    {/* Effet de brillance dorée au hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
                    
                    {/* Icône avec animation */}
                    <div className="relative z-10">
                      <Newspaper className="w-5 h-5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 group-hover:text-primary data-[state=active]:text-primary" />
                    </div>
                    
                    {/* Texte avec animation */}
                    <span className="relative z-10 hidden sm:inline transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-primary data-[state=active]:text-primary-foreground">
                      Médias
                    </span>
                    <span className="relative z-10 sm:hidden transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-primary data-[state=active]:text-primary-foreground">
                      Méd.
                    </span>
                    
                    {/* Indicateur actif doré */}
                    {activeTab === 'media' && (
                      <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full animate-pulse shadow-[0_0_10px_rgba(45,100,60,0.6)]"></div>
                    )}
                  </TabsTrigger>
                  
                  {/* Filtre Bookmakers */}
                  <TabsTrigger 
                    value="bookmakers" 
                    className="group relative flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-500 ease-out bg-gradient-to-r from-black/60 to-card/80 border border-primary/20 hover:border-primary/40 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/30 data-[state=active]:to-accent/40 data-[state=active]:border-primary/50 data-[state=active]:shadow-[0_0_25px_rgba(45,100,60,0.4)] data-[state=active]:scale-105 hover:scale-102 hover:shadow-[0_4px_20px_rgba(45,100,60,0.3)] text-muted-foreground data-[state=active]:text-primary-foreground"
                  >
                    {/* Effet de brillance dorée au hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
                    
                    {/* Icône avec animation */}
                    <div className="relative z-10">
                      <TrendingUp className="w-5 h-5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 group-hover:text-primary data-[state=active]:text-primary" />
                    </div>
                    
                    {/* Texte avec animation */}
                    <span className="relative z-10 hidden sm:inline transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-primary data-[state=active]:text-primary-foreground">
                      Bookmakers
                    </span>
                    <span className="relative z-10 sm:hidden transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-primary data-[state=active]:text-primary-foreground">
                      Book.
                    </span>
                    
                    {/* Indicateur actif doré */}
                    {activeTab === 'bookmakers' && (
                      <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full animate-pulse shadow-[0_0_10px_rgba(45,100,60,0.6)]"></div>
                    )}
                  </TabsTrigger>
                  
                </TabsList>
              </Tabs>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto p-4 space-y-6 animate-fade-in">
        {/* Indicateur de chargement */}
        {loading && (
          <div className="text-center py-8">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Chargement des données...</p>
          </div>
        )}

        {/* Gestion d'erreur */}
        {error && (
          <div className="text-center py-8">
            <p className="text-red-500 mb-4">Erreur lors du chargement des données</p>
            <button 
              onClick={() => refetch()}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
            >
              Réessayer
            </button>
          </div>
        )}

        {/* Contenu principal */}
        {!loading && !error && (
          <>
            {/* Top 3 Podium horizontal moderne */}
            <div className="space-y-4">
            <div className="text-center mb-6">
                <h2 className="text-xl font-bold text-gradient-gold mb-2">
                  🏆 Podium des Favoris - {activeTab === 'community' ? 'Votes Communauté' : activeTab === 'media' ? 'Classement Médias' : 'Cotes Bookmakers'}
                </h2>
                <Badge variant="outline" className="text-xs">
                  {currentRanking.length} candidats • Données locales
                </Badge>
              </div>
              <h2 className="text-xl font-bold text-center text-gradient-gold">
                Top 3
              </h2>
              
              {/* Podium horizontal compact */}
              {currentRanking.length >= 3 && (
              <div className="flex items-end justify-center gap-2 px-4">
                {/* 2ème place */}
                <div className="flex-1 text-center animate-slide-up" style={{ animationDelay: '200ms' }}>
                  <div className="bg-gradient-to-t from-slate-400/20 to-transparent rounded-t-lg p-3 h-20 flex flex-col justify-end">
                    <Avatar className="w-12 h-12 mx-auto mb-2 ring-2 ring-slate-400/30 cursor-pointer" onClick={() => {
                      setSelectedPlayer(currentRanking[1]);
                      setModalOpen(true);
                    }}>
                      <AvatarImage src={currentRanking[1]?.photo} alt={currentRanking[1]?.name} />
                      <AvatarFallback>{currentRanking[1]?.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <Medal className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                    <div className="text-xs font-bold text-slate-400">2ème</div>
                  </div>
                  <div className="mt-2">
                    <div className="text-sm font-semibold truncate">{currentRanking[1]?.name}</div>
                  </div>
                </div>

                {/* 1ère place (plus haute) */}
                <div className="flex-1 text-center animate-slide-up" style={{ animationDelay: '100ms' }}>
                  <div className="bg-gradient-to-t from-yellow-500/30 to-transparent rounded-t-lg p-4 h-28 flex flex-col justify-end">
                    <Avatar className="w-16 h-16 mx-auto mb-2 ring-4 ring-yellow-500/50 animate-glow cursor-pointer" onClick={() => {
                      setSelectedPlayer(currentRanking[0]);
                      setModalOpen(true);
                    }}>
                      <AvatarImage src={currentRanking[0]?.photo} alt={currentRanking[0]?.name} />
                      <AvatarFallback>{currentRanking[0]?.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <Trophy className="w-6 h-6 text-yellow-500 mx-auto mb-1 animate-pulse" />
                    <div className="text-xs font-bold text-yellow-500">1er</div>
                  </div>
                  <div className="mt-2">
                    <div className="text-sm font-bold text-gradient-gold truncate">{currentRanking[0]?.name}</div>
                  </div>
                </div>

                {/* 3ème place */}
                <div className="flex-1 text-center animate-slide-up" style={{ animationDelay: '300ms' }}>
                  <div className="bg-gradient-to-t from-amber-600/20 to-transparent rounded-t-lg p-3 h-16 flex flex-col justify-end">
                    <Avatar className="w-10 h-10 mx-auto mb-2 ring-2 ring-amber-600/30 cursor-pointer" onClick={() => {
                      setSelectedPlayer(currentRanking[2]);
                      setModalOpen(true);
                    }}>
                      <AvatarImage src={currentRanking[2]?.photo} alt={currentRanking[2]?.name} />
                      <AvatarFallback>{currentRanking[2]?.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <Award className="w-4 h-4 text-amber-600 mx-auto mb-1" />
                    <div className="text-xs font-bold text-amber-600">3ème</div>
                  </div>
                  <div className="mt-2">
                    <div className="text-sm font-semibold truncate">{currentRanking[2]?.name}</div>
                  </div>
                </div>
              </div>
              )}
            </div>

            {/* Classement complet */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Top 50 complet</h3>
              </div>
              
              <div className="space-y-2">
                {currentRanking.slice(3).map((player, index) => (
                  <Card 
                    key={`${player.name}-${player.rank}`} 
                    className="card-golden hover:scale-[1.01] transition-all duration-200 cursor-pointer"
                    onClick={() => {
                      setSelectedPlayer(player);
                      setModalOpen(true);
                    }}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 text-center">
                          <span className="text-sm font-bold text-muted-foreground">
                            #{player.rank}
                          </span>
                        </div>
                        
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={player.photo} alt={player.name} />
                          <AvatarFallback>{player.name.slice(0, 2)}</AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium truncate">{player.name}</h4>
                          <p className="text-xs text-muted-foreground truncate">
                            {player.club}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {player.stats?.goals || 0} buts, {player.stats?.assists || 0} passes
                          </p>
                        </div>
                        
                        <div className="text-right">
                          <div className="flex items-center gap-1">
                            {activeTab === "community" && (
                              <>
                                <Users className="w-3 h-3 text-primary" />
                                <span className="text-xs text-primary font-medium">{player.votes || 0}</span>
                              </>
                            )}
                            {activeTab === "media" && (
                              <>
                                <Newspaper className="w-3 h-3 text-blue-500" />
                                <span className="text-xs text-blue-500 font-medium">{mediaProbs[player.id] !== undefined ? mediaProbs[player.id].toFixed(1) + '%' : '…'}</span>
                              </>
                            )}
                            {activeTab === "bookmakers" && (
                              <>
                                <TrendingUp className="w-3 h-3 text-green-500" />
                                <span className="text-xs text-green-500 font-medium">{bookmakerOdds[player.id] !== undefined ? bookmakerOdds[player.id].toFixed(1) : '…'}</span>
                              </>
                            )}
                          </div>

                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Statistiques */}
            <Card className="card-golden">
              <CardContent className="p-4 text-center space-y-2">
                <h3 className="font-bold text-gradient-gold">Statistiques des votes</h3>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="font-bold text-lg">
                      {currentRanking.reduce((sum, p) => sum + (p.votes || 0), 0).toLocaleString()}
                    </div>
                    <div className="text-muted-foreground">Total votes</div>
                  </div>
                  <div>
                    <div className="font-bold text-lg">{currentRanking.length}</div>
                    <div className="text-muted-foreground">Candidats</div>
                  </div>
                  <div>
                    <div className="font-bold text-lg">Oct 30</div>
                    <div className="text-muted-foreground">Cérémonie</div>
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
            // Rafraîchir les données pour voir les changements en temps réel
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