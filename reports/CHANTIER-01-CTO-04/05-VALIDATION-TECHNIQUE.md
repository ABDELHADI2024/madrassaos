# CHANTIER 01 — CORRECTIF CTO 04 — Validation technique locale

## Ordre d’exécution respecté
1. `pnpm typecheck`
2. `pnpm lint`
3. `pnpm test`
4. `pnpm test:domain`
5. `pnpm build:web`

`pnpm` n’est pas directement dans PATH ; les commandes ont été exécutées avec `corepack pnpm`. Aucun secret n’a été affiché ni journalisé.

## Résultats

| Étape | Commande | Durée | Code de sortie | Résultat |
|---|---|---|---|---|
| Typecheck tous projets | `corepack pnpm -r typecheck` | 8,719 ms | 0 | Succès |
| Lint tous projets | `corepack pnpm -r lint` | 3,845 ms | 0 | Succès |
| Tests tous projets | `corepack pnpm -r test` | 8,218 ms | 0 | Succès |
| Tests domaine | `corepack pnpm --filter @sms-pro/domain test` | 2,383 ms | 0 | Succès |
| Tests domaine détaillés | `vitest run --reporter=verbose` | 913 ms | 0 | 35 tests, 2 fichiers |
| Tests web | `corepack pnpm --filter @sms-pro/web test` | 1,72 ms | 0 | 20 tests, 2 fichiers |
| Build web | `corepack pnpm --filter @sms-pro/web build` | 45,801 ms | 0 | Succès |

## Preuves
- `preuves/01-domain-test.log` : 35 tests domaine passés.
- `preuves/02-web-test.log` : 20 tests web passés, dont 12 `owner-invitation` et 8 `callback` Route Handler.

## Régressions
Aucune régression introduite par les corrections CTO 04 sur le périmètre local testable.

## Limites
- Validation SQL : `BLOCKED` (aucune instance PostgreSQL locale isolée détectée, aucun `psql`, `pg_isready`, `supabase` ni Docker).
- Tests E2E authentifiés : `BLOCKED` (identifiants E2E et serveur dev local requis).
- Intégration Supabase distante : non exécutée, conformément aux consignes.