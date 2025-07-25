-- Script de vérification des index créés
-- À exécuter après l'optimisation

-- Vérifier les index sur user_posts
SELECT 'user_posts' as table_name, indexname, indexdef
FROM pg_indexes 
WHERE tablename = 'user_posts' 
  AND indexname LIKE 'idx_%'
ORDER BY indexname;

-- Vérifier les index sur user_post_likes
SELECT 'user_post_likes' as table_name, indexname, indexdef
FROM pg_indexes 
WHERE tablename = 'user_post_likes' 
  AND indexname LIKE 'idx_%'
ORDER BY indexname;

-- Vérifier les index sur user_post_comments
SELECT 'user_post_comments' as table_name, indexname, indexdef
FROM pg_indexes 
WHERE tablename = 'user_post_comments' 
  AND indexname LIKE 'idx_%'
ORDER BY indexname;

-- Vérifier les index sur user_post_favorites
SELECT 'user_post_favorites' as table_name, indexname, indexdef
FROM pg_indexes 
WHERE tablename = 'user_post_favorites' 
  AND indexname LIKE 'idx_%'
ORDER BY indexname;

-- Vérifier les index sur profiles
SELECT 'profiles' as table_name, indexname, indexdef
FROM pg_indexes 
WHERE tablename = 'profiles' 
  AND indexname LIKE 'idx_%'
ORDER BY indexname;

-- Résumé des index créés
SELECT 
  tablename,
  COUNT(*) as index_count
FROM pg_indexes 
WHERE tablename IN ('user_posts', 'user_post_likes', 'user_post_comments', 'user_post_favorites', 'profiles')
  AND indexname LIKE 'idx_%'
GROUP BY tablename
ORDER BY tablename; 