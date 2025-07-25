import { useState, useEffect, useCallback } from 'react';
import { ballonDorOddsService, BallonDorOddsData, PlayerOddsInfo } from '@/lib/ballonDorOdds';
import { Player } from '@/types';

export interface BallonDorOddsState {
  odds: BallonDorOddsData;
  topFavorites: PlayerOddsInfo[];
  loading: boolean;
  error: string | null;
  lastUpdate: string | null;
  isLive: boolean;
}

export function useBallonDorOdds(players: Player[]) {
  const [state, setState] = useState<BallonDorOddsState>({
    odds: {},
    topFavorites: [],
    loading: false,
    error: null,
    lastUpdate: null,
    isLive: false
  });

  const fetchOdds = useCallback(async (isLiveUpdate: boolean = false) => {
    if (!players.length) return;

    console.log('Fetching odds for', players.length, 'players, live:', isLiveUpdate);

    setState(prev => ({ 
      ...prev, 
      loading: !isLiveUpdate, 
      error: null 
    }));

    try {
      let odds: BallonDorOddsData;
      
      if (isLiveUpdate) {
        // Cotes en temps réel avec variabilité
        odds = await ballonDorOddsService.getLiveOdds(players);
      } else {
        // Cotes de base
        odds = ballonDorOddsService.generateRealisticOdds(players);
      }

      // Obtenir les top favoris
      const topFavorites = ballonDorOddsService.getTopFavorites(players, 10);
      console.log('Top favorites:', topFavorites.slice(0, 5).map(f => ({ name: f.name, odds: f.odds })));

      setState({
        odds,
        topFavorites,
        loading: false,
        error: null,
        lastUpdate: new Date().toISOString(),
        isLive: isLiveUpdate
      });

    } catch (error) {
      console.error('Failed to fetch Ballon d\'Or odds:', error);
      setState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to fetch odds'
      }));
    }
  }, [players]);

  // Chargement initial
  useEffect(() => {
    fetchOdds();
  }, [fetchOdds]);

  // Mise à jour en temps réel toutes les 30 secondes
  useEffect(() => {
    if (!players.length) return;

    const interval = setInterval(() => {
      fetchOdds(true);
    }, 30000); // 30 secondes

    return () => clearInterval(interval);
  }, [fetchOdds, players.length]);

  const refreshOdds = useCallback(() => {
    fetchOdds();
  }, [fetchOdds]);

  const refreshLiveOdds = useCallback(() => {
    fetchOdds(true);
  }, [fetchOdds]);

  return {
    ...state,
    refreshOdds,
    refreshLiveOdds
  };
} 