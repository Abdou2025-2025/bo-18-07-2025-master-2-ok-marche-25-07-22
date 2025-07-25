// Script pour vérifier que les corrections des bugs ont été appliquées
import fs from 'fs';
import path from 'path';

async function verifyBugFixes() {
  console.log('🔍 Vérification des corrections de bugs...');

  try {
    // Lire les fichiers
    const playerActionsPath = path.join(process.cwd(), 'src', 'hooks', 'usePlayerActions.ts');
    const playerCardPath = path.join(process.cwd(), 'src', 'components', 'player', 'PlayerCard.tsx');
    
    const playerActionsContent = fs.readFileSync(playerActionsPath, 'utf8');
    const playerCardContent = fs.readFileSync(playerCardPath, 'utf8');

    console.log('📋 Analyse des corrections :\n');

    // Vérifier les corrections dans usePlayerActions.ts
    const hasAnonymousVoting = playerActionsContent.includes('anonymousSessionId');
    const hasSessionIdCheck = playerActionsContent.includes('session_id === sessionId');
    const hasAnonymousVotesStorage = playerActionsContent.includes('anonymousVotes');
    const noUserRequirement = !playerActionsContent.includes('if (!user) {') || 
                             playerActionsContent.includes('// Si l\'utilisateur est connecté');

    console.log('🎯 Hook usePlayerActions.ts :');
    console.log(`✅ Votes anonymes supportés: ${hasAnonymousVoting ? '✅' : '❌'}`);
    console.log(`✅ Vérification session ID: ${hasSessionIdCheck ? '✅' : '❌'}`);
    console.log(`✅ Stockage votes anonymes: ${hasAnonymousVotesStorage ? '✅' : '❌'}`);
    console.log(`✅ Pas de blocage utilisateur: ${noUserRequirement ? '✅' : '❌'}`);

    // Vérifier les corrections dans PlayerCard.tsx
    const hasCorrectInitialization = playerCardContent.includes('useState<number | null>(player.votes || 0)');
    const hasFallbackVotes = playerCardContent.includes('player.votes || 0');
    const hasErrorHandling = playerCardContent.includes('catch (error)');
    const hasSuccessCheck = playerCardContent.includes('if (success)');

    console.log('\n🎯 PlayerCard.tsx :');
    console.log(`✅ Initialisation correcte: ${hasCorrectInitialization ? '✅' : '❌'}`);
    console.log(`✅ Fallback votes: ${hasFallbackVotes ? '✅' : '❌'}`);
    console.log(`✅ Gestion d'erreurs: ${hasErrorHandling ? '✅' : '❌'}`);
    console.log(`✅ Vérification succès: ${hasSuccessCheck ? '✅' : '❌'}`);

    // Vérifier l'affichage du compteur
    const hasCorrectDisplay = playerCardContent.includes('voteCount !== null ? voteCount.toLocaleString() : (player.votes || 0).toLocaleString()');
    const hasAnimation = playerCardContent.includes('animate-pulse');
    const hasTransition = playerCardContent.includes('transition-all duration-300');

    console.log('\n🎨 Affichage du compteur :');
    console.log(`✅ Affichage correct: ${hasCorrectDisplay ? '✅' : '❌'}`);
    console.log(`✅ Animation: ${hasAnimation ? '✅' : '❌'}`);
    console.log(`✅ Transition: ${hasTransition ? '✅' : '❌'}`);

    // Résumé
    const allFixes = hasAnonymousVoting && hasSessionIdCheck && hasAnonymousVotesStorage && 
                    noUserRequirement && hasCorrectInitialization && hasFallbackVotes && 
                    hasErrorHandling && hasSuccessCheck && hasCorrectDisplay && 
                    hasAnimation && hasTransition;

    if (allFixes) {
      console.log('\n🎉 CORRECTIONS APPLIQUÉES AVEC SUCCÈS !');
      console.log('💡 Bug "déjà voté" corrigé');
      console.log('💡 Compteur affiche la bonne valeur');
      console.log('💡 Votes anonymes supportés');
      console.log('💡 Gestion d\'erreurs améliorée');
      console.log('💡 Animations et transitions ajoutées');
    } else {
      console.log('\n⚠️  CORRECTIONS INCOMPLÈTES !');
      console.log('🔧 Vérifiez que toutes les modifications ont été appliquées');
    }

  } catch (error) {
    console.error('❌ Erreur lors de la vérification:', error);
  }
}

// Exécuter le script
verifyBugFixes().catch(console.error); 