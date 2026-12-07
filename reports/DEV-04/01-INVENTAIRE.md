# DEV-04 — Inventaire du schéma source (SMS PRO)

## Contexte
- Dépôt : `ABDELHADI2024/madrassaos`
- Branche source : `dev/kilo/chantier-01-cto-04` (commit `7ca67a63a43169d70ce6383606411d4e2d491991`)
- Branche de baseline : `dev/supabase-schema-baseline`
- Projet Supabase source déclaré : `schools` (référence `zgdjnaycsydohikejskk`)
- Projet Supabase destination déclaré : `sms-pro-dev` (référence `jnqxiggbzpbrbuydvlwf`)

## Inventaire des migrations (fichiers Git)
47 fichiers de migration dans `supabase/migrations/`, de `20260831132818` à `20261201180000`. Inventaire complet dans `supabase/baseline/migration-manifest.json`.

Répartition par typologie (détectée par analyse statique des migrations) :
- `schema` : création/altération de tables, colonnes, contraintes, index
- `security` : activation RLS, politiques RLS, fonctions sécurisées
- `storage` : buckets et politiques `storage.objects`

## Inventaire déclaré par le CTO (non vérifiable indépendamment)
Le CTO déclare, pour le projet source `schools` :
- 87 tables publiques
- 163 fonctions
- 236 politiques RLS publiques
- 190 index
- 16 types ENUM
- 2 séquences
- 5 triggers publics
- 9 politiques Storage
- 8 extensions PostgreSQL

**Mise en garde :** cet inventaire provient du constat CTO et n'a pas pu être recoupé contre une base vivante, car aucun outil CLI PostgreSQL / Supabase n'est disponible et aucun identifiant de connexion n'a été fourni. Il est repris tel quel à titre déclaratif.

## Stockage (buckets et politiques)
Identifiés dans les migrations (fichiers vérifiés localement) :
- `madrassaos-branding` (public, logos, 2 Mo, png/jpeg/webp) — `20261022181326`
- `school-documents` (privé, 20 Mo, pdf/images/docx) — `20261129171223`
- `massar-imports` (privé, 10 Mo, csv/xls/xlsx) — `20261129171223`

Politiques `storage.objects` :
- `v3_branding_upload`
- `v3_school_docs_read`
- `v3_school_docs_write`
- `v3_massar_imports_access`
- `v3_legacy_assets_insert_guard`
- `v3_legacy_assets_update_guard`

Détail dans `supabase/baseline/storage.sql`.

## Limites de l'inventaire
- Aucun schéma initial (migration 0000) n'est présent dans le dépôt ; la première migration modifie des tables présumées préexistantes.
- L'inventaire déclaratif du CTO (87 tables, 163 fonctions, etc.) n'est pas vérifiable sans accès à la base source.
- Aucune donnée, aucun utilisateur Auth, aucun secret n'a été collecté.
