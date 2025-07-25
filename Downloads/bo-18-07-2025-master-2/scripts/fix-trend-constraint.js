// Script pour corriger la contrainte trend et ajouter les joueurs
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Charger les variables d'environnement
dotenv.config({ path: '.env.local' });

// Configuration Supabase
const supabaseUrl = process.env.VITE_SUPABASE_URL || 'your-supabase-url';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'your-service-role-key';

// Vérifier la configuration
if (supabaseUrl === 'your-supabase-url' || supabaseServiceKey === 'your-service-role-key') {
  console.log('❌ Configuration Supabase manquante !');
  console.log('📝 Ajoutez dans .env.local :');
  console.log('VITE_SUPABASE_URL=https://your-project.supabase.co');
  console.log('SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here');
  console.log('');
  console.log('🔑 Pour obtenir la clé service_role :');
  console.log('1. Dashboard Supabase → Settings → API');
  console.log('2. Copiez "service_role" key (pas anon key)');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Données des nouveaux joueurs (47 joueurs complets)
const newPlayersData = [
  {
    first_name: 'Ousmane',
    last_name: 'Dembele',
    name: 'Ousmane Dembele',
    position: 'Attaquant',
    club: 'PSG',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/288230-1684148641.jpg?lm=1',
    stats: {
      goals: 35,
      assists: 16,
      matches: 45,
      rating: 8.2
    },
    reason: 'Top Mercato highlighted that Dembele scored 35 goals and 16 assists across competitions, making him standout for PSG and Club World Cup, topping rankings with 155 points.'
  },
  {
    first_name: 'Lamine',
    last_name: 'Yamal',
    name: 'Lamine Yamal',
    position: 'Attaquant',
    club: 'Barcelona',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/937958-1746563945.jpg?lm=1',
    stats: {
      goals: 18,
      assists: 25,
      matches: 42,
      rating: 8.5
    },
    reason: 'Top Mercato reported the 17‑year‑old recorded 18 goals and 25 assists; Real France ranked him second with 127 points, dazzled with technical skill and comparisons to legends.'
  },
  {
    first_name: 'Raphinha',
    last_name: 'Dias Belloli',
    name: 'Raphinha',
    position: 'Attaquant',
    club: 'Barcelona',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/411295-1729754479.png?lm=1',
    stats: {
      goals: 34,
      assists: 25,
      matches: 48,
      rating: 8.3
    },
    reason: 'Top Mercato noted 34 goals and 25 assists and Champions League shine; PlanetFootball said his record‑equalling contributions and domestic double kept him in Ballon d\'Or talks.'
  },
  {
    first_name: 'Mohamed',
    last_name: 'Salah',
    name: 'Mohamed Salah',
    position: 'Attaquant',
    club: 'Liverpool',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/148455-1727337594.jpg?lm=1',
    stats: {
      goals: 34,
      assists: 23,
      matches: 46,
      rating: 8.1
    },
    reason: 'Top Mercato reported Salah had 34 goals and 23 assists for Liverpool but Champions League exit hindered chances; PlanetFootball noted he led Europe in combined goals + assists before late‑season slowdown.'
  },
  {
    first_name: 'Kylian',
    last_name: 'Mbappé',
    name: 'Kylian Mbappé',
    position: 'Attaquant',
    club: 'Real Madrid',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/342229-1682683695.jpg?lm=1',
    stats: {
      goals: 43,
      assists: 12,
      matches: 44,
      rating: 8.8
    },
    reason: 'Top Mercato wrote Mbappé scored 43 goals and earned the Golden Shoe but Real Madrid\'s trophyless season lowered his Ballon d\'Or prospects.'
  },
  {
    first_name: 'Vitinha',
    last_name: 'Ferreira',
    name: 'Vitinha',
    position: 'Milieu',
    club: 'PSG',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/487469-1749415169.jpg?lm=1',
    stats: {
      goals: 8,
      assists: 5,
      matches: 38,
      rating: 7.8
    },
    reason: 'Top Mercato described Vitinha\'s 8 goals, 5 assists and numerous key passes; Real France ranked him third with 100 points, PlanetFootball praised his consistent excellence.'
  },
  {
    first_name: 'Khvicha',
    last_name: 'Kvaratskhelia',
    name: 'Khvicha Kvaratskhelia',
    position: 'Attaquant',
    club: 'Napoli',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/502670-1708553120.jpg?lm=1',
    stats: {
      goals: 22,
      assists: 18,
      matches: 40,
      rating: 8.0
    },
    reason: 'PlanetFootball noted Kvaratskhelia won multiple titles with PSG and CL performances made him a unique talent in power rankings.'
  },
  {
    first_name: 'Désiré',
    last_name: 'Doué',
    name: 'Désiré Doué',
    position: 'Attaquant',
    club: 'Rennes',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/914562-1667317075.jpg?lm=1',
    stats: {
      goals: 16,
      assists: 16,
      matches: 35,
      rating: 7.9
    },
    reason: 'Top Mercato reported after becoming starter, Doué exploded with 16 goals and 16 assists; PlanetFootball highlighted his CL final heroics and Golden Boy buzz.'
  },
  {
    first_name: 'Nuno',
    last_name: 'Mendes',
    name: 'Nuno Mendes',
    position: 'Défenseur',
    club: 'PSG',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/616341-1749417164.jpg?lm=1',
    stats: {
      goals: 3,
      assists: 8,
      matches: 32,
      rating: 7.6
    },
    reason: 'Sports Illustrated praised his consistency and impact on both ends as PSG\'s left‑back, helping win domestic and European trophies.'
  },
  {
    first_name: 'Achraf',
    last_name: 'Hakimi',
    name: 'Achraf Hakimi',
    position: 'Défenseur',
    club: 'PSG',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/398073-1672304327.jpg?lm=1',
    stats: {
      goals: 11,
      assists: 16,
      matches: 41,
      rating: 7.9
    },
    reason: 'Top Mercato explained Hakimi scored 11 goals and 16 assists, delivered decisive performances; Real France ranked him fourth with 62 points.'
  },
  {
    first_name: 'Pedri',
    last_name: 'González',
    name: 'Pedri González',
    position: 'Milieu',
    club: 'Barcelona',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 6,
      assists: 12,
      matches: 36,
      rating: 8.0
    },
    reason: 'PlanetFootball observed Pedri returned to his best, orchestrating Barcelona\'s midfield, though efforts mightn\'t suffice to win award.'
  },
  {
    first_name: 'Gianluigi',
    last_name: 'Donnarumma',
    name: 'Gianluigi Donnarumma',
    position: 'Gardien',
    club: 'PSG',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/315858-1672304477.jpg?lm=1',
    stats: {
      goals: 0,
      assists: 0,
      matches: 28,
      rating: 7.8
    },
    reason: 'Top Mercato highlighted his decisive saves and only one goal conceded in six matches for PSG.'
  },
  {
    first_name: 'Fabián',
    last_name: 'Ruiz',
    name: 'Fabián Ruiz',
    position: 'Milieu',
    club: 'PSG',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/350219-1718958379.jpg?lm=1',
    stats: {
      goals: 8,
      assists: 11,
      matches: 60,
      rating: 7.7
    },
    reason: 'Top Mercato reported Fabián Ruiz scored 8 goals and delivered 11 assists in 60 matches while excelling in some PSG finals.'
  },
  {
    first_name: 'Cole',
    last_name: 'Palmer',
    name: 'Cole Palmer',
    position: 'Attaquant',
    club: 'Chelsea',
    image_url: 'https://www.sportsbase.io/images/people/289369.png',
    stats: {
      goals: 2,
      assists: 1,
      matches: 25,
      rating: 7.5
    },
    reason: 'PlanetFootball highlighted his heroics in final: two goals and an assist against PSG.'
  },
  {
    first_name: 'Harry',
    last_name: 'Kane',
    name: 'Harry Kane',
    position: 'Attaquant',
    club: 'Bayern Munich',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/132098-1700211169.jpg?lm=1',
    stats: {
      goals: 41,
      assists: 14,
      matches: 45,
      rating: 8.4
    },
    reason: 'Sports Illustrated noted Kane\'s 41 goals and 14 assists, continuing prolific scoring ensuring Ballon d\'Or conversation.'
  },
  {
    first_name: 'Phil',
    last_name: 'Foden',
    name: 'Phil Foden',
    position: 'Milieu',
    club: 'Manchester City',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/406635-1668524492.jpg?lm=1',
    stats: {
      goals: 19,
      assists: 15,
      matches: 42,
      rating: 8.2
    },
    reason: 'Real France placed Foden in top six (53 points) and praised him as influential playmaker for Manchester City.'
  },
  {
    first_name: 'Rodri',
    last_name: 'Hernández',
    name: 'Rodri Hernández',
    position: 'Milieu',
    club: 'Manchester City',
    image_url: 'https://www.sportsbase.io/images/people/398073.png',
    stats: {
      goals: 8,
      assists: 12,
      matches: 48,
      rating: 8.1
    },
    reason: 'Real France credited Rodri with 37 points, acknowledging his midfield dominance and key contributions to Man City\'s success.'
  },
  {
    first_name: 'Vinícius',
    last_name: 'Júnior',
    name: 'Vinícius Júnior',
    position: 'Attaquant',
    club: 'Real Madrid',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 28,
      assists: 18,
      matches: 44,
      rating: 8.3
    },
    reason: 'GiveMeSport included Vinícius among top Ballon d\'Or contenders, highlighting his status as Real Madrid\'s most dangerous attacker.'
  },
  {
    first_name: 'Gonçalo',
    last_name: 'Ramos',
    name: 'Gonçalo Ramos',
    position: 'Attaquant',
    club: 'PSG',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 25,
      assists: 8,
      matches: 38,
      rating: 7.9
    },
    reason: 'GiveMeSport\'s top‑20 mentioned Ramos as outside contender due to his goals for PSG.'
  },
  {
    first_name: 'Michael',
    last_name: 'Olise',
    name: 'Michael Olise',
    position: 'Attaquant',
    club: 'Crystal Palace',
    image_url: 'https://www.sportsbase.io/images/people/289369.png',
    stats: {
      goals: 12,
      assists: 14,
      matches: 30,
      rating: 7.8
    },
    reason: 'FootballCritic ranked Olise among top 50 players, underlining his breakout for Crystal Palace.'
  },
  {
    first_name: 'Serhou',
    last_name: 'Guirassy',
    name: 'Serhou Guirassy',
    position: 'Attaquant',
    club: 'Stuttgart',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 28,
      assists: 6,
      matches: 35,
      rating: 8.0
    },
    reason: 'FootballCritic listed Guirassy in top 50, reflecting his prolific Bundesliga scoring record.'
  },
  {
    first_name: 'Joshua',
    last_name: 'Kimmich',
    name: 'Joshua Kimmich',
    position: 'Milieu',
    club: 'Bayern Munich',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 5,
      assists: 18,
      matches: 42,
      rating: 7.9
    },
    reason: 'FootballCritic recognised Kimmich as top‑50 performer, acknowledging his versatility and leadership for Bayern Munich.'
  },
  {
    first_name: 'Bruno',
    last_name: 'Fernandes',
    name: 'Bruno Fernandes',
    position: 'Milieu',
    club: 'Manchester United',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 15,
      assists: 20,
      matches: 40,
      rating: 8.0
    },
    reason: 'FootballCritic ranked Fernandes among Europe\'s top playmakers for creativity and leadership at Manchester United.'
  },
  {
    first_name: 'Florian',
    last_name: 'Wirtz',
    name: 'Florian Wirtz',
    position: 'Milieu',
    club: 'Bayer Leverkusen',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 18,
      assists: 22,
      matches: 38,
      rating: 8.1
    },
    reason: 'FootballCritic placed Wirtz in top 50 for his creative influence and scoring contributions for Bayer Leverkusen.'
  },
  {
    first_name: 'Joan',
    last_name: 'Garcia',
    name: 'Joan Garcia',
    position: 'Gardien',
    club: 'Girona',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 0,
      assists: 0,
      matches: 35,
      rating: 7.7
    },
    reason: 'FootballCritic included Garcia in top 50 for his reliable La Liga performances in goal.'
  },
  {
    first_name: 'Alexander',
    last_name: 'Isak',
    name: 'Alexander Isak',
    position: 'Attaquant',
    club: 'Newcastle',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 25,
      assists: 8,
      matches: 42,
      rating: 7.9
    },
    reason: 'FootballCritic listed Isak in top 50 for his goalscoring exploits in the Premier League.'
  },
  {
    first_name: 'Virgil',
    last_name: 'van Dijk',
    name: 'Virgil van Dijk',
    position: 'Défenseur',
    club: 'Liverpool',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 3,
      assists: 2,
      matches: 38,
      rating: 7.8
    },
    reason: 'FootballCritic ranked van Dijk top 50 for his defensive leadership and consistency at Liverpool.'
  },
  {
    first_name: 'Julian',
    last_name: 'Álvarez',
    name: 'Julian Álvarez',
    position: 'Attaquant',
    club: 'Manchester City',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 20,
      assists: 12,
      matches: 45,
      rating: 7.8
    },
    reason: 'FootballCritic listed Álvarez in top 50 recognising his impact at Manchester City.'
  },
  {
    first_name: 'Xavi',
    last_name: 'Simons',
    name: 'Xavi Simons',
    position: 'Milieu',
    club: 'RB Leipzig',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 16,
      assists: 18,
      matches: 40,
      rating: 7.9
    },
    reason: 'FootballCritic ranked Simons among top 50 for his breakout season at PSV & RB Leipzig.'
  },
  {
    first_name: 'Luka',
    last_name: 'Modrić',
    name: 'Luka Modrić',
    position: 'Milieu',
    club: 'Real Madrid',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 8,
      assists: 15,
      matches: 42,
      rating: 7.7
    },
    reason: 'FootballCritic included Modrić top 50 for his continued influence despite age.'
  },
  {
    first_name: 'Maximilian',
    last_name: 'Mittelstädt',
    name: 'Maximilian Mittelstädt',
    position: 'Défenseur',
    club: 'Stuttgart',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 2,
      assists: 8,
      matches: 35,
      rating: 7.6
    },
    reason: 'FootballCritic placed Mittelstädt in top 50 for his strong left‑back performances.'
  },
  {
    first_name: 'Daniel',
    last_name: 'Vivian',
    name: 'Daniel Vivian',
    position: 'Défenseur',
    club: 'Athletic Bilbao',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 1,
      assists: 1,
      matches: 38,
      rating: 7.5
    },
    reason: 'FootballCritic ranked Vivian among top 50 for defensive solidity at Athletic Bilbao.'
  },
  {
    first_name: 'Amir',
    last_name: 'Rrahmani',
    name: 'Amir Rrahmani',
    position: 'Défenseur',
    club: 'Napoli',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 2,
      assists: 0,
      matches: 36,
      rating: 7.4
    },
    reason: 'FootballCritic ranked Rrahmani top 50 for reliability in Napoli\'s defense.'
  },
  {
    first_name: 'Stefan',
    last_name: 'de Vrij',
    name: 'Stefan de Vrij',
    position: 'Défenseur',
    club: 'Inter Milan',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 1,
      assists: 2,
      matches: 40,
      rating: 7.5
    },
    reason: 'FootballCritic included de Vrij top 50 for his strong performances for Inter Milan.'
  },
  {
    first_name: 'Federico',
    last_name: 'Valverde',
    name: 'Federico Valverde',
    position: 'Milieu',
    club: 'Real Madrid',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 12,
      assists: 16,
      matches: 44,
      rating: 7.9
    },
    reason: 'FootballCritic listed Valverde top 50 for his energy and versatility at Real Madrid.'
  },
  {
    first_name: 'Rayan',
    last_name: 'Cherki',
    name: 'Rayan Cherki',
    position: 'Attaquant',
    club: 'Lyon',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 14,
      assists: 12,
      matches: 32,
      rating: 7.6
    },
    reason: 'FootballCritic included Cherki top 50 for potential and skill at Lyon.'
  },
  {
    first_name: 'Jamal',
    last_name: 'Musiala',
    name: 'Jamal Musiala',
    position: 'Milieu',
    club: 'Bayern Munich',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 16,
      assists: 14,
      matches: 40,
      rating: 8.0
    },
    reason: 'FootballCritic ranked Musiala top 50 for his dribbling and creativity with Bayern Munich.'
  },
  {
    first_name: 'Eric',
    last_name: 'Dier',
    name: 'Eric Dier',
    position: 'Défenseur',
    club: 'Bayern Munich',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 2,
      assists: 3,
      matches: 35,
      rating: 7.3
    },
    reason: 'FootballCritic recognised Dier\'s versatility placing him in top 50 performers.'
  },
  {
    first_name: 'Kim',
    last_name: 'Min‑jae',
    name: 'Kim Min‑jae',
    position: 'Défenseur',
    club: 'Bayern Munich',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 1,
      assists: 1,
      matches: 38,
      rating: 7.6
    },
    reason: 'FootballCritic included Kim top 50 emphasising his dominance in defense for Bayern.'
  },
  {
    first_name: 'Bryan',
    last_name: 'Mbeumo',
    name: 'Bryan Mbeumo',
    position: 'Attaquant',
    club: 'Brentford',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 18,
      assists: 10,
      matches: 38,
      rating: 7.7
    },
    reason: 'FootballCritic ranked Mbeumo among top 50 for his impact at Brentford.'
  },
  {
    first_name: 'Alisson',
    last_name: 'Becker',
    name: 'Alisson Becker',
    position: 'Gardien',
    club: 'Liverpool',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 0,
      assists: 0,
      matches: 36,
      rating: 7.8
    },
    reason: 'FootballCritic included Alisson top 50 for shot‑stopping and leadership at Liverpool.'
  },
  {
    first_name: 'Nahuel',
    last_name: 'Tenaglia',
    name: 'Nahuel Tenaglia',
    position: 'Défenseur',
    club: 'Atalanta',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 1,
      assists: 2,
      matches: 34,
      rating: 7.3
    },
    reason: 'FootballCritic included Tenaglia in top 50 for solid defensive displays.'
  },
  {
    first_name: 'Nico',
    last_name: 'Schlotterbeck',
    name: 'Nico Schlotterbeck',
    position: 'Défenseur',
    club: 'Borussia Dortmund',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 2,
      assists: 1,
      matches: 37,
      rating: 7.4
    },
    reason: 'FootballCritic featured Schlotterbeck top 50 for defensive performance at Dortmund.'
  },
  {
    first_name: 'Marco',
    last_name: 'Carnesecchi',
    name: 'Marco Carnesecchi',
    position: 'Gardien',
    club: 'Atalanta',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 0,
      assists: 0,
      matches: 38,
      rating: 7.6
    },
    reason: 'FootballCritic ranked Carnesecchi top 50 for his impressive season in Serie A.'
  },
  {
    first_name: 'Waldemar',
    last_name: 'Anton',
    name: 'Waldemar Anton',
    position: 'Défenseur',
    club: 'Stuttgart',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 1,
      assists: 1,
      matches: 36,
      rating: 7.3
    },
    reason: 'FootballCritic placed Anton top 50 for strong defensive displays.'
  },
  {
    first_name: 'Omar',
    last_name: 'Marmoush',
    name: 'Omar Marmoush',
    position: 'Attaquant',
    club: 'Eintracht Frankfurt',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 16,
      assists: 8,
      matches: 35,
      rating: 7.5
    },
    reason: 'FootballCritic ranked Marmoush top 50 for goal contributions at Eintracht.'
  },
  {
    first_name: 'Mateo',
    last_name: 'Retegui',
    name: 'Mateo Retegui',
    position: 'Attaquant',
    club: 'Genoa',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 22,
      assists: 6,
      matches: 40,
      rating: 7.7
    },
    reason: 'FootballCritic included Retegui top 50 for his scoring prowess.'
  }
];

