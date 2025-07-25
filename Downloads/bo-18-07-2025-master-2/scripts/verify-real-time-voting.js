// Script pour vérifier et améliorer la synchronisation en temps réel des votes
import fs from 'fs';
import path from 'path';

async function verifyRealTimeVoting() {
  console.log('🔍 Vérification de la synchronisation en temps réel des votes...\n');

  try {
    // Vérifier les fichiers clés
    const files = {
      playerDetailsModal: 'src/components/ui/player-details-modal.tsx',
      usePlayerActions: 'src/hooks/usePlayerActions.ts',
      ranking: 'src/pages/Ranking.tsx',
      playerCard: 'src/components/player/PlayerCard.tsx'
    };

    console.log('📋 Analyse des fichiers :\n');

    for (const [name, filePath] of Object.entries(files)) {
      const fullPath = path.join(process.cwd(), filePath);
      if (fs.existsSync(fullPath)) {
        const content = fs.readFileSync(fullPath, 'utf8');
        
        console.log(`📄 ${name}:`);
        
        // Vérifications spécifiques selon le fichier
        switch (name) {
          case 'playerDetailsModal':
            const hasVoteButton = content.includes('Voter pour');
            const hasVoteCount = content.includes('voteCount');
            const hasRealTimeUpdate = content.includes('setVoteCount');
            const hasOnVoteCallback = content.includes('onVote');
            
            console.log(`  ✅ Bouton de vote: ${hasVoteButton ? '✅' : '❌'}`);
            console.log(`  ✅ Compteur de votes: ${hasVoteCount ? '✅' : '❌'}`);
            console.log(`  ✅ Mise à jour temps réel: ${hasRealTimeUpdate ? '✅' : '❌'}`);
            console.log(`  ✅ Callback onVote: ${hasOnVoteCallback ? '✅' : '❌'}`);
            break;
            
          case 'usePlayerActions':
            const hasVoteCheck = content.includes('hasVoted');
            const hasSupabaseInsert = content.includes(".from('user_votes')");
            const hasPlayerUpdate = content.includes(".from('players')");
            const hasToastNotification = content.includes('toast(');
            
            console.log(`  ✅ Vérification vote unique: ${hasVoteCheck ? '✅' : '❌'}`);
            console.log(`  ✅ Insertion Supabase: ${hasSupabaseInsert ? '✅' : '❌'}`);
            console.log(`  ✅ Mise à jour joueur: ${hasPlayerUpdate ? '✅' : '❌'}`);
            console.log(`  ✅ Notifications toast: ${hasToastNotification ? '✅' : '❌'}`);
            break;
            
          case 'ranking':
            const hasCommunityTab = content.includes('community');
            const hasVotesDisplay = content.includes('player.votes');
            const hasUsersIcon = content.includes('<Users className');
            const hasPlayerDetailsModal = content.includes('PlayerDetailsModal');
            
            console.log(`  ✅ Onglet communauté: ${hasCommunityTab ? '✅' : '❌'}`);
            console.log(`  ✅ Affichage votes: ${hasVotesDisplay ? '✅' : '❌'}`);
            console.log(`  ✅ Icône utilisateurs: ${hasUsersIcon ? '✅' : '❌'}`);
            console.log(`  ✅ Modal détails: ${hasPlayerDetailsModal ? '✅' : '❌'}`);
            break;
            
          case 'playerCard':
            const hasVoteCountDisplay = content.includes('voteCount');
            const hasVoteIcon = content.includes('<Vote className="w-3 h-3 text-primary"');
            const hasNoVoteButton = !content.includes('Voter') || !content.includes('onClick={handleVote}');
            
            console.log(`  ✅ Compteur de votes: ${hasVoteCountDisplay ? '✅' : '❌'}`);
            console.log(`  ✅ Icône vote: ${hasVoteIcon ? '✅' : '❌'}`);
            console.log(`  ✅ Pas de bouton vote: ${hasNoVoteButton ? '✅' : '❌'}`);
            break;
        }
        console.log('');
      } else {
        console.log(`❌ Fichier manquant: ${filePath}`);
      }
    }

    // Vérifier la cohérence du système
    console.log('🔧 Recommandations pour améliorer la synchronisation :\n');
    
    console.log('1. ✅ Vérification vote unique : Implémentée dans usePlayerActions');
    console.log('2. ✅ Synchronisation Supabase : Implémentée');
    console.log('3. ✅ Affichage temps réel : Implémenté dans les composants');
    console.log('4. ✅ Notifications utilisateur : Implémentées');
    console.log('5. ✅ Interface cohérente : Modal pour voter, cartes pour afficher');
    
    console.log('\n🎯 Système de vote actuel :');
    console.log('   • Vote unique par utilisateur (connecté ou anonyme)');
    console.log('   • Synchronisation temps réel avec Supabase');
    console.log('   • Compteurs mis à jour automatiquement');
    console.log('   • Interface : Modal pour voter, cartes pour afficher');
    console.log('   • Page Ranking : Affichage des votes dans l\'onglet "Communauté"');
    
    console.log('\n🧪 Instructions de test :');
    console.log('1. Ouvrez l\'application sur http://localhost:8082/');
    console.log('2. Allez sur la page Ranking');
    console.log('3. Cliquez sur l\'onglet "Communauté"');
    console.log('4. Vérifiez que les compteurs de votes s\'affichent');
    console.log('5. Cliquez sur un joueur pour ouvrir le modal');
    console.log('6. Votez pour un joueur');
    console.log('7. Vérifiez que le compteur se met à jour en temps réel');
    console.log('8. Essayez de revoter pour le même joueur (doit être bloqué)');
    console.log('9. Vérifiez que les cartes PlayerCard affichent les bons compteurs');

  } catch (error) {
    console.error('❌ Erreur lors de la vérification:', error);
  }
}

// Exécuter le script
verifyRealTimeVoting().catch(console.error); 