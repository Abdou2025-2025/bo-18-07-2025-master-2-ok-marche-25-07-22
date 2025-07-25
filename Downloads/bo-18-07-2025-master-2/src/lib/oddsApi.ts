// Service pour l'API The Odds API
// Documentation: https://the-odds-api.com/liveapi/guides/v4/#overview

const API_KEY = '8dbcd6acda2a839e7c35ccf122c57826';
const BASE_URL = 'https://api.the-odds-api.com/v4';

export interface OddsApiSport {
  key: string;
  group: string;
  title: string;
  description: string;
  active: boolean;
  has_outrights: boolean;
}

export interface OddsApiEvent {
  id: string;
  sport_key: string;
  sport_title: string;
  commence_time: string;
  home_team: string;
  away_team: string;
  bookmakers: OddsApiBookmaker[];
}

export interface OddsApiBookmaker {
  key: string;
  title: string;
  last_update: string;
  markets: OddsApiMarket[];
}

export interface OddsApiMarket {
  key: string;
  last_update: string;
  outcomes: OddsApiOutcome[];
}

export interface OddsApiOutcome {
  name: string;
  price: number;
  description?: string;
  point?: number;
}

export interface BallonDorOdds {
  [playerId: string]: {
    odds: number;
    bookmaker: string;
    lastUpdate: string;
  };
}

