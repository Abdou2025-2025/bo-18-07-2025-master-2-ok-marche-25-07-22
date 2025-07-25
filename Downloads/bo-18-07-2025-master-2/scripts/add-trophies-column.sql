-- Script SQL pour ajouter le champ trophies à la table players
-- À exécuter dans l'éditeur SQL de Supabase

-- 1. Ajouter la colonne trophies de type JSONB
ALTER TABLE players 
ADD COLUMN IF NOT EXISTS trophies JSONB DEFAULT '{"club": [], "national": [], "total": 0}'::jsonb;

-- 2. Ajouter un commentaire pour documenter la structure
COMMENT ON COLUMN players.trophies IS 'Trophées remportés par le joueur en 2024-2025. Structure: {"club": ["titre1", "titre2"], "national": ["titre1"], "total": nombre}';

-- 3. Créer un index pour optimiser les requêtes sur les trophées
CREATE INDEX IF NOT EXISTS idx_players_trophies_total ON players ((trophies->>'total')::int);

-- 4. Exemple de mise à jour pour quelques joueurs PSG
UPDATE players 
SET trophies = '{"club": ["Ligue 1", "Coupe de France", "Trophée des Champions", "Ligue des Champions"], "national": [], "total": 4}'::jsonb
WHERE club = 'PSG' AND name IN ('Ousmane Dembele', 'Khvicha Kvaratskhelia', 'Désiré Doué', 'Vitinha', 'Nuno Mendes', 'Achraf Hakimi', 'Gianluigi Donnarumma');

-- 5. Mise à jour pour Nuno Mendes (ajout du trophée national)
UPDATE players 
SET trophies = '{"club": ["Ligue 1", "Coupe de France", "Trophée des Champions", "Ligue des Champions"], "national": ["UEFA Nations League 2025"], "total": 5}'::jsonb
WHERE name = 'Nuno Mendes';

-- 6. Mise à jour pour les joueurs Chelsea
UPDATE players 
SET trophies = '{"club": ["UEFA Conference League", "FIFA Club World Cup 2025"], "national": [], "total": 2}'::jsonb
WHERE club = 'Chelsea' AND name IN ('Cole Palmer', 'João Pedro');

-- 7. Mise à jour pour les joueurs Bayern Munich
UPDATE players 
SET trophies = '{"club": ["Bundesliga 2024-25"], "national": [], "total": 1}'::jsonb
WHERE club = 'Bayern Munich' AND name IN ('Harry Kane', 'Eric Dier');

-- 8. Mise à jour pour Mohamed Salah (Liverpool)
UPDATE players 
SET trophies = '{"club": ["Premier League 2024-25"], "national": [], "total": 1}'::jsonb
WHERE name = 'Mohamed Salah';

-- 9. Vérification des données mises à jour
SELECT name, club, trophies 
FROM players 
WHERE trophies->>'total' != '0' 
ORDER BY (trophies->>'total')::int DESC, name;

-- 10. Statistiques des trophées
SELECT 
  COUNT(*) as total_players,
  COUNT(CASE WHEN (trophies->>'total')::int > 0 THEN 1 END) as players_with_trophies,
  AVG((trophies->>'total')::int) as avg_trophies_per_player,
  MAX((trophies->>'total')::int) as max_trophies
FROM players; 