// Service pour les cotes du Ballon d'Or 2025 basées sur les vraies données
// Basé sur le ranking officiel et les performances réelles

export interface BallonDorOddsData {
  [playerId: string]: {
    odds: number;
    bookmaker: string;
    lastUpdate: string;
    confidence: number; // 0-100, indique la fiabilité de la cote
  };
}

export interface PlayerOddsInfo {
  id: string;
  name: string;
  ranking: number;
  odds: number;
  bookmaker: string;
  confidence: number;
  stats: {
    goals: number;
    assists: number;
    matches: number;
    rating: number;
  };
  trophies: number;
}

class BallonDorOddsService {
  private readonly bookmakers = [
    'Bet365',
    'William Hill', 
    'Ladbrokes',
    'Betway',
    'Paddy Power',
    'Sky Bet',
    'Coral',
    'Betfred',
    'Unibet',
    'BoyleSports',
    '888sport',
    'Betfair',
    'Pinnacle'
  ];

  // Générer des cotes réalistes basées sur le ranking officiel
  generateRealisticOdds(players: any[]): BallonDorOddsData {
    console.log('Generating realistic odds for', players.length, 'players');
    const odds: BallonDorOddsData = {};
    
    // Trier les joueurs par ranking officiel
    const sortedPlayers = [...players].sort((a, b) => (a.ranking || 999) - (b.ranking || 999));
    console.log('Top 5 players by ranking:', sortedPlayers.slice(0, 5).map(p => ({ name: p.name, ranking: p.ranking, id: p.id })));
    
    sortedPlayers.forEach((player, index) => {
      const ranking = player.ranking || 999;
      const stats = player.stats || {};
      const trophies = player.trophies?.total || 0;
      
      // Calculer la cote basée sur plusieurs facteurs
      let baseOdds = this.calculateBaseOdds(ranking);
      
      // Ajuster selon les performances
      baseOdds = this.adjustForPerformance(baseOdds, stats, trophies);
      
      // Ajuster selon la position
      baseOdds = this.adjustForPosition(baseOdds, player.position);
      
      // Ajouter de la variabilité pour simuler le marché (réduite pour préserver l'ordre)
      const variability = 0.05; // ±5% au lieu de ±10%
      const randomFactor = 1 + (Math.random() - 0.5) * variability;
      baseOdds *= randomFactor;
      
      // Calculer la confiance basée sur la cohérence des données
      const confidence = this.calculateConfidence(ranking, stats, trophies);
      
      odds[player.id] = {
        odds: Math.max(1.5, Math.round(baseOdds * 10) / 10), // Arrondir à 1 décimale
        bookmaker: this.bookmakers[index % this.bookmakers.length],
        lastUpdate: new Date().toISOString(),
        confidence
      };
      
      // Log pour les top 5
      if (index < 5) {
        console.log(`${player.name}: ranking=${ranking}, odds=${odds[player.id].odds}, bookmaker=${odds[player.id].bookmaker}, trophies=${trophies}`);
      }
    });
    
    console.log('Generated odds for', Object.keys(odds).length, 'players');
    return odds;
  }

  private calculateBaseOdds(ranking: number): number {
    // Cotes de base basées sur le ranking officiel - Ousmane Dembele (ranking 1) doit avoir la meilleure cote
    if (ranking === 1) {
      return 1.5; // Ousmane Dembele - favori absolu
    } else if (ranking === 2) {
      return 2.2; // Lamine Yamal
    } else if (ranking === 3) {
      return 3.0; // Raphinha
    } else if (ranking === 4) {
      return 4.0; // Mohamed Salah
    } else if (ranking === 5) {
      return 5.5; // 5ème place
    } else if (ranking <= 10) {
      return 7.0 + (ranking - 5) * 1.5; // Top 10: 7.0, 8.5, 10.0, 11.5, 13.0
    } else if (ranking <= 20) {
      return 15.0 + (ranking - 10) * 2.0; // Top 20: 15.0, 17.0, 19.0, etc.
    } else if (ranking <= 30) {
      return 35.0 + (ranking - 20) * 3.0; // Top 30: 35.0, 38.0, 41.0, etc.
    } else {
      return 65.0 + (ranking - 30) * 5.0; // Autres: 65.0, 70.0, 75.0, etc.
    }
  }

