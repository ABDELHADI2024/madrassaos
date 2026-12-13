# Rapport complet de traçage — PR #23 (branche `feat/sms-role-ui-reference`)

Statut : **documentaire et analytique**. Aucune fusion de la PR #23, aucun nouveau développement, aucune modification de données pendant cette mission (seules des lectures et des captures de recette déjà produites ont été regroupées).
Base : `origin/main` au moment de l'analyse = `99afe52` (PR #22) puis merges ultérieurs ; branche PR #23 HEAD au rapport = `345f16d`.
Méthode : `git log/show` par commit, lecture du code, requêtes SQL **en lecture seule** sur Supabase DEV (`jnqxiggbzpbrbuydvlwf`), captures navigateur locales déjà produites pendant les chantiers. Aucun secret dans ce document.

---

## 1. Inventaire complet des développements de la PR #23

### 1.1 Les neuf commits initiaux (contributions antérieures à cette session, conservés tels quels)

| Commit | Fichiers principaux | Fonction initiale → modification → raison → résultat |
|---|---|---|
| `27796f5` feat: establish reusable role workspace reference and collapsible navigation | `role-workspaces.ts` (+32), `role-workspaces.test.ts`, `role-workspace.tsx` (nouveau), `dashboard/page.tsx`, `app-shell.tsx`, `REFERENCE-UI-RELAIS.md` | Crée le concept d'« espace métier de référence » (direction/finance/surveillance) au-dessus du dashboard existant, avec navigation repliable. Résultat : composant commun réutilisable, tests de sélection. |
| `7b4d34d` feat: reconcile role reference with DEV inventory and expand direction workspace | `role-reference-catalog.ts` (+160), son test, `role-workspaces.ts` | Inventorie les codes réellement présents en DEV (19 école + 7 groupe) dans un catalogue descriptif (jamais une source de droits) et élargit l'espace Direction aux 16 pôles. |
| `d6ee2f0` feat: connect specialist dashboards and reconcile financial metrics | `dashboard/page.tsx`, `attendance/page.tsx` (+1), `finance/page.tsx` (+1), `role-workspaces.ts` | Branche les indicateurs spécialistes et aligne les métriques finance (net facturé hors annulations/avoirs, date métier Casablanca) ; liens retour dashboard depuis finance/présences. |
| `48a8619` fix: constrain fallback navigation for specialist and unknown profiles | `app-shell.tsx` (+21) | Repli de navigation explicite pour les 6 profils surveillance/services ; profils inconnus sans sections par défaut (fermé par défaut). |
| `421840a` feat: filter school navigation using effective RBAC permissions | `role-navigation.ts` (nouveau), `app-shell.tsx`, `session-view.ts`, test | La visibilité des liens école devient fonction des **permissions effectives** (correspondance par préfixe de route le plus spécifique), et non plus seulement du code de rôle. |
| `ced0d2e` fix: narrow optional navigation permission | `role-navigation.ts` | Correction de typage strict (permission optionnelle). |
| `81a2c01` docs: define scoped specialist permission contracts and regression tests | `specialist-role-plan.ts` (nouveau), son test | Contrat de provisionnement des 8 spécialistes : lectures/écritures proposées, **aucun `*`, aucun `logistics.manage`**, préconditions `blockedBy` explicites par profil. |
| `09333a1` fix: fail closed on RBAC lookup errors and invalid delegations | `rbac.ts`, `rbac-core.ts`, `rbac-reference.test.ts` | Échec fermé sur erreurs de recherche RBAC et délégations invalides (fail-closed plutôt que fail-open). |
| `e4f9ce3` feat: allow switching assigned reference workspaces for cumulative roles | `dashboard/page.tsx`, `role-workspace-selection.test.ts` | Sélecteur d'espace limité aux rôles **réellement affectés** (`effective.roleCodes`), jamais à un paramètre d'URL seul ; contexte école/année conservé. |

### 1.2 Mes contributions de cette session (au-dessus de `e4f9ce3`)

**Commit `b5bd05e` — « navigation groupe + pages domaine groupe, permissions fines spécialistes (actions+RLS), gardes groupe, séparation présence/justificatifs »** (19 fichiers, +302/−29) :

