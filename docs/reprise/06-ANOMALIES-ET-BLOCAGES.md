# 06 — Anomalies et blocages (Mission 00)

| ID | Priorité | Module | Fichier | Symptôme | Cause | Preuve | Correction proposée |
|---|---|---|---|---|---|---|---|
| A-01 | P1 | CI | `.github/workflows/phase-1-validation.yml` | Validation CI ne se déclenche pas sur `main` | Trigger limité à `fix/phase-1-functional-stabilization` + manuel | Lecture du workflow | Étendre trigger à main/PR (mission autorisée) |
| A-02 | P2 | Lint | `apps/web` (`next lint`) | `pnpm lint` bloque/timeout en local | `next lint` déprécié sous Next 15, invite interactive | Timeout PTY M00 ; eslint direct OK (91 warnings) | Migrer le script vers `eslint` CLI |
| A-03 | P3 | Code web | `apps/web/src/components/**` | 91 warnings ESLint (unused, any, img) | Dette mineure | eslint exit 0, 91 warnings | Nettoyage progressif |
| A-04 | P1 (hypothèse) | DB | `supabase/migrations/*.sql` | Couverture RLS/`search_path` des 160 DEFINER non prouvée en base réelle | Aucun accès DEV en M00 | Comptages statiques seulement | Audit DEV lecture seule (Mission 01) |
| A-05 | P2 | Repo | racine | Scripts orphelins `check-migrations.js`, `check-schema.js`, workflow `.bak` | Historique | Présence fichiers | Inventaire puis suppression autorisée |
| A-06 | P2 | Environnement | PC | Node 26 local vs Node 22 CI ; pnpm via npm exec ; pas de Docker/gh/Supabase CLI | Nouveau PC | Tableau 01 | Épingler Node 22 (nvm/volta) + outils en Mission 01 |
| A-07 | P1 (non testé) | Auth | Parcours navigateur login→landing | Correctif 9881740 présent en code, non prouvé en navigateur | Pas d'accès DEV M00 | `git merge-base` + lecture `session-view.ts` | Recette navigateur DEV (Mission 01) |

Aucune anomalie P0 **prouvée** en Mission 00. Les P1 ci-dessus sont soit organisationnels (CI, env), soit des hypothèses à prouver/prod en accès DEV.
