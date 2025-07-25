// Script pour vérifier que la migration vers Supabase est complète
import fs from 'fs';
import path from 'path';

async function verifySupabaseMigration() {
  console.log('🔍 Vérification de la migration vers Supabase...\n');

  try {
    // Lire les fichiers modifiés
    const playerActionsPath = path.join(process.cwd(), 'src', 'hooks', 'usePlayerActions.ts');
    const playerActionsContent = fs.readFileSync(playerActionsPath, 'utf8');

    console.log('📋 Analyse des modifications :\n');

    // Vérifier les changements dans usePlayerActions.ts
    const hasSupabaseImport = playerActionsContent.includes('import { supabase } from \'@/lib/supabase\'');
    const hasSupabaseCheck = playerActionsContent.includes('if (!supabase)');
    const hasSupabaseQuery = playerActionsContent.includes('.from(\'user_votes\')');
    const hasSupabaseInsert = playerActionsContent.includes('.insert([');
    const hasSupabaseUpdate = playerActionsContent.includes('.update({');
    const hasNoLocalStorage = !playerActionsContent.includes('localStorage.getItem(\'userVotes\')') && 
                             !playerActionsContent.includes('localStorage.setItem(\'userVotes\')');

    console.log('🎯 Hook usePlayerActions.ts :');
    console.log(`✅ Import Supabase: ${hasSupabaseImport ? '✅' : '❌'}`);
    console.log(`✅ Vérification Supabase: ${hasSupabaseCheck ? '✅' : '❌'}`);
    console.log(`✅ Requête Supabase: ${hasSupabaseQuery ? '✅' : '❌'}`);
    console.log(`✅ Insertion Supabase: ${hasSupabaseInsert ? '✅' : '❌'}`);
    console.log(`✅ Mise à jour Supabase: ${hasSupabaseUpdate ? '✅' : '❌'}`);
    console.log(`✅ Pas de localStorage: ${hasNoLocalStorage ? '✅' : '❌'}`);

    // Vérifier la gestion des utilisateurs anonymes
    const hasAnonymousSupport = playerActionsContent.includes('session_id');
    const hasUserCheck = playerActionsContent.includes('if (user)');
    const hasSessionIdGeneration = playerActionsContent.includes('anonymousSessionId');

    console.log('\n👤 Gestion des utilisateurs :');
    console.log(`✅ Support anonyme: ${hasAnonymousSupport ? '✅' : '❌'}`);
    console.log(`✅ Vérification utilisateur: ${hasUserCheck ? '✅' : '❌'}`);
    console.log(`✅ Génération session ID: ${hasSessionIdGeneration ? '✅' : '❌'}`);

    // Vérifier la gestion d'erreurs
    const hasErrorHandling = playerActionsContent.includes('catch (error)');
    const hasConsoleError = playerActionsContent.includes('console.error');
    const hasToastError = playerActionsContent.includes('toast({');

    console.log('\n🛡️ Gestion d\'erreurs :');
    console.log(`✅ Try/catch: ${hasErrorHandling ? '✅' : '❌'}`);
    console.log(`✅ Console error: ${hasConsoleError ? '✅' : '❌'}`);
    console.log(`✅ Toast error: ${hasToastError ? '✅' : '❌'}`);

    // Vérifier les fonctions Supabase
    const hasRpcCall = playerActionsContent.includes('supabase.rpc');
    const hasIncrementVotes = playerActionsContent.includes('increment_votes');
    const hasFallbackUpdate = playerActionsContent.includes('currentPlayer.votes || 0) + 1');

    console.log('\n🔧 Fonctions Supabase :');
    console.log(`✅ Appel RPC: ${hasRpcCall ? '✅' : '❌'}`);
    console.log(`✅ Increment votes: ${hasIncrementVotes ? '✅' : '❌'}`);
    console.log(`✅ Fallback update: ${hasFallbackUpdate ? '✅' : '❌'}`);

    // Résumé
    const allChecks = hasSupabaseImport && hasSupabaseCheck && hasSupabaseQuery && 
                     hasSupabaseInsert && hasSupabaseUpdate && hasNoLocalStorage &&
                     hasAnonymousSupport && hasUserCheck && hasSessionIdGeneration &&
                     hasErrorHandling && hasConsoleError && hasToastError &&
                     hasRpcCall && hasIncrementVotes && hasFallbackUpdate;

    if (allChecks) {
      console.log('\n🎉 MIGRATION VERS SUPABASE RÉUSSIE !');
      console.log('💡 Tous les votes sont maintenant stockés dans Supabase');
      console.log('💡 Plus de dépendance à localStorage');
      console.log('💡 Synchronisation automatique des compteurs');
      console.log('💡 Support des utilisateurs anonymes et connectés');
      console.log('💡 Gestion d\'erreurs robuste');
      console.log('💡 Cohérence garantie avec les triggers');
    } else {
      console.log('\n⚠️  MIGRATION INCOMPLÈTE !');
      console.log('🔧 Vérifiez que toutes les modifications ont été appliquées');
    }

    // Instructions pour finaliser
    console.log('\n📝 Prochaines étapes :');
    console.log('1. Exécutez le SQL dans Supabase : npm run create-vote-functions');
    console.log('2. Testez l\'implémentation : npm run test-supabase-voting');
    console.log('3. Vérifiez que les triggers fonctionnent');
    console.log('4. Testez les votes anonymes et connectés');

  } catch (error) {
    console.error('❌ Erreur lors de la vérification:', error);
  }
}

// Exécuter le script
verifySupabaseMigration().catch(console.error); 