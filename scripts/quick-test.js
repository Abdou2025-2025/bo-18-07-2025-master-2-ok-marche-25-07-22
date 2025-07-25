// Script de test rapide pour vérifier que l'application fonctionne
import fs from 'fs';
import path from 'path';

async function quickTest() {
  console.log('🚀 Test rapide de l\'application...\n');

  try {
    // Vérifier les fichiers essentiels
    const essentialFiles = [
      'src/App.tsx',
      'src/main.tsx',
      'src/pages/Home.tsx',
      'src/pages/Ranking.tsx',
      'src/components/player/PlayerCard.tsx',
      'src/components/ui/player-details-modal.tsx',
      'src/hooks/usePlayerActions.ts',
      'package.json',
      'vite.config.ts'
    ];

    console.log('📁 Vérification des fichiers essentiels :');
    let allFilesExist = true;
    
    for (const file of essentialFiles) {
      const exists = fs.existsSync(path.join(process.cwd(), file));
      console.log(`  ${exists ? '✅' : '❌'} ${file}`);
      if (!exists) allFilesExist = false;
    }

    if (!allFilesExist) {
      console.log('\n❌ Certains fichiers essentiels sont manquants !');
      return;
    }

    // Vérifier la configuration Vite
    console.log('\n⚙️ Vérification de la configuration :');
    const viteConfig = fs.readFileSync(path.join(process.cwd(), 'vite.config.ts'), 'utf8');
    const hasReactPlugin = viteConfig.includes('@vitejs/plugin-react');
    const hasTypeScriptConfig = viteConfig.includes('typescript');
    
    console.log(`  ${hasReactPlugin ? '✅' : '❌'} Plugin React configuré`);
    console.log(`  ${hasTypeScriptConfig ? '✅' : '❌'} TypeScript configuré`);

    // Vérifier les dépendances
    console.log('\n📦 Vérification des dépendances :');
    const packageJson = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf8'));
    const hasReact = packageJson.dependencies?.react;
    const hasVite = packageJson.devDependencies?.vite;
    const hasTypeScript = packageJson.devDependencies?.typescript;
    
    console.log(`  ${hasReact ? '✅' : '❌'} React installé`);
    console.log(`  ${hasVite ? '✅' : '❌'} Vite installé`);
    console.log(`  ${hasTypeScript ? '✅' : '❌'} TypeScript installé`);

    // Vérifier les scripts
    console.log('\n🔧 Vérification des scripts :');
    const scripts = packageJson.scripts || {};
    const hasDev = scripts.dev;
    const hasBuild = scripts.build;
    const hasPreview = scripts.preview;
    
    console.log(`  ${hasDev ? '✅' : '❌'} Script dev disponible`);
    console.log(`  ${hasBuild ? '✅' : '❌'} Script build disponible`);
    console.log(`  ${hasPreview ? '✅' : '❌'} Script preview disponible`);

    // Vérifier la structure des composants
    console.log('\n🎨 Vérification des composants :');
    const playerCardContent = fs.readFileSync(path.join(process.cwd(), 'src/components/player/PlayerCard.tsx'), 'utf8');
    const modalContent = fs.readFileSync(path.join(process.cwd(), 'src/components/ui/player-details-modal.tsx'), 'utf8');
    const rankingContent = fs.readFileSync(path.join(process.cwd(), 'src/pages/Ranking.tsx'), 'utf8');
    
    const hasPlayerCard = playerCardContent.includes('export function PlayerCard');
    const hasModal = modalContent.includes('export const PlayerDetailsModal');
    const hasRanking = rankingContent.includes('export default function Ranking');
    const hasVoteButton = modalContent.includes('Voter pour');
    const hasNoVoteButtonInCard = !playerCardContent.includes('Voter') || !playerCardContent.includes('onClick={handleVote}');
    
    console.log(`  ${hasPlayerCard ? '✅' : '❌'} PlayerCard composant`);
    console.log(`  ${hasModal ? '✅' : '❌'} PlayerDetailsModal composant`);
    console.log(`  ${hasRanking ? '✅' : '❌'} Ranking page`);
    console.log(`  ${hasVoteButton ? '✅' : '❌'} Bouton de vote dans modal`);
    console.log(`  ${hasNoVoteButtonInCard ? '✅' : '❌'} Pas de bouton de vote dans PlayerCard`);

    console.log('\n🎉 Test rapide terminé !');
    console.log('\n💡 Pour démarrer l\'application :');
    console.log('   npm run dev');
    console.log('\n💡 Pour tester le système de vote :');
    console.log('   1. Ouvrez http://localhost:8082/');
    console.log('   2. Allez sur la page Ranking');
    console.log('   3. Cliquez sur un joueur pour ouvrir le modal');
    console.log('   4. Votez pour un joueur');
    console.log('   5. Vérifiez que les compteurs se mettent à jour');

  } catch (error) {
    console.error('❌ Erreur lors du test rapide:', error);
  }
}

// Exécuter le test
quickTest().catch(console.error); 