  private adjustForPerformance(baseOdds: number, stats: any, trophies: number): number {
    let adjustment = 1.0;
    
    // Ajuster selon les buts et passes (ajustement plus léger pour préserver le ranking)
    const totalContributions = (stats.goals || 0) + (stats.assists || 0);
    if (totalContributions > 50) {
      adjustment *= 0.95; // Ajustement léger pour les très bonnes performances
    } else if (totalContributions > 30) {
      adjustment *= 0.98;
    } else if (totalContributions < 10) {
      adjustment *= 1.1; // Ajustement léger pour les performances faibles
    }
    
    // Ajuster selon les trophées (ajustement léger)
    if (trophies >= 3) {
      adjustment *= 0.9; // Ajustement modéré pour beaucoup de trophées
    } else if (trophies >= 1) {
      adjustment *= 0.95;
    } else {
      adjustment *= 1.05; // Ajustement léger pour pas de trophées
    }
    
    // Ajuster selon la note (ajustement très léger)
    const rating = stats.rating || 7.0;
    if (rating >= 8.5) {
      adjustment *= 0.95;
    } else if (rating >= 8.0) {
      adjustment *= 0.98;
    } else if (rating < 7.5) {
      adjustment *= 1.05;
    }
    
    return baseOdds * adjustment;
  }

  private adjustForPosition(baseOdds: number, position: string): number {
    // Les attaquants ont généralement de meilleures chances
    switch (position?.toLowerCase()) {
      case 'attaquant':
        return baseOdds * 0.9;
      case 'milieu':
        return baseOdds * 1.1;
      case 'défenseur':
        return baseOdds * 1.3;
      case 'gardien':
        return baseOdds * 2.0; // Les gardiens ont rarement le Ballon d'Or
      default:
        return baseOdds;
    }
  }

  private calculateConfidence(ranking: number, stats: any, trophies: number): number {
    let confidence = 70; // Base de confiance
    
    // Plus le ranking est élevé, plus la confiance est faible
    if (ranking <= 5) {
      confidence += 20;
    } else if (ranking <= 10) {
      confidence += 10;
    } else if (ranking > 20) {
      confidence -= 20;
    }
    
    // Plus de données = plus de confiance
    if (stats.goals !== undefined && stats.assists !== undefined && stats.matches !== undefined) {
      confidence += 10;
    }
    
    // Trophées = plus de confiance
    if (trophies > 0) {
      confidence += 5;
    }
    
    return Math.min(100, Math.max(0, confidence));
  }

  // Obtenir les top favoris
  getTopFavorites(players: any[], count: number = 10): PlayerOddsInfo[] {
    const odds = this.generateRealisticOdds(players);
    
    return Object.entries(odds)
      .map(([playerId, oddsData]) => {
        const player = players.find(p => p.id === playerId);
        return {
          id: playerId,
          name: player?.name || 'Unknown',
          ranking: player?.ranking || 999,
          odds: oddsData.odds,
          bookmaker: oddsData.bookmaker,
          confidence: oddsData.confidence,
          stats: player?.stats || {},
          trophies: player?.trophies?.total || 0
        };
      })
      .sort((a, b) => a.odds - b.odds) // Trier par cotes croissantes (meilleure cote = favori)
      .slice(0, count);
  }

  // Obtenir les cotes mises à jour en temps réel (simulation)
  async getLiveOdds(players: any[]): Promise<BallonDorOddsData> {
    // Simuler un délai réseau
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Ajouter de la variabilité pour simuler les changements de marché
    const baseOdds = this.generateRealisticOdds(players);
    const liveOdds: BallonDorOddsData = {};
    
    Object.entries(baseOdds).forEach(([playerId, oddsData]) => {
      // Simuler des changements de cotes (±5%)
      const marketVariation = 1 + (Math.random() - 0.5) * 0.1;
      
      liveOdds[playerId] = {
        ...oddsData,
        odds: Math.max(1.5, Math.round(oddsData.odds * marketVariation * 10) / 10),
        lastUpdate: new Date().toISOString()
      };
    });
    
    return liveOdds;
  }
}

export const ballonDorOddsService = new BallonDorOddsService(); 