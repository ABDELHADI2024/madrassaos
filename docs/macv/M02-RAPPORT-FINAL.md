# M02 — Rapport final (livrables, preuves, limites)

Branche : `feat/macv-m02-group-completion` · Base : `3119f6c` (PR #34 mergée)
Protocole : MACV V1.0 — catalogue 9 pôles / 56 modules / 244 sous-modules préservé
(`@sms-pro/types` inchangé). Environnement visé : Supabase DEV `jnqxiggbzpbrbuydvlwf`
uniquement. **Aucune migration distante appliquée par cette PR** (interdit sans
autorisation explicite, cf. AGENTS.md).

Légende : **FAIT (test local)** = code présent/conservé + test unitaire/build exécuté
localement. **NOT TESTED** = nécessite des identifiants Supabase DEV authentifiés
(absents de l'environnement d'exécution) — jamais présenté comme prouvé.

## Corrections réellement développées dans cette PR

| # | Fichier | Fonction/composant | Test | Résultat |
|---|---------|--------------------|------|----------|
| M02-001 | `supabase/migrations/20261216135500_m02_001_auto_group_assign.sql` (nouveau, réécrit) | `saas_create_school(..., p_group_id uuid)` : DROP ancienne signature 8 args, validation existence groupe, `INSERT ... RETURNING id INTO v_id`, audit avec `group_id`, REVOKE/GRANT signature 9 args | Revue SQL statique (l'ancienne version avait `RETURNING v_id` sans `INTO`, ordre d'arguments inversé vers `saas_assign_school_group(p_school_id,p_group_id)` et GRANT 8 args : corrigés) | Présent en repo ; application distante **NOT TESTED** |
| M02-003/010/012 | `packages/domain/src/group.ts` | `GroupRoleCode` étendu à 7 rôles + `GROUP_ROLE_CODES` (était limité à 5 : manquaient `group_administration`, `group_secretary`) | `packages/domain/src/group.test.ts` — nouveau test « exactly the seven canonical roles » | PASS (local) |
| M02-010/012 | `apps/web/src/app/group/page.tsx` | Formulaire mandat : options `group_administration` + `group_secretary` ajoutées (6 mandats attribuables ; `group_owner` reste porté par `school_groups.owner_user_id`) | typecheck web + build | PASS (local) |

## Code existant conservé (vérifié par lecture, non réécrit)

| Tâche | Fichier / fonction | Preuve locale | Limite |
|-------|--------------------|---------------|--------|
| M02-001 contexte groupe | `apps/web/src/lib/session-view.ts` (requête `group_memberships`, labels 7 rôles, `landingRoute=/group`) | `session-view.test.ts` PASS | E2E NOT TESTED |
| M02-002 isolation | `20261207000002_lot05...sql` : RLS `group_memberships`/`group_school_links`/`group_policy_overrides`, `has_group_access()`, `is_group_owner()` | Revue policies ; `canAccessGroup()` testé domaine | Isolation A↔B réelle **NOT TESTED** (aucun cred DEV) |
| M02-003 permissions | `20261212152000_sf003_group_profiles.sql` CHECK 7 rôles ; `group/actions.ts` enum zod 7 rôles | Test domaine 7 rôles PASS | Matrice effective **NOT TESTED** |
| M02-004 responsabilités | `20261129180000_v4_01_security_core.sql` `v4_school_responsibilities` + `v4_has_responsibility()` | Revue migration | NOT TESTED E2E |
| M02-005 sélecteur | `group/page.tsx` sélecteur de groupe + `accessibleSchools` | Build PASS | NOT TESTED E2E |
| M02-006 owner | `group/actions.ts requireGroupManager()` ; RPC `is_group_owner` | Build PASS | NOT TESTED E2E |
| M02-007 director | enum `role_code` actions | Build PASS | NOT TESTED E2E |
| M02-008 pedagogy | `group/pedagogy/page.tsx`, `getGroupKpis()` | Build PASS | NOT TESTED E2E |
| M02-009 finance | `group/finance/page.tsx` ; `computeGroupConsolidatedTotals()` | Test domaine PASS | NOT TESTED E2E |
| M02-010 administration | voir corrections PR | Test domaine PASS | NOT TESTED E2E |
| M02-011 auditor | policies lecture `has_group_access`, écriture réservée owner (`v5_group_memberships_write`) | Revue RLS | NOT TESTED E2E |
| M02-012 secretary | voir corrections PR | Test domaine PASS | NOT TESTED E2E |
| M02-013 /group | `group/page.tsx` + `group-dashboard-client.tsx` (`GroupAggregatesTable`, export CSV sans PII) | `buildSafeGroupExportCsv` testé | NOT TESTED E2E |
| M02-014 admissions | `group/admissions/page.tsx` | Build PASS | NOT TESTED E2E |
| M02-015 communication | `group/communication/page.tsx` | Build PASS | NOT TESTED E2E |
| M02-016 finance | `group/finance/page.tsx` | Build PASS | NOT TESTED E2E |
| M02-017 hr | `group/hr/page.tsx` | Build PASS | NOT TESTED E2E |
| M02-018 pedagogy | `group/pedagogy/page.tsx` | Build PASS | NOT TESTED E2E |
| M02-019 policies | `group/policies/page.tsx`, `upsertSharedPolicy`, `upsertPolicyOverride` | Build PASS | NOT TESTED E2E |
| M02-020 navigation | `group/kpi.ts GROUP_DOMAIN_LINKS` | Build PASS | NOT TESTED E2E |
| M02-021 jeu de recette DEV | — | — | **NOT TESTED** (creds DEV absents) |
| M02-022 circuits | RPC `request/decide_group_school_link` (lot05) + actions | Revue SQL | **NOT TESTED** E2E |
| M02-023 délégations | `school/governance/delegations/page.tsx`, `approve/revokeDelegation` ; statut `group_memberships` | Build PASS | **NOT TESTED** E2E |
| M02-024 audit | `audit_logs` insérés par RPC lot05/int2_012 | Revue SQL | **NOT TESTED** E2E |
| M02-025 connexions Chromium | — | — | **NOT TESTED** |
| M02-026 matrice 49 accès | — | Architecture 7 rôles seule | **NOT TESTED** |
| M02-027 cas négatifs | policies restrictives lot05/v4 | Revue SQL | **NOT TESTED** |
| M02-028 régression M01 | suite complète repo | typecheck + tests + build de cette PR | cf. résultats PR/CI |
| M02-029 validation technique | CI GitHub Actions sur la PR | cf. lien PR | — |
| M02-030 publication | cette PR (non mergée) | SHA distant dans la PR | — |

## Non-régression de méthode

- Le registre `docs/macv/REGISTRE-PROGRESSION.csv` du dépôt (matrice d'audit
  244 sous-modules) n'a **pas** été réécrit : un statut CSV ne vaut pas preuve.
- Aucun statut « COMPLETED » nouveau n'est revendiqué pour les tâches dépendant
  de Supabase DEV : elles restent **NOT TESTED** ci-dessus.
- L'édition en place de la migration historique `20261215170000` a été annulée
  (`git restore`) : toute évolution passe par la nouvelle migration versionnée.
