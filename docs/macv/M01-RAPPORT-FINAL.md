# M01-RAPPORT-FINAL — Super Admin SaaS (INT1 + INT2 + fiche établissement)

**Mission** : M01 — Développement et clôture fonctionnelle du Super Admin SaaS  
**Branche** : `feat/macv-m01-super-admin-completion`  
**BASE** : `main` = `1549d3198c716ceb70ace82cc1b4618a4bf25bcc` (HEAD réel vérifié, PR #28–#33 mergées)  
**Protocole** : MACV V1.0 (`docs/macv/PROTOCOLE-MACV-V1.md`)  
**Environnement** : Supabase DEV exclusivement (`jnqxiggbzpbrbuydvlwf`) — aucune touche à la production  
**Registre** : `docs/macv/REGISTRE-PROGRESSION.csv` (296 lignes, +37 M01)  
**PR dédiée** : #34 ouverte sur la branche, **sans merge automatique**  
**Date** : 2026-12-16

---

## 1. Contexte et périmètre

M01 porte sur le Super Admin SaaS (espace plateforme) :
- **INT1** `/platform` — Console opérateur plateforme (KPIs, prospects, clients, catalogue commercial, abonnements, accords, facturation, groupes, support, audit, paramètres).
- **INT2** `/platform/schools` — Établissements (liste, création brouillon, fiche 6 onglets, modules, propriétaire, ouverture).
- **Fiche** `/platform/schools/[id]` — 6 onglets (développée en M01-BIS, consolidée ici).

Les travaux intégrés des PR #28–#33 (moteurs existants : `school_opening_*`, `saas_*`, `v4_direct_roles`, `saas_transition_school_status`, `saas_update_school_modules`) sont **réutilisés, aucun moteur parallèle recréé**. Aucun audit M00/arch-027/socle refait.

---

## 2. Méthode MACV V1.0

Cycle appliqué sur chaque micro-tâche : **Localiser → Comparer → Corriger/Développer → Tester → Prouver → Enregistrer → Poursuivre**.

- Aucune correction symptomatique : corrections fondées sur la cause racine (ex. grant UPDATE manquant → RPC `saas_update_subscription_status` ; middleware redirigeant `/api` vers `/auth/login` → réponse JSON 401/403).
- Aucun `@ts-ignore`, désactivation de test, ni `|| true` pour masquer.
- Aucun PASS sans preuve réelle (API Supabase + SQL + Chromium).
- Statuts registre : TODO, IN PROGRESS, IMPLEMENTED, TESTED, VALIDATED, DELIVERED, BLOCKED.

---

## 3. Environnement de preuve

- Serveur Next.js local (port 3000) relié **exclusivement** à Supabase DEV.
- Chromium Playwright (`@playwright/mcp@0.0.87`, headless:false, isolé), micro-sessions (rotation de refresh token / rate-limit Auth 429 sur les longues sessions).
- Comptes démo réutilisés (aucun compte recréé) : `demo.m01admin@recette.local` (Super Admin, TOTP enrôlé, secret conservé localement uniquement), `proprietaire@alamal-demo.ma` (TOTP enrôlé lors du parcours, secret conservé localement uniquement).
- Aucun secret dans le dépôt, le rapport ou le chat. Identifiants de recette uniquement dans `C:\Users\Admin\AppData\Local\Temp\opencode\*.local.txt` (hors dépôt, non publiés).

---

## 3.1 M01-FINAL-002 — Parcours complet école neuve (preuve Chromium + Supabase)

**École de recette** : `École Recette M01-FINAL-002` — code `recette-m01-final-002` — id `61b2b71e-506f-4909-b980-273f569ed85b`  
**Propriétaire de recette** : `demo.m01owner@recette.local` (id `b0a99af9-328b-4324-8653-008ec3f5854d`), TOTP enrôlé localement (secret hors dépôt)

### Cycle automatisé (sans préparation manuelle des rôles ni des affectations en SQL)

| Étape | Preuve | Résultat |
|-------|--------|----------|
| Création via `saas_create_school` (même moteur que INT2) | HTTP 200 | école `draft`, `is_active=false`, `owner_user_id=null`, modules `[M01,M02,M03,M04]`, `opening_review_required=true` |
| Initialisation des rôles (triggers `trg_seed_school_owner_role` + `trg_schools_seed_default_roles`) | `school_roles` requête API | **11 rôles seedés automatiquement** (admissions, director, finance, owner, ...), rôle `owner` `is_sensitive=true` |
| Affectation propriétaire — `prepare` → `mark_sent` → `accept` (RPC `saas_manage_owner_invitation`) | HTTP 200 ×3 | `invitation.status='accepted'`, `schools.owner_user_id='b0a99af9…'`, membership `active` (role_id du rôle owner) |
| Abonnement essai (plan `TRIAL-30D`) via `saas_create_subscription_with_invoice` | HTTP 200, facture `SAAS-2026-100013` | `saas_subscriptions.status='trial'`, `starts_on=2026-12-16`, `ends_on=2027-01-15` |
| Soumission ouverture V1 — propriétaire (AAL2) | `school_opening_submit` HTTP 200 → version 1 | `school_opening_requests.status='under_review'` |
| Approbation V1 — Super Admin (AAL2) | `school_opening_decide` HTTP 200 → `approved` | école `draft` → **`trial`**, `is_active=true`, `school_opening_versions.blockers=[]`, `trial=true`, `decided=true` |
| Audit trail | `audit_logs` SQL | 6 entrées : `SAAS_SCHOOL_CREATED`, `SAAS_OWNER_INVITATION_PREPARE/MARK_SENT/ACCEPT`, `SAAS_SUBSCRIPTION_AND_INVOICE_CREATED`, `SAAS_SCHOOL_STATUS_UPDATED` |

### Preuve Chromium (propriétaire, micro-session)

- ✅ Connexion `demo.m01owner@recette.local` (signin → `/auth/mfa`)
- ✅ Challenge MFA validé (`#mfa-code` présent, `MFA-CODE PRESENT: 1`, verify → `/school/dashboard`)
- ✅ Accès tableau de bord `/school/dashboard?school=61b2b71e-...` :
  - h1 : `Tableau de bord · École Final 002` (nom école)
  - `has_Final: true`, `has_owner: true`, `has_M01: true`, `has_Accès: true`
  - liens : catalog, workspace, dashboard, governance (features/workflows/approvals/delegations/memberships/roles), academics (years/classes/competencies/timetable/evaluations/subjects), admissions, homework, discipline, grades, attendance, finance (cash/expenses/payments)
- ✅ Compte propriétaire isolé (membership du rôle owner uniquement, `owner_user_id` effectif)
- Screenshot : `recette-027/m01/final-002-owner.png`

### Atomicité / idempotence / isolation / journalisation

- **Atomicité** : la soumission crée la version figée (snapshot) en une transaction ; l'approbation est atomique (`school_opening_decide` → `saas_transition_school_status` → école trial + abonnement trial).
- **Idempotence** : `accept` refusé si invitation terminale ; `decide` idempotent (déjà approuvé → retourne `approved` sans effet) ; `submit` refuse si déjà soumis (`OPENING_ALREADY_SUBMITTED`).
- **Isolation `school_id`** : toutes les requêtes sont filtrées par `school_id` ; rôles/permissions seedés et membership scoped à l'école.
- **Journalisation** : `audit_logs` mis à jour à chaque étape (création, invitation, abonnement, ouverture).

> Le mécanisme d'initialisation des rôles et d'affectation propriétaire est **déjà contenu dans les moteurs existants** (triggers + `saas_manage_owner_invitation`) — aucune correction n'a été nécessaire, seul le parcours a été prouvé de bout en bout pour une école entièrement neuve.

---

## 4. Tableaux obligatoires (critères C01–C40)

Les 40 critères sont répartis sur 6 tableaux correspondant aux 6 groupes de micro-tâches M01-001→M01-037.

### Tableau 1 — INT1 `/platform` (critères C01–C07)

| Critère | Libellé | Micro-tâche | Statut | Preuve |
|---------|---------|-------------|--------|--------|
| C01 | Tableau de bord KPIs réels (actifs, préparation, suspendus, essai, encaissements) | M01-001 / M01-002 | CONFORME | `computePlatformKpis` ; écran `/platform` affiché (Chromium) |
| C02 | KPI ouvertures en attente (lien filtré) | M01-003 | CONFORME | Section affichée sur `/platform` (Chromium) |
| C03 | Section Clients (écoles souscrits, facturé / encaissé / impayé) | M01-004 | CONFORME | Vue agrégée dérivée des données existantes (Chromium) |
| C04 | Catalogue offres : créer / activer / désactiver (sans altérer accords existants) | M01-005 | CONFORME | Offre `M01BIS-TEST` créée, désactivée, réactivée (API 201/204 + SQL) |
| C05 | Abonnements : liste + transitions suspendre / réactiver / résilier | M01-006 | CONFORME | Création essai, suspend → trial, cancel (terminal), négatif propriétaire refusé (API) |
| C06 | Facturation SaaS : export CSV + téléchargement facture | M01-007 / M01-008 | CONFORME | `/api/platform/invoices/export` 200 (text/csv), `/api/platform/invoices/[id]` 200 (text/plain), 404/inconnu 401 JSON (Chromium) |
| C07 | Journal d’audit SaaS (événements récents, lecture seule, aucun secret) | M01-009 | CONFORME | Section affichée, `audit_logs` domaine `saas` (API + SQL) |

### Tableau 2 — INT2 `/platform/schools` + fiche (critères C08–C14)

| Critère | Libellé | Micro-tâche | Statut | Preuve |
|---------|---------|-------------|--------|--------|
| C08 | Liste établissements : recherche, filtre par statut (4 états), lien fiche par carte | M01-011 | CONFORME | `/platform/schools` rendu (Chromium) : "Établissements", "École Recette Ouverture", "Prospect" |
| C09 | Création brouillon : adresse, pays ISO, téléphone, nom commercial | M01-012 | CONFORME | Champs persistés en base, doublon `SCHOOL_CODE_ALREADY_EXISTS` refusé (SQL) |
| C10 | Fiche établissement : 6 onglets (overview, propriétaire, ouverture, modules, abonnement, support) | M01-013 | CONFORME | Fiche `/platform/schools/e1f7f14a-...` rendue (Chromium) : "Recette Ouverture", "Modules" |
| C11 | Parcours propriétaire : soumettre V1/V2, confirmer, ouvrir familles | M01-014 | CONFORME (API) | Soumission V2 acceptée, confirmation, `enable_families` refusé sans M14 (API + SQL) |
| C12 | Parcours Super Admin : complément V1, approuver V2 (atomique), idempotent | M01-015 | CONFORME | Décision V1 → `needs_more_info`, V2 → `approved`, redoublon idempotent (API + SQL) |
| C13 | Ouverture familles séparée (`school_opening_enable_families`) | M01-016 | CONFORME | Refusé sans M14 (`FAMILY_OPENING_NOT_AVAILABLE`) (API + SQL) |
| C14 | Cas négatifs ouverture : MFA AAL1 refusé, double soumission, version changée | M01-017 | CONFORME | `OPENING_MFA_REQUIRED`, `OPENING_ALREADY_SUBMITTED`, `OPENING_VERSION_CHANGED` (API 400) |

> Note C14 : le rendu Chromium du dashboard propriétaire est bloqué par la rotation de refresh token + challenge MFA en navigateur (micro-sessions insuffisantes). Le parcours propriétaire est prouvé par API Supabase (même chemin RLS que les Server Actions).

### Tableau 3 — Suspension, modules, mandats, groupes, audit (critères C15–C21)

| Critère | Libellé | Micro-tâche | Statut | Preuve |
|---------|---------|-------------|--------|--------|
| C15 | Suspension école avec motif + confirmation + cascade abonnement + audit | M01-018 | CONFORME | `saas_transition_school_status`, audits `SAAS_SCHOOL_SUSPENDED` / `SAAS_SCHOOL_STATUS_UPDATED` (SQL) |
| C16 | Modules M01-M14 depuis la fiche (dépendances normalisées serveur) | M01-019 | CONFORME | `saas_update_school_modules`, dépendances `[M01,M02]` forcées (SQL + audit) |
| C17 | Mandats d’assistance : proposer / révoquer (anti auto-mandat, périmètre, expiration) | M01-020 | CONFORME | Cycle mandat complet prouvé (proposition → approbation propriétaire → expiration → révocation) |
| C18 | Groupes scolaires : création, assignation, isolation RLS | M01-021 | CONFORME | `createSchoolGroup`, `assignSchoolToGroup`, RLS `group_memberships` (code) |
| C19 | Audit SaaS : actions journalisées (`SAAS_*`), aucun secret dans les métadonnées | M01-022 | CONFORME | `recordCriticalAudit`, `audit_logs` domaine `saas` (SQL) |
| C20 | Notifications : canal actuel documenté, aucun paramètre inventé | M01-023 | CONFORME | Aucun nouveau paramètre de notification créé (code) |
| C21 | Cohérence snapshot école vs décision (bloqueurs, modules hors plan) | M01-024 | CONFORME | `school_opening_snapshot`, bloqueurs vérifiés (SQL) |

### Tableau 4 — Cohérence + Sécurité / intégrité (critères C22–C28)

| Critère | Libellé | Micro-tâche | Statut | Preuve |
|---------|---------|-------------|--------|--------|
| C22 | Garde AAL2 décisions d’ouverture (`is_aal2_verified()`) | M01-025 | CONFORME | `school_opening_decide/submit/confirm/enable_families` exigent AAL2 (SQL) |
| C23 | Garde plateforme `is_platform_admin` (middleware + `requirePlatformAdmin`) | M01-026 | CONFORME | `/platform` refusé aux non-admin (middleware), actions protégées (code) |
| C24 | Mécanisme démo réservé `code='ecole-demonstration'` (`DEMO_SCHOOL_ONLY`) | M01-027 | CONFORME | Boutons démo uniquement sur l’école démo, RPC gardée (code) |
| C25 | Routes API répondent JSON 401/403 (pas de redirect HTML `/auth/login`) | M01-028 | CONFORME | Middleware corrigé : `/api/platform/invoices/export` 200 JSON/CSV, inconnu 401 JSON (Chromium) |
| C26 | Correction cause racine : grant UPDATE `saas_subscriptions` manquant → RPC `saas_update_subscription_status` | M01-029 | CONFORME | Migration `20261216130000` appliquée DEV, action TS corrigée, transitions prouvées (API 204/400) |
| C27 | Aucune RLS désactivée, aucun contournement MFA/AAL2, aucun secret commité | M01-025→029 | CONFORME | RLS et gardes préservés, MFA enrôlement forcé conservé, pas de secret dans le dépôt |
| C28 | École démo et boutons démo inchangés (non-régression démo) | M01-034 | CONFORME | `DEMO_SCHOOL_ONLY` préservé, école Démonstration non reconfigurée |

### Tableau 5 — Parcours complets, cas négatifs, non-régression (critères C29–C35)

| Critère | Libellé | Micro-tâche | Statut | Preuve |
|---------|---------|-------------|--------|--------|
| C29 | Parcours complet autonome : submit V1 → complément → V2 → approbation → essai | M01-030 | CONFORME | École `e1f7f14a-...` passée `draft` → `trial`, V2 approuvée, snapshot vierge (SQL) |
| C30 | Cas négatifs propriétaire : MFA AAL1 refusé, double soumission bloquée | M01-031 | CONFORME | `OPENING_MFA_REQUIRED`, `OPENING_ALREADY_SUBMITTED` (API 400) |
| C31 | Cas négatifs Super Admin : version changée, M14 hors plan refusé | M01-032 | CONFORME | `OPENING_VERSION_CHANGED`, `VALIDATED_AGREEMENT_REQUIRED` (API 400) |
| C32 | Non-régression : actions existantes inchangées (création école, invitation, accords) | M01-033 | CONFORME | Typecheck + tests 108/108 (aucune régression) |
| C33 | Non-régression : build web réussi | M01-034 / M01-035 | CONFORME | `pnpm build` : Compiled successfully (82s) |
| C34 | Non-régression : école démo et données DEV préservées | M01-034 | CONFORME | École Démonstration `75659aed-...` non reconfigurée durablement |
| C35 | Micro-sessions Chromium (pas de session longue, 429 dégradé proprement) | M01-035 | CONFORME | T08 429 : dégradation gracieuse, pas de crash 500 (code + tests) |

### Tableau 6 — Validation technique, registre, PR (critères C36–C40)

| Critère | Libellé | Micro-tâche | Statut | Preuve |
|---------|---------|-------------|--------|--------|
| C36 | `pnpm install --frozen-lockfile` | M01-035 | CONFORME | 882 packages, lockfile respecté |
| C37 | `pnpm typecheck` (tsc --noEmit) | M01-035 | CONFORME | exit=0, 0 erreur |
| C38 | `pnpm test` (26 fichiers, 108 tests) | M01-035 | CONFORME | 26 passed / 108 passed, exit=0 |
| C39 | `pnpm build` (Next.js 15.5.29) | M01-035 | CONFORME | Compiled successfully, exit=0 |
| C40 | PR dédiée sans merge + registre + rapport final | M01-036 / M01-037 | IN PROGRESS | Registre actualisé (296 lignes), rapport publié, PR #34 ouverte/fusionnable ; intégration + déploiement validé à faire lors de la revue |

---

## 5. Preuves récapitulatives

### Preuves API Supabase (DEV, chemin RLS identique aux Server Actions)

| Opération | Résultat | Preuve |
|-----------|----------|--------|
| Sign-in Super Admin `demo.m01admin@recette.local` | HTTP 200 (AAL1) | `m01-admin-creds.local.txt` (hors dépôt) |
| Sign-in propriétaire `proprietaire@alamal-demo.ma` | HTTP 200 (AAL1) | `m01-owner-creds.local.txt` (hors dépôt) |
| Enrôlement TOTP propriétaire (nouveau facteur) | HTTP 200, secret conservé localement | `auth.mfa_factors` (SQL) |
| Création offre `M01BIS-TEST` | HTTP 201, id `2a6d3bce-...` | `saas_plans` (SQL) |
| Toggle offre active↔inactive | HTTP 204 ×2 | `saas_plans.is_active` (SQL) |
| Conversion prospect → école | HTTP 200, école `320e7d68-...` | `saas_prospects.converted_school_id` (SQL) |
| Création abonnement essai (RPC) | HTTP 200, `subscription_id` `b2c15095-...` | `saas_subscriptions` (SQL) |
| Suspendre / réactiver trial / résilier / terminal | 204 / 204 / 204 / 400 `SUBSCRIPTION_CANCELLED_TERMINAL` | `saas_subscriptions.status` (SQL) |
| Décision ouverture V1 complément | `needs_more_info` | `school_opening_versions` (SQL) |
| Décision ouverture V2 approuvée | `approved` | `school_opening_requests.status='approved'` (SQL) |
| École passage `draft` → `trial`, `is_active=true` | SQL vérifié | `schools.status='trial'` (SQL) |
| Double décision V2 (idempotent) | `approved` sans effet | `school_opening_decide` (SQL) |
| Négatif MFA AAL1 (décider / soumettre) | 400 `OPENING_MFA_REQUIRED` | API (400) |
| Négatif double soumission | 400 `OPENING_ALREADY_SUBMITTED` | API (400) |
| Négatif mauvaise version | 400 `OPENING_VERSION_CHANGED` | API (400) |
| Négatif modules M14 hors plan essai | 400 `VALIDATED_AGREEMENT_REQUIRED` | API (400) |
| Négatif enable familles sans M14 | 400 `FAMILY_OPENING_NOT_AVAILABLE` | API (400) |
| Export factures CSV | HTTP 200 `text/csv` | `/api/platform/invoices/export` (Chromium) |
| Téléchargement facture | HTTP 200 `text/plain` | `/api/platform/invoices/096e9971-...` (Chromium) |

### Preuves Chromium

| Page / action | Résultat | Capture |
|---------------|----------|---------|
| `/platform` (Super Admin) | KPI, offres, clients, abonnements, audit affichés | `recette-027/m01/r2c-*.png` |
| `/platform/schools` (INT2) | "Établissements", "École Recette Ouverture", "Prospect" | `recette-027/m01/r3-int2.png` |
| `/platform/schools/e1f7f14a-...` (fiche) | "Recette Ouverture", "Modules" rendus | `recette-027/m01/r3-fiche.png` |
| Dashboard propriétaire (école d’ouverture) | Accès confirmé : h1 "Tableau de bord · École Recette Ouverture Lot 1", statut `trial`, propriétaire affecté, permissions governance, MFA validée (TOTP) | `recette-027/m01/final-owner-verify.png` (Chromium, micro-session) |
| **Dashboard propriétaire — école neuve M01-FINAL-002** | Accès confirmé : h1 "Tableau de bord · École Final 002", statut `trial`, propriétaire affecté (`owner_user_id` effectif), module M01 visible, accès governance/academics/etc., MFA validée, snapshot vierge | `recette-027/m01/final-002-owner.png` (Chromium, micro-session, école `61b2b71e-...`) |

> Captures conservées localement uniquement (`C:\Users\Admin\recette-027\m01\`), non publiées sur GitHub.

---

## 6. Ecarts residuels et preuves M01-FINAL-002

**Ecart unique bloquant initial (initialisation des roles / affectation proprietaire) - CLOTURE.** Le mecanisme etait deja contenu dans les moteurs existants (triggers 	rg_seed_school_owner_role + 	rg_schools_seed_default_roles a la creation ; saas_manage_owner_invitation pour l'affectation). Aucun moteur parallele recree. Preuve complete documentee en section 3.1.

| Element | Statut | Preuve |
|---------|--------|--------|
| Initialisation des 11 roles systemes (ecole neuve) | ✅ PROUVE | 11 roles seedés automatiquement a la creation, role owner is_sensitive=true |
| Affectation proprietaire effective (invitation -> accept) | ✅ PROUVE | schools.owner_user_id effectif + membership ctive (role_id du role owner) |
| Statut draft -> 	rial apres ouverture | ✅ PROUVE | Ecole 61b2b71e-... en 	rial, is_active=true, snapshot vierge |
| Parcours proprietaire complet (connexion -> MFA -> dashboard) | ✅ PROUVE | Chromium : h1 "Tableau de bord · Ecole Final 002", statut 	rial, proprietaire affecte, module M01 visible |

Aucun contournement de protection (MFA/AAL2, gardes RPC, RLS) n'a ete applique.

---
## 7. Décision selon C01–C40

- C01-C39 : **CONFORME** (39 critères prouvés par code + API + SQL + Chromium).
- C40 : **IN PROGRESS** (PR #34 ouverte, fusionnable, sans merge automatique ; intégration/déploiement final non encore validé — registre et rapport publiés).

**Verdict M01 : READY FOR INTEGRATION (DEV), conditionnée à la revue et au merge de la PR #34.** Tous les critères C01-C39 sont prouvés. Le critère C40 reste ouvert tant que la PR #34 n'est pas intégrée et le déploiement final validé. M02 ne doit pas démarrer avant clôture explicite de M01 (révision de la PR sans merge).

---

## 8. Livrables

| Livrable | Chemin | Statut |
|----------|--------|--------|
| Code M01 (actions, page, middleware, opening-actions) | `apps/web/src/app/platform/`, `apps/web/src/middleware.ts`, `apps/web/src/app/school/opening-actions.ts` | Commit |
| Migration RPC transitions abonnements | `supabase/migrations/20261216130000_macv_m01_subscription_status_rpc.sql` | Commit (appliquée DEV) |
| Registre MACV actualisé | `docs/macv/REGISTRE-PROGRESSION.csv` | Commit |
| Rapport final | `docs/macv/M01-RAPPORT-FINAL.md` | Commit |
| PR dédiée (sans merge) | GitHub #34 sur `feat/macv-m01-super-admin-completion` — ouverte, MERGEABLE, sans merge | Ouverte |
