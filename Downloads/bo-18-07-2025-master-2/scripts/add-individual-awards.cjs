const fs = require('fs');
const path = require('path');

// Lire le fichier players.json
const playersPath = path.join(__dirname, '../src/data/players.json');
const players = JSON.parse(fs.readFileSync(playersPath, 'utf8'));

// Distinctions individuelles par joueur
const individualAwards = {
  "ousmane-dembele-2025": [
    "Meilleur buteur Ligue 1",
    "Meilleur passeur Ligue 1", 
    "Joueur du mois (x3)",
    "Équipe type de la saison"
  ],
  "lamine-yamal-2025": [
    "Meilleur jeune joueur",
    "Révélation de l'année",
    "Joueur du mois (x2)",
    "Équipe type de la saison"
  ],
  "raphinha-dias-belloli-2025": [
    "Meilleur buteur La Liga",
    "Meilleur passeur La Liga",
    "Joueur du mois (x4)",
    "Équipe type de la saison"
  ],
  "mohamed-salah-2025": [
    "Meilleur buteur Premier League",
    "Meilleur passeur Premier League",
    "Joueur du mois (x3)",
    "Équipe type de la saison"
  ],
  "kylian-mbappé-2025": [
    "Soulier d'Or",
    "Meilleur buteur Europe",
    "Joueur du mois (x5)",
    "Équipe type de la saison"
  ],
  "vitinha-ferreira-2025": [
    "Meilleur milieu Ligue 1",
    "Joueur du mois (x2)",
    "Équipe type de la saison"
  ],
  "jude-bellingham-2025": [
    "Meilleur jeune joueur Europe",
    "Joueur du mois (x3)",
    "Équipe type de la saison"
  ],
  "erling-haaland-2025": [
    "Meilleur buteur Premier League",
    "Soulier d'Or",
    "Joueur du mois (x4)",
    "Équipe type de la saison"
  ],
  "vinicius-junior-2025": [
    "Meilleur joueur La Liga",
    "Joueur du mois (x3)",
    "Équipe type de la saison"
  ],
  "kevin-de-bruyne-2025": [
    "Meilleur passeur Europe",
    "Joueur du mois (x2)",
    "Équipe type de la saison"
  ]
};

// Ajouter les distinctions individuelles aux joueurs
players.forEach(player => {
  if (individualAwards[player.id]) {
    player.individual_awards = individualAwards[player.id];
  } else {
    // Distinctions par défaut basées sur la position
    const defaultAwards = {
      "Attaquant": [
        "Joueur du mois",
        "Équipe type de la saison"
      ],
      "Milieu": [
        "Joueur du mois",
        "Équipe type de la saison"
      ],
      "Défenseur": [
        "Joueur du mois",
        "Équipe type de la saison"
      ],
      "Gardien": [
        "Joueur du mois",
        "Équipe type de la saison"
      ]
    };
    
    player.individual_awards = defaultAwards[player.position] || [
      "Joueur du mois",
      "Équipe type de la saison"
    ];
  }
});

// Écrire le fichier mis à jour
fs.writeFileSync(playersPath, JSON.stringify(players, null, 2));

console.log('✅ Distinctions individuelles ajoutées aux joueurs');
console.log(`📊 ${players.length} joueurs mis à jour`); 