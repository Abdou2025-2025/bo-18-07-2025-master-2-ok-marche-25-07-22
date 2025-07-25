// Script pour tester la fonctionnalité de vote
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

async function testVote() {
  console.log('🧪 Test de la fonctionnalité de vote...');

  try {
    // 1. Récupérer un joueur pour tester
    const { data: players, error: playersError } = await supabase
      .from('players')
      .select('id, name, votes')
      .limit(1);

    if (playersError) {
      console.error('❌ Erreur lors de la récupération des joueurs:', playersError);
      return;
    }

    if (!players || players.length === 0) {
      console.log('❌ Aucun joueur trouvé pour tester');
      return;
    }

    const testPlayer = players[0];
    console.log(`🎯 Test avec le joueur: ${testPlayer.name} (ID: ${testPlayer.id})`);
    console.log(`📊 Votes actuels: ${testPlayer.votes || 0}`);

    // 2. Ajouter un vote de test
    const { error: voteError } = await supabase
      .from('user_votes')
      .insert({
        player_id: testPlayer.id,
        player_name: testPlayer.name,
        user_id: null, // Vote anonyme
        created_at: new Date().toISOString()
      });

    if (voteError) {
      console.error('❌ Erreur lors de l\'ajout du vote:', voteError);
      return;
    }

    console.log('✅ Vote ajouté avec succès');

    // 3. Mettre à jour le nombre de votes du joueur
    const { error: updateError } = await supabase
      .from('players')
      .update({ 
        votes: (testPlayer.votes || 0) + 1,
        updated_at: new Date().toISOString()
      })
      .eq('id', testPlayer.id);

    if (updateError) {
      console.error('❌ Erreur lors de la mise à jour des votes:', updateError);
      return;
    }

    console.log('✅ Votes du joueur mis à jour');

    // 4. Vérifier le résultat
    const { data: updatedPlayer, error: checkError } = await supabase
      .from('players')
      .select('id, name, votes')
      .eq('id', testPlayer.id)
      .single();

    if (checkError) {
      console.error('❌ Erreur lors de la vérification:', checkError);
      return;
    }

    console.log(`📊 Nouveaux votes: ${updatedPlayer.votes}`);
    console.log(`📈 Différence: +${updatedPlayer.votes - (testPlayer.votes || 0)}`);

    // 5. Compter les votes dans user_votes
    const { count, error: countError } = await supabase
      .from('user_votes')
      .select('*', { count: 'exact', head: true })
      .eq('player_id', testPlayer.id);

    if (countError) {
      console.error('❌ Erreur lors du comptage:', countError);
    } else {
      console.log(`📊 Votes dans user_votes pour ${testPlayer.name}: ${count}`);
    }

    console.log('\n🎉 Test de vote réussi !');
    console.log('💡 La fonctionnalité de vote est prête à être utilisée dans l\'application');

  } catch (error) {
    console.error('❌ Erreur générale:', error);
  }
}

// Exécuter le test
testVote().catch(console.error); 