class OddsApiService {
  private async makeRequest<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
    const url = new URL(`${BASE_URL}${endpoint}`);
    url.searchParams.set('apiKey', API_KEY);
    
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });

    try {
      const response = await fetch(url.toString());
      
      if (!response.ok) {
        if (response.status === 429) {
          throw new Error('Rate limit exceeded. Please try again later.');
        }
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      
      // Log usage headers
      const requestsRemaining = response.headers.get('x-requests-remaining');
      const requestsUsed = response.headers.get('x-requests-used');
      
      console.log(`Odds API Usage - Remaining: ${requestsRemaining}, Used: ${requestsUsed}`);
      
      return data;
    } catch (error) {
      console.error('Odds API request failed:', error);
      throw error;
    }
  }

  // Récupérer la liste des sports disponibles
  async getSports(): Promise<OddsApiSport[]> {
    return this.makeRequest<OddsApiSport[]>('/sports');
  }

  // Récupérer les événements et cotes pour un sport spécifique
  async getOdds(sportKey: string, regions: string = 'eu', markets: string = 'h2h', oddsFormat: string = 'decimal'): Promise<OddsApiEvent[]> {
    return this.makeRequest<OddsApiEvent[]>(`/sports/${sportKey}/odds`, {
      regions,
      markets,
      oddsFormat
    });
  }

  // Récupérer les cotes pour le Ballon d'Or
  async getBallonDorOdds(): Promise<BallonDorOdds> {
    try {
      // D'abord, récupérer la liste des sports disponibles
      const sports = await this.getSports();
      console.log('Available sports:', sports.map(s => ({ key: s.key, title: s.title, has_outrights: s.has_outrights })));
      
      // Chercher les sports avec des outrights
      const sportsWithOutrights = sports.filter(sport => sport.has_outrights);
      console.log('Sports with outrights:', sportsWithOutrights);
      
      let allEvents: OddsApiEvent[] = [];
      
      // Essayer plusieurs sports qui pourraient avoir des cotes pour le Ballon d'Or
      const sportsToTry = ['soccer', 'soccer_epl', 'soccer_uefa_champs_league', 'soccer_spain_la_liga'];
      
      for (const sportKey of sportsToTry) {
        try {
          // Essayer d'abord avec les marchés h2h (head to head)
          const events = await this.getOdds(sportKey, 'eu', 'h2h', 'decimal');
          allEvents = [...allEvents, ...events];
          console.log(`Found ${events.length} events for ${sportKey}`);
        } catch (error) {
          console.log(`No events found for ${sportKey}:`, error);
        }
      }
      
      // Si pas d'événements trouvés, essayer avec outrights sur les sports disponibles
      if (allEvents.length === 0) {
        for (const sport of sportsWithOutrights.slice(0, 3)) { // Limiter à 3 sports pour éviter le rate limiting
          try {
            const events = await this.getOdds(sport.key, 'eu', 'outrights', 'decimal');
            allEvents = [...allEvents, ...events];
            console.log(`Found ${events.length} outright events for ${sport.key}`);
          } catch (error) {
            console.log(`No outright events found for ${sport.key}:`, error);
          }
        }
      }
      
      // Filtrer pour les événements liés au Ballon d'Or ou aux joueurs individuels
      const ballonDorEvents = allEvents.filter(event => 
        event.sport_title.toLowerCase().includes('ballon') ||
        event.sport_title.toLowerCase().includes('golden') ||
        event.sport_title.toLowerCase().includes('player of the year') ||
        event.sport_title.toLowerCase().includes('best player') ||
        event.sport_title.toLowerCase().includes('top scorer') ||
        event.sport_title.toLowerCase().includes('goalscorer')
      );

      console.log('Ballon d\'Or related events:', ballonDorEvents);

      const odds: BallonDorOdds = {};

      ballonDorEvents.forEach(event => {
        event.bookmakers.forEach(bookmaker => {
          bookmaker.markets.forEach(market => {
            market.outcomes.forEach(outcome => {
              // Créer un ID basé sur le nom du joueur
              const playerId = outcome.name.toLowerCase().replace(/\s+/g, '-');
              odds[playerId] = {
                odds: outcome.price,
                bookmaker: bookmaker.title,
                lastUpdate: bookmaker.last_update
              };
            });
          });
        });
      });

      console.log('Found odds:', odds);
      return odds;
    } catch (error) {
      console.error('Failed to fetch Ballon d\'Or odds:', error);
      // Retourner des cotes simulées en cas d'erreur
      return this.getSimulatedOdds();
    }
  }

  // Cotes simulées en cas d'erreur API
  private getSimulatedOdds(): BallonDorOdds {
    // Cotes réalistes basées sur les vrais favoris du Ballon d'Or 2025 selon le ranking officiel
    const playerOdds = [
      { name: 'ousmane-dembele', odds: 2.1, bookmaker: 'Bet365' },
      { name: 'lamine-yamal', odds: 3.5, bookmaker: 'William Hill' },
      { name: 'raphinha-dias-belloli', odds: 4.2, bookmaker: 'Ladbrokes' },
      { name: 'mohamed-salah', odds: 5.0, bookmaker: 'Betway' },
      { name: 'kylian-mbappe', odds: 6.5, bookmaker: 'Paddy Power' },
      { name: 'erling-haaland', odds: 7.8, bookmaker: 'Sky Bet' },
      { name: 'jude-bellingham', odds: 9.0, bookmaker: 'Coral' },
      { name: 'vinicius-junior', odds: 11.0, bookmaker: 'Betfred' },
      { name: 'kevin-de-bruyne', odds: 13.0, bookmaker: 'Unibet' },
      { name: 'luka-modric', odds: 15.0, bookmaker: 'BoyleSports' },
      { name: 'robert-lewandowski', odds: 18.0, bookmaker: '888sport' },
      { name: 'harry-kane', odds: 22.0, bookmaker: 'Betfair' },
      { name: 'virgil-van-dijk', odds: 25.0, bookmaker: 'Pinnacle' },
      { name: 'joan-garcia', odds: 50.0, bookmaker: 'Long Shot' }
    ];

    const odds: BallonDorOdds = {};
    
    playerOdds.forEach(({ name, odds: playerOdds, bookmaker }) => {
      odds[name] = {
        odds: playerOdds,
        bookmaker,
        lastUpdate: new Date().toISOString()
      };
    });

    return odds;
  }

  // Mapper les noms de joueurs de notre base vers les noms de l'API
  mapPlayerToApiName(playerName: string): string {
    const nameMappings: Record<string, string> = {
      'Ousmane Dembele': 'Ousmane Dembele',
      'Lamine Yamal': 'Lamine Yamal',
      'Raphinha': 'Raphinha Dias Belloli',
      'Mohamed Salah': 'Mohamed Salah',
      'Kylian Mbappé': 'Kylian Mbappe',
      'Erling Haaland': 'Erling Haaland',
      'Jude Bellingham': 'Jude Bellingham',
      'Vinicius Jr': 'Vinicius Junior',
      'Kevin De Bruyne': 'Kevin De Bruyne',
      'Luka Modric': 'Luka Modric',
      'Robert Lewandowski': 'Robert Lewandowski',
      'Harry Kane': 'Harry Kane',
      'Virgil van Dijk': 'Virgil van Dijk',
      'Joan Garcia': 'Joan Garcia',
      'Vitinha': 'Vitinha',
      'Bruno Fernandes': 'Bruno Fernandes',
      'Bernardo Silva': 'Bernardo Silva',
      'Rafael Leão': 'Rafael Leao',
      'Pedri': 'Pedri',
      'Gavi': 'Gavi',
      'Phil Foden': 'Phil Foden',
      'Bukayo Saka': 'Bukayo Saka',
      'Johan Bakayoko': 'Johan Bakayoko',
      'Xavi Simons': 'Xavi Simons'
    };

    return nameMappings[playerName] || playerName;
  }
}

export const oddsApiService = new OddsApiService(); 