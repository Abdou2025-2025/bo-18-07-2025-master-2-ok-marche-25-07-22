-- Script pour créer les clés étrangères manquantes
-- À exécuter dans l'éditeur SQL de Supabase

-- 1. Vérifier si les clés étrangères existent déjà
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

-- 2. Créer les clés étrangères manquantes (si elles n'existent pas)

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
  END IF;
END $$;

-- 3. Vérifier les clés étrangères après création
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

-- 4. Message de confirmation
SELECT 'Clés étrangères vérifiées et créées si nécessaire!' as status; 