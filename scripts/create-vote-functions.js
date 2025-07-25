// Script pour créer les fonctions de vote dans Supabase
import fs from 'fs';
import path from 'path';

async function createVoteFunctions() {
  console.log('🔧 Création des fonctions de vote pour Supabase...\n');

  try {
    // Lire le fichier SQL
    const sqlPath = path.join(process.cwd(), 'scripts', 'create-vote-functions.sql');
    const sqlContent = fs.readFileSync(sqlPath, 'utf8');

    console.log('📋 SQL à exécuter dans Supabase :\n');
    console.log('='.repeat(80));
    console.log(sqlContent);
    console.log('='.repeat(80));

    console.log('\n📝 Instructions :');
    console.log('1. Ouvrez votre dashboard Supabase');
    console.log('2. Allez dans "SQL Editor"');
    console.log('3. Copiez-collez le SQL ci-dessus');
    console.log('4. Cliquez sur "Run"');
    console.log('5. Vérifiez que toutes les fonctions sont créées');

    console.log('\n✅ Fonctions qui seront créées :');
    console.log('- increment_votes(player_id) : Incrémente les votes d\'un joueur');
    console.log('- get_player_votes(player_id) : Obtient le nombre de votes d\'un joueur');
    console.log('- sync_player_votes() : Synchronise tous les votes des joueurs');
    console.log('- update_player_votes_trigger() : Trigger pour maintenir la cohérence');
    console.log('- cleanup_old_anonymous_votes(days) : Nettoie les votes anonymes anciens');

    console.log('\n🎯 Avantages :');
    console.log('- Votes stockés uniquement dans Supabase');
    console.log('- Synchronisation automatique des compteurs');
    console.log('- Support des votes anonymes et connectés');
    console.log('- Cohérence garantie avec les triggers');
    console.log('- Nettoyage automatique des votes anciens');

  } catch (error) {
    console.error('❌ Erreur lors de la lecture du fichier SQL:', error);
  }
}

// Exécuter le script
createVoteFunctions().catch(console.error); 