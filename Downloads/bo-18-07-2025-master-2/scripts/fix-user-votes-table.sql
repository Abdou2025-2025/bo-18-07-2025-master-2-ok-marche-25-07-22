-- Script pour corriger la table user_votes et ajouter la colonne session_id
-- À exécuter dans l'éditeur SQL de Supabase

-- 1. Ajouter la colonne session_id si elle n'existe pas
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'user_votes' 
        AND column_name = 'session_id'
    ) THEN
        ALTER TABLE user_votes ADD COLUMN session_id TEXT;
        RAISE NOTICE 'Colonne session_id ajoutée à la table user_votes';
    ELSE
        RAISE NOTICE 'La colonne session_id existe déjà';
    END IF;
END $$;

-- 2. Créer un index sur session_id pour les performances
CREATE INDEX IF NOT EXISTS idx_user_votes_session_id ON user_votes(session_id);

-- 3. Créer un index composite pour les votes anonymes
CREATE INDEX IF NOT EXISTS idx_user_votes_session_player ON user_votes(session_id, player_id);

-- 4. Créer un index composite pour les votes utilisateurs
CREATE INDEX IF NOT EXISTS idx_user_votes_user_player ON user_votes(user_id, player_id);

-- 5. Ajouter une contrainte pour s'assurer qu'un utilisateur ou session ne vote qu'une fois par joueur
-- Pour les utilisateurs connectés
CREATE UNIQUE INDEX IF NOT EXISTS idx_unique_user_vote ON user_votes(user_id, player_id) 
WHERE user_id IS NOT NULL;

-- Pour les utilisateurs anonymes
CREATE UNIQUE INDEX IF NOT EXISTS idx_unique_session_vote ON user_votes(session_id, player_id) 
WHERE session_id IS NOT NULL;

-- 6. Vérifier la structure finale
SELECT 
    column_name, 
    data_type, 
    is_nullable,
    column_default
FROM information_schema.columns 
WHERE table_name = 'user_votes' 
ORDER BY ordinal_position;

-- 7. Afficher les contraintes
SELECT 
    conname as constraint_name,
    contype as constraint_type,
    pg_get_constraintdef(oid) as constraint_definition
FROM pg_constraint 
WHERE conrelid = 'user_votes'::regclass; 