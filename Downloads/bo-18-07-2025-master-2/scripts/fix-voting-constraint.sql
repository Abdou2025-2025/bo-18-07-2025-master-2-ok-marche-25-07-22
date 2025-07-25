-- Script pour corriger temporairement la contrainte de clé étrangère

-- 1. Supprimer la contrainte de clé étrangère existante
ALTER TABLE user_votes DROP CONSTRAINT IF EXISTS user_votes_user_id_fkey;

-- 2. Recréer la contrainte avec ON DELETE SET NULL pour permettre les votes anonymes
ALTER TABLE user_votes ADD CONSTRAINT user_votes_user_id_fkey 
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL;

-- 3. Modifier la colonne user_id pour permettre NULL
ALTER TABLE user_votes ALTER COLUMN user_id DROP NOT NULL;

-- 4. Ajouter un commentaire pour expliquer
COMMENT ON COLUMN user_votes.user_id IS 'ID de l''utilisateur. NULL pour les votes anonymes.';

-- 5. Vérification
SELECT 'Contrainte de clé étrangère corrigée!' as status; 