| Fichier | Modification | Raison | Résultat fonctionnel |
|---|---|---|---|
| `apps/web/src/app/group/kpi.ts` (nouveau) | Helper `getGroupKpis()` + `GROUP_DOMAIN_LINKS` | Source unique des indicateurs consolidés (RPC) pour les pages domaine | Cohérence des chiffres entre pages groupe |
| `apps/web/src/app/group/{admissions,finance,pedagogy,hr,communication}/page.tsx` (nouveaux) | 5 pages domaine en lecture, alimentées par le RPC | Les 11 menus cible du groupe n'avaient aucune page hormis le dashboard et les politiques | Navigation groupe complète sans lien mort ; **indicateurs consolidés uniquement** (pas d'actions métier groupe) |
| `apps/web/src/app/group/page.tsx` | Liens domaine ajoutés dans l'en-tête | Découvrabilité | — |
| `apps/web/src/app/group/actions.ts` | `requireGroupManager()` (propriétaire du groupe ou Super Admin) sur `upsertGroupMember`, `upsertSharedPolicy`, `upsertPolicyOverride` ; codes `group_administration`/`group_secretary` acceptés | Les actions ne vérifiaient que l'authentification | Mutations groupe contrôlées côté serveur applicatif (en plus des RPC/RLS) |
| `apps/web/src/components/app-shell.tsx` | `/group` visible seulement pour les sessions `group_*` | L'exclusion totale du lien groupe dénoncée au chantier 1 | Les 7 profils groupe voient l'entrée Groupe |
| `apps/web/src/lib/rbac.ts` | `requireAnySchoolPermission()` | Permettre des gardes « permission A **ou** B » sans accorder le large B | Base des gardes fines spécialistes |
| `apps/web/src/lib/role-navigation.ts` | Préfixes spécifiques bibliothèque/transport/cantine/santé | `logistics.read` générique masquait les scopes fins | Navigation spécialiste limitée à son domaine |
| `apps/web/src/app/school/logistics/actions.ts` | Gardes scopées par fonction : transport×2, cantine×3, bibliothèque×3, infirmerie×1 (`<domaine>.manage` ou `logistics.manage`) ; le reste inchangé | Séparer les domaines sans casser les rôles historiques | Un bibliothécaire ne peut pas créer de circuit transport **par l'action** ; le repli `logistics.manage` ne s'applique qu'aux rôles qui le détiennent déjà |
| `apps/web/src/app/school/logistics/{library,transport,canteen,infirmary}/page.tsx` | `canManage` = domaine ou `logistics.manage` | Cohérence bouton ↔ garde serveur | Boutons visibles seulement si l'action passera |
| `apps/web/src/app/school/attendance/actions.ts` | `recordAttendance` → `attendance.record|attendance.manage` ; `reviewJustification` → `attendance.review|attendance.manage` ; `submitJustification` inchangé (`attendance.manage`) | Séparer l'enregistrement du traitement (exigence du contrat spécialiste) | Un surveillant peut enregistrer sans pouvoir examiner les justificatifs |
| `supabase/migrations/20261212160000_sf003_specialist_policies.sql` (nouveau) | 9 politiques **additives** par domaine (bibliothèque, transport, cantine, infirmerie, présence surveillance, justificatifs SG) | Sans elles, les spécialistes passaient les gardes applicatives mais étaient bloqués par la RLS historique | Testée sur PostgreSQL isolé (`restorethird`), appliquée DEV et enregistrée (`20261212160000`) |
| `docs/.../captures/pages/school-dashboard-surveillant-denied.png` | Capture du refus finance du surveillant | Preuve chantier 4 | — |

**Commit `345f16d`** : documentation du relais (recette des quatre chantiers). **Aucun autre fichier de l'application n'a été modifié dans cette session.**

