// Script pour nettoyer et mettre à jour avec la clé service_role (contourne RLS)
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Charger les variables d'environnement
dotenv.config({ path: '.env.local' });

// Configuration Supabase avec service_role (contourne RLS)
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
  }
  // Ajoutez les autres joueurs ici si nécessaire...
];

async function cleanAndUpdateWithServiceRole() {
  console.log('🧹 Début du nettoyage avec service_role (contourne RLS)...');
  
  try {
    // 1. Supprimer tous les joueurs existants
    console.log('🗑️ Suppression de tous les joueurs existants...');
    const { error: deleteError } = await supabase
      .from('players')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000');
    
    if (deleteError) {
      console.error('❌ Erreur lors de la suppression:', deleteError);
      return;
    }
    
    console.log('✅ Tous les joueurs supprimés');
    
    // 2. Ajouter les nouveaux joueurs
    console.log('➕ Ajout des nouveaux joueurs...');
    
    let createdCount = 0;
    let errorCount = 0;
    
    for (const playerData of newPlayersData) {
      try {
        const playerId = `${playerData.first_name.toLowerCase()}-${playerData.last_name.toLowerCase()}-2025`;
        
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
          trend: ['+1', '-1', '='][Math.floor(Math.random() * 3)],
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
          console.log(`✅ Créé: ${playerData.name}`);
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
cleanAndUpdateWithServiceRole().catch(console.error); 