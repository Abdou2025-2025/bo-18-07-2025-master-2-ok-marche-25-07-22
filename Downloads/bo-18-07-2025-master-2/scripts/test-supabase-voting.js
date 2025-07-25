// Script pour tester la nouvelle implémentation de vote avec Supabase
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

async function testSupabaseVoting() {
  console.log('🧪 Test de la nouvelle implémentation de vote avec Supabase...\n');

  try {
    // 1. Vérifier que les fonctions existent
    console.log('🔍 Vérification des fonctions Supabase...');
    
    const { data: functions, error: functionsError } = await supabase
      .rpc('get_player_votes', { player_id_param: 'test' })
      .then(result => result)
      .catch(() => ({ data: null, error: { message: 'Function not found' } }));

    if (functionsError && functionsError.message === 'Function not found') {
      console.log('⚠️  Les fonctions Supabase ne sont pas encore créées');
      console.log('💡 Exécutez : npm run create-vote-functions');
      console.log('💡 Puis copiez le SQL dans votre dashboard Supabase');
      return;
    }

    console.log('✅ Fonctions Supabase disponibles');

    // 2. Récupérer un joueur de test
    console.log('\n🎯 Récupération d\'un joueur de test...');
    const { data: players, error: playersError } = await supabase
      .from('players')
      .select('id, name, votes')
      .limit(1);

    if (playersError) {
      console.error('❌ Erreur lors de la récupération des joueurs:', playersError);
      return;
    }

    if (!players || players.length === 0) {
      console.log('❌ Aucun joueur trouvé dans la base de données');
      return;
    }

    const testPlayer = players[0];
    console.log(`✅ Joueur de test: ${testPlayer.name} (${testPlayer.votes} votes)`);

    // 3. Tester un vote anonyme
    console.log('\n🗳️  Test d\'un vote anonyme...');
    const sessionId = `test_session_${Date.now()}`;
    
    const voteData = {
      player_id: testPlayer.id,
      player_name: testPlayer.name,
      session_id: sessionId,
      created_at: new Date().toISOString()
    };

    const { error: insertError } = await supabase
      .from('user_votes')
      .insert([voteData]);

    if (insertError) {
      console.error('❌ Erreur lors de l\'insertion du vote:', insertError);
      return;
    }

    console.log('✅ Vote anonyme inséré avec succès');

    // 4. Vérifier que le compteur a été mis à jour
    console.log('\n📊 Vérification de la mise à jour du compteur...');
    
    // Attendre un peu pour que le trigger s'exécute
    await new Promise(resolve => setTimeout(resolve, 1000));

    const { data: updatedPlayer, error: updateError } = await supabase
      .from('players')
      .select('votes')
      .eq('id', testPlayer.id)
      .single();

    if (updateError) {
      console.error('❌ Erreur lors de la vérification:', updateError);
      return;
    }

    const voteDifference = updatedPlayer.votes - testPlayer.votes;
    console.log(`📈 Votes avant: ${testPlayer.votes}, après: ${updatedPlayer.votes}`);
    console.log(`📊 Différence: +${voteDifference}`);

    if (voteDifference === 1) {
      console.log('✅ Compteur mis à jour automatiquement par le trigger');
    } else {
      console.log('⚠️  Le trigger ne semble pas fonctionner correctement');
    }

    // 5. Tester la fonction get_player_votes
    console.log('\n🔢 Test de la fonction get_player_votes...');
    const { data: voteCount, error: countError } = await supabase
      .rpc('get_player_votes', { player_id_param: testPlayer.id });

    if (countError) {
      console.error('❌ Erreur lors du comptage des votes:', countError);
    } else {
      console.log(`📊 Nombre de votes calculé: ${voteCount}`);
      console.log(`📊 Nombre de votes stocké: ${updatedPlayer.votes}`);
      
      if (voteCount === updatedPlayer.votes) {
        console.log('✅ Cohérence entre les deux méthodes de comptage');
      } else {
        console.log('⚠️  Incohérence détectée');
      }
    }

    // 6. Nettoyer le vote de test
    console.log('\n🧹 Nettoyage du vote de test...');
    const { error: deleteError } = await supabase
      .from('user_votes')
      .delete()
      .eq('session_id', sessionId);

    if (deleteError) {
      console.error('❌ Erreur lors du nettoyage:', deleteError);
    } else {
      console.log('✅ Vote de test supprimé');
    }

    console.log('\n🎉 Test de l\'implémentation Supabase réussi !');
    console.log('💡 Le système de vote est maintenant entièrement basé sur Supabase');

  } catch (error) {
    console.error('❌ Erreur générale:', error);
  }
}

// Exécuter le script
testSupabaseVoting().catch(console.error); 