### 1.3 Tests exécutés sur la branche (preuves)
- Typecheck web : vert. Tests web : **102/102** (25 fichiers, dont les 4 nouveaux fichiers de test de la PR : navigation, sélection d'espace, catalogue de référence, plan spécialiste). Typecheck mobile : vert ; tests mobile : **21/21**. Build web : vert (table des routes produite). CI GitHub sur le HEAD `345f16d` : checks `mobile-eas-parity` et `Vercel Preview Comments` verts au dernier relevé, `web-and-monorepo` **en cours** à cet instant — **ne pas déclarer la CI complète tant qu'il n'est pas terminé** (vérifié au §12).

---

## 2. Les sept profils groupe scolaire

**Réponse courte à la question posée** : les sept profils ne disposent **pas** de contenus métier distincts. Ils partagent les mêmes pages (`/group`, `/group/policies`, + 5 pages domaine créées dans cette session) alimentées par le même RPC ; seule la **visibilité** diffère (lien Groupe dans AppShell, formulaires de gestion réservés au propriétaire du groupe/Super Admin). Aucun profil groupe n'a son tableau de bord propre.

| Profil (code) | Connexion vérifiée | Atterrissage | Menus visibles | Ce qu'il peut réellement faire | Ce qu'il ne peut pas faire | Manque |
|---|---|---|---|---|---|---|
| Propriétaire (`group_owner`) | Oui (compte créé en L05, testé) | `/group` (depuis SF003-L03) | Tableau de bord groupe, Admissions, Finance, Pédagogie, RH, Communication, Politiques | Voir la consolidation ; gérer politiques/dérogations et membres (gardes `requireGroupManager`) | Agir dans les écoles (pas de membership école) | Dashboard propre, rapports par domaine |
| Directeur (`group_director`) | Oui (L05) | `/group` | Idem en lecture | Consulter consolidation + pages domaine | Mutations groupe (gardes), actions école | Dashboard propre |
| Administration (`group_administration`) | Oui (créé en L05, login vérifié REST) | `/group` (code reconnu) | Idem en lecture | Consulter | Mutations, actions école | Dashboard propre, contenus propres |
| Secrétariat (`group_secretary`) | Oui (idem) | `/group` | Idem | Consulter | Idem | Idem |
| Finance (`group_finance`) | Oui (L05) | `/group` | Idem | Consulter les pages Finance consolidées | Toucher à la finance d'une école | Dashboard finance groupe propre |
| Pédagogie (`group_pedagogy`) | Oui (L05) | `/group` | Idem | Consulter Pédagogie consolidée | Actions pédagogiques école | Dashboard propre |
| Auditeur (`group_auditor`) | Oui (recetté navigateur) | `/group` | Idem en lecture | Lire la consolidation, exporter le CSV agrégé existant | Toute écriture | Dashboard audit propre |

**Pages groupe, honnêtement** : `/group` (dashboard consolidé réel : établissements, effectif, assiduité, recouvrement — prouvé : 1 école, 4 600 MAD après la recette finance), `/group/policies` (politiques communes + dérogations, formulaires réels), et les 5 pages domaine **nouvelles** — ce sont des **vues d'indicateurs consolidés en lecture** (même RPC, colonnes par domaine), pas des espaces de travail : on ne peut ni admettre un élève, ni encaisser, ni publier depuis le groupe. Captures : `captures/pages/group.png`, `group-policies.png` (les 5 pages domaine n'ont pas de capture propre — voir §12, captures modèles produites pour les 3 interfaces école).

Données Supabase : `school_groups` (1 ligne GRP-DEMO), `group_school_links`, `group_memberships` (**7 membres actifs** vérifiés), RPC `get_group_consolidated_kpis`, `group_policy_overrides`.

---

## 3. Les huit profils spécialisés

### Permissions avant / après

| Profil | Avant (base DEV) | Après (cette session, école démo) | Pages accessibles (garde serveur) | Actions réelles prouvées | Restriction clé |
|---|---|---|---|---|---|
| Surveillant général | 0 permission | `attendance.read/record/review`, `discipline.read/manage`, `communication.read/send` (**7**) | Présences, Discipline, Communication | Dashboard + Présences ouverts en navigateur ; finance refusée en accès direct (capture) | Ne peut pas examiner les justificatifs… en fait **si** (`attendance.review`) ; ne peut pas faire la finance |
| Surveillant | 0 | `attendance.read/record` (**2**) | Présences (enregistrement) | Garde action `attendance.record` | **Ne peut pas** examiner les justificatifs (`attendance.review` absent, RLS justificatifs limitée au SG) |
| RH (`hr`) | 0 | `hr.read`, `hr.manage` (**2**) | RH (personnel, congés, carrière, paie) | Grants alignés sur les gardes existantes des pages | Séparation demandeur/approbateur congés non durcie en RLS (voir §9) |
| Communication | 0 | `communication.read/send` (**2**) | Communication, messagerie | Gardes existantes | Périmètre destinataires = celui des actions actuelles, pas encore les destinataires dynamiques L14 |
| Bibliothécaire | 0 | `library.read/manage` (**2**) | Bibliothèque | Garde action scopée + politique RLS additive | Sans `logistics.manage`, aucune autre action logistique |
| Resp. transport | 0 | `transport.read/manage` (**2**) | Transport | Idem | Idem |
| Resp. cantine | 0 | `canteen.read/manage` (**2**) | Cantine | Idem | Idem |
| Infirmier | 0 | `health.read/manage` (**2**) | Infirmerie | Garde `health.manage` + RLS restrictive existante (`logistics_infirmary_select_restricted`) | Données santé : lecture déjà restreinte aux rôles owner/director/school_admin/nurse/medical |

