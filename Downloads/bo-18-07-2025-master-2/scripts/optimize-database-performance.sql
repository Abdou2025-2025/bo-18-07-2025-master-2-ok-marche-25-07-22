-- Script d'optimisation des performances pour Supabase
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

-- 3. Créer des vues matérialisées pour les requêtes fréquentes (optionnel)

-- Vue matérialisée pour les posts avec leurs statistiques
CREATE MATERIALIZED VIEW IF NOT EXISTS mv_posts_with_stats AS
SELECT 
  up.id,
  up.user_id,
  up.content,
  up.image_url,
  up.video_url,
  up.post_type,
  up.created_at,
  up.updated_at,
  p.name as user_name,
  p.avatar as user_avatar,
  p.is_admin as user_verified,
  COUNT(DISTINCT upl.user_id) as likes_count,
  COUNT(DISTINCT upc.id) as comments_count,
  COUNT(DISTINCT upf.user_id) as favorites_count
FROM user_posts up
LEFT JOIN profiles p ON up.user_id = p.id
LEFT JOIN user_post_likes upl ON up.id = upl.post_id
LEFT JOIN user_post_comments upc ON up.id = upc.post_id
LEFT JOIN user_post_favorites upf ON up.id = upf.post_id
GROUP BY up.id, up.user_id, up.content, up.image_url, up.video_url, up.post_type, up.created_at, up.updated_at, p.name, p.avatar, p.is_admin;

-- Index sur la vue matérialisée
CREATE INDEX IF NOT EXISTS idx_mv_posts_created_at 
ON mv_posts_with_stats (created_at DESC);

-- 4. Fonction pour rafraîchir la vue matérialisée
CREATE OR REPLACE FUNCTION refresh_posts_stats()
RETURNS void AS $$
BEGIN
  REFRESH MATERIALIZED VIEW CONCURRENTLY mv_posts_with_stats;
END;
$$ LANGUAGE plpgsql;

-- 5. Trigger pour maintenir les statistiques à jour
CREATE OR REPLACE FUNCTION update_post_stats()
RETURNS TRIGGER AS $$
BEGIN
  -- Rafraîchir la vue matérialisée après les modifications
  PERFORM refresh_posts_stats();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Créer les triggers
DROP TRIGGER IF EXISTS trigger_update_post_stats_likes ON user_post_likes;
CREATE TRIGGER trigger_update_post_stats_likes
  AFTER INSERT OR DELETE OR UPDATE ON user_post_likes
  FOR EACH ROW
  EXECUTE FUNCTION update_post_stats();

DROP TRIGGER IF EXISTS trigger_update_post_stats_comments ON user_post_comments;
CREATE TRIGGER trigger_update_post_stats_comments
  AFTER INSERT OR DELETE OR UPDATE ON user_post_comments
  FOR EACH ROW
  EXECUTE FUNCTION update_post_stats();

DROP TRIGGER IF EXISTS trigger_update_post_stats_favorites ON user_post_favorites;
CREATE TRIGGER trigger_update_post_stats_favorites
  AFTER INSERT OR DELETE OR UPDATE ON user_post_favorites
  FOR EACH ROW
  EXECUTE FUNCTION update_post_stats();

-- 6. Configuration des paramètres de performance (si vous avez les droits admin)
-- Ces commandes nécessitent des droits d'administrateur

-- Augmenter la taille du cache partagé (si possible)
-- ALTER SYSTEM SET shared_buffers = '256MB';

-- Optimiser les paramètres de requête
-- ALTER SYSTEM SET effective_cache_size = '1GB';
-- ALTER SYSTEM SET work_mem = '4MB';
-- ALTER SYSTEM SET maintenance_work_mem = '64MB';

-- 7. Fonction pour nettoyer les données anciennes (optionnel)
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

-- 8. Commentaires sur l'utilisation
COMMENT ON MATERIALIZED VIEW mv_posts_with_stats IS 'Vue matérialisée pour optimiser les requêtes de posts avec statistiques';
COMMENT ON FUNCTION refresh_posts_stats() IS 'Fonction pour rafraîchir la vue matérialisée des statistiques';
COMMENT ON FUNCTION cleanup_old_data() IS 'Fonction pour nettoyer les données orphelines et optimiser la base';

-- 9. Vérification des index créés
SELECT 
  schemaname,
  tablename,
  indexname,
  indexdef
FROM pg_indexes 
WHERE tablename IN ('user_posts', 'user_post_likes', 'user_post_comments', 'user_post_favorites', 'profiles')
ORDER BY tablename, indexname; 