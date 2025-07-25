-- Script pour créer les fonctions nécessaires pour les votes
-- À exécuter dans l'éditeur SQL de Supabase

-- 1. Fonction pour incrémenter les votes d'un joueur
CREATE OR REPLACE FUNCTION increment_votes(player_id_param TEXT)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    current_votes INTEGER;
BEGIN
    -- Récupérer le nombre de votes actuel
    SELECT COALESCE(votes, 0) INTO current_votes
    FROM players
    WHERE id = player_id_param;
    
    -- Retourner le nouveau nombre de votes
    RETURN current_votes + 1;
END;
$$;

-- 2. Fonction pour obtenir le nombre total de votes d'un joueur
CREATE OR REPLACE FUNCTION get_player_votes(player_id_param TEXT)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    vote_count INTEGER;
BEGIN
    -- Compter les votes dans user_votes
    SELECT COUNT(*) INTO vote_count
    FROM user_votes
    WHERE player_id = player_id_param;
    
    RETURN vote_count;
END;
$$;

-- 3. Fonction pour synchroniser les votes des joueurs
CREATE OR REPLACE FUNCTION sync_player_votes()
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    -- Mettre à jour tous les joueurs avec le nombre réel de votes
    UPDATE players 
    SET votes = (
        SELECT COUNT(*) 
        FROM user_votes 
        WHERE user_votes.player_id = players.id
    ),
    updated_at = NOW();
END;
$$;

-- 4. Trigger pour maintenir la cohérence des votes
CREATE OR REPLACE FUNCTION update_player_votes_trigger()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    -- Mettre à jour le compteur de votes du joueur
    IF TG_OP = 'INSERT' THEN
        UPDATE players 
        SET votes = COALESCE(votes, 0) + 1,
            updated_at = NOW()
        WHERE id = NEW.player_id;
        RETURN NEW;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE players 
        SET votes = GREATEST(COALESCE(votes, 0) - 1, 0),
            updated_at = NOW()
        WHERE id = OLD.player_id;
        RETURN OLD;
    END IF;
    RETURN NULL;
END;
$$;

-- 5. Créer le trigger
DROP TRIGGER IF EXISTS player_votes_trigger ON user_votes;
CREATE TRIGGER player_votes_trigger
    AFTER INSERT OR DELETE ON user_votes
    FOR EACH ROW
    EXECUTE FUNCTION update_player_votes_trigger();

-- 6. Fonction pour nettoyer les votes anonymes anciens (optionnel)
CREATE OR REPLACE FUNCTION cleanup_old_anonymous_votes(days_old INTEGER DEFAULT 30)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    deleted_count INTEGER;
BEGIN
    DELETE FROM user_votes 
    WHERE session_id IS NOT NULL 
    AND created_at < NOW() - INTERVAL '1 day' * days_old;
    
    GET DIAGNOSTICS deleted_count = ROW_COUNT;
    RETURN deleted_count;
END;
$$;

-- 7. Vérifier que les tables existent
DO $$
BEGIN
    -- Vérifier si la table user_votes existe
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'user_votes') THEN
        RAISE EXCEPTION 'La table user_votes n''existe pas. Exécutez d''abord le script setup-voting-system-fixed.sql';
    END IF;
    
    -- Vérifier si la table players existe
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'players') THEN
        RAISE EXCEPTION 'La table players n''existe pas.';
    END IF;
    
    RAISE NOTICE 'Toutes les fonctions de vote ont été créées avec succès !';
END $$; 