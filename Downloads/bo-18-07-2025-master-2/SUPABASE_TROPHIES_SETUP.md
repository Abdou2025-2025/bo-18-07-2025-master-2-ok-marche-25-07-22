# 🏆 Configuration des Trophées dans Supabase

## 📋 **Prérequis**

1. **Accès à Supabase** : Dashboard de votre projet
2. **Variables d'environnement** : `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY`
3. **Table `players`** : Doit exister dans votre base de données

## 🚀 **Étapes de Configuration**

### **Étape 1 : Ajouter la colonne trophies (SQL)**

1. **Ouvrir l'éditeur SQL** dans le dashboard Supabase
2. **Copier et exécuter** le contenu de `scripts/add-trophies-column-simple.sql` (version simplifiée sans index complexe)

```sql
-- Ajouter la colonne trophies
ALTER TABLE players 
ADD COLUMN IF NOT EXISTS trophies JSONB DEFAULT '{"club": [], "national": [], "total": 0}'::jsonb;
```

### **Étape 2 : Mettre à jour les données (Node.js)**

1. **Installer les dépendances** (si pas déjà fait) :
```bash
npm install @supabase/supabase-js dotenv
```

2. **Exécuter le script** :
```bash
node scripts/update-all-trophies.cjs
```

## 📊 **Structure des Données**

### **Format JSON des trophées**
```json
{
  "club": ["Ligue 1", "Coupe de France", "Ligue des Champions"],
  "national": ["UEFA Nations League 2025"],
  "total": 4
}
```

### **Trophées par Club**

#### **🏆 PSG (Quadruplé 2024-25)**
- **4 trophées** : Ligue 1, Coupe de France, Trophée des Champions, Ligue des Champions
- **Joueurs** : Ousmane Dembele, Khvicha Kvaratskhelia, Désiré Doué, Vitinha, Achraf Hakimi, Gianluigi Donnarumma, Fabián Ruiz
- **Nuno Mendes** : +1 trophée national (UEFA Nations League 2025) = **5 trophées**

#### **🏆 Chelsea**
- **2 trophées** : UEFA Conference League, FIFA Club World Cup 2025
- **Joueurs** : Cole Palmer, João Pedro

#### **🏆 Bayern Munich**
- **1 trophée** : Bundesliga 2024-25
- **Joueurs** : Harry Kane, Eric Dier, Joshua Kimmich, Kim Min-jae, Jamal Musiala

#### **🏆 Liverpool**
- **1 trophée** : Premier League 2024-25
- **Joueurs** : Mohamed Salah, Virgil van Dijk, Alisson Becker

#### **🏆 Autres Bundesliga**
- **1 trophée** : Bundesliga 2024-25
- **Joueurs** : Serhou Guirassy, Maximilian Mittelstädt, Waldemar Anton, Omar Marmoush, Nico Schlotterbeck

## 🔧 **Vérification**

### **Requête de vérification**
```sql
-- Voir tous les joueurs avec trophées
SELECT name, club, trophies 
FROM players 
WHERE trophies->>'total' != '0' 
ORDER BY (trophies->>'total')::int DESC, name;

-- Statistiques
SELECT 
  COUNT(*) as total_players,
  COUNT(CASE WHEN (trophies->>'total')::int > 0 THEN 1 END) as players_with_trophies,
  AVG((trophies->>'total')::int) as avg_trophies_per_player,
  MAX((trophies->>'total')::int) as max_trophies
FROM players;
```

## 🎯 **Résultat Attendu**

Après configuration, l'application devrait :
- ✅ **Afficher les trophées** dans les cartes PlayerCard
- ✅ **Afficher les trophées** dans le modal de détails
- ✅ **Afficher les badges** dans le podium Ranking
- ✅ **Utiliser les données Supabase** au lieu du fallback local

## 🚨 **Dépannage**

### **Erreur 400 (Bad Request)**
- Vérifier que la table `players` existe
- Vérifier que la colonne `trophies` a été ajoutée
- Vérifier les permissions RLS

### **Erreur de connexion**
- Vérifier les variables d'environnement
- Vérifier l'URL et la clé Supabase
- Vérifier la connectivité réseau

### **Données manquantes**
- Exécuter le script de mise à jour
- Vérifier les logs d'erreur
- Contrôler les données dans le dashboard Supabase

## 📝 **Notes**

- Les données locales restent disponibles en fallback
- L'application fonctionne avec ou sans Supabase
- Les trophées sont basés sur la saison 2024-2025
- Nuno Mendes est le seul joueur avec un trophée national (Portugal) 