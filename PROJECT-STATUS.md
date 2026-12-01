# SMS PRO — Project Status

## Product
**SMS PRO — School Management System** (MadrassaOS)
- Multi-tenant SaaS platform for school management
- Web (Next.js 15), Mobile (Expo), Database (Supabase PostgreSQL + RLS)

## Architecture
Monorepo managed with **pnpm workspaces**:
```
apps/
  web/          # Next.js 15 (App Router, Server Actions, RLS)
  mobile/       # Expo React Native
packages/
  domain/       # Pure TypeScript business logic (governance, academics, finance, massar, saas)
  i18n/         # FR/AR/EN translations
  types/        # Catalogue: 9 poles / 56 modules / 244 submodules + 14 switches M01–M14
  ui/           # Shared UI components
supabase/
  migrations/   # SQL migrations (RLS, RPCs, triggers)
  config.toml   # Supabase CLI config
reports/        # CTO reports, Kilo audits, functional coverage
scripts/        # Validation, test, and integration scripts
```

## Official Repository
- **URL**: https://github.com/ABDELHADI2024/madrassaos
- **Primary branch**: `main`
- **Latest sync commit**: `c861444` (chore: sync SMS PRO V5 and chantier 01 CTO corrections)

## Chantiers Status
| Chantier | Status | Notes |
|----------|--------|-------|
| 01 — Commercial Workflow & SaaS RPCs | **Local complete** (CTO Correctif 01 applied) | Migration `20261201074050_chantier01_commercial_workflow.sql` ready, NOT applied to Supabase |
| 02 — Governance SaaS | Planned | Depends on Chantier 01 migration |
| 03+ | Planned | See roadmap |

## Correctif CTO 01 (2026-12-01)
**Applied locally** — NOT deployed to Supabase.
Files:
- `supabase/migrations/20261201074050_chantier01_commercial_workflow.sql` (880 lines)
- `packages/domain/src/saas.ts` — Domain logic (T01–T20)
- `packages/domain/src/saas.test.ts` — 20 tests (T01–T20)
- `apps/web/src/lib/module-guard.ts` — Route → module mapping + middleware guard
- `apps/web/src/middleware.ts` — Module subscription check on school routes
- `apps/web/src/app/platform/actions.ts` — Server Actions (C11–C19)
- `apps/web/src/app/platform/page.tsx` — Platform console UI
- `packages/i18n/src/index.ts` — FR/AR/EN translations for platform
- `reports/CHANTIER-01-CORRECTIF-CTO-01/` — 9 report files + JSON controls

**Key features**:
- Commercial agreements (C11–C14, C19) with options, discounts, multi-currency
- Owner invitation lifecycle (prepare → send → accept → revoke)
- Transactional RPCs: `saas_transition_school_status`, `saas_record_payment`, `saas_create_subscription_with_invoice`, `saas_convert_prospect_to_school`, `saas_manage_owner_invitation`
- Anti-bypass guards: immutable history triggers, state-machine triggers, school activation trigger
- Idempotent payments with fingerprint + idempotency key
- Module subscription enforcement (M01–M14) via middleware + RLS

## Migration Status
⚠️ **Migration `20261201074050_chantier01_commercial_workflow.sql` is NOT applied to Supabase.**
- Requires CTO authorization before remote deployment
- Must be applied via Supabase CLI or Dashboard
- Run `pnpm test:domain` after application to verify T01–T20

## Security Anomalies (from Kilo audit)
| Issue | Status |
|-------|--------|
| RLS Migration 0010 regressions (25+ policies dropped) | ⚠️ Open — must restore with membership-based checks |
| DEV Supabase credentials missing | ⚠️ Founder must provide URL + anon key |
| Server Actions gap (100+ submodules need backend) | ⚠️ Open |
| Prototype gate blocks 90% routes (`SMS_ENABLE_PROTOTYPES`) | ⚠️ Open |

See `reports/KILO-V2/04-SECURITY-AUDIT.md` for full list.

## Development Commands
```bash
# Install
pnpm install

# Typecheck (all packages)
pnpm typecheck

# Lint
pnpm lint

# Tests (domain, i18n, types)
pnpm test

# Build web
pnpm build:web

# Full validation pipeline
pnpm test:v4

# Route check
pnpm test:routes

# Domain tests only
pnpm test:domain
```

## Synchronization Rules (Home/Office)
1. **Always commit & push** useful code or documentation changes to GitHub
2. **Never commit**:
   - `node_modules/`, `.next/`, `.turbo/`, caches, logs
   - `.env.local`, `.env.test.local`, `.env.*.local`, secrets, API keys
   - Playwright `.auth/`, test-results/, playwright-report/
   - Generated reports (HTML, videos, screenshots)
   - ZIP archives, backup files
3. **Use `.env.example`** with dummy values only
4. **Pull before work**, push after work
5. If `main` is protected: create sync branch + PR

## Resume from Another Computer
```bash
# 1. Clone
git clone https://github.com/ABDELHADI2024/madrassaos.git
cd madrassaos

# 2. Install
pnpm install

# 3. Configure environment (ask founder for DEV credentials)
cp apps/web/.env.example apps/web/.env.local
# Edit .env.local with Supabase URL + anon key

# 4. Verify
pnpm typecheck
pnpm test
pnpm build:web

# 5. Run dev server
pnpm dev:web
```

## GitHub Sync Verification
- **Repo**: https://github.com/ABDELHADI2024/madrassaos
- **Branch**: `main`
- **Commit**: `c861444`
- **Files added**: 6
- **Files modified**: 10
- **Files deleted**: 0
- **CTO Correctif 01 present**: ✅
- **Migration unapplied**: ✅
- **Secrets check**: ✅ (no secrets in committed files)
- **Tests pass**: ✅ (15/15 domain, i18n, types)
- **Typecheck pass**: ✅ (6/6 projects)
- **Local files preserved**: ✅

---
*Generated at sync: 2026-12-01*