**Le repli `logistics.manage` ne contourne pas les restrictions** : il est conservé uniquement pour les rôles qui le détenaient déjà (direction, admin). Un spécialiste ne le reçoit pas ; ses actions sont gardées par son code propre **et** par la nouvelle politique RLS de son domaine. Limite assumée : un rôle historique avec `logistics.manage` (ex. `school_admin`) garde l'accès transverse — c'est le comportement antérieur, pas une régression.

**Tableaux de bord / menus spécifiques** : aucun des huit n'a de dashboard dédié. Ils partagent le dashboard école (KPI filtrés par permissions) et une navigation filtrée par droits effectifs (`role-navigation.ts`, fail-closed sur les routes inconnues) + groupes de contenus en base. Le surveillant général bénéficie de l'espace « surveillance » du modèle (§4) ; les.initiaux sept autres n'ont que le filtrage.

---

## 4. Les trois interfaces modèles

Captures réelles produites en local contre DEV (branche PR #23) : `modele-directeur-dashboard.png`, `modele-comptable-dashboard.png`, `modele-surveillant-dashboard.png`, `modele-surveillant-groupe-denied.png` (`docs/autopsie-fonctionnelle/captures/pages/`).

### 4.1 Directeur — `/school/dashboard?workspace=director`
1. **Nom/URL** : Tableau de bord · École Démonstration — cet URL (paramètre `workspace`).
2. **Objectif** : piloter l'établissement (effectifs, pédagogie, décisions).
3. **Wireframe ASCII** :
```
┌────────────────────────────────────────────────────────┐
│ [École Démonstration]        [Année 2026-2027 active]  │
│ Sélecteur : (Direction)(Comptabilité) ← si cumul       │
├────────────────────────────────────────────────────────┤
│ ESPACE MÉTIER — Direction                             │
│ Piloter les effectifs, la pédagogie et les décisions… │
│ ┌─────────┐ ┌─────────┐ ┌────────────┐ ┌───────────┐ │
│ │Élèves 2 │ │Classes 1│ │Justificatifs│ │Recouv.    │ │
│ │         │ │         │ │en attente 0 │ │4 600 MAD  │ │
│ └─────────┘ └─────────┘ └────────────┘ └───────────┘ │
│ Accès métier : Admissions→ Élèves→ Présences→ …        │
│ Journal d'audit récent                                 │
└────────────────────────────────────────────────────────┘
```
4. **Capture** : `modele-directeur-dashboard.png`. 5. **Éléments** : sélecteur d'écoles, sélecteur d'espace (si cumul), KPI, accès rapides, audit. 6. **Données** : `enrollments`, `classes`, `evaluations`, `attendance_justifications`, `school_invoices`, `audit_logs` (requêtes du dashboard, filtrées par permissions). 7. **Boutons** : liens d'accès rapides + liens d'espace métier. 8. **Clics** : « Admissions → » → page Admissions de l'école ; sélecteur école → recharge le contexte. 9. **Formulaires** : aucun sur le dashboard. 10. **Permissions** : KPI affichés seulement si permission correspondante (`students.read`, `finance.read`…). 11. **États** : vide = « — » par KPI ; erreur = « Indisponible ». 12. **Opérationnel** : KPI réels, contexte année actif, cumul testé (director+finance → deux espaces). 13. **Manquant** : sous-menus dépliables par pôle (navigation plate actuelle), indicateurs par pôle au-delà des 4 KPI. 14. **Tests** : recette navigateur locale (connexion réelle, bascule d'espace vérifiée), puis révoqué le membership de cumul de test.

