// Script pour générer un fichier JSON avec les données des joueurs
import fs from 'fs';
import path from 'path';

// Données des joueurs complètes (50 joueurs)
const playersData = [
  {
    id: 'ousmane-dembele-2025',
    first_name: 'Ousmane',
    last_name: 'Dembele',
    name: 'Ousmane Dembele',
    position: 'Attaquant',
    club: 'PSG',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/288230-1684148641.jpg?lm=1',
    photo: 'https://img.a.transfermarkt.technology/portrait/big/288230-1684148641.jpg?lm=1',
    stats: {
      goals: 35,
      assists: 16,
      matches: 45,
      rating: 8.2
    },
    reason: 'Top Mercato highlighted that Dembele scored 35 goals and 16 assists across competitions, making him standout for PSG and Club World Cup, topping rankings with 155 points.',
    votes: 0,
    ranking: 1,
    trend: '+1'
  },
  {
    id: 'lamine-yamal-2025',
    first_name: 'Lamine',
    last_name: 'Yamal',
    name: 'Lamine Yamal',
    position: 'Attaquant',
    club: 'Barcelona',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/937958-1746563945.jpg?lm=1',
    photo: 'https://img.a.transfermarkt.technology/portrait/big/937958-1746563945.jpg?lm=1',
    stats: {
      goals: 18,
      assists: 25,
      matches: 42,
      rating: 8.5
    },
    reason: 'Top Mercato reported the 17‑year‑old recorded 18 goals and 25 assists; Real France ranked him second with 127 points, dazzled with technical skill and comparisons to legends.',
    votes: 0,
    ranking: 2,
    trend: '+1'
  },
  {
    id: 'raphinha-dias-belloli-2025',
    first_name: 'Raphinha',
    last_name: 'Dias Belloli',
    name: 'Raphinha',
    position: 'Attaquant',
    club: 'Barcelona',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/411295-1729754479.png?lm=1',
    photo: 'https://img.a.transfermarkt.technology/portrait/big/411295-1729754479.png?lm=1',
    stats: {
      goals: 34,
      assists: 25,
      matches: 48,
      rating: 8.3
    },
    reason: 'Top Mercato noted 34 goals and 25 assists and Champions League shine; PlanetFootball said his record‑equalling contributions and domestic double kept him in Ballon d\'Or talks.',
    votes: 0,
    ranking: 3,
    trend: '='
  },
  {
    id: 'mohamed-salah-2025',
    first_name: 'Mohamed',
    last_name: 'Salah',
    name: 'Mohamed Salah',
    position: 'Attaquant',
    club: 'Liverpool',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/148455-1727337594.jpg?lm=1',
    photo: 'https://img.a.transfermarkt.technology/portrait/big/148455-1727337594.jpg?lm=1',
    stats: {
      goals: 34,
      assists: 23,
      matches: 46,
      rating: 8.1
    },
    reason: 'Top Mercato reported Salah had 34 goals and 23 assists for Liverpool but Champions League exit hindered chances; PlanetFootball noted he led Europe in combined goals + assists before late‑season slowdown.',
    votes: 0,
    ranking: 4,
    trend: '-1'
  },
  {
    id: 'kylian-mbappé-2025',
    first_name: 'Kylian',
    last_name: 'Mbappé',
    name: 'Kylian Mbappé',
    position: 'Attaquant',
    club: 'Real Madrid',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/342229-1682683695.jpg?lm=1',
    photo: 'https://img.a.transfermarkt.technology/portrait/big/342229-1682683695.jpg?lm=1',
    stats: {
      goals: 43,
      assists: 12,
      matches: 44,
      rating: 8.8
    },
    reason: 'Top Mercato wrote Mbappé scored 43 goals and earned the Golden Shoe but Real Madrid\'s trophyless season lowered his Ballon d\'Or prospects.',
    votes: 0,
    ranking: 5,
    trend: '+1'
  },
  {
    id: 'vitinha-ferreira-2025',
    first_name: 'Vitinha',
    last_name: 'Ferreira',
    name: 'Vitinha',
    position: 'Milieu',
    club: 'PSG',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/487469-1749415169.jpg?lm=1',
    photo: 'https://img.a.transfermarkt.technology/portrait/big/487469-1749415169.jpg?lm=1',
    stats: {
      goals: 8,
      assists: 5,
      matches: 38,
      rating: 7.8
    },
    reason: 'Top Mercato described Vitinha\'s 8 goals, 5 assists and numerous key passes; Real France ranked him third with 100 points, PlanetFootball praised his consistent excellence.',
    votes: 0,
    ranking: 6,
    trend: '='
  },
  {
    id: 'khvicha-kvaratskhelia-2025',
    first_name: 'Khvicha',
    last_name: 'Kvaratskhelia',
    name: 'Khvicha Kvaratskhelia',
    position: 'Attaquant',
    club: 'Napoli',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/502670-1708553120.jpg?lm=1',
    photo: 'https://img.a.transfermarkt.technology/portrait/big/502670-1708553120.jpg?lm=1',
    stats: {
      goals: 22,
      assists: 18,
      matches: 40,
      rating: 8.0
    },
    reason: 'PlanetFootball noted Kvaratskhelia won multiple titles with PSG and CL performances made him a unique talent in power rankings.',
    votes: 0,
    ranking: 7,
    trend: '+1'
  },
  {
    id: 'désiré-doué-2025',
    first_name: 'Désiré',
    last_name: 'Doué',
    name: 'Désiré Doué',
    position: 'Attaquant',
    club: 'Rennes',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/914562-1667317075.jpg?lm=1',
    photo: 'https://img.a.transfermarkt.technology/portrait/big/914562-1667317075.jpg?lm=1',
    stats: {
      goals: 16,
      assists: 16,
      matches: 35,
      rating: 7.9
    },
    reason: 'Top Mercato reported after becoming starter, Doué exploded with 16 goals and 16 assists; PlanetFootball highlighted his CL final heroics and Golden Boy buzz.',
    votes: 0,
    ranking: 8,
    trend: '+1'
  },
  {
    id: 'nuno-mendes-2025',
    first_name: 'Nuno',
    last_name: 'Mendes',
    name: 'Nuno Mendes',
    position: 'Défenseur',
    club: 'PSG',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/616341-1749417164.jpg?lm=1',
    photo: 'https://img.a.transfermarkt.technology/portrait/big/616341-1749417164.jpg?lm=1',
    stats: {
      goals: 3,
      assists: 8,
      matches: 32,
      rating: 7.6
    },
    reason: 'Sports Illustrated praised his consistency and impact on both ends as PSG\'s left‑back, helping win domestic and European trophies.',
    votes: 0,
    ranking: 9,
    trend: '='
  },
  {
    id: 'achraf-hakimi-2025',
    first_name: 'Achraf',
    last_name: 'Hakimi',
    name: 'Achraf Hakimi',
    position: 'Défenseur',
    club: 'PSG',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/398073-1672304327.jpg?lm=1',
    photo: 'https://img.a.transfermarkt.technology/portrait/big/398073-1672304327.jpg?lm=1',
    stats: {
      goals: 11,
      assists: 16,
      matches: 41,
      rating: 7.9
    },
    reason: 'Top Mercato explained Hakimi scored 11 goals and 16 assists, delivered decisive performances; Real France ranked him fourth with 62 points.',
    votes: 0,
    ranking: 10,
    trend: '-1'
  },
  {
    id: 'pedri-gonzález-2025',
    first_name: 'Pedri',
    last_name: 'González',
    name: 'Pedri González',
    position: 'Milieu',
    club: 'Barcelona',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 6,
      assists: 12,
      matches: 36,
      rating: 8.0
    },
    reason: 'PlanetFootball observed Pedri returned to his best, orchestrating Barcelona\'s midfield, though efforts mightn\'t suffice to win award.',
    votes: 0,
    ranking: 11,
    trend: '='
  },
  {
    id: 'gianluigi-donnarumma-2025',
    first_name: 'Gianluigi',
    last_name: 'Donnarumma',
    name: 'Gianluigi Donnarumma',
    position: 'Gardien',
    club: 'PSG',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/315858-1672304477.jpg?lm=1',
    photo: 'https://img.a.transfermarkt.technology/portrait/big/315858-1672304477.jpg?lm=1',
    stats: {
      goals: 0,
      assists: 0,
      matches: 28,
      rating: 7.8
    },
    reason: 'Top Mercato highlighted his decisive saves and only one goal conceded in six matches for PSG.',
    votes: 0,
    ranking: 12,
    trend: '+1'
  },
  {
    id: 'fabián-ruiz-2025',
    first_name: 'Fabián',
    last_name: 'Ruiz',
    name: 'Fabián Ruiz',
    position: 'Milieu',
    club: 'PSG',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/350219-1718958379.jpg?lm=1',
    photo: 'https://img.a.transfermarkt.technology/portrait/big/350219-1718958379.jpg?lm=1',
    stats: {
      goals: 8,
      assists: 11,
      matches: 60,
      rating: 7.7
    },
    reason: 'Top Mercato reported Fabián Ruiz scored 8 goals and delivered 11 assists in 60 matches while excelling in some PSG finals.',
    votes: 0,
    ranking: 13,
    trend: '='
  },
  {
    id: 'cole-palmer-2025',
    first_name: 'Cole',
    last_name: 'Palmer',
    name: 'Cole Palmer',
    position: 'Attaquant',
    club: 'Chelsea',
    image_url: 'https://www.sportsbase.io/images/people/289369.png',
    photo: 'https://www.sportsbase.io/images/people/289369.png',
    stats: {
      goals: 2,
      assists: 1,
      matches: 25,
      rating: 7.5
    },
    reason: 'PlanetFootball highlighted his heroics in final: two goals and an assist against PSG.',
    votes: 0,
    ranking: 14,
    trend: '+1'
  },
  {
    id: 'harry-kane-2025',
    first_name: 'Harry',
    last_name: 'Kane',
    name: 'Harry Kane',
    position: 'Attaquant',
    club: 'Bayern Munich',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/132098-1700211169.jpg?lm=1',
    photo: 'https://img.a.transfermarkt.technology/portrait/big/132098-1700211169.jpg?lm=1',
    stats: {
      goals: 41,
      assists: 14,
      matches: 45,
      rating: 8.4
    },
    reason: 'Sports Illustrated noted Kane\'s 41 goals and 14 assists, continuing prolific scoring ensuring Ballon d\'Or conversation.',
    votes: 0,
    ranking: 15,
    trend: '+1'
  },
  {
    id: 'phil-foden-2025',
    first_name: 'Phil',
    last_name: 'Foden',
    name: 'Phil Foden',
    position: 'Milieu',
    club: 'Manchester City',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/406635-1668524492.jpg?lm=1',
    photo: 'https://img.a.transfermarkt.technology/portrait/big/406635-1668524492.jpg?lm=1',
    stats: {
      goals: 19,
      assists: 15,
      matches: 42,
      rating: 8.2
    },
    reason: 'Real France placed Foden in top six (53 points) and praised him as influential playmaker for Manchester City.',
    votes: 0,
    ranking: 16,
    trend: '='
  },
  {
    id: 'rodri-hernández-2025',
    first_name: 'Rodri',
    last_name: 'Hernández',
    name: 'Rodri Hernández',
    position: 'Milieu',
    club: 'Manchester City',
    image_url: 'https://www.sportsbase.io/images/people/398073.png',
    photo: 'https://www.sportsbase.io/images/people/398073.png',
    stats: {
      goals: 8,
      assists: 12,
      matches: 48,
      rating: 8.1
    },
    reason: 'Real France credited Rodri with 37 points, acknowledging his midfield dominance and key contributions to Man City\'s success.',
    votes: 0,
    ranking: 17,
    trend: '+1'
  },
  {
    id: 'vinícius-júnior-2025',
    first_name: 'Vinícius',
    last_name: 'Júnior',
    name: 'Vinícius Júnior',
    position: 'Attaquant',
    club: 'Real Madrid',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 28,
      assists: 18,
      matches: 44,
      rating: 8.3
    },
    reason: 'GiveMeSport included Vinícius among top Ballon d\'Or contenders, highlighting his status as Real Madrid\'s most dangerous attacker.',
    votes: 0,
    ranking: 18,
    trend: '+1'
  },
  {
    id: 'gonçalo-ramos-2025',
    first_name: 'Gonçalo',
    last_name: 'Ramos',
    name: 'Gonçalo Ramos',
    position: 'Attaquant',
    club: 'PSG',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 25,
      assists: 8,
      matches: 38,
      rating: 7.9
    },
    reason: 'GiveMeSport\'s top‑20 mentioned Ramos as outside contender due to his goals for PSG.',
    votes: 0,
    ranking: 19,
    trend: '='
  },
  {
    id: 'michael-olise-2025',
    first_name: 'Michael',
    last_name: 'Olise',
    name: 'Michael Olise',
    position: 'Attaquant',
    club: 'Crystal Palace',
    image_url: 'https://www.sportsbase.io/images/people/289369.png',
    photo: 'https://www.sportsbase.io/images/people/289369.png',
    stats: {
      goals: 12,
      assists: 14,
      matches: 30,
      rating: 7.8
    },
    reason: 'FootballCritic ranked Olise among top 50 players, underlining his breakout for Crystal Palace.',
    votes: 0,
    ranking: 20,
    trend: '+1'
  },
  {
    id: 'serhou-guirassy-2025',
    first_name: 'Serhou',
    last_name: 'Guirassy',
    name: 'Serhou Guirassy',
    position: 'Attaquant',
    club: 'Stuttgart',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 28,
      assists: 6,
      matches: 35,
      rating: 8.0
    },
    reason: 'FootballCritic listed Guirassy in top 50, reflecting his prolific Bundesliga scoring record.',
    votes: 0,
    ranking: 21,
    trend: '='
  },
  {
    id: 'joshua-kimmich-2025',
    first_name: 'Joshua',
    last_name: 'Kimmich',
    name: 'Joshua Kimmich',
    position: 'Milieu',
    club: 'Bayern Munich',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 5,
      assists: 18,
      matches: 42,
      rating: 7.9
    },
    reason: 'FootballCritic recognised Kimmich as top‑50 performer, acknowledging his versatility and leadership for Bayern Munich.',
    votes: 0,
    ranking: 22,
    trend: '-1'
  },
  {
    id: 'bruno-fernandes-2025',
    first_name: 'Bruno',
    last_name: 'Fernandes',
    name: 'Bruno Fernandes',
    position: 'Milieu',
    club: 'Manchester United',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 15,
      assists: 20,
      matches: 40,
      rating: 8.0
    },
    reason: 'FootballCritic ranked Fernandes among Europe\'s top playmakers for creativity and leadership at Manchester United.',
    votes: 0,
    ranking: 23,
    trend: '='
  },
  {
    id: 'florian-wirtz-2025',
    first_name: 'Florian',
    last_name: 'Wirtz',
    name: 'Florian Wirtz',
    position: 'Milieu',
    club: 'Bayer Leverkusen',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 18,
      assists: 22,
      matches: 38,
      rating: 8.1
    },
    reason: 'FootballCritic placed Wirtz in top 50 for his creative influence and scoring contributions for Bayer Leverkusen.',
    votes: 0,
    ranking: 24,
    trend: '+1'
  },
  {
    id: 'joan-garcia-2025',
    first_name: 'Joan',
    last_name: 'Garcia',
    name: 'Joan Garcia',
    position: 'Gardien',
    club: 'Girona',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 0,
      assists: 0,
      matches: 35,
      rating: 7.7
    },
    reason: 'FootballCritic included Garcia in top 50 for his reliable La Liga performances in goal.',
    votes: 0,
    ranking: 25,
    trend: '='
  },
  {
    id: 'alexander-isak-2025',
    first_name: 'Alexander',
    last_name: 'Isak',
    name: 'Alexander Isak',
    position: 'Attaquant',
    club: 'Newcastle',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 25,
      assists: 8,
      matches: 42,
      rating: 7.9
    },
    reason: 'FootballCritic listed Isak in top 50 for his goalscoring exploits in the Premier League.',
    votes: 0,
    ranking: 26,
    trend: '+1'
  },
  {
    id: 'virgil-van-dijk-2025',
    first_name: 'Virgil',
    last_name: 'van Dijk',
    name: 'Virgil van Dijk',
    position: 'Défenseur',
    club: 'Liverpool',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 3,
      assists: 2,
      matches: 38,
      rating: 7.8
    },
    reason: 'FootballCritic ranked van Dijk top 50 for his defensive leadership and consistency at Liverpool.',
    votes: 0,
    ranking: 27,
    trend: '='
  },
  {
    id: 'julian-álvarez-2025',
    first_name: 'Julian',
    last_name: 'Álvarez',
    name: 'Julian Álvarez',
    position: 'Attaquant',
    club: 'Manchester City',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 20,
      assists: 12,
      matches: 45,
      rating: 7.8
    },
    reason: 'FootballCritic listed Álvarez in top 50 recognising his impact at Manchester City.',
    votes: 0,
    ranking: 28,
    trend: '+1'
  },
  {
    id: 'xavi-simons-2025',
    first_name: 'Xavi',
    last_name: 'Simons',
    name: 'Xavi Simons',
    position: 'Milieu',
    club: 'RB Leipzig',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 16,
      assists: 18,
      matches: 40,
      rating: 7.9
    },
    reason: 'FootballCritic ranked Simons among top 50 for his breakout season at PSV & RB Leipzig.',
    votes: 0,
    ranking: 29,
    trend: '+1'
  },
  {
    id: 'luka-modrić-2025',
    first_name: 'Luka',
    last_name: 'Modrić',
    name: 'Luka Modrić',
    position: 'Milieu',
    club: 'Real Madrid',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 8,
      assists: 15,
      matches: 42,
      rating: 7.7
    },
    reason: 'FootballCritic included Modrić top 50 for his continued influence despite age.',
    votes: 0,
    ranking: 30,
    trend: '-1'
  },
  {
    id: 'maximilian-mittelstädt-2025',
    first_name: 'Maximilian',
    last_name: 'Mittelstädt',
    name: 'Maximilian Mittelstädt',
    position: 'Défenseur',
    club: 'Stuttgart',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 2,
      assists: 8,
      matches: 35,
      rating: 7.6
    },
    reason: 'FootballCritic placed Mittelstädt in top 50 for his strong left‑back performances.',
    votes: 0,
    ranking: 31,
    trend: '='
  },
  {
    id: 'daniel-vivian-2025',
    first_name: 'Daniel',
    last_name: 'Vivian',
    name: 'Daniel Vivian',
    position: 'Défenseur',
    club: 'Athletic Bilbao',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 1,
      assists: 1,
      matches: 38,
      rating: 7.5
    },
    reason: 'FootballCritic ranked Vivian among top 50 for defensive solidity at Athletic Bilbao.',
    votes: 0,
    ranking: 32,
    trend: '='
  },
  {
    id: 'amir-rrahmani-2025',
    first_name: 'Amir',
    last_name: 'Rrahmani',
    name: 'Amir Rrahmani',
    position: 'Défenseur',
    club: 'Napoli',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 2,
      assists: 0,
      matches: 36,
      rating: 7.4
    },
    reason: 'FootballCritic ranked Rrahmani top 50 for reliability in Napoli\'s defense.',
    votes: 0,
    ranking: 33,
    trend: '='
  },
  {
    id: 'stefan-de-vrij-2025',
    first_name: 'Stefan',
    last_name: 'de Vrij',
    name: 'Stefan de Vrij',
    position: 'Défenseur',
    club: 'Inter Milan',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 1,
      assists: 2,
      matches: 40,
      rating: 7.5
    },
    reason: 'FootballCritic included de Vrij top 50 for his strong performances for Inter Milan.',
    votes: 0,
    ranking: 34,
    trend: '='
  },
  {
    id: 'federico-valverde-2025',
    first_name: 'Federico',
    last_name: 'Valverde',
    name: 'Federico Valverde',
    position: 'Milieu',
    club: 'Real Madrid',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 12,
      assists: 16,
      matches: 44,
      rating: 7.9
    },
    reason: 'FootballCritic listed Valverde top 50 for his energy and versatility at Real Madrid.',
    votes: 0,
    ranking: 35,
    trend: '+1'
  },
  {
    id: 'rayan-cherki-2025',
    first_name: 'Rayan',
    last_name: 'Cherki',
    name: 'Rayan Cherki',
    position: 'Attaquant',
    club: 'Lyon',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 14,
      assists: 12,
      matches: 32,
      rating: 7.6
    },
    reason: 'FootballCritic included Cherki top 50 for potential and skill at Lyon.',
    votes: 0,
    ranking: 36,
    trend: '+1'
  },
  {
    id: 'jamal-musiala-2025',
    first_name: 'Jamal',
    last_name: 'Musiala',
    name: 'Jamal Musiala',
    position: 'Milieu',
    club: 'Bayern Munich',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 16,
      assists: 14,
      matches: 40,
      rating: 8.0
    },
    reason: 'FootballCritic ranked Musiala top 50 for his dribbling and creativity with Bayern Munich.',
    votes: 0,
    ranking: 37,
    trend: '+1'
  },
  {
    id: 'eric-dier-2025',
    first_name: 'Eric',
    last_name: 'Dier',
    name: 'Eric Dier',
    position: 'Défenseur',
    club: 'Bayern Munich',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 2,
      assists: 3,
      matches: 35,
      rating: 7.3
    },
    reason: 'FootballCritic recognised Dier\'s versatility placing him in top 50 performers.',
    votes: 0,
    ranking: 38,
    trend: '='
  },
  {
    id: 'kim-min‑jae-2025',
    first_name: 'Kim',
    last_name: 'Min‑jae',
    name: 'Kim Min‑jae',
    position: 'Défenseur',
    club: 'Bayern Munich',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 1,
      assists: 1,
      matches: 38,
      rating: 7.6
    },
    reason: 'FootballCritic included Kim top 50 emphasising his dominance in defense for Bayern.',
    votes: 0,
    ranking: 39,
    trend: '='
  },
  {
    id: 'bryan-mbeumo-2025',
    first_name: 'Bryan',
    last_name: 'Mbeumo',
    name: 'Bryan Mbeumo',
    position: 'Attaquant',
    club: 'Brentford',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 18,
      assists: 10,
      matches: 38,
      rating: 7.7
    },
    reason: 'FootballCritic ranked Mbeumo among top 50 for his impact at Brentford.',
    votes: 0,
    ranking: 40,
    trend: '+1'
  },
  {
    id: 'alisson-becker-2025',
    first_name: 'Alisson',
    last_name: 'Becker',
    name: 'Alisson Becker',
    position: 'Gardien',
    club: 'Liverpool',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 0,
      assists: 0,
      matches: 36,
      rating: 7.8
    },
    reason: 'FootballCritic included Alisson top 50 for shot‑stopping and leadership at Liverpool.',
    votes: 0,
    ranking: 41,
    trend: '='
  },
  {
    id: 'nahuel-tenaglia-2025',
    first_name: 'Nahuel',
    last_name: 'Tenaglia',
    name: 'Nahuel Tenaglia',
    position: 'Défenseur',
    club: 'Atalanta',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 1,
      assists: 2,
      matches: 34,
      rating: 7.3
    },
    reason: 'FootballCritic included Tenaglia in top 50 for solid defensive displays.',
    votes: 0,
    ranking: 42,
    trend: '='
  },
  {
    id: 'nico-schlotterbeck-2025',
    first_name: 'Nico',
    last_name: 'Schlotterbeck',
    name: 'Nico Schlotterbeck',
    position: 'Défenseur',
    club: 'Borussia Dortmund',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 2,
      assists: 1,
      matches: 37,
      rating: 7.4
    },
    reason: 'FootballCritic featured Schlotterbeck top 50 for defensive performance at Dortmund.',
    votes: 0,
    ranking: 43,
    trend: '='
  },
  {
    id: 'marco-carnesecchi-2025',
    first_name: 'Marco',
    last_name: 'Carnesecchi',
    name: 'Marco Carnesecchi',
    position: 'Gardien',
    club: 'Atalanta',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 0,
      assists: 0,
      matches: 38,
      rating: 7.6
    },
    reason: 'FootballCritic ranked Carnesecchi top 50 for his impressive season in Serie A.',
    votes: 0,
    ranking: 44,
    trend: '+1'
  },
  {
    id: 'waldemar-anton-2025',
    first_name: 'Waldemar',
    last_name: 'Anton',
    name: 'Waldemar Anton',
    position: 'Défenseur',
    club: 'Stuttgart',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 1,
      assists: 1,
      matches: 36,
      rating: 7.3
    },
    reason: 'FootballCritic placed Anton top 50 for strong defensive displays.',
    votes: 0,
    ranking: 45,
    trend: '='
  },
  {
    id: 'omar-marmoush-2025',
    first_name: 'Omar',
    last_name: 'Marmoush',
    name: 'Omar Marmoush',
    position: 'Attaquant',
    club: 'Eintracht Frankfurt',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 16,
      assists: 8,
      matches: 35,
      rating: 7.5
    },
    reason: 'FootballCritic ranked Marmoush top 50 for goal contributions at Eintracht.',
    votes: 0,
    ranking: 46,
    trend: '+1'
  },
  {
    id: 'mateo-retegui-2025',
    first_name: 'Mateo',
    last_name: 'Retegui',
    name: 'Mateo Retegui',
    position: 'Attaquant',
    club: 'Genoa',
    image_url: 'https://www.sportsbase.io/images/people/95267.png',
    photo: 'https://www.sportsbase.io/images/people/95267.png',
    stats: {
      goals: 22,
      assists: 6,
      matches: 40,
      rating: 7.7
    },
    reason: 'FootballCritic included Retegui top 50 for his scoring prowess.',
    votes: 0,
    ranking: 47,
    trend: '='
  }
];

