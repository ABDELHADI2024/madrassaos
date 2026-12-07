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
- **Working branch**: `dev/supabase-live-baseline-integration`
- **Dernier commit de référence agent (2026-12-02)** : voir historique de la branche

## Verdict CTO : NO GO production

DEV `sms-pro-dev` (`jnqxiggbzpbrbuydvlwf`) : **74 migrations alignées** avec le dépôt, **95 tables publiques toutes avec RLS**, **4 utilisateurs Auth**, **2 établissements**. Migrations P0 appliquées le 3 décembre 2026. SOURCE inchangée.

### Corrections P1 appliquées (3 décembre 2026)

| Chantier | Détail | Statut |
|---|---|---|
| Rapprochement caisse | Migration `20261203000000_p1_cash_reconciliation` : `cash_register_id` sur payments, colonnes théorique/déclaré/écart, trigger verrouillage, mise à jour RPCs | APPLIQUÉ |
| Rôle admissions | Migration `20261203000001_p1_add_admissions_role` : seed trigger + backfill | APPLIQUÉ |
| Audit SECURITY DEFINER | 77+ fonctions auditées ; 42 safe, 27 à durcir (search_path=public) | DOCUMENTÉ |
| EAS Mobile | eas.json + app.json vérifiés ; CI mobile job existant | CONFIGURÉ |
| iOS | NON VALIDÉ (bloqué : macOS / Apple Developer requis) | DOCUMENTÉ |

| Chantier | Fichiers modifiés | Statut |
|---|---|---|
| M01–M14 module-guard | `apps/web/src/lib/module-guard.ts` | CORRIGÉ |
| Contexte école (middleware) | `apps/web/src/middleware.ts` | CORRIGÉ |
| Catalogue 244 sous-modules | `packages/types/src/catalog.ts` (PED 58→60, total 244) | CORRIGÉ |
| Portail Parent (faille garde) | `apps/web/src/app/portal/parent/actions.ts` | CORRIGÉ |
| Portail Élève (homework_id) | `apps/web/src/app/portal/student/page.tsx` | CORRIGÉ |
| Portail Élève (timetable) | `apps/web/src/app/portal/student/timetable/page.tsx` | CRÉÉ |
| Portail Enseignant (données réelles) | `apps/web/src/app/portal/teacher/page.tsx` | CORRIGÉ |
| Portail Enseignant (homework) | `apps/web/src/app/portal/teacher/homework/page.tsx` | CRÉÉ |
| Portail Enseignant (attendance) | `apps/web/src/app/portal/teacher/attendance/page.tsx` | CRÉÉ |
| Dérive migrations 23 versions | Vérifiées : aucune présente en DEV ni dans Git | DOCUMENTÉ |

### Blocages externes
- Comptes Auth DEV + email pour E2E
- Décision sur les 8 fonctions SECURITY DEFINER anon

| Lot | Contenu | Statut |
|---|---|---|
| Phase 0 | Scripts GitHub First + cleanup | Publié |
| Phase 1 sécurité | SQL audit anon SECURITY DEFINER + checklist | Publié (exécution CTO) |
| PED-ATT | Présences par créneau (migration + actions + UI) | CODE_VERIFIED (E2E BLOCKED) |
| GOV-TSK | Tâches & workflows (migration + page + actions) | CODE_VERIFIED baseline |
| PED-ADM | Page admissions réelle (plus de données fictives) | CODE_VERIFIED (UI+actions) |

**Matrice globale (point de départ non revalidé fonctionnellement)** : 83 CODE_VERIFIED / 100 PARTIAL / 61 NOT_IMPLEMENTED — à actualiser progressivement selon preuves réelles. Aucun PASS inventé.

### Blocages externes
- Comptes Auth DEV + email pour E2E
- Application des nouvelles migrations (attendance slot, school_tasks) sur DEV par CTO
- Décision sur les 8 fonctions SECURITY DEFINER anon

## Development Commands
```bash
pnpm install
pnpm typecheck
pnpm lint
pnpm test
pnpm build:web
pnpm test:v4
pnpm test:routes
pnpm test:domain
```

## Synchronization Rules
1. Always commit & push useful code or documentation to GitHub
2. Never commit: `node_modules/`, `.next/`, `.turbo/`, caches, logs, `.env*.local`, secrets, Playwright artefacts, ZIP
3. Use `.env.example` with dummy values only
4. Pull before work, push after work
5. No force push, no merge to `main` without authorization

## Resume from Another Computer
```bash
git clone https://github.com/ABDELHADI2024/madrassaos.git
cd madrassaos
git checkout dev/supabase-live-baseline-integration
pnpm install
cp apps/web/.env.example apps/web/.env.local
# Edit .env.local with Supabase DEV URL + anon key
pnpm typecheck && pnpm test && pnpm build:web
pnpm dev:web
```
