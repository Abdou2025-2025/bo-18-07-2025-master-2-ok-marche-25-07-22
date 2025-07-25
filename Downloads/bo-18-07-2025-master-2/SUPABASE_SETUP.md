# Configuration Supabase pour Ballon d'Or 2025

## 🚀 Guide de configuration

### 1. Créer un projet Supabase

1. Allez sur [supabase.com](https://supabase.com)
2. Créez un nouveau projet
3. Notez votre URL et votre clé API anonyme

### 2. Configuration des variables d'environnement

Créez un fichier `.env.local` à la racine du projet :

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3. Structure de la base de données

#### Table `players`

```sql
CREATE TABLE players (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT,
  position TEXT,
  club TEXT,
  photo TEXT,
  votes INTEGER DEFAULT 0,
  country TEXT,
  age INTEGER,
  ranking INTEGER,
  trend TEXT,
  first_name TEXT,
  last_name TEXT,
  image_url TEXT,
  stats JSONB,
  reason TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### Table `user_votes`

```sql
CREATE TABLE user_votes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  player_id TEXT NOT NULL,
  player_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 4. Ajouter les joueurs

#### Option A : Via le script automatique

```bash
# 1. Configurer les variables d'environnement
# 2. Exécuter la migration
supabase db push

# 3. Mettre à jour les données des joueurs
npm run update-players
```

#### Option B : Manuellement via l'interface Supabase

1. Allez dans votre dashboard Supabase
2. Ouvrez l'éditeur SQL
3. Exécutez la migration : `supabase/migrations/20250720050002_add_player_fields.sql`
4. Ajoutez les joueurs via l'interface ou via SQL

### 5. Données des joueurs à ajouter

Voici les 22 joueurs avec leurs données complètes :

```json
[
  {
    "id": "ousmane-dembele-2025",
    "first_name": "Ousmane",
    "last_name": "Dembele",
    "name": "Ousmane Dembele",
    "position": "Attaquant",
    "club": "PSG",
    "image_url": "https://img.a.transfermarkt.technology/portrait/big/288230-1684148641.jpg?lm=1",
    "photo": "https://img.a.transfermarkt.technology/portrait/big/288230-1684148641.jpg?lm=1",
    "stats": {
      "goals": 35,
      "assists": 16,
      "matches": 45,
      "rating": 8.2
    },
    "reason": "Top Mercato highlighted that Dembele scored 35 goals and 16 assists across competitions, making him standout for PSG and Club World Cup, topping rankings with 155 points.",
    "votes": 0
  }
  // ... autres joueurs
]
```

### 6. Vérification

1. Démarrez l'application : `npm run dev`
2. Vérifiez que les joueurs apparaissent dans :
   - Page MyTop
   - Page Ranking
   - Modals de détails des joueurs

### 7. Fonctionnalités disponibles

- ✅ Affichage des joueurs avec leurs statistiques
- ✅ Images haute qualité depuis Transfermarkt
- ✅ Raisons détaillées pour chaque joueur
- ✅ Système de votes
- ✅ Classements en temps réel
- ✅ Interface responsive

### 8. Dépannage

#### Erreur de connexion Supabase
- Vérifiez vos variables d'environnement
- Assurez-vous que votre projet Supabase est actif

#### Joueurs non visibles
- Vérifiez que la table `players` existe
- Vérifiez que les données ont été insérées correctement
- Consultez les logs de la console pour les erreurs

#### Images non chargées
- Vérifiez que les URLs des images sont accessibles
- Certaines images peuvent nécessiter des permissions CORS

### 9. Prochaines étapes

1. Configurer l'authentification Supabase
2. Ajouter des politiques RLS (Row Level Security)
3. Implémenter le système de votes en temps réel
4. Ajouter des notifications push

---

## 📞 Support

Si vous rencontrez des problèmes :
1. Vérifiez la documentation Supabase
2. Consultez les logs de la console
3. Vérifiez que toutes les migrations ont été appliquées 