-- Script pour nettoyer les données orphelines avant de créer les clés étrangères
-- À exécuter dans l'éditeur SQL de Supabase

-- 1. Vérifier les données orphelines dans user_post_likes
SELECT 
  'user_post_likes' as table_name,
  COUNT(*) as orphaned_count
FROM user_post_likes upl
LEFT JOIN user_posts up ON upl.post_id = up.id
WHERE up.id IS NULL;

-- 2. Vérifier les données orphelines dans user_post_comments
SELECT 
  'user_post_comments' as table_name,
  COUNT(*) as orphaned_count
FROM user_post_comments upc
LEFT JOIN user_posts up ON upc.post_id = up.id
WHERE up.id IS NULL;

-- 3. Vérifier les données orphelines dans user_post_favorites
SELECT 
  'user_post_favorites' as table_name,
  COUNT(*) as orphaned_count
FROM user_post_favorites upf
LEFT JOIN user_posts up ON upf.post_id = up.id
WHERE up.id IS NULL;

-- 4. Vérifier les données orphelines dans user_posts (user_id inexistant)
SELECT 
  'user_posts' as table_name,
  COUNT(*) as orphaned_count
FROM user_posts up
LEFT JOIN profiles p ON up.user_id = p.id
WHERE p.id IS NULL;

-- 5. Nettoyer les données orphelines

-- Supprimer les likes orphelins
DELETE FROM user_post_likes 
WHERE post_id NOT IN (SELECT id FROM user_posts);

-- Supprimer les commentaires orphelins
DELETE FROM user_post_comments 
WHERE post_id NOT IN (SELECT id FROM user_posts);

-- Supprimer les favoris orphelins
DELETE FROM user_post_favorites 
WHERE post_id NOT IN (SELECT id FROM user_posts);

-- Supprimer les posts avec user_id inexistant (optionnel - à utiliser avec précaution)
-- DELETE FROM user_posts 
-- WHERE user_id NOT IN (SELECT id FROM profiles);

-- 6. Vérifier les données orphelines après nettoyage
SELECT 
  'user_post_likes' as table_name,
  COUNT(*) as remaining_orphaned
FROM user_post_likes upl
LEFT JOIN user_posts up ON upl.post_id = up.id
WHERE up.id IS NULL;

SELECT 
  'user_post_comments' as table_name,
  COUNT(*) as remaining_orphaned
FROM user_post_comments upc
LEFT JOIN user_posts up ON upc.post_id = up.id
WHERE up.id IS NULL;

SELECT 
  'user_post_favorites' as table_name,
  COUNT(*) as remaining_orphaned
FROM user_post_favorites upf
LEFT JOIN user_posts up ON upf.post_id = up.id
WHERE up.id IS NULL;

-- 7. Message de confirmation
SELECT 'Nettoyage des données orphelines terminé!' as status; 