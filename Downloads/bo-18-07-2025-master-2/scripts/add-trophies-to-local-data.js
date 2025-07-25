import fs from 'fs';
import path from 'path';

// Données des trophées par joueur (2024-25)
const playerTrophies = {
  // PSG - Quadruplé historique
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
  'desire-doue-2025': {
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

  // Chelsea
  'cole-palmer-2025': {
    club: ['UEFA Conference League', 'FIFA Club World Cup 2025'],
    national: [],
    total: 2
  },
  'joao-pedro-2025': {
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
  'jamal-musiala-2025': {
    club: ['Bundesliga 2024-25'],
    national: [],
    total: 1
  },
  'kim-min-jae-2025': {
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

  // Autres joueurs (aucun trophée majeur en 2024-25)
  'raphinha-dias-belloli-2025': { club: [], national: [], total: 0 },
  'vinicius-junior-2025': { club: [], national: [], total: 0 },
  'bruno-fernandes-2025': { club: [], national: [], total: 0 },
  'florian-wirtz-2025': { club: [], national: [], total: 0 },
  'michael-olise-2025': { club: [], national: [], total: 0 },
  'serhou-guirassy-2025': { club: [], national: [], total: 0 },
  'alexander-isak-2025': { club: [], national: [], total: 0 },
  'julian-alvarez-2025': { club: [], national: [], total: 0 },
  'xavi-simons-2025': { club: [], national: [], total: 0 },
  'luka-modric-2025': { club: [], national: [], total: 0 },
  'maximilian-mittelstadt-2025': { club: [], national: [], total: 0 },
  'daniel-vivian-2025': { club: [], national: [], total: 0 },
  'amir-rrahmani-2025': { club: [], national: [], total: 0 },
  'stefan-de-vrij-2025': { club: [], national: [], total: 0 },
  'federico-valverde-2025': { club: [], national: [], total: 0 },
  'rayan-cherki-2025': { club: [], national: [], total: 0 },
  'bryan-mbeumo-2025': { club: [], national: [], total: 0 },
  'nahuel-tenaglia-2025': { club: [], national: [], total: 0 },
  'nico-schlotterbeck-2025': { club: [], national: [], total: 0 },
  'marco-carnesecchi-2025': { club: [], national: [], total: 0 },
  'waldemar-anton-2025': { club: [], national: [], total: 0 },
  'omar-marmoush-2025': { club: [], national: [], total: 0 },
  'mateo-retequi-2025': { club: [], national: [], total: 0 }
};

async function addTrophiesToLocalData() {
  console.log('🚀 Début de l\'ajout des trophées aux données locales...');

  try {
    // Lire le fichier players.json
    const playersPath = path.join(process.cwd(), 'src', 'data', 'players.json');
    const playersData = JSON.parse(fs.readFileSync(playersPath, 'utf8'));

    console.log(`📊 ${playersData.length} joueurs trouvés`);

    // Ajouter les trophées à chaque joueur
    let updatedCount = 0;
    for (const player of playersData) {
      const trophies = playerTrophies[player.id];
      
      if (trophies) {
        player.trophies = trophies;
        updatedCount++;
        console.log(`✅ ${player.name}: ${trophies.total} trophées ajoutés`);
      } else {
        // Ajouter un objet trophées vide pour les joueurs sans trophées
        player.trophies = { club: [], national: [], total: 0 };
        console.log(`⚠️  Pas de données de trophées pour ${player.name} (${player.id})`);
      }
    }

    // Sauvegarder le fichier mis à jour
    fs.writeFileSync(playersPath, JSON.stringify(playersData, null, 2));
    
    console.log(`🎉 Mise à jour terminée ! ${updatedCount} joueurs mis à jour avec des trophées.`);

  } catch (error) {
    console.error('❌ Erreur:', error);
  }
}

// Exécuter le script
addTrophiesToLocalData(); 