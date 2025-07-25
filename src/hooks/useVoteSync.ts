import { useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { usePlayerActions } from './usePlayerActions';

export function useVoteSync() {
  const { toast } = useToast();
  const { voteForPlayer } = usePlayerActions();

  const handleVoteWithSync = useCallback(async (
    playerId: string, 
    playerName: string,
    onVoteSuccess?: () => void
  ) => {
    try {
      const success = await voteForPlayer(playerId, playerName);
      
      if (success) {
        // Notification de succès
        toast({
          title: "Vote enregistré !",
          description: `Vous avez voté pour ${playerName}`,
        });

        // Callback optionnel pour synchroniser les données
        if (onVoteSuccess) {
          onVoteSuccess();
        }

        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Erreur lors du vote:', error);
      toast({
        title: "Erreur",
        description: "Impossible d'enregistrer votre vote",
        variant: "destructive"
      });
      return false;
    }
  }, [voteForPlayer, toast]);

  return {
    handleVoteWithSync
  };
} 