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
- **Dernier correctif CTO avant audit documentaire**: `5b87587`
- **Working branch**: `dev/supabase-live-baseline-integration`

## Verdict CTO : NO GO production

DEV sms-pro-dev (jnqxiggbzpbrbuydvlwf) existe et est accessible au CTO via connecteur. Dernier inventaire SQL confirmé : 92 tables, 0 sans RLS, 8 fonctions SECURITY DEFINER exécutables par anon (inventaire confirmé, sécurité individuelle à vérifier), 0 utilisateurs Auth. 21 assertions SQL historiques réussies, non rejouées sur le dernier état. Les 19 corrections recensées correspondent à 15 fichiers SQL déjà appliqués sur DEV ; aucune 19ème migration manquante. Ne pas rejouer ces fichiers. Réconciliation historique en lecture seule avant toute réparation. SOURCE inchangée.

| Mission | Statut CTO | Détail |
|---|---|---|
| M1 | PASS | Référentiel récupéré |
| M2 | PARTIAL | 15 migrations annoncées intégrées ; équivalence et historique à vérifier |
| M3 | PARTIAL | Callback et mot de passe implémentés ; E2E non validé |
| M4 | PARTIAL | Audit sécurité et workflow incomplets |
| M5 | PARTIAL | Typecheck/lint/test/build PASS rapportés par agent avant corrections CTO ; SQL et E2E non terminés |
| M6 | PARTIAL | Matrice annoncée : 83 CODE_VERIFIED, 100 PARTIAL, 61 NOT_IMPLEMENTED ; aucun PASS fonctionnel déduit |
| M7 | PARTIAL | Rapport final, JSON et statut distants vérifiés ; exhaustivité des preuves à contrôler |

Corrections CTO ec57fda, ea9a402, 5b87587 : redirection relative, acceptation, langue et branding, script de réconciliation en lecture seule. Tests locaux à rejouer. Aucun merge main ni déploiement autorisé. Comptes Auth DEV et configuration email nécessaires aux E2E ; secrets uniquement en environnement local.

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

# 3. Configure environment (see supabase/live-baseline/DEV-SETUP.md)
cp apps/web/.env.example apps/web/.env.local
# Edit .env.local with Supabase URL + anon key

# 4. Verify
pnpm typecheck
pnpm test
pnpm build:web

# 5. Run dev server
pnpm dev:web
```

