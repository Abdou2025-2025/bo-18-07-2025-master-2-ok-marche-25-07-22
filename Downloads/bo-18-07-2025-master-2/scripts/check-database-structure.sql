-- Script de vérification de la structure de la base de données
-- À exécuter dans l'éditeur SQL de Supabase

-- 1. Vérifier les tables existantes
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND table_name IN ('user_posts', 'profiles', 'user_post_likes', 'user_post_comments', 'user_post_favorites')
ORDER BY table_name;

-- 2. Vérifier les colonnes de chaque table
SELECT 
  table_name,
  column_name,
  data_type,
  is_nullable,
  column_default
FROM information_schema.columns 
WHERE table_schema = 'public' 
  AND table_name IN ('user_posts', 'profiles', 'user_post_likes', 'user_post_comments', 'user_post_favorites')
ORDER BY table_name, ordinal_position;

-- 3. Vérifier les clés étrangères existantes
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

-- 4. Vérifier les contraintes de clés primaires
SELECT 
  tc.table_name, 
  kcu.column_name
FROM information_schema.table_constraints AS tc 
JOIN information_schema.key_column_usage AS kcu
  ON tc.constraint_name = kcu.constraint_name
  AND tc.table_schema = kcu.table_schema
WHERE tc.constraint_type = 'PRIMARY KEY' 
  AND tc.table_schema = 'public'
  AND tc.table_name IN ('user_posts', 'profiles', 'user_post_likes', 'user_post_comments', 'user_post_favorites')
ORDER BY tc.table_name, kcu.column_name; 