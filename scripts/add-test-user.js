// Script pour ajouter un utilisateur de test dans la table users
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

async function addTestUser() {
  console.log('👤 Ajout d\'un utilisateur de test...');

  try {
    // Vérifier si l'utilisateur de test existe déjà
    const { data: existingUser, error: checkError } = await supabase
      .from('users')
      .select('id, email')
      .eq('id', '11111111-1111-1111-1111-111111111111')
      .single();

    if (checkError && checkError.code !== 'PGRST116') {
      console.error('❌ Erreur lors de la vérification:', checkError);
      return;
    }

    if (existingUser) {
      console.log('✅ Utilisateur de test existe déjà:', existingUser.email);
      return;
    }

    // Ajouter l'utilisateur de test
    const { error: insertError } = await supabase
      .from('users')
      .insert({
        id: '11111111-1111-1111-1111-111111111111',
        email: 'test@example.com',
        name: 'Utilisateur Test',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });

    if (insertError) {
      console.error('❌ Erreur lors de l\'ajout de l\'utilisateur:', insertError);
      return;
    }

    console.log('✅ Utilisateur de test ajouté avec succès');
    console.log('📧 Email: test@example.com');
    console.log('🆔 ID: 11111111-1111-1111-1111-111111111111');

  } catch (error) {
    console.error('❌ Erreur générale:', error);
  }
}

// Exécuter le script
addTestUser().catch(console.error); 