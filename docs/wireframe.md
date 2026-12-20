# MadrassaOS — Wireframe fonctionnel, parcours et clics

> **Objet :** décrire l’expérience MadrassaOS de façon lisible, espace par espace, rôle par rôle et écran par écran : où l’utilisateur arrive, ce qu’il voit, ce qu’il peut cliquer, où il arrive ensuite et ce qu’il voit en cas de succès ou d’erreur.
>
> **Source canonique :** `docs/MADRASSAOS-MASTER-BLUEPRINT.md`, commit analysé `0e87ebf99320b2f6ca87a48d808f3c4f4bdf1d27`. Les sections détaillées d’écran A–K restent la référence normative. Ce document en reprend les parcours, les wireframes textuels et les actions pour faciliter la lecture.
>
> **Niveau de certitude :** le contenu repris d’une fiche est un fait documentaire. Les mentions `[CIBLE]`, `AUCUN (à créer)`, `planned`, `À DÉCIDER` et les états non testés restent visibles comme tels. Aucune page déclarée présente dans Git n’est pour autant déclarée fonctionnelle ici.
>
> **Taille du périmètre documenté :** 4 espaces, 27 rôles, 56 modules, 244 sous-modules et 146 fiches/routes d’écran. La vue ci-dessous couvre les 146 fiches détaillées trouvées dans le blueprint ; elle ne remplace pas leur validation métier ni la recette applicative.

## Comment lire un parcours

- **Où je suis** : espace, rôle, route et point d’entrée.
- **Je clique** : une action de la fiche écran, avec sa permission et sa destination.
- **J’arrive** : la route, le panneau ou l’étape explicitement documentée.
- **Si ça échoue** : l’état et le message de la section I.
- **Détail normatif** : la fiche source A–K nommée sous chaque écran.

## Espaces et rôle de chacun

| Espace | Utilisateurs | Entrée générale | Mission documentée |
|---|---|---|---|
| Super Admin — Interface 1 | `super_admin` | `/platform` | Gouvernance SaaS : prospects, accords, abonnements, factures, offres, support et paramètres plateforme. |
| Super Admin — Interface 2 | `super_admin` | `/platform/schools` | Gestion des établissements, ouverture, modules, invitations, propriétaires et groupes. |
| Groupe scolaire | 7 rôles groupe | `/group` | Pilotage des établissements rattachés au groupe, selon le périmètre de chaque rôle. |
| Établissement | 19 rôles établissement | `/school` | Gestion de l’établissement, des modules activés et des responsabilités propres à chaque rôle. |
| Portails | enseignant, parent, élève | `/portal/teacher`, `/portal/parent`, `/portal/student` | Accès borné aux classes, élèves/enfants, devoirs, notes et informations autorisées. |

## Index des 146 fiches

| Fiche | Écran | Route | Rôle(s) |
|---|---|---|---|
| [BP-SA1-004](#bp-sa1-004) | Liste des accords commerciaux | `/platform/agreements` | super_admin |
| [BP-SA1-005](#bp-sa1-005) | Fiche accord commercial | `/platform/agreements/[id]` | super_admin |
| [BP-SA1-007](#bp-sa1-007) | Fiche abonnement | `/platform/subscriptions/[id]` | super_admin |
| [BP-SA1-008](#bp-sa1-008) | Liste des factures SaaS | `/platform/invoices` | super_admin |
| [BP-SA1-002](#bp-sa1-002) | Liste des prospects | `/platform/prospects` | super_admin |
| [BP-SA1-003](#bp-sa1-003) | Fiche prospect | `/platform/prospects/[id]` | super_admin |
| [BP-GRP-001](#bp-grp-001) | Tableau de bord groupe | `/group` | group_owner, group_director, group_pedagogy, group_finance, group_administration, group_auditor, group_secretary |
| [BP-GRP-002](#bp-grp-002) | Admissions groupe | `/group/admissions` | group_owner, group_director, group_pedagogy, group_administration, group_secretary, group_auditor |
| [BP-GRP-003](#bp-grp-003) | Communication groupe | `/group/communication` | group_owner, group_director, group_pedagogy, group_administration, group_secretary, group_auditor |
| [BP-GRP-004](#bp-grp-004) | Finance groupe | `/group/finance` | group_owner, group_director, group_finance, group_auditor |
| [BP-GRP-005](#bp-grp-005) | RH groupe | `/group/hr` | group_owner, group_director, group_administration, group_auditor |
| [BP-GRP-006](#bp-grp-006) | Pédagogie groupe | `/group/pedagogy` | group_owner, group_director, group_pedagogy, group_auditor |
| [BP-GRP-007](#bp-grp-007) | Politiques communes | `/group/policies` | group_owner, group_director, group_pedagogy, group_finance, group_administration, group_secretary, group_auditor |
| [BP-GRP-008](#bp-grp-008) | Gestion mandats | `/group/members` | group_owner |
| [BP-GRP-009](#bp-grp-009) | Rattachements écoles | `/group/links` | group_owner, group_director, group_auditor |
| [BP-GRP-010](#bp-grp-010) | Journal d'audit groupe | `/group/audit` | group_owner, group_auditor |
| [BP-GRP-011](#bp-grp-011) | Export CSV groupe | `/group/export` | group_owner, group_director, group_finance, group_pedagogy, group_administration, group_secretary, group_auditor |
| [BP-SCH-001](#bp-sch-001) | Tableau de bord établissement | `/school/dashboard` | owner, director, pedagogic_director, finance, school_admin, secretary, admissions, hr, communication, surveillant_general, surveillant, teacher, staff, transport_manager, canteen_manager, librarian, nurse |
| [BP-SCH-002](#bp-sch-002) | Classes | `/school/academics/classes` | owner, director, pedagogic_director, school_admin, teacher |
| [BP-SCH-003](#bp-sch-003) | Matières | `/school/academics/subjects` | owner, director, pedagogic_director, school_admin, teacher |
| [BP-SA1-001](#bp-sa1-001) | Tableau de bord SaaS | `/platform` | `super_admin` (`is_platform_admin()`) |
| [BP-SA1-006](#bp-sa1-006) | Liste des abonnements | `/platform/subscriptions` | `super_admin` (`is_platform_admin()`) |
| [BP-SA1-010](#bp-sa1-010) | Liste des encaissements SaaS | `/platform/payments` | `super_admin` (`is_platform_admin()`) |
| [BP-SA1-011](#bp-sa1-011) | Catalogue des offres | `/platform/plans` | `super_admin` (`is_platform_admin()`) |
| [BP-SA1-012](#bp-sa1-012) | Fiche offre SaaS | `/platform/plans/[id]` | `super_admin` |
| [BP-SA1-013](#bp-sa1-013) | Tickets support SaaS | `/platform/support` | `super_admin` |
| [BP-SA1-014](#bp-sa1-014) | Fiche ticket support SaaS | `/platform/support/[id]` | `super_admin` |
| [BP-SA1-015](#bp-sa1-015) | Paramètres plateforme SaaS | `/platform/settings` | `super_admin` |
| [BP-SA2-001](#bp-sa2-001) | Liste des établissements | `/platform/schools` | `super_admin` (`is_platform_admin()`) |
| [BP-SA2-002](#bp-sa2-002) | Fiche établissement (conteneur 6 onglets) | `/platform/schools/[id]` | `super_admin` |
| [BP-SA2-003](#bp-sa2-003) | Onglet Vue d'ensemble (Fiche établissement) | `/platform/schools/[id]?tab=overview` | `super_admin` |
| [BP-SA2-004](#bp-sa2-004) | Onglet Propriétaire et accès (Fiche établissement) | `/platform/schools/[id]?tab=owner` | `super_admin` |
| [BP-SA2-005](#bp-sa2-005) | Onglet Préparation et ouverture (Fiche établissement) | `/platform/schools/[id]?tab=opening` | `super_admin` |
| [BP-SA2-006](#bp-sa2-006) | Onglet Modules (Fiche établissement) | `/platform/schools/[id]?tab=modules` | `super_admin` |
| [BP-SA2-007](#bp-sa2-007) | Onglet Abonnement et factures (Fiche établissement) | `/platform/schools/[id]?tab=billing` | `super_admin` |
| [BP-SA2-008](#bp-sa2-008) | Onglet Support et historique (Fiche établissement) | `/platform/schools/[id]?tab=support` | `super_admin` |
| [BP-SA2-009](#bp-sa2-009) | Créer une école (brouillon) | `/platform/schools/create` | `super_admin` |
| [BP-SA2-010](#bp-sa2-010) | Assistant création école (multi-étapes) | `/platform/schools/create/wizard` | `super_admin` |
| [BP-SA2-011](#bp-sa2-011) | Invitation propriétaire (vue dédiée) | `/platform/schools/[id]/invite` | `super_admin` |
| [BP-SA2-012](#bp-sa2-012) | Gestion des modules d'un établissement (vue dédiée) | `/platform/schools/[id]/modules` | `super_admin` |
| [BP-SCH-004](#bp-sch-004) | Programmes et coefficients | `/school/academics/programs` | `owner`, `director`, `pedagogic_director` |
| [BP-SCH-005](#bp-sch-005) | Gestion des évaluations | `/school/academics/evaluations` | `owner`, `director`, `pedagogic_director`, `teacher` (ses classes) |
| [BP-SCH-006](#bp-sch-006) | Planification des examens | `/school/academics/exams` | `owner`, `director`, `pedagogic_director` |
| [BP-SCH-007](#bp-sch-007) | Gestion des emplois du temps | `/school/academics/timetable` | `owner`, `director`, `pedagogic_director`, `school_admin` |
| [BP-SCH-008](#bp-sch-008) | Gestion des années scolaires et périodes | `/school/academics/years` | `owner`, `director`, `pedagogic_director` |
| [BP-SCH-009](#bp-sch-009) | Référentiel des compétences | `/school/academics/competencies` | `owner`, `director`, `pedagogic_director`, `teacher` |
| [BP-SCH-010](#bp-sch-010) | Gestion des dossiers d'admission | `/school/admissions` | `owner`, `director`, `school_admin`, `admissions`, `secretary` (selon permissions configurées) |
| [BP-SCH-011](#bp-sch-011) | Inscriptions et réinscriptions | `/school/admissions/enrollments` | `owner`, `director`, `school_admin`, `admissions`, `secretary` |
| [BP-SCH-012](#bp-sch-012) | Présences et absences | `/school/attendance` | `owner`, `director`, `surveillant_general`, `surveillant`, `teacher` |
| [BP-SCH-013](#bp-sch-013) | Catalogue des services et articles | `/school/catalog` | `owner`, `director`, `school_admin`, `finance` |
| [BP-SCH-014](#bp-sch-014) | Communication et annonces | `/school/communication` | `owner`, `director`, `communication` |
| [BP-SCH-015](#bp-sch-015) | Messagerie interne | `/school/communication/messages` | `owner`, `director`, `communication`, `secretary` |
| [BP-SCH-016](#bp-sch-016) | Centre de notifications | `/school/communication/notifications` | `owner`, `director`, `communication` |
| [BP-SCH-017](#bp-sch-017) | Tâches de communication | `/school/communication/tasks` | `owner`, `director`, `communication`, `secretary` |
| [BP-SCH-018](#bp-sch-018) | Discipline et vie scolaire | `/school/discipline` | `owner`, `director`, `surveillant_general`, `surveillant` |
| [BP-SCH-019](#bp-sch-019) | Documents administratifs et attestations | `/school/documents` | `owner`, `director`, `school_admin`, `secretary` |
| [BP-SCH-020](#bp-sch-020) | Tarifs et frais scolaires | `/school/finance/fees` | `owner`, `director`, `finance` |
| [BP-SCH-021](#bp-sch-021) | Facturation scolaire | `/school/finance/invoices` | `owner`, `director`, `finance` |
| [BP-SCH-022](#bp-sch-022) | Encaissements scolaires | `/school/finance/payments` | `owner`, `director`, `finance` |
| [BP-SCH-023](#bp-sch-023) | Gestion de caisse et trésorerie | `/school/finance/cash` | `owner`, `director`, `finance` |
| [BP-SCH-024](#bp-sch-024) | Gestion des dépenses | `/school/finance/expenses` | `owner`, `director`, `finance` |
| [BP-SCH-025](#bp-sch-025) | Suivi des budgets | `/school/finance/budgets` | `owner`, `director`, `finance` |
| [BP-SCH-026](#bp-sch-026) | Journal comptable | `/school/finance/accounting` | `owner`, `director`, `finance` |
| [BP-SCH-027](#bp-sch-027) | Gouvernance de l'établissement | `/school/governance` | `owner`, `director`, `school_admin` (selon responsabilités configurées) |
| [BP-SCH-028](#bp-sch-028) | Centre d'approbations | `/school/governance/approvals` | `owner`, `director`, et tout membre disposant d'une responsabilité de validation configurée |
| [BP-SCH-029](#bp-sch-029) | Journal d'audit établissement | `/school/governance/audit` | `owner`, `director`, `school_admin` |
| [BP-SCH-030](#bp-sch-030) | Gestion des délégations temporaires | `/school/governance/delegations` | `owner`, `director` |
| [BP-SCH-031](#bp-sch-031) | Fonctionnalités et modules actifs | `/school/governance/features` | `owner`, `director`, `school_admin` |
| [BP-SCH-032](#bp-sch-032) | Membres et affectations | `/school/governance/memberships` | `owner`, `director`, `school_admin` |
| [BP-SCH-033](#bp-sch-033) | Organisation et identité de l'établissement | `/school/governance/org` | `owner`, `director`, `school_admin` |
| [BP-SCH-034](#bp-sch-034) | Attribution des responsabilités et permissions | `/school/governance/permissions` | `owner` (configuration complète) ; `director` (consultation uniquement) |
| [BP-SCH-035](#bp-sch-035) | Confidentialité et protection des données | `/school/governance/privacy` | `owner`, `director`, `school_admin` |
| [BP-SCH-036](#bp-sch-036) | Référentiel des rôles de l'établissement | `/school/governance/roles` | `owner`, `director`, `school_admin` |
| [BP-SCH-037](#bp-sch-037) | Sécurité de l'établissement | `/school/governance/security` | `owner`, `director` |
| [BP-SCH-038](#bp-sch-038) | Configuration des circuits de validation | `/school/governance/workflows` | `owner`, `director` |
| [BP-SCH-039](#bp-sch-039) | Saisie des notes et publication des bulletins | `/school/grades` | `owner`, `director`, `pedagogic_director`, `teacher` (ses classes/matières) |
| [BP-SCH-040](#bp-sch-040) | Gestion des devoirs et travaux | `/school/homework` | `owner`, `director`, `pedagogic_director`, `teacher` (ses classes) |
| [BP-SCH-041](#bp-sch-041) | Tableau de bord RH | `/school/hr` | `owner`, `director`, `hr` |
| [BP-SCH-042](#bp-sch-042) | Carrière et évolutions | `/school/hr/career` | `owner`, `director`, `hr` |
| [BP-SCH-043](#bp-sch-043) | Dossiers du personnel | `/school/hr/employees` | `owner`, `director`, `hr` |
| [BP-SCH-044](#bp-sch-044) | Congés et absences RH | `/school/hr/leaves` | `owner`, `director`, `hr` |
| [BP-SCH-045](#bp-sch-045) | Paie du personnel | `/school/hr/payroll` | `owner`, `finance`, `hr` |
| [BP-SCH-046](#bp-sch-046) | Qualifications et diplômes | `/school/hr/qualifications` | `owner`, `director`, `hr` |
| [BP-SCH-047](#bp-sch-047) | Recrutement | `/school/hr/recruitment` | `owner`, `director`, `hr` |
| [BP-SCH-048](#bp-sch-048) | Logistique et équipements | `/school/logistics` | `owner`, `director`, `school_admin`, `staff` |
| [BP-SCH-049](#bp-sch-049) | Activités parascolaires | `/school/logistics/activities` | `owner`, `director`, `school_admin`, `staff` |
| [BP-SCH-050](#bp-sch-050) | Cantine scolaire | `/school/logistics/canteen` | `owner`, `director`, `canteen_manager` |
| [BP-SCH-051](#bp-sch-051) | Installations et salles | `/school/logistics/facilities` | `owner`, `director`, `school_admin` |
| [BP-SCH-052](#bp-sch-052) | Infirmerie et santé scolaire | `/school/logistics/infirmary` | `owner`, `director`, `nurse` |
| [BP-SCH-053](#bp-sch-053) | Bibliothèque et CDI | `/school/logistics/library` | `owner`, `director`, `librarian` |
| [BP-SCH-054](#bp-sch-054) | Transport scolaire | `/school/logistics/transport` | `owner`, `director`, `transport_manager` |
| [BP-SCH-055](#bp-sch-055) | Échanges Massar | `/school/massar` | `owner`, `director`, `school_admin`, `pedagogic_director` |
| [BP-SCH-056](#bp-sch-056) | Identité visuelle (Branding) | `/school/settings/branding` | `owner`, `director` |
| [BP-SCH-057](#bp-sch-057) | Annuaire et dossiers élèves | `/school/students` | `owner`, `director`, `school_admin`, `secretary`, `pedagogic_director`, `admissions` |
| [BP-SCH-058](#bp-sch-058) | Tâches de l'établissement | `/school/tasks` | `owner`, `director`, `school_admin`, `staff` |
| [BP-SCH-059](#bp-sch-059) | Espace de travail (Workspace) | `/school/workspace` | `owner`, `director`, `school_admin`, `staff` |
| [BP-SCH-060](#bp-sch-060) | Préparation de la rentrée et passage d'année | `/school/year-transition` | `owner`, `director`, `pedagogic_director`, `school_admin` |
| [BP-PRT-001](#bp-prt-001) | Tableau de bord enseignant | `/portal/teacher` | `teacher` (strictement limité à ses classes et matières affectées) |
| [BP-PRT-002](#bp-prt-002) | Mes classes | `/portal/teacher/agenda` | `teacher` (strictement limité à ses classes et matières affectées) |
| [BP-PRT-003](#bp-prt-003) | Emploi du temps enseignant | `/portal/teacher/timetable` | `teacher` (strictement limité à ses classes et matières affectées) |
| [BP-PRT-004](#bp-prt-004) | Appel et présences | `/portal/teacher/attendance` | `teacher` (strictement limité à ses classes et matières affectées) |
| [BP-PRT-005](#bp-prt-005) | Devoirs et contenus | `/portal/teacher/homework` | `teacher` (strictement limité à ses classes et matières affectées) |
| [BP-PRT-006](#bp-prt-006) | Évaluations et notes | `/portal/teacher/grades` | `teacher` (strictement limité à ses classes et matières affectées) |
| [BP-PRT-007](#bp-prt-007) | Messagerie enseignant | `/portal/teacher/messages` | `teacher` (strictement limité à ses classes et matières affectées) |
| [BP-PRT-008](#bp-prt-008) | Cahier de texte | `/portal/teacher/resources` | `teacher` (strictement limité à ses classes et matières affectées) |
| [BP-PRT-009](#bp-prt-009) | Mes documents enseignant | `/portal/teacher/documents` | `teacher` (strictement limité à ses classes et matières affectées) |
| [BP-PRT-010](#bp-prt-010) | Mon profil enseignant | `/portal/teacher/profile` | `teacher` (strictement limité à ses classes et matières affectées) |
| [BP-PAR-001](#bp-par-001) | Tableau de bord parent | `/portal/parent` | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-PAR-002](#bp-par-002) | Mes enfants | `/portal/parent/children` | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-PAR-019](#bp-par-019) | Emploi du temps enfant | `/portal/parent/timetable` | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-PAR-003](#bp-par-003) | Cours et ressources | `/portal/parent/resources` | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-PAR-004](#bp-par-004) | Devoirs de l'enfant | `/portal/parent/homework` | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-PAR-005](#bp-par-005) | Notes et résultats | `/portal/parent/grades` | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-PAR-006](#bp-par-006) | Bulletins scolaires | `/portal/parent/bulletins` | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-PAR-007](#bp-par-007) | Absences et retards | `/portal/parent/attendance` | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-PAR-008](#bp-par-008) | Discipline enfant | `/portal/parent/discipline` | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-PAR-009](#bp-par-009) | Finance et factures famille | `/portal/parent/finance` | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-PAR-010](#bp-par-010) | Autorisations parentales | `/portal/parent/authorizations` | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-PAR-011](#bp-par-011) | Transport scolaire enfant | `/portal/parent/transport` | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-PAR-012](#bp-par-012) | Cantine enfant | `/portal/parent/cantine` | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-PAR-013](#bp-par-013) | Santé scolaire enfant | `/portal/parent/health` | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-PAR-014](#bp-par-014) | Documents famille | `/portal/parent/documents` | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-PAR-015](#bp-par-015) | Messagerie parent | `/portal/parent/messages` | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-PAR-016](#bp-par-016) | Agenda et événements | `/portal/parent/calendar` | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-PAR-017](#bp-par-017) | Notifications parent | `/portal/parent/notifications` | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-PAR-018](#bp-par-018) | Mon profil parent | `/portal/parent/profile` | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-STU-001](#bp-stu-001) | Tableau de bord élève | `/portal/student` | `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-STU-002](#bp-stu-002) | Mes matières | `/portal/student/subjects` | `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-STU-003](#bp-stu-003) | Emploi du temps élève | `/portal/student/timetable` | `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-STU-004](#bp-stu-004) | Cours et ressources élève | `/portal/student/resources` | `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-STU-005](#bp-stu-005) | Cahier de texte élève | `/portal/student/homework` | `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-STU-006](#bp-stu-006) | Devoirs élève | `/portal/student/assignments` | `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-STU-007](#bp-stu-007) | Évaluations élève | `/portal/student/evaluations` | `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-STU-008](#bp-stu-008) | Notes et résultats élève | `/portal/student/grades` | `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-STU-009](#bp-stu-009) | Bulletins élève | `/portal/student/bulletins` | `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-STU-010](#bp-stu-010) | Assiduité élève | `/portal/student/attendance` | `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-STU-011](#bp-stu-011) | Discipline élève | `/portal/student/discipline` | `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-STU-012](#bp-stu-012) | Bibliothèque élève | `/portal/student/library` | `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-STU-013](#bp-stu-013) | Transport élève | `/portal/student/transport` | `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-STU-014](#bp-stu-014) | Cantine élève | `/portal/student/canteen` | `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-STU-015](#bp-stu-015) | Mes demandes élève | `/portal/student/requests` | `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-STU-016](#bp-stu-016) | Messagerie élève | `/portal/student/messages` | `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-STU-017](#bp-stu-017) | Agenda élève | `/portal/student/calendar` | `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-STU-018](#bp-stu-018) | Notifications élève | `/portal/student/notifications` | `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-STU-019](#bp-stu-019) | Mon profil élève | `/portal/student/profile` | `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`) |
| [BP-SA1-009](#bp-sa1-009) | Fiche facture SaaS | `/platform/invoices/[id]` | `super_admin` |

## Motifs de navigation globaux

1. Connexion → l’espace d’atterrissage du rôle ; session et affectation sont vérifiées avant d’afficher des données.
2. Menu du rôle → écran autorisé ; l’entrée de menu n’est pas une preuve d’autorisation serveur.
3. Liste → recherche/filtres → ligne → fiche détaillée, selon les actions et routes de la fiche.
4. Action principale → formulaire, écran dédié, panneau ou modal indiqué dans la section D/G.
5. Validation → message de succès et rechargement ciblé ; erreur → saisie conservée et message documenté.
6. Changement d’école, d’année, d’enfant ou de classe → rechargement du périmètre ; l’ancien contexte ne doit pas rester visible.
7. Accès refusé, session expirée et double soumission → états explicitement décrits dans les fiches sources.

Les pages qui n’ont pas de route ou de maquette restent marquées dans leur fiche comme à créer ou planifiées. Leurs liens ne sont pas inventés.

---

<a id="bp-sa1-004"></a>
## 1. BP-SA1-004 — Liste des accords commerciaux

- **Route cible :** `/platform/agreements`
- **Statut de route dans la fiche :** Non (à créer)
- **Rôles autorisés :** super_admin
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, rôle super_admin.
- **Pour y arriver :** Menu latéral Super Admin > Accords commerciaux.
- **Après les actions :** —
- **Fiche canonique :** BP-SA1-004, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop :*
```
+--------------------------------------------------------------+
| Logo | Super Admin | Année | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU SAAS        | Accords commerciaux                       |
|                  |                                           |
| Dashboard        | [Accords actifs: 25] [Renouvellements: 3] |
| Prospects        | [À renouveler: 5] [Valeur totale: 500k]   |
| Accords >        |                                           |
| Facturation      | [Rechercher un accord: __________]        |
| Encaissements    | [Statut: Tous v] [Période: Tous v]        |
| Offres           |                                           |
| Support          | [Exporter CSV]                            |
| Paramètres       |                                           |
|                  |-------------------------------------------|
|                  | Date | École | Accord | Date début | Date fin |
|                  |      |       |        | Montant    | Statut   |
|                  |-------------------------------------------|
|                  | 01/09 | École A | Standard | 01/09/2026 | 01/09/2027 |
|                  |      |       |        | 12 000 MAD | Actif    |
|                  | ...                                          |
|                  |-------------------------------------------|
|                  | Résultats                  < 1 2 3 >     |
+--------------------------------------------------------------+
```


*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Accords commerciaux    Profil│
├────────────────────────────────┤
│ [Accords actifs : 25]          │
│ [À renouveler : 5] [500 k MAD] │
│ [Rechercher un accord       ]  │
│ [Statut ▼] [Période ▼]         │
│ [+ Créer un accord]            │
│ ┌────────────────────────────┐ │
│ │ École A — Accord Standard  │ │
│ │ 01/09/2026 → 01/09/2027    │ │
│ │ 12 000 MAD · Actif    [Voir]│ │
│ └────────────────────────────┘ │
│ [Exporter CSV]      < 1 2 3 >  │
└────────────────────────────────┘
```
Ordre mobile : KPI, recherche et filtres, création, cartes accords avec dates/montant/statut, export et pagination.

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Créer un accord | Plus | Haut droite | Bouton primaire | super_admin | platform.agreements.create | Toujours | Abonnement actif | Ouvre le formulaire de création d'accord | `/platform/agreements/create` | Aucune | Oui | Accord créé | « Accord créé » | « Échec de la création » | INSERT sur saas_agreements | Notification au commercial | audit_logs (SAAS_AGREEMENT_CREATED) | Redirection avec erreur |
| D2 | Exporter CSV | Download | Haut droite | Bouton secondaire | super_admin | platform.agreements.export | Toujours | Données présentes | Téléchargement CSV des accords filtrés | Téléchargement navigateur | Filtres appliqués | Non | Fichier CSV généré | « Export terminé » | « Échec de l'export » | Aucune | Non | audit_logs (SAAS_AGREEMENT_EXPORTED) | Redirection avec erreur |
| D3 | Voir fiche accord | Voir | Ligne du tableau | Lien | super_admin | platform.agreements.read | Toujours | Abonnement actif | Ouverture de la fiche détaillée de l'accord | `/platform/agreements/[id]` | ID de l'accord | Non | Affichage des détails | — | — | Aucune | Non | audit_logs (SAAS_AGREEMENT_VIEWED) | Redirection avec erreur |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/agreements` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/agreements` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA1-004-K5`, `BP-SA1-004-K6`, `BP-SA1-004-K7`, `BP-SA1-004-K8`, `BP-SA1-004-K09`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa1-005"></a>
## 2. BP-SA1-005 — Fiche accord commercial

- **Route cible :** `/platform/agreements/[id]`
- **Statut de route dans la fiche :** Non (à créer)
- **Rôles autorisés :** super_admin
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, rôle super_admin, accord existe.
- **Pour y arriver :** Clic sur une ligne du tableau des accords.
- **Après les actions :** —
- **Fiche canonique :** BP-SA1-005, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop :*
```
+--------------------------------------------------------------+
| Logo | Super Admin | Année | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU SAAS        | Fiche accord                              |
|                  |                                           |
| Dashboard        | Accord : SAA-2026-001                     |
| Prospects        |                                           |
| Accords >        | École : École Alpha                       |
| Facturation      | Contact : Jean Dupont                     |
| Encaissements    | Email : jean@alpha.edu                    |
|                  | Téléphone : 01 23 45 67 89                |
| Offres           | Ville : Paris                             |
|                  | Pays : FR                                 |
| Support          | Statut : Actif                            |
|                  | Valeur : 12 000,00 MAD                    |
|                  | Date début : 01/09/2026                   |
|                  | Date fin : 01/09/2027                     |
|                  |                                           |
|                  | [Modifier] [Convertir en école] [Supprimer]|
|                  |                                           |
|                  | Historique des paiements                  |
|                  | 01/09/2026 - 1 000,00 MAD - Payé          |
|                  | 01/10/2026 - 1 000,00 MAD - Payé          |
|                  | ...                                       |
+--------------------------------------------------------------+
```


*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ← Fiche accord           Profil│
├────────────────────────────────┤
│ Accord : SAA-2026-001          │
│ École : École Alpha            │
│ Contact : Jean Dupont          │
│ Statut : Actif · 12 000 MAD    │
│ 01/09/2026 → 01/09/2027        │
│ [Modifier] [Supprimer]         │
│ Historique des paiements       │
│ 01/09/2026 — 1 000 MAD — Payé  │
└────────────────────────────────┘
```
Ordre mobile : retour, identité empilée, actions, puis historique des paiements en cartes.

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Modifier | Éditer | Haut droite | Bouton secondaire | super_admin | platform.agreements.update | Toujours | Accord existe | Ouvre le formulaire de modification | Modal | Données de l'accord | Oui | Accord modifié | « Accord modifié » | « Échec de la modification » | UPDATE sur saas_agreements | Notification au commercial | audit_logs (SAAS_AGREEMENT_UPDATED) | Redirection avec erreur |
| D2 | Supprimer | Corbeille | Haut droite | Bouton secondaire rouge | super_admin | platform.agreements.delete | Toujours | Accord existe | Supprime l'accord | Modal de confirmation | ID de l'accord | Oui | Accord supprimé | « Accord supprimé » | « Échec de la suppression » | DELETE sur saas_agreements | Notification au commercial | audit_logs (SAAS_AGREEMENT_DELETED) | Redirection avec erreur |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/agreements/[id]` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/agreements/[id]` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA1-005-K5`, `BP-SA1-005-K6`, `BP-SA1-005-K7`, `BP-SA1-005-K8`, `BP-SA1-005-K09`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa1-007"></a>
## 3. BP-SA1-007 — Fiche abonnement

- **Route cible :** `/platform/subscriptions/[id]`
- **Statut de route dans la fiche :** Non (à créer)
- **Rôles autorisés :** super_admin
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, rôle super_admin, abonnement existe.
- **Pour y arriver :** Clic sur une ligne du tableau des abonnements.
- **Après les actions :** —
- **Fiche canonique :** BP-SA1-007, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop :*
```
+--------------------------------------------------------------+
| Logo | Super Admin | Année | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU SAAS        | Fiche abonnement                          |
|                  |                                           |
| Dashboard        | Abonnement : SAA-2026-001                 |
| Prospects        |                                           |
| Accords          | École : École Alpha                       |
| Facturation      | Contact : Jean Dupont                     |
| Encaissements    | Email : jean@alpha.edu                    |
|                  | Téléphone : 01 23 45 67 89                |
| Offres           | Ville : Paris                             |
|                  | Pays : FR                                 |
| Support          | Statut : Actif                            |
|                  | Valeur : 12 000,00 MAD                    |
|                  | Date début : 01/09/2026                   |
|                  | Date fin : 01/09/2027                     |
|                  |                                           |
|                  | [Modifier] [Renouveler] [Supprimer]       |
|                  |                                           |
|                  | Historique des paiements                  |
|                  | 01/09/2026 - 1 000,00 MAD - Payé          |
|                  | 01/10/2026 - 1 000,00 MAD - Payé          |
|                  | ...                                       |
+--------------------------------------------------------------+
```


*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ← Fiche abonnement       Profil│
├────────────────────────────────┤
│ Abonnement : SAA-2026-001      │
│ École : École Alpha            │
│ Plan : Standard · Actif        │
│ 12 000 MAD · 01/09/2026 → 2027 │
│ [Modifier] [Renouveler]        │
│ [Supprimer]                    │
│ Historique des paiements       │
│ 01/09/2026 — 1 000 MAD — Payé  │
└────────────────────────────────┘
```
Ordre mobile : retour, identité et plan empilés, actions principales puis renouvellement, puis historique des paiements.

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Modifier | Éditer | Haut droite | Bouton secondaire | super_admin | platform.subscriptions.update | Toujours | Abonnement existe | Ouvre le formulaire de modification | Modal | Données de l'abonnement | Oui | Accord modifié | « Accord modifié » | « Échec de la modification » | UPDATE sur saas_subscriptions | Notification au commercial | audit_logs (SAAS_SUBSCRIPTION_UPDATED) | Redirection avec erreur |
| D2 | Renouveler | Refresh | Haut droite | Bouton primaire | super_admin | platform.subscriptions.update | Toujours | Abonnement existe | Renouvelle l'abonnement pour une nouvelle période | `/platform/subscriptions/[id]/renew` | ID de l'abonnement | Oui | Abonnement renouvelé | « Abonnement renouvelé » | « Échec du renouvellement » | UPDATE sur saas_subscriptions | Notification au propriétaire | audit_logs (SAAS_SUBSCRIPTION_RENEWED) | Redirection avec erreur |
| D3 | Supprimer | Corbeille | Haut droite | Bouton secondaire rouge | super_admin | platform.subscriptions.delete | Toujours | Abonnement existe | Supprime l'abonnement | Modal de confirmation | ID de l'abonnement | Oui | Abonnement supprimé | « Abonnement supprimé » | « Échec de la suppression » | DELETE sur saas_subscriptions | Notification au commercial | audit_logs (SAAS_SUBSCRIPTION_DELETED) | Redirection avec erreur |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/subscriptions/[id]` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/subscriptions/[id]` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA1-007-K5`, `BP-SA1-007-K6`, `BP-SA1-007-K7`, `BP-SA1-007-K8`, `BP-SA1-007-K09`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa1-008"></a>
## 4. BP-SA1-008 — Liste des factures SaaS

- **Route cible :** `/platform/invoices`
- **Statut de route dans la fiche :** Non (à créer)
- **Rôles autorisés :** super_admin
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, rôle super_admin.
- **Pour y arriver :** Menu latéral Super Admin > Facturation.
- **Après les actions :** —
- **Fiche canonique :** BP-SA1-008, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop :*
```
+--------------------------------------------------------------+
| Logo | Super Admin | Année | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU SAAS        | Factures SaaS                             |
|                  |                                           |
| Dashboard        | [Factures: 45] [Payées: 38]               |
| Prospects        | [Impayées: 5] [En retard: 2]              |
| Accords          |                                           |
| Facturation >    | [Rechercher une facture: __________]      |
| Encaissements    | [Statut: Tous v] [Période: Tous v]        |
| Offres           |                                           |
| Support          | [Exporter CSV]                            |
| Paramètres       |                                           |
|                  |-------------------------------------------|
|                  | Date | École | Facture | Montant | Statut   |
|                  |      |       |         |         |          |
|                  | 01/09 | École A | FACT-001 | 12 000 MAD | Payé   |
|                  | 02/09 | École B | FACT-002 | 8 000 MAD | En retard |
|                  | ...                                          |
|                  |-------------------------------------------|
|                  | Résultats                  < 1 2 3 >     |
+--------------------------------------------------------------+
```


*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Factures SaaS          Profil│
├────────────────────────────────┤
│ [Factures : 45] [Payées : 38]  │
│ [Impayées : 5] [En retard : 2] │
│ [Rechercher une facture     ]  │
│ [Statut ▼] [Période ▼]         │
│ [+ Créer une facture]          │
│ ┌────────────────────────────┐ │
│ │ FACT-001 — École A         │ │
│ │ 01/09/2026 → 01/09/2027    │ │
│ │ 1 000 MAD · Payée     [Voir]│ │
│ └────────────────────────────┘ │
│ [Exporter CSV]      < 1 2 3 >  │
└────────────────────────────────┘
```
Ordre mobile : KPI, recherche/filtres, création, cartes factures (référence, école, période, montant, statut), export et pagination.

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Créer une facture | Plus | Haut droite | Bouton primaire | super_admin | platform.invoices.create | Toujours | Abonnement actif | Ouvre le formulaire de création de facture | `/platform/invoices/create` | Aucune | Oui | Facture créée | « Facture créée » | « Échec de la création » | INSERT sur saas_invoices | Notification au propriétaire | audit_logs (SAAS_INVOICE_CREATED) | Redirection avec erreur |
| D2 | Exporter CSV | Download | Haut droite | Bouton secondaire | super_admin | platform.invoices.export | Toujours | Données présentes | Téléchargement CSV des factures filtrées | Téléchargement navigateur | Filtres appliqués | Non | Fichier CSV généré | « Export terminé » | « Échec de l'export » | Aucune | Non | audit_logs (SAAS_INVOICE_EXPORTED) | Redirection avec erreur |
| D3 | Voir fiche facture | Voir | Ligne du tableau | Lien | super_admin | platform.invoices.read | Toujours | Abonnement actif | Ouverture de la fiche détaillée de la facture | `/platform/invoices/[id]` | ID de la facture | Non | Affichage des détails | — | — | Aucune | Non | audit_logs (SAAS_INVOICE_VIEWED) | Redirection avec erreur |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/invoices` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/invoices` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA1-008-K5`, `BP-SA1-008-K6`, `BP-SA1-008-K7`, `BP-SA1-008-K8`, `BP-SA1-008-K09`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa1-002"></a>
## 5. BP-SA1-002 — Liste des prospects

- **Route cible :** `/platform/prospects`
- **Statut de route dans la fiche :** Non (à créer)
- **Rôles autorisés :** super_admin
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, rôle super_admin.
- **Pour y arriver :** Menu latéral Super Admin > Prospects.
- **Après les actions :** —
- **Fiche canonique :** BP-SA1-002, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop :*
```
+--------------------------------------------------------------+
| Logo | Super Admin | Année | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU SAAS        | Prospects                                 |
|                  |                                           |
| Dashboard        | [Prospects totaux: 15] [En cours: 8]      |
|                  | [Contactés: 5] [Convertis: 2]             |
|                  |                                           |
|                  | [Rechercher un prospect: __________]      |
|                  | [Statut: Tous v] [Région: Tous v]         |
|                  |                                           |
|                  | [Exporter CSV]                            |
|                  |-------------------------------------------|
|                  | Date | Nom | Contact | Email | Téléphone |
|                  |      |     |         |       |           |
|                  |-------------------------------------------|
|                  | 01/09 | École Alpha | Jean Dupont | jean@alpha.edu | 01 23 45 67 89 |
|                  | 02/09 | Collège Beta | Marie Martin | marie@beta.edu | 01 98 76 54 32 |
|                  | ...                                          |
|                  |-------------------------------------------|
|                  | Résultats                  < 1 2 3 >     |
+--------------------------------------------------------------+
```


*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Prospects              Profil│
├────────────────────────────────┤
│ [Prospects totaux : 15]        │
│ [En cours : 8]  [Convertis : 2]│
│ [Rechercher un prospect    ]   │
│ [Statut ▼] [Région ▼] [Filtrer]│
│ ┌────────────────────────────┐ │
│ │ École Alpha — Jean Dupont  │ │
│ │ jean@alpha.edu · 01 23…    │ │
│ │ Statut : En cours    [Voir]│ │
│ └────────────────────────────┘ │
│ [Exporter CSV]      < 1 2 3 >  │
└────────────────────────────────┘
```
Ordre mobile : titre, KPI empilées, recherche, filtres en accordéon, cartes prospects (nom, contact, e-mail/téléphone masqués selon permission, statut), export et pagination en bas. Aucun tableau horizontal.

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Créer un prospect | Plus | Haut droite | Bouton primaire | super_admin | platform.prospects.create | Toujours | Abonnement actif | Ouvre le formulaire de création de prospect | `/platform/prospects/create` | Aucune | Oui | Prospect créé | « Prospect créé » | « Échec de la création » | INSERT sur saas_prospects | Notification au commercial | audit_logs (SAAS_PROSPECT_CREATED) | Redirection avec erreur |
| D2 | Exporter CSV | Download | Haut droite | Bouton secondaire | super_admin | platform.prospects.export | Toujours | Données présentes | Téléchargement CSV des prospects filtrés | Téléchargement navigateur | Filtres appliqués | Non | Fichier CSV généré | « Export terminé » | « Échec de l'export » | Aucune | Non | audit_logs (PROSPECT_EXPORTED) | Redirection avec erreur |
| D3 | Voir fiche prospect | Voir | Ligne du tableau | Lien | super_admin | platform.prospects.read | Toujours | Abonnement actif | Ouverture de la fiche détaillée du prospect | `/platform/prospects/[id]` | ID du prospect | Non | Affichage des détails | — | — | Aucune | Non | audit_logs (PROSPECT_VIEWED) | Redirection avec erreur |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/prospects` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/prospects` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA1-002-K5`, `BP-SA1-002-K6`, `BP-SA1-002-K7`, `BP-SA1-002-K8`, `BP-SA1-002-K09`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa1-003"></a>
## 6. BP-SA1-003 — Fiche prospect

- **Route cible :** `/platform/prospects/[id]`
- **Statut de route dans la fiche :** Non (à créer)
- **Rôles autorisés :** super_admin
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, rôle super_admin, prospect existe.
- **Pour y arriver :** Clic sur une ligne du tableau des prospects.
- **Après les actions :** —
- **Fiche canonique :** BP-SA1-003, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop :*
```
+--------------------------------------------------------------+
| Logo | Super Admin | Année | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU SAAS        | Prospects > École Alpha                   |
|                  |                                           |
| Dashboard        | Fiche prospect                            |
| Prospects        |                                           |
| Accords          | Nom : École Alpha                         |
| Facturation      | Contact : Jean Dupont                     |
| Encaissements    | Email : jean@alpha.edu                    |
|                  | Téléphone : 01 23 45 67 89                |
| Offres           | Ville : Paris                             |
|                  | Pays : FR                                 |
| Support          | Statut : contacté                         |
|                  | Valeur estimée : 5 000,00 MAD             |
|                  |                                           |
|                  | [Modifier] [Convertir en école] [Supprimer]|
|                  |                                           |
|                  | Historique des interactions               |
|                  | 01/09 - Création du prospect              |
|                  | 05/09 - Contact téléphonique              |
|                  | 10/09 - Envoi de documentation            |
+--------------------------------------------------------------+
```


*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ← Fiche prospect         Profil│
├────────────────────────────────┤
│ École Alpha                    │
│ Contact : Jean Dupont          │
│ jean@alpha.edu · 01 23 45 67 89│
│ Ville : Paris · Pays : FR      │
│ Statut : En cours              │
│ Valeur estimée : 12 000 MAD    │
│ [Modifier] [Convertir en école]│
│ [Supprimer]                    │
│ Historique des interactions    │
│ 01/09 — Appel — Qualifié       │
└────────────────────────────────┘
```
Ordre mobile : retour, identité empilée, actions principales en pleine largeur, puis historique. Même ordre de lecture que le desktop.

### Je clique → j’arrive où ?

**D — Boutons et actions**

| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Modifier | Éditer | Haut droite | Bouton secondaire | super_admin | platform.prospects.update | Toujours | Prospect existe | Ouvre le formulaire de modification | Modal | Données du prospect | Oui | Prospect modifié | « Prospect modifié » | « Échec de la modification » | UPDATE sur saas_prospects | Notification au commercial | audit_logs (SAAS_PROSPECT_UPDATED) | Redirection avec erreur |
| D2 | Convertir en école | Plus | Haut droite | Bouton primaire | super_admin | platform.schools.create | Toujours | Prospect existe et statut != converti | Crée une école à partir du prospect | `/platform/schools/create` | Données du prospect | Oui | École créée à partir du prospect | « École créée » | « Échec de la création » | INSERT sur schools, UPDATE sur saas_prospects | Notification au propriétaire | audit_logs (SAAS_SCHOOL_CREATED_FROM_PROSPECT) | Redirection avec erreur |
| D3 | Supprimer | Corbeille | Haut droite | Bouton secondaire rouge | super_admin | platform.prospects.delete | Toujours | Prospect existe | Supprime le prospect | Modal de confirmation | ID du prospect | Oui | Prospect supprimé | « Prospect supprimé » | « Échec de la suppression » | DELETE sur saas_prospects | Notification au commercial | audit_logs (SAAS_PROSPECT_DELETED) | Redirection avec erreur |

### Enchaînement avec les autres écrans

_Aucun tableau H n’a été extrait ; consulter la fiche canonique._

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

À consulter dans la fiche source.

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-grp-001"></a>
## 7. BP-GRP-001 — Tableau de bord groupe

- **Route cible :** `/group`
- **Statut de route dans la fiche :** Oui
- **Rôles autorisés :** group_owner, group_director, group_pedagogy, group_finance, group_administration, group_auditor, group_secretary
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, membre actif d'un groupe avec l'un des 7 rôles groupe.
- **Pour y arriver :** Connexion avec rôle groupe → redirection vers `/group`.
- **Après les actions :** —
- **Fiche canonique :** BP-GRP-001, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop :*
```
+--------------------------------------------------------------+
| Logo | Groupe XYZ | Sélecteur école | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU GROUPE      | Gouvernance de Groupe Scolaire            |
|                  | Consolidation multi-établissements        |
|                  |                                           |
| Tableau de bord  | [Établissements: 1] [Élèves: 2]           |
| Admissions       | [Assiduité: 50%] [Recouvrement: 4 600 MAD]|
| Finance          |                                           |
| Pédagogie        | [École A (ecole-demonstration)]           |
| RH               |   Statut: trial | Élèves: 2 | Assiduité: 50% |
| Communication    |   Facturé: 5 200 MAD | Encaissé: 4 600 MAD |
| Politiques       |   [Ouvrir]                                |
|                  |                                           |
|                  | Rattachements consentis                   |
|                  |   École Démonstration — active            |
|                  |   [Révoquer]                              |
|                  |                                           |
|                  | Mandats groupe (7)                        |
|                  |   group_owner, group_director, ...        |
+------------------+-------------------------------------------+
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Groupe XYZ            Profil │
├────────────────────────────────┤
│ Sélecteur : [Toutes écoles ▼]  │
│ Étab.: 1        | Élèves: 2    │
│ Assiduité: 50%  | Recouv: 4600 │
│                                │
│ ┌────────────────────────────┐ │
│ │ École A (ecole-demo)       │ │
│ │ Statut: trial · Élèves: 2  │ │
│ │ Fact: 5 200 · Enc: 4 600   │ │
│ │          [Ouvrir] [Révoq.] │ │
│ └────────────────────────────┘ │
│                                │
│ Mandats groupe (7)             │
│ • group_owner, group_director  │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Ouvrir école | Flèche externe | Ligne établissement | Lien | group_owner, group_director | group.links.read | Toujours | École rattachée | Ouverture de l'école sélectionnée | `/school/dashboard` | ID de l'école | Non | Dashboard de l'école affiché | — | — | Aucune | Non | audit_logs (GROUP_SCHOOL_OPENED) | Redirection avec erreur |
| D2 | Révoquer rattachement | Corbeille | Ligne établissement | Bouton secondaire | group_owner | group.links.decide | Toujours | École active | Suppression du rattachement | Modal de confirmation | ID de l'école | Oui | Rattachement révoqué | « Rattachement révoqué » | « Échec de la révocation » | DELETE sur group_school_links | Notification au propriétaire | audit_logs (GROUP_LINK_REVOKED) | Redirection avec erreur |
| D3 | Gérer mandats | Utilisateurs | Menu latéral | Navigation | group_owner | group.members.manage | Toujours | — | Ouverture de la gestion des mandats | `/group/members` | Aucune | Non | Page gestion mandats | — | — | Aucune | Non | audit_logs (GROUP_MEMBERS_VIEWED) | Redirection avec erreur |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/group` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/group` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-GRP-001-K01`, `BP-GRP-001-K02`, `BP-GRP-001-K03`, `BP-GRP-001-K04`, `BP-GRP-001-K05`, `BP-GRP-001-K06`, `BP-GRP-001-K07`, `BP-GRP-001-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-grp-002"></a>
## 8. BP-GRP-002 — Admissions groupe

- **Route cible :** `/group/admissions`
- **Statut de route dans la fiche :** Oui
- **Rôles autorisés :** group_owner, group_director, group_pedagogy, group_administration, group_secretary, group_auditor
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, membre d'un groupe avec l'un des rôles autorisés.
- **Pour y arriver :** Menu latéral Groupe > Admissions.
- **Après les actions :** —
- **Fiche canonique :** BP-GRP-002, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop :*
```
+--------------------------------------------------------------+
| Logo | Groupe XYZ | Sélecteur école | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU GROUPE      | Admissions du Groupe                      |
|                  |                                           |
| Tableau de bord  | [Candidatures totales: 45]               |
| Admissions       | [En attente: 12] [Validées: 25]          |
| Finance          | [En attente: 8] [Rejetées: 3]            |
| Pédagogie        |                                           |
| RH               |                                           |
| Communication    |                                           |
| Politiques       |                                           |
|                  |                                           |
|                  | Admissions par établissement              |
|                  |                                           |
|                  | École A — 12 candidatures (5 en attente) |
|                  |   [Voir détail]                          |
|                  |                                           |
|                  | École B — 8 candidatures (2 en attente)  |
|                  |   [Voir détail]                          |
|                  |                                           |
|                  | Filtres : Statut | Période | Établissement |
+--------------------------------------------------------------+
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Admissions groupe     Profil │
├────────────────────────────────┤
│ Sélecteur : [Toutes écoles ▼]  │
│ Total: 48 | En attente: 12     │
│ Acceptées: 30 | Refusées: 6    │
│                                │
│ Recherche [__________________] │
│ [Filtres]       [Exporter CSV] │
│                                │
│ ┌────────────────────────────┐ │
│ │ École Alpha · Yassine B.   │ │
│ │ Niveau: 6e · Statut: Soumis│ │
│ │                     [Voir] │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Voir détail | Voir | Ligne du tableau | Lien | group_owner, group_director, group_pedagogy, group_administration, group_secretary, group_auditor | group.admissions.read | Toujours | Candidature existe | Ouverture du détail des admissions de l'école | `/group/admissions/[school_id]` | ID de l'école | Non | Détail admissions affiché | — | — | Aucune | Non | audit_logs (GROUP_ADMISSIONS_VIEWED) | Redirection avec erreur |
| D2 | Exporter CSV | Download | Haut droite | Bouton secondaire | group_owner, group_director, group_finance, group_pedagogy, group_administration, group_secretary, group_auditor | group.admissions.export | Toujours | Données présentes | Téléchargement CSV des admissions filtrées | Téléchargement navigateur | Filtres appliqués | Non | Fichier CSV généré | « Export terminé » | « Échec de l'export » | Aucune | Non | audit_logs (GROUP_ADMISSIONS_EXPORTED) | Redirection avec erreur |
| D3 | Filtrer par statut | Filtre | Barre de filtres | Dropdown | group_owner, group_director, group_pedagogy, group_administration, group_secretary, group_auditor | group.admissions.read | Toujours | — | Filtrage du tableau par statut | Même page | Statut sélectionné | Non | Tableau filtré | — | — | Aucune | Non | audit_logs (GROUP_ADMISSIONS_FILTERED) | Redirection avec erreur |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/group/admissions` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/group/admissions` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-GRP-002-K5`, `BP-GRP-002-K6`, `BP-GRP-002-K7`, `BP-GRP-002-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-grp-003"></a>
## 9. BP-GRP-003 — Communication groupe

- **Route cible :** `/group/communication`
- **Statut de route dans la fiche :** Oui
- **Rôles autorisés :** group_owner, group_director, group_pedagogy, group_administration, group_secretary, group_auditor
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, membre d'un groupe avec l'un des rôles autorisés.
- **Pour y arriver :** Menu latéral Groupe > Communication.
- **Après les actions :** —
- **Fiche canonique :** BP-GRP-003, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Groupe XYZ │ Sélecteur école ▼ │ Notifications │ Profil        │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU GROUPE      │ Groupe > Communication                                    │
│ Communication ●  │ Communication groupe                 [+ Nouvelle annonce] │
│                  │ Statut [Tous ▼] Période [Ce mois ▼]   [Réinitialiser]     │
│                  │ Titre                  │ Auteur       │ Date   │ Statut   │
│                  │ Rentrée 2026-2027      │ Direction    │ 01/09  │ Publiée  │
│                  │                                       [Voir] [Archiver]   │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Communication groupe  Profil │
├────────────────────────────────┤
│ [+ Nouvelle annonce]           │
│ Statut [Tous ▼]                │
│ ┌────────────────────────────┐ │
│ │ Rentrée 2026-2027 · Publiée│ │
│ │ Direction · 01/09/2026     │ │
│ │           [Voir] [Archiver]│ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Nouvelle annonce | Plus | Haut droite | Bouton primaire | group_owner, group_director, group_pedagogy, group_administration, group_secretary | group.communication.create | Toujours | — | Ouverture du formulaire de création | Modale | Aucune | Non | Annonce créée | « Annonce publiée » | « Échec de la création » | INSERT sur group_announcements | Notification aux membres | audit_logs (GROUP_ANNOUNCEMENT_CREATED) | Redirection avec erreur |
| D2 | Voir annonce | Voir | Ligne annonce | Lien | group_owner, group_director, group_pedagogy, group_administration, group_secretary, group_auditor | group.communication.read | Toujours | Annonce existe | Ouverture du détail de l'annonce | `/group/communication/[id]` | ID de l'annonce | Non | Détail affiché | — | — | Aucune | Non | audit_logs (GROUP_ANNOUNCEMENT_VIEWED) | Redirection avec erreur |
| BP-GRP-003-D02 | Archiver | — | Zone actions / ligne | Secondaire | group_owner | `grp.delete` | Si permission | Si enregistrement administrable | Exécute l’action avec contrôle serveur | Même page / modale liée | ID de l’enregistrement | Oui si action sensible | Résultat confirmé serveur | « Action effectuée » | « Échec de l’action » | Écriture tracée sur `conversations_messages` si action d’écriture | Selon action | `audit_logs` | Bouton masqué + refus serveur |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/group/communication` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/group/communication` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-GRP-003-K5`, `BP-GRP-003-K6`, `BP-GRP-003-K7`, `BP-GRP-003-K8`, `BP-GRP-003-K09`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-grp-004"></a>
## 10. BP-GRP-004 — Finance groupe

- **Route cible :** `/group/finance`
- **Statut de route dans la fiche :** Oui
- **Rôles autorisés :** group_owner, group_director, group_finance, group_auditor
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, membre d'un groupe avec l'un des rôles autorisés.
- **Pour y arriver :** Menu latéral Groupe > Finance.
- **Après les actions :** —
- **Fiche canonique :** BP-GRP-004, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Groupe XYZ │ Sélecteur école ▼ │ Notifications │ Profil        │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU GROUPE      │ Groupe > Finance                                          │
│ Finance ●        │ Finance groupe (consolidation)           [Exporter CSV]   │
│                  │ [Facturé: 520k MAD] [Encaissé: 460k MAD] [Impayés: 60k]   │
│                  │ École        │ Facturé    │ Encaissé   │ Impayés  │ Taux  │
│                  │ École Alpha  │ 300 000 MAD│ 280 000 MAD│ 20 000   │ 93,3% │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Finance groupe        Profil │
├────────────────────────────────┤
│ Facturé: 520k | Encaissé: 460k │
│ Impayés: 60k MAD               │
│ [Exporter CSV]                 │
│ ┌────────────────────────────┐ │
│ │ École Alpha · 93,3%        │ │
│ │ Fact: 300k · Enc: 280k     │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Exporter CSV | Download | Haut droite | Bouton secondaire | group_owner, group_director, group_finance, group_auditor | group.finance.export | Toujours | Données présentes | Téléchargement CSV | Téléchargement navigateur | Filtres appliqués | Non | Fichier CSV généré | « Export terminé » | « Échec de l'export » | Aucune | Non | audit_logs (GROUP_FINANCE_EXPORTED) | Redirection avec erreur |
| D2 | Valider écriture | Valider | Ligne du tableau | Bouton | group_finance | group.finance.validate | Toujours | Écriture en attente | Validation de l'écriture financière | Modal de confirmation | ID de l'écriture | Oui | Écriture validée | « Écriture validée » | « Échec de la validation » | UPDATE sur school_invoices | Notification au propriétaire | audit_logs (GROUP_FINANCE_VALIDATED) | Redirection avec erreur |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/group/finance` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/group/finance` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-GRP-004-K5`, `BP-GRP-004-K6`, `BP-GRP-004-K7`, `BP-GRP-004-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-grp-005"></a>
## 11. BP-GRP-005 — RH groupe

- **Route cible :** `/group/hr`
- **Statut de route dans la fiche :** Oui
- **Rôles autorisés :** group_owner, group_director, group_administration, group_auditor
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, membre d'un groupe avec l'un des rôles autorisés.
- **Pour y arriver :** Menu latéral Groupe > Ressources humaines.
- **Après les actions :** —
- **Fiche canonique :** BP-GRP-005, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Groupe XYZ │ Sélecteur école ▼ │ Notifications │ Profil        │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU GROUPE      │ Groupe > Ressources humaines                              │
│ RH ●             │ RH groupe (consolidation)                [Exporter CSV]   │
│                  │ [Effectif: 85] [Enseignants: 52] [Congés en cours: 4]     │
│                  │ École        │ Effectif │ Enseignants │ Absences │ Congés │
│                  │ École Alpha  │ 45       │ 28          │ 2        │ 1      │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ RH groupe             Profil │
├────────────────────────────────┤
│ Effectif: 85 | Enseignants: 52 │
│ Congés en cours: 4             │
│ ┌────────────────────────────┐ │
│ │ École Alpha · 45 pers.     │ │
│ │ Enseignants: 28 · Congés:1 │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Exporter CSV | Download | Haut droite | Bouton secondaire | group_owner, group_director, group_administration, group_auditor | group.hr.export | Toujours | Données présentes | Téléchargement CSV | Téléchargement navigateur | Filtres appliqués | Non | Fichier CSV généré | « Export terminé » | « Échec de l'export » | Aucune | Non | audit_logs (GROUP_HR_EXPORTED) | Redirection avec erreur |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/group/hr` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/group/hr` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-GRP-005-K5`, `BP-GRP-005-K6`, `BP-GRP-005-K7`, `BP-GRP-005-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-grp-006"></a>
## 12. BP-GRP-006 — Pédagogie groupe

- **Route cible :** `/group/pedagogy`
- **Statut de route dans la fiche :** Oui
- **Rôles autorisés :** group_owner, group_director, group_pedagogy, group_auditor
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, membre d'un groupe avec l'un des rôles autorisés.
- **Pour y arriver :** Menu latéral Groupe > Pédagogie.
- **Après les actions :** —
- **Fiche canonique :** BP-GRP-006, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Groupe XYZ │ Sélecteur école ▼ │ Notifications │ Profil        │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU GROUPE      │ Groupe > Pédagogie                                        │
│ Pédagogie ●      │ Pédagogie groupe (consolidation)         [Exporter CSV]   │
│                  │ [Moyenne groupe: 14,2/20] [Réussite: 91%] [Assiduité: 95%]│
│                  │ École        │ Classes │ Moyenne │ Réussite │ Assiduité   │
│                  │ École Alpha  │ 18      │ 14,5/20 │ 93%      │ 96%         │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Pédagogie groupe      Profil │
├────────────────────────────────┤
│ Moyenne: 14,2/20 | Réuss: 91%  │
│ ┌────────────────────────────┐ │
│ │ École Alpha · 18 classes   │ │
│ │ Moy: 14,5/20 · Assid: 96%  │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Exporter CSV | Download | Haut droite | Bouton secondaire | group_owner, group_director, group_pedagogy, group_auditor | group.pedagogy.export | Toujours | Données présentes | Téléchargement CSV | Téléchargement navigateur | Filtres appliqués | Non | Fichier CSV généré | « Export terminé » | « Échec de l'export » | Aucune | Non | audit_logs (GROUP_PEDAGOGY_EXPORTED) | Redirection avec erreur |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/group/pedagogy` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/group/pedagogy` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-GRP-006-K5`, `BP-GRP-006-K6`, `BP-GRP-006-K7`, `BP-GRP-006-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-grp-007"></a>
## 13. BP-GRP-007 — Politiques communes

- **Route cible :** `/group/policies`
- **Statut de route dans la fiche :** Oui
- **Rôles autorisés :** group_owner, group_director, group_pedagogy, group_finance, group_administration, group_secretary, group_auditor
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, membre d'un groupe avec l'un des rôles autorisés.
- **Pour y arriver :** Menu latéral Groupe > Politiques communes.
- **Après les actions :** —
- **Fiche canonique :** BP-GRP-007, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Groupe XYZ │ Sélecteur école ▼ │ Notifications │ Profil        │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU GROUPE      │ Groupe > Politiques communes                              │
│ Politiques ●     │ Politiques communes du groupe      [+ Nouvelle politique] │
│                  │ Domaine [Tous ▼] Statut [Tous ▼]                          │
│                  │ Titre                  │ Domaine   │ Statut  │ Actions    │
│                  │ Charte de notation     │ Pédagogie │ Active  │ [Voir]     │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Politiques communes   Profil │
├────────────────────────────────┤
│ [+ Nouvelle politique]         │
│ ┌────────────────────────────┐ │
│ │ Charte de notation · Active│ │
│ │ Domaine : Pédagogie [Voir] │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Gérer les politiques | Réglages | Haut droite | Bouton primaire | group_owner, group_director | group.policies.manage | Toujours | — | Ouverture de la gestion des politiques | Modal | Aucune | Non | Politiques gérées | « Politiques mises à jour » | « Échec de la mise à jour » | UPDATE sur group_policy_overrides | Notification aux membres | audit_logs (GROUP_POLICIES_MANAGED) | Redirection avec erreur |
| D2 | Gérer dérogation | Dérogation | Ligne politique | Bouton | group_owner, group_director, group_pedagogy, group_finance, group_administration, group_secretary | group.policies.override | Toujours | Politique existe | Ouverture du formulaire de dérogation | Modal | ID de la politique | Oui | Dérogation créée | « Dérogation créée » | « Échec de la création » | INSERT sur group_policy_overrides | Notification aux établissements | audit_logs (GROUP_POLICY_OVERRIDE_CREATED) | Redirection avec erreur |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/group/policies` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/group/policies` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-GRP-007-K5`, `BP-GRP-007-K6`, `BP-GRP-007-K7`, `BP-GRP-007-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-grp-008"></a>
## 14. BP-GRP-008 — Gestion mandats

- **Route cible :** `/group/members`
- **Statut de route dans la fiche :** Oui
- **Rôles autorisés :** group_owner
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, rôle group_owner.
- **Pour y arriver :** Menu latéral Groupe > Gestion mandats.
- **Après les actions :** —
- **Fiche canonique :** BP-GRP-008, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Groupe XYZ │ Sélecteur école ▼ │ Notifications │ Profil        │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU GROUPE      │ Groupe > Membres et mandats                               │
│ Mandats ●        │ Gestion des mandats groupe            [+ Nouveau mandat]  │
│                  │ Membre         │ Email            │ Rôle groupe │ Statut  │
│                  │ Karim Benali   │ k@groupe.ma      │ group_owner │ Actif   │
│                  │                                       [Modifier] [Révoq.] │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Mandats groupe        Profil │
├────────────────────────────────┤
│ [+ Nouveau mandat]             │
│ ┌────────────────────────────┐ │
│ │ Karim Benali · group_owner │ │
│ │ k@groupe.ma · Actif        │ │
│ │        [Modifier] [Révoq.] │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Inviter un membre | Utilisateur plus | Haut droite | Bouton primaire | group_owner | group.members.manage | Toujours | — | Ouverture du formulaire d'invitation | Modal | Aucune | Non | Invitation envoyée | « Invitation envoyée » | « Échec de l'envoi » | INSERT sur group_memberships | Notification au invité | audit_logs (GROUP_MEMBER_INVITED) | Redirection avec erreur |
| D2 | Modifier rôle | Utilisateur | Ligne membre | Bouton secondaire | group_owner | group.members.manage | Toujours | Membre existe | Ouverture du formulaire de modification de rôle | Modal | ID du membre | Oui | Rôle modifié | « Rôle modifié » | « Échec de la modification » | UPDATE sur group_memberships | Notification au membre | audit_logs (GROUP_MEMBER_ROLE_CHANGED) | Redirection avec erreur |
| D3 | Révoquer mandat | Corbeille | Ligne membre | Bouton secondaire rouge | group_owner | group.members.manage | Toujours | Membre existe | Suppression du mandat | Modal de confirmation | ID du membre | Oui | Mandat révoqué | « Mandat révoqué » | « Échec de la révocation » | DELETE sur group_memberships | Notification au membre | audit_logs (GROUP_MEMBER_REVOKED) | Redirection avec erreur |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/group/members` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/group/members` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-GRP-008-K5`, `BP-GRP-008-K6`, `BP-GRP-008-K7`, `BP-GRP-008-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-grp-009"></a>
## 15. BP-GRP-009 — Rattachements écoles

- **Route cible :** `/group/links`
- **Statut de route dans la fiche :** Oui
- **Rôles autorisés :** group_owner, group_director, group_auditor
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, membre d'un groupe avec l'un des rôles autorisés.
- **Pour y arriver :** Menu latéral Groupe > Rattachements écoles.
- **Après les actions :** —
- **Fiche canonique :** BP-GRP-009, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Groupe XYZ │ Sélecteur école ▼ │ Notifications │ Profil        │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU GROUPE      │ Groupe > Rattachements écoles                             │
│ Rattachements ●  │ Rattachements d'établissements     [+ Demander rattachem.]│
│                  │ École        │ Code    │ Statut lien │ Date     │ Actions │
│                  │ École Alpha  │ SCH-001 │ Actif       │ 01/09/26 │[Révoq.] │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Rattachements         Profil │
├────────────────────────────────┤
│ [+ Demander rattachement]      │
│ ┌────────────────────────────┐ │
│ │ École Alpha (SCH-001)      │ │
│ │ Lien : Actif · 01/09/2026  │ │
│ │                 [Révoquer] │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Demander rattachement | École plus | Haut droite | Bouton primaire | group_owner, group_director | group.links.request | Toujours | — | Ouverture du formulaire de demande | Modal | Aucune | Non | Demande envoyée | « Demande envoyée » | « Échec de l'envoi » | INSERT sur group_school_links_requests | Notification au propriétaire | audit_logs (GROUP_LINK_REQUESTED) | Redirection avec erreur |
| D2 | Accepter rattachement | Valider | Ligne rattachement | Bouton primaire | group_owner | group.links.decide | Toujours | Demande en attente | Acceptation du rattachement | Modal de confirmation | ID du rattachement | Oui | Rattachement accepté | « Rattachement accepté » | « Échec de l'acceptation » | UPDATE sur group_school_links | Notification au propriétaire école | audit_logs (GROUP_LINK_ACCEPTED) | Redirection avec erreur |
| D3 | Rejeter rattachement | Corbeille | Ligne rattachement | Bouton secondaire rouge | group_owner | group.links.decide | Toujours | Demande en attente | Rejet du rattachement | Modal de confirmation | ID du rattachement | Oui | Rattachement rejeté | « Rattachement rejeté » | « Échec du rejet » | DELETE sur group_school_links_requests | Notification au propriétaire école | audit_logs (GROUP_LINK_REJECTED) | Redirection avec erreur |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/group/links` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/group/links` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-GRP-009-K5`, `BP-GRP-009-K6`, `BP-GRP-009-K7`, `BP-GRP-009-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-grp-010"></a>
## 16. BP-GRP-010 — Journal d'audit groupe

- **Route cible :** `/group/audit`
- **Statut de route dans la fiche :** Oui
- **Rôles autorisés :** group_owner, group_auditor
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, rôle group_owner ou group_auditor.
- **Pour y arriver :** Menu latéral Groupe > Journal d'audit.
- **Après les actions :** —
- **Fiche canonique :** BP-GRP-010, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Groupe XYZ │ Sélecteur école ▼ │ Notifications │ Profil        │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU GROUPE      │ Groupe > Journal d'audit                                  │
│ Audit ●          │ Journal d'audit groupe                   [Exporter CSV]   │
│                  │ Acteur [Tous ▼] Action [Toutes ▼] Période [7j ▼]          │
│                  │ Date/Heure       │ Acteur       │ Action          │ Cible │
│                  │ 17/12/2026 14:00 │ k@groupe.ma  │ GROUP_POLICY_UP │ POL-1 │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Audit groupe          Profil │
├────────────────────────────────┤
│ [Filtres]       [Exporter CSV] │
│ ┌────────────────────────────┐ │
│ │ 17/12 14:00 · k@groupe.ma  │ │
│ │ GROUP_POLICY_UPDATED       │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Exporter audit | Download | Haut droite | Bouton secondaire | group_owner, group_auditor | group.audit.export | Toujours | Données présentes | Téléchargement CSV du journal d'audit | Téléchargement navigateur | Filtres appliqués | Non | Fichier CSV généré | « Export terminé » | « Échec de l'export » | Aucune | Non | audit_logs (GROUP_AUDIT_EXPORTED) | Redirection avec erreur |
| D2 | Voir détail | Voir | Ligne d'audit | Lien | group_owner, group_auditor | group.audit.read | Toujours | Entrée d'audit existe | Ouverture du détail de l'action | `/group/audit/[id]` | ID de l'entrée | Non | Détail de l'action affiché | — | — | Aucune | Non | audit_logs (GROUP_AUDIT_VIEWED) | Redirection avec erreur |
| BP-GRP-010-D02 | Exporter CSV | — | Zone actions / ligne | Secondaire | group_owner | `grp.read` | Si permission | Si enregistrement administrable | Exécute l’action avec contrôle serveur | Même page / modale liée | ID de l’enregistrement | Oui si action sensible | Résultat confirmé serveur | « Action effectuée » | « Échec de l’action » | Écriture tracée sur `audit_logs` si action d’écriture | Selon action | `audit_logs` | Bouton masqué + refus serveur |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/group/audit` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/group/audit` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-GRP-010-K5`, `BP-GRP-010-K6`, `BP-GRP-010-K7`, `BP-GRP-010-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-grp-011"></a>
## 17. BP-GRP-011 — Export CSV groupe

- **Route cible :** `/group/export`
- **Statut de route dans la fiche :** Oui
- **Rôles autorisés :** group_owner, group_director, group_finance, group_pedagogy, group_administration, group_secretary, group_auditor
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, membre d'un groupe avec l'un des rôles autorisés.
- **Pour y arriver :** Menu latéral Groupe > Export CSV.
- **Après les actions :** —
- **Fiche canonique :** BP-GRP-011, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Groupe XYZ │ Sélecteur école ▼ │ Notifications │ Profil        │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU GROUPE      │ Groupe > Exports CSV                                      │
│ Exports ●        │ Export CSV consolidé groupe                               │
│                  │ Périmètre [Toutes écoles ▼] Jeu de données [Finance ▼]    │
│                  │ Période [01/09/2026 – 17/12/2026]        [Générer CSV]    │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Exports CSV           Profil │
├────────────────────────────────┤
│ Périmètre [Toutes écoles ▼]    │
│ Données   [Finance ▼]          │
│ [Générer CSV]                  │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Exporter CSV | Download | Bas droite | Bouton primaire | group_owner, group_director, group_finance, group_pedagogy, group_administration, group_secretary, group_auditor | group.audit.export | Toujours | Données présentes et domaine sélectionné | Génération du CSV et téléchargement | Téléchargement navigateur | Filtres, domaine, établissements | Non | Fichier CSV généré et téléchargé | « Export terminé » | « Échec de l'export » | Aucune | Non | audit_logs (GROUP_EXPORT_CSV) | Redirection avec erreur |
| D2 | Aperçu données | Œil | Sous le formulaire | Bouton secondaire | group_owner, group_director, group_finance, group_pedagogy, group_administration, group_secretary, group_auditor | group.audit.read | Toujours | Domaine sélectionné | Affichage de l'aperçu des données | Même page | Domaine, filtres | Non | Tableau aperçu affiché | — | — | Aucune | Non | audit_logs (GROUP_EXPORT_PREVIEW) | Redirection avec erreur |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/group/export` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/group/export` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-GRP-011-K5`, `BP-GRP-011-K6`, `BP-GRP-011-K7`, `BP-GRP-011-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-001"></a>
## 18. BP-SCH-001 — Tableau de bord établissement

- **Route cible :** `/school/dashboard`
- **Statut de route dans la fiche :** Oui
- **Rôles autorisés :** owner, director, pedagogic_director, finance, school_admin, secretary, admissions, hr, communication, surveillant_general, surveillant, teacher, staff, transport_manager, canteen_manager, librarian, nurse
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, membre de l'établissement avec l'un des 16 rôles.
- **Pour y arriver :** Connexion avec rôle établissement → redirection vers `/school/dashboard`.
- **Après les actions :** —
- **Fiche canonique :** BP-SCH-001, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**
*Desktop :* Cartes KPI en haut (élèves, personnel, taux de réussite, facturé), tableaux par domaine (classes, présences, finances), alertes récentes.

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Tableau de bord                                               │
├──────────────────────────────────────────────────────────────────────────────┤
│ [Élèves : 150] [Personnel : 25] [Réussite : 85 %] [Encaissé : 40 000 MAD]   │
│ Classes                                            Présences aujourd'hui    │
│ ┌────────────────────────────┐  Taux : 95 %                                   │
│ │ 6e A — 28 élèves — 87 %    │  Alertes : 3                                   │
│ │ 5e B — 26 élèves — 82 %    │  ┌──────────────────────────────────────────┐ │
│ └────────────────────────────┘  │ Alerte 1 — [Gérer]                       │ │
│                                 └──────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────────────┘
```
*Mobile :* Cartes KPI empilées verticalement, menus déroulants par domaine.


*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ École Alpha            Profil│
├────────────────────────────────┤
│ Bonjour, Direction             │
│ [Élèves : 150] [Personnel : 25]│
│ [Taux de réussite : 85 %]      │
│ [Encaissé : 40 000 MAD]        │
│ Classes                        │
│ ┌────────────────────────────┐ │
│ │ 6e A — 28 élèves — 87 %    │ │
│ └────────────────────────────┘ │
│ Présences aujourd’hui : 95 %   │
│ Alertes : 3                    │
└────────────────────────────────┘
```
Ordre mobile : contexte école/année, KPI empilées, classes, présences du jour, alertes ; actions rapides en bas de carte.

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Voir détail classe | Voir | Ligne du tableau classes | Lien | owner, director, pedagogic_director, school_admin, teacher | school.classes.read | Toujours | Classe existe | Ouverture du détail de la classe | `/school/academics/classes/[id]` | ID de la classe | Non | Détail classe affiché | — | — | Aucune | Non | audit_logs (SCHOOL_CLASS_VIEWED) | Redirection avec erreur |
| D2 | Gérer une alerte | Cloche | Carte alerte | Bouton | owner, director, surveillant_general | school.dashboard.read | Toujours | Alerte existe | Ouverture du détail de l'alerte | `/school/dashboard/alert/[id]` | ID de l'alerte | Non | Détail alerte affiché | — | — | Aucune | Non | audit_logs (SCHOOL_ALERT_VIEWED) | Redirection avec erreur |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/dashboard` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/dashboard` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-001-K01`, `BP-SCH-001-K02`, `BP-SCH-001-K03`, `BP-SCH-001-K04`, `BP-SCH-001-K05`, `BP-SCH-001-K06`, `BP-SCH-001-K07`, `BP-SCH-001-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-002"></a>
## 19. BP-SCH-002 — Classes

- **Route cible :** `/school/academics/classes`
- **Statut de route dans la fiche :** Oui
- **Rôles autorisés :** owner, director, pedagogic_director, school_admin, teacher
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, rôle avec accès aux classes.
- **Pour y arriver :** Menu latéral Établissement > Classes.
- **Après les actions :** —
- **Fiche canonique :** BP-SCH-002, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**
*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ BP-SCH-002 — vue desktop (contexte, KPI/cartes, tableau, actions)            │
└──────────────────────────────────────────────────────────────────────────────┘
```
*Desktop :* Tableau des classes avec colonnes nom, niveau, effectif, professeur principal, salle, actions. Bouton « Créer une classe » en haut.
*Mobile :* Liste des classes empilée, cartes avec effectif et professeur.


*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Classes                Profil│
├────────────────────────────────┤
│ [+ Créer une classe]           │
│ [Rechercher une classe      ]  │
│ [Niveau ▼] [Professeur ▼]      │
│ ┌────────────────────────────┐ │
│ │ 6e A · Primaire            │ │
│ │ 28 / 30 élèves · Salle 12  │ │
│ │ Prof. : Mme Durand   [Voir]│ │
│ └────────────────────────────┘ │
│ < 1 2 3 >                      │
└────────────────────────────────┘
```
Ordre mobile : création, recherche et filtres, cartes classes (nom, niveau, effectif/capacité, salle, professeur principal), pagination.

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Créer une classe | Plus | Haut droite | Bouton primaire | owner, director, pedagogic_director, school_admin | school.classes.create | Toujours | — | Ouverture du formulaire de création | Modal | Aucune | Non | Classe créée | « Classe créée » | « Échec de la création » | INSERT sur school_classes | Notification au directeur | audit_logs (SCHOOL_CLASS_CREATED) | Redirection avec erreur |
| D2 | Modifier une classe | Éditer | Ligne du tableau | Bouton secondaire | owner, director, pedagogic_director, school_admin | school.classes.update | Toujours | Classe existe | Ouverture du formulaire de modification | Modal | ID de la classe | Oui | Classe modifiée | « Classe modifiée » | « Échec de la modification » | UPDATE sur school_classes | Notification au directeur | audit_logs (SCHOOL_CLASS_UPDATED) | Redirection avec erreur |
| D3 | Supprimer une classe | Corbeille | Ligne du tableau | Bouton secondaire rouge | owner, director, school_admin | school.classes.delete | Toujours | Classe existe et vide | Suppression de la classe | Modal de confirmation | ID de la classe | Oui | Classe supprimée | « Classe supprimée » | « Échec de la suppression » | DELETE sur school_classes | Notification au directeur | audit_logs (SCHOOL_CLASS_DELETED) | Redirection avec erreur |
| D4 | Voir détail | Voir | Ligne du tableau | Lien | owner, director, pedagogic_director, school_admin, teacher | school.classes.read | Toujours | Classe existe | Ouverture du détail de la classe | `/school/academics/classes/[id]` | ID de la classe | Non | Détail classe affiché | — | — | Aucune | Non | audit_logs (SCHOOL_CLASS_VIEWED) | Redirection avec erreur |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/academics/classes` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/academics/classes` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-002-K5`, `BP-SCH-002-K6`, `BP-SCH-002-K7`, `BP-SCH-002-K8`, `BP-SCH-002-K10`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-003"></a>
## 20. BP-SCH-003 — Matières

- **Route cible :** `/school/academics/subjects`
- **Statut de route dans la fiche :** Oui
- **Rôles autorisés :** owner, director, pedagogic_director, school_admin, teacher
- **But :** Voir la description complète dans la fiche source.
- **Avant d’ouvrir :** Utilisateur authentifié, rôle avec accès aux matières.
- **Pour y arriver :** Menu latéral Établissement > Matières.
- **Après les actions :** —
- **Fiche canonique :** BP-SCH-003, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**
*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ BP-SCH-003 — vue desktop (contexte, KPI/cartes, tableau, actions)            │
└──────────────────────────────────────────────────────────────────────────────┘
```
*Desktop :* Tableau des matières avec colonnes nom, code, coefficient, catégorie, actions. Bouton « Créer une matière » en haut.
*Mobile :* Liste des matières empilée, cartes avec nom et coefficient.


*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Matières               Profil│
├────────────────────────────────┤
│ [+ Créer une matière]          │
│ [Rechercher une matière     ]  │
│ [Catégorie ▼]                  │
│ ┌────────────────────────────┐ │
│ │ Mathématiques · MATH       │ │
│ │ Scientifique · Coefficient 3│ │
│ │                    [Voir]  │ │
│ └────────────────────────────┘ │
│ < 1 2 3 >                      │
└────────────────────────────────┘
```
Ordre mobile : création, recherche, filtre catégorie, cartes matières (nom, code, catégorie, coefficient), pagination.

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Créer une matière | Plus | Haut droite | Bouton primaire | owner, director, pedagogic_director, school_admin | school.subjects.create | Toujours | — | Ouverture du formulaire de création | Modal | Aucune | Non | Matière créée | « Matière créée » | « Échec de la création » | INSERT sur school_subjects | Notification au directeur | audit_logs (SCHOOL_SUBJECT_CREATED) | Redirection avec erreur |
| D2 | Modifier une matière | Éditer | Ligne du tableau | Bouton secondaire | owner, director, pedagogic_director, school_admin | school.subjects.update | Toujours | Matière existe | Ouverture du formulaire de modification | Modal | ID de la matière | Oui | Matière modifiée | « Matière modifiée » | « Échec de la modification » | UPDATE sur school_subjects | Notification au directeur | audit_logs (SCHOOL_SUBJECT_UPDATED) | Redirection avec erreur |
| D3 | Supprimer une matière | Corbeille | Ligne du tableau | Bouton secondaire rouge | owner, director, school_admin | school.subjects.delete | Toujours | Matière existe et non utilisée | Suppression de la matière | Modal de confirmation | ID de la matière | Oui | Matière supprimée | « Matière supprimée » | « Échec de la suppression » | DELETE sur school_subjects | Notification au directeur | audit_logs (SCHOOL_SUBJECT_DELETED) | Redirection avec erreur |
| D4 | Voir détail | Voir | Ligne du tableau | Lien | owner, director, pedagogic_director, school_admin, teacher | school.subjects.read | Toujours | Matière existe | Ouverture du détail de la matière | `/school/academics/subjects/[id]` | ID de la matière | Non | Détail matière affiché | — | — | Aucune | Non | audit_logs (SCHOOL_SUBJECT_VIEWED) | Redirection avec erreur |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/academics/subjects` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/academics/subjects` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-003-K5`, `BP-SCH-003-K6`, `BP-SCH-003-K7`, `BP-SCH-003-K8`, `BP-SCH-003-K10`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa1-001"></a>
## 21. BP-SA1-001 — Tableau de bord SaaS

- **Route cible :** `/platform`
- **Statut de route dans la fiche :** `/platform` `[EXISTANT]` (`apps/web/src/app/platform/page.tsx`)
- **Rôles autorisés :** `super_admin` (`is_platform_admin()`)
- **But :** Fournir au Super Admin une vue consolidée en temps réel de l'activité commerciale et opérationnelle SaaS (établissements actifs, abonnements en essai, encaissements SaaS cumulés, tickets support ouverts), ainsi qu'un accès direct aux dernières opérations et au journal d'audit SaaS.
- **Avant d’ouvrir :** Utilisateur authentifié avec rôle `super_admin` actif dans `platform_admins` (`is_active = true`). Aucun contexte d'année scolaire requis.
- **Pour y arriver :** Connexion `super_admin` → redirection vers `/platform`, ou clic sur « Tableau de bord » dans le menu latéral Interface 1.
- **Après les actions :** Navigation vers Interface 2 (`/platform/schools`), Prospects (`/platform/prospects`), Accords (`/platform/agreements`), Abonnements (`/platform/subscriptions`), Factures (`/platform/invoices`), Encaissements (`/platform/payments`), Offres (`/platform/plans`), Support (`/platform/support`), Paramètres (`/platform/settings`).
- **Fiche canonique :** BP-SA1-001, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Interface 1 — SaaS │ Interface 2 │ Notifications │ Profil      │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU INT1        │ SaaS > Tableau de bord                                    │
│                  │                                                           │
│ Tableau de bord ●│ Tableau de bord SaaS                        [Actualiser]  │
│ Prospects        │ Pilotage commercial et opérationnel de la plateforme      │
│ Accords          │                                                           │
│ Abonnements      │ ┌──────────────┐ ┌──────────────┐ ┌──────────────────┐   │
│ Facturation SaaS │ │ Écoles actives│ │ En essai     │ │ Encaissements    │   │
│ Encaissements    │ │      12       │ │      4       │ │   184 500 MAD    │   │
│ Offres & tarifs  │ └──────────────┘ └──────────────┘ └──────────────────┘   │
│ Support          │ ┌──────────────┐                                          │
│ Paramètres       │ │ Tickets ouv. │                                          │
│                  │ │      3       │                                          │
│                  │ └──────────────┘                                          │
│                  │                                                           │
│                  │ Recherche école [____________] Statut [Tous ▼] [Filtrer]  │
│                  │                                                           │
│                  │ Établissements récents                                    │
│                  │ Code    │ Nom               │ Ville │ Statut  │ Action    │
│                  │ SCH-001 │ École Alpha       │ Rabat │ Actif   │ [Ouvrir]  │
│                  │ SCH-002 │ Lycée Al Amal     │ Casa  │ Essai   │ [Ouvrir]  │
│                  │ 1–10 sur 16                               [<] [1] [2] [>] │
│                  │                                                           │
│                  │ Tickets support ouverts (top 5)       [Voir tous]         │
│                  │ #T-104 │ École Alpha │ Facturation │ Haute │ Ouvert       │
│                  │                                                           │
│                  │ Journal d'audit SaaS (15 derniers)                        │
│                  │ 17/12 14:10 │ admin@madrassaos │ SAAS_SUBSCRIPTION_CREATED │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Tableau de bord SaaS  Profil │
├────────────────────────────────┤
│ [Interface 1] [Interface 2]    │
│ [Actualiser]                   │
│                                │
│ ┌────────────┐ ┌────────────┐  │
│ │ Écoles act.│ │ En essai   │  │
│ │     12     │ │     4      │  │
│ └────────────┘ └────────────┘  │
│ ┌────────────┐ ┌────────────┐  │
│ │ Encaiss.   │ │ Tickets    │  │
│ │ 184 500 MAD│ │     3      │  │
│ └────────────┘ └────────────┘  │
│                                │
│ Recherche [__________________] │
│ Statut [Tous ▼]     [Filtrer]  │
│                                │
│ Établissements récents         │
│ ┌────────────────────────────┐ │
│ │ SCH-001 — École Alpha      │ │
│ │ Rabat · Actif              │ │
│ │                   [Ouvrir] │ │
│ └────────────────────────────┘ │
│ [Précédent] 1 / 2 [Suivant]    │
│                                │
│ Tickets support ouverts        │
│ ┌────────────────────────────┐ │
│ │ #T-104 · École Alpha       │ │
│ │ Facturation · Haute        │ │
│ └────────────────────────────┘ │
│ [Voir tous les tickets]        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA1-001-D01 | Actualiser | RefreshCw | Haut droite | Secondaire | `super_admin` | `platform.platform.read` | Toujours | Pas de requête en cours | Recharge les KPI et listes depuis le serveur | `/platform` | Filtres courants | Non | « Données actualisées » / « Échec de l'actualisation » | `DASHBOARD_REFRESHED` | BP-SA1-001-K01 |
| BP-SA1-001-D02 | Filtrer | Search | Barre de filtres | Secondaire | `super_admin` | `platform.schools.read` | Toujours | Toujours | Applique `schoolQuery` et `schoolStatus`, remet `page=1` | `/platform?schoolQuery=...&schoolStatus=...` | `schoolQuery`, `schoolStatus` | Non | Liste mise à jour / « Échec du filtrage » | `VIEW_FILTERED` | BP-SA1-001-K02 |
| BP-SA1-001-D03 | Ouvrir | ExternalLink | Fin de ligne tableau | Lien | `super_admin` | `platform.schools.read` | Ligne présente | École existante | Ouvre la fiche établissement dans Interface 2 | `/platform/schools/[id]` | `school_id` | Non | Fiche affichée / « Établissement introuvable » | `SCHOOL_VIEWED` | BP-SA1-001-K03 |
| BP-SA1-001-D04 | Voir tous | ArrowRight | En-tête section tickets | Lien | `super_admin` | `platform.support.read` | Toujours | Toujours | Ouvre la liste complète des tickets support | `/platform/support` | Aucune | Non | Liste support affichée | — | BP-SA1-001-K04 |
| BP-SA1-001-D05 | Précédent / Suivant | ChevronLeft/Right | Pagination tableau | Secondaire | `super_admin` | `platform.schools.read` | > 10 écoles | Page adjacente existante | Charge la page `page ± 1` | `/platform?page=...` | `page`, filtres actifs | Non | Page affichée | — | BP-SA1-001-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA1-001-K01`, `BP-SA1-001-K02`, `BP-SA1-001-K03`, `BP-SA1-001-K04`, `BP-SA1-001-K05`, `BP-SA1-001-K06`, `BP-SA1-001-K07`, `BP-SA1-001-K08`, `BP-SA1-001-K09`, `BP-SA1-001-K10`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa1-006"></a>
## 22. BP-SA1-006 — Liste des abonnements

- **Route cible :** `/platform/subscriptions`
- **Statut de route dans la fiche :** `/platform/subscriptions` `[CIBLE]` — route dédiée à créer ; Actions `createSubscription`/`toggleSubscriptionStatus` déjà présentes dans `/platform` `[EXISTANT]`
- **Rôles autorisés :** `super_admin` (`is_platform_admin()`)
- **But :** Consulter les contrats SaaS par établissement, suivre leurs statuts (actif, en essai, suspendu, expiré, annulé), accéder à leur gestion (création, modification, renouvellement) et exporter la liste filtrée. Les codes `platform.subscriptions.*` sont des contrats cibles à réconcilier avec les contrôles serveur existants.
- **Avant d’ouvrir :** `super_admin` authentifié, rôle actif dans `platform_admins`.
- **Pour y arriver :** Menu latéral Interface 1 → `Abonnements`.
- **Après les actions :** Fiche abonnement `BP-SA1-007` (`/platform/subscriptions/[id]`) ou retour au tableau de bord `/platform`. Aucun contexte d'année scolaire requis.
- **Fiche canonique :** BP-SA1-006, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**
*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ BP-SA1-006 — vue desktop (contexte, KPI/cartes, tableau, actions)            │
└──────────────────────────────────────────────────────────────────────────────┘
```
Desktop :
```
+-----------------------------------------------------------------------+
| MadrassaOS | Interface 1 | Interface 2 | Notifications | Profil         |
| MENU INT1  | SaaS > Abonnements                                       |
| Abonnements| Abonnements                       [Créer un abonnement] |
|            | [Actifs : 12] [Suspendus : 2] [Annulés : 1]              |
|            | Établissement [Tous v] Statut [Tous v]                    |
|            | Recherche [____________] [Réinitialiser] [Exporter CSV] |
|            | Établissement | Offre | Début | Fin | Montant | Statut   |
|            | École Alpha   | Démo  | 01/12 |31/12| 0 MAD   | Actif    |
|            |                                                  [Voir] |
|            | 1–15 sur 15                              [<] [1] [>]    |
+-----------------------------------------------------------------------+
```
Mobile :
```
+--------------------------------+
| [Menu] Abonnements     [Profil] |
| [Interface 1] [Interface 2]    |
| [Créer un abonnement]          |
| Actifs 12 | Suspendus 2        |
| Annulés 1                      |
| Recherche [________________]   |
| [Filtres] [Exporter CSV]       |
| École Alpha — Démo             |
| Début 01/12 | Fin 31/12        |
| 0 MAD | Actif                  |
| [Voir l'abonnement]            |
| [Précédent] 1 [Suivant]         |
+--------------------------------+
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Position | Permission cible | Condition | Clic → résultat |
|---|---|---|---|---|---|
| BP-SA1-006-D01 | Créer un abonnement | Haut droite | platform.subscriptions.create | Accès serveur autorisé | Ouvre G1 ; aucune écriture |
| BP-SA1-006-D02 | Voir l'abonnement | Fin de ligne | platform.subscriptions.read | Ligne accessible | Ouvre BP-SA1-007 avec son ID |
| BP-SA1-006-D03 | Réinitialiser | Filtres | platform.subscriptions.read | Filtre non vide | Efface filtres et recherche, page 1 |
| BP-SA1-006-D04 | Exporter CSV | Filtres | platform.subscriptions.export | Résultats présents | Télécharge les lignes filtrées, hors pagination ; audit export |
| BP-SA1-006-D05 | Enregistrer | G1 bas droite | platform.subscriptions.create | Formulaire valide, pas de requête active | Création atomique selon contrat SaaS ; succès « Abonnement créé », ouvre BP-SA1-007 |
| BP-SA1-006-D06 | Annuler | G1 bas gauche | platform.subscriptions.create | Modale ouverte | Ferme sans écriture ; confirmation si saisie modifiée |
| BP-SA1-006-D07 | Précédent / Suivant | Pagination | platform.subscriptions.read | Page adjacente disponible | Change page, conserve filtres |
| BP-SA1-006-D08 | Réessayer | État erreur | platform.subscriptions.read | Chargement échoué | Relance lecture, conserve filtres |

**E — Formulaire BP-SA1-006-FORM-001 : Créer un abonnement**
| ID | Champ | Libellé affiché | Type | Format | Obligatoire | Valeur initiale | Valeurs autorisées / source | Bornes et longueur | Conditions d'affichage | Conditions de modification | Dépendances | Unicité | Contrôles de cohérence | Validation interface | Validation serveur | Message d'erreur exact | Permission | Effet métier | Persistance / journalisation |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| E1 | etablissement_id | Établissement | Sélecteur (recherchable) | UUID | Oui | Vide | Établissements actifs du périmètre | — | Toujours | Non (verrouillé après création) | — | Un abonnement actif par établissement | L'établissement doit exister et être actif | Requis, existence | Existence, appartenance périmètre, actif | « Sélectionnez un établissement valide » | saas_subscriptions.create | Rattachement de l'abonnement | audit_logs |
| E2 | offre_id | Offre d'abonnement | Sélecteur | UUID | Oui | — | Offres disponibles (section 17) | — | Toujours | Oui | etablissement_id | — | L'offre doit être compatible avec l'établissement | Requis, existence | Existence, compatibilité | « L'offre sélectionnée est indisponible pour cet établissement » | saas_subscriptions.create | Changement d'offre | audit_logs |
| E3 | date_debut | Date de début | Date | JJ/MM/AAAA | Oui | Date de début de l'abonnement | — | Date valide | Toujours | Non (verrouillée après activation) | — | — | date_debut ≤ date_fin | Requis, format date | Existence, cohérence | « La date de début est invalide » | saas_subscriptions.update | Définition de la période | audit_logs |
| E4 | date_fin | Date de fin | Date | JJ/MM/AAAA | Non | Date de fin de l'abonnement | — | Date valide, ≥ date_debut | Toujours | Oui | date_debut | — | date_fin ≥ date_debut | Requis si renseigné, cohérence | Cohérence avec date de début | « La date de fin précède le début » | saas_subscriptions.update | Modification de l'échéance | audit_logs |
| E5 | montant | Montant de l'abonnement (MAD) | Décimal | MAD, 2 décimales, ≥ 0 | Oui | Montant courant | — | ≥ 0, 2 décimales | Toujours | Oui | offre_id | — | Montant conforme au tarif de l'offre | Requis, format monétaire | Cohérence avec l'offre | « Montant incompatible avec l'offre » | saas_subscriptions.update | Mise à jour du montant | audit_logs (montant en centimes) |
| E6 | statut | Statut de l'abonnement | Lecture seule | Enum | Oui | Calculé par le serveur | [Actif, En essai, Suspendu, Annulé, Expiré] | Valeurs de l'énumération | Toujours | Non (déterminé par le serveur) | — | — | — | Lecture seule | Règle de transition serveur | — | saas_subscriptions.read | Affichage uniquement | audit_logs (changement de statut) |
Préconditions : rôle super_admin, abonnement existant, établissement et offre existants. Effets : mise à jour des champs modifiables, recalcul des échéances si date_fin change, audit. L'abonnement ne peut pas être supprimé depuis cet écran (pas de bouton suppression métiers, uniquement archivage côté serveur si nécessaire). Échec : refus avec message exact, aucune écriture partielle. Protection anti-double-soumission pendant l'envoi.

**F — Tableau**
Colonnes dans l'ordre : établissement (nom + code), offre (libellé), début (JJ/MM/AAAA), fin (date ou « Sans échéance » si contrat le permet), montant (MAD, 2 décimales), statut (badge), action Voir. Tri initial début décroissant puis ID stable ; Pagination : 20 lignes/page, options 50/100. Filtres établissement et statut (valeurs canoniques de l'entité), recherche nom/code/offre ; changement de filtre remet page 1. Export mêmes colonnes sans action, UTF-8. Pas de suppression ni d'action groupée depuis la liste.

**G — Modale G1**
**Modale `BP-SA1-006-MODAL-001` — Créer un abonnement** (déclencheur : bouton D1 « Créer un abonnement » ; contenu = formulaire `BP-SA1-006-FORM-001`).

*Wireframe desktop :*
```text
+------------------------------------------+
| Créer un abonnement                  [X] |
| Établissement * [____________________ v] |
| Offre *         [____________________ v] |
| Début *         [JJ/MM/AAAA]             |
| Fin             [JJ/MM/AAAA]             |
| Montant MAD *   [______________________] |
| Statut initial  Calculé par le serveur   |
|                 [Annuler] [Enregistrer]  |
+------------------------------------------+
```
*Wireframe mobile :*
```text
+------------------------------------+
| Créer un abonnement            [X] |
| Établissement *                 ▼  |
| [______________________________]   |
| Offre *                         ▼  |
| [______________________________]   |
| Début *         [JJ/MM/AAAA]       |
| Fin             [JJ/MM/AAAA]       |
| Montant MAD *   [________________] |
| Statut initial  Calculé serveur    |
|                                    |
| [Annuler]        [Enregistrer]     |
+------------------------------------+
```
Mobile : plein écran, titre et [X] en haut, mêmes six champs empilés dans cet ordre, pied fixe Annuler / Enregistrer. Focus sur « Établissement » à l'ouverture, retour au déclencheur à la fermeture. [X] et Échap équivalent à Annuler. Confirmation « Abandonner les modifications ? » si saisie modifiée. Erreurs sous les champs ; échec serveur conserve la saisie. Ouverture, fermeture normale, fermeture avec modifications non enregistrées, validation réussie, validation échouée, chargement, double soumission, erreur serveur, accessibilité, navigation tactile, défilement sur petit écran, gestion du focus et retour à l'écran précédent sont contractualisés dans la section I.

**H — Navigation**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée « Abonnements » → `/platform/subscriptions` | Aucun | Contrôle permission + module | Écran chargé dans le périmètre plateforme |
| Liste → bouton D2 « Voir » → `BP-SA1-007` (`/platform/subscriptions/[id]`) | `subscription_id` | Revérification serveur | Fiche abonnement affichée |
| Liste → bouton D1 « Créer un abonnement » → modale `BP-SA1-006-MODAL-001` | Aucun | Contrôle permission + module | Modale de création ouverte |
| Modale → « Enregistrer » → succès → `BP-SA1-007` | `subscription_id` créé | Création transactionnelle | Redirection vers la fiche du nouvel abonnement |
| Modale → « Annuler » → retour à la liste | Aucun | Fermeture sans écriture | Liste inchangée, filtres conservés |
| Liste → bouton D3 « Exporter CSV » → téléchargement | Filtres actifs | Export filtré | CSV téléchargé, nom horodaté |
| Changement de contexte (école) | `school_id` | Rechargement complet scopé | Données de l'ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

**I — États et erreurs**
| État | Déclencheur | Contenu visible / message exact | Actions possibles | Récupération | Effet sur les données |
|---|---|---|---|---|---|
| Chargement initial | Ouverture de l'écran | Squelettes des trois compteurs et du tableau | Aucune pendant le chargement | Attente automatique | Aucun |
| Données disponibles | Requête réussie | Tableau des abonnements du périmètre | Actions de la section D | — | Lecture |
| Aucun enregistrement | Périmètre vide | « Aucun abonnement » | Création si autorisée | Créer via D1 | Aucun |
| Aucun résultat | Filtres sans correspondance | « Aucun abonnement ne correspond aux filtres » + Réinitialiser | Réinitialiser les filtres | Réinitialisation | Aucun |
| Échec lecture | Requête en échec | « Impossible de charger les abonnements » + Réessayer | Réessayer | Nouvel essel | Aucun |
| Échec création | Création en échec | « Impossible de créer l'abonnement » et détail métier | Corriger / réessayer | Resoumission unique | Aucune écriture partielle |
| Conflit contrat | Abonnement incompatible existe déjà | « Un abonnement incompatible existe déjà » | Corriger la saisie | Resoumission | Aucune écriture partielle |
| Permission insuffisante | Rôle/permission absente | « Permissions insuffisantes » (sans exposer la donnée) | Retour | Demande à l'administrateur | Aucun |
| Session expirée | JWT expiré | « Session expirée » | Reconnexion | Reprise sans double écriture | Aucune |
| Double soumission | Envoi en cours | Bouton « Enregistrer » désactivé | Aucune | Attente confirmation serveur | Une seule écriture |
| Succès | Réponse serveur | Fermeture modale + redirection `BP-SA1-007` | — | — | Écriture confirmée |

Pendant la soumission, « Enregistrer » est désactivé ; le succès n'est affiché qu'après confirmation serveur.

**J — Données et permissions**
Sources métier : `audit_logs` (section 17.2.11) filtré sur le périmètre du groupe, jointures `group_memberships`, `schools`, `profiles`. `audit_logs` est ici la source du journal, pas une entité métier manipulée : aucune écriture n'est possible depuis cet écran (consultation et export uniquement). Périmètre : groupe actif et rattachements consentis ; `group_owner` et `group_auditor` uniquement. Contrôle serveur du rôle actif, de la permission `group.audit.read`/`group.audit.export`, du module et du périmètre à chaque lecture et navigation ; aucune confiance dans un identifiant transmis par le client. Isolation : RLS stricte par périmètre (école/groupe/enfant/classe selon le rôle) ; aucune donnée inter-périmètre n'est lisible nimodifiable. Confidentialité : adresses IP masquées, PII minimisée à l'export sauf droit explicite. Traçabilité : chaque consultation d'entrée d'audit est elle-même tracée dans `audit_logs` (action `GROUP_AUDIT_VIEWED`). Les contrats physiques non confirmés sont `[CIBLE]`.

**K — Tests d'acceptation**
| ID | Given | When | Then |
|---|---|---|---|
| BP-SA1-006-K01 | 12 actifs, 2 suspendus, 1 annulé | Ouvrir liste | Compteurs 12/2/1, 15 lignes avant pagination |
| BP-SA1-006-K02 | Plusieurs écoles | Filtrer une école | Seuls ses abonnements et compteurs filtrés apparaissent |
| BP-SA1-006-K03 | Ligne accessible | Voir | Fiche de son ID, retour conserve filtres |
| BP-SA1-006-K04 | Offre et accord valides | Créer avec dates et montant conformes | Une création, audit, fiche ouverte, aucune activation implicite |
| BP-SA1-006-K05 | Fin antérieure au début | Enregistrer | Erreur sur fin, zéro écriture |
| BP-SA1-006-K06 | Montant incompatible avec accord | Enregistrer | Refus métier, saisie conservée |
| BP-SA1-006-K07 | Requête en cours | Double clic | Une seule création |
| BP-SA1-006-K08 | Utilisateur établissement | Accès URL ou action directe | Refus serveur, aucune donnée SaaS |
| BP-SA1-006-K09 | Filtre actif | Exporter | CSV contient toutes et uniquement les lignes filtrées |
| BP-SA1-006-K10 | Écran 375 px | Ouvrir liste puis G1 | Cartes lisibles, champs et boutons accessibles sans défilement horizontal |

---

### Enchaînement avec les autres écrans

_Aucun tableau H n’a été extrait ; consulter la fiche canonique._

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA1-006-K01`, `BP-SA1-006-K02`, `BP-SA1-006-K03`, `BP-SA1-006-K04`, `BP-SA1-006-K05`, `BP-SA1-006-K06`, `BP-SA1-006-K07`, `BP-SA1-006-K08`, `BP-SA1-006-K09`, `BP-SA1-006-K10`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa1-010"></a>
## 23. BP-SA1-010 — Liste des encaissements SaaS

- **Route cible :** `/platform/payments`
- **Statut de route dans la fiche :** Action `recordSaasPayment` dans `/platform` `[EXISTANT]` ; route dédiée `/platform/payments` `[CIBLE]`
- **Rôles autorisés :** `super_admin` (`is_platform_admin()`)
- **But :** Consulter l'historique des encaissements SaaS payés par les établissements pour leurs abonnements et factures SaaS, et enregistrer de nouveaux paiements SaaS (virement, chèque, espèces, carte) rattachés à une facture `saas_invoices`.
- **Avant d’ouvrir :** Utilisateur `super_admin` authentifié. Au moins une facture `saas_invoices` existante pour enregistrer un encaissement.
- **Pour y arriver :** Menu latéral Interface 1 → `Encaissements`, ou clic sur KPI `Encaissements SaaS` depuis `/platform`.
- **Après les actions :** Fiche facture SaaS (`BP-SA1-009` `/platform/invoices/[id]`) ou retour `/platform`.
- **Fiche canonique :** BP-SA1-010, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Interface 1 — SaaS │ Interface 2 │ Notifications │ Profil      │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU INT1        │ SaaS > Encaissements                                      │
│                  │                                                           │
│ Tableau de bord  │ Encaissements SaaS        [+ Enregistrer un paiement]     │
│ Prospects        │ Suivi des règlements des factures SaaS                    │
│ Accords          │                                                           │
│ Abonnements      │ ┌──────────────────┐ ┌──────────────────┐ ┌─────────────┐ │
│ Facturation SaaS │ │ Total encaissé   │ │ Ce mois          │ │ Nb reçus    │ │
│ Encaissements ●  │ │ 184 500,00 MAD   │ │  24 000,00 MAD   │ │     42      │ │
│ Offres & tarifs  │ └──────────────────┘ └──────────────────┘ └─────────────┘ │
│ Support          │                                                           │
│ Paramètres       │ Recherche [______________] École [Toutes ▼] Mode [Tous ▼] │
│                  │ Période [Du JJ/MM/AAAA] [Au JJ/MM/AAAA] [Réinit.] [CSV]  │
│                  │                                                           │
│                  │ Référence │ Date       │ École       │ Facture │ Mode    │
│                  │           │            │             │         │ Montant │
│                  │ PAY-2026-42│17/12/2026 │ École Alpha │ INV-042 │ Virement│
│                  │           │            │             │         │ 6 000 MAD│
│                  │                                           [Voir facture] │
│                  │ 1–20 sur 42                             [<] [1] [2] [>]  │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Encaissements SaaS    Profil │
├────────────────────────────────┤
│ [+ Enregistrer un paiement]    │
│                                │
│ Total encaissé : 184 500 MAD   │
│ Ce mois        :  24 000 MAD   │
│ Nb reçus       : 42            │
│                                │
│ Recherche [__________________] │
│ [Filtres]       [Exporter CSV] │
│                                │
│ ┌────────────────────────────┐ │
│ │ PAY-2026-42 · 17/12/2026   │ │
│ │ École Alpha · INV-042      │ │
│ │ Virement · 6 000,00 MAD    │ │
│ │             [Voir facture] │ │
│ └────────────────────────────┘ │
│ [Précédent] 1 / 3 [Suivant]    │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA1-010-D01 | + Enregistrer un paiement | Plus | Haut droite | Primaire | `super_admin` | `platform.payments.create` | Toujours | Au moins une facture impayée/partielle | Ouvre la modale G1 | Modale `BP-SA1-010-MODAL-001` | Aucune | Non | — | — | BP-SA1-010-K02 |
| BP-SA1-010-D02 | Voir facture | FileText | Fin de ligne | Lien | `super_admin` | `platform.invoices.read` | Ligne présente | Facture liée existante | Ouvre la fiche facture SaaS | `/platform/invoices/[id]` | `invoice_id` | Non | Fiche affichée | `SAAS_INVOICE_VIEWED` | BP-SA1-010-K03 |
| BP-SA1-010-D03 | Exporter CSV | Download | Barre filtres | Secondaire | `super_admin` | `platform.payments.export` | Données présentes | >= 1 ligne filtrée | Télécharge CSV UTF-8 des lignes filtrées | Téléchargement navigateur | Filtres actifs | Non | « Export terminé » / « Échec de l'export » | `SAAS_PAYMENTS_EXPORTED` | BP-SA1-010-K04 |
| BP-SA1-010-D04 | Enregistrer | Check | Modale G1 bas droite | Primaire | `super_admin` | `platform.payments.create` | Modale ouverte | Formulaire valide, pas de requête active | Exécute `recordSaasPayment` transactionnellement | Ferme G1, recharge liste | `invoice_id`, `amount_cents`, `payment_method`, `paid_at`, `reference` | Non | « Paiement enregistré » / « Échec de l'enregistrement » | `SAAS_PAYMENT_RECORDED` | BP-SA1-010-K02 |
| BP-SA1-010-D05 | Annuler | X | Modale G1 bas gauche | Secondaire | `super_admin` | `platform.payments.create` | Modale ouverte | Toujours | Ferme G1 sans écriture (confirmation si modifié) | `/platform/payments` | Aucune | Si modifié | — | — | BP-SA1-010-K05 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/payments` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/payments` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA1-010-K01`, `BP-SA1-010-K02`, `BP-SA1-010-K03`, `BP-SA1-010-K04`, `BP-SA1-010-K05`, `BP-SA1-010-K06`, `BP-SA1-010-K5`, `BP-SA1-010-K6`, `BP-SA1-010-K7`, `BP-SA1-010-K8`, `BP-SA1-010-K11`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa1-011"></a>
## 24. BP-SA1-011 — Catalogue des offres

- **Route cible :** `/platform/plans`
- **Statut de route dans la fiche :** Actions `createSaasPlan` / `toggleSaasPlanActive` dans `/platform` `[EXISTANT]` ; route dédiée `/platform/plans` `[CIBLE]`
- **Rôles autorisés :** `super_admin` (`is_platform_admin()`)
- **But :** Gérer le catalogue des offres commerciales SaaS (`saas_plans`) : tarif en MAD, cycle de facturation (mensuel/annuel), plafond d'élèves, caractère essai (`is_trial_plan`), modules inclus (`M01`–`M14`), et activation/désactivation commerciale.
- **Avant d’ouvrir :** Utilisateur `super_admin` authentifié.
- **Pour y arriver :** Menu latéral Interface 1 → `Offres & tarifs`.
- **Après les actions :** Fiche offre (`BP-SA1-012` `/platform/plans/[id]`) ou retour `/platform`.
- **Fiche canonique :** BP-SA1-011, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Interface 1 — SaaS │ Interface 2 │ Notifications │ Profil      │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU INT1        │ SaaS > Offres & tarifs                                    │
│                  │                                                           │
│ Tableau de bord  │ Catalogue des offres SaaS              [+ Nouvelle offre] │
│ Prospects        │ Plans commerciaux et modules inclus (M01–M14)             │
│ Accords          │                                                           │
│ Abonnements      │ ┌──────────────┐ ┌──────────────┐ ┌──────────────────┐   │
│ Facturation SaaS │ │ Offres actif │ │ Offres essai │ │ Abonnements liés │   │
│ Encaissements    │ │      4       │ │      1       │ │       15         │   │
│ Offres & tarifs ●│ └──────────────┘ └──────────────┘ └──────────────────┘   │
│ Support          │                                                           │
│ Paramètres       │ Recherche [______________] Statut [Toutes ▼] [Réinit.]    │
│                  │                                                           │
│                  │ Code    │ Nom       │ Tarif      │ Cycle   │ Max él. │ Actif│
│                  │ TRIAL   │ Découverte│     0 MAD  │ 1 mois  │ 50      │ Oui  │
│                  │ STD-AN  │ Standard  │ 12 000 MAD │ 12 mois │ 500     │ Oui  │
│                  │                                       [Voir] [Désactiver] │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Offres & tarifs       Profil │
├────────────────────────────────┤
│ [+ Nouvelle offre]             │
│ Actives : 4 | Essai : 1        │
│ Recherche [__________________] │
│                                │
│ ┌────────────────────────────┐ │
│ │ STD-AN — Standard          │ │
│ │ 12 000,00 MAD / 12 mois    │ │
│ │ Max 500 élèves · Actif     │ │
│ │        [Voir] [Désactiver] │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA1-011-D01 | + Nouvelle offre | Plus | Haut droite | Primaire | `super_admin` | `platform.plans.create` | Toujours | Toujours | Ouvre modale G1 | Modale `BP-SA1-011-MODAL-001` | Aucune | Non | — | — | BP-SA1-011-K02 |
| BP-SA1-011-D02 | Voir | Eye | Fin de ligne | Lien | `super_admin` | `platform.plans.read` | Ligne présente | Offre existante | Ouvre fiche offre | `/platform/plans/[id]` | `plan_id` | Non | Fiche affichée | — | BP-SA1-011-K03 |
| BP-SA1-011-D03 | Activer / Désactiver | Power | Fin de ligne | Secondaire | `super_admin` | `platform.plans.update` | Ligne présente | Offre existante | Exécute `toggleSaasPlanActive` | Recharge `/platform/plans` | `plan_id`, `is_active` | Oui si désactivation | « Offre mise à jour » / « Échec » | `SAAS_PLAN_TOGGLED` | BP-SA1-011-K04 |
| BP-SA1-011-D04 | Enregistrer | Check | Modale G1 | Primaire | `super_admin` | `platform.plans.create` | Modale ouverte | Formulaire valide | Exécute `createSaasPlan` | Ferme G1, recharge liste | Champs FORM-001 | Non | « Offre créée » / « Code déjà utilisé » | `SAAS_PLAN_CREATED` | BP-SA1-011-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/plans` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/plans` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA1-011-K01`, `BP-SA1-011-K02`, `BP-SA1-011-K03`, `BP-SA1-011-K04`, `BP-SA1-011-K5`, `BP-SA1-011-K6`, `BP-SA1-011-K7`, `BP-SA1-011-K8`, `BP-SA1-011-K09`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa1-012"></a>
## 25. BP-SA1-012 — Fiche offre SaaS

- **Route cible :** `/platform/plans/[id]`
- **Statut de route dans la fiche :** `[CIBLE]` (données `saas_plans` et action `toggleSaasPlanActive` `[EXISTANT]`)
- **Rôles autorisés :** `super_admin`
- **But :** Consulter et modifier les caractéristiques d'une offre SaaS (`saas_plans`), visualiser les modules inclus (`M01`–`M14`) et la liste des abonnements actifs liés à cette offre.
- **Avant d’ouvrir :** `super_admin` authentifié, `plan_id` valide dans `saas_plans`.
- **Pour y arriver :** Clic `Voir` sur `BP-SA1-011` (`/platform/plans`).
- **Après les actions :** Retour `/platform/plans` ou fiche abonnement `BP-SA1-007` (`/platform/subscriptions/[id]`).
- **Fiche canonique :** BP-SA1-012, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Interface 1 — SaaS │ Interface 2 │ Notifications │ Profil      │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU INT1        │ SaaS > Offres & tarifs > Standard (STD-AN)                │
│                  │                                                           │
│ Offres & tarifs ●│ Standard (STD-AN)          [Modifier] [Désactiver]        │
│                  │ Statut : Actif · Cycle : 12 mois · Tarif : 12 000,00 MAD  │
│                  │                                                           │
│                  │ Modules inclus (14)                                       │
│                  │ [✓] M01 Élèves  [✓] M02 Admissions  [✓] M03 Pédagogie ... │
│                  │                                                           │
│                  │ Abonnements associés (8)                                  │
│                  │ École        │ Début      │ Fin        │ Statut │ Action  │
│                  │ École Alpha  │ 01/09/2026 │ 31/08/2027 │ Actif  │ [Voir]  │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ← Fiche offre           Profil │
├────────────────────────────────┤
│ Standard (STD-AN) · Actif      │
│ 12 000,00 MAD / 12 mois        │
│ Max 500 élèves                 │
│ [Modifier]       [Désactiver]  │
│                                │
│ Modules inclus (14)            │
│ • M01 Élèves & familles        │
│ • M02 Admissions               │
│                                │
│ Abonnements associés (8)       │
│ ┌────────────────────────────┐ │
│ │ École Alpha · Actif        │ │
│ │ 01/09/2026 → 31/08/2027    │ │
│ │                     [Voir] │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA1-012-D01 | Modifier | Edit | Haut droite | Secondaire | `super_admin` | `platform.plans.update` | Toujours | Offre existante | Ouvre modale édition G1 | Modale `BP-SA1-012-MODAL-001` | `plan_id` | Non | « Offre mise à jour » / « Échec » | `SAAS_PLAN_UPDATED` | BP-SA1-012-K02 |
| BP-SA1-012-D02 | Activer / Désactiver | Power | Haut droite | Danger/Secondaire | `super_admin` | `platform.plans.update` | Toujours | Offre existante | Bascule `is_active` | Recharge fiche | `plan_id` | Oui si désactivation | « Statut mis à jour » | `SAAS_PLAN_TOGGLED` | BP-SA1-012-K03 |
| BP-SA1-012-D03 | Voir | Eye | Ligne abonnement | Lien | `super_admin` | `platform.subscriptions.read` | Ligne présente | Abonnement existant | Ouvre fiche abonnement | `/platform/subscriptions/[id]` | `subscription_id` | Non | Fiche affichée | — | BP-SA1-012-K04 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/plans/[id]` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/plans/[id]` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA1-012-K01`, `BP-SA1-012-K02`, `BP-SA1-012-K03`, `BP-SA1-012-K04`, `BP-SA1-012-K5`, `BP-SA1-012-K6`, `BP-SA1-012-K7`, `BP-SA1-012-K8`, `BP-SA1-012-K09`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa1-013"></a>
## 26. BP-SA1-013 — Tickets support SaaS

- **Route cible :** `/platform/support`
- **Statut de route dans la fiche :** Action `updateSupportTicketStatus` dans `/platform` `[EXISTANT]` ; route dédiée `/platform/support` `[CIBLE]`
- **Rôles autorisés :** `super_admin`
- **But :** Suivre, filtrer, prioriser et traiter les tickets d'assistance soumis par les établissements (`saas_support_tickets`).
- **Avant d’ouvrir :** `super_admin` authentifié.
- **Pour y arriver :** Menu latéral Interface 1 → `Support`, ou lien `Voir tous` depuis `/platform`.
- **Après les actions :** Fiche ticket (`BP-SA1-014` `/platform/support/[id]`).
- **Fiche canonique :** BP-SA1-013, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Interface 1 — SaaS │ Interface 2 │ Notifications │ Profil      │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU INT1        │ SaaS > Support                                            │
│                  │                                                           │
│ Tableau de bord  │ Tickets support SaaS                     [Exporter CSV]   │
│ ...              │ Demandes d'assistance des établissements                  │
│ Support ●        │                                                           │
│ Paramètres       │ [Ouverts : 3] [En cours : 2] [Résolus : 18] [Urgents : 1] │
│                  │                                                           │
│                  │ Recherche [____________] École [Toutes ▼] Priorité [T. ▼] │
│                  │ Statut [Tous ▼]                            [Réinitialiser]│
│                  │                                                           │
│                  │ Réf    │ École       │ Sujet          │ Priorité │ Statut │
│                  │ #T-104 │ École Alpha │ Facturation    │ Haute    │ Ouvert │
│                  │                                            [Voir] [Traiter]│
│                  │ 1–20 sur 23                              [<] [1] [2] [>]  │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Support SaaS          Profil │
├────────────────────────────────┤
│ Ouverts: 3 | En cours: 2       │
│ Résolus: 18 | Urgents: 1       │
│ Recherche [__________________] │
│ [Filtres]       [Exporter CSV] │
│                                │
│ ┌────────────────────────────┐ │
│ │ #T-104 · École Alpha       │ │
│ │ Facturation · Haute        │ │
│ │ Statut : Ouvert            │ │
│ │           [Voir] [Traiter] │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA1-013-D01 | Voir | Eye | Fin de ligne | Lien | `super_admin` | `platform.support.read` | Ligne présente | Ticket existant | Ouvre fiche ticket | `/platform/support/[id]` | `ticket_id` | Non | Fiche affichée | — | BP-SA1-013-K02 |
| BP-SA1-013-D02 | Traiter | Play | Fin de ligne | Secondaire | `super_admin` | `platform.support.update` | Statut `open` | Ticket existant | Passe statut à `in_progress` (`updateSupportTicketStatus`) | Recharge liste | `ticket_id`, `status='in_progress'` | Non | « Ticket pris en charge » | `SAAS_TICKET_UPDATED` | BP-SA1-013-K03 |
| BP-SA1-013-D03 | Exporter CSV | Download | Haut droite | Secondaire | `super_admin` | `platform.support.export` | >= 1 ligne | >= 1 ligne | Télécharge CSV filtré | Téléchargement | Filtres actifs | Non | « Export terminé » | `SAAS_TICKETS_EXPORTED` | BP-SA1-013-K04 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/support` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/support` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA1-013-K01`, `BP-SA1-013-K02`, `BP-SA1-013-K03`, `BP-SA1-013-K04`, `BP-SA1-013-K5`, `BP-SA1-013-K6`, `BP-SA1-013-K7`, `BP-SA1-013-K8`, `BP-SA1-013-K09`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa1-014"></a>
## 27. BP-SA1-014 — Fiche ticket support SaaS

- **Route cible :** `/platform/support/[id]`
- **Statut de route dans la fiche :** `[CIBLE]` (table `saas_support_tickets` et action `updateSupportTicketStatus` `[EXISTANT]`)
- **Rôles autorisés :** `super_admin`
- **But :** Consulter le détail complet d'un ticket support SaaS, changer son statut (`open` → `in_progress` → `resolved` → `closed`) et enregistrer une réponse ou note de résolution.
- **Avant d’ouvrir :** `super_admin` authentifié, `ticket_id` valide.
- **Pour y arriver :** Clic `Voir` sur `BP-SA1-013` (`/platform/support`) ou depuis `/platform`.
- **Après les actions :** Retour `/platform/support` ou fiche établissement `/platform/schools/[id]`.
- **Fiche canonique :** BP-SA1-014, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Interface 1 — SaaS │ Interface 2 │ Notifications │ Profil      │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU INT1        │ SaaS > Support > #T-104                                   │
│                  │                                                           │
│ Support ●        │ #T-104 — Erreur génération facture       [Marquer résolu] │
│                  │ École Alpha · Priorité : Haute · Statut : En cours        │
│                  │                                                           │
│                  │ Changer le statut : [En cours ▼]       [Mettre à jour]    │
│                  │                                                           │
│                  │ Description initiale                                      │
│                  │ « Impossible de télécharger le PDF de la facture... »     │
│                  │                                                           │
│                  │ Réponse / Note de résolution                              │
│                  │ [_______________________________________________________] │
│                  │                                    [Envoyer la réponse]   │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ← Ticket #T-104         Profil │
├────────────────────────────────┤
│ Erreur génération facture      │
│ École Alpha · Haute · En cours │
│ Statut [En cours ▼] [Maj]      │
│                                │
│ Description :                  │
│ Impossible de télécharger...   │
│                                │
│ Réponse :                      │
│ [____________________________] │
│ [Envoyer la réponse]           │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA1-014-D01 | Mettre à jour | Save | En-tête statut | Secondaire | `super_admin` | `platform.support.update` | Toujours | Statut modifié | Exécute `updateSupportTicketStatus` | Recharge fiche | `ticket_id`, `status` | Non | « Statut mis à jour » | `SAAS_TICKET_UPDATED` | BP-SA1-014-K02 |
| BP-SA1-014-D02 | Marquer résolu | CheckCircle | Haut droite | Primaire | `super_admin` | `platform.support.update` | Statut != `resolved` et != `closed` | Ticket ouvert/en cours | Passe statut à `resolved` | Recharge fiche | `ticket_id`, `status='resolved'` | Non | « Ticket résolu » | `SAAS_TICKET_RESOLVED` | BP-SA1-014-K03 |
| BP-SA1-014-D03 | Envoyer la réponse | Send | Bas formulaire | Primaire | `super_admin` | `platform.support.update` | Toujours | Message non vide | Enregistre la réponse et notifie l'école | Recharge fiche | `ticket_id`, `message` | Non | « Réponse envoyée » | `SAAS_TICKET_REPLIED` | BP-SA1-014-K04 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/support/[id]` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/support/[id]` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA1-014-K01`, `BP-SA1-014-K02`, `BP-SA1-014-K03`, `BP-SA1-014-K04`, `BP-SA1-014-K5`, `BP-SA1-014-K6`, `BP-SA1-014-K7`, `BP-SA1-014-K8`, `BP-SA1-014-K09`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa1-015"></a>
## 28. BP-SA1-015 — Paramètres plateforme SaaS

- **Route cible :** `/platform/settings`
- **Statut de route dans la fiche :** `[CIBLE]` (table `platform_admins` lue dans `/platform` `[EXISTANT]`)
- **Rôles autorisés :** `super_admin`
- **But :** Configurer les paramètres globaux de la plateforme SaaS (devise par défaut `MAD`, politique MFA obligatoire pour les rôles sensibles, durée de validité des invitations propriétaires, et gestion des administrateurs plateforme `platform_admins`).
- **Avant d’ouvrir :** `super_admin` authentifié avec MFA AAL2 vérifié pour les modifications de sécurité.
- **Pour y arriver :** Menu latéral Interface 1 → `Paramètres`.
- **Après les actions :** Retour `/platform`.
- **Fiche canonique :** BP-SA1-015, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Interface 1 — SaaS │ Interface 2 │ Notifications │ Profil      │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU INT1        │ SaaS > Paramètres                                         │
│                  │                                                           │
│ ...              │ Paramètres plateforme SaaS                                │
│ Paramètres ●     │ Configuration globale et administrateurs plateforme       │
│                  │                                                           │
│                  │ Paramètres généraux                                       │
│                  │ Devise plateforme       [MAD (lecture seule)            ] │
│                  │ Validité invitation (j) [7                              ] │
│                  │ MFA rôles sensibles     [✓ Obligatoire (AAL2)           ] │
│                  │                                  [Enregistrer paramètres] │
│                  │                                                           │
│                  │ Administrateurs plateforme (platform_admins)              │
│                  │ Nom             │ Email              │ Rôle       │ Actif │
│                  │ Admin Principal │ admin@madrassaos   │ super_admin│ Oui   │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Paramètres SaaS       Profil │
├────────────────────────────────┤
│ Devise : MAD                   │
│ Validité invitation (j) : [7 ] │
│ [✓] MFA rôles sensibles (AAL2) │
│ [Enregistrer paramètres]       │
│                                │
│ Administrateurs plateforme     │
│ ┌────────────────────────────┐ │
│ │ Admin Principal            │ │
│ │ admin@madrassaos · Actif   │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA1-015-D01 | Enregistrer paramètres | Save | Bas formulaire | Primaire | `super_admin` | `platform.settings.update` | Toujours | Formulaire valide, AAL2 vérifié | Enregistre les paramètres globaux | Recharge `/platform/settings` | `invitation_ttl_days`, `require_mfa_sensitive` | Non | « Paramètres enregistrés » / « Échec » | `PLATFORM_SETTINGS_UPDATED` | BP-SA1-015-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/settings` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/settings` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA1-015-K01`, `BP-SA1-015-K02`, `BP-SA1-015-K03`, `BP-SA1-015-K5`, `BP-SA1-015-K6`, `BP-SA1-015-K7`, `BP-SA1-015-K8`, `BP-SA1-015-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa2-001"></a>
## 29. BP-SA2-001 — Liste des établissements

- **Route cible :** `/platform/schools`
- **Statut de route dans la fiche :** `/platform/schools` `[EXISTANT]` (`apps/web/src/app/platform/schools/page.tsx`)
- **Rôles autorisés :** `super_admin` (`is_platform_admin()`)
- **But :** Lister tous les établissements de la plateforme avec leurs quatre familles de statuts distinctes (statut établissement, statut invitation propriétaire, statut ouverture, statut abonnement), filtrer par statut/groupe/ville, créer un nouvel établissement en brouillon et accéder à la fiche complète à 6 onglets.
- **Avant d’ouvrir :** `super_admin` authentifié.
- **Pour y arriver :** Bascule `Interface 2 — Gestion des établissements` ou menu `Établissements`.
- **Après les actions :** `BP-SA2-002` (`/platform/schools/[id]`), `BP-SA2-009` (`/platform/schools/create`).
- **Fiche canonique :** BP-SA2-001, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Interface 1 │ Interface 2 — Établissements ● │ Notif. │ Profil  │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU INT2        │ Interface 2 > Établissements                              │
│                  │                                                           │
│ Tableau de bord  │ Gestion des établissements             [+ Créer une école]│
│ Établissements ● │ 4 familles de statuts : Établissement, Invitation,        │
│ Créer une école  │ Ouverture, Abonnement                                     │
│ Groupes scolaires│                                                           │
│ Modules          │ [Actifs : 12] [Brouillons : 2] [En examen : 1] [Susp. : 1]│
│ Utilisateurs     │                                                           │
│ Rôles & droits   │ Recherche [______________] Statut [Tous ▼] Groupe [Tous ▼]│
│ Historique       │ Ouverture [Tous ▼]         [Réinitialiser] [Exporter CSV] │
│ Paramètres       │                                                           │
│                  │ Code    │ Nom         │ Ville │ Étab. │ Invit. │ Ouvert.  │
│                  │ SCH-001 │ École Alpha │ Rabat │ Actif │ Accept.│ Ouverte  │
│                  │                                                   [Ouvrir]│
│                  │ 1–20 sur 16                                 [<] [1] [>]   │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Établissements        Profil │
├────────────────────────────────┤
│ [+ Créer une école]            │
│ Actifs: 12 | Brouillons: 2     │
│ En examen: 1 | Suspendus: 1    │
│ Recherche [__________________] │
│ [Filtres]       [Exporter CSV] │
│                                │
│ ┌────────────────────────────┐ │
│ │ SCH-001 — École Alpha      │ │
│ │ Rabat · Étab: Actif        │ │
│ │ Invit: Acceptée · Ouv: Oui │ │
│ │                   [Ouvrir] │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA2-001-D01 | + Créer une école | Plus | Haut droite | Primaire | `super_admin` | `platform.schools.create` | Toujours | Toujours | Ouvre création école | `/platform/schools/create` | Aucune | Non | Formulaire affiché | — | BP-SA2-001-K02 |
| BP-SA2-001-D02 | Ouvrir | ExternalLink | Fin de ligne | Lien | `super_admin` | `platform.schools.read` | Ligne présente | École existante | Ouvre fiche 6 onglets | `/platform/schools/[id]` | `school_id` | Non | Fiche affichée | `SCHOOL_VIEWED` | BP-SA2-001-K03 |
| BP-SA2-001-D03 | Exporter CSV | Download | Barre filtres | Secondaire | `super_admin` | `platform.schools.export` | >= 1 ligne | >= 1 ligne | Télécharge CSV filtré | Téléchargement | Filtres actifs | Non | « Export terminé » | `SCHOOLS_EXPORTED` | BP-SA2-001-K04 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/schools` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/schools` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA2-001-K01`, `BP-SA2-001-K02`, `BP-SA2-001-K03`, `BP-SA2-001-K04`, `BP-SA2-001-K5`, `BP-SA2-001-K6`, `BP-SA2-001-K7`, `BP-SA2-001-K8`, `BP-SA2-001-K09`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa2-002"></a>
## 30. BP-SA2-002 — Fiche établissement (conteneur 6 onglets)

- **Route cible :** `/platform/schools/[id]`
- **Statut de route dans la fiche :** `/platform/schools/[id]` `[EXISTANT]` (`apps/web/src/app/platform/schools/[id]/page.tsx`)
- **Rôles autorisés :** `super_admin`
- **But :** Centraliser le pilotage complet d'un établissement à travers les 6 onglets canoniques : (1) Vue d'ensemble, (2) Propriétaire & accès, (3) Préparation & ouverture, (4) Modules, (5) Abonnement & factures, (6) Support & historique, avec actions globales de suspension/réactivation.
- **Avant d’ouvrir :** `super_admin` authentifié, `school_id` valide.
- **Pour y arriver :** Clic `Ouvrir` depuis `BP-SA2-001` (`/platform/schools`) ou `BP-SA1-001` (`/platform`).
- **Après les actions :** Onglets `BP-SA2-003`..`BP-SA2-008`, retour `/platform/schools`.
- **Fiche canonique :** BP-SA2-002, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Interface 1 │ Interface 2 — Établissements ● │ Notif. │ Profil  │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU INT2        │ Interface 2 > Établissements > École Alpha (SCH-001)      │
│                  │                                                           │
│ Établissements ● │ École Alpha (SCH-001) · Rabat       [Suspendre l'école]   │
│                  │ Étab: Actif | Invit: Acceptée | Ouv: Ouverte | Abon: Actif│
│                  │                                                           │
│                  │ [Vue d'ensemble] [Propriétaire & accès] [Préparation]     │
│                  │ [Modules] [Abonnement & factures] [Support & historique]  │
│                  │ ───────────────────────────────────────────────────────── │
│                  │ <Contenu de l'onglet actif : BP-SA2-003 .. BP-SA2-008>    │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ← École Alpha           Profil │
├────────────────────────────────┤
│ SCH-001 · Rabat                │
│ Étab: Actif · Ouv: Ouverte     │
│ [Suspendre l'école]            │
│                                │
│ [Onglet : Vue d'ensemble    ▼] │
│ ────────────────────────────── │
│ <Contenu onglet actif>         │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA2-002-D01 | Suspendre l'école | PauseCircle | Haut droite | Danger | `super_admin` | `platform.schools.suspend` | `status = 'active'` et non démo | AAL2 vérifié | Exécute `togglePlatformSchoolStatus` | Recharge fiche | `school_id`, `status='suspended'` | Oui (modale motif) | « Établissement suspendu » | `SCHOOL_SUSPENDED` | BP-SA2-002-K02 |
| BP-SA2-002-D02 | Réactiver l'école | PlayCircle | Haut droite | Primaire | `super_admin` | `platform.schools.activate` | `status = 'suspended'` | AAL2 vérifié | Exécute `togglePlatformSchoolStatus` | Recharge fiche | `school_id`, `status='active'` | Oui | « Établissement réactivé » | `SCHOOL_REACTIVATED` | BP-SA2-002-K03 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/schools/[id]` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/schools/[id]` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA2-002-K01`, `BP-SA2-002-K02`, `BP-SA2-002-K03`, `BP-SA2-002-K5`, `BP-SA2-002-K6`, `BP-SA2-002-K7`, `BP-SA2-002-K8`, `BP-SA2-002-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa2-003"></a>
## 31. BP-SA2-003 — Onglet Vue d'ensemble (Fiche établissement)

- **Route cible :** `/platform/schools/[id]?tab=overview`
- **Statut de route dans la fiche :** `/platform/schools/[id]` `[EXISTANT]`
- **Rôles autorisés :** `super_admin`
- **But :** Consulter et modifier les informations administratives de l'établissement (nom, nom commercial, code, ville, adresse, email, téléphone, rattachement à un groupe scolaire `school_groups`).
- **Avant d’ouvrir :** `super_admin` authentifié, `school_id` valide.
- **Pour y arriver :** Onglet par défaut de `BP-SA2-002`.
- **Après les actions :** Autres onglets `BP-SA2-004`..`BP-SA2-008`.
- **Fiche canonique :** BP-SA2-003, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ [Vue d'ensemble ●] [Propriétaire & accès] [Préparation] [Modules] [...]      │
├──────────────────────────────────────────────────────────────────────────────┤
│ Informations administratives                                 [Enregistrer]   │
│ Nom officiel *     [École Alpha                    ]                         │
│ Nom commercial     [École Alpha                    ]                         │
│ Code (slug)        [ecole-alpha (lecture seule)    ]                         │
│ Ville *            [Rabat                          ]                         │
│ Email contact      [contact@alpha.ma               ]                         │
│ Téléphone          [+212 5 37 00 00 00             ]                         │
│ Groupe scolaire    [Aucun groupe (indépendant)   ▼] [Rattacher au groupe]    │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ Informations administratives   │
│ Nom officiel *                 │
│ [École Alpha                 ] │
│ Ville * [Rabat               ] │
│ Groupe  [Aucun groupe       ▼] │
│ [Enregistrer]                  │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA2-003-D01 | Enregistrer | Save | Haut droite | Primaire | `super_admin` | `platform.schools.update` | Toujours | Formulaire valide | Met à jour `schools` | Recharge onglet | Champs identité | Non | « Informations mises à jour » | `SCHOOL_UPDATED` | BP-SA2-003-K02 |
| BP-SA2-003-D02 | Rattacher au groupe | Link | Ligne groupe | Secondaire | `super_admin` | `platform.schools.update` | Toujours | Groupe sélectionné | Exécute `assignSchoolToGroup` | Recharge onglet | `school_id`, `group_id` | Oui | « École rattachée au groupe » | `SCHOOL_GROUP_ASSIGNED` | BP-SA2-003-K03 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/schools/[id]?tab=overview` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/schools/[id]?tab=overview` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA2-003-K01`, `BP-SA2-003-K02`, `BP-SA2-003-K03`, `BP-SA2-003-K5`, `BP-SA2-003-K6`, `BP-SA2-003-K7`, `BP-SA2-003-K8`, `BP-SA2-003-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa2-004"></a>
## 32. BP-SA2-004 — Onglet Propriétaire et accès (Fiche établissement)

- **Route cible :** `/platform/schools/[id]?tab=owner`
- **Statut de route dans la fiche :** `/platform/schools/[id]` `[EXISTANT]` (actions `prepareOwnerInvitation`, `sendOwnerInvitation`, `revokeOwnerInvitation`)
- **Rôles autorisés :** `super_admin`
- **But :** Préparer, envoyer, renvoyer ou révoquer l'invitation du propriétaire (`owner`) d'un établissement (`saas_owner_invitations`), et suivre le statut de son compte (sans jamais stocker de mot de passe en clair).
- **Avant d’ouvrir :** `super_admin` authentifié, `school_id` valide.
- **Pour y arriver :** Onglet `Propriétaire & accès` de `BP-SA2-002`.
- **Après les actions :** `BP-SA2-011` (`/platform/schools/[id]/invite`).
- **Fiche canonique :** BP-SA2-004, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ [Vue d'ensemble] [Propriétaire & accès ●] [Préparation] [Modules] [...]      │
├──────────────────────────────────────────────────────────────────────────────┤
│ Invitation du propriétaire                                                   │
│ Statut invitation : Envoyée (expire le 24/12/2026) · Renvois : 1             │
│                                                                              │
│ Prénom * [Karim           ]  Nom * [Benali          ]                        │
│ Email *  [karim@alpha.ma  ]                                                  │
│                                                                              │
│ [Préparer l'invitation]  [Envoyer / Renvoyer]  [Révoquer l'invitation]       │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ Propriétaire & accès           │
│ Statut : Envoyée (exp. 24/12)  │
│ Prénom * [Karim              ] │
│ Nom *    [Benali             ] │
│ Email *  [karim@alpha.ma     ] │
│ [Préparer] [Envoyer] [Révoquer]│
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA2-004-D01 | Préparer l'invitation | UserPlus | Bas formulaire | Secondaire | `super_admin` | `platform.invitations.create` | Aucune invitation active | Formulaire valide | Exécute `prepareOwnerInvitation` | Recharge onglet | `school_id`, `first_name`, `last_name`, `email` | Non | « Invitation préparée » | `OWNER_INVITATION_PREPARED` | BP-SA2-004-K01 |
| BP-SA2-004-D02 | Envoyer / Renvoyer | Send | Bas formulaire | Primaire | `super_admin` | `platform.invitations.send` | Statut `draft` ou `sent` | Invitation existante | Exécute `sendOwnerInvitation` | Recharge onglet | `invitation_id` | Non | « Invitation envoyée » | `OWNER_INVITATION_SENT` | BP-SA2-004-K02 |
| BP-SA2-004-D03 | Révoquer l'invitation | Ban | Bas formulaire | Danger | `super_admin` | `platform.invitations.revoke` | Statut `draft` ou `sent` | Invitation non acceptée | Exécute `revokeOwnerInvitation` | Recharge onglet | `invitation_id` | Oui | « Invitation révoquée » | `OWNER_INVITATION_REVOKED` | BP-SA2-004-K03 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/schools/[id]?tab=owner` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/schools/[id]?tab=owner` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA2-004-K01`, `BP-SA2-004-K02`, `BP-SA2-004-K03`, `BP-SA2-004-K5`, `BP-SA2-004-K6`, `BP-SA2-004-K7`, `BP-SA2-004-K8`, `BP-SA2-004-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa2-005"></a>
## 33. BP-SA2-005 — Onglet Préparation et ouverture (Fiche établissement)

- **Route cible :** `/platform/schools/[id]?tab=opening`
- **Statut de route dans la fiche :** `/platform/schools/[id]` `[EXISTANT]` (`school_opening_requests` + RPC `school_opening_*` exigeant `is_aal2_verified()`)
- **Rôles autorisés :** `super_admin`
- **But :** Piloter le circuit versionné d'ouverture d'un établissement : `Brouillon → invitation → préparation → soumission (V1) → examen → demande de complément éventuelle (V2) → approbation + activation atomique → ouverture aux familles (`families_open`).
- **Avant d’ouvrir :** `super_admin` authentifié, MFA AAL2 vérifié pour toute décision d'examen/approbation/ouverture.
- **Pour y arriver :** Onglet `Préparation & ouverture` de `BP-SA2-002`.
- **Après les actions :** Autres onglets de `BP-SA2-002`.
- **Fiche canonique :** BP-SA2-005, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ [...] [Préparation & ouverture ●] [Modules] [Abonnement & factures] [...]    │
├──────────────────────────────────────────────────────────────────────────────┤
│ Dossier d'ouverture — Version V1 · Statut : Soumis                           │
│ Ouverture aux familles : Fermée                                              │
│                                                                              │
│ Checklist de préparation                                                     │
│ [✓] Identité établissement complète  [✓] Propriétaire accepté                │
│ [✓] Modules M01–M14 configurés       [✓] Abonnement / accord valide          │
│                                                                              │
│ Décision Super Admin (MFA AAL2 requis)                                       │
│ Motif / commentaire [_____________________________________________________] │
│ [Demander un complément]    [Refuser]    [Approuver et activer l'école]      │
│                                          [Ouvrir aux familles]               │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ Préparation & ouverture        │
│ Version V1 · Statut : Soumis   │
│ Familles : Fermée              │
│ [✓] Identité  [✓] Propriétaire │
│ [✓] Modules   [✓] Abonnement   │
│ Motif [______________________] │
│ [Demander complément]          │
│ [Approuver et activer]         │
│ [Ouvrir aux familles]          │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA2-005-D01 | Demander un complément | MessageSquare | Bas décision | Secondaire | `super_admin` | `platform.opening.review` | Statut `submitted` | Motif saisi, AAL2 | Passe statut à `changes_requested` | Recharge onglet | `school_id`, `version`, `reason` | Oui | « Complément demandé » | `OPENING_CHANGES_REQUESTED` | BP-SA2-005-K02 |
| BP-SA2-005-D02 | Approuver et activer l'école | CheckCircle | Bas décision | Primaire | `super_admin` | `platform.opening.approve` | Statut `submitted` | Checklist 100%, AAL2 | Exécute `activatePlatformSchool` atomique | Recharge onglet | `school_id`, `version` | Oui | « École approuvée et activée » | `SCHOOL_OPENING_APPROVED` | BP-SA2-005-K03 |
| BP-SA2-005-D03 | Ouvrir aux familles | Users | Bas décision | Primaire | `super_admin` | `platform.opening.open_families` | École `active` et `families_open = false` | AAL2 | Exécute `school_opening_enable_families` | Recharge onglet | `school_id` | Oui | « Ouverture aux familles activée » | `SCHOOL_FAMILIES_OPENED` | BP-SA2-005-K04 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/schools/[id]?tab=opening` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/schools/[id]?tab=opening` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA2-005-K01`, `BP-SA2-005-K02`, `BP-SA2-005-K03`, `BP-SA2-005-K04`, `BP-SA2-005-K5`, `BP-SA2-005-K6`, `BP-SA2-005-K7`, `BP-SA2-005-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa2-006"></a>
## 34. BP-SA2-006 — Onglet Modules (Fiche établissement)

- **Route cible :** `/platform/schools/[id]?tab=modules`
- **Statut de route dans la fiche :** `/platform/schools/[id]` `[EXISTANT]` (`updateSchoolEnabledModules`, `schools.enabled_modules`)
- **Rôles autorisés :** `super_admin`
- **But :** Activer ou désactiver commercialement les 14 modules activables (`M01`–`M14`) pour l'établissement dans `schools.enabled_modules`, en respectant les dépendances normatives (`M02` dépend de `M01`, `M03` dépend de `M01, M02`, etc.).
- **Avant d’ouvrir :** `super_admin` authentifié, `school_id` valide.
- **Pour y arriver :** Onglet `Modules` de `BP-SA2-002`.
- **Après les actions :** `BP-SA2-012` (`/platform/schools/[id]/modules`).
- **Fiche canonique :** BP-SA2-006, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ [...] [Modules ●] [Abonnement & factures] [Support & historique]             │
├──────────────────────────────────────────────────────────────────────────────┤
│ Modules activables (M01–M14)                            [Enregistrer modules]│
│ Les dépendances requises sont vérifiées automatiquement                      │
│                                                                              │
│ [✓] M01 Élèves & familles (base)     [✓] M02 Admissions (req: M01)           │
│ [✓] M03 Pédagogie & notes (req: M01,M02) [✓] M04 Présences (req: M01)        │
│ [✓] M05 Paiement (req: M01,M02)      [✓] M06 Communication (req: M01)        │
│ [ ] M07 Transport (req: M01)         [ ] M08 Cantine (req: M01)              │
│ [ ] M09 Bibliothèque (req: M01)      [ ] M10 Activités (req: M01)            │
│ [ ] M11 Massar (req: M01,M02)        [✓] M12 Ressources humaines             │
│ [✓] M13 Documents (req: M01)         [✓] M14 Portails (req: M01,M06)         │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ Modules activables (M01–M14)   │
│ [✓] M01 Élèves & familles      │
│ [✓] M02 Admissions (req: M01)  │
│ [✓] M03 Pédagogie              │
│ ...                            │
│ [Enregistrer les modules]      │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA2-006-D01 | Enregistrer modules | Save | Haut droite | Primaire | `super_admin` | `platform.modules.update` | Toujours | Sélection valide | Exécute `updateSchoolEnabledModules` | Recharge onglet | `school_id`, `enabled_modules[]` | Oui si désactivation | « Modules mis à jour » | `SCHOOL_MODULES_UPDATED` | BP-SA2-006-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/schools/[id]?tab=modules` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/schools/[id]?tab=modules` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA2-006-K01`, `BP-SA2-006-K02`, `BP-SA2-006-K03`, `BP-SA2-006-K5`, `BP-SA2-006-K6`, `BP-SA2-006-K7`, `BP-SA2-006-K8`, `BP-SA2-006-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa2-007"></a>
## 35. BP-SA2-007 — Onglet Abonnement et factures (Fiche établissement)

- **Route cible :** `/platform/schools/[id]?tab=billing`
- **Statut de route dans la fiche :** `/platform/schools/[id]` `[EXISTANT]`
- **Rôles autorisés :** `super_admin`
- **But :** Consulter l'abonnement SaaS courant de l'établissement et l'historique de ses factures SaaS (`saas_invoices`), avec accès direct aux fiches détaillées d'abonnement (`BP-SA1-007`) et de facture (`BP-SA1-009`).
- **Avant d’ouvrir :** `super_admin` authentifié, `school_id` valide.
- **Pour y arriver :** Onglet `Abonnement & factures` de `BP-SA2-002`.
- **Après les actions :** `BP-SA1-007` (`/platform/subscriptions/[id]`), `BP-SA1-009` (`/platform/invoices/[id]`).
- **Fiche canonique :** BP-SA2-007, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ [...] [Modules] [Abonnement & factures ●] [Support & historique]             │
├──────────────────────────────────────────────────────────────────────────────┤
│ Abonnement courant                                   [Voir l'abonnement]     │
│ Offre : Standard (STD-AN) · Statut : Actif · 01/09/2026 – 31/08/2027         │
│                                                                              │
│ Factures SaaS de l'établissement                                             │
│ Numéro       │ Période               │ Montant    │ Payé       │ Statut │    │
│ INV-2026-042 │ 01/09/26 – 31/08/27   │ 12 000 MAD │ 12 000 MAD │ Payée  │[Voir]│
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ Abonnement & factures          │
│ Offre : Standard · Actif       │
│ 01/09/2026 – 31/08/2027        │
│ [Voir l'abonnement]            │
│                                │
│ Factures SaaS                  │
│ ┌────────────────────────────┐ │
│ │ INV-2026-042 · Payée       │ │
│ │ 12 000,00 MAD              │ │
│ │                     [Voir] │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA2-007-D01 | Voir l'abonnement | ExternalLink | Carte abonnement | Lien | `super_admin` | `platform.subscriptions.read` | Abonnement existant | Abonnement existant | Ouvre fiche abonnement | `/platform/subscriptions/[id]` | `subscription_id` | Non | Fiche affichée | — | BP-SA2-007-K02 |
| BP-SA2-007-D02 | Voir | Eye | Ligne facture | Lien | `super_admin` | `platform.invoices.read` | Ligne présente | Facture existante | Ouvre fiche facture | `/platform/invoices/[id]` | `invoice_id` | Non | Fiche affichée | — | BP-SA2-007-K03 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/schools/[id]?tab=billing` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/schools/[id]?tab=billing` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA2-007-K01`, `BP-SA2-007-K02`, `BP-SA2-007-K03`, `BP-SA2-007-K5`, `BP-SA2-007-K6`, `BP-SA2-007-K7`, `BP-SA2-007-K8`, `BP-SA2-007-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa2-008"></a>
## 36. BP-SA2-008 — Onglet Support et historique (Fiche établissement)

- **Route cible :** `/platform/schools/[id]?tab=support`
- **Statut de route dans la fiche :** `/platform/schools/[id]` `[EXISTANT]`
- **Rôles autorisés :** `super_admin`
- **But :** Consulter les tickets support ouverts par l'établissement (`saas_support_tickets`) et le journal d'audit des actions SaaS sur cet établissement (`audit_logs`).
- **Avant d’ouvrir :** `super_admin` authentifié, `school_id` valide.
- **Pour y arriver :** Onglet `Support & historique` de `BP-SA2-002`.
- **Après les actions :** `BP-SA1-014` (`/platform/support/[id]`).
- **Fiche canonique :** BP-SA2-008, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ [...] [Modules] [Abonnement & factures] [Support & historique ●]             │
├──────────────────────────────────────────────────────────────────────────────┤
│ Tickets support de l'établissement                                           │
│ Réf    │ Sujet                       │ Priorité │ Statut   │ Action          │
│ #T-104 │ Erreur génération facture   │ Haute    │ En cours │ [Voir]          │
│                                                                              │
│ Historique d'audit SaaS sur l'établissement                                  │
│ Date/Heure       │ Acteur             │ Action                               │
│ 17/12/2026 14:10 │ admin@madrassaos   │ SCHOOL_MODULES_UPDATED               │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ Support & historique           │
│ Tickets support                │
│ ┌────────────────────────────┐ │
│ │ #T-104 · Haute · En cours  │ │
│ │ Erreur génération facture  │ │
│ │                     [Voir] │ │
│ └────────────────────────────┘ │
│ Historique d'audit             │
│ • 17/12 14:10 SCHOOL_MODULES   │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA2-008-D01 | Voir | Eye | Ligne ticket | Lien | `super_admin` | `platform.support.read` | Ligne présente | Ticket existant | Ouvre fiche ticket | `/platform/support/[id]` | `ticket_id` | Non | Fiche affichée | — | BP-SA2-008-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/schools/[id]?tab=support` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/schools/[id]?tab=support` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA2-008-K01`, `BP-SA2-008-K02`, `BP-SA2-008-K5`, `BP-SA2-008-K6`, `BP-SA2-008-K7`, `BP-SA2-008-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa2-009"></a>
## 37. BP-SA2-009 — Créer une école (brouillon)

- **Route cible :** `/platform/schools/create`
- **Statut de route dans la fiche :** Action `createPlatformSchool` dans `/platform` `[EXISTANT]` ; route dédiée `/platform/schools/create` `[CIBLE]`
- **Rôles autorisés :** `super_admin`
- **But :** Créer un nouvel établissement en statut initial `draft` (brouillon) avec son nom, code unique (slug), ville, email et groupe scolaire éventuel, avant de lancer l'invitation du propriétaire et la configuration des modules.
- **Avant d’ouvrir :** `super_admin` authentifié.
- **Pour y arriver :** Menu Interface 2 → `Créer une école`, ou bouton `+ Créer une école` sur `BP-SA2-001`.
- **Après les actions :** Fiche établissement créée `BP-SA2-002` (`/platform/schools/[id]`) ou retour `/platform/schools`.
- **Fiche canonique :** BP-SA2-009, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Interface 1 │ Interface 2 — Établissements ● │ Notif. │ Profil  │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU INT2        │ Interface 2 > Établissements > Créer une école            │
│                  │                                                           │
│ Créer une école ●│ Créer un nouvel établissement (brouillon)                 │
│                  │                                                           │
│                  │ Nom officiel *     [____________________________________] │
│                  │ Code (slug) *      [____________________________________] │
│                  │ Ville *            [____________________________________] │
│                  │ Email contact *    [____________________________________] │
│                  │ Groupe scolaire    [Aucun groupe (indépendant)       ▼] │
│                  │                                                           │
│                  │                              [Annuler] [Créer l'école]    │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ← Créer une école       Profil │
├────────────────────────────────┤
│ Nom officiel *                 │
│ [____________________________] │
│ Code (slug) *                  │
│ [____________________________] │
│ Ville * [____________________] │
│ Email * [____________________] │
│ Groupe  [Aucun groupe       ▼] │
│ [Annuler]      [Créer l'école] │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA2-009-D01 | Créer l'école | Plus | Bas droite | Primaire | `super_admin` | `platform.schools.create` | Toujours | Formulaire valide | Exécute `createPlatformSchool` (`status='draft'`) | `/platform/schools/[id]` | `name`, `code`, `city`, `email`, `group_id` | Non | « Établissement créé en brouillon » | `SCHOOL_CREATED` | BP-SA2-009-K01 |
| BP-SA2-009-D02 | Annuler | X | Bas gauche | Secondaire | `super_admin` | `platform.schools.create` | Toujours | Toujours | Retourne à la liste sans créer | `/platform/schools` | Aucune | Si modifié | — | — | BP-SA2-009-K03 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/schools/create` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/schools/create` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA2-009-K01`, `BP-SA2-009-K02`, `BP-SA2-009-K03`, `BP-SA2-009-K5`, `BP-SA2-009-K6`, `BP-SA2-009-K7`, `BP-SA2-009-K8`, `BP-SA2-009-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa2-010"></a>
## 38. BP-SA2-010 — Assistant création école (multi-étapes)

- **Route cible :** `/platform/schools/create/wizard`
- **Statut de route dans la fiche :** `[CIBLE]`
- **Rôles autorisés :** `super_admin`
- **But :** Guider le Super Admin en 4 étapes ordonnées : (1) Identité de l'école, (2) Modules activables `M01`–`M14`, (3) Invitation du propriétaire, (4) Récapitulatif et création en brouillon.
- **Avant d’ouvrir :** `super_admin` authentifié.
- **Pour y arriver :** Lien depuis `/platform/schools/create` ou `/platform/schools`.
- **Après les actions :** Fiche établissement `/platform/schools/[id]`.
- **Fiche canonique :** BP-SA2-010, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Interface 1 │ Interface 2 — Établissements ● │ Notif. │ Profil  │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU INT2        │ Interface 2 > Établissements > Assistant création         │
│                  │                                                           │
│                  │ [1. Identité ●] → [2. Modules] → [3. Propriétaire] → [4. OK]│
│                  │                                                           │
│                  │ Étape 1 : Identité de l'établissement                     │
│                  │ Nom officiel * [____________________]                     │
│                  │ Code (slug) *  [____________________]                     │
│                  │ Ville *        [____________________]                     │
│                  │                                                           │
│                  │                           [Annuler]       [Suivant →]     │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ← Assistant (1/4)       Profil │
├────────────────────────────────┤
│ Étape 1 : Identité             │
│ Nom officiel * [_____________] │
│ Code (slug) *  [_____________] │
│ Ville *        [_____________] │
│ [Annuler]          [Suivant →] │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA2-010-D01 | Suivant → | ArrowRight | Bas droite | Primaire | `super_admin` | `platform.schools.create` | Étape < 4 | Étape courante valide | Passe à l'étape `n+1` | Étape `n+1` | État assistant | Non | — | — | BP-SA2-010-K01 |
| BP-SA2-010-D02 | ← Précédent | ArrowLeft | Bas gauche | Secondaire | `super_admin` | `platform.schools.create` | Étape > 1 | Toujours | Revient à l'étape `n-1` | Étape `n-1` | État assistant | Non | — | — | BP-SA2-010-K02 |
| BP-SA2-010-D03 | Finaliser la création | Check | Bas droite | Primaire | `super_admin` | `platform.schools.create` | Étape 4 | Toutes étapes valides | Crée école + modules + invitation | `/platform/schools/[id]` | Payload complet | Non | « Établissement créé » | `SCHOOL_WIZARD_COMPLETED` | BP-SA2-010-K03 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/schools/create/wizard` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/schools/create/wizard` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA2-010-K01`, `BP-SA2-010-K02`, `BP-SA2-010-K03`, `BP-SA2-010-K5`, `BP-SA2-010-K6`, `BP-SA2-010-K7`, `BP-SA2-010-K8`, `BP-SA2-010-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa2-011"></a>
## 39. BP-SA2-011 — Invitation propriétaire (vue dédiée)

- **Route cible :** `/platform/schools/[id]/invite`
- **Statut de route dans la fiche :** Action `prepareOwnerInvitation` / `sendOwnerInvitation` `[EXISTANT]` ; route dédiée `[CIBLE]`
- **Rôles autorisés :** `super_admin`
- **But :** Écran dédié à l'envoi d'une invitation propriétaire pour un établissement donné, avec choix de la durée d'expiration et prévisualisation du lien sécurisé.
- **Avant d’ouvrir :** `super_admin` authentifié, `school_id` valide.
- **Pour y arriver :** Lien depuis `BP-SA2-004` (`/platform/schools/[id]?tab=owner`).
- **Après les actions :** Retour `/platform/schools/[id]?tab=owner`.
- **Fiche canonique :** BP-SA2-011, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Interface 2 > Établissements > École Alpha > Invitation propriétaire         │
├──────────────────────────────────────────────────────────────────────────────┤
│ Inviter le propriétaire de École Alpha                                       │
│ Prénom * [Karim           ]   Nom * [Benali          ]                       │
│ Email *  [karim@alpha.ma  ]   Validité : 7 jours                             │
│                                              [Annuler] [Envoyer l'invitation]│
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ← Inviter propriétaire  Profil │
├────────────────────────────────┤
│ Prénom * [Karim              ] │
│ Nom *    [Benali             ] │
│ Email *  [karim@alpha.ma     ] │
│ [Annuler] [Envoyer invitation] │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA2-011-D01 | Envoyer l'invitation | Send | Bas droite | Primaire | `super_admin` | `platform.invitations.send` | Toujours | Formulaire valide | Prépare et envoie l'invitation | `/platform/schools/[id]?tab=owner` | `school_id`, `first_name`, `last_name`, `email` | Non | « Invitation envoyée » | `OWNER_INVITATION_SENT` | BP-SA2-011-K01 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/schools/[id]/invite` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/schools/[id]/invite` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA2-011-K01`, `BP-SA2-011-K5`, `BP-SA2-011-K6`, `BP-SA2-011-K7`, `BP-SA2-011-K8`, `BP-SA2-011-K06`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa2-012"></a>
## 40. BP-SA2-012 — Gestion des modules d'un établissement (vue dédiée)

- **Route cible :** `/platform/schools/[id]/modules`
- **Statut de route dans la fiche :** Action `updateSchoolEnabledModules` `[EXISTANT]` ; route dédiée `[CIBLE]`
- **Rôles autorisés :** `super_admin`
- **But :** Vue dédiée de configuration des 14 modules activables (`M01`–`M14`) d'un établissement, avec contrôle des dépendances et impact sur les routes `module-guard.ts`.
- **Avant d’ouvrir :** `super_admin` authentifié, `school_id` valide.
- **Pour y arriver :** Menu Interface 2 → `Modules` ou lien depuis `BP-SA2-006`.
- **Après les actions :** `/platform/schools/[id]?tab=modules`.
- **Fiche canonique :** BP-SA2-012, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Interface 2 > Établissements > École Alpha > Modules                         │
├──────────────────────────────────────────────────────────────────────────────┤
│ Gestion des modules — École Alpha                       [Enregistrer]        │
│ [✓] M01 Élèves & familles   [✓] M02 Admissions   [✓] M03 Pédagogie ...       │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ← Modules École Alpha   Profil │
├────────────────────────────────┤
│ [✓] M01 Élèves & familles      │
│ [✓] M02 Admissions             │
│ [Enregistrer]                  │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA2-012-D01 | Enregistrer | Save | Haut droite | Primaire | `super_admin` | `platform.modules.update` | Toujours | Sélection valide | Exécute `updateSchoolEnabledModules` | `/platform/schools/[id]?tab=modules` | `school_id`, `enabled_modules[]` | Oui si désactivation | « Modules mis à jour » | `SCHOOL_MODULES_UPDATED` | BP-SA2-012-K01 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/schools/[id]/modules` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/schools/[id]/modules` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA2-012-K01`, `BP-SA2-012-K5`, `BP-SA2-012-K6`, `BP-SA2-012-K7`, `BP-SA2-012-K8`, `BP-SA2-012-K06`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-004"></a>
## 41. BP-SCH-004 — Programmes et coefficients

- **Route cible :** `/school/academics/programs`
- **Statut de route dans la fiche :** `/school/academics/programs` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `pedagogic_director`
- **But :** Définir les programmes officiels par niveau et année scolaire : matières rattachées, volume horaire hebdomadaire, coefficient de notation et note maximale.
- **Avant d’ouvrir :** Module M03 actif, année scolaire et matières existantes.
- **Pour y arriver :** Menu `Pédagogie` → `Programmes`.
- **Après les actions :** `BP-SCH-003` (`/school/academics/subjects`).
- **Fiche canonique :** BP-SCH-004, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Pédagogie > Programmes                                       │
├──────────────────────────────────────────────────────────────────────────────┤
│ Programmes et coefficients                        [+ Ajouter au programme]   │
│ Niveau [6e Année ▼] Année [2026-2027 ▼]                                      │
│ Matière        │ Coeff. │ Heures/sem │ Note max │ Enseignant réf. │ Actions  │
│ Mathématiques  │ 4,0    │ 5h00       │ 20       │ Prof. Bennani   │ [Éditer] │
│ Arabe          │ 3,0    │ 4h00       │ 20       │ Prof. Idrissi   │ [Éditer] │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Programmes            Profil │
├────────────────────────────────┤
│ Niveau [6e Année ▼] [+ Ajouter]│
│ ┌────────────────────────────┐ │
│ │ Mathématiques · Coeff 4,0  │ │
│ │ 5h/sem · Note max 20       │ │
│ │                   [Éditer] │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-004-D01 | + Ajouter au programme | Plus | Haut droite | Primaire | `pedagogic_director`, `director`, `owner` | `school.programs.create` | Permission création | Année non clôturée | Ouvre modale G1 | Modale `BP-SCH-004-MODAL-001` | `level_id`, `year_id` | Non | « Matière ajoutée au programme » | `PROGRAM_ITEM_CREATED` | BP-SCH-004-K02 |
| BP-SCH-004-D02 | Éditer | Edit | Ligne | Secondaire | `pedagogic_director`, `director`, `owner` | `school.programs.update` | Permission écriture | Année non clôturée | Ouvre modale G1 pré-remplie | Modale G1 | `program_id` | Non | « Programme mis à jour » | `PROGRAM_ITEM_UPDATED` | BP-SCH-004-K03 |
| BP-SCH-004-D04 | Modifier | — | Zone actions / ligne | Secondaire | `owner` | `school.programs.update` | Si permission | Si administrable | Exécute l’action avec contrôle serveur | Même page / modale | ID | Oui si sensible | « Action effectuée » | `audit_logs` | BP-SCH-004-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/academics/programs` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/academics/programs` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-004-K01`, `BP-SCH-004-K02`, `BP-SCH-004-K03`, `BP-SCH-004-K5`, `BP-SCH-004-K6`, `BP-SCH-004-K7`, `BP-SCH-004-K8`, `BP-SCH-004-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-005"></a>
## 42. BP-SCH-005 — Gestion des évaluations

- **Route cible :** `/school/academics/evaluations`
- **Statut de route dans la fiche :** `/school/academics/evaluations` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `pedagogic_director`, `teacher` (ses classes)
- **But :** Planifier les évaluations (contrôles continus, devoirs surveillés) par classe, matière et période scolaire, suivre l'avancement de la saisie des notes et verrouiller/publier les résultats.
- **Avant d’ouvrir :** Module M03 actif, classes et périodes configurées.
- **Pour y arriver :** Menu `Pédagogie` → `Évaluations`.
- **Après les actions :** `BP-SCH-039` (`/school/grades`).
- **Fiche canonique :** BP-SCH-005, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Pédagogie > Évaluations                                      │
├──────────────────────────────────────────────────────────────────────────────┤
│ Évaluations                                          [+ Nouvelle évaluation] │
│ Classe [Toutes ▼] Matière [Toutes ▼] Période [S1 ▼] Statut [Tous ▼]          │
│ Titre              │ Classe │ Matière │ Date     │ Statut    │ Actions       │
│ Contrôle n°1       │ 6e A   │ Maths   │ 15/12/26 │ Publiée   │ [Notes] [Verr]│
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Évaluations           Profil │
├────────────────────────────────┤
│ [+ Nouvelle évaluation]        │
│ ┌────────────────────────────┐ │
│ │ Contrôle n°1 · 6e A Maths  │ │
│ │ 15/12/2026 · Publiée       │ │
│ │         [Notes] [Verrouil.]│ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-005-D01 | + Nouvelle évaluation | Plus | Haut droite | Primaire | `pedagogic_director`, `teacher` | `school.evaluations.create` | Permission création | Période ouverte | Ouvre modale G1 | Modale `BP-SCH-005-MODAL-001` | Aucune | Non | « Évaluation créée » | `EVALUATION_CREATED` | BP-SCH-005-K02 |
| BP-SCH-005-D02 | Notes | Edit3 | Ligne | Lien | `pedagogic_director`, `teacher` | `school.grades.read` | Toujours | Évaluation existante | Ouvre saisie des notes | `/school/grades?eval=[id]` | `evaluation_id` | Non | Écran notes ouvert | — | BP-SCH-005-K03 |
| BP-SCH-005-D03 | Verrouiller | Lock | Ligne | Secondaire | `pedagogic_director`, `director` | `school.evaluations.lock` | Statut != `locked` | Notes saisies | Verrouille toute modification | Recharge liste | `evaluation_id` | Oui | « Évaluation verrouillée » | `EVALUATION_LOCKED` | BP-SCH-005-K04 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/academics/evaluations` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/academics/evaluations` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-005-K01`, `BP-SCH-005-K02`, `BP-SCH-005-K03`, `BP-SCH-005-K04`, `BP-SCH-005-K5`, `BP-SCH-005-K6`, `BP-SCH-005-K7`, `BP-SCH-005-K8`, `BP-SCH-005-K09`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-006"></a>
## 43. BP-SCH-006 — Planification des examens

- **Route cible :** `/school/academics/exams`
- **Statut de route dans la fiche :** `/school/academics/exams` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `pedagogic_director`
- **But :** Organiser les sessions d'examens officiels, affecter les salles et surveillants, et vérifier l'absence de conflits de salle ou de classe.
- **Avant d’ouvrir :** Module M03 actif.
- **Pour y arriver :** Menu `Pédagogie` → `Examens`.
- **Après les actions :** Retour `/school/academics`.
- **Fiche canonique :** BP-SCH-006, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Pédagogie > Examens                                          │
├──────────────────────────────────────────────────────────────────────────────┤
│ Sessions d'examens                                       [+ Nouvel examen]   │
│ Session [Examen S1 ▼]                                                        │
│ Matière       │ Niveau │ Date       │ Horaire     │ Salle   │ Surveillant    │
│ Mathématiques │ 6e     │ 10/01/2027 │ 08:30–10:30 │ Salle A │ M. Bennani     │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Examens               Profil │
├────────────────────────────────┤
│ [+ Nouvel examen]              │
│ ┌────────────────────────────┐ │
│ │ Mathématiques · 6e         │ │
│ │ 10/01 08:30–10:30 · Salle A│ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-006-D01 | + Nouvel examen | Plus | Haut droite | Primaire | `pedagogic_director`, `director` | `school.exams.create` | Permission création | Session ouverte | Ouvre modale G1 | Modale `BP-SCH-006-MODAL-001` | Aucune | Non | « Examen planifié » / « Conflit de salle » | `EXAM_CREATED` | BP-SCH-006-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/academics/exams` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/academics/exams` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-006-K01`, `BP-SCH-006-K02`, `BP-SCH-006-K5`, `BP-SCH-006-K6`, `BP-SCH-006-K7`, `BP-SCH-006-K8`, `BP-SCH-006-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-007"></a>
## 44. BP-SCH-007 — Gestion des emplois du temps

- **Route cible :** `/school/academics/timetable`
- **Statut de route dans la fiche :** `/school/academics/timetable` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `pedagogic_director`, `school_admin`
- **But :** Construire, vérifier et publier les emplois du temps hebdomadaires par classe, enseignant ou salle, avec détection automatique des conflits (enseignant occupé, salle occupée, classe occupée, capacité salle dépassée).
- **Avant d’ouvrir :** Module M03 actif, classes, matières, enseignants et salles configurés.
- **Pour y arriver :** Menu `Pédagogie` → `Emplois du temps`.
- **Après les actions :** Retour `/school/academics`.
- **Fiche canonique :** BP-SCH-007, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Pédagogie > Emplois du temps                                 │
├──────────────────────────────────────────────────────────────────────────────┤
│ Emplois du temps                  [+ Ajouter créneau] [Publier l'emploi]     │
│ Vue : [Par classe ▼] Classe [6e A ▼]                                         │
│ Horaire     │ Lundi           │ Mardi          │ Mercredi       │ Jeudi      │
│ 08:30–09:30 │ Maths (Bennani) │ Arabe (Idrissi)│ Français (Ali) │ Maths      │
│             │ Salle 101       │ Salle 101      │ Salle 102      │ Salle 101  │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Emplois du temps      Profil │
├────────────────────────────────┤
│ Classe [6e A ▼] [+ Créneau]    │
│ Lundi                          │
│ ┌────────────────────────────┐ │
│ │ 08:30–09:30 · Maths        │ │
│ │ Prof. Bennani · Salle 101  │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-007-D01 | + Ajouter créneau | Plus | Haut droite | Primaire | `pedagogic_director`, `director` | `school.timetable.create` | Permission écriture | Classe sélectionnée | Ouvre modale G1 | Modale `BP-SCH-007-MODAL-001` | `class_id` | Non | « Créneau ajouté » / « Conflit détecté » | `TIMETABLE_SLOT_CREATED` | BP-SCH-007-K02 |
| BP-SCH-007-D02 | Publier l'emploi | Send | Haut droite | Secondaire | `pedagogic_director`, `director` | `school.timetable.publish` | Brouillon non publié | >= 1 créneau | Rend visible aux enseignants/parents/élèves | Recharge grille | `class_id` | Oui | « Emploi du temps publié » | `TIMETABLE_PUBLISHED` | BP-SCH-007-K03 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/academics/timetable` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/academics/timetable` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-007-K01`, `BP-SCH-007-K02`, `BP-SCH-007-K03`, `BP-SCH-007-K5`, `BP-SCH-007-K6`, `BP-SCH-007-K7`, `BP-SCH-007-K8`, `BP-SCH-007-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-008"></a>
## 45. BP-SCH-008 — Gestion des années scolaires et périodes

- **Route cible :** `/school/academics/years`
- **Statut de route dans la fiche :** `/school/academics/years` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `pedagogic_director`
- **But :** Créer les années scolaires (ex. `2026-2027`), définir l'année active par défaut, configurer les périodes (semestres/trimestres) et clôturer une année terminée.
- **Avant d’ouvrir :** Module M03 actif.
- **Pour y arriver :** Menu `Pédagogie` → `Années scolaires`.
- **Après les actions :** `BP-SCH-060` (`/school/year-transition`).
- **Fiche canonique :** BP-SCH-008, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Pédagogie > Années scolaires                                 │
├──────────────────────────────────────────────────────────────────────────────┤
│ Années scolaires                                         [+ Nouvelle année]  │
│ Libellé   │ Début      │ Fin        │ Statut   │ Périodes │ Actions          │
│ 2026-2027 │ 01/09/2026 │ 30/06/2027 │ Active   │ S1, S2   │ [Clôturer]       │
│ 2025-2026 │ 01/09/2025 │ 30/06/2026 │ Clôturée │ S1, S2   │ [Consulter]      │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Années scolaires      Profil │
├────────────────────────────────┤
│ [+ Nouvelle année]             │
│ ┌────────────────────────────┐ │
│ │ 2026-2027 · Active         │ │
│ │ 01/09/2026 – 30/06/2027    │ │
│ │                 [Clôturer] │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-008-D01 | + Nouvelle année | Plus | Haut droite | Primaire | `owner`, `director` | `school.years.create` | Toujours | Toujours | Ouvre modale G1 | Modale `BP-SCH-008-MODAL-001` | Aucune | Non | « Année créée » | `SCHOOL_YEAR_CREATED` | BP-SCH-008-K02 |
| BP-SCH-008-D02 | Clôturer | Lock | Ligne | Danger | `owner`, `director` | `school.years.close` | Statut `active` | Année active | Verrouille l'année en lecture seule | Recharge liste | `year_id` | Oui | « Année clôturée » | `SCHOOL_YEAR_CLOSED` | BP-SCH-008-K03 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/academics/years` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/academics/years` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-008-K01`, `BP-SCH-008-K02`, `BP-SCH-008-K03`, `BP-SCH-008-K5`, `BP-SCH-008-K6`, `BP-SCH-008-K7`, `BP-SCH-008-K8`, `BP-SCH-008-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-009"></a>
## 46. BP-SCH-009 — Référentiel des compétences

- **Route cible :** `/school/academics/competencies`
- **Statut de route dans la fiche :** `/school/academics/competencies` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `pedagogic_director`, `teacher`
- **But :** Définir et organiser les compétences pédagogiques par matière et niveau, afin de permettre leur évaluation qualitative dans les livrets scolaires.
- **Avant d’ouvrir :** Module M03 actif.
- **Pour y arriver :** Menu `Pédagogie` → `Compétences`.
- **Après les actions :** Retour `/school/academics`.
- **Fiche canonique :** BP-SCH-009, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Pédagogie > Compétences                                      │
├──────────────────────────────────────────────────────────────────────────────┤
│ Référentiel des compétences                            [+ Nouvelle compét.]  │
│ Niveau [6e ▼] Matière [Français ▼]                                           │
│ Code    │ Libellé                               │ Niveau │ Matière  │ Act.   │
│ CMP-01  │ Comprendre un texte argumentatif      │ 6e     │ Français │ [Édit.]│
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Compétences           Profil │
├────────────────────────────────┤
│ [+ Nouvelle compétence]        │
│ ┌────────────────────────────┐ │
│ │ CMP-01 · 6e Français       │ │
│ │ Comprendre un texte...     │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-009-D01 | + Nouvelle compétence | Plus | Haut droite | Primaire | `pedagogic_director`, `director` | `school.competencies.create` | Permission création | Toujours | Ouvre modale G1 | Modale `BP-SCH-009-MODAL-001` | Aucune | Non | « Compétence créée » | `COMPETENCY_CREATED` | BP-SCH-009-K01 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/academics/competencies` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/academics/competencies` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-009-K01`, `BP-SCH-009-K5`, `BP-SCH-009-K6`, `BP-SCH-009-K7`, `BP-SCH-009-K8`, `BP-SCH-009-K06`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-010"></a>
## 47. BP-SCH-010 — Gestion des dossiers d'admission

- **Route cible :** `/school/admissions`
- **Statut de route dans la fiche :** `/school/admissions` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `school_admin`, `admissions`, `secretary` (selon permissions configurées)
- **But :** Piloter le parcours complet : `Candidat → dossier → pièces justificatives → examen → décision (accepté/refusé/complément) → conversion en élève inscrit` (`convert_admission` RPC).
- **Avant d’ouvrir :** Module M02 actif (dépend de M01).
- **Pour y arriver :** Menu `Admissions`.
- **Après les actions :** `BP-SCH-057` (`/school/students`), `BP-SCH-011` (`/school/admissions/enrollments`).
- **Fiche canonique :** BP-SCH-010, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Admissions                                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ Dossiers d'admission                                 [+ Nouveau dossier]     │
│ [Soumis: 12] [En examen: 5] [Acceptés: 28] [Convertis: 20]                   │
│ Recherche [____________] Niveau [Tous ▼] Statut [Tous ▼]                     │
│ Réf     │ Candidat       │ Niveau │ Responsable légal │ Statut   │ Actions   │
│ ADM-041 │ Youssef Tazi   │ 6e     │ M. Tazi           │ Accepté  │ [Convert.]│
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Admissions            Profil │
├────────────────────────────────┤
│ [+ Nouveau dossier]            │
│ Soumis: 12 | Acceptés: 28      │
│ ┌────────────────────────────┐ │
│ │ ADM-041 · Youssef Tazi     │ │
│ │ 6e · Statut : Accepté      │ │
│ │                [Convertir] │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-010-D01 | + Nouveau dossier | Plus | Haut droite | Primaire | `admissions`, `secretary`, `school_admin` | `school.admissions.create` | Permission création | Année ouverte | Ouvre modale G1 | Modale `BP-SCH-010-MODAL-001` | Aucune | Non | « Dossier créé » | `ADMISSION_CREATED` | BP-SCH-010-K02 |
| BP-SCH-010-D02 | Convertir | UserCheck | Ligne | Primaire | `admissions`, `director`, `owner` | `school.admissions.convert` | Statut `accepted` | Non déjà converti | Exécute RPC `convert_admission` | `/school/students` | `admission_id` | Oui | « Élève inscrit » | `ADMISSION_CONVERTED` | BP-SCH-010-K03 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/admissions` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/admissions` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-010-K01`, `BP-SCH-010-K02`, `BP-SCH-010-K03`, `BP-SCH-010-K5`, `BP-SCH-010-K6`, `BP-SCH-010-K7`, `BP-SCH-010-K8`, `BP-SCH-010-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-011"></a>
## 48. BP-SCH-011 — Inscriptions et réinscriptions

- **Route cible :** `/school/admissions/enrollments`
- **Statut de route dans la fiche :** `/school/admissions/enrollments` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `school_admin`, `admissions`, `secretary`
- **But :** Gérer les réinscriptions des élèves existants pour la nouvelle année scolaire et leur affectation dans une classe (`school_classes`).
- **Avant d’ouvrir :** Module M02 actif, année cible créée.
- **Pour y arriver :** Menu `Admissions` → `Réinscriptions`.
- **Après les actions :** `BP-SCH-057` (`/school/students`).
- **Fiche canonique :** BP-SCH-011, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Admissions > Réinscriptions                                  │
├──────────────────────────────────────────────────────────────────────────────┤
│ Inscriptions et réinscriptions (2026-2027)               [+ Réinscrire]      │
│ Élève          │ Niveau précédent │ Classe cible │ Statut      │ Actions     │
│ Yassine Benali │ 5e A             │ 6e A         │ Réinscrit   │ [Affecter]  │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Réinscriptions        Profil │
├────────────────────────────────┤
│ [+ Réinscrire]                 │
│ ┌────────────────────────────┐ │
│ │ Yassine Benali · 5e A → 6eA│ │
│ │ Statut : Réinscrit         │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-011-D01 | + Réinscrire | Plus | Haut droite | Primaire | `admissions`, `secretary` | `school.enrollments.create` | Permission création | Année cible ouverte | Ouvre modale G1 | Modale `BP-SCH-011-MODAL-001` | Aucune | Non | « Réinscription enregistrée » | `ENROLLMENT_CREATED` | BP-SCH-011-K01 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/admissions/enrollments` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/admissions/enrollments` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-011-K01`, `BP-SCH-011-K5`, `BP-SCH-011-K6`, `BP-SCH-011-K7`, `BP-SCH-011-K8`, `BP-SCH-011-K06`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-012"></a>
## 49. BP-SCH-012 — Présences et absences

- **Route cible :** `/school/attendance`
- **Statut de route dans la fiche :** `/school/attendance` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `surveillant_general`, `surveillant`, `teacher`
- **But :** Enregistrer les appels, absences et retards par classe, distinguer enregistrement/justification/clôture (CIRC-09) et notifier les parents.
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Présences`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-012, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Vie scolaire > Présences             [+ Enregistrer appel]   │
│ Date [17/12/2026 📅] Classe [6e A ▼] [Présents: 26] [Absents: 2] [Retards: 1]│
│ Élève          │ Statut  │ Motif              │ Justifié │ Actions           │
│ Sara El Amrani │ Absent  │ Maladie (certif.)  │ Oui      │ [Justifier]       │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Présences             Profil │
├────────────────────────────────┤
│ 6e A · Prés:26 | Abs:2 | Ret:1 │
│ Sara El Amrani · Absent (Just.)│
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-012-D01 | + Enregistrer appel | Plus | Haut droite | Primaire | `owner`, `director`, `surveillant_general`, `surveillant`, `teacher` | `school.attendance.write` | Permission écriture | Toujours | Ouvre saisie appel du jour | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_012_ACTION` | BP-SCH-012-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/attendance` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/attendance` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-012-K01`, `BP-SCH-012-K02`, `BP-SCH-012-K5`, `BP-SCH-012-K6`, `BP-SCH-012-K7`, `BP-SCH-012-K8`, `BP-SCH-012-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-013"></a>
## 50. BP-SCH-013 — Catalogue des services et articles

- **Route cible :** `/school/catalog`
- **Statut de route dans la fiche :** `/school/catalog` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `school_admin`, `finance`
- **But :** Gérer le catalogue des services scolaires, fournitures et options facturables.
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Catalogue`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-013, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Catalogue                                [+ Nouvel article]  │
│ Code    │ Libellé            │ Catégorie  │ Prix (MAD)  │ Statut             │
│ CAT-01  │ Tenue scolaire     │ Fourniture │ 350,00 MAD  │ Actif              │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Catalogue             Profil │
├────────────────────────────────┤
│ [+ Nouvel article]             │
│ CAT-01 · Tenue scolaire 350 MAD│
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-013-D01 | + Nouvel article | Plus | Haut droite | Primaire | `owner`, `director`, `school_admin`, `finance` | `school.catalog.manage` | Permission écriture | Toujours | Ouvre modale création article | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_013_ACTION` | BP-SCH-013-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/catalog` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/catalog` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-013-K01`, `BP-SCH-013-K02`, `BP-SCH-013-K5`, `BP-SCH-013-K6`, `BP-SCH-013-K7`, `BP-SCH-013-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-014"></a>
## 51. BP-SCH-014 — Communication et annonces

- **Route cible :** `/school/communication`
- **Statut de route dans la fiche :** `/school/communication` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `communication`
- **But :** Créer, programmer et publier les annonces officielles vers les audiences ciblées (parents, élèves, enseignants, personnel).
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Communication`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-014, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Communication                      [+ Nouvelle annonce]      │
│ Titre                  │ Audience     │ Canal │ Date       │ Statut          │
│ Réunion parents 6e     │ Parents 6e   │ App   │ 20/12/2026 │ Publiée         │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Communication         Profil │
├────────────────────────────────┤
│ [+ Nouvelle annonce]           │
│ Réunion parents 6e · Publiée   │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-014-D01 | + Nouvelle annonce | Plus | Haut droite | Primaire | `owner`, `director`, `communication` | `school.communication.publish` | Permission écriture | Toujours | Ouvre modale création annonce | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_014_ACTION` | BP-SCH-014-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/communication` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/communication` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-014-K01`, `BP-SCH-014-K02`, `BP-SCH-014-K5`, `BP-SCH-014-K6`, `BP-SCH-014-K7`, `BP-SCH-014-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-015"></a>
## 52. BP-SCH-015 — Messagerie interne

- **Route cible :** `/school/communication/messages`
- **Statut de route dans la fiche :** `/school/communication/messages` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `communication`, `secretary`
- **But :** Échanger des messages directs avec les membres, enseignants et parents de l'établissement.
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Messages`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-015, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Communication > Messages           [+ Nouveau message]       │
│ Expéditeur / Destinataire │ Objet                  │ Date       │ Statut     │
│ K. Benali (Parent)        │ Attestation scolarité  │ 17/12/2026 │ Non lu     │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Messages              Profil │
├────────────────────────────────┤
│ [+ Nouveau message]            │
│ K. Benali · Attestation        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-015-D01 | + Nouveau message | Plus | Haut droite | Primaire | `owner`, `director`, `communication`, `secretary` | `school.messages.send` | Permission écriture | Toujours | Ouvre modale envoi message | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_015_ACTION` | BP-SCH-015-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/communication/messages` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/communication/messages` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-015-K01`, `BP-SCH-015-K02`, `BP-SCH-015-K5`, `BP-SCH-015-K6`, `BP-SCH-015-K7`, `BP-SCH-015-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-016"></a>
## 53. BP-SCH-016 — Centre de notifications

- **Route cible :** `/school/communication/notifications`
- **Statut de route dans la fiche :** `/school/communication/notifications` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `communication`
- **But :** Consulter les notifications système et envoyer des alertes multicanales (in-app, email, SMS).
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Notifications`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-016, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Communication > Notifications      [+ Envoyer alerte]        │
│ Canal │ Destinataires │ Objet              │ Date       │ Statut             │
│ Email │ Parents (120) │ Rappel échéance    │ 17/12/2026 │ Envoyée            │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Notifications         Profil │
├────────────────────────────────┤
│ [+ Envoyer alerte]             │
│ Email · Parents (120) · Envoyée│
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-016-D01 | + Envoyer alerte | Plus | Haut droite | Primaire | `owner`, `director`, `communication` | `school.notifications.send` | Permission écriture | Toujours | Ouvre modale envoi alerte | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_016_ACTION` | BP-SCH-016-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/communication/notifications` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/communication/notifications` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-016-K01`, `BP-SCH-016-K02`, `BP-SCH-016-K5`, `BP-SCH-016-K6`, `BP-SCH-016-K7`, `BP-SCH-016-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-017"></a>
## 54. BP-SCH-017 — Tâches de communication

- **Route cible :** `/school/communication/tasks`
- **Statut de route dans la fiche :** `/school/communication/tasks` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `communication`, `secretary`
- **But :** Suivre les tâches opérationnelles de communication et relances administratives.
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Tâches`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-017, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Communication > Tâches               [+ Nouvelle tâche]      │
│ Titre                    │ Assigné à    │ Échéance   │ Statut                │
│ Envoyer circulaire rentrée│ N. Alami    │ 20/12/2026 │ En cours              │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Tâches                Profil │
├────────────────────────────────┤
│ [+ Nouvelle tâche]             │
│ Circulaire rentrée · En cours  │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-017-D01 | + Nouvelle tâche | Plus | Haut droite | Primaire | `owner`, `director`, `communication`, `secretary` | `school.tasks.create` | Permission écriture | Toujours | Ouvre modale création tâche | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_017_ACTION` | BP-SCH-017-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/communication/tasks` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/communication/tasks` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-017-K01`, `BP-SCH-017-K02`, `BP-SCH-017-K5`, `BP-SCH-017-K6`, `BP-SCH-017-K7`, `BP-SCH-017-K8`, `BP-SCH-017-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-018"></a>
## 55. BP-SCH-018 — Discipline et vie scolaire

- **Route cible :** `/school/discipline`
- **Statut de route dans la fiche :** `/school/discipline` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `surveillant_general`, `surveillant`
- **But :** Enregistrer les incidents disciplinaires, sanctions et valorisations (CIRC-10) sans accorder au surveillant les pouvoirs de clôture du surveillant général.
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Discipline`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-018, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Vie scolaire > Discipline            [+ Nouvel incident]     │
│ Date     │ Élève          │ Type       │ Gravité │ Statut   │ Actions        │
│ 17/12/26 │ Karim Tazi     │ Retard rép.│ Moyenne │ Ouvert   │ [Sanctionner]  │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Discipline            Profil │
├────────────────────────────────┤
│ [+ Nouvel incident]            │
│ Karim Tazi · Retard répété     │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-018-D01 | + Nouvel incident | Plus | Haut droite | Primaire | `owner`, `director`, `surveillant_general`, `surveillant` | `school.discipline.create` | Permission écriture | Toujours | Ouvre modale signalement incident | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_018_ACTION` | BP-SCH-018-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/discipline` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/discipline` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-018-K01`, `BP-SCH-018-K02`, `BP-SCH-018-K5`, `BP-SCH-018-K6`, `BP-SCH-018-K7`, `BP-SCH-018-K8`, `BP-SCH-018-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-019"></a>
## 56. BP-SCH-019 — Documents administratifs et attestations

- **Route cible :** `/school/documents`
- **Statut de route dans la fiche :** `/school/documents` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `school_admin`, `secretary`
- **But :** Générer, signer et délivrer les documents officiels (attestation de scolarité, certificat de radiation, relevé de notes) pour les élèves inscrits.
- **Avant d’ouvrir :** Module M13 actif.
- **Pour y arriver :** Menu `Documents`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-019, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Documents                                                    │
├──────────────────────────────────────────────────────────────────────────────┤
│ Documents et attestations                             [+ Générer document]   │
│ Réf     │ Type                    │ Élève          │ Date     │ Actions      │
│ DOC-101 │ Attestation scolarité   │ Yassine Benali │ 17/12/26 │ [Télécharger]│
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Documents             Profil │
├────────────────────────────────┤
│ [+ Générer document]           │
│ ┌────────────────────────────┐ │
│ │ DOC-101 · Yassine Benali   │ │
│ │ Attestation scolarité      │ │
│ │              [Télécharger] │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-019-D01 | + Générer document | FilePlus | Haut droite | Primaire | `secretary`, `school_admin`, `director` | `school.documents.generate` | Permission | Élève inscrit | Ouvre modale G1 | Modale `BP-SCH-019-MODAL-001` | Aucune | Non | « Document généré » | `DOCUMENT_GENERATED` | BP-SCH-019-K01 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/documents` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/documents` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-019-K01`, `BP-SCH-019-K5`, `BP-SCH-019-K6`, `BP-SCH-019-K7`, `BP-SCH-019-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-020"></a>
## 57. BP-SCH-020 — Tarifs et frais scolaires

- **Route cible :** `/school/finance/fees`
- **Statut de route dans la fiche :** `/school/finance/fees` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `finance`
- **But :** Définir la grille des frais scolaires par niveau et année scolaire (inscription, scolarité mensuelle/annuelle, transport, cantine, activités) en MAD (stockés en `amount_cents`).
- **Avant d’ouvrir :** Module M05 actif.
- **Pour y arriver :** Menu `Finance` → `Tarifs & frais`.
- **Après les actions :** `BP-SCH-021` (`/school/finance/invoices`).
- **Fiche canonique :** BP-SCH-020, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Finance > Tarifs & frais                                     │
├──────────────────────────────────────────────────────────────────────────────┤
│ Grille des tarifs et frais                                 [+ Nouveau tarif] │
│ Année [2026-2027 ▼] Niveau [Tous ▼]                                          │
│ Libellé             │ Catégorie  │ Niveau │ Montant (MAD) │ Périodicité │ Act│
│ Scolarité Primaire  │ Scolarité  │ Prim.  │ 1 500,00 MAD  │ Mensuelle   │[Éd]│
│ Frais d'inscription │ Inscription│ Tous   │ 2 000,00 MAD  │ Annuelle    │[Éd]│
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Tarifs & frais        Profil │
├────────────────────────────────┤
│ [+ Nouveau tarif]              │
│ ┌────────────────────────────┐ │
│ │ Scolarité Primaire         │ │
│ │ 1 500,00 MAD / Mensuelle   │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-020-D01 | + Nouveau tarif | Plus | Haut droite | Primaire | `finance`, `owner` | `school.fees.create` | Permission création | Année ouverte | Ouvre modale G1 | Modale `BP-SCH-020-MODAL-001` | Aucune | Non | « Tarif créé » | `FEE_CREATED` | BP-SCH-020-K02 |
| BP-SCH-020-D03 | Modifier | — | Zone actions / ligne | Secondaire | `owner` | `school.fees.update` | Si permission | Si administrable | Exécute l’action avec contrôle serveur | BP-SCH-020-MODAL-001 en mode modification, préremplie | ID du tarif | Non à l’ouverture | « Tarif modifié » après enregistrement | `audit_logs` | BP-SCH-020-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/finance/fees` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/finance/fees` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-020-K01`, `BP-SCH-020-K02`, `BP-SCH-020-K5`, `BP-SCH-020-K6`, `BP-SCH-020-K7`, `BP-SCH-020-K8`, `BP-SCH-020-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-021"></a>
## 58. BP-SCH-021 — Facturation scolaire

- **Route cible :** `/school/finance/invoices`
- **Statut de route dans la fiche :** `/school/finance/invoices` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `finance`
- **But :** Émettre les factures scolaires (`school_invoices`), suivre les montants facturés, encaissés et restant dus en MAD, relancer les impayés et annuler uniquement les factures non encaissées (ou par avoir).
- **Avant d’ouvrir :** Module M05 actif.
- **Pour y arriver :** Menu `Finance` → `Factures`.
- **Après les actions :** `BP-SCH-022` (`/school/finance/payments`).
- **Fiche canonique :** BP-SCH-021, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Finance > Factures                                           │
├──────────────────────────────────────────────────────────────────────────────┤
│ Factures scolaires                 [+ Nouvelle facture] [Exporter CSV]       │
│ [Facturé: 300 000 MAD] [Encaissé: 257 700 MAD] [Reste dû: 42 300 MAD]        │
│ Recherche [____________] Statut [Tous ▼] Classe [Toutes ▼]                   │
│ N°     │ Élève          │ Montant    │ Payé      │ Reste dû  │ Statut │ Act. │
│ F-001  │ Yassine Benali │ 1 500 MAD  │ 500 MAD   │ 1 000 MAD │ Partiel│[Enc.]│
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Factures              Profil │
├────────────────────────────────┤
│ [+ Nouvelle facture]           │
│ Facturé: 300k | Reste: 42,3k   │
│ ┌────────────────────────────┐ │
│ │ F-001 · Yassine Benali     │ │
│ │ 1 500 MAD · Reste: 1 000   │ │
│ │               [Encaisser]  │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-021-D01 | + Nouvelle facture | Plus | Haut droite | Primaire | `finance`, `owner` | `school.invoices.create` | Permission création | Toujours | Ouvre modale G1 | Modale `BP-SCH-021-MODAL-001` | Aucune | Non | « Facture émise » | `INVOICE_CREATED` | BP-SCH-021-K02 |
| BP-SCH-021-D02 | Encaisser | CreditCard | Ligne | Primaire | `finance`, `owner` | `school.payments.create` | Reste dû > 0 | Facture non annulée | Ouvre encaissement pré-rempli | `/school/finance/payments?invoice=[id]` | `invoice_id` | Non | Écran encaissement | — | BP-SCH-021-K03 |
| BP-SCH-021-D04 | Exporter CSV | — | Zone actions / ligne | Secondaire | `owner` | `sch.read` | Si permission | Si administrable | Exécute l’action avec contrôle serveur | Même page / modale | ID | Oui si sensible | « Action effectuée » | `audit_logs` | BP-SCH-021-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/finance/invoices` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/finance/invoices` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-021-K01`, `BP-SCH-021-K02`, `BP-SCH-021-K03`, `BP-SCH-021-K5`, `BP-SCH-021-K6`, `BP-SCH-021-K7`, `BP-SCH-021-K8`, `BP-SCH-021-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-022"></a>
## 59. BP-SCH-022 — Encaissements scolaires

- **Route cible :** `/school/finance/payments`
- **Statut de route dans la fiche :** `/school/finance/payments` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `finance`
- **But :** Enregistrer les encaissements des familles (espèces, chèque, virement, carte), gérer les paiements partiels, mettre à jour automatiquement le reste dû de la facture, générer les reçus numérotés et alimenter la caisse.
- **Avant d’ouvrir :** Module M05 actif, facture existante avec reste dû > 0.
- **Pour y arriver :** Menu `Finance` → `Encaissements`.
- **Après les actions :** `BP-SCH-021` (`/school/finance/invoices`), `BP-SCH-023` (`/school/finance/cash`).
- **Fiche canonique :** BP-SCH-022, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Finance > Encaissements                                      │
├──────────────────────────────────────────────────────────────────────────────┤
│ Encaissements                                      [+ Nouvel encaissement]   │
│ [Aujourd'hui: 12 500 MAD] [Ce mois: 185 000 MAD] [Reste à encaisser: 42 300] │
│ Recherche [____________] Mode [Tous ▼] Statut [Tous ▼] [Exporter CSV]        │
│ Reçu │ Date     │ Élève          │ Facture │ Montant │ Mode     │ Actions    │
│ R001 │ 17/12/26 │ Yassine Benali │ F-001   │ 500 MAD │ Espèces  │ [Imprimer] │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Encaissements         Profil │
├────────────────────────────────┤
│ [+ Nouvel encaissement]        │
│ Aujourd'hui: 12 500 MAD        │
│ ┌────────────────────────────┐ │
│ │ Reçu R001 · Yassine Benali │ │
│ │ F-001 · 500 MAD (Espèces)  │ │
│ │                 [Imprimer] │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-022-D01 | + Nouvel encaissement | Plus | Haut droite | Primaire | `finance`, `owner` | `school.payments.create` | Permission création | Facture impayée existante | Ouvre modale G1 | Modale `BP-SCH-022-MODAL-001` | Aucune | Non | « Encaissement enregistré » | `PAYMENT_RECORDED` | BP-SCH-022-K02 |
| BP-SCH-022-D02 | Imprimer | Printer | Ligne | Secondaire | `finance`, `owner` | `school.payments.read` | Reçu généré | Toujours | Génère le reçu PDF | Téléchargement | `payment_id` | Non | Reçu téléchargé | `RECEIPT_PRINTED` | BP-SCH-022-K03 |
| BP-SCH-022-D04 | Exporter CSV | — | Zone actions / ligne | Secondaire | `owner` | `sch.read` | Si permission | Si administrable | Exécute l’action avec contrôle serveur | Même page / modale | ID | Oui si sensible | « Action effectuée » | `audit_logs` | BP-SCH-022-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/finance/payments` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/finance/payments` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-022-K01`, `BP-SCH-022-K02`, `BP-SCH-022-K03`, `BP-SCH-022-K5`, `BP-SCH-022-K6`, `BP-SCH-022-K7`, `BP-SCH-022-K8`, `BP-SCH-022-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-023"></a>
## 60. BP-SCH-023 — Gestion de caisse et trésorerie

- **Route cible :** `/school/finance/cash`
- **Statut de route dans la fiche :** `/school/finance/cash` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `finance`
- **But :** Suivre les entrées/sorties de caisse en espèces, contrôler le solde théorique et effectuer la clôture journalière de caisse.
- **Avant d’ouvrir :** Module M05 actif.
- **Pour y arriver :** Menu `Finance` → `Caisses`.
- **Après les actions :** Retour `/school/finance`.
- **Fiche canonique :** BP-SCH-023, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Finance > Caisses                                            │
├──────────────────────────────────────────────────────────────────────────────┤
│ Caisse et trésorerie                                   [Clôturer la caisse]  │
│ [Solde caisse: 18 400 MAD] [Entrées jour: 12 500 MAD] [Sorties jour: 800 MAD]│
│ Date     │ Type   │ Libellé              │ Montant     │ Opérateur           │
│ 17/12/26 │ Entrée │ Reçu R001 (Yassine)  │ +500,00 MAD │ Comptable           │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Caisses               Profil │
├────────────────────────────────┤
│ Solde : 18 400,00 MAD          │
│ [Clôturer la caisse]           │
│ ┌────────────────────────────┐ │
│ │ 17/12 · Entrée · +500 MAD  │ │
│ │ Reçu R001 (Yassine)        │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-023-D01 | Clôturer la caisse | Lock | Haut droite | Primaire | `finance`, `owner` | `school.cash.close` | Caisse ouverte | Toujours | Enregistre la clôture journalière | Recharge page | `counted_amount_cents` | Oui | « Caisse clôturée » | `CASH_CLOSED` | BP-SCH-023-K01 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/finance/cash` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/finance/cash` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-023-K01`, `BP-SCH-023-K5`, `BP-SCH-023-K6`, `BP-SCH-023-K7`, `BP-SCH-023-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-024"></a>
## 61. BP-SCH-024 — Gestion des dépenses

- **Route cible :** `/school/finance/expenses`
- **Statut de route dans la fiche :** `/school/finance/expenses` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `finance`
- **But :** Enregistrer les dépenses de l'établissement, joindre les justificatifs et déclencher le circuit de validation (`CIRC-12`) lorsque le montant dépasse le seuil configuré.
- **Avant d’ouvrir :** Module M05 actif.
- **Pour y arriver :** Menu `Finance` → `Dépenses`.
- **Après les actions :** `BP-SCH-028` (`/school/governance/approvals`).
- **Fiche canonique :** BP-SCH-024, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Finance > Dépenses                                           │
├──────────────────────────────────────────────────────────────────────────────┤
│ Dépenses de l'établissement                            [+ Nouvelle dépense]  │
│ Date     │ Catégorie   │ Bénéficiaire │ Montant     │ Statut    │ Actions    │
│ 17/12/26 │ Fournitures │ Papeterie X  │ 3 200 MAD   │ Validée   │ [Voir]     │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Dépenses              Profil │
├────────────────────────────────┤
│ [+ Nouvelle dépense]           │
│ ┌────────────────────────────┐ │
│ │ Papeterie X · 3 200 MAD    │ │
│ │ Fournitures · Validée      │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-024-D01 | + Nouvelle dépense | Plus | Haut droite | Primaire | `finance`, `owner` | `school.expenses.create` | Permission création | Toujours | Ouvre modale G1 | Modale `BP-SCH-024-MODAL-001` | Aucune | Non | « Dépense enregistrée » | `EXPENSE_CREATED` | BP-SCH-024-K01 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/finance/expenses` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/finance/expenses` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-024-K01`, `BP-SCH-024-K5`, `BP-SCH-024-K6`, `BP-SCH-024-K7`, `BP-SCH-024-K8`, `BP-SCH-024-K06`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-025"></a>
## 62. BP-SCH-025 — Suivi des budgets

- **Route cible :** `/school/finance/budgets`
- **Statut de route dans la fiche :** `/school/finance/budgets` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `finance`
- **But :** Définir les enveloppes budgétaires annuelles par poste de dépense et suivre le taux de consommation en temps réel.
- **Avant d’ouvrir :** Module M05 actif.
- **Pour y arriver :** Menu `Finance` → `Budgets`.
- **Après les actions :** Retour `/school/finance`.
- **Fiche canonique :** BP-SCH-025, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Finance > Budgets                                            │
├──────────────────────────────────────────────────────────────────────────────┤
│ Budgets annuels (2026-2027)                              [+ Nouveau budget]  │
│ Poste           │ Alloué      │ Consommé    │ Restant     │ Taux             │
│ Fournitures     │ 50 000 MAD  │ 18 000 MAD  │ 32 000 MAD  │ 36%              │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Budgets               Profil │
├────────────────────────────────┤
│ [+ Nouveau budget]             │
│ ┌────────────────────────────┐ │
│ │ Fournitures · 36%          │ │
│ │ 18 000 / 50 000 MAD        │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-025-D01 | + Nouveau budget | Plus | Haut droite | Primaire | `finance`, `owner` | `school.budgets.create` | Permission création | Toujours | Ouvre modale G1 | Modale `BP-SCH-025-MODAL-001` | Aucune | Non | « Budget créé » | `BUDGET_CREATED` | BP-SCH-025-K01 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/finance/budgets` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/finance/budgets` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-025-K01`, `BP-SCH-025-K5`, `BP-SCH-025-K6`, `BP-SCH-025-K7`, `BP-SCH-025-K8`, `BP-SCH-025-K06`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-026"></a>
## 63. BP-SCH-026 — Journal comptable

- **Route cible :** `/school/finance/accounting`
- **Statut de route dans la fiche :** `/school/finance/accounting` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `finance`
- **But :** Consulter le grand livre des écritures comptables générées par les factures, encaissements et dépenses, et exporter le journal au format CSV.
- **Avant d’ouvrir :** Module M05 actif.
- **Pour y arriver :** Menu `Finance` → `Comptabilité`.
- **Après les actions :** Retour `/school/finance`.
- **Fiche canonique :** BP-SCH-026, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Finance > Comptabilité                                       │
├──────────────────────────────────────────────────────────────────────────────┤
│ Journal comptable                                           [Exporter CSV]   │
│ Date     │ Pièce │ Libellé                 │ Débit       │ Crédit            │
│ 17/12/26 │ R001  │ Encaissement Yassine B. │ —           │ 500,00 MAD        │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Comptabilité          Profil │
├────────────────────────────────┤
│ [Exporter CSV]                 │
│ ┌────────────────────────────┐ │
│ │ 17/12 · R001               │ │
│ │ Encaissement · +500,00 MAD │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-026-D01 | Exporter CSV | Download | Haut droite | Secondaire | `finance`, `owner` | `school.accounting.export` | >= 1 ligne | >= 1 ligne | Télécharge CSV comptable | Téléchargement | Période | Non | « Export terminé » | `ACCOUNTING_EXPORTED` | BP-SCH-026-K01 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/finance/accounting` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/finance/accounting` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-026-K01`, `BP-SCH-026-K5`, `BP-SCH-026-K6`, `BP-SCH-026-K7`, `BP-SCH-026-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-027"></a>
## 64. BP-SCH-027 — Gouvernance de l'établissement

- **Route cible :** `/school/governance`
- **Statut de route dans la fiche :** `/school/governance` `[EXISTANT]` (`apps/web/src/app/school/governance/page.tsx`)
- **Rôles autorisés :** `owner`, `director`, `school_admin` (selon responsabilités configurées)
- **But :** Centraliser le pilotage de la gouvernance de l'établissement : accès aux membres, rôles, responsabilités configurables, délégations, approbations, modules actifs, sécurité et journal d'audit.
- **Avant d’ouvrir :** Utilisateur authentifié avec affectation active sur l'établissement.
- **Pour y arriver :** Menu latéral Établissement → `Gouvernance`.
- **Après les actions :** `BP-SCH-028`..`BP-SCH-038`.
- **Fiche canonique :** BP-SCH-027, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ École Alpha │ 2026-2027 ▼ │ Notifications │ Profil              │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU ÉCOLE       │ Établissement > Gouvernance                               │
│                  │                                                           │
│ Gouvernance ●    │ Gouvernance de l'établissement                            │
│                  │ [Membres actifs: 24] [Délégations: 3] [Approbations: 5]   │
│                  │                                                           │
│                  │ ┌─────────────────┐ ┌─────────────────┐ ┌───────────────┐ │
│                  │ │ Membres & accès │ │ Responsabilités │ │ Délégations   │ │
│                  │ │ [Ouvrir]        │ │ [Configurer]    │ │ [Gérer]       │ │
│                  │ └─────────────────┘ └─────────────────┘ └───────────────┘ │
│                  │ ┌─────────────────┐ ┌─────────────────┐ ┌───────────────┐ │
│                  │ │ Approbations    │ │ Modules M01-M14 │ │ Audit & sécu. │ │
│                  │ │ [Voir (5)]      │ │ [Consulter]     │ │ [Ouvrir]      │ │
│                  │ └─────────────────┘ └─────────────────┘ └───────────────┘ │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Gouvernance           Profil │
├────────────────────────────────┤
│ Membres: 24 | Délégations: 3   │
│ Approbations en attente : 5    │
│ ┌────────────────────────────┐ │
│ │ Membres & accès   [Ouvrir] │ │
│ │ Responsabilités [Config.]  │ │
│ │ Délégations        [Gérer] │ │
│ │ Approbations    [Voir (5)] │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-027-D01 | Configurer (Responsabilités) | Shield | Carte Responsabilités | Primaire | `owner` | `school.permissions.manage` | Rôle `owner` | Toujours | Ouvre attribution responsabilités | `/school/governance/permissions` | Aucune | Non | Écran affiché | — | BP-SCH-027-K02 |
| BP-SCH-027-D02 | Ouvrir (Membres) | Users | Carte Membres | Secondaire | `owner`, `director`, `school_admin` | `school.members.read` | Permission lecture | Toujours | Ouvre liste membres | `/school/governance/memberships` | Aucune | Non | Liste affichée | — | BP-SCH-027-K01 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/governance` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/governance` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-027-K01`, `BP-SCH-027-K02`, `BP-SCH-027-K03`, `BP-SCH-027-K5`, `BP-SCH-027-K6`, `BP-SCH-027-K7`, `BP-SCH-027-K8`, `BP-SCH-027-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-028"></a>
## 65. BP-SCH-028 — Centre d'approbations

- **Route cible :** `/school/governance/approvals`
- **Statut de route dans la fiche :** `/school/governance/approvals` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, et tout membre disposant d'une responsabilité de validation configurée
- **But :** Examiner, approuver ou rejeter les demandes en attente de validation hiérarchique (dépenses, congés, dérogations, publications de bulletins, modifications sensibles) selon les circuits configurés.
- **Avant d’ouvrir :** Utilisateur authentifié avec rôle/responsabilité de valideur.
- **Pour y arriver :** Menu `Gouvernance` → `Approbations`.
- **Après les actions :** Retour `/school/governance`.
- **Fiche canonique :** BP-SCH-028, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Gouvernance > Approbations                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ Centre d'approbations                                                        │
│ [En attente : 5] [Approuvées (30j) : 18] [Rejetées (30j) : 2]                │
│ Type [Tous ▼] Statut [En attente ▼]                                          │
│ Réf     │ Type      │ Demandeur    │ Objet              │ Date   │ Actions   │
│ APR-012 │ Congé     │ N. Alami     │ Congé 3 jours      │ 17/12  │ [Approuver]│
│         │           │              │                    │        │ [Rejeter] │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Approbations          Profil │
├────────────────────────────────┤
│ En attente: 5 | Approuvées: 18 │
│ ┌────────────────────────────┐ │
│ │ APR-012 · Congé            │ │
│ │ N. Alami · 3 jours (17/12) │ │
│ │     [Approuver] [Rejeter]  │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-028-D01 | Approuver | Check | Ligne tableau | Primaire | Valideur autorisé | `school.approvals.decide` | Statut `pending` | Demande valide | Valide la demande et déclenche l'étape suivante du circuit | Recharge liste | `approval_id`, `decision='approved'` | Oui | « Demande approuvée » | `APPROVAL_APPROVED` | BP-SCH-028-K02 |
| BP-SCH-028-D02 | Rejeter | X | Ligne tableau | Danger | Valideur autorisé | `school.approvals.decide` | Statut `pending` | Demande valide | Ouvre modale motif de rejet | Modale G1 | `approval_id` | Oui (motif requis) | « Demande rejetée » | `APPROVAL_REJECTED` | BP-SCH-028-K03 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/governance/approvals` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/governance/approvals` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-028-K01`, `BP-SCH-028-K02`, `BP-SCH-028-K03`, `BP-SCH-028-K5`, `BP-SCH-028-K6`, `BP-SCH-028-K7`, `BP-SCH-028-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-029"></a>
## 66. BP-SCH-029 — Journal d'audit établissement

- **Route cible :** `/school/governance/audit`
- **Statut de route dans la fiche :** `/school/governance/audit` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `school_admin`
- **But :** Consulter de manière immuable toutes les actions sensibles effectuées dans l'établissement (`audit_logs` filtrés sur `school_id`) et exporter les preuves en CSV.
- **Avant d’ouvrir :** Utilisateur authentifié autorisé sur l'établissement.
- **Pour y arriver :** Menu `Gouvernance` → `Audit`.
- **Après les actions :** Retour `/school/governance`.
- **Fiche canonique :** BP-SCH-029, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Gouvernance > Journal d'audit                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ Journal d'audit de l'établissement                          [Exporter CSV]   │
│ Acteur [Tous ▼] Action [Toutes ▼] Période [7 derniers jours ▼]               │
│ Date/Heure       │ Acteur           │ Action               │ Entité          │
│ 17/12/2026 14:15 │ owner@alpha.ma   │ RESPONSIBILITY_GRANT │ membership      │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Audit établissement   Profil │
├────────────────────────────────┤
│ [Filtres]       [Exporter CSV] │
│ ┌────────────────────────────┐ │
│ │ 17/12 14:15 · owner@alpha  │ │
│ │ RESPONSIBILITY_GRANT       │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-029-D01 | Exporter CSV | Download | Haut droite | Secondaire | `owner`, `director` | `school.audit.export` | >= 1 ligne | >= 1 ligne | Télécharge CSV filtré | Téléchargement | Filtres actifs | Non | « Export terminé » | `SCHOOL_AUDIT_EXPORTED` | BP-SCH-029-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/governance/audit` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/governance/audit` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-029-K01`, `BP-SCH-029-K02`, `BP-SCH-029-K5`, `BP-SCH-029-K6`, `BP-SCH-029-K7`, `BP-SCH-029-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-030"></a>
## 67. BP-SCH-030 — Gestion des délégations temporaires

- **Route cible :** `/school/governance/delegations`
- **Statut de route dans la fiche :** `/school/governance/delegations` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`
- **But :** Accorder, suivre et révoquer des délégations temporaires de responsabilités (remplacement pendant un congé ou une absence) avec date de début, date de fin obligatoire et révocation immédiate possible.
- **Avant d’ouvrir :** `owner` ou `director` authentifié.
- **Pour y arriver :** Menu `Gouvernance` → `Délégations`.
- **Après les actions :** Retour `/school/governance`.
- **Fiche canonique :** BP-SCH-030, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Gouvernance > Délégations                                    │
├──────────────────────────────────────────────────────────────────────────────┤
│ Délégations temporaires                                [+ Nouvelle délégation]│
│ Délégant    │ Délégué      │ Responsabilité     │ Début    │ Fin      │ Act. │
│ M. Director │ S. Secrétaire│ Validation congés  │ 18/12/26 │ 25/12/26 │[Rév.]│
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Délégations           Profil │
├────────────────────────────────┤
│ [+ Nouvelle délégation]        │
│ ┌────────────────────────────┐ │
│ │ M. Director → S. Secrétaire│ │
│ │ Validation congés          │ │
│ │ 18/12/26 – 25/12/26 [Rév.] │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-030-D01 | + Nouvelle délégation | Plus | Haut droite | Primaire | `owner`, `director` | `school.delegations.create` | Toujours | >= 2 membres | Ouvre modale G1 | Modale `BP-SCH-030-MODAL-001` | Aucune | Non | « Délégation créée » | `DELEGATION_CREATED` | BP-SCH-030-K02 |
| BP-SCH-030-D02 | Révoquer | Ban | Ligne tableau | Danger | `owner`, `director` | `school.delegations.revoke` | Statut `active` | Délégation active | Révoque immédiatement | Recharge liste | `delegation_id` | Oui | « Délégation révoquée » | `DELEGATION_REVOKED` | BP-SCH-030-K03 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/governance/delegations` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/governance/delegations` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-030-K01`, `BP-SCH-030-K02`, `BP-SCH-030-K03`, `BP-SCH-030-K5`, `BP-SCH-030-K6`, `BP-SCH-030-K7`, `BP-SCH-030-K8`, `BP-SCH-030-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-031"></a>
## 68. BP-SCH-031 — Fonctionnalités et modules actifs

- **Route cible :** `/school/governance/features`
- **Statut de route dans la fiche :** `/school/governance/features` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `school_admin`
- **But :** Permettre au propriétaire et à la direction de consulter quels modules parmi `M01`–`M14` sont commercialement activés pour leur établissement (`schools.enabled_modules`) et leurs dépendances.
- **Avant d’ouvrir :** Membre actif de l'établissement.
- **Pour y arriver :** Menu `Gouvernance` → `Fonctionnalités`.
- **Après les actions :** Retour `/school/governance`.
- **Fiche canonique :** BP-SCH-031, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Gouvernance > Fonctionnalités                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ Modules activés pour l'établissement (M01–M14)                               │
│ L'activation commerciale est gérée par le support SaaS                       │
│ [✓ Actif] M01 Élèves & familles     [✓ Actif] M02 Admissions                 │
│ [✓ Actif] M03 Pédagogie & notes     [✗ Inactif] M07 Transport                │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Fonctionnalités       Profil │
├────────────────────────────────┤
│ [✓] M01 Élèves & familles      │
│ [✓] M02 Admissions             │
│ [✗] M07 Transport (non sousc.) │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**

| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-031-D01 | Actualiser | Rafraîchir | Haut droite | Secondaire | `owner`, `director`, `school_admin` | `school.features.read` `[CIBLE]` | Toujours | — | Recharge les modules activés et leurs dépendances | Même page | Aucune | Non | « Modules actualisés » / « Échec du rechargement » | `FEATURES_VIEWED` | BP-SCH-031-K02 |
| BP-SCH-031-D02 | Voir le catalogue | Catalogue | Haut droite | Secondaire | `owner`, `director`, `school_admin` | `school.features.read` `[CIBLE]` | Toujours | — | Ouvre le catalogue des fonctionnalités (lecture) | `BP-SCH-013` (`/school/catalog`) | Aucune | Non | Catalogue affiché | `FEATURES_VIEWED` | BP-SCH-031-K02 |
| BP-SCH-031-D03 | Retour gouvernance | Flèche retour | Bas de page | Lien | `owner`, `director`, `school_admin` | `school.features.read` `[CIBLE]` | Toujours | — | Retour à la gouvernance de l’établissement | `/school/governance` | Aucune | Non | Gouvernance affichée | — | BP-SCH-031-K01 |

Aucun bouton d’activation/désactivation ici : l’activation commerciale M01–M14 est réservée au Super Admin (Interface 2, BP-SA2-012) ; cet écran est en lecture seule côté établissement.

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/governance/features` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/governance/features` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-031-K01`, `BP-SCH-031-K5`, `BP-SCH-031-K6`, `BP-SCH-031-K7`, `BP-SCH-031-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-032"></a>
## 69. BP-SCH-032 — Membres et affectations

- **Route cible :** `/school/governance/memberships`
- **Statut de route dans la fiche :** `/school/governance/memberships` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `school_admin`
- **But :** Gérer la liste des membres de l'établissement (`memberships`), inviter de nouveaux membres avec leur rôle de base, activer/suspendre une affectation et accéder à la configuration des responsabilités supplémentaires (`BP-SCH-034`).
- **Avant d’ouvrir :** `owner`, `director` ou `school_admin` authentifié.
- **Pour y arriver :** Menu `Gouvernance` → `Membres`.
- **Après les actions :** `BP-SCH-034` (`/school/governance/permissions?member=...`).
- **Fiche canonique :** BP-SCH-032, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Gouvernance > Membres                                        │
├──────────────────────────────────────────────────────────────────────────────┤
│ Membres de l'établissement                                [+ Inviter membre] │
│ Recherche [____________] Rôle [Tous ▼] Statut [Actifs ▼]                     │
│ Nom            │ Email             │ Rôle de base │ Statut │ Actions         │
│ Nadia Alami    │ n.alami@alpha.ma  │ secretary    │ Actif  │ [Responsab.]    │
│                │                   │              │        │ [Suspendre]     │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Membres               Profil │
├────────────────────────────────┤
│ [+ Inviter membre]             │
│ Recherche [__________________] │
│ ┌────────────────────────────┐ │
│ │ Nadia Alami · secretary    │ │
│ │ n.alami@alpha.ma · Actif   │ │
│ │    [Responsab.] [Suspendre]│ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-032-D01 | + Inviter membre | UserPlus | Haut droite | Primaire | `owner`, `director` | `school.members.create` | Toujours | Toujours | Ouvre modale G1 | Modale `BP-SCH-032-MODAL-001` | Aucune | Non | « Invitation envoyée » | `MEMBER_INVITED` | BP-SCH-032-K02 |
| BP-SCH-032-D02 | Responsab. | Shield | Ligne tableau | Secondaire | `owner` | `school.permissions.manage` | Rôle `owner` | Membre actif | Ouvre config responsabilités du membre | `/school/governance/permissions?member=[id]` | `membership_id` | Non | Écran ouvert | — | BP-SCH-032-K03 |
| BP-SCH-032-D03 | Suspendre / Activer | Power | Ligne tableau | Danger/Sec. | `owner`, `director` | `school.members.suspend` | Membre != soi-même et != `owner` | Membre existant | Bascule `is_active` | Recharge liste | `membership_id` | Oui | « Statut mis à jour » | `MEMBER_STATUS_UPDATED` | BP-SCH-032-K04 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/governance/memberships` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/governance/memberships` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-032-K01`, `BP-SCH-032-K02`, `BP-SCH-032-K03`, `BP-SCH-032-K04`, `BP-SCH-032-K5`, `BP-SCH-032-K6`, `BP-SCH-032-K7`, `BP-SCH-032-K8`, `BP-SCH-032-K09`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-033"></a>
## 70. BP-SCH-033 — Organisation et identité de l'établissement

- **Route cible :** `/school/governance/org`
- **Statut de route dans la fiche :** `/school/governance/org` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `school_admin`
- **But :** Consulter et mettre à jour l'identité opérationnelle de l'établissement (nom commercial, adresse, téléphone, email, logo, devise `MAD`, fuseau horaire) et visualiser l'organigramme hiérarchique.
- **Avant d’ouvrir :** Membre actif autorisé.
- **Pour y arriver :** Menu `Gouvernance` → `Organisation`.
- **Après les actions :** Retour `/school/governance`.
- **Fiche canonique :** BP-SCH-033, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Gouvernance > Organisation                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ Identité et organisation                                     [Enregistrer]   │
│ Nom commercial * [École Alpha       ]  Téléphone [05 37 00 00 00]            │
│ Adresse          [12 Av. Mohammed V ]  Email     [contact@alpha.ma]          │
│ Devise           [MAD (lecture seule)] Fuseau    [Africa/Casablanca]         │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Organisation          Profil │
├────────────────────────────────┤
│ Nom commercial * [École Alpha] │
│ Téléphone [05 37 00 00 00]     │
│ Email     [contact@alpha.ma]   │
│ [Enregistrer]                  │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-033-D01 | Enregistrer | Save | Haut droite | Primaire | `owner`, `director` | `school.organization.update` | Permission écriture | Formulaire valide | Met à jour `schools` | Recharge page | Champs identité | Non | « Organisation mise à jour » | `SCHOOL_ORG_UPDATED` | BP-SCH-033-K01 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/governance/org` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/governance/org` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-033-K01`, `BP-SCH-033-K5`, `BP-SCH-033-K6`, `BP-SCH-033-K7`, `BP-SCH-033-K8`, `BP-SCH-033-K06`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-034"></a>
## 71. BP-SCH-034 — Attribution des responsabilités et permissions

- **Route cible :** `/school/governance/permissions`
- **Statut de route dans la fiche :** `/school/governance/permissions` `[EXISTANT]`
- **Rôles autorisés :** `owner` (configuration complète) ; `director` (consultation uniquement)
- **But :** Permettre au propriétaire (`owner`) d'organiser les responsabilités réelles de chaque membre de son établissement : distinguer responsabilités de base du rôle, responsabilités supplémentaires disponibles, responsabilités incompatibles, responsabilités temporaires (dates début/fin) et révocations, avec aperçu en temps réel des permissions et entrées de menu résultantes. La configuration ne peut jamais dépasser les modules `M01`–`M14` activés par le SaaS.
- **Avant d’ouvrir :** `owner` authentifié, au moins un membre actif dans `memberships`.
- **Pour y arriver :** Menu `Gouvernance` → `Permissions`, ou bouton `Responsab.` sur `BP-SCH-032`.
- **Après les actions :** Retour `/school/governance/memberships`.
- **Fiche canonique :** BP-SCH-034, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Gouvernance > Permissions & responsabilités                  │
├──────────────────────────────────────────────────────────────────────────────┤
│ Attribution des responsabilités                                              │
│ Membre * [Nadia Alami (secretary) ▼]  Périmètre [Établissement ▼]            │
│ Recherche [________________] Catégorie [Toutes ▼]                            │
│                                                                              │
│ ┌─ Responsabilités ────────────────────┐ ┌─ Aperçu résultant ──────────────┐ │
│ │ BASE (rôle secretary)                │ │ Permissions résultantes (14)    │ │
│ │ [✓] Accueil & dossiers (verrouillé)  │ │ • school.students.read          │ │
│ │ SUPPLÉMENTAIRES DISPONIBLES          │ │ • school.admissions.read        │ │
│ │ [✓] Saisie encaissements (M05 actif) │ │ • school.payments.create (supp.)│ │
│ │     Début [17/12/26] Fin [31/12/26]  │ │                                 │ │
│ │ [ ] Validation dépenses (incompat.)  │ │ Menus résultants                │ │
│ │ [✗] Transport (M07 non souscrit)     │ │ • Élèves, Admissions, Paiements │ │
│ └──────────────────────────────────────┘ └─────────────────────────────────┘ │
│                                        [Révoquer tout] [Enregistrer]         │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Responsabilités       Profil │
├────────────────────────────────┤
│ Membre [Nadia Alami         ▼] │
│ Recherche [__________________] │
│ BASE : Accueil & dossiers      │
│ [✓] Saisie encaissements (M05) │
│     Du 17/12/26 au 31/12/26    │
│ [Voir aperçu permissions/menus]│
│ [Révoquer]       [Enregistrer] │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-034-D01 | Enregistrer | Save | Bas droite | Primaire | `owner` | `school.permissions.manage` | Rôle `owner` | Membre sélectionné, aucune incompatibilité | Enregistre les responsabilités et dates | Recharge page | `membership_id`, `responsibilities[]` | Oui | « Responsabilités mises à jour » | `RESPONSIBILITIES_UPDATED` | BP-SCH-034-K02 |
| BP-SCH-034-D02 | Révoquer tout | Ban | Bas gauche | Danger | `owner` | `school.permissions.manage` | >= 1 resp. supp. active | >= 1 resp. supp. | Retire toutes les responsabilités supplémentaires | Recharge page | `membership_id` | Oui | « Responsabilités révoquées » | `RESPONSIBILITIES_REVOKED` | BP-SCH-034-K03 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/governance/permissions` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/governance/permissions` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-034-K01`, `BP-SCH-034-K02`, `BP-SCH-034-K03`, `BP-SCH-034-K04`, `BP-SCH-034-K5`, `BP-SCH-034-K6`, `BP-SCH-034-K7`, `BP-SCH-034-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-035"></a>
## 72. BP-SCH-035 — Confidentialité et protection des données

- **Route cible :** `/school/governance/privacy`
- **Statut de route dans la fiche :** `/school/governance/privacy` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `school_admin`
- **But :** Configurer les règles de confidentialité de l'établissement (masquage des PII à l'export, rétention des journaux, consentement parental pour photos/publications).
- **Avant d’ouvrir :** `owner` ou `director` authentifié.
- **Pour y arriver :** Menu `Gouvernance` → `Confidentialité`.
- **Après les actions :** Retour `/school/governance`.
- **Fiche canonique :** BP-SCH-035, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Gouvernance > Confidentialité                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ Confidentialité et protection des données                    [Enregistrer]   │
│ [✓] Masquer les emails/téléphones dans les exports non-admin                 │
│ [✓] Exiger le consentement parental pour publication de photos               │
│ Durée de rétention des demandes archivées (mois) : [24]                      │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Confidentialité       Profil │
├────────────────────────────────┤
│ [✓] Masquer PII dans exports   │
│ [✓] Consentement photos        │
│ Rétention (mois) : [24]        │
│ [Enregistrer]                  │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-035-D01 | Enregistrer | Save | Haut droite | Primaire | `owner`, `director` | `school.privacy.update` | Permission écriture | Formulaire valide | Sauvegarde paramètres | Recharge page | Paramètres privacy | Non | « Paramètres enregistrés » | `PRIVACY_SETTINGS_UPDATED` | BP-SCH-035-K01 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/governance/privacy` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/governance/privacy` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-035-K01`, `BP-SCH-035-K5`, `BP-SCH-035-K6`, `BP-SCH-035-K7`, `BP-SCH-035-K8`, `BP-SCH-035-K06`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-036"></a>
## 73. BP-SCH-036 — Référentiel des rôles de l'établissement

- **Route cible :** `/school/governance/roles`
- **Statut de route dans la fiche :** `/school/governance/roles` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `school_admin`
- **But :** Consulter les 19 rôles établissement/portail (`owner` à `student`), leurs permissions de base (`role_permissions`) et le nombre de membres affectés à chaque rôle.
- **Avant d’ouvrir :** Membre actif autorisé.
- **Pour y arriver :** Menu `Gouvernance` → `Rôles`.
- **Après les actions :** `BP-SCH-034` (`/school/governance/permissions`).
- **Fiche canonique :** BP-SCH-036, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Gouvernance > Rôles                                          │
├──────────────────────────────────────────────────────────────────────────────┤
│ Rôles de l'établissement (19 profils)                                        │
│ Code               │ Libellé              │ Membres │ Permissions base │ Act.│
│ director           │ Directeur            │ 1       │ 34               │[Voir]│
│ secretary          │ Secrétaire           │ 2       │ 10               │[Voir]│
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Rôles                 Profil │
├────────────────────────────────┤
│ ┌────────────────────────────┐ │
│ │ Directeur (director)       │ │
│ │ 1 membre · 34 permissions  │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-036-D01 | Voir | Eye | Ligne tableau | Lien | `owner`, `director` | `school.roles.read` | Toujours | Rôle existant | Affiche le détail des permissions du rôle | Panneau détail | `role_id` | Non | Détail affiché | — | BP-SCH-036-K01 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/governance/roles` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/governance/roles` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-036-K01`, `BP-SCH-036-K5`, `BP-SCH-036-K6`, `BP-SCH-036-K7`, `BP-SCH-036-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-037"></a>
## 74. BP-SCH-037 — Sécurité de l'établissement

- **Route cible :** `/school/governance/security`
- **Statut de route dans la fiche :** `/school/governance/security` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`
- **But :** Consulter l'état de la sécurité de l'établissement (exigence MFA AAL2 pour les rôles sensibles `owner`, `director`, `finance`, sessions actives, tentatives de connexion refusées).
- **Avant d’ouvrir :** `owner` ou `director` authentifié avec MFA AAL2.
- **Pour y arriver :** Menu `Gouvernance` → `Sécurité`.
- **Après les actions :** Retour `/school/governance`.
- **Fiche canonique :** BP-SCH-037, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Gouvernance > Sécurité                                       │
├──────────────────────────────────────────────────────────────────────────────┤
│ Sécurité de l'établissement                                  [Enregistrer]   │
│ [✓] Exiger MFA (AAL2) pour les rôles sensibles (owner, director, finance)    │
│                                                                              │
│ Derniers événements de sécurité                                              │
│ Date/Heure       │ Utilisateur      │ Événement                              │
│ 17/12/2026 14:00 │ test@alpha.ma    │ ACCESS_DENIED_PLATFORM                 │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Sécurité              Profil │
├────────────────────────────────┤
│ [✓] MFA AAL2 rôles sensibles   │
│ [Enregistrer]                  │
│ Événements récents             │
│ • 17/12 14:00 ACCESS_DENIED    │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-037-D01 | Enregistrer | Save | Haut droite | Primaire | `owner` | `school.security.update` | Rôle `owner` | AAL2 vérifié | Met à jour politique MFA | Recharge page | `require_mfa_sensitive` | Non | « Politique mise à jour » | `SECURITY_POLICY_UPDATED` | BP-SCH-037-K01 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/governance/security` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/governance/security` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-037-K01`, `BP-SCH-037-K5`, `BP-SCH-037-K6`, `BP-SCH-037-K7`, `BP-SCH-037-K8`, `BP-SCH-037-K06`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-038"></a>
## 75. BP-SCH-038 — Configuration des circuits de validation

- **Route cible :** `/school/governance/workflows`
- **Statut de route dans la fiche :** `/school/governance/workflows` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`
- **But :** Configurer les valideurs désignés et seuils pour les circuits internes de l'établissement (dépenses, congés RH, publication de bulletins, admissions) conformément au principe qu'aucun rôle n'est codé en dur comme valideur exclusif.
- **Avant d’ouvrir :** `owner` authentifié.
- **Pour y arriver :** Menu `Gouvernance` → `Workflows`.
- **Après les actions :** `BP-SCH-028` (`/school/governance/approvals`).
- **Fiche canonique :** BP-SCH-038, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Gouvernance > Workflows                                      │
├──────────────────────────────────────────────────────────────────────────────┤
│ Circuits de validation configurables                         [Enregistrer]   │
│ Circuit       │ Valideur principal     │ Remplaçant            │ Seuil (MAD) │
│ Dépenses      │ [finance            ▼] │ [director          ▼] │ [5 000    ] │
│ Congés RH     │ [hr                 ▼] │ [director          ▼] │ —           │
│ Bulletins     │ [pedagogic_director ▼] │ [director          ▼] │ —           │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Workflows             Profil │
├────────────────────────────────┤
│ Dépenses                       │
│ Valideur [finance           ▼] │
│ Seuil    [5 000 MAD          ] │
│ [Enregistrer]                  │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-038-D01 | Enregistrer | Save | Haut droite | Primaire | `owner` | `school.workflows.update` | Rôle `owner` | Formulaire valide | Sauvegarde les valideurs | Recharge page | Config workflows | Non | « Workflows enregistrés » | `WORKFLOWS_UPDATED` | BP-SCH-038-K01 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/governance/workflows` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/governance/workflows` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-038-K01`, `BP-SCH-038-K5`, `BP-SCH-038-K6`, `BP-SCH-038-K7`, `BP-SCH-038-K8`, `BP-SCH-038-K06`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-039"></a>
## 76. BP-SCH-039 — Saisie des notes et publication des bulletins

- **Route cible :** `/school/grades`
- **Statut de route dans la fiche :** `/school/grades` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `pedagogic_director`, `teacher` (ses classes/matières)
- **But :** Saisir collectivement les notes d'une évaluation par classe/matière (note, absence, dispense, commentaire), calculer les moyennes pondérées par coefficient et publier les bulletins officiels.
- **Avant d’ouvrir :** Module M03 actif, évaluation non verrouillée.
- **Pour y arriver :** Menu `Pédagogie` → `Notes`, ou bouton `Notes` depuis `BP-SCH-005`.
- **Après les actions :** Retour `/school/academics/evaluations`.
- **Fiche canonique :** BP-SCH-039, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Pédagogie > Notes & bulletins                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ Saisie des notes — 6e A · Mathématiques · Contrôle n°1 (/20)                 │
│ Classe [6e A ▼] Matière [Maths ▼] Évaluation [Contrôle n°1 ▼] [Publier bull.]│
│ Élève            │ Note (/20) │ Absent │ Dispensé │ Appréciation             │
│ Yassine Benali   │ [16,50   ] │ [ ]    │ [ ]      │ [Très bon travail      ] │
│ Sara El Amrani   │ [—       ] │ [✓]    │ [ ]      │ [Absente justifiée     ] │
│                                                    [Enregistrer les notes]   │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Notes & bulletins     Profil │
├────────────────────────────────┤
│ 6e A · Maths · Contrôle n°1    │
│ ┌────────────────────────────┐ │
│ │ Yassine Benali             │ │
│ │ Note [16,50] [ ]Abs [ ]Disp│ │
│ └────────────────────────────┘ │
│ [Enregistrer les notes]        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-039-D01 | Enregistrer les notes | Save | Bas grille | Primaire | `teacher`, `pedagogic_director` | `school.grades.write` | Évaluation non verrouillée | Notes valides (`0..max_score`) | Enregistre les notes en lot | Recharge grille | `evaluation_id`, `grades[]` | Non | « Notes enregistrées » | `GRADES_SAVED` | BP-SCH-039-K02 |
| BP-SCH-039-D02 | Publier bulletins | Send | Haut droite | Primaire | `pedagogic_director`, `director` | `school.report_cards.publish` | Rôle autorisé | Période complète | Exécute RPC `report_card_publish` | Recharge page | `class_id`, `period_id` | Oui | « Bulletins publiés » | `REPORT_CARDS_PUBLISHED` | BP-SCH-039-K03 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/grades` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/grades` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-039-K01`, `BP-SCH-039-K02`, `BP-SCH-039-K03`, `BP-SCH-039-K5`, `BP-SCH-039-K6`, `BP-SCH-039-K7`, `BP-SCH-039-K8`, `BP-SCH-039-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-040"></a>
## 77. BP-SCH-040 — Gestion des devoirs et travaux

- **Route cible :** `/school/homework`
- **Statut de route dans la fiche :** `/school/homework` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `pedagogic_director`, `teacher` (ses classes)
- **But :** Suivre l'ensemble des devoirs donnés par les enseignants, vérifier la charge de travail par classe et consulter les taux de remise.
- **Avant d’ouvrir :** Module M03 actif.
- **Pour y arriver :** Menu `Pédagogie` → `Devoirs`.
- **Après les actions :** Retour `/school/academics`.
- **Fiche canonique :** BP-SCH-040, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Pédagogie > Devoirs                                          │
├──────────────────────────────────────────────────────────────────────────────┤
│ Devoirs et travaux à la maison                           [+ Nouveau devoir]  │
│ Classe [Toutes ▼] Matière [Toutes ▼]                                         │
│ Titre                 │ Classe │ Matière │ Échéance   │ Remises │ Actions    │
│ Exercices ch. 4       │ 6e A   │ Maths   │ 20/12/2026 │ 18 / 28 │ [Voir]     │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Devoirs               Profil │
├────────────────────────────────┤
│ [+ Nouveau devoir]             │
│ ┌────────────────────────────┐ │
│ │ Exercices ch. 4 · 6e A     │ │
│ │ Échéance : 20/12 · 18/28   │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-040-D01 | + Nouveau devoir | Plus | Haut droite | Primaire | `teacher`, `pedagogic_director` | `school.homework.create` | Permission création | Toujours | Ouvre modale G1 | Modale `BP-SCH-040-MODAL-001` | Aucune | Non | « Devoir publié » | `HOMEWORK_CREATED` | BP-SCH-040-K01 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/homework` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/homework` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-040-K01`, `BP-SCH-040-K5`, `BP-SCH-040-K6`, `BP-SCH-040-K7`, `BP-SCH-040-K8`, `BP-SCH-040-K06`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-041"></a>
## 78. BP-SCH-041 — Tableau de bord RH

- **Route cible :** `/school/hr`
- **Statut de route dans la fiche :** `/school/hr` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `hr`
- **But :** Piloter les ressources humaines de l'établissement (effectifs, contrats, congés en attente, recrutements).
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `RH`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-041, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Ressources humaines                                          │
│ [Effectif: 45] [Enseignants: 28] [Congés en attente: 2] [Postes ouverts: 1] │
│ Employé      │ Poste      │ Contrat │ Statut                                 │
│ N. Bennani   │ Enseignant │ CDI     │ Actif                                  │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ RH                    Profil │
├────────────────────────────────┤
│ Effectif: 45 | Congés: 2       │
│ N. Bennani · Enseignant (CDI)  │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-041-D01 | + Nouvel employé | Plus | Haut droite | Primaire | `owner`, `director`, `hr` | `school.hr.manage` | Permission écriture | Toujours | Redirige vers /school/hr/employees | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_041_ACTION` | BP-SCH-041-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/hr` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/hr` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-041-K01`, `BP-SCH-041-K02`, `BP-SCH-041-K5`, `BP-SCH-041-K6`, `BP-SCH-041-K7`, `BP-SCH-041-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-042"></a>
## 79. BP-SCH-042 — Carrière et évolutions

- **Route cible :** `/school/hr/career`
- **Statut de route dans la fiche :** `/school/hr/career` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `hr`
- **But :** Suivre les évaluations annuelles, promotions et évolutions de carrière du personnel.
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Carrière`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-042, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > RH > Carrière                      [+ Nouvelle évaluation]   │
│ Employé      │ Poste actuel │ Dernière éval. │ Objectif                      │
│ N. Bennani   │ Prof. Maths  │ 15/06/2026     │ Coordinateur niveau           │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Carrière              Profil │
├────────────────────────────────┤
│ N. Bennani · Prof. Maths       │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-042-D01 | + Nouvelle évaluation | Plus | Haut droite | Primaire | `owner`, `director`, `hr` | `school.hr.update` | Permission écriture | Toujours | Ouvre modale évaluation carrière | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_042_ACTION` | BP-SCH-042-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/hr/career` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/hr/career` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-042-K01`, `BP-SCH-042-K02`, `BP-SCH-042-K5`, `BP-SCH-042-K6`, `BP-SCH-042-K7`, `BP-SCH-042-K8`, `BP-SCH-042-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-043"></a>
## 80. BP-SCH-043 — Dossiers du personnel

- **Route cible :** `/school/hr/employees`
- **Statut de route dans la fiche :** `/school/hr/employees` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `hr`
- **But :** Gérer les dossiers confidentiels du personnel (identité, contrat, date d'embauche, salaire de base).
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Employés`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-043, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > RH > Employés                      [+ Nouvel employé]        │
│ Matricule │ Nom          │ Fonction   │ Contrat │ Embauche   │ Statut        │
│ EMP-012   │ N. Bennani   │ Enseignant │ CDI     │ 01/09/2022 │ Actif         │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Employés              Profil │
├────────────────────────────────┤
│ [+ Nouvel employé]             │
│ EMP-012 · N. Bennani (CDI)     │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-043-D01 | + Nouvel employé | Plus | Haut droite | Primaire | `owner`, `director`, `hr` | `school.employees.create` | Permission écriture | Toujours | Ouvre modale création employé | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_043_ACTION` | BP-SCH-043-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/hr/employees` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/hr/employees` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-043-K01`, `BP-SCH-043-K02`, `BP-SCH-043-K5`, `BP-SCH-043-K6`, `BP-SCH-043-K7`, `BP-SCH-043-K8`, `BP-SCH-043-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-044"></a>
## 81. BP-SCH-044 — Congés et absences RH

- **Route cible :** `/school/hr/leaves`
- **Statut de route dans la fiche :** `/school/hr/leaves` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `hr`
- **But :** Traiter les demandes de congés et absences du personnel (circuit CIRC-15 : soumission, validation, solde).
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Congés`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-044, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > RH > Congés                        [+ Demande de congé]      │
│ Employé    │ Type   │ Du         │ Au         │ Jours │ Statut │ Actions     │
│ N. Alami   │ Annuel │ 22/12/2026 │ 24/12/2026 │ 3     │ Soumis │ [Valider]   │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Congés                Profil │
├────────────────────────────────┤
│ N. Alami · Annuel (3j)         │
│ [Valider] [Refuser]            │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-044-D01 | + Demande de congé | Plus | Haut droite | Primaire | `owner`, `director`, `hr` | `school.leaves.decide` | Permission écriture | Toujours | Ouvre modale demande congé | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_044_ACTION` | BP-SCH-044-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/hr/leaves` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/hr/leaves` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-044-K01`, `BP-SCH-044-K02`, `BP-SCH-044-K5`, `BP-SCH-044-K6`, `BP-SCH-044-K7`, `BP-SCH-044-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-045"></a>
## 82. BP-SCH-045 — Paie du personnel

- **Route cible :** `/school/hr/payroll`
- **Statut de route dans la fiche :** `/school/hr/payroll` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `finance`, `hr`
- **But :** Préparer les bulletins de paie mensuels en MAD, primes et retenues, avec accès strictement restreint.
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Paie`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-045, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > RH > Paie                          [Générer paie du mois]    │
│ Employé    │ Période │ Brut (MAD)  │ Net (MAD)   │ Statut                    │
│ N. Bennani │ 12/2026 │ 10 000,00   │ 8 450,00    │ Validé                    │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Paie                  Profil │
├────────────────────────────────┤
│ N. Bennani · 12/2026           │
│ Net : 8 450,00 MAD             │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-045-D01 | Générer paie du mois | Plus | Haut droite | Primaire | `owner`, `finance`, `hr` | `school.payroll.generate` | Permission écriture | Toujours | Génère les fiches de paie du mois | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_045_ACTION` | BP-SCH-045-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/hr/payroll` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/hr/payroll` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-045-K01`, `BP-SCH-045-K02`, `BP-SCH-045-K5`, `BP-SCH-045-K6`, `BP-SCH-045-K7`, `BP-SCH-045-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-046"></a>
## 83. BP-SCH-046 — Qualifications et diplômes

- **Route cible :** `/school/hr/qualifications`
- **Statut de route dans la fiche :** `/school/hr/qualifications` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `hr`
- **But :** Recenser les diplômes, certifications et habilitations pédagogiques du personnel.
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Qualifications`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-046, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > RH > Qualifications                [+ Ajouter diplôme]       │
│ Employé    │ Diplôme / Certification │ Année │ Établissement                 │
│ N. Bennani │ Master Mathématiques    │ 2018  │ Université Mohammed V         │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Qualifications        Profil │
├────────────────────────────────┤
│ N. Bennani · Master Maths      │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-046-D01 | + Ajouter diplôme | Plus | Haut droite | Primaire | `owner`, `director`, `hr` | `school.hr.update` | Permission écriture | Toujours | Ouvre modale ajout qualification | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_046_ACTION` | BP-SCH-046-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/hr/qualifications` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/hr/qualifications` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-046-K01`, `BP-SCH-046-K02`, `BP-SCH-046-K5`, `BP-SCH-046-K6`, `BP-SCH-046-K7`, `BP-SCH-046-K8`, `BP-SCH-046-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-047"></a>
## 84. BP-SCH-047 — Recrutement

- **Route cible :** `/school/hr/recruitment`
- **Statut de route dans la fiche :** `/school/hr/recruitment` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `hr`
- **But :** Publier les offres d'emploi de l'établissement et suivre les candidatures jusqu'à l'embauche.
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Recrutement`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-047, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > RH > Recrutement                   [+ Nouvelle offre]        │
│ Poste                  │ Type │ Candidatures │ Statut                        │
│ Professeur de Physique │ CDI  │ 7            │ Ouverte                       │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Recrutement           Profil │
├────────────────────────────────┤
│ Prof. Physique · 7 candidatures│
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-047-D01 | + Nouvelle offre | Plus | Haut droite | Primaire | `owner`, `director`, `hr` | `school.recruitment.manage` | Permission écriture | Toujours | Ouvre modale offre d'emploi | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_047_ACTION` | BP-SCH-047-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/hr/recruitment` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/hr/recruitment` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-047-K01`, `BP-SCH-047-K02`, `BP-SCH-047-K5`, `BP-SCH-047-K6`, `BP-SCH-047-K7`, `BP-SCH-047-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-048"></a>
## 85. BP-SCH-048 — Logistique et équipements

- **Route cible :** `/school/logistics`
- **Statut de route dans la fiche :** `/school/logistics` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `school_admin`, `staff`
- **But :** Suivre l'inventaire des équipements, matériels pédagogiques et demandes de maintenance.
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Logistique`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-048, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Logistique                               [+ Nouvel équip.]   │
│ Réf     │ Équipement         │ Salle     │ Quantité │ État                   │
│ EQ-102  │ Vidéoprojecteur    │ Salle 101 │ 1        │ Fonctionnel            │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Logistique            Profil │
├────────────────────────────────┤
│ EQ-102 · Vidéoprojecteur (S101)│
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-048-D01 | + Nouvel équipement | Plus | Haut droite | Primaire | `owner`, `director`, `school_admin`, `staff` | `school.logistics.manage` | Permission écriture | Toujours | Ouvre modale ajout équipement | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_048_ACTION` | BP-SCH-048-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/logistics` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/logistics` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-048-K01`, `BP-SCH-048-K02`, `BP-SCH-048-K5`, `BP-SCH-048-K6`, `BP-SCH-048-K7`, `BP-SCH-048-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-049"></a>
## 86. BP-SCH-049 — Activités parascolaires

- **Route cible :** `/school/logistics/activities`
- **Statut de route dans la fiche :** `/school/logistics/activities` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `school_admin`, `staff`
- **But :** Organiser les clubs, sorties et activités parascolaires (Module M10), gérer les inscriptions et capacités.
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Activités`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-049, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Logistique > Activités                   [+ Nouvelle activ.] │
│ Activité        │ Animateur   │ Horaire       │ Inscrits │ Statut            │
│ Club Robotique  │ Prof. Ali   │ Mer. 14h–16h  │ 14 / 20  │ Ouverte           │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Activités             Profil │
├────────────────────────────────┤
│ Club Robotique · 14/20         │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-049-D01 | + Nouvelle activité | Plus | Haut droite | Primaire | `owner`, `director`, `school_admin`, `staff` | `school.activities.manage` | Permission écriture | Toujours | Ouvre modale création activité | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_049_ACTION` | BP-SCH-049-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/logistics/activities` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/logistics/activities` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-049-K01`, `BP-SCH-049-K02`, `BP-SCH-049-K5`, `BP-SCH-049-K6`, `BP-SCH-049-K7`, `BP-SCH-049-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-050"></a>
## 87. BP-SCH-050 — Cantine scolaire

- **Route cible :** `/school/logistics/canteen`
- **Statut de route dans la fiche :** `/school/logistics/canteen` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `canteen_manager`
- **But :** Gérer les menus, réservations, repas servis et restrictions/allergies alimentaires autorisées (Module M08, CIRC-17).
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Cantine`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-050, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Logistique > Cantine                     [+ Nouveau menu]    │
│ Date       │ Menu du jour                │ Réservés │ Allergies signalées    │
│ 17/12/2026 │ Tajine poulet, salade, fruit│ 142/180  │ 3 (arachides)          │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Cantine               Profil │
├────────────────────────────────┤
│ 17/12 · 142/180 réservés       │
│ 3 allergies signalées          │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-050-D01 | + Nouveau menu | Plus | Haut droite | Primaire | `owner`, `director`, `canteen_manager` | `school.canteen.manage` | Permission écriture | Toujours | Ouvre modale création menu | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_050_ACTION` | BP-SCH-050-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/logistics/canteen` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/logistics/canteen` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-050-K01`, `BP-SCH-050-K02`, `BP-SCH-050-K5`, `BP-SCH-050-K6`, `BP-SCH-050-K7`, `BP-SCH-050-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-051"></a>
## 88. BP-SCH-051 — Installations et salles

- **Route cible :** `/school/logistics/facilities`
- **Statut de route dans la fiche :** `/school/logistics/facilities` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `school_admin`
- **But :** Référencer les salles de classe, laboratoires, terrains et leurs capacités d'accueil.
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Installations`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-051, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Logistique > Installations               [+ Nouvelle salle]  │
│ Code   │ Nom              │ Type        │ Capacité │ Statut                  │
│ S-101  │ Salle 101        │ Classe      │ 32       │ Disponible              │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Installations         Profil │
├────────────────────────────────┤
│ S-101 · Salle 101 (Cap. 32)    │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-051-D01 | + Nouvelle salle | Plus | Haut droite | Primaire | `owner`, `director`, `school_admin` | `school.facilities.manage` | Permission écriture | Toujours | Ouvre modale création salle | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_051_ACTION` | BP-SCH-051-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/logistics/facilities` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/logistics/facilities` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-051-K01`, `BP-SCH-051-K02`, `BP-SCH-051-K5`, `BP-SCH-051-K6`, `BP-SCH-051-K7`, `BP-SCH-051-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-052"></a>
## 89. BP-SCH-052 — Infirmerie et santé scolaire

- **Route cible :** `/school/logistics/infirmary`
- **Statut de route dans la fiche :** `/school/logistics/infirmary` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `nurse`
- **But :** Enregistrer les visites à l'infirmerie, soins, PAI et allergies (CIRC-19) avec confidentialité médicale stricte.
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Infirmerie`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-052, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Santé > Infirmerie                       [+ Nouvelle visite] │
│ Date/Heure       │ Élève          │ Motif         │ Soin / Orientation       │
│ 17/12/2026 10:15 │ Yassine Benali │ Fièvre        │ Repos + appel parent     │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Infirmerie            Profil │
├────────────────────────────────┤
│ [+ Nouvelle visite]            │
│ Yassine Benali · Fièvre        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-052-D01 | + Nouvelle visite | Plus | Haut droite | Primaire | `owner`, `director`, `nurse` | `school.health.write` | Permission écriture | Toujours | Ouvre modale saisie visite infirmerie | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_052_ACTION` | BP-SCH-052-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/logistics/infirmary` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/logistics/infirmary` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-052-K01`, `BP-SCH-052-K02`, `BP-SCH-052-K5`, `BP-SCH-052-K6`, `BP-SCH-052-K7`, `BP-SCH-052-K8`, `BP-SCH-052-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-053"></a>
## 90. BP-SCH-053 — Bibliothèque et CDI

- **Route cible :** `/school/logistics/library`
- **Statut de route dans la fiche :** `/school/logistics/library` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `librarian`
- **But :** Gérer le catalogue d'ouvrages et exemplaires physiques, les emprunts, retours et retards (Module M09, CIRC-18).
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Bibliothèque`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-053, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Logistique > Bibliothèque                [+ Nouvel emprunt]  │
│ Exemplaire │ Ouvrage           │ Emprunteur     │ Échéance   │ Statut        │
│ EX-045     │ Le Petit Prince   │ Yassine Benali │ 24/12/2026 │ En cours      │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Bibliothèque          Profil │
├────────────────────────────────┤
│ [+ Nouvel emprunt]             │
│ EX-045 · Le Petit Prince       │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-053-D01 | + Nouvel emprunt | Plus | Haut droite | Primaire | `owner`, `director`, `librarian` | `school.library.manage` | Permission écriture | Toujours | Ouvre modale nouvel emprunt | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_053_ACTION` | BP-SCH-053-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/logistics/library` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/logistics/library` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-053-K01`, `BP-SCH-053-K02`, `BP-SCH-053-K5`, `BP-SCH-053-K6`, `BP-SCH-053-K7`, `BP-SCH-053-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-054"></a>
## 91. BP-SCH-054 — Transport scolaire

- **Route cible :** `/school/logistics/transport`
- **Statut de route dans la fiche :** `/school/logistics/transport` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `transport_manager`
- **But :** Gérer les véhicules, chauffeurs, circuits, arrêts, affectations élèves et contrôle des capacités (Module M07, CIRC-16).
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Transport`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-054, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Logistique > Transport                   [+ Nouveau circuit] │
│ Circuit     │ Véhicule │ Chauffeur │ Places    │ Statut                      │
│ Ligne Nord  │ Bus 01   │ M. Rachid │ 24 / 30   │ Actif                       │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Transport             Profil │
├────────────────────────────────┤
│ Ligne Nord · 24/30 places      │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-054-D01 | + Nouveau circuit | Plus | Haut droite | Primaire | `owner`, `director`, `transport_manager` | `school.transport.manage` | Permission écriture | Toujours | Ouvre modale création circuit | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_054_ACTION` | BP-SCH-054-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/logistics/transport` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/logistics/transport` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-054-K01`, `BP-SCH-054-K02`, `BP-SCH-054-K5`, `BP-SCH-054-K6`, `BP-SCH-054-K7`, `BP-SCH-054-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-055"></a>
## 92. BP-SCH-055 — Échanges Massar

- **Route cible :** `/school/massar`
- **Statut de route dans la fiche :** `/school/massar` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `school_admin`, `pedagogic_director`
- **But :** Importer les fichiers officiels Massar (élèves, identifiants `code_massar`) et exporter les notes/résultats au format compatible Massar.
- **Avant d’ouvrir :** Module M11 actif (dépend de M01, M02).
- **Pour y arriver :** Menu `Massar`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-055, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Massar                                                       │
├──────────────────────────────────────────────────────────────────────────────┤
│ Import / Export Massar                                                       │
│ Importer un fichier Massar (.xlsx/.csv) : [Choisir fichier] [Importer]       │
│ Exporter les notes Massar : Classe [6e A ▼] Période [S1 ▼]  [Exporter]       │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Massar                Profil │
├────────────────────────────────┤
│ [Choisir fichier]   [Importer] │
│ Classe [6e A ▼]     [Exporter] │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-055-D01 | Importer | Upload | Zone import | Primaire | `school_admin`, `director` | `school.massar.import` | Permission | Fichier valide | Importe les élèves Massar | Recharge page | Fichier | Oui | « Import terminé » | `MASSAR_IMPORTED` | BP-SCH-055-K01 |
| BP-SCH-055-D02 | Exporter | Download | Zone export | Secondaire | `pedagogic_director`, `director` | `school.massar.export` | Permission | Classe sélectionnée | Télécharge fichier Massar | Téléchargement | `class_id`, `period_id` | Non | « Export terminé » | `MASSAR_EXPORTED` | BP-SCH-055-K02 |
| BP-SCH-055-D04 | Exporter CSV | — | Zone actions / ligne | Secondaire | `owner` | `sch.read` | Si permission | Si administrable | Exécute l’action avec contrôle serveur | Même page / modale | ID | Oui si sensible | « Action effectuée » | `audit_logs` | BP-SCH-055-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/massar` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/massar` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-055-K01`, `BP-SCH-055-K02`, `BP-SCH-055-K5`, `BP-SCH-055-K6`, `BP-SCH-055-K7`, `BP-SCH-055-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-056"></a>
## 93. BP-SCH-056 — Identité visuelle (Branding)

- **Route cible :** `/school/settings/branding`
- **Statut de route dans la fiche :** `/school/settings/branding` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`
- **But :** Personnaliser le logo et l'en-tête des documents officiels de l'établissement tout en respectant strictement la charte Horizon.
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Branding`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-056, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Paramètres > Branding                        [Enregistrer]   │
│ Logo établissement [Uploader PNG/SVG] · En-tête bulletins [Texte officiel]   │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Branding              Profil │
├────────────────────────────────┤
│ Logo [Uploader] [Enregistrer]  │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-056-D01 | Enregistrer | Plus | Haut droite | Primaire | `owner`, `director` | `school.branding.update` | Permission écriture | Toujours | Sauvegarde le logo et l'en-tête | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_056_ACTION` | BP-SCH-056-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/settings/branding` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/settings/branding` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-056-K01`, `BP-SCH-056-K02`, `BP-SCH-056-K5`, `BP-SCH-056-K6`, `BP-SCH-056-K7`, `BP-SCH-056-K8`, `BP-SCH-056-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-057"></a>
## 94. BP-SCH-057 — Annuaire et dossiers élèves

- **Route cible :** `/school/students`
- **Statut de route dans la fiche :** `/school/students` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `school_admin`, `secretary`, `pedagogic_director`, `admissions`
- **But :** Consulter et gérer les dossiers des élèves inscrits (`students`), leurs responsables légaux (`student_guardians`), leur classe courante et leur historique scolaire.
- **Avant d’ouvrir :** Module M01 actif.
- **Pour y arriver :** Menu `Élèves & familles` → `Élèves`.
- **Après les actions :** `BP-SCH-019` (`/school/documents`).
- **Fiche canonique :** BP-SCH-057, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Élèves & familles > Élèves                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ Élèves de l'établissement                  [+ Nouvel élève] [Exporter CSV]   │
│ Recherche [____________] Classe [Toutes ▼] Statut [Actifs ▼]                 │
│ Code     │ Nom complet    │ Classe │ Responsable   │ Statut │ Actions        │
│ STU-001  │ Yassine Benali │ 6e A   │ K. Benali     │ Actif  │ [Fiche]        │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Élèves                Profil │
├────────────────────────────────┤
│ [+ Nouvel élève]               │
│ ┌────────────────────────────┐ │
│ │ Yassine Benali · 6e A      │ │
│ │ STU-001 · Actif    [Fiche] │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-057-D01 | + Nouvel élève | Plus | Haut droite | Primaire | `school_admin`, `secretary`, `admissions` | `school.students.create` | Permission création | Toujours | Ouvre modale G1 | Modale `BP-SCH-057-MODAL-001` | Aucune | Non | « Élève créé » | `STUDENT_CREATED` | BP-SCH-057-K02 |
| BP-SCH-057-D02 | Exporter CSV | Download | Haut droite | Secondaire | `owner`, `director`, `school_admin` | `school.students.export` | >= 1 ligne | >= 1 ligne | Télécharge CSV filtré | Téléchargement | Filtres actifs | Non | « Export terminé » | `STUDENTS_EXPORTED` | BP-SCH-057-K03 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/students` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/students` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-057-K01`, `BP-SCH-057-K02`, `BP-SCH-057-K03`, `BP-SCH-057-K5`, `BP-SCH-057-K6`, `BP-SCH-057-K7`, `BP-SCH-057-K8`, `BP-SCH-057-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-058"></a>
## 95. BP-SCH-058 — Tâches de l'établissement

- **Route cible :** `/school/tasks`
- **Statut de route dans la fiche :** `/school/tasks` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `school_admin`, `staff`
- **But :** Gérer les tâches internes assignées au personnel de l'établissement.
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Tâches`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-058, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Tâches                               [+ Nouvelle tâche]      │
│ Titre                  │ Assigné à │ Priorité │ Échéance   │ Statut          │
│ Préparer salle examen  │ Staff 1   │ Haute    │ 19/12/2026 │ À faire         │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Tâches                Profil │
├────────────────────────────────┤
│ Préparer salle examen · Haute  │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-058-D01 | + Nouvelle tâche | Plus | Haut droite | Primaire | `owner`, `director`, `school_admin`, `staff` | `school.tasks.create` | Permission écriture | Toujours | Ouvre modale création tâche | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_058_ACTION` | BP-SCH-058-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/tasks` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/tasks` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-058-K01`, `BP-SCH-058-K02`, `BP-SCH-058-K5`, `BP-SCH-058-K6`, `BP-SCH-058-K7`, `BP-SCH-058-K8`, `BP-SCH-058-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-059"></a>
## 96. BP-SCH-059 — Espace de travail (Workspace)

- **Route cible :** `/school/workspace`
- **Statut de route dans la fiche :** `/school/workspace` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `school_admin`, `staff`
- **But :** Vue personnelle de l'espace de travail regroupant tâches assignées, rappels et raccourcis métier.
- **Avant d’ouvrir :** Utilisateur authentifié, module activable correspondant actif.
- **Pour y arriver :** Menu latéral Établissement → `Workspace`.
- **Après les actions :** Retour `/school/dashboard`.
- **Fiche canonique :** BP-SCH-059, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Workspace                                                    │
│ Mes tâches du jour (3) │ Mes demandes en attente (1) │ Raccourcis rapides    │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Workspace             Profil │
├────────────────────────────────┤
│ Mes tâches du jour (3)         │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-059-D01 | + Ajouter rappel | Plus | Haut droite | Primaire | `owner`, `director`, `school_admin`, `staff` | `school.workspace.update` | Permission écriture | Toujours | Ouvre modale ajout rappel | Modale G1 | Saisie formulaire | Non | « Enregistrement effectué » | `BP_SCH_059_ACTION` | BP-SCH-059-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/workspace` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/workspace` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-059-K01`, `BP-SCH-059-K02`, `BP-SCH-059-K5`, `BP-SCH-059-K6`, `BP-SCH-059-K7`, `BP-SCH-059-K8`, `BP-SCH-059-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sch-060"></a>
## 97. BP-SCH-060 — Préparation de la rentrée et passage d'année

- **Route cible :** `/school/year-transition`
- **Statut de route dans la fiche :** `/school/year-transition` `[EXISTANT]`
- **Rôles autorisés :** `owner`, `director`, `pedagogic_director`, `school_admin`
- **But :** Préparer le passage collectif des élèves de l'année en cours vers l'année suivante (promotion au niveau supérieur, redoublement, départ) et générer les réinscriptions.
- **Avant d’ouvrir :** Module M03 actif, année cible créée.
- **Pour y arriver :** Menu `Pédagogie` → `Rentrée`.
- **Après les actions :** `BP-SCH-008` (`/school/academics/years`).
- **Fiche canonique :** BP-SCH-060, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Établissement > Pédagogie > Rentrée                                          │
├──────────────────────────────────────────────────────────────────────────────┤
│ Passage d'année : 2025-2026 → 2026-2027            [Exécuter la transition]  │
│ Élève          │ Classe actuelle │ Décision        │ Classe cible            │
│ Yassine Benali │ 5e A            │ [Admis       ▼] │ [6e A                ▼] │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Rentrée               Profil │
├────────────────────────────────┤
│ 2025-2026 → 2026-2027          │
│ ┌────────────────────────────┐ │
│ │ Yassine Benali (5e A)      │ │
│ │ [Admis ▼] → [6e A ▼]       │ │
│ └────────────────────────────┘ │
│ [Exécuter la transition]       │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SCH-060-D01 | Exécuter la transition | Play | Haut droite | Primaire | `director`, `owner` | `school.year_transition.execute` | Année cible ouverte | >= 1 décision | Crée les inscriptions sur l'année cible | Recharge page | Décisions lot | Oui | « Transition exécutée » | `YEAR_TRANSITION_EXECUTED` | BP-SCH-060-K01 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/school/year-transition` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/school/year-transition` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SCH-060-K01`, `BP-SCH-060-K5`, `BP-SCH-060-K6`, `BP-SCH-060-K7`, `BP-SCH-060-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-prt-001"></a>
## 98. BP-PRT-001 — Tableau de bord enseignant

- **Route cible :** `/portal/teacher`
- **Statut de route dans la fiche :** `/portal/teacher` `[EXISTANT]`
- **Rôles autorisés :** `teacher` (strictement limité à ses classes et matières affectées)
- **But :** Afficher la synthèse quotidienne de l'enseignant : cours du jour, appels à faire, devoirs à corriger et évaluations à venir.
- **Avant d’ouvrir :** Enseignant authentifié avec affectation active (`teacher_assignments`). Module M03 actif.
- **Pour y arriver :** Menu Portail Enseignant → `Tableau de bord`.
- **Après les actions :** Retour `/portal/teacher`.
- **Fiche canonique :** BP-PRT-001, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Enseignant > Tableau de bord                                         │
│ [Mes classes: 4] [Cours aujourd'hui: 3] [Appels en attente: 1] [Notes: 2]    │
│ Prochains cours : 08:30 6e A (Maths) · 10:30 5e B (Maths)                    │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Mon espace            Profil │
├────────────────────────────────┤
│ Classes: 4 | Cours jour: 3     │
│ 08:30 · 6e A Maths [Faire appel]│
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PRT-001-D01 | Faire l'appel | Check | Haut droite | Primaire | `teacher` | `teacher.dashboard.read` | Affectation active | Créneau affecté accessible | Ouvre la page d’appel sans écrire | `/portal/teacher/attendance` | Identifiant du créneau affecté | Non | Page d’appel affichée / « Créneau inaccessible » | `BP_PRT_001_ACTION` | BP-PRT-001-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/teacher` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/teacher` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PRT-001-K01`, `BP-PRT-001-K02`, `BP-PRT-001-K03`, `BP-PRT-001-K04`, `BP-PRT-001-K05`, `BP-PRT-001-K06`, `BP-PRT-001-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-prt-002"></a>
## 99. BP-PRT-002 — Mes classes

- **Route cible :** `/portal/teacher/agenda`
- **Statut de route dans la fiche :** `/portal/teacher/agenda` `[EXISTANT]` (`apps/web/src/app/portal/teacher/agenda/page.tsx`) — agenda hebdomadaire des créneaux affectés, hébergeant « Mes classes » (§12 PED-CLS-02)
- **Rôles autorisés :** `teacher` (strictement limité à ses classes et matières affectées)
- **But :** Consulter la liste des classes et élèves affectés à l'enseignant.
- **Avant d’ouvrir :** Enseignant authentifié avec affectation active (`teacher_assignments`). Module M03 actif.
- **Pour y arriver :** Menu Portail Enseignant → `Mes classes`.
- **Après les actions :** Retour `/portal/teacher`.
- **Fiche canonique :** BP-PRT-002, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Enseignant > Mes classes                                             │
│ Classe │ Niveau │ Matière       │ Effectif │ Actions                         │
│ 6e A   │ 6e     │ Mathématiques │ 28       │ [Élèves] [Notes] [Appel]        │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Mes classes           Profil │
├────────────────────────────────┤
│ 6e A · Maths (28 élèves)       │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PRT-002-D01 | Voir élèves | Check | Haut droite | Primaire | `teacher` | `teacher.classes.read` | Affectation active | Formulaire valide | Affiche la liste des élèves de la classe | Recharge page | Données affectées | Non | « Enregistrement effectué » | `BP_PRT_002_ACTION` | BP-PRT-002-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/teacher/agenda` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/teacher/agenda` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PRT-002-K01`, `BP-PRT-002-K02`, `BP-PRT-002-K5`, `BP-PRT-002-K6`, `BP-PRT-002-K7`, `BP-PRT-002-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-prt-003"></a>
## 100. BP-PRT-003 — Emploi du temps enseignant

- **Route cible :** `/portal/teacher/timetable`
- **Statut de route dans la fiche :** `/portal/teacher/timetable` `[CIBLE]` — route dédiée à créer ; le créneau `/portal/teacher/agenda` appartient à BP-PRT-002 (§12 PED-TIM-01)
- **Rôles autorisés :** `teacher` (strictement limité à ses classes et matières affectées)
- **But :** Consulter l'emploi du temps personnel hebdomadaire de l'enseignant.
- **Avant d’ouvrir :** Enseignant authentifié avec affectation active (`teacher_assignments`). Module M03 actif.
- **Pour y arriver :** Menu Portail Enseignant → `Emploi du temps`.
- **Après les actions :** Retour `/portal/teacher`.
- **Fiche canonique :** BP-PRT-003, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Enseignant > Emploi du temps                                         │
│ Horaire     │ Lundi        │ Mardi        │ Mercredi     │ Jeudi             │
│ 08:30–09:30 │ 6e A (Maths) │ 5e B (Maths) │ —            │ 6e A (Maths)      │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Emploi du temps       Profil │
├────────────────────────────────┤
│ Lundi 08:30 · 6e A Maths (S101)│
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PRT-003-D01 | Exporter PDF | Check | Haut droite | Primaire | `teacher` | `teacher.timetable.read` | Affectation active | Formulaire valide | Télécharge l'emploi du temps PDF | Recharge page | Données affectées | Non | « Enregistrement effectué » | `BP_PRT_003_ACTION` | BP-PRT-003-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/teacher/timetable` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/teacher/timetable` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PRT-003-K01`, `BP-PRT-003-K02`, `BP-PRT-003-K5`, `BP-PRT-003-K6`, `BP-PRT-003-K7`, `BP-PRT-003-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-prt-004"></a>
## 101. BP-PRT-004 — Appel et présences

- **Route cible :** `/portal/teacher/attendance`
- **Statut de route dans la fiche :** `/portal/teacher/attendance` `[EXISTANT]`
- **Rôles autorisés :** `teacher` (strictement limité à ses classes et matières affectées)
- **But :** Réaliser l'appel numérique en début de séance pour les classes affectées (Présent, Absent, Retard).
- **Avant d’ouvrir :** Enseignant authentifié avec affectation active (`teacher_assignments`). Module M03 actif.
- **Pour y arriver :** Menu Portail Enseignant → `Appel`.
- **Après les actions :** Retour `/portal/teacher`.
- **Fiche canonique :** BP-PRT-004, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Enseignant > Appel : 6e A · Maths · 17/12/2026                       │
│ Élève          │ Présent │ Absent │ Retard │ Observation                     │
│ Yassine Benali │ (•)     │ ( )    │ ( )    │ [_____________________________] │
│                                                    [Valider l'appel]         │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Appel 6e A            Profil │
├────────────────────────────────┤
│ Yassine Benali [P] [A] [R]     │
│ [Valider l'appel]              │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PRT-004-D01 | Valider l'appel | Check | Haut droite | Primaire | `teacher` | `teacher.attendance.write` | Affectation active | Formulaire valide | Enregistre les présences de la séance | Recharge page | Données affectées | Non | « Enregistrement effectué » | `BP_PRT_004_ACTION` | BP-PRT-004-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/teacher/attendance` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/teacher/attendance` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PRT-004-K01`, `BP-PRT-004-K02`, `BP-PRT-004-K5`, `BP-PRT-004-K6`, `BP-PRT-004-K7`, `BP-PRT-004-K8`, `BP-PRT-004-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-prt-005"></a>
## 102. BP-PRT-005 — Devoirs et contenus

- **Route cible :** `/portal/teacher/homework`
- **Statut de route dans la fiche :** `/portal/teacher/homework` `[EXISTANT]`
- **Rôles autorisés :** `teacher` (strictement limité à ses classes et matières affectées)
- **But :** Publier des devoirs et ressources pédagogiques pour ses classes et suivre les remises.
- **Avant d’ouvrir :** Enseignant authentifié avec affectation active (`teacher_assignments`). Module M03 actif.
- **Pour y arriver :** Menu Portail Enseignant → `Devoirs`.
- **Après les actions :** Retour `/portal/teacher`.
- **Fiche canonique :** BP-PRT-005, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Enseignant > Devoirs                         [+ Nouveau devoir]      │
│ Titre            │ Classe │ Échéance   │ Remises │ Actions                   │
│ Exercices ch. 4  │ 6e A   │ 20/12/2026 │ 18 / 28 │ [Corriger]                │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Devoirs               Profil │
├────────────────────────────────┤
│ [+ Nouveau devoir]             │
│ Exercices ch. 4 · 6e A (18/28) │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PRT-005-D01 | + Nouveau devoir | Check | Haut droite | Primaire | `teacher` | `teacher.homework.create` | Affectation active | Formulaire valide | Ouvre modale création devoir | Recharge page | Données affectées | Non | « Enregistrement effectué » | `BP_PRT_005_ACTION` | BP-PRT-005-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/teacher/homework` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/teacher/homework` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PRT-005-K01`, `BP-PRT-005-K02`, `BP-PRT-005-K5`, `BP-PRT-005-K6`, `BP-PRT-005-K7`, `BP-PRT-005-K8`, `BP-PRT-005-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-prt-006"></a>
## 103. BP-PRT-006 — Évaluations et notes

- **Route cible :** `/portal/teacher/grades`
- **Statut de route dans la fiche :** `/portal/teacher/grades` `[EXISTANT]`
- **Rôles autorisés :** `teacher` (strictement limité à ses classes et matières affectées)
- **But :** Saisir les notes collectives par évaluation (note, absence, dispense, commentaire) pour ses classes et matières.
- **Avant d’ouvrir :** Enseignant authentifié avec affectation active (`teacher_assignments`). Module M03 actif.
- **Pour y arriver :** Menu Portail Enseignant → `Notes`.
- **Après les actions :** Retour `/portal/teacher`.
- **Fiche canonique :** BP-PRT-006, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Enseignant > Notes : 6e A · Maths · Contrôle n°1                     │
│ Élève          │ Note (/20) │ Absent │ Dispensé │ Commentaire                │
│ Yassine Benali │ [16,50   ] │ [ ]    │ [ ]      │ [Très bien               ] │
│                                                    [Enregistrer les notes]   │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Notes 6e A            Profil │
├────────────────────────────────┤
│ Yassine Benali : [16,50] / 20  │
│ [Enregistrer les notes]        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PRT-006-D01 | Enregistrer les notes | Check | Haut droite | Primaire | `teacher` | `teacher.grades.write` | Affectation active | Formulaire valide | Enregistre les notes saisies | Recharge page | Données affectées | Non | « Enregistrement effectué » | `BP_PRT_006_ACTION` | BP-PRT-006-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/teacher/grades` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/teacher/grades` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PRT-006-K01`, `BP-PRT-006-K02`, `BP-PRT-006-K5`, `BP-PRT-006-K6`, `BP-PRT-006-K7`, `BP-PRT-006-K8`, `BP-PRT-006-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-prt-007"></a>
## 104. BP-PRT-007 — Messagerie enseignant

- **Route cible :** `/portal/teacher/messages`
- **Statut de route dans la fiche :** `/portal/teacher/messages` `[EXISTANT]`
- **Rôles autorisés :** `teacher` (strictement limité à ses classes et matières affectées)
- **But :** Communiquer avec les parents des élèves de ses classes et avec la direction.
- **Avant d’ouvrir :** Enseignant authentifié avec affectation active (`teacher_assignments`). Module M03 actif.
- **Pour y arriver :** Menu Portail Enseignant → `Messagerie`.
- **Après les actions :** Retour `/portal/teacher`.
- **Fiche canonique :** BP-PRT-007, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Enseignant > Messagerie                      [+ Nouveau message]     │
│ Interlocuteur         │ Élève          │ Objet           │ Date     │ Statut │
│ K. Benali (Parent)    │ Yassine Benali │ Suivi maths     │ 17/12/26 │ Lu     │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Messagerie            Profil │
├────────────────────────────────┤
│ K. Benali · Suivi maths        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PRT-007-D01 | + Nouveau message | Check | Haut droite | Primaire | `teacher` | `teacher.messages.send` | Affectation active | Formulaire valide | Ouvre modale envoi message | Recharge page | Données affectées | Non | « Enregistrement effectué » | `BP_PRT_007_ACTION` | BP-PRT-007-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/teacher/messages` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/teacher/messages` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PRT-007-K01`, `BP-PRT-007-K02`, `BP-PRT-007-K5`, `BP-PRT-007-K6`, `BP-PRT-007-K7`, `BP-PRT-007-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-prt-008"></a>
## 105. BP-PRT-008 — Cahier de texte

- **Route cible :** `/portal/teacher/resources`
- **Statut de route dans la fiche :** `/portal/teacher/resources` `[EXISTANT]`
- **Rôles autorisés :** `teacher` (strictement limité à ses classes et matières affectées)
- **But :** Renseigner le contenu des séances effectuées et joindre les supports de cours.
- **Avant d’ouvrir :** Enseignant authentifié avec affectation active (`teacher_assignments`). Module M03 actif.
- **Pour y arriver :** Menu Portail Enseignant → `Cahier de texte`.
- **Après les actions :** Retour `/portal/teacher`.
- **Fiche canonique :** BP-PRT-008, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Enseignant > Cahier de texte                 [+ Nouvelle séance]     │
│ Date     │ Classe │ Matière │ Chapitre / Contenu                             │
│ 17/12/26 │ 6e A   │ Maths   │ Ch. 4 : Fractions et opérations                │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Cahier de texte       Profil │
├────────────────────────────────┤
│ 17/12 · 6e A Maths : Fractions │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PRT-008-D01 | + Nouvelle séance | Check | Haut droite | Primaire | `teacher` | `teacher.textbook.write` | Affectation active | Formulaire valide | Ouvre modale saisie séance | Recharge page | Données affectées | Non | « Enregistrement effectué » | `BP_PRT_008_ACTION` | BP-PRT-008-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/teacher/resources` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/teacher/resources` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PRT-008-K01`, `BP-PRT-008-K02`, `BP-PRT-008-K5`, `BP-PRT-008-K6`, `BP-PRT-008-K7`, `BP-PRT-008-K8`, `BP-PRT-008-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-prt-009"></a>
## 106. BP-PRT-009 — Mes documents enseignant

- **Route cible :** `/portal/teacher/documents`
- **Statut de route dans la fiche :** `/portal/teacher/documents` `[EXISTANT]`
- **Rôles autorisés :** `teacher` (strictement limité à ses classes et matières affectées)
- **But :** Consulter et télécharger ses documents administratifs personnels (attestation de travail, fiches de paie).
- **Avant d’ouvrir :** Enseignant authentifié avec affectation active (`teacher_assignments`). Module M03 actif.
- **Pour y arriver :** Menu Portail Enseignant → `Mes documents`.
- **Après les actions :** Retour `/portal/teacher`.
- **Fiche canonique :** BP-PRT-009, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Enseignant > Mes documents                                           │
│ Document                  │ Date       │ Actions                             │
│ Attestation de travail    │ 01/09/2026 │ [Télécharger PDF]                   │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Mes documents         Profil │
├────────────────────────────────┤
│ Attestation · [Télécharger]    │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PRT-009-D01 | Télécharger PDF | Check | Haut droite | Primaire | `teacher` | `teacher.documents.read` | Affectation active | Formulaire valide | Télécharge le document | Recharge page | Données affectées | Non | « Enregistrement effectué » | `BP_PRT_009_ACTION` | BP-PRT-009-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/teacher/documents` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/teacher/documents` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PRT-009-K01`, `BP-PRT-009-K02`, `BP-PRT-009-K5`, `BP-PRT-009-K6`, `BP-PRT-009-K7`, `BP-PRT-009-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-prt-010"></a>
## 107. BP-PRT-010 — Mon profil enseignant

- **Route cible :** `/portal/teacher/profile`
- **Statut de route dans la fiche :** `/portal/teacher/profile` `[EXISTANT]`
- **Rôles autorisés :** `teacher` (strictement limité à ses classes et matières affectées)
- **But :** Consulter son profil, modifier ses coordonnées autorisées et gérer son mot de passe / MFA.
- **Avant d’ouvrir :** Enseignant authentifié avec affectation active (`teacher_assignments`). Module M03 actif.
- **Pour y arriver :** Menu Portail Enseignant → `Mon profil`.
- **Après les actions :** Retour `/portal/teacher`.
- **Fiche canonique :** BP-PRT-010, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Enseignant > Mon profil                              [Enregistrer]   │
│ Nom : N. Bennani · Email : n.bennani@alpha.ma · Téléphone : [06 00 00 00 00] │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Mon profil            Profil │
├────────────────────────────────┤
│ N. Bennani · [Enregistrer]     │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PRT-010-D01 | Enregistrer | Check | Haut droite | Primaire | `teacher` | `teacher.profile.update` | Affectation active | Formulaire valide | Met à jour les coordonnées | Recharge page | Données affectées | Non | « Enregistrement effectué » | `BP_PRT_010_ACTION` | BP-PRT-010-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/teacher/profile` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/teacher/profile` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PRT-010-K01`, `BP-PRT-010-K02`, `BP-PRT-010-K5`, `BP-PRT-010-K6`, `BP-PRT-010-K7`, `BP-PRT-010-K8`, `BP-PRT-010-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-par-001"></a>
## 108. BP-PAR-001 — Tableau de bord parent

- **Route cible :** `/portal/parent`
- **Statut de route dans la fiche :** `/portal/parent` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Vue synthétique de l'enfant sélectionné (absences récentes, dernières notes publiées, factures dues, annonces).
- **Avant d’ouvrir :** Parent authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Parent → `Tableau de bord`.
- **Après les actions :** Retour `/portal/parent`.
- **Fiche canonique :** BP-PAR-001, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Parent (Enfant : Yassine ▼) > Tableau de bord                        │
│ Tableau de bord parent                             [        Voir détails] │
│ Indicateur, Valeur, Enfant                                                   │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Tableau de bord      Profil │
├────────────────────────────────┤
│ Enfant : [Yassine ▼]           │
│ [Voir détails]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PAR-001-D01 | Voir détails | Check | Haut droite | Primaire | `parent` | `parent.dashboard.read` | Lien actif | Toujours | Ouvre la fiche des enfants rattachés | `/portal/parent/children` | Enfant sélectionné, lien vérifié | Non | Fiche affichée / « Accès refusé » | `BP_PAR_001_ACTION` | BP-PAR-001-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/parent` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/parent` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PAR-001-K01`, `BP-PAR-001-K02`, `BP-PAR-001-K03`, `BP-PAR-001-K04`, `BP-PAR-001-K05`, `BP-PAR-001-K06`, `BP-PAR-001-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-par-002"></a>
## 109. BP-PAR-002 — Mes enfants

- **Route cible :** `/portal/parent/children`
- **Statut de route dans la fiche :** `/portal/parent/children` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter la liste des enfants rattachés au compte parent (multi-établissements le cas échéant) et basculer le contexte actif.
- **Avant d’ouvrir :** Parent authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Parent → `Mes enfants`.
- **Après les actions :** Retour `/portal/parent`.
- **Fiche canonique :** BP-PAR-002, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Parent (Enfant : Yassine ▼) > Mes enfants                            │
│ Mes enfants                                        [        Sélectionner] │
│ Enfant, École, Classe, Statut                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Mes enfants          Profil │
├────────────────────────────────┤
│ Enfant : [Yassine ▼]           │
│ [Sélectionner]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PAR-002-D01 | Sélectionner | Check | Haut droite | Primaire | `parent` | `parent.children.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/parent/children` | Périmètre `parent` | Non | « Action effectuée » | `BP_PAR_002_ACTION` | BP-PAR-002-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/parent/children` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/parent/children` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PAR-002-K01`, `BP-PAR-002-K02`, `BP-PAR-002-K5`, `BP-PAR-002-K6`, `BP-PAR-002-K7`, `BP-PAR-002-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-par-019"></a>
## 110. BP-PAR-019 — Emploi du temps enfant

- **Route cible :** `/portal/parent/timetable`
- **Statut de route dans la fiche :** `/portal/parent/timetable` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter l'emploi du temps publié de l'enfant sélectionné.
- **Avant d’ouvrir :** Parent authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Parent → `Emploi du temps`.
- **Après les actions :** Retour `/portal/parent`.
- **Fiche canonique :** BP-PAR-019, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Parent (Enfant : Yassine ▼) > Emploi du temps                        │
│ Emploi du temps enfant                             [        Exporter PDF] │
│ Horaire, Lundi..Samedi                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Emploi du temps      Profil │
├────────────────────────────────┤
│ Enfant : [Yassine ▼]           │
│ [Exporter PDF]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PAR-019-D01 | Exporter PDF | Check | Haut droite | Primaire | `parent` | `parent.timetable.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/parent/timetable` | Périmètre `parent` | Non | « Action effectuée » | `BP_PAR_019_ACTION` | BP-PAR-019-K02 |
| BP-PAR-019-D03 | Exporter CSV | — | Zone actions / ligne | Secondaire | `parent` (strictement limité à son périmètre : enfants rattachés pour `parent` | `par.read` | Si permission | Si administrable | Exécute l’action avec contrôle serveur | Même page / modale | ID | Oui si sensible | « Action effectuée » | `audit_logs` | BP-PAR-019-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/parent/timetable` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/parent/timetable` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PAR-019-K01`, `BP-PAR-019-K02`, `BP-PAR-019-K5`, `BP-PAR-019-K6`, `BP-PAR-019-K7`, `BP-PAR-019-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-par-003"></a>
## 111. BP-PAR-003 — Cours et ressources

- **Route cible :** `/portal/parent/resources`
- **Statut de route dans la fiche :** `/portal/parent/resources` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter les supports de cours publiés pour la classe de l'enfant.
- **Avant d’ouvrir :** Parent authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Parent → `Cours`.
- **Après les actions :** Retour `/portal/parent`.
- **Fiche canonique :** BP-PAR-003, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Parent (Enfant : Yassine ▼) > Cours                                  │
│ Cours et ressources                                [         Télécharger] │
│ Matière, Titre, Date                                                         │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Cours                Profil │
├────────────────────────────────┤
│ Enfant : [Yassine ▼]           │
│ [Télécharger]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PAR-003-D01 | Télécharger | Check | Haut droite | Primaire | `parent` | `parent.resources.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/parent/resources` | Périmètre `parent` | Non | « Action effectuée » | `BP_PAR_003_ACTION` | BP-PAR-003-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/parent/resources` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/parent/resources` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PAR-003-K01`, `BP-PAR-003-K02`, `BP-PAR-003-K5`, `BP-PAR-003-K6`, `BP-PAR-003-K7`, `BP-PAR-003-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-par-004"></a>
## 112. BP-PAR-004 — Devoirs de l'enfant

- **Route cible :** `/portal/parent/homework`
- **Statut de route dans la fiche :** `/portal/parent/homework` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Suivre les devoirs à faire et les dates d'échéance de l'enfant sélectionné.
- **Avant d’ouvrir :** Parent authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Parent → `Devoirs`.
- **Après les actions :** Retour `/portal/parent`.
- **Fiche canonique :** BP-PAR-004, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Parent (Enfant : Yassine ▼) > Devoirs                                │
│ Devoirs de l'enfant                                [         Voir détail] │
│ Matière, Titre, Échéance, Statut                                             │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Devoirs              Profil │
├────────────────────────────────┤
│ Enfant : [Yassine ▼]           │
│ [Voir détail]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PAR-004-D01 | Voir détail | Check | Haut droite | Primaire | `parent` | `parent.homework.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/parent/homework` | Périmètre `parent` | Non | « Action effectuée » | `BP_PAR_004_ACTION` | BP-PAR-004-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/parent/homework` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/parent/homework` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PAR-004-K01`, `BP-PAR-004-K02`, `BP-PAR-004-K5`, `BP-PAR-004-K6`, `BP-PAR-004-K7`, `BP-PAR-004-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-par-005"></a>
## 113. BP-PAR-005 — Notes et résultats

- **Route cible :** `/portal/parent/grades`
- **Statut de route dans la fiche :** `/portal/parent/grades` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter uniquement les notes publiées de l'enfant sélectionné.
- **Avant d’ouvrir :** Parent authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Parent → `Notes`.
- **Après les actions :** Retour `/portal/parent`.
- **Fiche canonique :** BP-PAR-005, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Parent (Enfant : Yassine ▼) > Notes                                  │
│ Notes et résultats                                 [     Filtrer période] │
│ Matière, Évaluation, Note, Appréciation                                      │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Notes                Profil │
├────────────────────────────────┤
│ Enfant : [Yassine ▼]           │
│ [Filtrer période]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PAR-005-D01 | Filtrer période | Check | Haut droite | Primaire | `parent` | `parent.grades.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/parent/grades` | Périmètre `parent` | Non | « Action effectuée » | `BP_PAR_005_ACTION` | BP-PAR-005-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/parent/grades` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/parent/grades` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PAR-005-K01`, `BP-PAR-005-K02`, `BP-PAR-005-K5`, `BP-PAR-005-K6`, `BP-PAR-005-K7`, `BP-PAR-005-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-par-006"></a>
## 114. BP-PAR-006 — Bulletins scolaires

- **Route cible :** `/portal/parent/bulletins`
- **Statut de route dans la fiche :** `/portal/parent/bulletins` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Télécharger les bulletins officiels publiés de l'enfant sélectionné.
- **Avant d’ouvrir :** Parent authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Parent → `Bulletins`.
- **Après les actions :** Retour `/portal/parent`.
- **Fiche canonique :** BP-PAR-006, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Parent (Enfant : Yassine ▼) > Bulletins                              │
│ Bulletins scolaires                                [     Télécharger PDF] │
│ Période, Moyenne, Rang, Statut                                               │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Bulletins            Profil │
├────────────────────────────────┤
│ Enfant : [Yassine ▼]           │
│ [Télécharger PDF]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PAR-006-D01 | Télécharger PDF | Check | Haut droite | Primaire | `parent` | `parent.bulletins.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/parent/bulletins` | Périmètre `parent` | Non | « Action effectuée » | `BP_PAR_006_ACTION` | BP-PAR-006-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/parent/bulletins` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/parent/bulletins` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PAR-006-K01`, `BP-PAR-006-K02`, `BP-PAR-006-K5`, `BP-PAR-006-K6`, `BP-PAR-006-K7`, `BP-PAR-006-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-par-007"></a>
## 115. BP-PAR-007 — Absences et retards

- **Route cible :** `/portal/parent/attendance`
- **Statut de route dans la fiche :** `/portal/parent/attendance` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter les absences/retards de l'enfant et soumettre un justificatif.
- **Avant d’ouvrir :** Parent authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Parent → `Absences`.
- **Après les actions :** Retour `/portal/parent`.
- **Fiche canonique :** BP-PAR-007, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Parent (Enfant : Yassine ▼) > Absences                               │
│ Absences et retards                                [           Justifier] │
│ Date, Type, Motif, Statut                                                    │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Absences             Profil │
├────────────────────────────────┤
│ Enfant : [Yassine ▼]           │
│ [Justifier]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PAR-007-D01 | Justifier | Check | Haut droite | Primaire | `parent` | `parent.attendance.justify` | Lien actif | Toujours | Exécute l'action métier | `/portal/parent/attendance` | Périmètre `parent` | Non | « Action effectuée » | `BP_PAR_007_ACTION` | BP-PAR-007-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/parent/attendance` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/parent/attendance` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PAR-007-K01`, `BP-PAR-007-K02`, `BP-PAR-007-K5`, `BP-PAR-007-K6`, `BP-PAR-007-K7`, `BP-PAR-007-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-par-008"></a>
## 116. BP-PAR-008 — Discipline enfant

- **Route cible :** `/portal/parent/discipline`
- **Statut de route dans la fiche :** `/portal/parent/discipline` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter les incidents ou valorisations publiés concernant l'enfant.
- **Avant d’ouvrir :** Parent authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Parent → `Discipline`.
- **Après les actions :** Retour `/portal/parent`.
- **Fiche canonique :** BP-PAR-008, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Parent (Enfant : Yassine ▼) > Discipline                             │
│ Discipline enfant                                  [   Accuser réception] │
│ Date, Type, Observation, Statut                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Discipline           Profil │
├────────────────────────────────┤
│ Enfant : [Yassine ▼]           │
│ [Accuser réception]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PAR-008-D01 | Accuser réception | Check | Haut droite | Primaire | `parent` | `parent.discipline.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/parent/discipline` | Périmètre `parent` | Non | « Action effectuée » | `BP_PAR_008_ACTION` | BP-PAR-008-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/parent/discipline` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/parent/discipline` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PAR-008-K01`, `BP-PAR-008-K02`, `BP-PAR-008-K5`, `BP-PAR-008-K6`, `BP-PAR-008-K7`, `BP-PAR-008-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-par-009"></a>
## 117. BP-PAR-009 — Finance et factures famille

- **Route cible :** `/portal/parent/finance`
- **Statut de route dans la fiche :** `/portal/parent/finance` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter les factures scolaires, paiements effectués et reçus en MAD de la famille.
- **Avant d’ouvrir :** Parent authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Parent → `Finance`.
- **Après les actions :** Retour `/portal/parent`.
- **Fiche canonique :** BP-PAR-009, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Parent (Enfant : Yassine ▼) > Finance                                │
│ Finance et factures famille                        [    Télécharger reçu] │
│ Facture, Montant, Payé, Reste dû, Statut                                     │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Finance              Profil │
├────────────────────────────────┤
│ Enfant : [Yassine ▼]           │
│ [Télécharger reçu]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PAR-009-D01 | Télécharger reçu | Check | Haut droite | Primaire | `parent` | `parent.finance.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/parent/finance` | Périmètre `parent` | Non | « Action effectuée » | `BP_PAR_009_ACTION` | BP-PAR-009-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/parent/finance` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/parent/finance` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PAR-009-K01`, `BP-PAR-009-K02`, `BP-PAR-009-K5`, `BP-PAR-009-K6`, `BP-PAR-009-K7`, `BP-PAR-009-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-par-010"></a>
## 118. BP-PAR-010 — Autorisations parentales

- **Route cible :** `/portal/parent/authorizations`
- **Statut de route dans la fiche :** `/portal/parent/authorizations` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Signer ou refuser les autorisations parentales (sorties scolaires, activités, CIRC-14).
- **Avant d’ouvrir :** Parent authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Parent → `Autorisations`.
- **Après les actions :** Retour `/portal/parent`.
- **Fiche canonique :** BP-PAR-010, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Parent (Enfant : Yassine ▼) > Autorisations                          │
│ Autorisations parentales                           [              Signer] │
│ Objet, Date limite, Statut                                                   │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Autorisations        Profil │
├────────────────────────────────┤
│ Enfant : [Yassine ▼]           │
│ [Signer]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PAR-010-D01 | Signer | Check | Haut droite | Primaire | `parent` | `parent.authorizations.decide` | Lien actif | Toujours | Exécute l'action métier | `/portal/parent/authorizations` | Périmètre `parent` | Non | « Action effectuée » | `BP_PAR_010_ACTION` | BP-PAR-010-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/parent/authorizations` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/parent/authorizations` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PAR-010-K01`, `BP-PAR-010-K02`, `BP-PAR-010-K5`, `BP-PAR-010-K6`, `BP-PAR-010-K7`, `BP-PAR-010-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-par-011"></a>
## 119. BP-PAR-011 — Transport scolaire enfant

- **Route cible :** `/portal/parent/transport`
- **Statut de route dans la fiche :** `/portal/parent/transport` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter le circuit, l'arrêt et les horaires de transport de l'enfant.
- **Avant d’ouvrir :** Parent authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Parent → `Transport`.
- **Après les actions :** Retour `/portal/parent`.
- **Fiche canonique :** BP-PAR-011, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Parent (Enfant : Yassine ▼) > Transport                              │
│ Transport scolaire enfant                          [        Voir circuit] │
│ Circuit, Arrêt, Horaire, Véhicule                                            │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Transport            Profil │
├────────────────────────────────┤
│ Enfant : [Yassine ▼]           │
│ [Voir circuit]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PAR-011-D01 | Voir circuit | Check | Haut droite | Primaire | `parent` | `parent.transport.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/parent/transport` | Périmètre `parent` | Non | « Action effectuée » | `BP_PAR_011_ACTION` | BP-PAR-011-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/parent/transport` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/parent/transport` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PAR-011-K01`, `BP-PAR-011-K02`, `BP-PAR-011-K5`, `BP-PAR-011-K6`, `BP-PAR-011-K7`, `BP-PAR-011-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-par-012"></a>
## 120. BP-PAR-012 — Cantine enfant

- **Route cible :** `/portal/parent/cantine`
- **Statut de route dans la fiche :** `/portal/parent/cantine` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter les menus de la semaine et gérer les réservations cantine de l'enfant.
- **Avant d’ouvrir :** Parent authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Parent → `Cantine`.
- **Après les actions :** Retour `/portal/parent`.
- **Fiche canonique :** BP-PAR-012, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Parent (Enfant : Yassine ▼) > Cantine                                │
│ Cantine enfant                                     [            Réserver] │
│ Date, Menu, Statut réservation                                               │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Cantine              Profil │
├────────────────────────────────┤
│ Enfant : [Yassine ▼]           │
│ [Réserver]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PAR-012-D01 | Réserver | Check | Haut droite | Primaire | `parent` | `parent.canteen.reserve` | Lien actif | Toujours | Exécute l'action métier | `/portal/parent/cantine` | Périmètre `parent` | Non | « Action effectuée » | `BP_PAR_012_ACTION` | BP-PAR-012-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/parent/cantine` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/parent/cantine` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PAR-012-K01`, `BP-PAR-012-K02`, `BP-PAR-012-K5`, `BP-PAR-012-K6`, `BP-PAR-012-K7`, `BP-PAR-012-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-par-013"></a>
## 121. BP-PAR-013 — Santé scolaire enfant

- **Route cible :** `/portal/parent/health`
- **Statut de route dans la fiche :** `/portal/parent/health` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter les visites à l'infirmerie et le suivi PAI autorisé de l'enfant.
- **Avant d’ouvrir :** Parent authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Parent → `Santé`.
- **Après les actions :** Retour `/portal/parent`.
- **Fiche canonique :** BP-PAR-013, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Parent (Enfant : Yassine ▼) > Santé                                  │
│ Santé scolaire enfant                              [          Voir fiche] │
│ Date, Motif, Soin                                                            │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Santé                Profil │
├────────────────────────────────┤
│ Enfant : [Yassine ▼]           │
│ [Voir fiche]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PAR-013-D01 | Voir fiche | Check | Haut droite | Primaire | `parent` | `parent.health.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/parent/health` | Périmètre `parent` | Non | « Action effectuée » | `BP_PAR_013_ACTION` | BP-PAR-013-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/parent/health` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/parent/health` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PAR-013-K01`, `BP-PAR-013-K02`, `BP-PAR-013-K5`, `BP-PAR-013-K6`, `BP-PAR-013-K7`, `BP-PAR-013-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-par-014"></a>
## 122. BP-PAR-014 — Documents famille

- **Route cible :** `/portal/parent/documents`
- **Statut de route dans la fiche :** `/portal/parent/documents` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Télécharger les attestations et demander un document administratif.
- **Avant d’ouvrir :** Parent authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Parent → `Documents`.
- **Après les actions :** Retour `/portal/parent`.
- **Fiche canonique :** BP-PAR-014, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Parent (Enfant : Yassine ▼) > Documents                              │
│ Documents famille                                  [   Demander document] │
│ Document, Date, Statut                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Documents            Profil │
├────────────────────────────────┤
│ Enfant : [Yassine ▼]           │
│ [Demander document]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PAR-014-D01 | Demander document | Check | Haut droite | Primaire | `parent` | `parent.documents.request` | Lien actif | Toujours | Exécute l'action métier | `/portal/parent/documents` | Périmètre `parent` | Non | « Action effectuée » | `BP_PAR_014_ACTION` | BP-PAR-014-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/parent/documents` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/parent/documents` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PAR-014-K01`, `BP-PAR-014-K02`, `BP-PAR-014-K5`, `BP-PAR-014-K6`, `BP-PAR-014-K7`, `BP-PAR-014-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-par-015"></a>
## 123. BP-PAR-015 — Messagerie parent

- **Route cible :** `/portal/parent/messages`
- **Statut de route dans la fiche :** `/portal/parent/messages` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Échanger avec les enseignants de l'enfant et l'administration.
- **Avant d’ouvrir :** Parent authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Parent → `Messagerie`.
- **Après les actions :** Retour `/portal/parent`.
- **Fiche canonique :** BP-PAR-015, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Parent (Enfant : Yassine ▼) > Messagerie                             │
│ Messagerie parent                                  [   + Nouveau message] │
│ Interlocuteur, Objet, Date, Statut                                           │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Messagerie           Profil │
├────────────────────────────────┤
│ Enfant : [Yassine ▼]           │
│ [+ Nouveau message]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PAR-015-D01 | + Nouveau message | Check | Haut droite | Primaire | `parent` | `parent.messages.send` | Lien actif | Toujours | Exécute l'action métier | `/portal/parent/messages` | Périmètre `parent` | Non | « Action effectuée » | `BP_PAR_015_ACTION` | BP-PAR-015-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/parent/messages` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/parent/messages` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PAR-015-K01`, `BP-PAR-015-K02`, `BP-PAR-015-K5`, `BP-PAR-015-K6`, `BP-PAR-015-K7`, `BP-PAR-015-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-par-016"></a>
## 124. BP-PAR-016 — Agenda et événements

- **Route cible :** `/portal/parent/calendar`
- **Statut de route dans la fiche :** `/portal/parent/calendar` `[CIBLE]` — route dédiée à créer (§12 COM-CAL-01)
- **Rôles autorisés :** `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter le calendrier des événements, réunions et vacances scolaires.
- **Avant d’ouvrir :** Parent authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Parent → `Agenda`.
- **Après les actions :** Retour `/portal/parent`.
- **Fiche canonique :** BP-PAR-016, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Parent (Enfant : Yassine ▼) > Agenda                                 │
│ Agenda et événements                               [  Ajouter calendrier] │
│ Date, Événement, Lieu                                                        │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Agenda               Profil │
├────────────────────────────────┤
│ Enfant : [Yassine ▼]           │
│ [Ajouter calendrier]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PAR-016-D01 | Ajouter calendrier | Check | Haut droite | Primaire | `parent` | `parent.agenda.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/parent/calendar` | Périmètre `parent` | Non | « Action effectuée » | `BP_PAR_016_ACTION` | BP-PAR-016-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/parent/calendar` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/parent/calendar` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PAR-016-K01`, `BP-PAR-016-K02`, `BP-PAR-016-K5`, `BP-PAR-016-K6`, `BP-PAR-016-K7`, `BP-PAR-016-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-par-017"></a>
## 125. BP-PAR-017 — Notifications parent

- **Route cible :** `/portal/parent/notifications`
- **Statut de route dans la fiche :** `/portal/parent/notifications` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter l'historique des notifications reçues.
- **Avant d’ouvrir :** Parent authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Parent → `Notifications`.
- **Après les actions :** Retour `/portal/parent`.
- **Fiche canonique :** BP-PAR-017, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Parent (Enfant : Yassine ▼) > Notifications                          │
│ Notifications parent                               [     Tout marquer lu] │
│ Date, Titre, Lu                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Notifications        Profil │
├────────────────────────────────┤
│ Enfant : [Yassine ▼]           │
│ [Tout marquer lu]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PAR-017-D01 | Tout marquer lu | Check | Haut droite | Primaire | `parent` | `parent.notifications.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/parent/notifications` | Périmètre `parent` | Non | « Action effectuée » | `BP_PAR_017_ACTION` | BP-PAR-017-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/parent/notifications` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/parent/notifications` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PAR-017-K01`, `BP-PAR-017-K02`, `BP-PAR-017-K5`, `BP-PAR-017-K6`, `BP-PAR-017-K7`, `BP-PAR-017-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-par-018"></a>
## 126. BP-PAR-018 — Mon profil parent

- **Route cible :** `/portal/parent/profile`
- **Statut de route dans la fiche :** `/portal/parent/profile` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `parent` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Mettre à jour ses coordonnées de contact et préférences de notification.
- **Avant d’ouvrir :** Parent authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Parent → `Mon profil`.
- **Après les actions :** Retour `/portal/parent`.
- **Fiche canonique :** BP-PAR-018, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Parent (Enfant : Yassine ▼) > Mon profil                             │
│ Mon profil parent                                  [         Enregistrer] │
│ Nom, Email, Téléphone                                                        │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Mon profil           Profil │
├────────────────────────────────┤
│ Enfant : [Yassine ▼]           │
│ [Enregistrer]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-PAR-018-D01 | Enregistrer | Check | Haut droite | Primaire | `parent` | `parent.profile.update` | Lien actif | Toujours | Exécute l'action métier | `/portal/parent/profile` | Périmètre `parent` | Non | « Action effectuée » | `BP_PAR_018_ACTION` | BP-PAR-018-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/parent/profile` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/parent/profile` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-PAR-018-K01`, `BP-PAR-018-K02`, `BP-PAR-018-K5`, `BP-PAR-018-K6`, `BP-PAR-018-K7`, `BP-PAR-018-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-stu-001"></a>
## 127. BP-STU-001 — Tableau de bord élève

- **Route cible :** `/portal/student`
- **Statut de route dans la fiche :** `/portal/student` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Vue quotidienne de l'élève : prochains cours, devoirs à rendre, dernières notes publiées.
- **Avant d’ouvrir :** Élève authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Élève → `Tableau de bord`.
- **Après les actions :** Retour `/portal/student`.
- **Fiche canonique :** BP-STU-001, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Élève > Tableau de bord                                              │
│ Tableau de bord élève                              [        Voir devoirs] │
│ Indicateur, Valeur                                                           │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Tableau de bord      Profil │
├────────────────────────────────┤
│ [Voir devoirs]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-STU-001-D01 | Voir devoirs | Check | Haut droite | Primaire | `student` | `student.dashboard.read` | Lien actif | Toujours | Ouvre la liste des devoirs publiés | `/portal/student/homework` | Inscription personnelle vérifiée | Non | Liste affichée / « Accès refusé » | `BP_STU_001_ACTION` | BP-STU-001-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/student` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/student` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-STU-001-K01`, `BP-STU-001-K02`, `BP-STU-001-K03`, `BP-STU-001-K04`, `BP-STU-001-K05`, `BP-STU-001-K06`, `BP-STU-001-K07`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-stu-002"></a>
## 128. BP-STU-002 — Mes matières

- **Route cible :** `/portal/student/subjects`
- **Statut de route dans la fiche :** `/portal/student/subjects` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter la liste des matières suivies, coefficients et enseignants.
- **Avant d’ouvrir :** Élève authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Élève → `Mes matières`.
- **Après les actions :** Retour `/portal/student`.
- **Fiche canonique :** BP-STU-002, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Élève > Mes matières                                                 │
│ Mes matières                                       [          Voir cours] │
│ Matière, Enseignant, Coefficient                                             │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Mes matières         Profil │
├────────────────────────────────┤
│ [Voir cours]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-STU-002-D01 | Voir cours | Check | Haut droite | Primaire | `student` | `student.subjects.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/student/subjects` | Périmètre `student` | Non | « Action effectuée » | `BP_STU_002_ACTION` | BP-STU-002-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/student/subjects` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/student/subjects` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-STU-002-K01`, `BP-STU-002-K02`, `BP-STU-002-K5`, `BP-STU-002-K6`, `BP-STU-002-K7`, `BP-STU-002-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-stu-003"></a>
## 129. BP-STU-003 — Emploi du temps élève

- **Route cible :** `/portal/student/timetable`
- **Statut de route dans la fiche :** `/portal/student/timetable` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter son emploi du temps hebdomadaire publié.
- **Avant d’ouvrir :** Élève authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Élève → `Emploi du temps`.
- **Après les actions :** Retour `/portal/student`.
- **Fiche canonique :** BP-STU-003, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Élève > Emploi du temps                                              │
│ Emploi du temps élève                              [        Exporter PDF] │
│ Horaire, Lundi..Samedi                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Emploi du temps      Profil │
├────────────────────────────────┤
│ [Exporter PDF]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-STU-003-D01 | Exporter PDF | Check | Haut droite | Primaire | `student` | `student.timetable.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/student/timetable` | Périmètre `student` | Non | « Action effectuée » | `BP_STU_003_ACTION` | BP-STU-003-K02 |
| BP-STU-003-D03 | Exporter CSV | — | Zone actions / ligne | Secondaire | `student` (strictement limité à son périmètre : enfants rattachés pour `parent` | `stu.read` | Si permission | Si administrable | Exécute l’action avec contrôle serveur | Même page / modale | ID | Oui si sensible | « Action effectuée » | `audit_logs` | BP-STU-003-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/student/timetable` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/student/timetable` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-STU-003-K01`, `BP-STU-003-K02`, `BP-STU-003-K5`, `BP-STU-003-K6`, `BP-STU-003-K7`, `BP-STU-003-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-stu-004"></a>
## 130. BP-STU-004 — Cours et ressources élève

- **Route cible :** `/portal/student/resources`
- **Statut de route dans la fiche :** `/portal/student/resources` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Accéder aux supports de cours publiés par ses enseignants.
- **Avant d’ouvrir :** Élève authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Élève → `Cours`.
- **Après les actions :** Retour `/portal/student`.
- **Fiche canonique :** BP-STU-004, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Élève > Cours                                                        │
│ Cours et ressources élève                          [         Télécharger] │
│ Matière, Support, Date                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Cours                Profil │
├────────────────────────────────┤
│ [Télécharger]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-STU-004-D01 | Télécharger | Check | Haut droite | Primaire | `student` | `student.resources.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/student/resources` | Périmètre `student` | Non | « Action effectuée » | `BP_STU_004_ACTION` | BP-STU-004-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/student/resources` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/student/resources` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-STU-004-K01`, `BP-STU-004-K02`, `BP-STU-004-K5`, `BP-STU-004-K6`, `BP-STU-004-K7`, `BP-STU-004-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-stu-005"></a>
## 131. BP-STU-005 — Cahier de texte élève

- **Route cible :** `/portal/student/homework`
- **Statut de route dans la fiche :** `/portal/student/homework` `[CIBLE]` — route dédiée à créer ; BP-STU-006 « Devoirs élève » occupe `/portal/student/assignments` (§12 PED-HOM-01)
- **Rôles autorisés :** `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter le résumé des séances de cours effectuées.
- **Avant d’ouvrir :** Élève authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Élève → `Cahier de texte`.
- **Après les actions :** Retour `/portal/student`.
- **Fiche canonique :** BP-STU-005, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Élève > Cahier de texte                                              │
│ Cahier de texte élève                              [     Filtrer matière] │
│ Date, Matière, Contenu                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Cahier de texte      Profil │
├────────────────────────────────┤
│ [Filtrer matière]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-STU-005-D01 | Filtrer matière | Check | Haut droite | Primaire | `student` | `student.textbook.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/student/homework` | Périmètre `student` | Non | « Action effectuée » | `BP_STU_005_ACTION` | BP-STU-005-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/student/homework` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/student/homework` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-STU-005-K01`, `BP-STU-005-K02`, `BP-STU-005-K5`, `BP-STU-005-K6`, `BP-STU-005-K7`, `BP-STU-005-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-stu-006"></a>
## 132. BP-STU-006 — Devoirs élève

- **Route cible :** `/portal/student/assignments`
- **Statut de route dans la fiche :** `/portal/student/assignments` `[CIBLE]` — route dédiée à créer ; BP-STU-005 « Cahier de texte » occupe `/portal/student/assignments` (§12 PED-HOM-01)
- **Rôles autorisés :** `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter ses devoirs et déposer un travail en ligne.
- **Avant d’ouvrir :** Élève authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Élève → `Devoirs`.
- **Après les actions :** Retour `/portal/student`.
- **Fiche canonique :** BP-STU-006, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Élève > Devoirs                                                      │
│ Devoirs élève                                      [      Déposer devoir] │
│ Matière, Titre, Échéance, Statut                                             │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Devoirs              Profil │
├────────────────────────────────┤
│ [Déposer devoir]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-STU-006-D01 | Déposer devoir | Check | Haut droite | Primaire | `student` | `student.homework.submit` | Lien actif | Toujours | Exécute l'action métier | `/portal/student/assignments` | Périmètre `student` | Non | « Action effectuée » | `BP_STU_006_ACTION` | BP-STU-006-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/student/assignments` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/student/assignments` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-STU-006-K01`, `BP-STU-006-K02`, `BP-STU-006-K5`, `BP-STU-006-K6`, `BP-STU-006-K7`, `BP-STU-006-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-stu-007"></a>
## 133. BP-STU-007 — Évaluations élève

- **Route cible :** `/portal/student/evaluations`
- **Statut de route dans la fiche :** `/portal/student/evaluations` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter le calendrier des évaluations à venir.
- **Avant d’ouvrir :** Élève authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Élève → `Évaluations`.
- **Après les actions :** Retour `/portal/student`.
- **Fiche canonique :** BP-STU-007, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Élève > Évaluations                                                  │
│ Évaluations élève                                  [         Voir détail] │
│ Date, Matière, Titre                                                         │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Évaluations          Profil │
├────────────────────────────────┤
│ [Voir détail]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-STU-007-D01 | Voir détail | Check | Haut droite | Primaire | `student` | `student.evaluations.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/student/evaluations` | Périmètre `student` | Non | « Action effectuée » | `BP_STU_007_ACTION` | BP-STU-007-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/student/evaluations` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/student/evaluations` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-STU-007-K01`, `BP-STU-007-K02`, `BP-STU-007-K5`, `BP-STU-007-K6`, `BP-STU-007-K7`, `BP-STU-007-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-stu-008"></a>
## 134. BP-STU-008 — Notes et résultats élève

- **Route cible :** `/portal/student/grades`
- **Statut de route dans la fiche :** `/portal/student/grades` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter uniquement ses notes publiées (aucune note d'un autre élève).
- **Avant d’ouvrir :** Élève authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Élève → `Notes`.
- **Après les actions :** Retour `/portal/student`.
- **Fiche canonique :** BP-STU-008, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Élève > Notes                                                        │
│ Notes et résultats élève                           [     Filtrer période] │
│ Matière, Évaluation, Note                                                    │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Notes                Profil │
├────────────────────────────────┤
│ [Filtrer période]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-STU-008-D01 | Filtrer période | Check | Haut droite | Primaire | `student` | `student.grades.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/student/grades` | Périmètre `student` | Non | « Action effectuée » | `BP_STU_008_ACTION` | BP-STU-008-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/student/grades` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/student/grades` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-STU-008-K01`, `BP-STU-008-K02`, `BP-STU-008-K5`, `BP-STU-008-K6`, `BP-STU-008-K7`, `BP-STU-008-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-stu-009"></a>
## 135. BP-STU-009 — Bulletins élève

- **Route cible :** `/portal/student/bulletins`
- **Statut de route dans la fiche :** `/portal/student/bulletins` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Télécharger ses bulletins officiels publiés.
- **Avant d’ouvrir :** Élève authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Élève → `Bulletins`.
- **Après les actions :** Retour `/portal/student`.
- **Fiche canonique :** BP-STU-009, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Élève > Bulletins                                                    │
│ Bulletins élève                                    [     Télécharger PDF] │
│ Période, Moyenne, Statut                                                     │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Bulletins            Profil │
├────────────────────────────────┤
│ [Télécharger PDF]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-STU-009-D01 | Télécharger PDF | Check | Haut droite | Primaire | `student` | `student.bulletins.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/student/bulletins` | Périmètre `student` | Non | « Action effectuée » | `BP_STU_009_ACTION` | BP-STU-009-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/student/bulletins` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/student/bulletins` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-STU-009-K01`, `BP-STU-009-K02`, `BP-STU-009-K5`, `BP-STU-009-K6`, `BP-STU-009-K7`, `BP-STU-009-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-stu-010"></a>
## 136. BP-STU-010 — Assiduité élève

- **Route cible :** `/portal/student/attendance`
- **Statut de route dans la fiche :** `/portal/student/attendance` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter son historique d'absences et retards.
- **Avant d’ouvrir :** Élève authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Élève → `Assiduité`.
- **Après les actions :** Retour `/portal/student`.
- **Fiche canonique :** BP-STU-010, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Élève > Assiduité                                                    │
│ Assiduité élève                                    [         Voir détail] │
│ Date, Type, Statut                                                           │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Assiduité            Profil │
├────────────────────────────────┤
│ [Voir détail]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-STU-010-D01 | Voir détail | Check | Haut droite | Primaire | `student` | `student.attendance.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/student/attendance` | Périmètre `student` | Non | « Action effectuée » | `BP_STU_010_ACTION` | BP-STU-010-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/student/attendance` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/student/attendance` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-STU-010-K01`, `BP-STU-010-K02`, `BP-STU-010-K5`, `BP-STU-010-K6`, `BP-STU-010-K7`, `BP-STU-010-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-stu-011"></a>
## 137. BP-STU-011 — Discipline élève

- **Route cible :** `/portal/student/discipline`
- **Statut de route dans la fiche :** `/portal/student/discipline` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter ses observations et valorisations disciplinaires.
- **Avant d’ouvrir :** Élève authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Élève → `Discipline`.
- **Après les actions :** Retour `/portal/student`.
- **Fiche canonique :** BP-STU-011, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Élève > Discipline                                                   │
│ Discipline élève                                   [         Voir détail] │
│ Date, Type, Observation                                                      │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Discipline           Profil │
├────────────────────────────────┤
│ [Voir détail]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-STU-011-D01 | Voir détail | Check | Haut droite | Primaire | `student` | `student.discipline.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/student/discipline` | Périmètre `student` | Non | « Action effectuée » | `BP_STU_011_ACTION` | BP-STU-011-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/student/discipline` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/student/discipline` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-STU-011-K01`, `BP-STU-011-K02`, `BP-STU-011-K5`, `BP-STU-011-K6`, `BP-STU-011-K7`, `BP-STU-011-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-stu-012"></a>
## 138. BP-STU-012 — Bibliothèque élève

- **Route cible :** `/portal/student/library`
- **Statut de route dans la fiche :** `/portal/student/library` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter ses emprunts en cours et réserver un ouvrage disponible.
- **Avant d’ouvrir :** Élève authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Élève → `Bibliothèque`.
- **Après les actions :** Retour `/portal/student`.
- **Fiche canonique :** BP-STU-012, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Élève > Bibliothèque                                                 │
│ Bibliothèque élève                                 [            Réserver] │
│ Ouvrage, Échéance, Statut                                                    │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Bibliothèque         Profil │
├────────────────────────────────┤
│ [Réserver]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-STU-012-D01 | Réserver | Check | Haut droite | Primaire | `student` | `student.library.reserve` | Lien actif | Toujours | Exécute l'action métier | `/portal/student/library` | Périmètre `student` | Non | « Action effectuée » | `BP_STU_012_ACTION` | BP-STU-012-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/student/library` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/student/library` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-STU-012-K01`, `BP-STU-012-K02`, `BP-STU-012-K5`, `BP-STU-012-K6`, `BP-STU-012-K7`, `BP-STU-012-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-stu-013"></a>
## 139. BP-STU-013 — Transport élève

- **Route cible :** `/portal/student/transport`
- **Statut de route dans la fiche :** `/portal/student/transport` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter son circuit et ses horaires de ramassage scolaire.
- **Avant d’ouvrir :** Élève authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Élève → `Transport`.
- **Après les actions :** Retour `/portal/student`.
- **Fiche canonique :** BP-STU-013, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Élève > Transport                                                    │
│ Transport élève                                    [          Voir arrêt] │
│ Circuit, Arrêt, Horaire                                                      │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Transport            Profil │
├────────────────────────────────┤
│ [Voir arrêt]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-STU-013-D01 | Voir arrêt | Check | Haut droite | Primaire | `student` | `student.transport.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/student/transport` | Périmètre `student` | Non | « Action effectuée » | `BP_STU_013_ACTION` | BP-STU-013-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/student/transport` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/student/transport` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-STU-013-K01`, `BP-STU-013-K02`, `BP-STU-013-K5`, `BP-STU-013-K6`, `BP-STU-013-K7`, `BP-STU-013-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-stu-014"></a>
## 140. BP-STU-014 — Cantine élève

- **Route cible :** `/portal/student/canteen`
- **Statut de route dans la fiche :** `/portal/student/canteen` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter les menus de la semaine à la cantine.
- **Avant d’ouvrir :** Élève authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Élève → `Cantine`.
- **Après les actions :** Retour `/portal/student`.
- **Fiche canonique :** BP-STU-014, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Élève > Cantine                                                      │
│ Cantine élève                                      [           Voir menu] │
│ Date, Menu                                                                   │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Cantine              Profil │
├────────────────────────────────┤
│ [Voir menu]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-STU-014-D01 | Voir menu | Check | Haut droite | Primaire | `student` | `student.canteen.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/student/canteen` | Périmètre `student` | Non | « Action effectuée » | `BP_STU_014_ACTION` | BP-STU-014-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/student/canteen` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/student/canteen` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-STU-014-K01`, `BP-STU-014-K02`, `BP-STU-014-K5`, `BP-STU-014-K6`, `BP-STU-014-K7`, `BP-STU-014-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-stu-015"></a>
## 141. BP-STU-015 — Mes demandes élève

- **Route cible :** `/portal/student/requests`
- **Statut de route dans la fiche :** `/portal/student/requests` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Soumettre une demande administrative (attestation, carte scolaire) sans pouvoir modifier son identité.
- **Avant d’ouvrir :** Élève authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Élève → `Mes demandes`.
- **Après les actions :** Retour `/portal/student`.
- **Fiche canonique :** BP-STU-015, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Élève > Mes demandes                                                 │
│ Mes demandes élève                                 [  + Nouvelle demande] │
│ Type, Date, Statut                                                           │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Mes demandes         Profil │
├────────────────────────────────┤
│ [+ Nouvelle demande]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-STU-015-D01 | + Nouvelle demande | Check | Haut droite | Primaire | `student` | `student.requests.create` | Lien actif | Toujours | Exécute l'action métier | `/portal/student/requests` | Périmètre `student` | Non | « Action effectuée » | `BP_STU_015_ACTION` | BP-STU-015-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/student/requests` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/student/requests` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-STU-015-K01`, `BP-STU-015-K02`, `BP-STU-015-K5`, `BP-STU-015-K6`, `BP-STU-015-K7`, `BP-STU-015-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-stu-016"></a>
## 142. BP-STU-016 — Messagerie élève

- **Route cible :** `/portal/student/messages`
- **Statut de route dans la fiche :** `/portal/student/messages` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Échanger avec ses enseignants dans le cadre pédagogique.
- **Avant d’ouvrir :** Élève authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Élève → `Messagerie`.
- **Après les actions :** Retour `/portal/student`.
- **Fiche canonique :** BP-STU-016, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Élève > Messagerie                                                   │
│ Messagerie élève                                   [   + Nouveau message] │
│ Destinataire, Objet, Date                                                    │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Messagerie           Profil │
├────────────────────────────────┤
│ [+ Nouveau message]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-STU-016-D01 | + Nouveau message | Check | Haut droite | Primaire | `student` | `student.messages.send` | Lien actif | Toujours | Exécute l'action métier | `/portal/student/messages` | Périmètre `student` | Non | « Action effectuée » | `BP_STU_016_ACTION` | BP-STU-016-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/student/messages` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/student/messages` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-STU-016-K01`, `BP-STU-016-K02`, `BP-STU-016-K5`, `BP-STU-016-K6`, `BP-STU-016-K7`, `BP-STU-016-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-stu-017"></a>
## 143. BP-STU-017 — Agenda élève

- **Route cible :** `/portal/student/calendar`
- **Statut de route dans la fiche :** `/portal/student/calendar` `[CIBLE]` — route dédiée à créer (§12 COM-CAL-01)
- **Rôles autorisés :** `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter l'agenda des événements scolaires.
- **Avant d’ouvrir :** Élève authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Élève → `Agenda`.
- **Après les actions :** Retour `/portal/student`.
- **Fiche canonique :** BP-STU-017, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Élève > Agenda                                                       │
│ Agenda élève                                       [      Voir événement] │
│ Date, Événement                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Agenda               Profil │
├────────────────────────────────┤
│ [Voir événement]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-STU-017-D01 | Voir événement | Check | Haut droite | Primaire | `student` | `student.agenda.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/student/calendar` | Périmètre `student` | Non | « Action effectuée » | `BP_STU_017_ACTION` | BP-STU-017-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/student/calendar` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/student/calendar` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-STU-017-K01`, `BP-STU-017-K02`, `BP-STU-017-K5`, `BP-STU-017-K6`, `BP-STU-017-K7`, `BP-STU-017-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-stu-018"></a>
## 144. BP-STU-018 — Notifications élève

- **Route cible :** `/portal/student/notifications`
- **Statut de route dans la fiche :** `/portal/student/notifications` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter ses notifications personnelles.
- **Avant d’ouvrir :** Élève authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Élève → `Notifications`.
- **Après les actions :** Retour `/portal/student`.
- **Fiche canonique :** BP-STU-018, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Élève > Notifications                                                │
│ Notifications élève                                [     Tout marquer lu] │
│ Date, Titre, Lu                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Notifications        Profil │
├────────────────────────────────┤
│ [Tout marquer lu]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-STU-018-D01 | Tout marquer lu | Check | Haut droite | Primaire | `student` | `student.notifications.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/student/notifications` | Périmètre `student` | Non | « Action effectuée » | `BP_STU_018_ACTION` | BP-STU-018-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/student/notifications` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/student/notifications` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-STU-018-K01`, `BP-STU-018-K02`, `BP-STU-018-K5`, `BP-STU-018-K6`, `BP-STU-018-K7`, `BP-STU-018-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-stu-019"></a>
## 145. BP-STU-019 — Mon profil élève

- **Route cible :** `/portal/student/profile`
- **Statut de route dans la fiche :** `/portal/student/profile` `[EXISTANT]` / `[CIBLE]`
- **Rôles autorisés :** `student` (strictement limité à son périmètre : enfants rattachés pour `parent`, données personnelles pour `student`)
- **But :** Consulter ses informations personnelles en lecture seule (identité immuable).
- **Avant d’ouvrir :** Élève authentifié, lien actif vérifié (et module M14 actif).
- **Pour y arriver :** Menu Portail Élève → `Mon profil`.
- **Après les actions :** Retour `/portal/student`.
- **Fiche canonique :** BP-STU-019, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Portail Élève > Mon profil                                                   │
│ Mon profil élève                                   [Changer mot de passe] │
│ Nom, Classe, Code Massar                                                     │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ☰ Mon profil           Profil │
├────────────────────────────────┤
│ [Changer mot de passe]                        │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-STU-019-D01 | Changer mot de passe | Check | Haut droite | Primaire | `student` | `student.profile.read` | Lien actif | Toujours | Exécute l'action métier | `/portal/student/profile` | Périmètre `student` | Non | « Action effectuée » | `BP_STU_019_ACTION` | BP-STU-019-K02 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/portal/student/profile` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/portal/student/profile` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-STU-019-K01`, `BP-STU-019-K02`, `BP-STU-019-K5`, `BP-STU-019-K6`, `BP-STU-019-K7`, `BP-STU-019-K8`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


---

<a id="bp-sa1-009"></a>
## 146. BP-SA1-009 — Fiche facture SaaS

- **Route cible :** `/platform/invoices/[id]`
- **Statut de route dans la fiche :** `[CIBLE]` (table `saas_invoices` et action `recordSaasPayment` `[EXISTANT]`)
- **Rôles autorisés :** `super_admin`
- **But :** Consulter le détail complet d'une facture SaaS (`saas_invoices`), son montant total, le cumul déjà encaissé (`paid_cents`), le reste à payer, l'historique des paiements associés, et enregistrer un nouveau paiement ou télécharger le justificatif PDF.
- **Avant d’ouvrir :** `super_admin` authentifié, `invoice_id` valide dans `saas_invoices`.
- **Pour y arriver :** Clic `Voir` depuis `BP-SA1-008` (`/platform/invoices`) ou `Voir facture` depuis `BP-SA1-010` (`/platform/payments`).
- **Après les actions :** Retour `/platform/invoices` ou fiche établissement `/platform/schools/[id]`.
- **Fiche canonique :** BP-SA1-009, sections A–K du blueprint maître.

### Ce que je vois

**B — Wireframes**

*Wireframe desktop (1440 px) :*
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MadrassaOS │ Interface 1 — SaaS │ Interface 2 │ Notifications │ Profil      │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ MENU INT1        │ SaaS > Facturation SaaS > INV-2026-042                    │
│                  │                                                           │
│ Facturation SaaS●│ Facture INV-2026-042    [+ Enregistrer paiement] [PDF]    │
│                  │ École Alpha · Période : 01/09/2026 – 31/08/2027           │
│                  │                                                           │
│                  │ ┌──────────────────┐ ┌──────────────────┐ ┌─────────────┐ │
│                  │ │ Montant facturé  │ │ Déjà encaissé    │ │ Reste dû    │ │
│                  │ │  12 000,00 MAD   │ │   6 000,00 MAD   │ │ 6 000,00 MAD│ │
│                  │ └──────────────────┘ └──────────────────┘ └─────────────┘ │
│                  │                                                           │
│                  │ Paiements associés                                        │
│                  │ Référence   │ Date       │ Mode     │ Montant             │
│                  │ PAY-2026-42 │ 17/12/2026 │ Virement │ 6 000,00 MAD        │
└──────────────────┴───────────────────────────────────────────────────────────┘
```

*Wireframe mobile (375–390 px) :*
```text
┌────────────────────────────────┐
│ ← Facture INV-2026-042  Profil │
├────────────────────────────────┤
│ École Alpha · Partielle        │
│ 01/09/2026 – 31/08/2027        │
│ Facturé  : 12 000,00 MAD       │
│ Encaissé :  6 000,00 MAD       │
│ Reste dû :  6 000,00 MAD       │
│ [+ Enregistrer paiement] [PDF] │
│                                │
│ Paiements associés             │
│ ┌────────────────────────────┐ │
│ │ PAY-2026-42 · 17/12/2026   │ │
│ │ Virement · 6 000,00 MAD    │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

### Je clique → j’arrive où ?

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Déclenchement | Destination | Données transmises | Confirmation | Succès / Échec | Audit | Test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BP-SA1-009-D01 | + Enregistrer paiement | Plus | Haut droite | Primaire | `super_admin` | `platform.payments.create` | Reste dû > 0 | Reste dû > 0 | Ouvre modale G1 pré-remplie | Modale `BP-SA1-009-MODAL-001` | `invoice_id` | Non | « Paiement enregistré » | `SAAS_PAYMENT_RECORDED` | BP-SA1-009-K02 |
| BP-SA1-009-D02 | PDF | FileDown | Haut droite | Secondaire | `super_admin` | `platform.invoices.export` | Toujours | Facture existante | Génère et télécharge le PDF | Téléchargement navigateur | `invoice_id` | Non | « PDF généré » | `SAAS_INVOICE_PDF_EXPORTED` | BP-SA1-009-K03 |

### Enchaînement avec les autres écrans

**H — Navigation et enchaînements**
| Origine → action → destination | Paramètres | Traitement | Résultat |
|---|---|---|---|
| Menu du rôle / dashboard → entrée de menu → `/platform/invoices/[id]` | Contexte courant (école/groupe/enfant) | Contrôle permission + module | Écran chargé dans le périmètre |
| Notification / lien profond → accès direct → `/platform/invoices/[id]` | Lien signé ou contexte | Même contrôles ; refus explicite si hors périmètre | Écran ou page de refus, aucune donnée étrangère |
| Tableau/liste → action de ligne (section D) → détail ou modale | ID de l’enregistrement | Revérification serveur | Détail/modale ou refus |
| Après création/modification/validation | ID créé ou inchangé | Rechargement ciblé, filtres conservés si valides | Liste/fiche à jour, message confirmé serveur |
| Après annulation | Aucun | Fermeture sans écriture (confirmation si saisie) | Retour à l’écran d’origine, focus restitué |
| Changement de contexte (école, année, enfant, classe) | Nouveau contexte | Rechargement complet scopé au nouveau périmètre | Données de l’ancien contexte jamais conservées |
| Session expirée / accès refusé | URL demandée | Redirection login ou erreur explicite | Reprise après reconnexion si autorisée |

### Chargement, vide, erreur et succès

Les états exacts sont dans la section I de la fiche canonique. La maquette doit reprendre cette section sans changer les messages.

### Tests d’acceptation associés

`BP-SA1-009-K01`, `BP-SA1-009-K02`, `BP-SA1-009-K03`, `BP-SA1-009-K5`, `BP-SA1-009-K6`, `BP-SA1-009-K7`, `BP-SA1-009-K8`, `BP-SA1-009-K08`

### Données et accès

Voir la section J de la fiche canonique ci-dessus.


## Principes d’interface à appliquer aux maquettes graphiques

- Montrer le rôle, l’espace et le contexte actif dans l’en-tête ; garder une navigation différente pour les deux interfaces Super Admin.
- Regrouper les tâches scolaires autour du bon contexte (classe, matière, élève ou établissement), sans exposer de données hors périmètre.
- Utiliser des statuts avec libellé et couleur, jamais la couleur seule ; donner un retour visible après chaque action.
- Garder l’action principale évidente, les filtres compréhensibles et les erreurs près du champ concerné.
- Adapter les listes au mobile en cartes empilées, conformément aux wireframes des fiches ; ne pas inventer de colonnes ou d’actions.
- Ne jamais confondre un écran présent dans le dépôt avec un écran fini ou testé.

Ces motifs sont des règles de lisibilité, d’accessibilité et de réduction des erreurs ; ils ne modifient pas les droits, la logique métier ni les flux canoniques.

## Références d’inspiration

Ces pages servent uniquement à comparer des motifs d’usage éducatifs (enseignant, élève, responsable légal, devoirs, notes et retours). Elles ne remplacent pas les exigences MadrassaOS :

- [Google Classroom — démarrer pour les enseignants](https://support.google.com/edu/classroom/answer/9582854?hl=en)
- [Google Classroom — noter et retourner un devoir](https://support.google.com/edu/classroom/answer/6020294?hl=en)
- [Google Classroom — résumés pour responsables légaux](https://support.google.com/edu/classroom/answer/6388136)

## Limites et méthode de contrôle

Ce document est généré à partir des 146 fiches détaillées trouvées dans le blueprint source. Avant de le déclarer complet, vérifier les 146 sections, leurs rôles et routes, puis comparer leurs actions et transitions à la source. Les décisions ouvertes D1, D2, D3, D4, D6, D7 et D9 restent ouvertes ; ce wireframe ne les tranche pas. Les détails visuels qui ne figurent pas dans les sources sont signalés au lieu d’être inventés.
