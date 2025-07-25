-- Script pour vérifier et corriger la cohérence des votes
-- À exécuter dans l'éditeur SQL de Supabase

-- 1. Vérifier l'état actuel des votes
SELECT '=== ÉTAT ACTUEL DES VOTES ===' as step;

-- Compter les votes dans user_votes par joueur
SELECT 
  p.id,
  p.name,
  p.votes as votes_in_players_table,
  COUNT(uv.id) as votes_in_user_votes_table,
  CASE 
    WHEN p.votes != COUNT(uv.id) THEN 'INCONSISTENT'
    ELSE 'CONSISTENT'
  END as status
FROM players p
LEFT JOIN user_votes uv ON p.id = uv.player_id
GROUP BY p.id, p.name, p.votes
ORDER BY p.votes DESC;

-- 2. Identifier les incohérences
SELECT '=== INCOHÉRENCES DÉTECTÉES ===' as step;

SELECT 
  p.id,
  p.name,
  p.votes as votes_in_players,
  COUNT(uv.id) as actual_votes_count,
  ABS(p.votes - COUNT(uv.id)) as difference
FROM players p
LEFT JOIN user_votes uv ON p.id = uv.player_id
GROUP BY p.id, p.name, p.votes
HAVING p.votes != COUNT(uv.id)
ORDER BY ABS(p.votes - COUNT(uv.id)) DESC;

-- 3. Corriger les incohérences
SELECT '=== CORRECTION DES INCOHÉRENCES ===' as step;

-- Mettre à jour la table players avec le bon nombre de votes
UPDATE players 
SET 
  votes = vote_counts.actual_count,
  updated_at = NOW()
FROM (
  SELECT 
    p.id,
    COUNT(uv.id) as actual_count
  FROM players p
  LEFT JOIN user_votes uv ON p.id = uv.player_id
  GROUP BY p.id
) as vote_counts
WHERE players.id = vote_counts.id;

-- 4. Vérifier la correction
SELECT '=== VÉRIFICATION APRÈS CORRECTION ===' as step;

SELECT 
  p.id,
  p.name,
  p.votes as votes_in_players_table,
  COUNT(uv.id) as votes_in_user_votes_table,
  CASE 
    WHEN p.votes = COUNT(uv.id) THEN '✅ CONSISTENT'
    ELSE '❌ INCONSISTENT'
  END as status
FROM players p
LEFT JOIN user_votes uv ON p.id = uv.player_id
GROUP BY p.id, p.name, p.votes
ORDER BY p.votes DESC;

-- 5. Statistiques finales
SELECT '=== STATISTIQUES FINALES ===' as step;

SELECT 
  COUNT(*) as total_players,
  SUM(votes) as total_votes,
  AVG(votes) as average_votes,
  MAX(votes) as max_votes,
  MIN(votes) as min_votes
FROM players;

-- 6. Top 10 des joueurs les plus votés
SELECT '=== TOP 10 DES JOUEURS LES PLUS VOTÉS ===' as step;

SELECT 
  name,
  votes,
  ROW_NUMBER() OVER (ORDER BY votes DESC) as rank
FROM players
ORDER BY votes DESC
LIMIT 10;

-- 7. Message de confirmation
SELECT '=== CORRECTION TERMINÉE AVEC SUCCÈS! ===' as status; 