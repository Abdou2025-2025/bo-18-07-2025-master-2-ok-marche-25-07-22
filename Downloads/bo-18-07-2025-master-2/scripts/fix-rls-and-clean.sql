-- Script SQL pour corriger les problèmes RLS et nettoyer la table players
-- À exécuter dans l'éditeur SQL de Supabase

-- 1. Désactiver RLS sur la table players
ALTER TABLE players DISABLE ROW LEVEL SECURITY;

-- 2. Supprimer toutes les politiques existantes
DROP POLICY IF EXISTS "Enable read access for all users" ON players;
DROP POLICY IF EXISTS "Enable insert for authenticated users only" ON players;
DROP POLICY IF EXISTS "Enable update for users based on user_id" ON players;
DROP POLICY IF EXISTS "Enable delete for users based on user_id" ON players;
DROP POLICY IF EXISTS "Allow all operations on players" ON players;

-- 3. Créer une politique simple pour permettre toutes les opérations
CREATE POLICY "Allow all operations on players" ON players
    FOR ALL
    USING (true)
    WITH CHECK (true);

-- 4. Supprimer tous les joueurs existants
DELETE FROM players;

-- 5. Vérifier que la table est vide
SELECT COUNT(*) as remaining_players FROM players;

-- 6. Commentaire pour documenter
COMMENT ON TABLE players IS 'Table nettoyée et RLS corrigé le 2025-07-20';

-- 7. Afficher un message de confirmation
SELECT 'Table players nettoyée et RLS corrigé avec succès!' as status; 