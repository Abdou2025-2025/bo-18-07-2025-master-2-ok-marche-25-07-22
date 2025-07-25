-- Script pour configurer le système de vote complet (version corrigée)

-- 1. Créer la table users si elle n'existe pas
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Créer la table user_votes si elle n'existe pas
CREATE TABLE IF NOT EXISTS user_votes (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  player_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, player_id) -- Empêcher les votes multiples du même utilisateur
);

-- 3. Ajouter un utilisateur de test
INSERT INTO users (id, email, name) 
VALUES (
  '11111111-1111-1111-1111-111111111111',
  'test@example.com',
  'Utilisateur Test'
) ON CONFLICT (id) DO NOTHING;

-- 4. Index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_user_votes_user_id ON user_votes(user_id);
CREATE INDEX IF NOT EXISTS idx_user_votes_player_id ON user_votes(player_id);
CREATE INDEX IF NOT EXISTS idx_user_votes_created_at ON user_votes(created_at);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- 5. RLS (Row Level Security)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_votes ENABLE ROW LEVEL SECURITY;

-- 6. Supprimer les politiques existantes pour users (si elles existent)
DROP POLICY IF EXISTS "Allow read access to users" ON users;
DROP POLICY IF EXISTS "Allow insert access to users" ON users;
DROP POLICY IF EXISTS "Allow update access to users" ON users;

-- 7. Créer les nouvelles politiques pour users
CREATE POLICY "Allow read access to users" ON users
  FOR SELECT USING (true);

CREATE POLICY "Allow insert access to users" ON users
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow update access to users" ON users
  FOR UPDATE USING (true);

-- 8. Supprimer les politiques existantes pour user_votes (si elles existent)
DROP POLICY IF EXISTS "Allow read access to user_votes" ON user_votes;
DROP POLICY IF EXISTS "Allow insert access to user_votes" ON user_votes;
DROP POLICY IF EXISTS "Allow update access to user_votes" ON user_votes;
DROP POLICY IF EXISTS "Allow delete access to user_votes" ON user_votes;

-- 9. Créer les nouvelles politiques pour user_votes
CREATE POLICY "Allow read access to user_votes" ON user_votes
  FOR SELECT USING (true);

CREATE POLICY "Allow insert access to user_votes" ON user_votes
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow update access to user_votes" ON user_votes
  FOR UPDATE USING (true);

CREATE POLICY "Allow delete access to user_votes" ON user_votes
  FOR DELETE USING (true);

-- 10. Fonction pour mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- 11. Supprimer les triggers existants (si ils existent)
DROP TRIGGER IF EXISTS update_users_updated_at ON users;
DROP TRIGGER IF EXISTS update_user_votes_updated_at ON user_votes;

-- 12. Créer les nouveaux triggers pour updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_votes_updated_at BEFORE UPDATE ON user_votes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 13. Vérification
SELECT 'Système de vote configuré avec succès!' as status;
SELECT COUNT(*) as users_count FROM users;
SELECT COUNT(*) as votes_count FROM user_votes; 