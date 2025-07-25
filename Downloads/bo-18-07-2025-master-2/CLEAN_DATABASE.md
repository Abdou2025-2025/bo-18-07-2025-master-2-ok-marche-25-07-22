# 🧹 Guide de nettoyage de la base de données Supabase

## Problème
Les anciens joueurs s'affichent encore dans la table `players` de Supabase.

## Solutions

### Option 1 : Script automatique (Recommandé)

1. **Configurer les variables d'environnement** :
   ```bash
   # Créer ou modifier le fichier .env.local
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

2. **Exécuter le script de nettoyage** :
   ```bash
   npm run clean-and-update
   ```

   Ce script va :
   - ✅ Supprimer tous les joueurs existants
   - ✅ Ajouter les 20 nouveaux joueurs avec leurs statistiques
   - ✅ Afficher un résumé de l'opération

### Option 2 : Correction RLS + Migration SQL (Recommandé si Option 1 échoue)

1. **Via l'interface Supabase** :
   - Allez dans votre dashboard Supabase
   - Ouvrez l'éditeur SQL
   - Copiez et exécutez le contenu de : `scripts/fix-rls-and-clean.sql`

2. **Via Supabase CLI** :
   ```bash
   supabase db push
   ```

3. **Puis exécuter le script de mise à jour** :
   ```bash
   npm run clean-and-update
   ```

### Option 3 : Nettoyage manuel via l'interface

1. **Accéder à la table** :
   - Dashboard Supabase → Table Editor → players

2. **Supprimer les données** :
   - Sélectionner tous les enregistrements
   - Cliquer sur "Delete"

3. **Ajouter les nouveaux joueurs** :
   - Utiliser le script : `npm run update-players`

## Vérification

Après le nettoyage, vérifiez que :

1. **La table est vide** ou contient seulement les nouveaux joueurs
2. **L'application affiche** les bonnes données
3. **Les images se chargent** correctement

## Données des nouveaux joueurs

Les 20 joueurs ajoutés incluent :
- Ousmane Dembele (PSG) - 35 buts, 16 passes
- Lamine Yamal (Barcelona) - 18 buts, 25 passes
- Raphinha (Barcelona) - 34 buts, 25 passes
- Mohamed Salah (Liverpool) - 34 buts, 23 passes
- Kylian Mbappé (Real Madrid) - 43 buts, 12 passes
- Et 15 autres joueurs avec leurs statistiques complètes

## En cas de problème

### Erreur de connexion
```bash
❌ Configuration Supabase manquante !
📝 Créez un fichier .env.local avec :
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### Erreur de permissions RLS
```bash
❌ new row violates row-level security policy for table "players"
```

**Solution** :
1. Exécutez le script SQL : `scripts/fix-rls-and-clean.sql` dans l'éditeur Supabase
2. Ou désactivez RLS manuellement dans l'interface Supabase
3. Puis relancez : `npm run clean-and-update`

### Erreur de structure
- Exécutez d'abord : `supabase/migrations/20250720050002_add_player_fields.sql`
- Puis : `supabase/migrations/20250720050003_clean_players_table.sql`

## Commandes utiles

```bash
# Nettoyer et mettre à jour
npm run clean-and-update

# Mettre à jour seulement (sans nettoyer)
npm run update-players

# Générer les données locales
npm run generate-players

# Vérifier la configuration
node -e "console.log('URL:', process.env.VITE_SUPABASE_URL); console.log('KEY:', process.env.VITE_SUPABASE_ANON_KEY?.slice(0, 10) + '...');"
```

## Support

Si vous rencontrez des problèmes :
1. Vérifiez les logs de la console
2. Vérifiez la configuration Supabase
3. Vérifiez les permissions de la base de données
4. Consultez la documentation Supabase 