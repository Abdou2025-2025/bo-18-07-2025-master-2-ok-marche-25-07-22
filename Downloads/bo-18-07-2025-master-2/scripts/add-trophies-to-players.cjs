const { createClient } = require('@supabase/supabase-js');

// Configuration Supabase
const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

const supabase = createClient(supabaseUrl, supabaseKey);

// Données des trophées par joueur (2024-25)
const playerTrophies = {
  // PSG - Quadruplé historique
  'ousmane-dembele': {
    club: ['Ligue 1', 'Coupe de France', 'Trophée des Champions', 'Ligue des Champions'],
    national: [],
    total: 4
  },
  'khvicha-kvaratskhelia': {
    club: ['Ligue 1', 'Coupe de France', 'Trophée des Champions', 'Ligue des Champions'],
    national: [],
    total: 4
  },
  'desire-doue': {
    club: ['Ligue 1', 'Coupe de France', 'Trophée des Champions', 'Ligue des Champions'],
    national: [],
    total: 4
  },
  'vitinha-ferreira': {
    club: ['Ligue 1', 'Coupe de France', 'Trophée des Champions', 'Ligue des Champions'],
    national: [],
    total: 4
  },
  'nuno-mendes': {
    club: ['Ligue 1', 'Coupe de France', 'Trophée des Champions', 'Ligue des Champions'],
    national: ['UEFA Nations League 2025'],
    total: 5
  },
  'achraf-hakimi': {
    club: ['Ligue 1', 'Coupe de France', 'Trophée des Champions', 'Ligue des Champions'],
    national: [],
    total: 4
  },
  'gianluigi-donnarumma': {
    club: ['Ligue 1', 'Coupe de France', 'Trophée des Champions', 'Ligue des Champions'],
    national: [],
    total: 4
  },

  // Chelsea
  'cole-palmer': {
    club: ['UEFA Conference League', 'FIFA Club World Cup 2025'],
    national: [],
    total: 2
  },
  'joao-pedro': {
    club: ['UEFA Conference League', 'FIFA Club World Cup 2025'],
    national: [],
    total: 2
  },

  // Bayern Munich
  'harry-kane': {
    club: ['Bundesliga 2024-25'],
    national: [],
    total: 1
  },
  'eric-dier': {
    club: ['Bundesliga 2024-25'],
    national: [],
    total: 1
  },
  'joshua-kimmich': {
    club: ['Bundesliga 2024-25'],
    national: [],
    total: 1
  },
  'jamal-musiala': {
    club: ['Bundesliga 2024-25'],
    national: [],
    total: 1
  },
  'kim-min-jae': {
    club: ['Bundesliga 2024-25'],
    national: [],
    total: 1
  },

  // Liverpool
  'mohamed-salah': {
    club: ['Premier League 2024-25'],
    national: [],
    total: 1
  },
  'virgil-van-dijk': {
    club: ['Premier League 2024-25'],
    national: [],
    total: 1
  },
  'alisson-becker': {
    club: ['Premier League 2024-25'],
    national: [],
    total: 1
  },

  // Autres joueurs (aucun trophée majeur en 2024-25)
  'pedri-gonzalez': { club: [], national: [], total: 0 },
  'raphinha': { club: [], national: [], total: 0 },
  'vinicius-junior': { club: [], national: [], total: 0 },
  'bruno-fernandes': { club: [], national: [], total: 0 },
  'florian-wirtz': { club: [], national: [], total: 0 },
  'michael-olise': { club: [], national: [], total: 0 },
  'serhou-guirassy': { club: [], national: [], total: 0 },
  'alexander-isak': { club: [], national: [], total: 0 },
  'julian-alvarez': { club: [], national: [], total: 0 },
  'xavi-simons': { club: [], national: [], total: 0 },
  'luka-modric': { club: [], national: [], total: 0 },
  'maximilian-mittelstadt': { club: [], national: [], total: 0 },
  'daniel-vivian': { club: [], national: [], total: 0 },
  'amir-rrahmani': { club: [], national: [], total: 0 },
  'stefan-de-vrij': { club: [], national: [], total: 0 },
  'federico-valverde': { club: [], national: [], total: 0 },
  'rayan-cherki': { club: [], national: [], total: 0 },
  'bryan-mbeumo': { club: [], national: [], total: 0 },
  'nahuel-tenaglia': { club: [], national: [], total: 0 },
  'nico-schlotterbeck': { club: [], national: [], total: 0 },
  'marco-carnesecchi': { club: [], national: [], total: 0 },
  'waldemar-anton': { club: [], national: [], total: 0 },
  'omar-marmoush': { club: [], national: [], total: 0 },
  'mateo-retequi': { club: [], national: [], total: 0 }
};

async function addTrophiesToPlayers() {
  console.log('🚀 Début de l\'ajout des trophées aux joueurs...');

  try {
    // Récupérer tous les joueurs
    const { data: players, error: fetchError } = await supabase
      .from('players')
      .select('id, slug, name');

    if (fetchError) {
      console.error('❌ Erreur lors de la récupération des joueurs:', fetchError);
      return;
    }

    console.log(`📊 ${players.length} joueurs trouvés`);

    // Mettre à jour chaque joueur avec ses trophées
    for (const player of players) {
      const trophies = playerTrophies[player.slug];
      
      if (trophies) {
        const { error: updateError } = await supabase
          .from('players')
          .update({ 
            trophies: trophies,
            updated_at: new Date().toISOString()
          })
          .eq('id', player.id);

        if (updateError) {
          console.error(`❌ Erreur pour ${player.name}:`, updateError);
        } else {
          console.log(`✅ ${player.name}: ${trophies.total} trophées ajoutés`);
        }
      } else {
        console.log(`⚠️  Pas de données de trophées pour ${player.name} (${player.slug})`);
      }
    }

    console.log('🎉 Mise à jour des trophées terminée !');

  } catch (error) {
    console.error('❌ Erreur générale:', error);
  }
}

// Exécuter le script
addTrophiesToPlayers(); 