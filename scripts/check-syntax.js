// Script pour vérifier la syntaxe des fichiers TypeScript/JSX
import fs from 'fs';
import path from 'path';

async function checkSyntax() {
  console.log('🔍 Vérification de la syntaxe des fichiers...\n');

  try {
    // Fichiers à vérifier
    const files = [
      'src/pages/Ranking.tsx',
      'src/components/player/PlayerCard.tsx',
      'src/components/ui/player-details-modal.tsx',
      'src/hooks/usePlayerActions.ts'
    ];

    for (const filePath of files) {
      const fullPath = path.join(process.cwd(), filePath);
      
      if (fs.existsSync(fullPath)) {
        const content = fs.readFileSync(fullPath, 'utf8');
        
        console.log(`📄 ${filePath}:`);
        
        // Vérifications basiques de syntaxe
        const checks = [
          {
            name: 'Balises JSX fermées',
            test: () => {
              const openTags = (content.match(/<[^/][^>]*>/g) || []).length;
              const closeTags = (content.match(/<\/[^>]*>/g) || []).length;
              const selfClosingTags = (content.match(/<[^>]*\/>/g) || []).length;
              return openTags <= closeTags + selfClosingTags;
            }
          },
          {
            name: 'Accolades équilibrées',
            test: () => {
              const openBraces = (content.match(/\{/g) || []).length;
              const closeBraces = (content.match(/\}/g) || []).length;
              return openBraces === closeBraces;
            }
          },
          {
            name: 'Parenthèses équilibrées',
            test: () => {
              const openParens = (content.match(/\(/g) || []).length;
              const closeParens = (content.match(/\)/g) || []).length;
              return openParens === closeParens;
            }
          },
          {
            name: 'Crochets équilibrés',
            test: () => {
              const openBrackets = (content.match(/\[/g) || []).length;
              const closeBrackets = (content.match(/\]/g) || []).length;
              return openBrackets === closeBrackets;
            }
          },
          {
            name: 'Fragments React corrects',
            test: () => {
              const openFragments = (content.match(/<>/g) || []).length;
              const closeFragments = (content.match(/<\/>/g) || []).length;
              return openFragments === closeFragments;
            }
          }
        ];

        let allPassed = true;
        for (const check of checks) {
          const passed = check.test();
          console.log(`  ${passed ? '✅' : '❌'} ${check.name}: ${passed ? 'OK' : 'ERREUR'}`);
          if (!passed) allPassed = false;
        }

        if (allPassed) {
          console.log(`  🎉 Syntaxe correcte pour ${filePath}`);
        } else {
          console.log(`  ⚠️  Problèmes de syntaxe détectés dans ${filePath}`);
        }
        console.log('');
      } else {
        console.log(`❌ Fichier manquant: ${filePath}\n`);
      }
    }

    console.log('✅ Vérification de syntaxe terminée !');
    console.log('\n💡 Si des erreurs sont détectées, vérifiez :');
    console.log('   • Les balises JSX ouvertes et fermées');
    console.log('   • Les accolades, parenthèses et crochets');
    console.log('   • Les fragments React (<> et </>)');
    console.log('   • Les imports et exports');

  } catch (error) {
    console.error('❌ Erreur lors de la vérification:', error);
  }
}

// Exécuter la vérification
checkSyntax().catch(console.error); 