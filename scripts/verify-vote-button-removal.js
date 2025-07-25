// Script pour vérifier que le bouton de vote a été supprimé de PlayerCard
import fs from 'fs';
import path from 'path';

async function verifyVoteButtonRemoval() {
  console.log('🔍 Vérification de la suppression du bouton de vote...\n');

  try {
    // Lire le fichier PlayerCard.tsx
    const playerCardPath = path.join(process.cwd(), 'src', 'components', 'player', 'PlayerCard.tsx');
    const playerCardContent = fs.readFileSync(playerCardPath, 'utf8');

    console.log('📋 Analyse des modifications :\n');

    // Vérifier que le bouton de vote a été supprimé
    const hasVoteButton = playerCardContent.includes('Voter') && playerCardContent.includes('onClick={handleVote}');
    const hasVoteButtonText = playerCardContent.includes('Voter');
    const hasVoteButtonClick = playerCardContent.includes('onClick={handleVote}');
    const hasVoteButtonIcon = playerCardContent.includes('<Vote className="w-4 h-4 mr-2" />');

    console.log('🎯 Bouton de vote :');
    console.log(`❌ Bouton "Voter" présent: ${hasVoteButton ? '❌' : '✅'}`);
    console.log(`❌ Texte "Voter" présent: ${hasVoteButtonText ? '❌' : '✅'}`);
    console.log(`❌ onClick handleVote présent: ${hasVoteButtonClick ? '❌' : '✅'}`);
    console.log(`❌ Icône Vote présente: ${hasVoteButtonIcon ? '❌' : '✅'}`);

    // Vérifier que les imports liés au vote ont été supprimés
    const hasUsePlayerActionsImport = playerCardContent.includes('import { usePlayerActions }');
    const hasVoteForPlayerUsage = playerCardContent.includes('voteForPlayer');
    const hasIsVotingState = playerCardContent.includes('isVoting');

    console.log('\n📦 Imports et variables :');
    console.log(`❌ Import usePlayerActions: ${hasUsePlayerActionsImport ? '❌' : '✅'}`);
    console.log(`❌ Usage voteForPlayer: ${hasVoteForPlayerUsage ? '❌' : '✅'}`);
    console.log(`❌ État isVoting: ${hasIsVotingState ? '❌' : '✅'}`);

    // Vérifier que le bouton "Voir fiche" est toujours présent
    const hasViewDetailsButton = playerCardContent.includes('Voir fiche');
    const hasEyeIcon = playerCardContent.includes('<Eye className="w-4 h-4 mr-2" />');
    const hasHandleViewDetails = playerCardContent.includes('handleViewDetails');

    console.log('\n👁️ Bouton "Voir fiche" :');
    console.log(`✅ Texte "Voir fiche" présent: ${hasViewDetailsButton ? '✅' : '❌'}`);
    console.log(`✅ Icône Eye présente: ${hasEyeIcon ? '✅' : '❌'}`);
    console.log(`✅ Fonction handleViewDetails: ${hasHandleViewDetails ? '✅' : '❌'}`);

    // Vérifier que le compteur de votes est toujours présent
    const hasVoteCount = playerCardContent.includes('voteCount');
    const hasVoteIcon = playerCardContent.includes('<Vote className="w-3 h-3 text-primary" />');

    console.log('\n📊 Compteur de votes :');
    console.log(`✅ État voteCount: ${hasVoteCount ? '✅' : '❌'}`);
    console.log(`✅ Icône Vote dans compteur: ${hasVoteIcon ? '✅' : '❌'}`);

    // Résumé
    const voteButtonRemoved = !hasVoteButton && !hasVoteButtonText && !hasVoteButtonClick && !hasVoteButtonIcon;
    const importsCleaned = !hasUsePlayerActionsImport && !hasVoteForPlayerUsage && !hasIsVotingState;
    const viewDetailsPreserved = hasViewDetailsButton && hasEyeIcon && hasHandleViewDetails;
    const voteCountPreserved = hasVoteCount && hasVoteIcon;

    const allChecks = voteButtonRemoved && importsCleaned && viewDetailsPreserved && voteCountPreserved;

    if (allChecks) {
      console.log('\n🎉 SUPPRESSION RÉUSSIE !');
      console.log('💡 Bouton de vote supprimé de PlayerCard');
      console.log('💡 Imports et variables nettoyés');
      console.log('💡 Bouton "Voir fiche" préservé');
      console.log('💡 Compteur de votes préservé');
      console.log('💡 Code optimisé et plus propre');
    } else {
      console.log('\n⚠️  SUPPRESSION INCOMPLÈTE !');
      console.log('🔧 Vérifiez que toutes les modifications ont été appliquées');
    }

    // Instructions pour tester
    console.log('\n🧪 Instructions de test :');
    console.log('1. Ouvrez l\'application');
    console.log('2. Allez sur la page Home ou Ranking');
    console.log('3. Vérifiez que les PlayerCard n\'ont plus de bouton "Voter"');
    console.log('4. Vérifiez que le bouton "Voir fiche" est toujours présent');
    console.log('5. Vérifiez que le compteur de votes s\'affiche toujours');

  } catch (error) {
    console.error('❌ Erreur lors de la vérification:', error);
  }
}

// Exécuter le script
verifyVoteButtonRemoval().catch(console.error); 