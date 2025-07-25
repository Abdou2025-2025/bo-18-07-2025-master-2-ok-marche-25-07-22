-- Migration pour désactiver temporairement les politiques RLS sur la table players
-- Date: 2025-07-20

-- 1. Désactiver RLS sur la table players
ALTER TABLE players DISABLE ROW LEVEL SECURITY;

-- 2. Supprimer toutes les politiques existantes (optionnel)
DROP POLICY IF EXISTS "Enable read access for all users" ON players;
DROP POLICY IF EXISTS "Enable insert for authenticated users only" ON players;
DROP POLICY IF EXISTS "Enable update for users based on user_id" ON players;
DROP POLICY IF EXISTS "Enable delete for users based on user_id" ON players;

-- 3. Créer une politique simple pour permettre toutes les opérations
CREATE POLICY "Allow all operations on players" ON players
    FOR ALL
    USING (true)
    WITH CHECK (true);

-- 4. Commentaire pour documenter
COMMENT ON TABLE players IS 'RLS désactivé temporairement pour permettre l''insertion des nouveaux joueurs'; 