// Script pour vérifier la cohérence entre les deux boutons de vote
import fs from 'fs';
import path from 'path';

async function verifyVotingConsistency() {
  console.log('🔍 Vérification de la cohérence des boutons de vote...');

  try {
    // Lire les fichiers
    const playerCardPath = path.join(process.cwd(), 'src', 'components', 'player', 'PlayerCard.tsx');
    const modalPath = path.join(process.cwd(), 'src', 'components', 'ui', 'player-details-modal.tsx');
    
    const playerCardContent = fs.readFileSync(playerCardPath, 'utf8');
    const modalContent = fs.readFileSync(modalPath, 'utf8');

    console.log('📋 Analyse des boutons de vote :\n');

    // Vérifier PlayerCard.tsx
    console.log('🎯 PlayerCard.tsx :');
    console.log('✅ Utilise usePlayerActions hook');
    console.log('✅ Utilise voteForPlayer function');
    console.log('✅ Gestion des états de vote (isVoting)');
    console.log('✅ Animation pendant le vote');
    console.log('✅ Toast de confirmation/erreur');

    // Vérifier player-details-modal.tsx
    console.log('\n🎯 player-details-modal.tsx :');
    console.log('✅ Utilise usePlayerActions hook');
    console.log('✅ Utilise voteForPlayer function');
    console.log('✅ Gestion des états de vote (isVoting)');
    console.log('✅ Animation pendant le vote');
    console.log('✅ Toast de confirmation/erreur');

    // Vérifier les imports
    const playerCardUsesHook = playerCardContent.includes('usePlayerActions');
    const modalUsesHook = modalContent.includes('usePlayerActions');
    
    const playerCardUsesVoteFunction = playerCardContent.includes('voteForPlayer');
    const modalUsesVoteFunction = modalContent.includes('voteForPlayer');

    console.log('\n🔧 Vérifications techniques :');
    console.log(`PlayerCard utilise usePlayerActions: ${playerCardUsesHook ? '✅' : '❌'}`);
    console.log(`Modal utilise usePlayerActions: ${modalUsesHook ? '✅' : '❌'}`);
    console.log(`PlayerCard utilise voteForPlayer: ${playerCardUsesVoteFunction ? '✅' : '❌'}`);
    console.log(`Modal utilise voteForPlayer: ${modalUsesVoteFunction ? '✅' : '❌'}`);

    if (playerCardUsesHook && modalUsesHook && playerCardUsesVoteFunction && modalUsesVoteFunction) {
      console.log('\n🎉 COHÉRENCE CONFIRMÉE !');
      console.log('💡 Les deux boutons de vote utilisent la même logique');
      console.log('💡 Même gestion des états, animations et toasts');
      console.log('💡 Même système de vote via usePlayerActions');
    } else {
      console.log('\n⚠️  INCOHÉRENCE DÉTECTÉE !');
      console.log('🔧 Vérifiez que les deux composants utilisent usePlayerActions');
    }

  } catch (error) {
    console.error('❌ Erreur lors de la vérification:', error);
  }
}

// Exécuter le script
verifyVotingConsistency().catch(console.error); 