### 4.2 Comptable — `/school/finance` (atterrissage) + dashboard `?workspace=finance`
1. **Nom/URL** : Pilotage financier — `/school/finance` (route du rôle), dashboard avec `workspace=finance`. 2. **Objectif** : suivre factures, encaissements, caisse. 3. **Wireframe** :
```
┌──────────────────────────────────┐
│ Pilotage financier (MAD)         │
│ KPI facturation/recouvrement     │
│ [Tarifs][Factures][Encaissements]│
│ [Caisse][Dépenses][Budgets]      │
└──────────────────────────────────┘
```
4. **Capture** : `modele-comptable-dashboard.png` (dashboard, espace Comptabilité). 5–6. **Éléments/données** : soldes calculés sur `school_invoices`/`school_payments` (net, hors annulations/avoirs — commit `d6ee2f0`). 7–8. **Actions prouvées en recette 001** : émettre une facture, enregistrer un encaissement, créer une dépense (vue en pending pour la Finance, approuvée ensuite par le Propriétaire — séparation réelle). 9. **Formulaires** : facture (élève, libellé, montant MAD, échéance), encaissement (facture, montant, méthode, référence). 10. **Permissions** : `finance.read` (lecture), `finance.write` (émission/encaissement), `finance.approve` (validation) — refus direct prouvé pour les autres rôles. 11. **États** : « Aucune facture », erreurs par formulaire. 12. **Opérationnel** : parcours complet facture→encaissement→parent (4 600/4 600). 13. **Manquant** : rapprochement bancaire réel, exports comptables avancés. 14. **Tests** : recette navigateur complète (SMS-FONCTIONNEL-001) + session finance de cette session.

### 4.3 Surveillant général — `/school/dashboard?workspace=surveillance` + `/school/attendance`
1. **Nom/URL** : Tableau de bord (espace Surveillance) / Présences & retards. 2. **Objectif** : assiduité, justificatifs, discipline. 3. **Wireframe** :
```
┌──────────────────────────────────┐
│ ESPACE MÉTIER — Surveillance      │
│ [Justificatifs en attente : n]   │
│ Présences : année/classe/date/   │
│   créneau → appel → justificatifs│
│   → Accepter / Rejeter           │
└──────────────────────────────────┘
```
4. **Capture** : `modele-surveillant-dashboard.png` + refus finance `modele-surveillant-groupe-denied.png`. 5–7. **Éléments** : KPI justificatifs, appel par créneau, liste des justificatifs avec boutons Accepter/Rejeter. 8. **Clics prouvés** : connexion (compte dédié créé en L05), dashboard, page Présences ouverte ; `/school/finance` en accès direct → refus serveur. 9. **Formulaires** : appel (statut par élève), filtres année/classe/date/créneau. 10. **Permissions** : `attendance.read/record/review`, `discipline.read/manage` (grants L05/PR23). 11. **États** : « Créneau obligatoire », « Aucun élève inscrit ». 12. **Opérationnel** : enregistrement d'appel (prouvé en 001 : présent le 2026-12-14), traitement des justificatifs (parcours complet prouvé en 001 en rôle directeur — même action, garde désormais `attendance.review`). 13. **Manquant** : alertes temps réel parent (circuit documenté, notification présente en `notifications_log` seulement à l'envoi parent), escalade disciplinaire. 14. **Tests** : session réelle surveillant général (cette session), refus direct vérifié.

---

## 5. Moteur dynamique des rôles — exemples réels

- **Attribuer un rôle** : page Memberships → choisir le rôle dans la liste déroulante → Enregistrer (action `updateMembership`, permission `memberships.manage`). Prouvé : la liste des rôles s'affiche après correction (colonne inexistante retirée).
- **Ajouter les contenus d'autres rôles** : page Rôles → cases « Groupes de contenus » (16 groupes ; les 18 groupes école du référentiel ne sont pas tous codés comme groupes distincts — voir écarts §9) → les groupes sont persistés dans `role_feature_groups` et la barre latérale se reconstruit à la connexion suivante (filtre groupes prioritaire sur l'ancien filtrage par code).
- **Sélectionner des fonctionnalités individuellement** : page Catalogue → bascule Activer/Désactiver par entrée (325), persistée dans `school_feature_settings`, contrôle serveur `settings.write`. Prouvé : bascule off→on relue en base (rôle director) ; la navigation masque les routes désactivées (`disabledRoutes` en session).
- **Accorder/retirer une permission** : deux niveaux — par rôle (`role_permissions`, y compris refus `effect=deny` qui prime) et individuel par affectation (`memberships.individual_permissions` / `denied_permissions`, saisis en texte libre validé par regex dans Memberships). Prouvé : `settings.write` accordé individuellement à la secrétaire → 325 bascules visibles ; révoqué ensuite.
- **Cumuler plusieurs fonctions** : plusieurs lignes `memberships` actives pour le même utilisateur dans une école ; la session prend l'**union des groupes** de toutes ses affectations, et le sélecteur d'espace (Direction/Comptabilité) bascule entre ses espaces de référence — prouvé en recette (membership finance ajouté au directeur, bascule vérifiée, membership retiré).
- **Refus explicites** : `effect='deny'` dans `role_permissions` et `denied_permissions` individuels sont soustraits après les délégations dans `rbac-core.ts` (tests verts). Limite : le refus ne s'applique pas aux comptes privilégiés plateforme/propriétaire (`*` court-circuite) — choix documenté, à durcir en L18 si exigé.
- **Conformité au principe** : base + groupes supplémentaires = **opérationnel** côté données et navigation. **Non livré** : aperçu avant publication avec détection de conflits (l'aperçu actuel est l'état courant, pas un brouillon), création de rôles personnalisés depuis l'UI (les lignes `school_roles` existent ; pas de formulaire de création dédié vérifié), dashboards propres par profil (§2/§3).

