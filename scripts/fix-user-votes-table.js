// Script pour corriger la table user_votes
import fs from 'fs';
import path from 'path';

async function fixUserVotesTable() {
  console.log('🔧 Correction de la table user_votes...\n');

  try {
    // Lire le fichier SQL
    const sqlPath = path.join(process.cwd(), 'scripts', 'fix-user-votes-table.sql');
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
    console.log('5. Vérifiez que la colonne session_id est ajoutée');

    console.log('\n✅ Corrections qui seront appliquées :');
    console.log('- Ajout de la colonne session_id pour les votes anonymes');
    console.log('- Création d\'index pour les performances');
    console.log('- Contraintes d\'unicité pour éviter les votes multiples');
    console.log('- Vérification de la structure de la table');

    console.log('\n🎯 Problème résolu :');
    console.log('- Erreur "Could not find the \'session_id\' column"');
    console.log('- Support des votes anonymes avec session_id');
    console.log('- Performance optimisée avec les index');

  } catch (error) {
    console.error('❌ Erreur lors de la lecture du fichier SQL:', error);
  }
}

// Exécuter le script
fixUserVotesTable().catch(console.error); 