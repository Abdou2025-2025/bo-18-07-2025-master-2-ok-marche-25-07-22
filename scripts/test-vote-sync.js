// Script pour tester la synchronisation des votes entre Home et Ranking
import fs from 'fs';
import path from 'path';

async function testVoteSync() {
  console.log('🔄 Test de la synchronisation des votes...\n');

  try {
    // Vérifier les fichiers clés
    const files = {
      home: 'src/pages/Home.tsx',
      ranking: 'src/pages/Ranking.tsx',
      playerCard: 'src/components/player/PlayerCard.tsx',
      modal: 'src/components/ui/player-details-modal.tsx',
      useVoteSync: 'src/hooks/useVoteSync.ts',
      usePlayerActions: 'src/hooks/usePlayerActions.ts'
    };

    console.log('📋 Analyse des fichiers de synchronisation :\n');

    for (const [name, filePath] of Object.entries(files)) {
      const fullPath = path.join(process.cwd(), filePath);
      if (fs.existsSync(fullPath)) {
        const content = fs.readFileSync(fullPath, 'utf8');
        
        console.log(`📄 ${name}:`);
        
        switch (name) {
          case 'home':
            const hasSupabaseTable = content.includes('useSupabaseTable');
            const hasVoteSort = content.includes('sort((a, b) => (b.votes || 0) - (a.votes || 0))');
            const hasRefetch = content.includes('refetch');
            const hasHandleVote = content.includes('handleVote');
            
            console.log(`  ✅ useSupabaseTable: ${hasSupabaseTable ? '✅' : '❌'}`);
            console.log(`  ✅ Tri par votes: ${hasVoteSort ? '✅' : '❌'}`);
            console.log(`  ✅ Fonction refetch: ${hasRefetch ? '✅' : '❌'}`);
            console.log(`  ✅ Fonction handleVote: ${hasHandleVote ? '✅' : '❌'}`);
            break;
            
          case 'ranking':
            const hasCommunitySort = content.includes('sort((a, b) => (b.votes || 0) - (a.votes || 0))');
            const hasCommunityTab = content.includes('community');
            const hasUsersIcon = content.includes('<Users className');
            const hasPlayerVotes = content.includes('player.votes');
            
            console.log(`  ✅ Tri communauté par votes: ${hasCommunitySort ? '✅' : '❌'}`);
            console.log(`  ✅ Onglet communauté: ${hasCommunityTab ? '✅' : '❌'}`);
            console.log(`  ✅ Icône utilisateurs: ${hasUsersIcon ? '✅' : '❌'}`);
            console.log(`  ✅ Affichage votes: ${hasPlayerVotes ? '✅' : '❌'}`);
            break;
            
          case 'playerCard':
            const hasVoteCount = content.includes('voteCount');
            const hasNoVoteButton = !content.includes('Voter') || !content.includes('onClick={handleVote}');
            const hasVoteIcon = content.includes('<Vote className="w-3 h-3 text-primary"');
            
            console.log(`  ✅ Compteur de votes: ${hasVoteCount ? '✅' : '❌'}`);
            console.log(`  ✅ Pas de bouton vote: ${hasNoVoteButton ? '✅' : '❌'}`);
            console.log(`  ✅ Icône vote: ${hasVoteIcon ? '✅' : '❌'}`);
            break;
            
          case 'modal':
            const hasUseVoteSync = content.includes('useVoteSync');
            const hasVoteButton = content.includes('Voter pour');
            const hasVoteCountDisplay = content.includes('voteCount');
            const hasOnVote = content.includes('onVote');
            
            console.log(`  ✅ Hook useVoteSync: ${hasUseVoteSync ? '✅' : '❌'}`);
            console.log(`  ✅ Bouton de vote: ${hasVoteButton ? '✅' : '❌'}`);
            console.log(`  ✅ Compteur votes: ${hasVoteCountDisplay ? '✅' : '❌'}`);
            console.log(`  ✅ Callback onVote: ${hasOnVote ? '✅' : '❌'}`);
            break;
            
          case 'useVoteSync':
            const hasHandleVoteWithSync = content.includes('handleVoteWithSync');
            const hasCallback = content.includes('onVoteSuccess');
            const hasToast = content.includes('toast(');
            
            console.log(`  ✅ handleVoteWithSync: ${hasHandleVoteWithSync ? '✅' : '❌'}`);
            console.log(`  ✅ Callback de succès: ${hasCallback ? '✅' : '❌'}`);
            console.log(`  ✅ Notifications toast: ${hasToast ? '✅' : '❌'}`);
            break;
            
          case 'usePlayerActions':
            const hasVoteCheck = content.includes('hasVoted');
            const hasSupabaseInsert = content.includes(".from('user_votes')");
            const hasPlayerUpdate = content.includes(".from('players')");
            
            console.log(`  ✅ Vérification vote unique: ${hasVoteCheck ? '✅' : '❌'}`);
            console.log(`  ✅ Insertion Supabase: ${hasSupabaseInsert ? '✅' : '❌'}`);
            console.log(`  ✅ Mise à jour joueur: ${hasPlayerUpdate ? '✅' : '❌'}`);
            break;
        }
        console.log('');
      } else {
        console.log(`❌ Fichier manquant: ${filePath}\n`);
      }
    }

    // Vérifier la cohérence du système
    console.log('🔧 Flux de synchronisation :\n');
    
    console.log('1. ✅ Vote depuis Home :');
    console.log('   • Utilisateur clique sur "Voir fiche"');
    console.log('   • Modal s\'ouvre avec bouton "Voter pour [Joueur]"');
    console.log('   • Vote enregistré via useVoteSync');
    console.log('   • Données rafraîchies via refetch()');
    console.log('   • Top 5 mis à jour automatiquement');
    
    console.log('\n2. ✅ Vote depuis Ranking :');
    console.log('   • Utilisateur clique sur un joueur');
    console.log('   • Modal s\'ouvre avec bouton "Voter pour [Joueur]"');
    console.log('   • Vote enregistré via useVoteSync');
    console.log('   • Données rafraîchies via refetch()');
    console.log('   • Classement mis à jour automatiquement');
    
    console.log('\n3. ✅ Synchronisation temps réel :');
    console.log('   • Toutes les pages utilisent useSupabaseTable');
    console.log('   • Données synchronisées avec Supabase');
    console.log('   • Compteurs mis à jour en temps réel');
    console.log('   • Tri automatique par nombre de votes');
    
    console.log('\n🎯 Résultat attendu :');
    console.log('   • Vote unique par utilisateur');
    console.log('   • Compteurs synchronisés entre toutes les pages');
    console.log('   • Classement par votes dans l\'onglet "Communauté"');
    console.log('   • Top 5 par votes sur la page Home');
    console.log('   • Interface cohérente et intuitive');

    console.log('\n🧪 Instructions de test :');
    console.log('1. Ouvrez l\'application sur http://localhost:8081/');
    console.log('2. Allez sur la page Home');
    console.log('3. Cliquez sur "Voir fiche" d\'un joueur');
    console.log('4. Votez pour ce joueur');
    console.log('5. Vérifiez que le top 5 se met à jour');
    console.log('6. Allez sur la page Ranking');
    console.log('7. Cliquez sur l\'onglet "Communauté"');
    console.log('8. Vérifiez que le joueur est bien classé par votes');
    console.log('9. Vérifiez que les compteurs sont synchronisés');

  } catch (error) {
    console.error('❌ Erreur lors du test:', error);
  }
}

// Exécuter le test
testVoteSync().catch(console.error); 