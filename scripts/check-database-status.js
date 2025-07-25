// Script pour vérifier l'état de la base de données Supabase
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Charger les variables d'environnement
dotenv.config({ path: '.env.local' });

// Configuration Supabase
const supabaseUrl = process.env.VITE_SUPABASE_URL || 'your-supabase-url';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || 'your-supabase-anon-key';

// Vérifier la configuration
if (supabaseUrl === 'your-supabase-url' || supabaseKey === 'your-supabase-anon-key') {
  console.log('❌ Configuration Supabase manquante !');
  console.log('📝 Créez un fichier .env.local avec :');
  console.log('VITE_SUPABASE_URL=https://your-project.supabase.co');
  console.log('VITE_SUPABASE_ANON_KEY=your-anon-key-here');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkDatabaseStatus() {
  console.log('🔍 Vérification de l\'état de la base de données...\n');
  
  try {
    // 1. Vérifier la connexion
    console.log('1️⃣ Test de connexion...');
    const { data: testData, error: testError } = await supabase
      .from('players')
      .select('count')
      .limit(1);
    
    if (testError) {
      console.log('❌ Erreur de connexion:', testError.message);
      return;
    }
    console.log('✅ Connexion réussie\n');

    // 2. Compter les joueurs
    console.log('2️⃣ Nombre de joueurs dans la table...');
    const { count, error: countError } = await supabase
      .from('players')
      .select('*', { count: 'exact', head: true });
    
    if (countError) {
      console.log('❌ Erreur lors du comptage:', countError.message);
    } else {
      console.log(`📊 Nombre de joueurs: ${count}\n`);
    }

    // 3. Lister les joueurs existants
    console.log('3️⃣ Liste des joueurs existants...');
    const { data: players, error: playersError } = await supabase
      .from('players')
      .select('id, name, club, created_at')
      .order('created_at', { ascending: false })
      .limit(10);
    
    if (playersError) {
      console.log('❌ Erreur lors de la récupération:', playersError.message);
    } else if (players && players.length > 0) {
      console.log('📋 Joueurs récents:');
      players.forEach((player, index) => {
        console.log(`   ${index + 1}. ${player.name} (${player.club}) - ${player.id}`);
      });
    } else {
      console.log('📭 Aucun joueur trouvé');
    }
    console.log('');

    // 4. Vérifier la structure de la table
    console.log('4️⃣ Vérification de la structure...');
    const { data: samplePlayer, error: sampleError } = await supabase
      .from('players')
      .select('*')
      .limit(1)
      .single();
    
    if (sampleError && sampleError.code !== 'PGRST116') {
      console.log('❌ Erreur lors de la vérification de structure:', sampleError.message);
    } else if (samplePlayer) {
      console.log('✅ Structure de la table OK');
      console.log('📋 Colonnes disponibles:', Object.keys(samplePlayer).join(', '));
    } else {
      console.log('ℹ️ Table vide - structure non vérifiable');
    }
    console.log('');

    // 5. Recommandations
    console.log('5️⃣ Recommandations:');
    if (count > 0) {
      console.log('⚠️ La table contient des données existantes');
      console.log('💡 Utilisez: npm run clean-and-update');
    } else {
      console.log('✅ Table vide - prête pour les nouveaux joueurs');
      console.log('💡 Utilisez: npm run update-players');
    }

  } catch (error) {
    console.error('❌ Erreur générale:', error);
  }
}

// Exécuter la vérification
checkDatabaseStatus().catch(console.error); 