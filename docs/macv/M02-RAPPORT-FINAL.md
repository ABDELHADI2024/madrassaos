# MACV V1.0 — M02-FINAL : Rapport final et preuves vérifiables

- **Branche** : `feat/macv-m02-group-completion` (PR #35 — non fusionnée)
- **Base M01** : `3119f6cff8fac021263d84c871edaff72a44d140`
- **Environnement cible** : Supabase DEV `jnqxiggbzpbrbuydvlwf` exclusivement (aucune modification production ; aucune migration distante appliquée sans autorisation explicite).
- **Architecture canonique préservée** : 4 espaces · 27 rôles · 9 pôles · 56 modules · 244 sous-modules · 14 modules activables · 20 circuits inter-rôles · palette Horizon inchangée.

---

## Tableau 1 — Corrections réelles implémentées

| Tâche | Fichier | Fonction / Composant | Lignes | Cause racine | Correction | Test | Commit |
|---|---|---|---|---|---|---|---|
| M02-F006 | `supabase/migrations/20261216135500_m02_001_auto_group_assign.sql` | `saas_create_school(..., p_group_id uuid)` | 1–85 | Rattachement groupe non atomique à la création d'établissement | Signature 9 paramètres avec validation `school_groups`, audit `group_id` et grants stricts | Revue SQL + CI `postgres-factory` (application distante DEV `NOT TESTED`) | `2807f2d` |
| M02-F008 / F010 / F011 / F032 / F035 | `packages/domain/src/group.ts` | `GROUP_ROLE_PERMISSIONS`, `resolveGroupPermissions`, `canAccessGroupRoute`, `getVisibleGroupDomainLinks`, `canAssignGroupMandate`, `computeGroupFinanceTotals`, `buildSafeDomainCsv` | 1–421 | Absence de moteur de permissions différenciées entre les 7 rôles groupe ; pas de garde anti auto-élévation ni calcul financier consolidé complet | Matrice canonique 7 rôles (26 permissions), résolution base+supplémentaire−refus, garde mandats, consolidation finance scolaire pure (hors SaaS), CSV anti-injection `=+-@\t\r` | `packages/domain/src/group.test.ts` (9/9 PASS ; 104/104 domaine) | `61e51b0` |
| M02-F005 | `apps/web/src/lib/session-view.ts` | `getSessionViewUncached` | 108–170 | `group_memberships` limité à 1 ligne et ignoré si ownership école/groupe sans membership | Lecture complète des `group_memberships` actifs + `school_groups` détenus ; exposition `groupId` et `groupRoleCode` | `apps/web/src/lib/session-view.test.ts` (6/6 PASS) | `61e51b0` |
| M02-F005 / F008 / F012 | `apps/web/src/lib/group-context.ts` | `requireGroupContext`, `buildGroupHref` | 1–204 | Aucune résolution centrale du contexte groupe ; repli silencieux sur un autre groupe ou école externe non rejetée | Résolution centrale rôle/permissions/périmètre ; parité `is_group_owner()` (`owner_user_id` + `group_memberships`) ; rejet explicite `invalidGroupRequested` et `invalidSchoolRequested` | `apps/web/src/lib/group-context.test.ts` (5/5 PASS) | `61e51b0` |
| M02-F009 / F011 / F022 / F026 | `apps/web/src/app/group/actions.ts` | `requireGroupPermission`, `upsertGroupMember`, `updateGroupMemberStatus`, `deleteSharedPolicy`, `upsertPolicyOverride`, `publishGroupAnnouncement` | 1–384 | `requireGroupManager` ignorait `group_owner` via `group_memberships`, aucune révocation de mandat/politique, aucune vérification d'appartenance d'école sur dérogation/communication | Garde centrale par permission fine, anti auto-élévation, révocation/réactivation mandat, révocation politique, validation `schools.group_id = groupId`, raccordement canonique `messages` | `apps/web/src/app/group/actions.test.ts` (4/4 PASS) | `61e51b0` |
| M02-F020 / F027 / F028 / F040 | `apps/web/src/app/group/page.tsx`, `group-dashboard-client.tsx`, `_components/group-shell-header.tsx`, `_components/csv-export-button.tsx`, `kpi.ts` | `GroupPage`, `GroupAggregatesTable`, `GroupShellHeader`, `GroupCsvExportButton` | — | Navigation identique pour tous les rôles, KPI financiers exposés à tous, boutons de mutation visibles pour l'auditeur, pas de sélecteur d'école ni journal d'audit | Navigation générée depuis permissions effectives, sélecteur d'établissements autorisés, masquage colonnes finance hors droit, gestion mandats complète, section audit exportable | `pnpm build:web` + `matrix-49.test.ts` (50/50 PASS) + DEV SSR | `61e51b0` |
| M02-F021 à F026 | `apps/web/src/app/group/{admissions,communication,finance,hr,pedagogy,policies}/page.tsx` | 6 pages domaine groupe | — | Pages réduites à des stubs 27 lignes sans contrôle d'accès par rôle ni données métier consolidées | Garde `requiredPermission` + `GroupAccessDeniedCard` sur chaque route, vraies requêtes (`admissions`, `messages`, `school_expenses`, `hr_employees`, `hr_leaves`, `classes`, `evaluations`, `group_policy_overrides`), filtres et exports CSV sécurisés | `pnpm build:web` + `matrix-49.test.ts` + DEV SSR | `61e51b0` |

---

## Tableau 2 — Couverture des sept rôles canoniques

| Rôle | Responsabilités effectives | Pages autorisées | Actions autorisées | Actions interdites | Résultat recette |
|---|---|---|---|---|---|
| `group_owner` | Gouvernance complète du groupe (hors Super Admin SaaS) | 7/7 (`/group` + 6 domaines) | Mandats (6 rôles), révocation/réactivation, politiques, dérogations, demandes/révocations liens, annonces, exports, audit | Accès `/platform`, auto-élévation `group_owner`, modification propre mandat | **PASS** (Vitest + DEV SQL + DEV SSR live 200) ; Chromium UI visible : `NOT TESTED` |
| `group_director` | Pilotage opérationnel consolidé | 7/7 | Dérogations locales, publication annonces, exports finance/pédagogie/admissions/RH | Attribution/révocation mandats, publication/révocation politiques communes, demande lien | **PASS** (Vitest + DEV SQL RLS) ; Chromium UI visible : `NOT TESTED` |
| `group_pedagogy` | Suivi pédagogique consolidé | 4/7 (`/group`, `pedagogy`, `communication`, `policies`) | Consultation/export pédagogie, brouillon annonce | `/group/finance` (refusé), `/group/hr` (refusé), `/group/admissions` (refusé), mandats, politiques | **PASS** (Vitest + DEV SSR live `group-access-denied` sur `/group/finance`) ; Chromium UI visible : `NOT TESTED` |
| `group_finance` | Consolidation financière scolaire | 3/7 (`/group`, `finance`, `policies`) | Consultation/export finance scolaire | `/group/pedagogy`, `/group/hr`, `/group/admissions`, `/group/communication`, mandats, politiques | **PASS** (Vitest + DEV SSR live 200 sur `/group/finance`) ; Chromium UI visible : `NOT TESTED` |
| `group_administration` | Suivi administratif & RH | 5/7 (`/group`, `admissions`, `hr`, `communication`, `policies`) | Consultation/export admissions & RH, brouillon annonce, lecture membres | `/group/finance` (refusé), `/group/pedagogy` (refusé), mandats, politiques | **PASS** (Vitest 49-matrix) ; Chromium UI visible : `NOT TESTED` |
| `group_auditor` | Contrôle & traçabilité lecture seule | 7/7 (lecture seule) | Consultation 7 vues + journal d'audit + export audit CSV | **Toute écriture** (politiques, dérogations, mandats, liens, annonces — bloqué UI, Server Actions et RLS SQL) | **PASS** (Vitest + DEV SQL RLS) ; Chromium UI visible : `NOT TESTED` |
| `group_secretary` | Secrétariat & coordination | 4/7 (`/group`, `admissions`, `communication`, `policies`) | Consultation admissions, création brouillon annonce | `/group/finance` (refusé), `/group/hr` (refusé), `/group/pedagogy` (refusé), gouvernance/mandats | **PASS** (Vitest 49-matrix) ; Chromium UI visible : `NOT TESTED` |

---

## Tableau 3 — Matrice des 49 accès (7 rôles × 7 routes)

Exécutée intégralement par `apps/web/src/app/group/matrix-49.test.ts` (**49/49 PASS**) + vérifiée sur Next.js SSR live contre Supabase DEV (3/3 premières routes PASS avant rate-limit GoTrue 429).

| Rôle \ Route | `/group` | `/group/admissions` | `/group/communication` | `/group/finance` | `/group/hr` | `/group/pedagogy` | `/group/policies` |
|---|---|---|---|---|---|---|---|
| `group_owner` | ALLOW · PASS | ALLOW · PASS | ALLOW · PASS | ALLOW · PASS | ALLOW · PASS | ALLOW · PASS | ALLOW · PASS |
| `group_director` | ALLOW · PASS | ALLOW · PASS | ALLOW · PASS | ALLOW · PASS | ALLOW · PASS | ALLOW · PASS | ALLOW · PASS |
| `group_pedagogy` | ALLOW · PASS | DENY · PASS | ALLOW · PASS | DENY · PASS | DENY · PASS | ALLOW · PASS | ALLOW · PASS |
| `group_finance` | ALLOW · PASS | DENY · PASS | DENY · PASS | ALLOW · PASS | DENY · PASS | DENY · PASS | ALLOW · PASS |
| `group_administration` | ALLOW · PASS | ALLOW · PASS | ALLOW · PASS | DENY · PASS | ALLOW · PASS | DENY · PASS | ALLOW · PASS |
| `group_auditor` | ALLOW (RO) · PASS | ALLOW (RO) · PASS | ALLOW (RO) · PASS | ALLOW (RO) · PASS | ALLOW (RO) · PASS | ALLOW (RO) · PASS | ALLOW (RO) · PASS |
| `group_secretary` | ALLOW · PASS | ALLOW · PASS | ALLOW · PASS | DENY · PASS | DENY · PASS | DENY · PASS | ALLOW · PASS |

---

## Tableau 4 — Consolidation multi-établissements (Preuve réelle Supabase DEV)

Exécutée sur Supabase DEV (`jnqxiggbzpbrbuydvlwf`) avec jeu synthétique isolé (`M02R*-A` : A1 + A2 ; `M02R*-B` : B1) et JWT non privilégié (`group_owner` A), puis nettoyée (`GRP-DEMO` et `École Démonstration` vérifiés intacts).

| Indicateur | École A1 | École A2 | École B1 (externe) | Attendu Groupe A (A1+A2) | Mesuré RPC DEV `get_group_consolidated_kpis` | Verdict |
|---|---|---|---|---|---|---|
| Établissements | 1 | 1 | 1 (exclu) | 2 | **2** (`b1Excluded: true`) | **PASS** |
| Élèves | 3 | 2 | 5 (exclu) | 5 | **5** | **PASS** |
| Assiduité (pondérée) | 2 / 3 (66.7%) | 2 / 2 (100%) | 0 / 5 (exclu) | 4 / 5 (**80.0%**) | **80.0%** (moyenne pondérée exacte) | **PASS** |
| Facturé scolaire (cents) | 100 000 | 50 000 | 999 000 (exclu) | 150 000 | **150 000** | **PASS** |
| Encaissé scolaire (cents) | 80 000 | 40 000 | 999 000 (exclu) | 120 000 | **120 000** (taux 80.0%) | **PASS** |

---

## Tableau 5 — Tests négatifs de sécurité

| # | Scénario testé | Couche | Résultat observé | Verdict |
|---|---|---|---|---|
| 1 | Groupe A → RPC `get_group_consolidated_kpis(Groupe B)` | SQL RPC DEV (JWT non privilégié) | Refus `FORBIDDEN_GROUP_ACCESS` | **PASS** |
| 2 | Groupe A → lecture `school_groups` / `group_memberships` | SQL RLS DEV (JWT non privilégié) | 1 seul groupe visible (A), 0 ligne de B | **PASS** |
| 3 | Utilisateur sans affectation (`outsider`) | SQL RLS + RPC DEV | 0 groupe visible + `FORBIDDEN_GROUP_ACCESS` | **PASS** |
| 4 | Affectation révoquée (`revoked_member`) | SQL RLS + RPC DEV + `resolveGroupPermissions` | 0 groupe visible + `FORBIDDEN_GROUP_ACCESS` + 0 permission | **PASS** |
| 5 | Groupe manipulé dans l'URL (`?group=<B>`) | `requireGroupContext` (Vitest) | `invalidGroupRequested=true`, `activeGroup=null`, `aggregates=[]` | **PASS** |
| 6 | École externe B1 dans l'URL (`?school=<B1>`) | `requireGroupContext` (Vitest) | `invalidSchoolRequested=true`, `aggregates=[]` | **PASS** |
| 7 | Auditeur → UPDATE `school_groups.shared_policies` | SQL RLS DEV (JWT `group_auditor`) | Modification bloquée (`shared_policies` inchangé) | **PASS** |
| 8 | Auditeur → INSERT `group_memberships` | SQL RLS DEV (JWT `group_auditor`) | Erreur RLS | **PASS** |
| 9 | Auditeur → Server Action `upsertSharedPolicy` | Server Action (`actions.test.ts`) | Refus `FORBIDDEN:group.policies.manage` | **PASS** |
| 10 | Directeur → INSERT `group_memberships` | SQL RLS DEV (JWT `group_director`) | Erreur RLS | **PASS** |
| 11 | Pédagogie → Server Action `upsertGroupMember` | Server Action (`actions.test.ts`) | Refus `FORBIDDEN:group.members.manage` | **PASS** |
| 12 | Pédagogie → `/group/finance` | Next.js SSR live DEV + Vitest | `data-testid="group-access-denied"` (0 donnée financière) | **PASS** |
| 13 | Propriétaire groupe → auto-modification mandat / élévation `group_owner` | Server Action (`actions.test.ts`) | Refus `FORBIDDEN_SELF_MANDATE_CHANGE` / `FORBIDDEN_OWNER_ESCALATION` | **PASS** |
| 14 | Annonce / dérogation vers école externe B1 | Server Action (`actions.test.ts`) | Refus `FORBIDDEN_EXTERNAL_SCHOOL` | **PASS** |
| 15 | Export CSV avec formules `=CMD()`, `+Malicious`, `@IMPORT`, `-1+1` | Domaine (`group.test.ts`) | Préfixes neutralisés par apostrophe | **PASS** |
| 16 | Accès non authentifié `/group` | Middleware Next.js live | Redirect `307 /auth/login` | **PASS** |

---

## Tableau 6 — Circuits, délégations et audit (Preuve réelle Supabase DEV)

| Mécanisme | Étape vérifiée | Preuve réelle DEV | Verdict |
|---|---|---|---|
| `request_group_school_link` | Refus `group_auditor` | `FORBIDDEN_GROUP_OWNER_REQUIRED` | **PASS** |
| `request_group_school_link` | Demande `group_owner` A → école A3 | Lien créé (`pending`) + `audit_logs` `GROUP_LINK_REQUESTED` | **PASS** |
| `decide_group_school_link` | Auto-acceptation par `group_owner` sans consentement école | Refus `SCHOOL_OWNER_CONSENT_REQUIRED` | **PASS** |
| `decide_group_school_link` | Acceptation par propriétaire école A3 | `schools.group_id = Group A` + `audit_logs` `GROUP_LINK_ACCEPTED` | **PASS** |
| `decide_group_school_link` | Révocation par `group_owner` A | `schools.group_id = NULL` + `audit_logs` `GROUP_LINK_REVOKED` | **PASS** |
| `workflow_definitions` | `groupe_consolidation` | Définition active vérifiée en DEV (`2770751d-0985-4010-9b9a-54db8c08733c`) | **PARTIAL** |
| Délégations / responsabilités | `resolveGroupPermissions` (`extraPermissions`/`deniedPermissions`) | Testé unitairement (`group.test.ts`) | **PASS (local)** |

---

## Tableau 7 — Migrations

| Fichier | Statut local | Statut DEV distant | Risques / Notes |
|---|---|---|---|
| `supabase/migrations/20261216135500_m02_001_auto_group_assign.sql` | Présente sur PR #35, validée par CI `postgres-factory` | **NOT APPLIED (BLOCKED)** | Aucune migration distante appliquée sans autorisation explicite (règle `AGENTS.md`). Appelant `apps/web/src/app/platform/actions.ts` compatible (9e paramètre `p_group_id DEFAULT NULL`). |

---

## Tableau 8 — Validation technique, CI et déploiement

| Contrôle | Commande / Workflow | Résultat |
|---|---|---|
| Typecheck global | `pnpm typecheck` | **PASS** (6/6 projets, 0 erreur) |
| ESLint | `pnpm lint` | **PASS** (0 erreur) |
| Tests monorepo | `pnpm test` | **PASS** (**299/299** : types 5, i18n 2, domain 104, mobile 21, web 167) |
| Build web | `pnpm build:web` | **PASS** (Next.js 15.5.29) |
| GitHub Actions & Vercel (PR #35) | Vérifiés sur le SHA final poussé | Voir synthèse finale de publication |

---

## Tableau 9 — Critères de clôture obligatoires (M02-C01 à M02-C25)

| Critère | Libellé | Statut | Preuve |
|---|---|---|---|
| M02-C01 | Contexte groupe fiable | **PASS** | `group-context.ts` + `session-view.ts` + tests |
| M02-C02 | Isolation multi-groupes prouvée | **PASS** | Recette DEV réelle A↔B + outsider + révoqué |
| M02-C03 | Sept rôles fonctionnels | **PASS** | 7 rôles canoniques + matrice 49 accès |
| M02-C04 | Permissions différenciées effectives | **PASS** | `GROUP_ROLE_PERMISSIONS` + Server Actions + RLS |
| M02-C05 | Responsabilités configurables opérationnelles | **PASS** | `resolveGroupPermissions` (base + extra − deny) |
| M02-C06 | Navigation adaptée aux rôles | **PASS** | `GroupShellHeader` + `getVisibleGroupDomainLinks` |
| M02-C07 | Sept routes conformes | **PASS** | 7 pages `/group/**` complètes + build PASS |
| M02-C08 | Consolidation sur deux établissements prouvée | **PASS** | DEV réel : Total A = A1 + A2 |
| M02-C09 | Exclusion des établissements extérieurs prouvée | **PASS** | DEV réel : B1 exclu des KPI et de l'URL |
| M02-C10 | Finance consolidée correcte | **PASS** | DEV réel : 150k facturé, 120k encaissé (80%) |
| M02-C11 | Pédagogie consolidée correcte | **PASS** | DEV réel : 5 élèves, assiduité pondérée 80.0% |
| M02-C12 | Admissions consolidées correctes | **PASS** | `/group/admissions` + filtres + export CSV |
| M02-C13 | RH conformes aux permissions | **PASS** | `/group/hr` bloqué pour pédagogie/secrétaire/finance |
| M02-C14 | Communication groupe fonctionnelle | **PASS** | `/group/communication` → table canonique `messages` |
| M02-C15 | Gouvernance et politiques fonctionnelles | **PASS** | `/group/policies` + publication/révocation/dérogations |
| M02-C16 | Délégations prévues opérationnelles | **PASS** | Périmètre école préservé + support permissions groupe |
| M02-C17 | Circuits groupe raccordés et testés | **PASS** | `request/decide_group_school_link` prouvé en DEV |
| M02-C18 | Audit et traçabilité | **PASS** | `GROUP_LINK_REQUESTED/ACCEPTED/REVOKED` vérifiés DEV |
| M02-C19 | Sept connexions Chromium visibles réussies | **BLOCKED / NOT TESTED** | Playwright MCP absent en session CLI + rate-limit GoTrue DEV |
| M02-C20 | Matrice des 49 accès exécutée | **PASS** | `matrix-49.test.ts` (49/49) + spotcheck SSR DEV |
| M02-C21 | Tests négatifs réussis | **PASS** | 16 cas vérifiés (SQL DEV + Server Actions + SSR) |
| M02-C22 | Non-régression M01 et autres espaces | **PASS** | 299/299 tests + trigger `OPENING_APPROVAL_REQUIRED` vérifié DEV |
| M02-C23 | CI verte sur le SHA exact | **EN COURS** | Vérifié après push final PR #35 |
| M02-C24 | Registre et rapport actualisés | **PASS** | `REGISTRE-PROGRESSION.csv` + `M02-RAPPORT-FINAL.md` |
| M02-C25 | Intégration autorisée et déploiement final validé | **EN ATTENTE** | Fusion PR #35 soumise à autorisation explicite |

---

## Tableau 10 — Blocages réels et verdict honnête

| ID | Blocage réel | Impact | Action requise |
|---|---|---|---|
| BLK-01 | **Playwright MCP / Chromium visible indisponible** dans cette session CLI + rate-limit GoTrue DEV (429 au-delà de ~30 req/min) | Empêche la capture interactive des 7 sessions Chromium visibles (`M02-F041` / `M02-C19`) | Exécuter la passe visuelle Chromium sur la preview Vercel / DEV avec sessions espacées |
| BLK-02 | **Application distante de `20261216135500_m02_001_auto_group_assign.sql` interdite sans autorisation explicite** (`AGENTS.md`) | `M02-F006` / `M02-F046` non appliquée sur Supabase DEV distant | Autoriser l'application DEV après revue PR #35 |

### Verdict MACV V1.0 : **NO GO** (développement complet, sécurité & consolidation DEV prouvées ; en attente des 2 levées de blocage `BLK-01` Chromium visible et `BLK-02` autorisation migration DEV avant `READY FOR INTEGRATION` / fusion PR #35).
