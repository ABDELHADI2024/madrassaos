# Lot A / État initial — Inventaire du dépôt

## Dépôt et branches
- URL : https://github.com/ABDELHADI2024/madrassaos
- Branche applicative : `dev/kilo/chantier-01-cto-04` (commit `7ca67a63a43169d70ce6383606411d4e2d491991`)
- Branche schéma : `dev/supabase-schema-baseline` (commit `14658c79b1a09c8c5af8d8c8b4b80476f86398c9`)
- Branche main : non modifiée

## Fichiers structurants
- `supabase/migrations/` : 47 fichiers SQL (de `20260831132818` à `20261201180000`)
- `supabase/seed.dev.sql` : plans SaaS synthétiques DEV uniquement (3 plans, aucune donnée réelle)
- `supabase/config.toml` : configuration locale Supabase (port 54321/54322, PostgreSQL 15)
- `packages/types/src/catalog.ts` : catalogue fonctionnel (9 pôles, 56 modules, 244 sous-modules, 14 switches M01-M14)
- `apps/web/src/app/` : Next.js App Router (auth, platform, school, group, portal + sous-routes métier)
- `apps/web/src/lib/owner-invitation.ts` : librairie d'acceptation d'invitation propriétaire
- `apps/web/src/app/auth/callback/route.ts` : Route Handler de callback Auth (remplace page.tsx)

## Outils disponibles
- Node 22.14.0, Corepack pnpm 11.2.2
- **Absents** : pg_dump, psql, supabase CLI, Docker, Docker Compose
- Disque E: : inexistant

## Constats initiaux
- Aucune branche `dev/supabase-live-baseline` n'existe (ni localement, ni sur origin)
- Aucun répertoire `supabase/live-baseline/patches/` n'existe
- Le schéma initial (migration 0000) est absent ; la première migration modifie des tables présumées préexistantes
- 43 tests unitaires déclarés dans PROJECT-STATUS.md (35 domain + 4 web + 2 types + 2 i18n)
