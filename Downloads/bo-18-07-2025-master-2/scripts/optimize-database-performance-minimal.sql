-- Script d'optimisation des performances pour Supabase (Version Minimale)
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

-- 4. Message de confirmation
SELECT 'Optimisation terminée avec succès!' as status; 