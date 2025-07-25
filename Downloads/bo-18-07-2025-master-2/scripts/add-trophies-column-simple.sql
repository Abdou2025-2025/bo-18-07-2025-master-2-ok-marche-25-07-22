-- Script SQL simplifié pour ajouter le champ trophies à la table players
-- À exécuter dans l'éditeur SQL de Supabase

-- 1. Ajouter la colonne trophies de type JSONB
ALTER TABLE players 
ADD COLUMN IF NOT EXISTS trophies JSONB DEFAULT '{"club": [], "national": [], "total": 0}'::jsonb;

-- 2. Ajouter un commentaire pour documenter la structure
COMMENT ON COLUMN players.trophies IS 'Trophées remportés par le joueur en 2024-2025. Structure: {"club": ["titre1", "titre2"], "national": ["titre1"], "total": nombre}';

-- 3. Mise à jour pour les joueurs PSG (Quadruplé 2024-25)
UPDATE players 
SET trophies = '{"club": ["Ligue 1", "Coupe de France", "Trophée des Champions", "Ligue des Champions"], "national": [], "total": 4}'::jsonb
WHERE club = 'PSG' AND name IN ('Ousmane Dembele', 'Khvicha Kvaratskhelia', 'Désiré Doué', 'Vitinha', 'Achraf Hakimi', 'Gianluigi Donnarumma', 'Fabián Ruiz');

-- 4. Mise à jour pour Nuno Mendes (ajout du trophée national)
UPDATE players 
SET trophies = '{"club": ["Ligue 1", "Coupe de France", "Trophée des Champions", "Ligue des Champions"], "national": ["UEFA Nations League 2025"], "total": 5}'::jsonb
WHERE name = 'Nuno Mendes';

-- 5. Mise à jour pour les joueurs Chelsea
UPDATE players 
SET trophies = '{"club": ["UEFA Conference League", "FIFA Club World Cup 2025"], "national": [], "total": 2}'::jsonb
WHERE club = 'Chelsea' AND name IN ('Cole Palmer', 'João Pedro');

-- 6. Mise à jour pour les joueurs Bayern Munich
UPDATE players 
SET trophies = '{"club": ["Bundesliga 2024-25"], "national": [], "total": 1}'::jsonb
WHERE club = 'Bayern Munich' AND name IN ('Harry Kane', 'Eric Dier', 'Joshua Kimmich', 'Kim Min-jae', 'Jamal Musiala');

-- 7. Mise à jour pour Mohamed Salah (Liverpool)
UPDATE players 
SET trophies = '{"club": ["Premier League 2024-25"], "national": [], "total": 1}'::jsonb
WHERE name = 'Mohamed Salah';

-- 8. Mise à jour pour Virgil van Dijk et Alisson (Liverpool)
UPDATE players 
SET trophies = '{"club": ["Premier League 2024-25"], "national": [], "total": 1}'::jsonb
WHERE name IN ('Virgil van Dijk', 'Alisson Becker');

-- 9. Mise à jour pour les autres joueurs Bundesliga
UPDATE players 
SET trophies = '{"club": ["Bundesliga 2024-25"], "national": [], "total": 1}'::jsonb
WHERE name IN ('Serhou Guirassy', 'Maximilian Mittelstädt', 'Waldemar Anton', 'Omar Marmoush', 'Nico Schlotterbeck');

-- 10. Vérification des données mises à jour
SELECT name, club, trophies 
FROM players 
WHERE (trophies->>'total')::int > 0 
ORDER BY (trophies->>'total')::int DESC, name;

-- 11. Statistiques des trophées
SELECT 
  COUNT(*) as total_players,
  COUNT(CASE WHEN (trophies->>'total')::int > 0 THEN 1 END) as players_with_trophies,
  ROUND(AVG((trophies->>'total')::int), 2) as avg_trophies_per_player,
  MAX((trophies->>'total')::int) as max_trophies
FROM players; 