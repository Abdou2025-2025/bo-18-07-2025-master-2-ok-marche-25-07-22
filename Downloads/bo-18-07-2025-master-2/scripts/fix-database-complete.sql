-- Script complet pour corriger la base de données
-- À exécuter dans l'éditeur SQL de Supabase

-- 1. Vérifier l'état initial
SELECT '=== ÉTAT INITIAL ===' as step;

SELECT 
  'user_post_likes' as table_name,
  COUNT(*) as orphaned_count
FROM user_post_likes upl
LEFT JOIN user_posts up ON upl.post_id = up.id
WHERE up.id IS NULL;

SELECT 
  'user_post_comments' as table_name,
  COUNT(*) as orphaned_count
FROM user_post_comments upc
LEFT JOIN user_posts up ON upc.post_id = up.id
WHERE up.id IS NULL;

SELECT 
  'user_post_favorites' as table_name,
  COUNT(*) as orphaned_count
FROM user_post_favorites upf
LEFT JOIN user_posts up ON upf.post_id = up.id
WHERE up.id IS NULL;

-- 2. Nettoyer les données orphelines
SELECT '=== NETTOYAGE DES DONNÉES ORPHELINES ===' as step;

-- Supprimer les likes orphelins
DELETE FROM user_post_likes 
WHERE post_id NOT IN (SELECT id FROM user_posts);

-- Supprimer les commentaires orphelins
DELETE FROM user_post_comments 
WHERE post_id NOT IN (SELECT id FROM user_posts);

-- Supprimer les favoris orphelins
DELETE FROM user_post_favorites 
WHERE post_id NOT IN (SELECT id FROM user_posts);

-- 3. Vérifier le nettoyage
SELECT '=== VÉRIFICATION APRÈS NETTOYAGE ===' as step;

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

-- 4. Créer les clés étrangères
SELECT '=== CRÉATION DES CLÉS ÉTRANGÈRES ===' as step;

-- Clé étrangère user_posts.user_id -> profiles.id
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'user_posts_user_id_fkey'
  ) THEN
    ALTER TABLE user_posts 
    ADD CONSTRAINT user_posts_user_id_fkey 
    FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE;
    RAISE NOTICE 'Clé étrangère user_posts_user_id_fkey créée';
  ELSE
    RAISE NOTICE 'Clé étrangère user_posts_user_id_fkey existe déjà';
  END IF;
END $$;

-- Clé étrangère user_post_likes.post_id -> user_posts.id
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'user_post_likes_post_id_fkey'
  ) THEN
    ALTER TABLE user_post_likes 
    ADD CONSTRAINT user_post_likes_post_id_fkey 
    FOREIGN KEY (post_id) REFERENCES user_posts(id) ON DELETE CASCADE;
    RAISE NOTICE 'Clé étrangère user_post_likes_post_id_fkey créée';
  ELSE
    RAISE NOTICE 'Clé étrangère user_post_likes_post_id_fkey existe déjà';
  END IF;
END $$;

-- Clé étrangère user_post_likes.user_id -> profiles.id
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'user_post_likes_user_id_fkey'
  ) THEN
    ALTER TABLE user_post_likes 
    ADD CONSTRAINT user_post_likes_user_id_fkey 
    FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE;
    RAISE NOTICE 'Clé étrangère user_post_likes_user_id_fkey créée';
  ELSE
    RAISE NOTICE 'Clé étrangère user_post_likes_user_id_fkey existe déjà';
  END IF;
END $$;

-- Clé étrangère user_post_comments.post_id -> user_posts.id
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'user_post_comments_post_id_fkey'
  ) THEN
    ALTER TABLE user_post_comments 
    ADD CONSTRAINT user_post_comments_post_id_fkey 
    FOREIGN KEY (post_id) REFERENCES user_posts(id) ON DELETE CASCADE;
    RAISE NOTICE 'Clé étrangère user_post_comments_post_id_fkey créée';
  ELSE
    RAISE NOTICE 'Clé étrangère user_post_comments_post_id_fkey existe déjà';
  END IF;
END $$;

-- Clé étrangère user_post_comments.user_id -> profiles.id
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'user_post_comments_user_id_fkey'
  ) THEN
    ALTER TABLE user_post_comments 
    ADD CONSTRAINT user_post_comments_user_id_fkey 
    FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE;
    RAISE NOTICE 'Clé étrangère user_post_comments_user_id_fkey créée';
  ELSE
    RAISE NOTICE 'Clé étrangère user_post_comments_user_id_fkey existe déjà';
  END IF;
END $$;

-- Clé étrangère user_post_favorites.post_id -> user_posts.id
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'user_post_favorites_post_id_fkey'
  ) THEN
    ALTER TABLE user_post_favorites 
    ADD CONSTRAINT user_post_favorites_post_id_fkey 
    FOREIGN KEY (post_id) REFERENCES user_posts(id) ON DELETE CASCADE;
    RAISE NOTICE 'Clé étrangère user_post_favorites_post_id_fkey créée';
  ELSE
    RAISE NOTICE 'Clé étrangère user_post_favorites_post_id_fkey existe déjà';
  END IF;
END $$;

-- Clé étrangère user_post_favorites.user_id -> profiles.id
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'user_post_favorites_user_id_fkey'
  ) THEN
    ALTER TABLE user_post_favorites 
    ADD CONSTRAINT user_post_favorites_user_id_fkey 
    FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE;
    RAISE NOTICE 'Clé étrangère user_post_favorites_user_id_fkey créée';
  ELSE
    RAISE NOTICE 'Clé étrangère user_post_favorites_user_id_fkey existe déjà';
  END IF;
END $$;

-- 5. Vérifier les clés étrangères créées
SELECT '=== VÉRIFICATION DES CLÉS ÉTRANGÈRES ===' as step;

SELECT 
  tc.table_name, 
  kcu.column_name, 
  ccu.table_name AS foreign_table_name,
  ccu.column_name AS foreign_column_name 
FROM information_schema.table_constraints AS tc 
JOIN information_schema.key_column_usage AS kcu
  ON tc.constraint_name = kcu.constraint_name
  AND tc.table_schema = kcu.table_schema
JOIN information_schema.constraint_column_usage AS ccu
  ON ccu.constraint_name = tc.constraint_name
  AND ccu.table_schema = tc.table_schema
WHERE tc.constraint_type = 'FOREIGN KEY' 
  AND tc.table_schema = 'public'
  AND tc.table_name IN ('user_posts', 'user_post_likes', 'user_post_comments', 'user_post_favorites')
ORDER BY tc.table_name, kcu.column_name;

-- 6. Message de confirmation
SELECT '=== CORRECTION TERMINÉE AVEC SUCCÈS! ===' as status; 