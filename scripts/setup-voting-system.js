// Script pour configurer le système de vote complet
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

// Charger les variables d'environnement
dotenv.config({ path: '.env.local' });

// Configuration Supabase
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

async function setupVotingSystem() {
  console.log('🔧 Configuration du système de vote...');

  try {
    // Lire le fichier SQL
    const sqlPath = path.join(process.cwd(), 'scripts', 'setup-voting-system.sql');
    const sqlContent = fs.readFileSync(sqlPath, 'utf8');

    console.log('📋 Exécution du script SQL...');
    console.log('⚠️  Vous devez exécuter ce SQL dans votre éditeur Supabase :');
    console.log('\n' + sqlContent + '\n');
    console.log('📋 Instructions :');
    console.log('1. Allez dans votre dashboard Supabase');
    console.log('2. Cliquez sur "SQL Editor"');
    console.log('3. Collez le code SQL ci-dessus');
    console.log('4. Cliquez sur "Run"');
    console.log('5. Relancez ce script pour vérifier');

    // Vérifier si les tables existent après exécution
    console.log('\n🔍 Vérification de la configuration...');
    
    // Vérifier la table users
    const { data: users, error: usersError } = await supabase
      .from('users')
      .select('count')
      .limit(1);

    if (usersError) {
      console.log('❌ Table users non configurée:', usersError.message);
    } else {
      console.log('✅ Table users configurée');
    }

    // Vérifier la table user_votes
    const { data: votes, error: votesError } = await supabase
      .from('user_votes')
      .select('count')
      .limit(1);

    if (votesError) {
      console.log('❌ Table user_votes non configurée:', votesError.message);
    } else {
      console.log('✅ Table user_votes configurée');
    }

    console.log('\n🎉 Configuration terminée !');
    console.log('💡 Vous pouvez maintenant tester la fonctionnalité de vote');

  } catch (error) {
    console.error('❌ Erreur générale:', error);
  }
}

// Exécuter le script
setupVotingSystem().catch(console.error); 