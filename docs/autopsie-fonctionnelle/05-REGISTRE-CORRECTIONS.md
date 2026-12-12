# Registre des corrections — SMS-FONCTIONNEL-001 Lots 2-3

| Réf | Correction | Commit | Preuve |
|---|---|---|---|
| FONC-005 | Imports circulaires `cn` (`@sms-pro/ui` → `./utils`) dans 10 fichiers `packages/ui/src` (avatar, breadcrumb, empty-state, modal, premium-table, select, skeleton, status-badge, table, toast) | `f162276` poussé sur `main` | `pnpm --filter @sms-pro/ui typecheck` ✅ (tsc, 0 erreur) ; déploiement Vercel Production Ready confirmé via CLI (`madrassaos-1zg5ol6z3…`) |
| FONC-006 | `DataTable` RSC-compatible : retrait de `'use client'` dans `packages/ui/src/table.tsx`, `React.useMemo` → calcul direct dans `Pagination` | `aecfc24` poussé sur `main` | Typecheck ✅ ; cause prouvée par logs Vercel prod (RSC function-passing). Retest navigateur post-déploiement : en cours à la rédaction |

| FONC-007 | Statut année inséré : `preparation` → `draft` (contrainte DEV) + filtre formulaire classe aligné | `ba91962` | Typecheck web ✅ |
| FONC-008 | GRANT SELECT/INSERT/UPDATE/DELETE `authenticated` sur 30 tables école (RLS inchangée) — migration `20261212143000` appliquée en DEV via API Management | `45f2a9d` | ✅ Insertion année via UI : `saved=1`, « Année 2026-2027 · draft » visible workspace |

FONC-006 retestée navigateur après déploiement : `/school/academics/years` ✅ (titre + formulaire),
`/school/governance/roles` ✅ (table rendue) — **PASS prouvé par exécution réelle** pour ces deux pages.

## Passe continuation (même jour)
| Réf | Correction | Commit | Preuve réelle |
|---|---|---|---|
| PORT-002/003 | Hints PostgREST `!memberships_role_id_fkey` / `!evaluations_subject_id_fkey` (rbac, portails, messageries, memberships) | `fd0102a` | Portail enseignant (1) ✅ ; notes 16,5/20 visibles élève+parent ✅ |
| LAND-001 | `session-view` expose `landingRoute` (validée) ; `/auth/continue` l'honore | `3e2c9f5` | finance → `/school/finance` ✅ |
| RSC-001 | Retrait handlers RSC-illégaux (memberships onClick, programs Tabs onValueChange, DataTable tr onClick) | `fe88d47`, `fff3f12` | memberships ✅, programs ✅ en navigateur |
| GRP-002 | Migration KPI groupe (`total_cents`, statuts enrolled+active) appliquée DEV | `fff3f12` + SQL | `/group` : 1 école, 4 000 MAD (100 %) ✅ |
| MOCK-001 | Audit → `audit_logs` + `approval_requests` réels ; bandeaux démo security/privacy | `cd0b3b9` | Audit réel (0 entrée, honnête) ✅ ; bandeaux visibles ✅ |
| SCHEMA-001 | `classes.code` retiré insert/update ; `subjects.name_fr`→`name` | `fd0102a` | Typecheck ✅ ; memberships matières affichées ✅ |
