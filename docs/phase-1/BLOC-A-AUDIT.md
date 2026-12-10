# BLOC A - Audit initial et reconciliation

## Git

- Depot: `https://github.com/ABDELHADI2024/madrassaos`
- Branche Phase 1: `fix/phase-1-functional-stabilization`
- Reference HEAD vérifiée: `03a5bf376b02fd81aa0b9839239e416b2a6cc751`
- Commit officiel: `8a2573bb9f1821aaab4563fa044e02019bae3efc`
- Ascendance vérifiée: `8a2573b` est ancêtre de la branche Phase 1.
- Ancêtre commun avec `origin/main`: `8a2573b`.
- Aucun merge de `feat/lot-07-pedagogy` dans la branche Phase 1.

## Isolation LOT-07

Le travail Lot 07 reste sur sa branche distante séparée. Aucun fichier de
pédagogie Lot 07 n'a été transféré dans cette branche. Les commits publiés
Lot 07 ne sont ni modifiés ni réécrits.

## Fichiers obligatoires

Les fichiers suivants étaient absents mais obligatoires dans le workflow
Phase 1; ils ont été reconstruits comme preuves contrôlées:

- `supabase/tests/rbac_matrix/03_profile_select_boundaries.sql`
- `supabase/tests/sec_eleve_functional/c01_c03_functional.sql`

La reconstruction est séparée de toute modification du LOT-07.

## Projet Supabase

- Projet DEV autorisé: `jnqxiggbzpbrbuydvlwf`
- URL DEV: `https://jnqxiggbzpbrbuydvlwf.supabase.co`
- Aucun script de validation ne doit cibler `zgdjnaycsydohikejskk`.
- Les anciens scripts historiques ont été sécurisés pour refuser toute autre URL.
- Aucune migration pédagogique ni migration Phase 1 n'a été appliquée pendant
  cet audit.

## Preuves locales

- `pnpm typecheck`: PASS
- `pnpm --filter @sms-pro/web lint`: PASS avec avertissements existants
- `pnpm --filter @sms-pro/web test`: 86/86 PASS
- `pnpm build:web`: PASS
- Diagnostic migrations: inventaire réalisé; références anticipées détectées
  avant création des tables dans plusieurs migrations historiques.
