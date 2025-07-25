-- Script simple pour corriger la contrainte user_id

-- 1. Supprimer la contrainte NOT NULL sur user_id
ALTER TABLE user_votes ALTER COLUMN user_id DROP NOT NULL;

-- 2. Vérification
SELECT 'Contrainte user_id corrigée!' as status;
SELECT column_name, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'user_votes' AND column_name = 'user_id'; 