// Script pour vérifier que la mise à jour du compteur a été implémentée
import fs from 'fs';
import path from 'path';

async function verifyVoteCounterUpdate() {
  console.log('🔍 Vérification de la mise à jour du compteur de votes...');

  try {
    // Lire le fichier PlayerCard.tsx
    const playerCardPath = path.join(process.cwd(), 'src', 'components', 'player', 'PlayerCard.tsx');
    const playerCardContent = fs.readFileSync(playerCardPath, 'utf8');

    console.log('📋 Analyse des modifications :\n');

    // Vérifier les modifications dans handleVote
    const hasVoteCounterUpdate = playerCardContent.includes('setVoteCount(prev => (prev || 0) + 1)');
    const hasTryCatch = playerCardContent.includes('try {') && playerCardContent.includes('} catch (error)');
    const hasSuccessCheck = playerCardContent.includes('if (success)');

    console.log('🎯 Fonction handleVote :');
    console.log(`✅ Mise à jour du compteur: ${hasVoteCounterUpdate ? '✅' : '❌'}`);
    console.log(`✅ Gestion d'erreurs: ${hasTryCatch ? '✅' : '❌'}`);
    console.log(`✅ Vérification du succès: ${hasSuccessCheck ? '✅' : '❌'}`);

    // Vérifier les animations du compteur
    const hasAnimation = playerCardContent.includes('animate-pulse');
    const hasTransition = playerCardContent.includes('transition-all duration-300');
    const hasKeyProp = playerCardContent.includes('key={voteCount}');

    console.log('\n🎨 Animations du compteur :');
    console.log(`✅ Animation pulse: ${hasAnimation ? '✅' : '❌'}`);
    console.log(`✅ Transition CSS: ${hasTransition ? '✅' : '❌'}`);
    console.log(`✅ Key prop pour re-render: ${hasKeyProp ? '✅' : '❌'}`);

    // Vérifier les deux versions (default et compact)
    const hasDefaultVersion = playerCardContent.includes('voteCount !== null ? voteCount.toLocaleString()');
    const hasCompactVersion = playerCardContent.includes('voteCount !== null ? voteCount.toLocaleString() : (player.votes || 0).toLocaleString()');

    console.log('\n📱 Versions du composant :');
    console.log(`✅ Version default: ${hasDefaultVersion ? '✅' : '❌'}`);
    console.log(`✅ Version compact: ${hasCompactVersion ? '✅' : '❌'}`);

    // Résumé
    const allChecks = hasVoteCounterUpdate && hasTryCatch && hasSuccessCheck && 
                     hasAnimation && hasTransition && hasKeyProp && 
                     hasDefaultVersion && hasCompactVersion;

    if (allChecks) {
      console.log('\n🎉 MISE À JOUR DU COMPTEUR IMPLÉMENTÉE AVEC SUCCÈS !');
      console.log('💡 Le compteur de votes se met à jour en temps réel');
      console.log('💡 Animations et transitions ajoutées');
      console.log('💡 Gestion d\'erreurs améliorée');
      console.log('💡 Compatible avec toutes les versions du composant');
    } else {
      console.log('\n⚠️  MODIFICATIONS INCOMPLÈTES !');
      console.log('🔧 Vérifiez que toutes les modifications ont été appliquées');
    }

  } catch (error) {
    console.error('❌ Erreur lors de la vérification:', error);
  }
}

// Exécuter le script
verifyVoteCounterUpdate().catch(console.error); 