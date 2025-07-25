# Guide de Dépannage - Optimisation des Performances

## 🚨 Erreurs Courantes et Solutions

### 1. **Erreur de Colonne Inexistante**

#### Erreur :
```
ERROR: 42703: column p.isadmin does not exist
HINT: Perhaps you meant to reference the column "p.is_admin".
```

#### Cause :
- Différence entre le nom de colonne en base (`is_admin`) et dans le code (`isAdmin`)
- Supabase utilise des noms de colonnes en snake_case

#### Solution :
1. **Vérifier les noms de colonnes** dans Supabase Dashboard
2. **Utiliser le script simplifié** : `scripts/optimize-database-performance-simple.sql`
3. **Corriger le code TypeScript** pour utiliser `is_admin` au lieu de `isAdmin`

### 2. **Erreur de Permissions**

#### Erreur :
```
ERROR: permission denied for table user_posts
```

#### Cause :
- Droits insuffisants pour créer des index
- RLS (Row Level Security) activé

#### Solution :
1. **Vérifier les permissions** dans Supabase Dashboard
2. **Désactiver temporairement RLS** si nécessaire
3. **Utiliser le service role** pour les opérations d'administration

### 3. **Erreur de Vue Matérialisée**

#### Erreur :
```
ERROR: materialized view "mv_posts_with_stats" already exists
```

#### Cause :
- La vue matérialisée existe déjà
- Conflit de noms

#### Solution :
1. **Supprimer la vue existante** :
```sql
DROP MATERIALIZED VIEW IF EXISTS mv_posts_with_stats;
```
2. **Utiliser le script simplifié** qui évite les vues matérialisées

### 4. **Erreur de Vue Système**

#### Erreur :
```
ERROR: 42703: column "tablename" does not exist
LINE 89: tablename,
```

#### Cause :
- Vue système `pg_indexes` non disponible ou structure différente
- Différences entre versions de PostgreSQL

#### Solution :
1. **Utiliser le script minimal** : `scripts/optimize-database-performance-minimal.sql`
2. **Vérifier les index séparément** avec `scripts/check-indexes.sql`
3. **Exécuter les commandes une par une** si nécessaire

### 5. **Erreur de Clé Étrangère**

#### Erreur :
```
ERROR: 23503: insert or update on table "user_post_likes" violates foreign key constraint "user_post_likes_post_id_fkey"
DETAIL: Key (post_id)=(f89f59ee-516c-4768-a768-31790f9a0963) is not present in table "user_posts".
```

#### Cause :
- Données orphelines dans les tables de relations
- Posts supprimés mais likes/commentaires/favoris conservés
- Tentative de créer des clés étrangères sur des données invalides

#### Solution :
1. **Utiliser le script complet** : `scripts/fix-database-complete.sql`
2. **Nettoyer les données orphelines** avant de créer les clés étrangères
3. **Vérifier l'intégrité** des données après nettoyage

### 6. **Erreur de TypeScript**

#### Erreur :
```
Property 'isAdmin' does not exist on type 'profiles'
```

#### Cause :
- Type généré automatiquement ne correspond pas à la base
- Différence entre camelCase et snake_case

#### Solution :
1. **Mettre à jour les types** dans `src/types/database.ts`
2. **Utiliser des assertions de type** temporaires
3. **Recréer les types** depuis Supabase

## 🔧 Scripts de Dépannage

### 1. **Vérifier la Structure de la Base**

```sql
-- Vérifier les colonnes de la table profiles
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'profiles'
ORDER BY ordinal_position;

-- Vérifier les colonnes de user_posts
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'user_posts'
ORDER BY ordinal_position;
```

### 2. **Nettoyer les Index Existants**

```sql
-- Supprimer tous les index personnalisés
DROP INDEX IF EXISTS idx_user_posts_created_at_desc;
DROP INDEX IF EXISTS idx_user_posts_user_id;
DROP INDEX IF EXISTS idx_user_post_likes_post_id;
DROP INDEX IF EXISTS idx_user_post_likes_user_id;
DROP INDEX IF EXISTS idx_user_post_likes_composite;
DROP INDEX IF EXISTS idx_user_post_comments_post_id;
DROP INDEX IF EXISTS idx_user_post_comments_user_id;
DROP INDEX IF EXISTS idx_user_post_comments_created_at;
DROP INDEX IF EXISTS idx_user_post_favorites_post_id;
DROP INDEX IF EXISTS idx_user_post_favorites_user_id;
DROP INDEX IF EXISTS idx_user_post_favorites_composite;
DROP INDEX IF EXISTS idx_profiles_id;
```

### 3. **Vérifier les Permissions**

```sql
-- Vérifier les permissions actuelles
SELECT 
  schemaname,
  tablename,
  tableowner,
  hasindexes,
  hasrules,
  hastriggers
FROM pg_tables 
WHERE tablename IN ('user_posts', 'user_post_likes', 'user_post_comments', 'user_post_favorites', 'profiles');
```

## 📋 Checklist de Déploiement

### Avant l'Exécution
- [ ] Sauvegarder la base de données
- [ ] Vérifier les permissions d'administrateur
- [ ] Tester sur un environnement de développement
- [ ] Vérifier la structure des tables

### Pendant l'Exécution
- [ ] Exécuter le script SQL par sections
- [ ] Vérifier chaque commande individuellement
- [ ] Surveiller les logs d'erreur
- [ ] Tester les requêtes après chaque index

### Après l'Exécution
- [ ] Vérifier que tous les index sont créés
- [ ] Tester les performances
- [ ] Valider les fonctionnalités de l'application
- [ ] Documenter les changements

## 🚀 Script d'Installation Sécurisé

```sql
-- Script d'installation sécurisé
BEGIN;

-- 1. Vérifier que les tables existent
DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'user_posts') THEN
    RAISE EXCEPTION 'Table user_posts does not exist';
  END IF;
  
  IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'profiles') THEN
    RAISE EXCEPTION 'Table profiles does not exist';
  END IF;
END $$;

-- 2. Créer les index de manière sécurisée
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_user_posts_created_at_desc 
ON user_posts (created_at DESC);

CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_user_posts_user_id 
ON user_posts (user_id);

-- 3. Vérifier que les index sont créés
SELECT indexname, indexdef 
FROM pg_indexes 
WHERE tablename = 'user_posts' 
AND indexname LIKE 'idx_%';

COMMIT;
```

## 📞 Support

### En Cas de Problème
1. **Vérifier les logs** dans Supabase Dashboard
2. **Tester les requêtes** individuellement
3. **Utiliser le script simplifié** si nécessaire
4. **Contacter le support** avec les logs d'erreur

### Ressources Utiles
- [Documentation Supabase](https://supabase.com/docs)
- [Guide PostgreSQL](https://www.postgresql.org/docs/)
- [Types TypeScript](https://supabase.com/docs/reference/javascript/generating-types) 