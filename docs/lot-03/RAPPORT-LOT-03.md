# LOT-03 — Identités, rôles et permissions — Rapport de clôture locale
Date : 2026-12-07.  
Branche : `feat/lot-03-identities-roles` (créée depuis `fix/lot-02-supabase-security-p0` @ `e175ca9`).  
Projet Supabase DEV officiel : `jnqxiggbzpbrbuydvlwf` (aucune écriture sur `zgdjnaycsydohikejskk`).

---

## 1. Baseline & Prérequis
- **Prérequis LOT-02** : **PASS** local vérifié (`e175ca9`, `typecheck` 6/6, `test` 70/70, `build` OK).
- **Migration SQL créée** : `supabase/migrations/20261207000001_lot03_rbac_roles_delegations.sql` (non appliquée directement à distance faute d'accès SQL Editor ; à exécuter par le fondateur sur `jnqxiggbzpbrbuydvlwf`).

---

## 2. Matrice Exigence → État → Correction → Test → Résultat

| ID officiel | Cause / Écart constaté | Correction appliquée | Migration / Fichiers | Test | Résultat |
|---|---|---|---|---|---|
| LOT-03-B (`auth/continue`, `/auth/logout`, `session-view`) | `/auth/logout` inexistant en route HTTP ; `/auth/continue` redirigeait `session.code === 'unknown'` vers `/school/dashboard` ; `getSessionView()` ne supportait pas `selectedSchoolId`. | Création de `GET/POST /auth/logout` avec `Cache-Control: no-store` ; blocage explicite des comptes sans adhésion active sur `/auth/continue` ; support `selectedSchoolId` dans `getSessionView`. | `apps/web/src/app/auth/logout/route.ts`, `apps/web/src/app/auth/continue/page.tsx`, `apps/web/src/lib/session-view.ts` | `apps/web/src/app/auth/logout/route.test.ts` (2/2) | **PASS** |
| LOT-03-C (Contexte école & adhésions) | Résolution du contexte serveur OK via LOT-02 (`requireSchoolContext`), mais absence d'un garde RBAC serveur centralisé. | Ajout de `requireSchoolPermission`, `getEffectivePermissionsForUser`, `computeEffectivePermissions`, `hasEffectivePermission`. | `apps/web/src/lib/rbac-core.ts`, `apps/web/src/lib/rbac.ts` | `apps/web/src/lib/rbac.test.ts` (4/4) | **PASS** |
| LOT-03-D1 (11 rôles & matrice `role_permissions`) | `tg_seed_default_school_roles()` ne peuplait que 8 rôles (manquait `secretary`, `admissions`, `staff`) et `role_permissions` était vide ; page `permissions` sur données mockées. | Migration SQL peuplant les 11 rôles canoniques + `role_permissions` + `has_permission(uuid, text)` ; module domaine `rbac.ts` ; page `permissions` branchée sur Supabase avec fallback canonique. | `supabase/migrations/20261207000001_lot03_rbac_roles_delegations.sql`, `packages/domain/src/rbac.ts`, `apps/web/src/app/school/governance/permissions/*` | `packages/domain/src/rbac.test.ts` (4/4) | **PASS** (SQL distant `NOT RUN`) |
| LOT-03-D2 (Circuit délégations) | `createDelegation`, `approveDelegation`, `revokeDelegation` sans `requireSchoolContext` / RBAC ; `datetime-local` rejeté par Zod ; pas de bouton Approuver dans l'UI ; RLS délégations ne couvrait pas les permissions granulaires. | Durcissement `actions.ts` (`requireSchoolPermission`, bornes `validateDelegationBounds`, interdiction auto-délégation/auto-approbation/`owner`/`*`) ; bouton Approuver dans `delegations/page.tsx` ; mise à jour `delegations_guard_insert/update`. | `apps/web/src/app/school/governance/actions.ts`, `apps/web/src/app/school/governance/delegations/page.tsx`, `supabase/migrations/20261207000001_lot03_rbac_roles_delegations.sql` | `rbac.test.ts` + `domain.test.ts` | **PASS** (SQL distant `NOT RUN`) |
| LOT-03-E (Invitations) | Flux `callback` -> `set-password` -> `accept-invitation` déjà couvert et testé. | Vérification de cohérence et conservation des garde-fous existants. | `apps/web/src/lib/owner-invitation.ts`, `apps/web/src/app/auth/accept-invitation/*` | `owner-invitation.test.ts` (12/12), `callback/route.test.ts` (14/14), `set-password/actions.test.ts` (5/5) | **PASS** |
| LOT-03-F (Audit gouvernance) | Mutations rôles / adhésions / délégations non journalisées dans `audit_logs`. | Ajout du RPC `log_governance_audit` + appels `recordAudit()` dans `governance/actions.ts` (sans secrets). | `supabase/migrations/20261207000001_lot03_rbac_roles_delegations.sql`, `apps/web/src/app/school/governance/actions.ts` | Compilation & build | **PASS** (SQL distant `NOT RUN`) |

---

## 3. Vérifications exécutées localement (2026-12-07)

| Commande | Résultat réel | Détails |
|---|---|---|
| `pnpm typecheck` | **PASS** (exit `0`) | 6/6 workspaces (`packages/types`, `packages/i18n`, `packages/domain`, `packages/ui`, `apps/mobile`, `apps/web`). |
| `pnpm test` | **PASS** (exit `0`) | 10 fichiers / 80 tests réussis (`types` 2/2, `i18n` 2/2, `domain` 39/39, `web` 37/37). |
| `pnpm build` | **PASS** (exit `0`) | Builds TypeScript des 4 packages + `next build` Next.js 15.5.29 (`/auth/logout` inclus, avertissements ESLint préexistants non bloquants). |
| Tests SQL/JWT distants DEV | **NOT RUN** | En attente d'application de `supabase/migrations/20261207000001_lot03_rbac_roles_delegations.sql` sur `jnqxiggbzpbrbuydvlwf`. |

---

## 4. Action requise avant GO définitif
1. Appliquer `supabase/migrations/20261207000001_lot03_rbac_roles_delegations.sql` dans le SQL Editor du projet Supabase DEV `jnqxiggbzpbrbuydvlwf`.
2. Vérifier en base que `school_roles` contient les 11 rôles par établissement et que `role_permissions` est peuplée.

**Verdict : PASS technique local (typecheck 6/6, tests 80/80, build OK) ; en attente d'application de la migration SQL sur DEV `jnqxiggbzpbrbuydvlwf` pour GO complet LOT-03.**
