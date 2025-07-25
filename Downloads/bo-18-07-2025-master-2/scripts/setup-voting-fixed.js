// Script pour afficher le SQL corrigé
import fs from 'fs';
import path from 'path';

async function showFixedSQL() {
  console.log('🔧 Configuration du système de vote (version corrigée)...');

  try {
    // Lire le fichier SQL
    const sqlPath = path.join(process.cwd(), 'scripts', 'setup-voting-system-fixed.sql');
    const sqlContent = fs.readFileSync(sqlPath, 'utf8');

    console.log('⚠️  Exécutez ce SQL corrigé dans votre éditeur Supabase :');
    console.log('\n' + sqlContent + '\n');
    console.log('📋 Instructions :');
    console.log('1. Allez dans votre dashboard Supabase');
    console.log('2. Cliquez sur "SQL Editor"');
    console.log('3. Collez le code SQL ci-dessus');
    console.log('4. Cliquez sur "Run"');
    console.log('5. Testez la fonctionnalité de vote');
    console.log('\n💡 Cette version gère les politiques existantes');

  } catch (error) {
    console.error('❌ Erreur:', error);
  }
}

// Exécuter le script
showFixedSQL().catch(console.error); 