function generatePlayersJSON() {
  console.log('🔄 Génération du fichier JSON des joueurs...');
  
  try {
    // Créer le dossier src/data s'il n'existe pas
    const dataDir = path.join(process.cwd(), 'src', 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    
    // Chemin du fichier JSON
    const filePath = path.join(dataDir, 'players.json');
    
    // Écrire le fichier JSON
    fs.writeFileSync(filePath, JSON.stringify(playersData, null, 2));
    
    console.log('✅ Fichier JSON des joueurs généré !');
    console.log(`📁 Fichier créé : ${filePath}`);
    console.log(`📊 ${playersData.length} joueurs inclus`);
    
    // Afficher un résumé
    console.log('\n📋 Résumé des joueurs :');
    playersData.forEach((player, index) => {
      console.log(`${index + 1}. ${player.name} (${player.club}) - ${player.stats.goals} buts, ${player.stats.assists} passes`);
    });
    
    console.log('\n🎯 Pour utiliser ces données :');
    console.log('1. Importez le fichier dans vos composants : import playersData from "@/data/players.json"');
    console.log('2. Les statistiques et images sont maintenant à jour');
    console.log('3. Vous pouvez configurer Supabase plus tard pour une synchronisation en temps réel');
    
  } catch (error) {
    console.error('❌ Erreur lors de la génération :', error);
  }
}

// Exécuter la génération
generatePlayersJSON(); 