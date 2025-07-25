-- Migration: Ajout des nouveaux champs pour les joueurs
-- Ajout des champs first_name, last_name, image_url, stats, reason

-- Ajouter les nouveaux colonnes
ALTER TABLE players ADD COLUMN IF NOT EXISTS first_name text;
ALTER TABLE players ADD COLUMN IF NOT EXISTS last_name text;
ALTER TABLE players ADD COLUMN IF NOT EXISTS image_url text;
ALTER TABLE players ADD COLUMN IF NOT EXISTS stats jsonb;
ALTER TABLE players ADD COLUMN IF NOT EXISTS reason text;

-- Créer des index pour optimiser les recherches
CREATE INDEX IF NOT EXISTS idx_players_first_name ON players(first_name);
CREATE INDEX IF NOT EXISTS idx_players_last_name ON players(last_name);
CREATE INDEX IF NOT EXISTS idx_players_stats ON players USING GIN(stats);

-- Commentaire sur les colonnes
COMMENT ON COLUMN players.first_name IS 'Prénom du joueur';
COMMENT ON COLUMN players.last_name IS 'Nom de famille du joueur';
COMMENT ON COLUMN players.image_url IS 'URL de l''image du joueur';
COMMENT ON COLUMN players.stats IS 'Statistiques du joueur au format JSON';
COMMENT ON COLUMN players.reason IS 'Raison pour laquelle le joueur est favori pour le Ballon d''Or'; 