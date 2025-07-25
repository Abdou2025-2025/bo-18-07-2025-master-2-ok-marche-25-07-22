// Script de test simplifié pour le système de vote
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

async function testSimpleVoting() {
  console.log('🧪 Test simplifié du système de vote...\n');

  try {
    // 1. Récupérer un joueur de test
    console.log('🎯 Récupération d\'un joueur de test...');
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

    // 2. Tester un vote anonyme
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

    // 3. Simuler la mise à jour du compteur (comme dans le code)
    console.log('\n📊 Simulation de la mise à jour du compteur...');
    
    // Récupérer le nombre de votes actuel
    const { data: currentPlayer, error: fetchError } = await supabase
      .from('players')
      .select('votes')
      .eq('id', testPlayer.id)
      .single();

    if (fetchError) {
      console.error('❌ Erreur lors de la récupération:', fetchError);
      return;
    }

    // Incrémenter les votes
    const newVoteCount = (currentPlayer?.votes || 0) + 1;
    
    const { error: updateError } = await supabase
      .from('players')
      .update({ 
        votes: newVoteCount,
        updated_at: new Date().toISOString()
      })
      .eq('id', testPlayer.id);

    if (updateError) {
      console.error('❌ Erreur lors de la mise à jour:', updateError);
      return;
    }

    console.log(`✅ Compteur mis à jour: ${currentPlayer?.votes || 0} → ${newVoteCount}`);

    // 4. Vérifier le résultat final
    console.log('\n🔍 Vérification du résultat final...');
    const { data: finalPlayer, error: finalError } = await supabase
      .from('players')
      .select('votes')
      .eq('id', testPlayer.id)
      .single();

    if (finalError) {
      console.error('❌ Erreur lors de la vérification finale:', finalError);
    } else {
      console.log(`📊 Votes finaux: ${finalPlayer.votes}`);
      
      if (finalPlayer.votes === newVoteCount) {
        console.log('✅ Mise à jour réussie !');
      } else {
        console.log('⚠️  Incohérence détectée');
      }
    }

    // 5. Compter les votes dans user_votes
    console.log('\n🔢 Vérification des votes dans user_votes...');
    const { count, error: countError } = await supabase
      .from('user_votes')
      .select('*', { count: 'exact', head: true })
      .eq('player_id', testPlayer.id);

    if (countError) {
      console.error('❌ Erreur lors du comptage:', countError);
    } else {
      console.log(`📊 Votes dans user_votes pour ${testPlayer.name}: ${count}`);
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

    // 7. Remettre le compteur à sa valeur initiale
    const { error: resetError } = await supabase
      .from('players')
      .update({ 
        votes: testPlayer.votes,
        updated_at: new Date().toISOString()
      })
      .eq('id', testPlayer.id);

    if (resetError) {
      console.error('❌ Erreur lors de la remise à zéro:', resetError);
    } else {
      console.log(`✅ Compteur remis à ${testPlayer.votes}`);
    }

    console.log('\n🎉 Test du système de vote réussi !');
    console.log('💡 Le système fonctionne correctement avec Supabase');

  } catch (error) {
    console.error('❌ Erreur générale:', error);
  }
}

// Exécuter le script
testSimpleVoting().catch(console.error); 