# LOT-05 — Espace Groupe scolaire — Rapport de clôture locale
Date : 2026-12-07.  
Branche : `feat/lot-05-school-group` (créée depuis `feat/lot-04-platform-saas` @ `b0ed6fe`).  
Projet Supabase DEV officiel : `jnqxiggbzpbrbuydvlwf` (aucune écriture sur `zgdjnaycsydohikejskk`).

---

## 1. Baseline & Prérequis
- **Prérequis LOT-02, LOT-03, LOT-04** : vérifiés (`e175ca9`, `5f5e521`, `b0ed6fe`).
- **Migration SQL créée** : `supabase/migrations/20261207000002_lot05_school_group_governance.sql` (à appliquer dans le SQL Editor de `jnqxiggbzpbrbuydvlwf`).

---

## 2. Matrice Exigence → État → Correction → Test → Résultat

| ID officiel | Cause / Écart constaté | Correction appliquée | Migration / Fichiers | Test | Résultat |
|---|---|---|---|---|---|
| LOT-05-B (Modèle groupe & rattachement consenti) | Aucune table de mandat groupe ni de rattachement consenti avec unicité active ; risque de confusion groupe/tenant. | Création de `group_memberships`, `group_school_links` (index unique partiel `status = 'active'`), RPC `request_group_school_link` et `decide_group_school_link` (consentement `is_strict_school_owner` + audit). | `supabase/migrations/20261207000002_lot05_school_group_governance.sql`, `apps/web/src/app/group/actions.ts` | Compilation & build | **PASS** (SQL distant `NOT RUN`) |
| LOT-05-C (Gouvernance groupe & mandats) | `school_groups` limité à `owner_user_id` ; aucun rôle groupe ni helper `has_group_access`. | Ajout de `has_group_access(uuid)`, `is_group_owner(uuid)`, RLS dédiées sur `school_groups`, `group_memberships`, `group_school_links`, `group_policy_overrides` et helper `canAccessGroup`. | `supabase/migrations/20261207000002_lot05_school_group_governance.sql`, `packages/domain/src/group.ts` | `packages/domain/src/group.test.ts` (3/3) | **PASS** (SQL distant `NOT RUN`) |
| LOT-05-D (Consolidation réelle) | Aucun agrégat consolidé d'assiduité ou de finance scolaire en SQL. | RPC `get_group_consolidated_kpis(uuid)` (`SECURITY DEFINER`, `has_group_access`) + `computeGroupConsolidatedTotals` (anti-double-comptage et garde dénominateur nul). | `supabase/migrations/20261207000002_lot05_school_group_governance.sql`, `packages/domain/src/group.ts` | `packages/domain/src/group.test.ts` | **PASS** (SQL distant `NOT RUN`) |
| LOT-05-E (Navigation, comparaisons & dérogations) | `/group/policies` sans édition de politiques ni table `group_policy_overrides`. | Sélecteur groupe, KPIs consolidés, tableau comparatif avec filtre & drill-down, gestion des politiques partagées et dérogations datées. | `apps/web/src/app/group/page.tsx`, `apps/web/src/app/group/group-dashboard-client.tsx`, `apps/web/src/app/group/policies/*` | Compilation & build | **PASS** |
| LOT-05-F (Exports & audit) | Aucun export agrégé sans PII. | `buildSafeGroupExportCsv` (agrégats établissement uniquement, neutralisation `=+-@`) + audit SQL sur demandes/acceptations/rejets/révocations de liens groupe. | `packages/domain/src/group.ts`, `apps/web/src/app/group/group-dashboard-client.tsx`, `supabase/migrations/20261207000002_lot05_school_group_governance.sql` | `packages/domain/src/group.test.ts` | **PASS** |

---

## 3. Vérifications exécutées localement (2026-12-07)

| Commande | Résultat réel | Détails |
|---|---|---|
| `pnpm typecheck` | **PASS** (exit `0`) | 6/6 workspaces (`packages/types`, `packages/i18n`, `packages/domain`, `packages/ui`, `apps/mobile`, `apps/web`). |
| `pnpm test` | **PASS** (exit `0`) | 12 fichiers / 86 tests réussis (`types` 2/2, `i18n` 2/2, `domain` 42/42, `web` 40/40). |
| `pnpm build` | **PASS** (exit `0`) | Builds TypeScript des 4 packages + `next build` Next.js 15.5.29 (`/group`, `/group/policies` inclus). |
| Application SQL DEV | **NOT RUN** | En attente d'exécution de `supabase/migrations/20261207000002_lot05_school_group_governance.sql` sur `jnqxiggbzpbrbuydvlwf`. |

**Verdict : PASS technique local (typecheck 6/6, tests 86/86, build OK) ; en attente d'application de la migration SQL sur DEV `jnqxiggbzpbrbuydvlwf` pour GO complet LOT-05.**
