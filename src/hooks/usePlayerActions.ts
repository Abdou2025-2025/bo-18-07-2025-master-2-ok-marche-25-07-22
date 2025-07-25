import { useCallback } from 'react';
import { useAuth } from './useAuth';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/supabase';

export function usePlayerActions() {
  const { user } = useAuth();
  const { toast } = useToast();
  

  const voteForPlayer = useCallback(async (playerId: string, playerName: string) => {
    if (!supabase) {
      toast({
        title: "Erreur de connexion",
        description: "Impossible de se connecter à la base de données",
        variant: "destructive"
      });
      return false;
    }

    try {
      // Vérifier si l'utilisateur a déjà voté pour ce joueur
      let hasVoted = false;
      
      if (user) {
        // Utilisateur connecté - vérifier dans user_votes
        const { data: existingVotes, error: checkError } = await supabase
          .from('user_votes')
          .select('id')
          .eq('user_id', user.id)
          .eq('player_id', playerId);

        if (checkError) {
          console.error('Erreur lors de la vérification du vote:', checkError);
        } else {
          hasVoted = existingVotes && existingVotes.length > 0;
        }
      } else {
        // Utilisateur anonyme - utiliser session ID
        const sessionId = localStorage.getItem('anonymousSessionId') || `anon_${Date.now()}`;
        localStorage.setItem('anonymousSessionId', sessionId);
        
        const { data: existingVotes, error: checkError } = await supabase
          .from('user_votes')
          .select('id')
          .eq('session_id', sessionId)
          .eq('player_id', playerId);

        if (checkError) {
          console.error('Erreur lors de la vérification du vote anonyme:', checkError);
        } else {
          hasVoted = existingVotes && existingVotes.length > 0;
        }
      }

      if (hasVoted) {
        toast({
          title: "Déjà voté",
          description: "Vous avez déjà voté pour ce joueur",
          variant: "destructive"
        });
        return false;
      }

      // Enregistrer le vote dans Supabase
      const voteData = {
        player_id: playerId,
        player_name: playerName,
        created_at: new Date().toISOString()
      };

      // Ajouter user_id ou session_id selon le cas
      if (user) {
        voteData.user_id = user.id;
      } else {
        voteData.session_id = localStorage.getItem('anonymousSessionId');
      }

      const { error: insertError } = await supabase
        .from('user_votes')
        .insert([voteData]);

      if (insertError) {
        console.error('Erreur lors de l\'insertion du vote:', insertError);
        toast({
          title: "Erreur",
          description: "Impossible d'enregistrer votre vote",
          variant: "destructive"
        });
        return false;
      }

      // Mettre à jour le compteur de votes du joueur
      try {
        // Récupérer le nombre de votes actuel
        const { data: currentPlayer, error: fetchError } = await supabase
          .from('players')
          .select('votes')
          .eq('id', playerId)
          .single();

        if (fetchError) {
          console.error('Erreur lors de la récupération des votes actuels:', fetchError);
        } else {
          // Incrémenter les votes
          const newVoteCount = (currentPlayer?.votes || 0) + 1;
          
          const { error: updateError } = await supabase
            .from('players')
            .update({ 
              votes: newVoteCount,
              updated_at: new Date().toISOString()
            })
            .eq('id', playerId);

          if (updateError) {
            console.error('Erreur lors de la mise à jour des votes:', updateError);
          } else {
            console.log(`✅ Votes mis à jour: ${currentPlayer?.votes || 0} → ${newVoteCount}`);
          }
        }
      } catch (error) {
        console.error('Erreur lors de la mise à jour des votes:', error);
      }

      toast({
        title: "Vote enregistré !",
        description: `Vous avez voté pour ${playerName}`,
      });

      return true;
    } catch (error) {
      console.error('Erreur générale lors du vote:', error);
      toast({
        title: "Erreur",
        description: "Impossible d'enregistrer votre vote",
        variant: "destructive"
      });
      return false;
    }
  }, [user, toast]);

  const toggleFavorite = useCallback(async (playerId: string, playerName: string) => {
    if (!user) {
      toast({
        title: "Connexion requise",
        description: "Vous devez être connecté pour gérer vos favoris",
        variant: "destructive"
      });
      return false;
    }

    try {
      // Vérifier si déjà en favoris dans localStorage
      const existingFavorites = JSON.parse(localStorage.getItem('userFavorites') || '[]');
      const existingFavorite = existingFavorites.find((fav: any) => 
        fav.user_id === user.id && fav.player_id === playerId
      );

      if (existingFavorite) {
        // Retirer des favoris dans localStorage
        const updated = existingFavorites.filter((fav: any) => 
          !(fav.user_id === user.id && fav.player_id === playerId)
        );
        localStorage.setItem('userFavorites', JSON.stringify(updated));
        toast({
          title: "Retiré des favoris",
          description: `${playerName} retiré de vos favoris`
        });
        return false;
      } else {
        // Ajouter aux favoris dans localStorage
        existingFavorites.push({
          user_id: user.id,
          player_id: playerId,
          player_name: playerName,
          created_at: new Date().toISOString()
        });
        localStorage.setItem('userFavorites', JSON.stringify(existingFavorites));
        toast({
          title: "Ajouté aux favoris",
          description: `${playerName} ajouté à vos favoris`
        });
        return true;
      }
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de modifier vos favoris",
        variant: "destructive"
      });
      return false;
    }
  }, [user, toast]);

  return {
    voteForPlayer,
    toggleFavorite
  };
}