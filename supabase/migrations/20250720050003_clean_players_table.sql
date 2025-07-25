-- Migration pour nettoyer et réinitialiser la table players
-- Date: 2025-07-20

-- 1. Supprimer tous les joueurs existants
DELETE FROM players;

-- 2. Réinitialiser la séquence d'ID si elle existe
-- (Cette ligne peut être commentée si vous n'utilisez pas de séquence auto-incrémentée)
-- ALTER SEQUENCE players_id_seq RESTART WITH 1;

-- 3. Vérifier que la table est vide
SELECT COUNT(*) as remaining_players FROM players;

-- 4. Ajouter un commentaire pour documenter le nettoyage
COMMENT ON TABLE players IS 'Table nettoyée le 2025-07-20 - Prête pour les nouveaux joueurs Ballon d''Or 2025'; 