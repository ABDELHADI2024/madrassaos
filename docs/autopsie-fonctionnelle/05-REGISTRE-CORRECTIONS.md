# Registre des corrections — SMS-FONCTIONNEL-001 Lots 2-3

| Réf | Correction | Commit | Preuve |
|---|---|---|---|
| FONC-005 | Imports circulaires `cn` (`@sms-pro/ui` → `./utils`) dans 10 fichiers `packages/ui/src` (avatar, breadcrumb, empty-state, modal, premium-table, select, skeleton, status-badge, table, toast) | `f162276` poussé sur `main` | `pnpm --filter @sms-pro/ui typecheck` ✅ (tsc, 0 erreur) ; déploiement Vercel Production Ready confirmé via CLI (`madrassaos-1zg5ol6z3…`) |
| FONC-006 | `DataTable` RSC-compatible : retrait de `'use client'` dans `packages/ui/src/table.tsx`, `React.useMemo` → calcul direct dans `Pagination` | `aecfc24` poussé sur `main` | Typecheck ✅ ; cause prouvée par logs Vercel prod (RSC function-passing). Retest navigateur post-déploiement : en cours à la rédaction |

| FONC-007 | Statut année inséré : `preparation` → `draft` (contrainte DEV) + filtre formulaire classe aligné | `ba91962` | Typecheck web ✅ |
| FONC-008 | GRANT SELECT/INSERT/UPDATE/DELETE `authenticated` sur 30 tables école (RLS inchangée) — migration `20261212143000` appliquée en DEV via API Management | `45f2a9d` | ✅ Insertion année via UI : `saved=1`, « Année 2026-2027 · draft » visible workspace |

FONC-006 retestée navigateur après déploiement : `/school/academics/years` ✅ (titre + formulaire),
`/school/governance/roles` ✅ (table rendue) — **PASS prouvé par exécution réelle** pour ces deux pages.
