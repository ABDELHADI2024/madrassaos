# MadrassaOS · SMS-PRO-V1

Plateforme SaaS multi-établissements de gestion scolaire (Web Next.js, Mobile Expo React Native, Supabase PostgreSQL/RLS).

## Architecture Monorepo (`pnpm`)

- `apps/web` — Application Web SaaS (Next.js 15 App Router, TypeScript, Tailwind CSS, composants shadcn/ui, `@supabase/ssr`, `xlsx`, FR/AR RTL/EN).
- `apps/mobile` — Application Mobile unique Android & iOS (React Native, Expo SDK 52, `expo-secure-store`, branding dynamique par établissement).
- `packages/types` — Types TypeScript partagés, schémas Zod et catalogue canonique (**9 pôles, 56 modules, 244 sous-modules**, M01–M14).
- `packages/domain` — Moteur métier pur et testable (gouvernance/RBAC, renommage stable C01, notes/bulletins C05, rentrée N+1 C06, finance scolaire isolée du SaaS, import/export Massar X1–X8).
- `packages/i18n` — Dictionnaires trilingues (`fr`, `ar` RTL, `en`).
- `packages/ui` — Design System, tokens, variables CSS de branding multi-tenant et utilitaires.
- `supabase/` — Schéma PostgreSQL complet, 9 migrations ordonnées, RLS sur toutes les tables exposées, Storage buckets et `seed.dev.sql` (DEV uniquement).

## Démarrage rapide

```bash
cp .env.example apps/web/.env.local
pnpm install
pnpm test
pnpm typecheck
pnpm --filter @sms-pro/web build
pnpm dev:web
```

## Sécurité & Environnements

- **DEV / STAGING / PROD** strictement séparés (projets Supabase distincts).
- Aucun secret dans le code ; aucune donnée fictive en production.
- Row Level Security (RLS) activée sur 100 % des tables exposées (`0008_rls_policies.sql`).
- Séparation stricte entre facturation SaaS (`saas_*`) et finance scolaire (`school_*`).
