-- Migration: Ajout du champ sportmonks_id à la table players
ALTER TABLE players ADD COLUMN IF NOT EXISTS sportmonks_id bigint;
-- Optionnel: créer un index pour accélérer les recherches par sportmonks_id
CREATE INDEX IF NOT EXISTS idx_players_sportmonks_id ON players(sportmonks_id); 