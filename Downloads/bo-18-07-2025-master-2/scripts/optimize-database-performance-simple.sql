-- Script d'optimisation des performances pour Supabase (Version Simplifiée)
-- À exécuter dans l'éditeur SQL de Supabase

-- 1. Créer des index pour améliorer les performances des requêtes

-- Index sur user_posts pour le tri par date
CREATE INDEX IF NOT EXISTS idx_user_posts_created_at_desc 
ON user_posts (created_at DESC);

-- Index sur user_posts pour les requêtes par utilisateur
CREATE INDEX IF NOT EXISTS idx_user_posts_user_id 
ON user_posts (user_id);

-- Index sur user_post_likes pour les requêtes de likes
CREATE INDEX IF NOT EXISTS idx_user_post_likes_post_id 
ON user_post_likes (post_id);

CREATE INDEX IF NOT EXISTS idx_user_post_likes_user_id 
ON user_post_likes (user_id);

CREATE INDEX IF NOT EXISTS idx_user_post_likes_composite 
ON user_post_likes (post_id, user_id);

-- Index sur user_post_comments pour les requêtes de commentaires
CREATE INDEX IF NOT EXISTS idx_user_post_comments_post_id 
ON user_post_comments (post_id);

CREATE INDEX IF NOT EXISTS idx_user_post_comments_user_id 
ON user_post_comments (user_id);

CREATE INDEX IF NOT EXISTS idx_user_post_comments_created_at 
ON user_post_comments (created_at ASC);

-- Index sur user_post_favorites pour les favoris
CREATE INDEX IF NOT EXISTS idx_user_post_favorites_post_id 
ON user_post_favorites (post_id);

CREATE INDEX IF NOT EXISTS idx_user_post_favorites_user_id 
ON user_post_favorites (user_id);

CREATE INDEX IF NOT EXISTS idx_user_post_favorites_composite 
ON user_post_favorites (post_id, user_id);

-- Index sur profiles pour les jointures
CREATE INDEX IF NOT EXISTS idx_profiles_id 
ON profiles (id);

-- 2. Optimiser les statistiques de la base de données
ANALYZE user_posts;
ANALYZE user_post_likes;
ANALYZE user_post_comments;
ANALYZE user_post_favorites;
ANALYZE profiles;

-- 3. Fonction pour nettoyer les données anciennes (optionnel)
CREATE OR REPLACE FUNCTION cleanup_old_data()
RETURNS void AS $$
BEGIN
  -- Supprimer les likes orphelins
  DELETE FROM user_post_likes 
  WHERE post_id NOT IN (SELECT id FROM user_posts);
  
  -- Supprimer les commentaires orphelins
  DELETE FROM user_post_comments 
  WHERE post_id NOT IN (SELECT id FROM user_posts);
  
  -- Supprimer les favoris orphelins
  DELETE FROM user_post_favorites 
  WHERE post_id NOT IN (SELECT id FROM user_posts);
  
  -- VACUUM pour libérer l'espace
  VACUUM ANALYZE;
END;
$$ LANGUAGE plpgsql;

-- 4. Vérification des index créés
SELECT 
  indexname,
  tablename
FROM pg_indexes 
WHERE tablename IN ('user_posts', 'user_post_likes', 'user_post_comments', 'user_post_favorites', 'profiles')
  AND indexname LIKE 'idx_%'
ORDER BY tablename, indexname;

-- 5. Vérification des statistiques
SELECT 
  schemaname,
  tablename,
  n_tup_ins as inserts,
  n_tup_upd as updates,
  n_tup_del as deletes,
  n_live_tup as live_rows,
  n_dead_tup as dead_rows
FROM pg_stat_user_tables 
WHERE tablename IN ('user_posts', 'user_post_likes', 'user_post_comments', 'user_post_favorites', 'profiles')
ORDER BY tablename; 