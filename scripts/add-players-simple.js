// Script simple pour ajouter les joueurs avec des valeurs de trend valides
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Charger les variables d'environnement
dotenv.config({ path: '.env.local' });

// Configuration Supabase avec clé anon
const supabaseUrl = process.env.VITE_SUPABASE_URL || 'your-supabase-url';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

// Vérifier la configuration
if (supabaseUrl === 'your-supabase-url' || supabaseAnonKey === 'your-anon-key') {
  console.log('❌ Configuration Supabase manquante !');
  console.log('📝 Ajoutez dans .env.local :');
  console.log('VITE_SUPABASE_URL=https://your-project.supabase.co');
  console.log('VITE_SUPABASE_ANON_KEY=your-anon-key-here');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Données des joueurs (version simplifiée avec 10 joueurs principaux)
const playersData = [
  {
    first_name: 'Ousmane',
    last_name: 'Dembele',
    name: 'Ousmane Dembele',
    position: 'Attaquant',
    club: 'PSG',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/288230-1684148641.jpg?lm=1',
    stats: { goals: 35, assists: 16, matches: 45, rating: 8.2 },
    reason: 'Top Mercato highlighted that Dembele scored 35 goals and 16 assists across competitions, making him standout for PSG and Club World Cup, topping rankings with 155 points.'
  },
  {
    first_name: 'Lamine',
    last_name: 'Yamal',
    name: 'Lamine Yamal',
    position: 'Attaquant',
    club: 'Barcelona',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/937958-1746563945.jpg?lm=1',
    stats: { goals: 18, assists: 25, matches: 42, rating: 8.5 },
    reason: 'Top Mercato reported the 17‑year‑old recorded 18 goals and 25 assists; Real France ranked him second with 127 points, dazzled with technical skill and comparisons to legends.'
  },
  {
    first_name: 'Kylian',
    last_name: 'Mbappé',
    name: 'Kylian Mbappé',
    position: 'Attaquant',
    club: 'Real Madrid',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/342229-1682683695.jpg?lm=1',
    stats: { goals: 43, assists: 12, matches: 44, rating: 8.8 },
    reason: 'Top Mercato wrote Mbappé scored 43 goals and earned the Golden Shoe but Real Madrid\'s trophyless season lowered his Ballon d\'Or prospects.'
  },
  {
    first_name: 'Harry',
    last_name: 'Kane',
    name: 'Harry Kane',
    position: 'Attaquant',
    club: 'Bayern Munich',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/132098-1700211169.jpg?lm=1',
    stats: { goals: 41, assists: 14, matches: 45, rating: 8.4 },
    reason: 'Sports Illustrated noted Kane\'s 41 goals and 14 assists, continuing prolific scoring ensuring Ballon d\'Or conversation.'
  },
  {
    first_name: 'Mohamed',
    last_name: 'Salah',
    name: 'Mohamed Salah',
    position: 'Attaquant',
    club: 'Liverpool',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/148455-1727337594.jpg?lm=1',
    stats: { goals: 34, assists: 23, matches: 46, rating: 8.1 },
    reason: 'Top Mercato reported Salah had 34 goals and 23 assists for Liverpool but Champions League exit hindered chances; PlanetFootball noted he led Europe in combined goals + assists before late‑season slowdown.'
  },
  {
    first_name: 'Phil',
    last_name: 'Foden',
    name: 'Phil Foden',
    position: 'Milieu',
    club: 'Manchester City',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/406635-1668524492.jpg?lm=1',
    stats: { goals: 19, assists: 15, matches: 42, rating: 8.2 },
    reason: 'Real France placed Foden in top six (53 points) and praised him as influential playmaker for Manchester City.'
  },
  {
    first_name: 'Vitinha',
    last_name: 'Ferreira',
    name: 'Vitinha',
    position: 'Milieu',
    club: 'PSG',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/487469-1749415169.jpg?lm=1',
    stats: { goals: 8, assists: 5, matches: 38, rating: 7.8 },
    reason: 'Top Mercato described Vitinha\'s 8 goals, 5 assists and numerous key passes; Real France ranked him third with 100 points, PlanetFootball praised his consistent excellence.'
  },
  {
    first_name: 'Achraf',
    last_name: 'Hakimi',
    name: 'Achraf Hakimi',
    position: 'Défenseur',
    club: 'PSG',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/398073-1672304327.jpg?lm=1',
    stats: { goals: 11, assists: 16, matches: 41, rating: 7.9 },
    reason: 'Top Mercato explained Hakimi scored 11 goals and 16 assists, delivered decisive performances; Real France ranked him fourth with 62 points.'
  },
  {
    first_name: 'Gianluigi',
    last_name: 'Donnarumma',
    name: 'Gianluigi Donnarumma',
    position: 'Gardien',
    club: 'PSG',
    image_url: 'https://img.a.transfermarkt.technology/portrait/big/315858-1672304477.jpg?lm=1',
    stats: { goals: 0, assists: 0, matches: 28, rating: 7.8 },
    reason: 'Top Mercato highlighted his decisive saves and only one goal conceded in six matches for PSG.'
  },
  {
    first_name: 'Rodri',
    last_name: 'Hernández',
    name: 'Rodri Hernández',
    position: 'Milieu',
    club: 'Manchester City',
    image_url: 'https://www.sportsbase.io/images/people/398073.png',
    stats: { goals: 8, assists: 12, matches: 48, rating: 8.1 },
    reason: 'Real France credited Rodri with 37 points, acknowledging his midfield dominance and key contributions to Man City\'s success.'
  }
];

async function addPlayersSimple() {
  console.log('🎯 Début de l\'ajout des joueurs (version simple)...');
  
  try {
    let createdCount = 0;
    let errorCount = 0;
    
    for (const playerData of playersData) {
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
    console.log(`📈 Total traité: ${playersData.length}`);
    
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
addPlayersSimple().catch(console.error); 