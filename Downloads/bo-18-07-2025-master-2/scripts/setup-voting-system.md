# 🗳️ Configuration du Système de Vote

## 📋 Prérequis

### 1. Variables d'environnement Supabase

Créez un fichier `.env` à la racine du projet avec :

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

**Où trouver ces valeurs :**
1. Allez sur [supabase.com](https://supabase.com)
2. Connectez-vous à votre projet
3. Allez dans **Settings** > **API**
4. Copiez l'URL et la clé anon

### 2. Structure de la base de données

Le système nécessite deux tables dans Supabase :

#### Table `players`
```sql
CREATE TABLE players (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  position TEXT,
  club TEXT,
  photo TEXT,
  votes INTEGER DEFAULT 0,
  country TEXT,
  age INTEGER,
  ranking INTEGER,
  trend TEXT,
  stats JSONB,
  reason TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### Table `user_votes`
```sql
CREATE TABLE user_votes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id UUID REFERENCES players(id) ON DELETE CASCADE,
  player_name TEXT NOT NULL,
  user_id UUID, -- NULL pour les votes anonymes
  session_id TEXT, -- Pour les votes anonymes
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(player_id, user_id),
  UNIQUE(player_id, session_id)
);
```

## 🧪 Tests

### Test de vérification
```bash
npm run verify-real-time-voting
```

### Test du système complet
```bash
npm run test-voting-system
```

## 🎯 Fonctionnalités

### ✅ Vote unique par utilisateur
- **Utilisateurs connectés** : Vérification par `user_id`
- **Utilisateurs anonymes** : Vérification par `session_id`

### ✅ Synchronisation temps réel
- **Supabase** : Stockage et synchronisation des votes
- **Interface** : Mise à jour automatique des compteurs
- **Pages** : Home et Ranking synchronisées

### ✅ Interface utilisateur
- **Modal de vote** : Bouton "Voter pour [Joueur]"
- **Cartes joueurs** : Affichage du compteur de votes
- **Page Ranking** : Onglet "Communauté" avec les votes

### ✅ Notifications
- **Succès** : "Vote enregistré !"
- **Erreur** : "Vous avez déjà voté pour ce joueur"
- **Mise à jour** : "Le classement a été mis à jour"

## 🔧 Utilisation

### 1. Voter pour un joueur
1. Cliquez sur une carte joueur ou allez sur la page Ranking
2. Cliquez sur "Voir fiche" pour ouvrir le modal
3. Cliquez sur "Voter pour [Joueur]"
4. Le vote est enregistré et les compteurs se mettent à jour

### 2. Voir les résultats
- **Page Home** : Top 5 des joueurs avec compteurs
- **Page Ranking** : Onglet "Communauté" avec classement complet
- **Cartes joueurs** : Compteur de votes en temps réel

### 3. Vérifier les votes
- **Base de données** : Table `user_votes` pour l'historique
- **Statistiques** : Table `players` avec compteurs mis à jour

## 🚀 Déploiement

1. Configurez les variables d'environnement
2. Créez les tables dans Supabase
3. Testez le système avec les scripts
4. Déployez l'application

## 📊 Monitoring

- **Votes par joueur** : `SELECT name, votes FROM players ORDER BY votes DESC`
- **Votes récents** : `SELECT player_name, created_at FROM user_votes ORDER BY created_at DESC`
- **Votes par session** : `SELECT session_id, COUNT(*) FROM user_votes GROUP BY session_id` 