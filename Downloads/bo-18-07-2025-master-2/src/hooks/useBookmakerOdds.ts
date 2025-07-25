import { useState, useEffect } from 'react';
import { oddsApiService, BallonDorOdds } from '@/lib/oddsApi';
import { Player } from '@/types';

export interface BookmakerOddsData {
  odds: BallonDorOdds;
  loading: boolean;
  error: string | null;
  lastUpdate: string | null;
}

export function useBookmakerOdds(players: Player[]) {
  const [oddsData, setOddsData] = useState<BookmakerOddsData>({
    odds: {},
    loading: false,
    error: null,
    lastUpdate: null
  });

  const fetchOdds = async () => {
    setOddsData(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      const apiOdds = await oddsApiService.getBallonDorOdds();
      
      // Mapper les cotes API vers nos joueurs
      const mappedOdds: BallonDorOdds = {};
      let usingSimulatedOdds = false;
      
      players.forEach(player => {
        // Essayer de trouver une correspondance directe
        const playerNameLower = player.name.toLowerCase();
        const playerId = playerNameLower.replace(/\s+/g, '-');
        
        // Chercher dans les cotes API
        let foundOdds = apiOdds[playerId];
        
        // Si pas trouvé, essayer avec le nom mappé
        if (!foundOdds) {
          const mappedName = oddsApiService.mapPlayerToApiName(player.name);
          const mappedId = mappedName.toLowerCase().replace(/\s+/g, '-');
          foundOdds = apiOdds[mappedId];
        }
        
        // Si toujours pas trouvé, utiliser des cotes simulées basées sur le ranking
        if (!foundOdds) {
          const ranking = player.ranking || 999;
          // Cotes plus réalistes basées sur le ranking
          let odds = 50.0; // Cote par défaut pour les outsiders
          
          if (ranking <= 5) {
            odds = 2.0 + (ranking - 1) * 0.5; // Top 5: 2.0, 2.5, 3.0, 3.5, 4.0
          } else if (ranking <= 10) {
            odds = 5.0 + (ranking - 5) * 1.0; // Top 10: 5.0, 6.0, 7.0, 8.0, 9.0
          } else if (ranking <= 20) {
            odds = 12.0 + (ranking - 10) * 1.5; // Top 20: 12.0, 13.5, 15.0, etc.
          } else if (ranking <= 30) {
            odds = 25.0 + (ranking - 20) * 2.5; // Top 30: 25.0, 27.5, 30.0, etc.
          } else {
            odds = 50.0 + (ranking - 30) * 5.0; // Autres: 50.0, 55.0, 60.0, etc.
          }
          
          foundOdds = {
            odds: Math.max(1.5, odds),
            bookmaker: 'Simulated',
            lastUpdate: new Date().toISOString()
          };
          usingSimulatedOdds = true;
        }
        
        mappedOdds[player.id] = foundOdds;
      });

      setOddsData({
        odds: mappedOdds,
        loading: false,
        error: usingSimulatedOdds ? 'Cotes simulées (API non disponible)' : null,
        lastUpdate: new Date().toISOString()
      });
      
    } catch (error) {
      console.error('Failed to fetch bookmaker odds:', error);
      setOddsData(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to fetch odds'
      }));
    }
  };

  useEffect(() => {
    if (players.length > 0) {
      fetchOdds();
    }
  }, [players]);

  const refreshOdds = () => {
    fetchOdds();
  };

  return {
    ...oddsData,
    refreshOdds
  };
} 