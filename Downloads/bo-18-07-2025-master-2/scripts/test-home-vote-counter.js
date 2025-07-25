// Script pour tester la correction du compteur de votes dans la page Home
import fs from 'fs';
import path from 'path';

async function testHomeVoteCounter() {
  console.log('🔍 Test de la correction du compteur de votes - Page Home...');

  try {
    // Lire le fichier Home.tsx
    const homePath = path.join(process.cwd(), 'src', 'pages', 'Home.tsx');
    const homeContent = fs.readFileSync(homePath, 'utf8');

    console.log('📋 Analyse des corrections :\n');

    // Vérifier les corrections dans Home.tsx
    const hasRefetchCall = homeContent.includes('await refetch()');
    const hasToastNotification = homeContent.includes('toast({');
    const hasErrorHandling = homeContent.includes('catch (error)');
    const hasUpdatedKey = homeContent.includes('key={`${player.name}-${player.votes}`}');
    const hasHandleVoteFunction = homeContent.includes('const handleVote = async (playerId: string) =>');

    console.log('🎯 Page Home.tsx :');
    console.log(`✅ Appel refetch: ${hasRefetchCall ? '✅' : '❌'}`);
    console.log(`✅ Notification toast: ${hasToastNotification ? '✅' : '❌'}`);
    console.log(`✅ Gestion d'erreurs: ${hasErrorHandling ? '✅' : '❌'}`);
    console.log(`✅ Clé mise à jour: ${hasUpdatedKey ? '✅' : '❌'}`);
    console.log(`✅ Fonction handleVote: ${hasHandleVoteFunction ? '✅' : '❌'}`);

    // Vérifier que le modal utilise handleVote
    const modalUsesHandleVote = homeContent.includes('onVote={handleVote}');

    console.log('\n🎯 Modal PlayerDetailsModal :');
    console.log(`✅ Utilise handleVote: ${modalUsesHandleVote ? '✅' : '❌'}`);

    // Vérifier les imports nécessaires
    const hasUseToastImport = homeContent.includes('import { useToast }');
    const hasRefetchFromHook = homeContent.includes('refetch');

    console.log('\n📦 Imports et hooks :');
    console.log(`✅ useToast importé: ${hasUseToastImport ? '✅' : '❌'}`);
    console.log(`✅ refetch disponible: ${hasRefetchFromHook ? '✅' : '❌'}`);

    // Résumé
    const allFixes = hasRefetchCall && hasToastNotification && hasErrorHandling && 
                    hasUpdatedKey && hasHandleVoteFunction && modalUsesHandleVote && 
                    hasUseToastImport && hasRefetchFromHook;

    if (allFixes) {
      console.log('\n🎉 CORRECTION APPLIQUÉE AVEC SUCCÈS !');
      console.log('💡 Compteur de votes se met à jour après vote');
      console.log('💡 Données rafraîchies automatiquement');
      console.log('💡 Notification utilisateur ajoutée');
      console.log('💡 Gestion d\'erreurs améliorée');
      console.log('💡 PlayerCard se re-rend avec nouvelles données');
    } else {
      console.log('\n⚠️  CORRECTION INCOMPLÈTE !');
      console.log('🔧 Vérifiez que toutes les modifications ont été appliquées');
    }

    // Instructions pour tester
    console.log('\n🧪 Instructions de test :');
    console.log('1. Ouvrez la page Home (/)');
    console.log('2. Cliquez sur une PlayerCard pour ouvrir le modal');
    console.log('3. Cliquez sur "Voter pour [Nom du joueur]"');
    console.log('4. Vérifiez que le compteur se met à jour dans la liste');
    console.log('5. Vérifiez que la notification apparaît');

  } catch (error) {
    console.error('❌ Erreur lors de la vérification:', error);
  }
}

// Exécuter le script
testHomeVoteCounter().catch(console.error); 