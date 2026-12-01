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
- **Latest sync commit**: `9c8de30` (CTO 03: docs: update PROJECT-STATUS.md with CTO 03 status)
- **Working branch**: `dev/kilo/chantier-01-cto-04`

## Chantiers Status
| Chantier | Status | Notes |
|----------|--------|-------|
| 01 — Commercial Workflow & SaaS RPCs | **Local complete** (CTO Correctif 01 + 03 applied) | Migration `20261201074050_chantier01_commercial_workflow.sql` ready (1092 lines), NOT applied to Supabase |
| 02 — Governance SaaS | Planned | Depends on Chantier 01 migration |
| 03+ | Planned | See roadmap |

## Correctif CTO 01 + 03 (2026-12-01)
**Applied locally** — NOT deployed to Supabase.
Files:
- `supabase/migrations/20261201074050_chantier01_commercial_workflow.sql` (1092 lines, merged CTO 03)
- `packages/domain/src/saas.ts` — Domain logic (T01–T20)
- `packages/domain/src/saas.test.ts` — 35 domain tests (T01–T20 + 4 CTO 02 + governance/finance/massar)
- `apps/web/src/lib/module-guard.ts` — Route → module mapping + middleware guard
- `apps/web/src/middleware.ts` — Module subscription check on school routes
- `apps/web/src/app/platform/actions.ts` — Server Actions (C11–C19) + callback PKCE flow
- `apps/web/src/app/auth/callback/route.ts` — **CTO 04** Supabase Auth PKCE callback Route Handler
- `apps/web/src/app/auth/accept-invitation/` — Accept invitation page + action
- `apps/web/src/app/auth/owner-invitation/page.tsx` — **CTO 04** redirection de compatibilité vers accept-invitation
- `apps/web/src/lib/owner-invitation.ts` — **CTO 04** Acceptance library
- `apps/web/src/lib/owner-invitation.test.ts` — **CTO 04** 12 unit tests
- `reports/CHANTIER-01-CTO-04/` — **CTO 04** rapports et preuves

**Key features** (CTO 01 + 03 + CTO 04 corrections):
- Commercial agreements (C11–C14, C19) with options, discounts, multi-currency
- Owner invitation lifecycle (prepare → send → callback PKCE → accept → revoke)
- Transactional RPCs: `saas_transition_school_status`, `saas_record_payment`, `saas_create_subscription_with_invoice`, `saas_convert_prospect_to_school`, `saas_manage_owner_invitation`, `saas_update_school_modules`
- Anti-bypass guards: immutable history triggers, state-machine triggers, school activation trigger, commercial fields guard (SECURITY INVOKER)
- Idempotent payments with fingerprint + idempotency key
- Module subscription enforcement (M01–M14) via middleware + RLS
- **CTO 03**: Canonical school roles (8) auto-created + backfill, financial writes locked to RPCs, commercial fields guarded, RLS v4 SaaS hardened
- **CTO 04**: callback Route Handler avec écriture des cookies, allowlist `next`, validation `school_id` UUID, succès d’acceptation uniquement si `status='accepted'`, unification des routes d’invitation, réservation d’envoi idempotente (migration préparée, non appliquée)

## Migration Status
⚠️ **Migration `20261201074050_chantier01_commercial_workflow.sql` is NOT applied to Supabase.**
⚠️ **Migration `20261201180000_cto04_invitation_send_concurrency.sql` is prepared locally and NOT applied.**
- Requires CTO authorization before remote deployment
- Must be applied via Supabase CLI or Dashboard on an isolated instance first
- Run `pnpm test:domain` after application to verify T01–T20

## Security Anomalies (from Kilo audit)
| Issue | Status |
|-------|--------|
| RLS Migration 0010 regressions (25+ policies dropped) | ⚠️ Open — must restore with membership-based checks |
| DEV Supabase credentials missing | ⚠️ Founder must provide URL + anon key |
| Server Actions gap (100+ submodules need backend) | ⚠️ Open |
| Prototype gate blocks 90% routes (`SMS_ENABLE_PROTOTYPES`) | ⚠️ Open |

**CTO 03 Mitigations Applied:**
- Financial writes locked to RPCs only (REVOKE INSERT/UPDATE/DELETE on SaaS tables)
- Commercial fields guarded via SECURITY INVOKER trigger
- RLS v4 SaaS hardened (platform_admin + school_owner)
- Canonical roles (8) auto-created + backfill for existing schools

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
- **Branche applicative**: `dev/kilo/chantier-01-cto-04` (commit `9783810`, poussée, non fusionné dans main)
- **Branche d'intégration**: `dev/supabase-live-baseline-integration` (depuis `origin/dev/supabase-live-baseline` = `43bf5b1`, poussée)
- **Branche schéma**: `dev/supabase-schema-baseline` (commit `14658c7`, poussée)
- **Commit source CTO 03**: `9c8de30`
- **CTO Correctif 01 + 03 présent**: ✅
- **Migration non appliquée**: ✅ (nécessite identifiants DEV)
- **Vérification secrets**: ✅ (aucun secret dans les fichiers commités)
- **Tests locaux**: ✅ typecheck, lint, test, test:domain, build:web réussis
- **Validation SQL/E2E**: ⛔ BLOCKED (aucun accès CLI/credential DEV, aucun identifiant E2E)

## Résumé Mission Globale (CTO 04 + DEV-04 + Global)
- **Verdict global**: GO WITH RESERVATIONS
- **M1 Récupération référentiel**: ✅ PASS — `dev/supabase-live-baseline` trouvée, 15 patches lus, rapports DEV-07 lus
- **M2 Consolidation SQL**: ✅ PASS — Branche d'intégration créée, 15 migrations créées (20261201180000 à 180014), script 00-RECONCILIATION-DEV.sql préparé
- **M3 Finalisation Auth**: ✅ PASS — Callback gere token_hash/verifyOtp + PKCE, page /auth/set-password implémentée, 26 tests web PASS
- **M4 Sécurité et workflow commercial**: ✅ PASS — Application cohérente avec patches DEV, 6 RPCs, triggers anti-bypass, réservation idempotente
- **M5 Validation**: ✅ PASS — typecheck/lint/test/build:web tous PASS, aucune régression
- **M6 Couverture fonctionnelle**: ⚠️ PARTIAL — Matrice 244 sous-modules (rapport 14-MATRICE-244-SOUSMODULES.md): 83 CODE_VERIFIED, 100 PARTIAL, 61 NOT_IMPLEMENTED; lacunes HR/PIL/DOC
- **M7 Publication**: ✅ TERMINÉ — Tous les rapports et artefacts publiés sur `dev/supabase-live-baseline-integration`

- **Rapports CTO 04**: `reports/CHANTIER-01-CTO-04/` (poussés)
- **Rapports DEV-04**: `supabase/baseline/` + `reports/DEV-04/` (poussés)
- **Rapports Mission Globale**: `reports/MISSION-GLOBALE-SMS-PRO/` (15 rapports + RESULTATS.json)
- **Correctif CTO04 SQL**: 15 migrations créées sur `dev/supabase-live-baseline-integration`, script de réconciliation préparé
- **Réserves**: SQL/E2E validation BLOCKED, 19ème correction non confirmée, 8 fonctions SECURITY DEFINER sur anon non vérifiées, couverture HR/PIL/DOC faible

---
*Generated at sync: 2026-12-01*
*Updated after CTO 03: 2026-12-01 16:15*