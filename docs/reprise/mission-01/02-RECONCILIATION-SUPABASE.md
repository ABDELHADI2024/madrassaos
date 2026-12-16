# Mission 01 — Réconciliation Supabase DEV

## Cible confirmée
Projet `jnqxiggbzpbrbuydvlwf` (`https://jnqxiggbzpbrbuydvlwf.supabase.co`), référencé dans les workflows. Ancien projet `zgdjnaycsydohikejskk` absent des références actives inspectées.

## Preuves obtenues (lecture seule, clé publishable/anon publique des workflows)
- `GET /auth/v1/health` → **200** (GoTrue v2.199.0) : projet DEV joignable.
- `GET /rest/v1/profiles?select=id&limit=1` (anon) → **401 code 42501** (privilège refusé) : pas de fuite anon sur profiles.
- `GET /rest/v1/schools?select=id&limit=1` (anon) → **401 code 42501** : idem.

## BLOCKED (identifiants insuffisants, aucun contournement tenté)
- Registre `supabase_migrations.schema_migrations`, inventaire réel (tables/RLS/DEFINER actifs), comptes de recette, privilèges webhook effectifs : **nécessitent** un accès DB/patron ou service_role **local** (jamais à coller en conversation ni commit). Aucune variable Supabase n'est présente dans l'environnement local M01.
- Action indispensable du propriétaire : connecter Supabase CLI localement (`supabase link --project-ref jnqxiggbzpbrbuydvlwf`) ou fournir un accès lecture seule local, puis relancer M01-D/E/F.
- Migrations locales : 164 (inchangées). Divergences registre : **non déterminées** (BLOCKED, pas supposées).
- Aucune migration préparée/appliquée en M01-E faute d'anomalie P0 prouvée distant — les hypothèses M00-A04 restent à prouver avec accès.

## Comptes de recette
Non vérifiables sans accès authentifié. Comptes historiques à vérifier dès accès : directeur/comptable/prof/parent/eleve@alamal-demo.ma (+ Super Admin, responsable groupe à confirmer). Aucun compte créé.
