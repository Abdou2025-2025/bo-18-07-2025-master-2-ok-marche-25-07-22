// Script pour afficher les instructions de correction de la contrainte
import fs from 'fs';
import path from 'path';

async function showFixInstructions() {
  console.log('🔧 Correction de la contrainte de clé étrangère...');

  try {
    // Lire le fichier SQL
    const sqlPath = path.join(process.cwd(), 'scripts', 'fix-voting-constraint.sql');
    const sqlContent = fs.readFileSync(sqlPath, 'utf8');

    console.log('⚠️  Vous devez exécuter ce SQL dans votre éditeur Supabase :');
    console.log('\n' + sqlContent + '\n');
    console.log('📋 Instructions :');
    console.log('1. Allez dans votre dashboard Supabase');
    console.log('2. Cliquez sur "SQL Editor"');
    console.log('3. Collez le code SQL ci-dessus');
    console.log('4. Cliquez sur "Run"');
    console.log('5. Relancez le test de vote');
    console.log('\n💡 Cette modification permettra les votes anonymes');

  } catch (error) {
    console.error('❌ Erreur:', error);
  }
}

// Exécuter le script
showFixInstructions().catch(console.error); 