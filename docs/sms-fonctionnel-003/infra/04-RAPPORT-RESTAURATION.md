# 04 — Rapport de restauration (SF003-L02)

## Restauration réellement exécutée (clôture L02)
Méthode alternative retenue après l'échec Docker : **PostgreSQL embarqué** (`embedded-postgres` npm, binaires Windows x64, PostgreSQL 19.0), cluster local jetable sur le port 55433, hors DEV et hors production. Étapes réelles :
1. `initdb` + démarrage du cluster (aucun Docker requis).
2. Application du snapshot de schéma du dépôt `supabase/live-baseline/restore-dev-v2.sql` après adaptations **documentées et limitées au test** : retrait de l'extension `vector` absente du cluster embarqué (type `vector(n)` → `text` dans le seul script de test), création des schémas/rôles/fonctions factices Supabase (`auth.uid()`, `storage.foldername()`, rôles `authenticated/anon/service_role`, tables factices `auth.users`/`storage.buckets`/`storage.objects`).
3. **Résultat schéma : 87 tables, 82 fonctions, 236 politiques RLS** créées sans erreur finale.
4. **Résultat données** : les lignes `schools` de la sauvegarde DEV (export JSON) ont été chargées dans le schéma restauré après création de profils factices locaux pour satisfaire la FK `schools_owner_user_id_fkey` → **3 écoles insérées** ; la 4e échoue sur `schools_group_id_fkey` (le groupe doit être restauré avant les écoles — ordre de restauration à retenir, documenté en 03).

## Limites (distinction imposée par la mission)
- Le snapshot restauré est celui de la **baseline du dépôt (87 tables)**, pas le schéma DEV actuel complet (138 tables, 259 fonctions, 451 politiques dans l'export catalogue). La restauration du schéma DEV complet reste à rejouer sur un dump natif à jour.
- Les données restaurées sont celles des `schools` de la sauvegarde DEV réelle ; les autres tables (138) n'ont pas été rechargées dans ce test.
- Temps mesuré : restauration schéma quasi immédiate (script unique), rechargement données écoles en quelques secondes sur données de démonstration.

## Verdict
**PASS partiel et borné** : la procédure de restauration isolée est prouvée (moteur, ordre FK, limites d'extensions/stubs), pas la restauration complète de la DEV actuelle. Aucune restauration n'a été tentée sur `jnqxiggbzpbrbuydvlwf`.

## Pour débloquer (historique — résolu par l'option PostgreSQL embarqué ci-dessus)
1. Installer Docker Desktop (ou Podman) sur la machine d'audit → `supabase db dump --linked` natif + restauration locale `postgres:15` puis rejeu des exports JSON. Coût : nul.
2. Ou autoriser la création d'un projet Supabase jetable (plan gratuit de l'organisation, à confirmer dans le tableau de bord) → restauration du schéma catalogue + données, smoke tests (connexion d'un compte de recette recréé, lecture école démo), puis suppression du projet jetable.
3. Ou vérifier le PITR/pack de sauvegarde du plan Supabase actuel (statut inconnu dans la documentation) — si le PITR est actif, il devient la voie de restauration principale et le présent export reste un filet manuel.

Tant que ce test n'a pas passé, **tout lot modifiant la base (L04+) reste conditionné à une sauvegarde fraîche du même type + plan de retour explicite** (voir 08).
