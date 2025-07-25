// Script pour nettoyer les votes existants et tester la correction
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

async function clearVotes() {
  console.log('🧹 Nettoyage des votes existants...');

  try {
    // 1. Supprimer tous les votes de la table user_votes
    const { error: deleteError } = await supabase
      .from('user_votes')
      .delete()
      .not('id', 'is', null); // Supprimer tous les enregistrements

    if (deleteError) {
      console.error('❌ Erreur lors de la suppression des votes:', deleteError);
      return;
    }

    console.log('✅ Tous les votes supprimés de la table user_votes');

    // 2. Remettre les votes des joueurs à 0
    const { error: updateError } = await supabase
      .from('players')
      .update({ 
        votes: 0,
        updated_at: new Date().toISOString()
      })
      .not('id', 'is', null); // Mettre à jour tous les joueurs

    if (updateError) {
      console.error('❌ Erreur lors de la remise à zéro des votes:', updateError);
      return;
    }

    console.log('✅ Votes des joueurs remis à 0');

    // 3. Vérifier le résultat
    const { data: players, error: checkError } = await supabase
      .from('players')
      .select('id, name, votes')
      .limit(5);

    if (checkError) {
      console.error('❌ Erreur lors de la vérification:', checkError);
      return;
    }

    console.log('\n📊 État après nettoyage :');
    players.forEach(player => {
      console.log(`- ${player.name}: ${player.votes} votes`);
    });

    // 4. Compter les votes dans user_votes
    const { count, error: countError } = await supabase
      .from('user_votes')
      .select('*', { count: 'exact', head: true });

    if (countError) {
      console.error('❌ Erreur lors du comptage:', countError);
    } else {
      console.log(`📊 Votes dans user_votes: ${count}`);
    }

    console.log('\n🎉 Nettoyage terminé !');
    console.log('💡 Vous pouvez maintenant tester le vote sans le bug "déjà voté"');

  } catch (error) {
    console.error('❌ Erreur générale:', error);
  }
}

// Exécuter le script
clearVotes().catch(console.error); 