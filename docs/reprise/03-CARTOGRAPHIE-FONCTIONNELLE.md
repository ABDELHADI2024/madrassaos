# 03 — Cartographie fonctionnelle (routes réelles, main @ f082c02)

92 pages `page.tsx` + 4 `route.ts` sous `apps/web/src/app`. Liste complète générée en M00 (`_routes-list.txt` supprimé après intégration ci-dessous).

| Espace | Routes principales | Source données | État (M00) |
|---|---|---|---|
| Auth | `/auth/login, callback, continue, set-password, accept-invitation, owner-invitation, logout` | Supabase Auth + memberships | PARTIAL (tests unitaires auth verts ; parcours navigateur NOT TESTED) |
| Plateforme SaaS | `/platform`, `/platform/schools` | Supabase (RPC `is_platform_admin`) | PARTIAL |
| Groupe | `/group`, `/group/{admissions,communication,finance,hr,pedagogy,policies}` | `group_memberships` | PARTIAL |
| Établissement | `/school` + 60+ sous-routes : academics (8), admissions, attendance, catalog, communication (3), dashboard, discipline, documents, finance (6), governance (11), grades, homework, hr (6), logistics (6), massar/export, settings/branding, students, tasks, workspace, year-transition | Supabase via Server Actions | PARTIAL (build OK ; connectivité réelle par module NOT TESTED sans base DEV) |
| Portail Parent | `/portal/parent{,/bulletins,/cantine,/transport}` | Supabase | PARTIAL (tests actions présents) |
| Portail Élève | `/portal/student{,/library,/timetable}` | Supabase | PARTIAL (tests présents) |
| Portail Enseignant | `/portal/teacher{,/agenda,/attendance,/grades,/homework,/messages,/resources}` | Supabase | PARTIAL (tests actions présents) |
| API | `/api/internal/ph4-notifications` + 3 autres `route.ts` | Interne | NOT TESTED |

**Avertissement** : page existante ≠ module terminé. La connectivité CRUD réelle et les permissions par rôle exigent une recette navigateur sur DEV (Mission 01+). Les tests unitaires couvrent la logique (domain, rbac, actions) mais pas les parcours HTTP authentifiés réels.

## Design actuel (00-G, aucune modification)
Tokens Tailwind `brand` : primary `#0F4C81` (`--sms-primary`), secondary `#0F172A` (`--sms-secondary`), accent `#10B981` (`--sms-accent`). Composants partagés `packages/ui` + `apps/web/src/components/ui`. Responsive/RTL/a11y : NOT TESTED en M00 (pas de recette navigateur).
