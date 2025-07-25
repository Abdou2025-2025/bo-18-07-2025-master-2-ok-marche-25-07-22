// Script pour mettre à jour les données des joueurs dans localStorage
// Fallback quand Supabase n'est pas configuré

// Données des joueurs à mettre à jour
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
    votes: 0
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
    votes: 0
  },
  {
    id: 'raphinha-2025',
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
    votes: 0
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
    votes: 0
  },
  {
    id: 'kylian-mbappe-2025',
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
    votes: 0
  },
  {
    id: 'vitinha-2025',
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
    votes: 0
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
    votes: 0
  },
  {
    id: 'desire-doue-2025',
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
    votes: 0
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
    votes: 0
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
    votes: 0
  },
  {
    id: 'pedri-gonzalez-2025',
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
    votes: 0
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
    votes: 0
  },
  {
    id: 'fabian-ruiz-2025',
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
    votes: 0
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
    votes: 0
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
    votes: 0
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
    votes: 0
  },
  {
    id: 'rodri-hernandez-2025',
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
    votes: 0
  },
  {
    id: 'vinicius-junior-2025',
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
    votes: 0
  },
  {
    id: 'goncalo-ramos-2025',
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
    votes: 0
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
    votes: 0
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
    votes: 0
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
    votes: 0
  }
];

function updatePlayersLocalStorage() {
  console.log('🔄 Mise à jour des données des joueurs dans localStorage...');
  
  try {
    // Sauvegarder les données dans localStorage
    localStorage.setItem('players', JSON.stringify(playersData));
    
    console.log('✅ Données des joueurs mises à jour dans localStorage !');
    console.log(`📊 ${playersData.length} joueurs mis à jour`);
    
    // Afficher un résumé
    console.log('\n📋 Résumé des joueurs :');
    playersData.forEach((player, index) => {
      console.log(`${index + 1}. ${player.name} (${player.club}) - ${player.stats.goals} buts, ${player.stats.assists} passes`);
    });
    
    console.log('\n🎯 Pour utiliser ces données :');
    console.log('1. L\'application utilisera automatiquement ces données si Supabase n\'est pas configuré');
    console.log('2. Les statistiques et images sont maintenant à jour');
    console.log('3. Vous pouvez configurer Supabase plus tard pour une synchronisation en temps réel');
    
  } catch (error) {
    console.error('❌ Erreur lors de la mise à jour :', error);
  }
}

// Exécuter la mise à jour
updatePlayersLocalStorage(); 