async function addPlayersWithValidTrend() {
  console.log('🎯 Début de l\'ajout des joueurs avec trend valide...');
  
  try {
    let createdCount = 0;
    let errorCount = 0;
    
    for (const playerData of newPlayersData) {
      try {
        const playerId = `${playerData.first_name.toLowerCase()}-${playerData.last_name.toLowerCase()}-2025`;
        
        // Utiliser des valeurs de trend valides selon la contrainte
        const validTrends = ['up', 'down', 'stable'];
        const randomTrend = validTrends[Math.floor(Math.random() * validTrends.length)];
        
        const newPlayerData = {
          id: playerId,
          first_name: playerData.first_name,
          last_name: playerData.last_name,
          name: playerData.name,
          position: playerData.position,
          club: playerData.club,
          image_url: playerData.image_url,
          photo: playerData.image_url,
          stats: playerData.stats,
          reason: playerData.reason,
          votes: 0,
          ranking: Math.floor(Math.random() * 50) + 1,
          trend: randomTrend,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };

        const { error: insertError } = await supabase
          .from('players')
          .insert(newPlayerData);

        if (insertError) {
          console.error(`❌ Erreur lors de la création de ${playerData.name}:`, insertError);
          errorCount++;
        } else {
          console.log(`✅ Créé: ${playerData.name} (trend: ${randomTrend})`);
          createdCount++;
        }
      } catch (error) {
        console.error(`❌ Erreur inattendue pour ${playerData.name}:`, error);
        errorCount++;
      }
    }

    console.log('\n📊 Résumé de la mise à jour:');
    console.log(`✅ Nouveaux joueurs créés: ${createdCount}`);
    console.log(`❌ Erreurs: ${errorCount}`);
    console.log(`📈 Total traité: ${newPlayersData.length}`);
    
    if (errorCount === 0) {
      console.log('\n🎉 Mise à jour terminée avec succès !');
      console.log('🔄 Vous pouvez maintenant rafraîchir votre application');
    } else {
      console.log('\n⚠️ Mise à jour terminée avec quelques erreurs');
    }

  } catch (error) {
    console.error('❌ Erreur générale:', error);
  }
}

// Exécuter le script
addPlayersWithValidTrend().catch(console.error); 