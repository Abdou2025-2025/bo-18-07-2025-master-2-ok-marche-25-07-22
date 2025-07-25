// Script pour vérifier et créer la table user_votes
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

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

async function checkAndCreateUserVotesTable() {
  console.log('🔍 Vérification de la table user_votes...');

  try {
    // Tester si la table existe en essayant de la requêter
    const { data, error } = await supabase
      .from('user_votes')
      .select('count')
      .limit(1);

    if (error) {
      if (error.code === '42P01') {
        console.log('❌ Table user_votes n\'existe pas');
        console.log('📝 Création de la table user_votes...');
        
        // Créer la table user_votes
        const createTableSQL = `
          CREATE TABLE IF NOT EXISTS user_votes (
            id SERIAL PRIMARY KEY,
            user_id TEXT NOT NULL,
            player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
            player_name TEXT NOT NULL,
            created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
            updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
          );
          
          -- Index pour améliorer les performances
          CREATE INDEX IF NOT EXISTS idx_user_votes_user_id ON user_votes(user_id);
          CREATE INDEX IF NOT EXISTS idx_user_votes_player_id ON user_votes(player_id);
          CREATE INDEX IF NOT EXISTS idx_user_votes_created_at ON user_votes(created_at);
          
          -- RLS (Row Level Security)
          ALTER TABLE user_votes ENABLE ROW LEVEL SECURITY;
          
          -- Politique pour permettre la lecture
          CREATE POLICY "Allow read access to user_votes" ON user_votes
            FOR SELECT USING (true);
          
          -- Politique pour permettre l'insertion
          CREATE POLICY "Allow insert access to user_votes" ON user_votes
            FOR INSERT WITH CHECK (true);
          
          -- Politique pour permettre la mise à jour
          CREATE POLICY "Allow update access to user_votes" ON user_votes
            FOR UPDATE USING (true);
          
          -- Politique pour permettre la suppression
          CREATE POLICY "Allow delete access to user_votes" ON user_votes
            FOR DELETE USING (true);
        `;
        
        console.log('⚠️  Vous devez exécuter ce SQL dans votre éditeur Supabase :');
        console.log('\n' + createTableSQL + '\n');
        console.log('📋 Instructions :');
        console.log('1. Allez dans votre dashboard Supabase');
        console.log('2. Cliquez sur "SQL Editor"');
        console.log('3. Collez le code SQL ci-dessus');
        console.log('4. Cliquez sur "Run"');
        console.log('5. Relancez ce script pour vérifier');
        
      } else {
        console.error('❌ Erreur lors de la vérification:', error);
      }
    } else {
      console.log('✅ Table user_votes existe déjà');
      
      // Compter les votes existants
      const { count, error: countError } = await supabase
        .from('user_votes')
        .select('*', { count: 'exact', head: true });
      
      if (countError) {
        console.error('❌ Erreur lors du comptage:', countError);
      } else {
        console.log(`📊 Nombre de votes existants: ${count}`);
      }
    }

  } catch (error) {
    console.error('❌ Erreur générale:', error);
  }
}

// Exécuter le script
checkAndCreateUserVotesTable().catch(console.error); 