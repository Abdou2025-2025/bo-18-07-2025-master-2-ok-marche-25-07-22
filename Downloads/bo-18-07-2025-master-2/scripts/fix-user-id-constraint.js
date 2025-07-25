// Script pour afficher la correction de la contrainte user_id
import fs from 'fs';
import path from 'path';

async function showUserIDFix() {
  console.log('🔧 Correction de la contrainte user_id...');

  try {
    // Lire le fichier SQL
    const sqlPath = path.join(process.cwd(), 'scripts', 'fix-user-id-constraint.sql');
    const sqlContent = fs.readFileSync(sqlPath, 'utf8');

    console.log('⚠️  Exécutez ce SQL dans votre éditeur Supabase :');
    console.log('\n' + sqlContent + '\n');
    console.log('📋 Instructions :');
    console.log('1. Allez dans votre dashboard Supabase');
    console.log('2. Cliquez sur "SQL Editor"');
    console.log('3. Collez le code SQL ci-dessus');
    console.log('4. Cliquez sur "Run"');
    console.log('5. Relancez le test de vote');
    console.log('\n💡 Cette modification permettra les votes anonymes (user_id = NULL)');

  } catch (error) {
    console.error('❌ Erreur:', error);
  }
}

// Exécuter le script
showUserIDFix().catch(console.error); 