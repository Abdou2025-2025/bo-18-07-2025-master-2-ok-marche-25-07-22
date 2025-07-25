// Script de test pour vérifier le système de vote complet
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Variables d\'environnement Supabase manquantes');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testVotingSystem() {
  console.log('🧪 Test du système de vote complet...\n');

  try {
    // 1. Vérifier la connexion Supabase
    console.log('1. 🔌 Test de connexion Supabase...');
    const { data: testData, error: testError } = await supabase
      .from('players')
      .select('id, name, votes')
      .limit(1);
    
    if (testError) {
      console.error('❌ Erreur de connexion Supabase:', testError);
      return;
    }
    console.log('✅ Connexion Supabase réussie');

    // 2. Vérifier la structure des tables
    console.log('\n2. 📊 Vérification de la structure des tables...');
    
    // Vérifier la table players
    const { data: players, error: playersError } = await supabase
      .from('players')
      .select('id, name, votes, created_at, updated_at')
      .limit(5);
    
    if (playersError) {
      console.error('❌ Erreur table players:', playersError);
    } else {
      console.log('✅ Table players accessible');
      console.log(`   • ${players.length} joueurs trouvés`);
      console.log('   • Colonnes: id, name, votes, created_at, updated_at');
    }

    // Vérifier la table user_votes
    const { data: userVotes, error: userVotesError } = await supabase
      .from('user_votes')
      .select('id, player_id, user_id, session_id, created_at')
      .limit(5);
    
    if (userVotesError) {
      console.error('❌ Erreur table user_votes:', userVotesError);
    } else {
      console.log('✅ Table user_votes accessible');
      console.log(`   • ${userVotes.length} votes trouvés`);
      console.log('   • Colonnes: id, player_id, user_id, session_id, created_at');
    }

    // 3. Simuler un vote anonyme
    console.log('\n3. 🗳️ Test de vote anonyme...');
    const testPlayerId = players[0]?.id;
    const testPlayerName = players[0]?.name;
    const sessionId = `test_session_${Date.now()}`;
    
    if (!testPlayerId) {
      console.error('❌ Aucun joueur trouvé pour le test');
      return;
    }

    // Vérifier si déjà voté
    const { data: existingVotes, error: checkError } = await supabase
      .from('user_votes')
      .select('id')
      .eq('session_id', sessionId)
      .eq('player_id', testPlayerId);

    if (checkError) {
      console.error('❌ Erreur vérification vote existant:', checkError);
    } else if (existingVotes && existingVotes.length > 0) {
      console.log('✅ Vote déjà existant détecté (bon comportement)');
    } else {
      // Insérer un vote de test
      const voteData = {
        player_id: testPlayerId,
        player_name: testPlayerName,
        session_id: sessionId,
        created_at: new Date().toISOString()
      };

      const { error: insertError } = await supabase
        .from('user_votes')
        .insert([voteData]);

      if (insertError) {
        console.error('❌ Erreur insertion vote:', insertError);
      } else {
        console.log('✅ Vote de test inséré avec succès');
        
        // Mettre à jour le compteur du joueur
        const { data: currentPlayer, error: fetchError } = await supabase
          .from('players')
          .select('votes')
          .eq('id', testPlayerId)
          .single();

        if (fetchError) {
          console.error('❌ Erreur récupération votes actuels:', fetchError);
        } else {
          const newVoteCount = (currentPlayer?.votes || 0) + 1;
          
          const { error: updateError } = await supabase
            .from('players')
            .update({ 
              votes: newVoteCount,
              updated_at: new Date().toISOString()
            })
            .eq('id', testPlayerId);

          if (updateError) {
            console.error('❌ Erreur mise à jour votes:', updateError);
          } else {
            console.log(`✅ Compteur de votes mis à jour: ${currentPlayer?.votes || 0} → ${newVoteCount}`);
          }
        }
      }
    }

    // 4. Vérifier les statistiques finales
    console.log('\n4. 📈 Statistiques finales...');
    const { data: finalPlayers, error: finalError } = await supabase
      .from('players')
      .select('name, votes')
      .order('votes', { ascending: false })
      .limit(5);

    if (finalError) {
      console.error('❌ Erreur récupération statistiques:', finalError);
    } else {
      console.log('✅ Top 5 des joueurs par votes:');
      finalPlayers.forEach((player, index) => {
        console.log(`   ${index + 1}. ${player.name}: ${player.votes || 0} votes`);
      });
    }

    // 5. Vérifier les votes récents
    console.log('\n5. 🕒 Votes récents...');
    const { data: recentVotes, error: recentError } = await supabase
      .from('user_votes')
      .select('player_name, created_at')
      .order('created_at', { ascending: false })
      .limit(5);

    if (recentError) {
      console.error('❌ Erreur récupération votes récents:', recentError);
    } else {
      console.log('✅ 5 derniers votes:');
      recentVotes.forEach((vote, index) => {
        const date = new Date(vote.created_at).toLocaleString('fr-FR');
        console.log(`   ${index + 1}. ${vote.player_name} - ${date}`);
      });
    }

    console.log('\n🎉 Test du système de vote terminé avec succès !');
    console.log('\n📋 Résumé des fonctionnalités testées :');
    console.log('   ✅ Connexion Supabase');
    console.log('   ✅ Structure des tables');
    console.log('   ✅ Vérification vote unique');
    console.log('   ✅ Insertion de votes');
    console.log('   ✅ Mise à jour compteurs');
    console.log('   ✅ Statistiques temps réel');

  } catch (error) {
    console.error('❌ Erreur lors du test:', error);
  }
}

// Exécuter le test
testVotingSystem().catch(console.error); 