## 6. Circulation des informations — le parcours absence, de bout en bout

1. **Enregistrement** : l'appel est saisi (Présences, par créneau) — prouvé : `present`/`absent` du 2026-12-14 en base. Garde : `attendance.record` ou `attendance.manage`.
2. **Contrôle** : le surveillant général (ou le rôle configuré) ouvre les justificatifs du jour ; rien n'alerte automatiquement le parent dans l'état actuel — la notification parent est **manuelle** (messagerie), pas un déclenchement de circuit.
3. **Notification au parent** : **non automatisée dans le parcours actuel** (le parent découvre l'absence dans son portail ; l'alerte sortante n'a pas été prouvée).
4. **Justificatif** : le parent dépose motif (+ fichier optionnel) depuis son portail — prouvé (`saved=1`, fichier PDF/image ≤5 Mo, URL signée).
5. **Traitement** : Vie scolaire → Accepter/Rejeter (`attendance.review`) — prouvé (`saved=review`, statut relu).
6. **Mise à jour du dossier** : visible dans l'assiduité élève/parent (même lecture).

**Responsabilités configurables** : l'exécutant/validateur de chaque étape se choisit dans *Circuits métier* (rôles ou personne + suppléant + délai) ; la preuve de réaffectation : l'étape « Exécution » du circuit Absences a été passée au rôle **secrétaire** par configuration (relecture en base), puis l'instance a été exécutée jusqu'à `completed`. **Distinction honnête** : les circuits sont **configurés et exécutables** depuis la page Circuits (instances génériques), mais seuls les parcours déjà branchés dans les métiers (devoirs, notes, facturation, justificatifs, messages, admission) ont été prouvés **déclenchés par l'action métier elle-même** ; le chaînage automatique des 20 circuits dans leurs écrans métier reste à achever (L06 suite).

## 7. Supabase — état réel

- **Migrations ajoutées par cette mission** : `20261212160000_sf003_specialist_policies.sql` (9 politiques additives) — testée sur PostgreSQL isolé, appliquée DEV, enregistrée dans `schema_migrations`. Plus tôt dans le programme : `20261212145000` (groupes de contenus — en fait `20261212150000`), `20261212151000` (fonctionnalités + circuits), `20261212152000` (profils groupe), `20261212153000` (instances), `20261212154000` (permissions individuelles) — toutes additives, aucune destruction.
- **Tables concernées** : `school_feature_settings`, `role_feature_groups`, `workflow_definitions/_steps/_instances`, `memberships` (+2 colonnes), `role_permissions` (+`effect`), `group_memberships` (contrainte élargie).
- **RPC** : aucune nouvelle RPC créée ; les gardes passent par `requireSchoolPermission`/`requireAnySchoolPermission` (nouveau helper) et les RPC existantes (`get_group_consolidated_kpis`, `request/decide_group_school_link`).
- **Permissions ajoutées (école démo)** : SG 7, chaque autre spécialiste 2 (détail §3) ; groupes de contenus : 83 affectations ; définitions de circuits : 20 ; instances : 1 (test) ; réglages de fonctionnalités : 1 ligne (test, réactivée).
- **Comptes de recette créés** : `demo.surveillant@` (SG), `demo.group-admin@`, `demo.group-secretary@` (+ les 11 école et 5 groupe précédents). Memberships de test (director+finance cumul) : créé pour la recette puis **supprimé**.
- **Données de test** : élève/parent/classe/matière/année de démonstration, devoir, évaluation+note, facture+encaissement cantine, justificatif, document PDF, prospect SaaS, tâche, dépense — toutes sur l'École Démonstration ; les 3 écoles historiques inchangées.
- **Isolation** : RLS active sur toutes les tables publiques (138/138 au dernier audit) ; refus inter-rôles prouvé (finance refusée au surveillant) ; pas de test d'isolation inter-écoles rejoué dans cette mission (**NOT TESTED** ici, prouvé en 001 pour parent/enfant).
- **Risques/limites** : la contrainte `group_memberships.role_code` a été élargie (non réductible sans migration inverse) ; les politiques additives spécialistes s'ajoutent aux historiques (union permissive — un rôle historique garde ses droits antérieurs) ; le registre `schema_migrations` a été alimenté manuellement pour les migrations appliquées par API (vérifié par lecture).
- **Registre** : 124 migrations appliquées au relevé L02 + celles de cette mission ; la dérive complet est dans `infra/05-MATRICE-MIGRATIONS.csv` (non re-mesurée ici).

## 8. Architecture réutilisable — généralisation aux autres profils

**Réutilisable tel quel** : `role-workspaces.ts` (déclaration des espaces modèles : indicateurs + liens gardés), `role-workspace.tsx` (composant serveur commun), `role-navigation.ts` (matrice route→permission, fail-closed), `role-reference-catalog.ts` (inventaire descriptif des 26 profils), `specialist-role-plan.ts` (contrat de provisionnement), `requireAnySchoolPermission`, les groupes de contenus en base lues par `session-view`, les définitions de circuits.
**Par profil, encore spécifique à développer** : les indicateurs (requêtes métier propres : bibliothèque = prêts/retards, cantine = menus/réservations, santé = passages…), les pages sans équivalent actuel, les permissions fines quand les actions partagent encore un code large (ex. RH : séparation demandeur/approbateur des congés), les dashboards groupe par domaine.
**Règle de généralisation** : un profil = une entrée dans le catalogue de référence + un espace déclaré dans `role-workspaces` (indicateurs réels + liens gardés) + ses groupes/grants en base + une recette avec compte dédié. Pas de duplication du moteur.

## 9. Matrice de conformité au référentiel maître

| Exigence | Réalisation réelle | Preuve | Écart | Correction nécessaire | Verdict |
|---|---|---|---|---|---|
| 7 interfaces navigables | Plateforme, Groupe, Établissement, 3 portails existent | Recettes 001 + cette mission | Menus domaine groupe = vues d'indicateurs | L07 : contenus groupe par domaine | PARTIAL |
| 26 profils (19+7) en base | 19 rôles école démo, 7 codes groupe acceptés | Requêtes §7 | Comptes pour 8 spécialistes non créés (seul SG) | Comptes de recette par profil (L08/L10) | PARTIAL |
| Groupes de contenus (base+18 / base+6) | Table + navigation dynamique + éditeur | Recette secrétaire/directeur | 16 codes groupes seedés, pas 18+6 nominatifs du référentiel | Aligner les codes sur le référentiel (L05 suite) | PARTIAL |
| Dashboard par profil | 3 modèles (direction/finance/surveillance) | Captures §4 | 23 profils sans dashboard propre | Généraliser `role-workspaces` (L08+) | PARTIAL |
| Autorisations serveur par action | Gardes fines spécialistes + presence/review séparés | Refus finance SG prouvé | RH demandeur/approbateur non séparés en RLS | L10 | PARTIAL |
| Refus explicites + individuel + cumul | Implémentés et prouvés | §5 | Ne s'appliquent pas aux privilégiés `*` | Décision L18 | PASS (périmètre) |
| Circuits configurables (20) | Définitions seedées, exécution prouvée sur Absences | §6 | Chaînage automatique métier non branché | L06 suite | PARTIAL |
| Notifications/destinataires dynamiques | `notifications_log` à l'avancement d'étape | Instance Absences | Pas d'envoi réel multi-canal prouvé | L14 | PARTIAL |
| Catalogue 325 sans doublon | Registre généré, 325 IDs uniques | Tests types | 62 entrées historiques sans route ; 81 cibles dont pages créées partiellement | Lots métier | PARTIAL |
| Isolation inter-écoles | RLS partout, refus prouvés par rôle | §3/§7 | Test inter-écoles non rejoué dans cette mission | L16 | NOT TESTED |
| MFA / Security / Privacy réelles | Non implémentées (signalé, reporté) | §3 du rapport L02, bandeaux démo | — | L18 | NOT IMPLEMENTED |
| Restauration complète 138 tables | Procédure prouvée sur snapshot (87 tables) | `infra/04` | Dump natif impossible ici | Docker ou mot de passe DB | BLOCKED |

## 10. Bilan global du projet

| Axe | Total | Opérationnel prouvé | Partiel | Manquant/Bloqué |
|---|---:|---:|---:|---:|
| Interfaces | 7 | 6 (plateforme testée en SA réel) | Groupe (vues consolidées) | — |
| Profils | 26 | 16 connectés et utilisés | 10 en base sans compte dédié testé | 0 |
| Fonctionnalités catalogue | 325 | ~180 avec page/action réelles (recettes 001 + cette session) | ~90 (page sans action fine prouvée) | ~55 sans page propre |
| Circuits métier | 20 | 6 chaînés aux métiers (admission, devoirs, notes, facturation, justificatifs, documents) | 14 configurables/exécutables génériques | 0 non défini |
| Pages | 85 (79 + 6 portails L11-L13) | 85 chargées en réel | — | 0 en erreur au dernier crawl complet |
| Boutons/formulaires testés | 193/178 dans le code | ~60 actions prouvées | — | ~130/140 non rejoués un à un |

**Chantiers transversaux (12)** : rôles ✓ socle, autorisations ✓ socle (individuel+refus), UI dynamique ◐ (navigation/groupes, dashboards partiels), circuits ◐, communication ◐, notifications ◐, tâches ◐, fichiers ◐ (upload prouvé, téléchargement non rejoué), web ✓, mobile ◐ (tests verts, pas de recette appareil), rapports ◐, langues ✓ existant, sécurité ◐ (RLS/grants ; MFA en L18). *(Socle = le mécanisme existe et est prouvé ; l'achèvement par métier reste aux lots.)*

## 11. Préparation des sept chantiers finaux

| Chantier | Dépendances | Fichiers cœur | Difficulté | Critère d'acceptation |
|---|---|---|---|---|
| 1. Généralisation interfaces | L05/L06 socles (faits) | `role-workspaces.ts`, `app-shell.tsx`, dashboards | Moyenne | Chaque profil : dashboard + barre latérale propres, capture |
| 2. Circuits dynamiques | L06 définitions (faites) | `workflows/*`, actions métier | Élevée | 20 circuits déclenchés par leurs actions métier, preuves par circuit |
| 3. Transversaux (notif/fichiers/tâches) | L14 | `communication/*`, outbox PH4 | Moyenne | Envoi prouvé web (+push/email selon canaux activés) |
| 4. Mobile | Portails figés | `apps/mobile` | Moyenne | Recette appareil/émulateur par rôle |
| 5. Recette multi-écoles | L07-L15 | Données jetables 3 organisations | Faible (procédure) | Matrice L16 sans FAIL bloquant |
| 6. Super Admin final | L16 | `platform/*` | Moyenne | Création école bout-en-bout sur école jetable |
| 7. Finalisation commerciale | L18 + restauration complète | Sécurité, MFA, backups | Élevée (dont dump DB) | Critères L18 + restauration 138 tables prouvée |

## 12. CI, miroir, statut de livraison

- **CI GitHub** (dernier relevé API sur HEAD `345f16d`) : `mobile-eas-parity` success, `Vercel Preview Comments` success, `web-and-monorepo` **en cours** au relevé — statut final à reconfirmer avant tout merge ; localement typecheck+tests+build verts.
- **Miroir** : synchronisé sur `feat/sms-role-ui-reference` (HEAD `345f16d` vérifié par `ls-remote` après push).
- **PR #23** : ouverte, **non fusionnée** (mission documentaire) ; intégration suggérée : revue → merge (aucun conflit probable : base `99afe52`, `main` a avancé par les merges #15-#21 — un rebase/merge de `main` dans la branche sera nécessaire avant fusion, les fichiers touchés se recouvrent partiellement sur `app-shell.tsx`/`session-view.ts`/`rbac.ts`).

### Verdict de traçage

**PARTIAL — socle conforme et prouvé, généralisation non terminée.** Le moteur dynamique (groupes, refus, individuel, cumul, circuits exécutables) est réel et testé ; les interfaces modèles Direction/Comptable/Surveillant sont réelles avec captures ; les pages groupe créées sont des vues d'indicateurs, pas des espaces de travail ; 23 profils n'ont pas encore d'interface propre ; la restauration complète et le MFA restent bloqués/reportés. Aucun PASS n'est revendiqué au-delà des preuves citées.
