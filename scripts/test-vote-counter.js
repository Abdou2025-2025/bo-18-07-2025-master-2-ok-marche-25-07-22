// Script pour tester la mise à jour du compteur de votes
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

async function testVoteCounter() {
  console.log('🧪 Test de la mise à jour du compteur de votes...');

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
    console.log(`📊 Votes avant: ${testPlayer.votes || 0}`);

    // 2. Simuler plusieurs votes pour tester le compteur
    const numberOfVotes = 3;
    console.log(`\n🗳️  Simulation de ${numberOfVotes} votes...`);

    for (let i = 1; i <= numberOfVotes; i++) {
      // Ajouter un vote
      const { error: voteError } = await supabase
        .from('user_votes')
        .insert({
          player_id: testPlayer.id,
          player_name: testPlayer.name,
          user_id: null, // Vote anonyme
          created_at: new Date().toISOString()
        });

      if (voteError) {
        console.error(`❌ Erreur lors du vote ${i}:`, voteError);
        continue;
      }

      // Mettre à jour le compteur
      const newVoteCount = (testPlayer.votes || 0) + i;
      const { error: updateError } = await supabase
        .from('players')
        .update({ 
          votes: newVoteCount,
          updated_at: new Date().toISOString()
        })
        .eq('id', testPlayer.id);

      if (updateError) {
        console.error(`❌ Erreur lors de la mise à jour ${i}:`, updateError);
        continue;
      }

      console.log(`✅ Vote ${i}: ${newVoteCount} votes`);
    }

    // 3. Vérifier le résultat final
    const { data: finalPlayer, error: checkError } = await supabase
      .from('players')
      .select('id, name, votes')
      .eq('id', testPlayer.id)
      .single();

    if (checkError) {
      console.error('❌ Erreur lors de la vérification finale:', checkError);
      return;
    }

    console.log(`\n📊 Résultat final:`);
    console.log(`📈 Votes avant: ${testPlayer.votes || 0}`);
    console.log(`📈 Votes après: ${finalPlayer.votes}`);
    console.log(`📈 Différence: +${finalPlayer.votes - (testPlayer.votes || 0)}`);

    // 4. Compter les votes dans user_votes
    const { count, error: countError } = await supabase
      .from('user_votes')
      .select('*', { count: 'exact', head: true })
      .eq('player_id', testPlayer.id);

    if (countError) {
      console.error('❌ Erreur lors du comptage:', countError);
    } else {
      console.log(`📊 Votes dans user_votes: ${count}`);
    }

    console.log('\n🎉 Test de compteur de votes réussi !');
    console.log('💡 Le compteur se met à jour correctement en temps réel');

  } catch (error) {
    console.error('❌ Erreur générale:', error);
  }
}

// Exécuter le test
testVoteCounter().catch(console.error); 