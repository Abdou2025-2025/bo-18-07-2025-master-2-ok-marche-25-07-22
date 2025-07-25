const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

// Configuration Supabase
const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Variables d\'environnement Supabase manquantes');
  console.log('Assurez-vous que VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY sont définies dans .env');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Données des trophées pour tous les joueurs
const playerTrophies = {
  // PSG - Quadruplé 2024-25
  'ousmane-dembele-2025': {
    club: ['Ligue 1', 'Coupe de France', 'Trophée des Champions', 'Ligue des Champions'],
    national: [],
    total: 4
  },
  'khvicha-kvaratskhelia-2025': {
    club: ['Ligue 1', 'Coupe de France', 'Trophée des Champions', 'Ligue des Champions'],
    national: [],
    total: 4
  },
  'désiré-doué-2025': {
    club: ['Ligue 1', 'Coupe de France', 'Trophée des Champions', 'Ligue des Champions'],
    national: [],
    total: 4
  },
  'vitinha-ferreira-2025': {
    club: ['Ligue 1', 'Coupe de France', 'Trophée des Champions', 'Ligue des Champions'],
    national: [],
    total: 4
  },
  'nuno-mendes-2025': {
    club: ['Ligue 1', 'Coupe de France', 'Trophée des Champions', 'Ligue des Champions'],
    national: ['UEFA Nations League 2025'],
    total: 5
  },
  'achraf-hakimi-2025': {
    club: ['Ligue 1', 'Coupe de France', 'Trophée des Champions', 'Ligue des Champions'],
    national: [],
    total: 4
  },
  'gianluigi-donnarumma-2025': {
    club: ['Ligue 1', 'Coupe de France', 'Trophée des Champions', 'Ligue des Champions'],
    national: [],
    total: 4
  },
  'fabián-ruiz-2025': {
    club: ['Ligue 1', 'Coupe de France', 'Trophée des Champions', 'Ligue des Champions'],
    national: [],
    total: 4
  },

  // Chelsea
  'cole-palmer-2025': {
    club: ['UEFA Conference League', 'FIFA Club World Cup 2025'],
    national: [],
    total: 2
  },
  'joão-pedro-2025': {
    club: ['UEFA Conference League', 'FIFA Club World Cup 2025'],
    national: [],
    total: 2
  },

  // Bayern Munich
  'harry-kane-2025': {
    club: ['Bundesliga 2024-25'],
    national: [],
    total: 1
  },
  'eric-dier-2025': {
    club: ['Bundesliga 2024-25'],
    national: [],
    total: 1
  },
  'joshua-kimmich-2025': {
    club: ['Bundesliga 2024-25'],
    national: [],
    total: 1
  },
  'kim-min-jae-2025': {
    club: ['Bundesliga 2024-25'],
    national: [],
    total: 1
  },
  'jamal-musiala-2025': {
    club: ['Bundesliga 2024-25'],
    national: [],
    total: 1
  },

  // Liverpool
  'mohamed-salah-2025': {
    club: ['Premier League 2024-25'],
    national: [],
    total: 1
  },
  'virgil-van-dijk-2025': {
    club: ['Premier League 2024-25'],
    national: [],
    total: 1
  },
  'alisson-becker-2025': {
    club: ['Premier League 2024-25'],
    national: [],
    total: 1
  },

  // Autres joueurs avec trophées
  'serhou-guirassy-2025': {
    club: ['Bundesliga 2024-25'],
    national: [],
    total: 1
  },
  'maximilian-mittelstädt-2025': {
    club: ['Bundesliga 2024-25'],
    national: [],
    total: 1
  },
  'waldemar-anton-2025': {
    club: ['Bundesliga 2024-25'],
    national: [],
    total: 1
  },
  'omar-marmoush-2025': {
    club: ['Bundesliga 2024-25'],
    national: [],
    total: 1
  },
  'nico-schlotterbeck-2025': {
    club: ['Bundesliga 2024-25'],
    national: [],
    total: 1
  },

  // Joueurs sans trophées (saison 2024-25)
  'lamine-yamal-2025': { club: [], national: [], total: 0 },
  'raphinha-dias-belloli-2025': { club: [], national: [], total: 0 },
  'pedri-gonzález-2025': { club: [], national: [], total: 0 },
  'vinícius-júnior-2025': { club: [], national: [], total: 0 },
  'bruno-fernandes-2025': { club: [], national: [], total: 0 },
  'florian-wirtz-2025': { club: [], national: [], total: 0 },
  'michael-olise-2025': { club: [], national: [], total: 0 },
  'alexander-isak-2025': { club: [], national: [], total: 0 },
  'julian-álvarez-2025': { club: [], national: [], total: 0 },
  'xavi-simons-2025': { club: [], national: [], total: 0 },
  'luka-modrić-2025': { club: [], national: [], total: 0 },
  'daniel-vivian-2025': { club: [], national: [], total: 0 },
  'amir-rrahmani-2025': { club: [], national: [], total: 0 },
  'stefan-de-vrij-2025': { club: [], national: [], total: 0 },
  'federico-valverde-2025': { club: [], national: [], total: 0 },
  'rayan-cherki-2025': { club: [], national: [], total: 0 },
  'bryan-mbeumo-2025': { club: [], national: [], total: 0 },
  'nahuel-tenaglia-2025': { club: [], national: [], total: 0 },
  'marco-carnesecchi-2025': { club: [], national: [], total: 0 },
  'mateo-retequi-2025': { club: [], national: [], total: 0 },
  'kylian-mbappé-2025': { club: [], national: [], total: 0 }
};

