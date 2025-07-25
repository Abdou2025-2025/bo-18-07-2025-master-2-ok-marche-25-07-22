// Script pour mettre à jour les données des joueurs dans Supabase
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

// Variables d'environnement Supabase - à configurer selon votre projet
const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://gectpsgfcjvxsdeavmmf.supabase.co';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdlY3Rwc2dmY2p2eHNkZWF2bW1mIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI5NjQ2ODYsImV4cCI6MjA2ODU0MDY4Nn0.T7xa9xiaa0h4iCyoQF1JsTU--69ghQFWf99M6PeLSMU';

if (supabaseUrl === 'https://your-project.supabase.co' || supabaseKey === 'your-anon-key-here') {
  console.error('❌ Veuillez configurer vos variables d\'environnement Supabase :');
  console.error('1. Créez un fichier .env.local avec :');
  console.error('   VITE_SUPABASE_URL=https://your-project.supabase.co');
  console.error('   VITE_SUPABASE_ANON_KEY=your-anon-key-here');
  console.error('2. Remplacez les valeurs par vos vraies clés Supabase');
  console.error('3. Relancez le script');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Données des joueurs à mettre à jour
const playersData = [
  {
    first_name: 'Ousmane',
    last_name: 'Dembele',
    name: 'Ousmane Dembele',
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

async function updatePlayersData() {
  console.log('🔄 Début de la mise à jour des données des joueurs...');
  
  let updatedCount = 0;
  let createdCount = 0;
  let errorCount = 0;

  for (const playerData of playersData) {
    try {
      // Chercher le joueur existant par nom
      const { data: existingPlayer, error: searchError } = await supabase
        .from('players')
        .select('*')
        .ilike('name', `%${playerData.name}%`)
        .limit(1);

      if (searchError) {
        console.error(`❌ Erreur lors de la recherche de ${playerData.name}:`, searchError);
        errorCount++;
        continue;
      }

      const updateData = {
        first_name: playerData.first_name,
        last_name: playerData.last_name,
        name: playerData.name,
        image_url: playerData.image_url,
        photo: playerData.image_url, // Garder la compatibilité avec l'ancien champ
        stats: playerData.stats,
        reason: playerData.reason,
        ranking: Math.floor(Math.random() * 50) + 1, // Classement aléatoire pour l'instant
        trend: ['+1', '-1', '='][Math.floor(Math.random() * 3)], // Tendance aléatoire
        updated_at: new Date().toISOString()
      };

      if (existingPlayer && existingPlayer.length > 0) {
        // Mettre à jour le joueur existant
        const { error: updateError } = await supabase
          .from('players')
          .update(updateData)
          .eq('id', existingPlayer[0].id);

        if (updateError) {
          console.error(`❌ Erreur lors de la mise à jour de ${playerData.name}:`, updateError);
          errorCount++;
        } else {
          console.log(`✅ Mis à jour: ${playerData.name}`);
          updatedCount++;
        }
      } else {
        // Créer un nouveau joueur
        const newPlayerData = {
          id: `${playerData.first_name.toLowerCase()}-${playerData.last_name.toLowerCase()}-2025`,
          ...updateData,
          position: playerData.position || 'Attaquant',
          club: playerData.club || 'Club inconnu',
          votes: 0,
          created_at: new Date().toISOString()
        };

        const { error: insertError } = await supabase
          .from('players')
          .insert(newPlayerData);

        if (insertError) {
          console.error(`❌ Erreur lors de la création de ${playerData.name}:`, insertError);
          errorCount++;
        } else {
          console.log(`🆕 Créé: ${playerData.name}`);
          createdCount++;
        }
      }
    } catch (error) {
      console.error(`❌ Erreur inattendue pour ${playerData.name}:`, error);
      errorCount++;
    }
  }

  console.log('\n📊 Résumé de la mise à jour:');
  console.log(`✅ Joueurs mis à jour: ${updatedCount}`);
  console.log(`🆕 Nouveaux joueurs créés: ${createdCount}`);
  console.log(`❌ Erreurs: ${errorCount}`);
  console.log(`📈 Total traité: ${playersData.length}`);
}

updatePlayersData().catch(console.error); 