async function updateAllTrophies() {
  console.log('🏆 Mise à jour des trophées pour tous les joueurs...\n');

  try {
    // Récupérer tous les joueurs
    const { data: players, error: fetchError } = await supabase
      .from('players')
      .select('id, name');

    if (fetchError) {
      console.error('❌ Erreur lors de la récupération des joueurs:', fetchError);
      return;
    }

    console.log(`📊 ${players.length} joueurs trouvés dans la base de données\n`);

    let updatedCount = 0;
    let errorCount = 0;

    // Mettre à jour chaque joueur
    for (const player of players) {
      const trophies = playerTrophies[player.id];
      
      if (trophies) {
        const { error: updateError } = await supabase
          .from('players')
          .update({ trophies })
          .eq('id', player.id);

        if (updateError) {
          console.error(`❌ Erreur pour ${player.name}:`, updateError);
          errorCount++;
        } else {
          console.log(`✅ ${player.name}: ${trophies.total} trophée(s)`);
          updatedCount++;
        }
      } else {
        // Joueur sans données de trophées spécifiques
        const { error: updateError } = await supabase
          .from('players')
          .update({ trophies: { club: [], national: [], total: 0 } })
          .eq('id', player.id);

        if (updateError) {
          console.error(`❌ Erreur pour ${player.name}:`, updateError);
          errorCount++;
        } else {
          console.log(`✅ ${player.name}: 0 trophée(s)`);
          updatedCount++;
        }
      }
    }

    console.log(`\n🎉 Mise à jour terminée !`);
    console.log(`✅ ${updatedCount} joueurs mis à jour`);
    if (errorCount > 0) {
      console.log(`❌ ${errorCount} erreurs`);
    }

    // Vérification finale
    console.log('\n📊 Vérification des données...');
    const { data: verification, error: verifyError } = await supabase
      .from('players')
      .select('name, trophies')
      .order('name');

    if (verifyError) {
      console.error('❌ Erreur lors de la vérification:', verifyError);
    } else {
      console.log('\n📋 Résumé des trophées:');
      verification.forEach(player => {
        const total = player.trophies?.total || 0;
        if (total > 0) {
          console.log(`🏆 ${player.name}: ${total} trophée(s)`);
        }
      });
    }

  } catch (error) {
    console.error('❌ Erreur générale:', error);
  }
}

// Exécuter le script
updateAllTrophies(); 