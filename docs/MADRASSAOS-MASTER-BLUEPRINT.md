# MADRASSAOS SMS PRO — Cahier des charges fonctionnel et technique définitif

**Dépôt :** ABDELHADI2024/madrassaos
**Emplacement :** docs/sms-blueprint-001/MADRASSAOS-MASTER-BLUEPRINT.md
**Branche documentaire :** docs/sms-blueprint-001 (PR #38)
**Version :** 1.0
**Statut :** En rédaction (Phase 01 — Cahier des charges)

---

## Table des matières

[00 Conventions de rédaction et statuts](#00-conventions-de-redaction-et-statuts)
[01 Présentation complète du produit](#01-presentation-complete-du-produit)
[02 Architecture des quatre espaces](#02-architecture-des-quatre-espaces)
[03 Super Admin : deux interfaces distinctes](#03-super-admin-deux-interfaces-distinctes)
[04 Les 27 rôles obligatoires](#04-les-27-roles-obligatoires)
[05 Contrat obligatoire pour chaque rôle (40 sections)](#05-contrat-obligatoire-pour-chaque-role-40-sections)
[06 Menus latéraux : précision absolue](#06-menus-lateraux-precision-absolue)
[07 Barre supérieure](#07-barre-superieure)
[08 Dashboards des 27 rôles](#08-dashboards-des-27-roles)
[09 Inventaire exhaustif des écrans](#09-inventaire-exhaustif-des-ecrans)
[10 Contrat A-K obligatoire pour chaque page](#10-contrat-a-k-obligatoire-pour-chaque-page)
[11 Les neuf pôles et les 56 modules](#11-les-neuf-poles-et-les-56-modules)
[12 Les 244 sous-modules](#12-les-244-sous-modules)
[13 Les 14 modules activables](#13-les-14-modules-activables)
[14 Gouvernance et responsabilités configurables](#14-gouvernance-et-responsabilites-configurables)
[15 Matrice exhaustive des permissions](#15-matrice-exhaustive-des-permissions)
[16 Les 20 circuits inter-rôles](#16-les-20-circuits-inter-roles)
[17 Contrats fonctionnels des données](#17-contrats-fonctionnels-des-donnees)
[18 Règles métier transversales](#18-regles-metier-transversales)
[19 Parcours métier de bout en bout](#19-parcours-metier-de-bout-en-bout)
[20 Exigences spécifiques par famille de rôles](#20-exigences-specifiques-par-famille-de-roles)
[21 Authentification et gestion des sessions](#21-authentification-et-gestion-des-sessions)
[22 Design system Horizon](#22-design-system-horizon)
[23 Responsive et mobile](#23-responsive-et-mobile)
[24 Accessibilité et internationalisation](#24-accessibilite-et-internationalisation)
[25 Documents, impressions et exports](#25-documents-impressions-et-exports)
[26 Notifications et messagerie](#26-notifications-et-messagerie)
[27 Sécurité et isolation](#27-securite-et-isolation)
[28 Exigences techniques pour le codage](#28-exigences-techniques-pour-le-codage)
[29 Plan de développement futur](#29-plan-de-developpement-futur)
[30 Plan de recette futur](#30-plan-de-recette-futur)
[31 Matrice de traçabilité finale](#31-matrice-de-tracabilite-finale)
[32 Ordre de travail obligatoire](#32-ordre-de-travail-obligatoire)
[33 Règles anti-improvisation](#33-regles-anti-improvisation)
[34 Autonomie et continuité](#34-autonomie-et-continuite)
[35 Contre-audit final obligatoire](#35-contre-audit-final-obligatoire)
[36 Critères de clôture](#36-criteres-de-cloture)
[37 Rapport final et verdic final](#37-rapport-final-et-verdic-final)
[Annexe A — Registre des identifiants stables](#annexe-a-registre-des-identifiants-stables)
[Annexe B — Règles de réconciliation existant/cible](#annexe-b-regles-de-reconciliation-existant-cible)

---

## 00 — Conventions de rédaction et statuts

### 00.1 Objectif du document

Ce document est le cahier des charges fonctionnel et technique définitif de MadrassaOS SMS PRO. Il est rédigé de manière à ce qu'un développeur qui découvre le projet, sans connaissance préalable, puisse comprendre et construire le logiciel sans improvisation. Il décrit le QUOI, le POURQUOI, le COMMENT, le QUI, le QUAND et le résultat attendu de chaque fonctionnalité.

### 00.2 Statuts d'exigence

Chaque exigence, écran, bouton, rôle, permission, sous-module ou circuit porte un statut parmi :

| Statut | Définition |
|--------|------------|
| VALIDÉ | Décision confirmée par le fondateur ou par une preuve d'exécution réelle. |
| EXISTANT | Comportement observé dans le code actuel du dépôt. |
| CIBLE | Comportement attendu dans la version finale. |
| PROPOSÉ | Décision de conception nouvelle, non encore validée. |
| ARBITRAGE | Décision métier nécessitant une confirmation explicite. |
| ÉCART | Contradiction ou différence entre l'existant et la cible. |

Une proposition ne doit jamais être présentée comme une décision déjà validée.

### 00.3 Identifiants stables

Chaque entité du catalogue porte un identifiant stable de la forme `BP-POLE-MOD-XXX`. Ces identifiants sont immuables ; seuls les libellés affichés peuvent être renommés.

### 00.4 Statuts de validation

| Statut de validation | Définition |
|----------------------|------------|
| PASS | Contrôle réellement exécuté et réussi. |
| FAIL | Contrôle exécuté et échoué. |
| NOT TESTED | Contrôle non exécuté. |
| BLOCKED | Dépendance ou autorisation manquante. |
| N/A | Contrôle non applicable avec justification. |

Un contrôle non exécuté ne doit jamais être transformé en PASS.

### 00.5 Sources de vérité (priorité décroissante)

1. Décisions explicites du fondateur.
2. Référentiels fonctionnels validés (`docs/sms-fonctionnel-003/`).
3. Architecture canonique (`docs/arch-027/`).
4. Spécifications existantes.
5. Code actuel comme preuve de l'existant.
6. Propositions de conception nécessaires pour compléter les manques.

Le code actuel n'est pas automatiquement la cible définitive. Il peut contenir des erreurs, des fonctionnalités manquantes et des incohérences.

---

## 01 — Présentation complète du produit

### 01.1 Concept MadrassaOS

MadrassaOS SMS PRO est une plateforme SaaS multi-tenant de gestion scolaire. Un seul logiciel sert plusieurs organisations (établissements scolaires indépendants et groupes scolaires). Le propriétaire de chaque école choisit ses modules, rôles, contenus, utilisateurs, responsabilités, destinataires et remplaçants. Les écoles indépendantes fonctionnent sans groupe.

Le produit repose sur quatre espaces canoniques et deux interfaces Super Admin SaaS :

1. **Super Admin SaaS — Interface 1 (Commercial/Plateforme)** : tableau de bord, prospects, accords commerciaux, abonnements, facturation SaaS, encaissements, offres et tarifs, support, paramètres.
2. **Super Admin SaaS — Interface 2 (Gestion des établissements)** : tableau de bord, établissements, créer une école, groupes scolaires, modules, utilisateurs, rôles et autorisations, historique, paramètres.
3. **Espace Groupe** : pilotage consolidé de plusieurs établissements, sept rôles groupe.
4. **Espace Établissement** : organisation interne complète, 19 rôles.
5. **Espace Portail Enseignant** : accès par affectation.
6. **Espace Portail Parent** : accès borné aux enfants liés.
7. **Espace Portail Élève** : accès borné aux propres données.

### 01.2 Clients ciblés

- Établissements scolaires indépendants (écoles, collèges, lycées).
- Groupes scolaires (plusieurs établissements sous une même gouvernance).
- Super Admin SaaS opérant la plateforme pour le compte de multiples écoles et groupes.

### 01.3 Établissements indépendants

Chaque établissement est une entité autonome avec ses propres données, utilisateurs, rôles, modules activés et configurations. Aucun établissement n'accède aux données d'un autre établissement, sauf via un groupe scolaire où le rattachement est consenti.

### 01.4 Groupes scolaires

Un groupe scolaire relie plusieurs établissements avec un propriétaire de groupe, des membres (sept rôles groupe : propriétaire, directeur, administration, secrétariat, finance, pédagogie, auditeur), des politiques communes et des dérogations locales par établissement. Le groupe ne devient pas un Super Admin SaaS et n'accède pas aux établissements hors de son périmètre.

### 01.5 Utilisateurs internes

- Propriétaire, directeur, directeur pédagogique, administration, secrétariat, finance, admissions, RH, communication, surveillant général, surveillant, enseignant, personnel, responsable transport, responsable cantine, bibliothécaire, infirmier.
- Sept rôles groupe (voir R02-R08).

### 01.6 Familles

Comptes parent et élève avec accès borné aux enfants liés et aux propres données.

### 01.7 Élèves

Accès borné à leurs propres données (cours, devoirs, évaluations, résultats, documents).

### 01.8 Modèle SaaS

Abonnements par établissement avec 14 modules activables (M01-M14). Séparation stricte Finance SaaS (`saas_*`) et Finance scolaire (`school_*` / Paiement). Le propriétaire de l'établissement active/désactive les modules dans son abonnement.

### 01.9 Fonctionnement multi-établissement

Un groupe scolaire peut lier plusieurs établissements. Le rattachement est consenti par le propriétaire de l'établissement. Le groupe pilote des indicateurs consolidés sans fuite de données personnelles (PII). Les établissements hors périmètre du groupe ne sont pas accessibles.

### 01.10 Séparation des données

- Isolation inter-établissements : un établissement ne voit que ses propres données.
- Isolation inter-groupes : un groupe ne voit que ses établissements rattachés.
- Isolation portail parent/élève : accès uniquement aux données des enfants liés.
- RLS (Row Level Security) sur toutes les tables métier exposées.

### 01.11 Cycle de vie d'un établissement

Création (brouillon) → configuration (identité, modules, utilisateurs, droits) → invitation du propriétaire → activation des accès propriétaires → préparation de l'ouverture → soumission du dossier → demande de complément éventuelle → approbation → activation → abonnement → facturation → suspension possible → réactivation possible.

### 01.12 Cycle de vie d'une année scolaire

Création → activation (année courante) → fonctionnement (inscriptions, présences, notes, etc.) → clôture → préparation de la rentrée suivante (N+1 isolée) → archivage.

### 01.13 Cycle de vie d'un élève

Admission (candidature → décision → inscription) → affectation à une classe → scolarité (présences, devoirs, notes, bulletins) → fin d'année (passage ou redoublement) → réinscription ou sortie → archivage.

### 01.14 Cycle de vie d'un membre du personnel

Recrutement → création du dossier → affectation de rôle et de responsabilités → affectation de classes/matières (si enseignant) → planning → présences, congés, absences → évaluations → fin de contrat → archivage.

### 01.15 Modules activables

14 interrupteurs commerciaux M01-M14. Voir section 13.

### 01.16 Responsabilités configurables

Le propriétaire attribue des responsabilités de base et supplémentaires à chaque utilisateur, sans élévation automatique de privilèges. Voir section 14.

### 01.17 Abonnements

Chaque établissement dispose d'un abonnement SaaS avec modules activés, facturation et encaissements. Voir section 03 (Interface 2).

### 01.18 Circuits de validation

20 circuits configurables (voir section 16). Le propriétaire choisit chaque exécutant, approbateur, destinataire et suppléant parmi les personnes habilitées.

### 01.19 Objectifs opérationnels

- Pilotage global par établissement et par groupe.
- Consolidation financière, pédagogique et administrative par groupe.
- Gestion des membres, mandats, délégations et politiques communes.
- Suivi administratif, RH, communication, audit et traçabilité.

### 01.20 Limites fonctionnelles

- Le groupe ne devient pas un Super Admin SaaS.
- Un responsable financier ne possède pas automatiquement les droits du propriétaire.
- Un auditeur ne peut pas modifier les données métier qu'il contrôle sans permission spécifique.
- Aucun rôle métier n'est codé comme responsable exclusif d'une tâche configurable.
- Les écoles indépendantes fonctionnent sans groupe.
- Aucun accès aux établissements hors périmètre du groupe.
- Aucune donnée fictive en production ; aucun secret commité.

### 01.21 Glossaire complet des termes métier

| Terme | Définition |
|-------|------------|
| Pôle | Catégorie fonctionnelle majeure (9 pôles : GOV, PED, FIN, COM, LOG, HR, PIL, DOC, SEC) |
| Module | Sous-ensemble d'un pôle (56 modules) |
| Sous-module | Fonctionnalité atomique (244 sous-modules) |
| Module activable | Interrupteur commercial M01-M14 (14 interrupteurs) |
| Rôle | Profil d'utilisateur avec permissions (27 rôles) |
| Espace | Contexte d'application (Super Admin 1, Super Admin 2, Groupe, Établissement, Enseignant, Parent, Élève) |
| Circuit | Workflow métier avec déclencheur, étapes, acteurs, notifications (20 circuits) |
| Responsabilité | Droit ou devoir attribuable à un utilisateur dans un périmètre donné |
| Module activable | Interrupteur M01-M14 contrôlant l'accès à un ensemble de fonctionnalités |
| RLS | Row Level Security (isolation des lignes en base de données) |
| RPC | Remote Procedure Call (fonction serveur exécutée côté Supabase) |
| Server Action | Action serveur Next.js exécutée côté serveur |
| PII | Données personnelles identifiantes |
| MFA | Authentification multi-facteurs (AAL2 pour les rôles sensibles) |
| Massar | Système marocain de gestion des données scolaires (export/import, 7 colonnes minimisées) |

### 01.22 Parcours complet : création d'un établissement jusqu'au fonctionnement quotidien

1. Le Super Admin crée l'établissement (identité, modules, propriétaire).
2. Le propriétaire reçoit une invitation et crée son compte.
3. Le propriétaire configure l'établissement (années, classes, matières, enseignants, élèves, tarifs).
4. Le propriétaire invite et affecte le personnel (directeur, secrétariat, finance, enseignants, etc.).
5. Les enseignants créent leurs cours, devoirs, évaluations et notes.
6. Les parents et élèves se connectent et consultent leurs données.
7. L'établissement fonctionne quotidiennement avec présences, communications, factures, etc.
8. En fin d'année, clôture et préparation de la rentrée N+1.

---

---

## 02 — Architecture des quatre espaces

### 02.1 Vue d'ensemble des espaces

MadrassaOS repose sur quatre espaces canoniques, chacun avec ses propres routes, rôles, permissions et périmètre de données. Aucun cinquième espace ne doit être créé arbitrairement.

| Espace | URL d'entrée | Rôles | Mission |
|--------|--------------|-------|---------|
| Super Admin SaaS — Interface 1 | `/platform` | super_admin | Pilotage commercial et plateforme |
| Super Admin SaaS — Interface 2 | `/platform/schools` | super_admin | Gestion des établissements et ouverture |
| Groupe | `/group` | group_owner, group_director, group_pedagogy, group_finance, group_administration, group_auditor, group_secretary | Pilotage et consolidation multi-établissements |
| Établissement | `/school/*` | owner, director, pedagogic_director, finance, school_admin, secretary, admissions, hr, communication, surveillant_general, surveillant, teacher, staff, transport_manager, canteen_manager, librarian, nurse | Organisation interne complète |
| Portail enseignant | `/portal/teacher/*` | teacher | Accès par affectation (classes assignées) |
| Portail parent | `/portal/parent/*` | parent | Accès borné aux enfants liés |
| Portail élève | `/portal/student/*` | student | Accès borné aux propres données |

### 02.2 Espace Super Admin SaaS — Interface 1 (Commercial/Plateforme)

**URL d'entrée :** `/platform`

**Rôles autorisés :** `super_admin` uniquement.

**Mission :** Pilotage de la plateforme SaaS, gestion commerciale, facturation, support et gouvernance SaaS. Cette interface ne gère pas la pédagogie quotidienne d'un établissement.

**Pages et fonctionnalités :**
- Tableau de bord SaaS : indicateurs globaux (nombre d'écoles, abonnements actifs, chiffre d'affaires, churn).
- Prospects : gestion des prospects commerciaux.
- Accords commerciaux : contrats avec les écoles.
- Abonnements : gestion des plans et renouvellements.
- Facturation SaaS : factures et encaissements SaaS.
- Encaissements : suivi des paiements SaaS.
- Offres et tarifs : catalogue des offres commerciales.
- Support : tickets et demandes des écoles.
- Paramètres : configuration de la plateforme.

**Périmètre de données :** Toutes les écoles, tous les abonnements, toutes les factures SaaS. Aucune donnée pédagogique ou financière scolaire.

**Restrictions :** Accès réservé à `is_platform_admin()`. Garde serveur obligatoire sur toutes les pages `/platform/*`.

### 02.3 Espace Super Admin SaaS — Interface 2 (Gestion des établissements)

**URL d'entrée :** `/platform/schools`

**Rôles autorisés :** `super_admin` uniquement.

**Mission :** Exclusivement consacrée à la gestion des établissements et de leur ouverture. Cette interface est accessible depuis l'Interface 1.

**Pages et fonctionnalités :**
- Tableau de bord : liste des établissements avec statuts.
- Recherche et filtres : par nom, code, ville, statut, groupe.
- Création d'un établissement : identité, modules, utilisateurs, droits, activation.
- Modification des informations : mise à jour de la fiche établissement.
- Fiche établissement : six onglets (voir section 09).
- Affectation à un groupe : liaison établissement ↔ groupe scolaire.
- Désignation du propriétaire : compte propriétaire de l'établissement.
- Invitation du propriétaire : envoi d'invitation par email avec mot de passe initial généré côté serveur.
- Gestion de l'accès : activation/désactivation des comptes.
- Activation et désactivation des modules : M01-M14.
- Préparation de l'ouverture : configuration avant la rentrée.
- Soumission du dossier : demande d'ouverture par le propriétaire.
- Demande de complément : retour du Super Admin pour pièces manquantes.
- Approbation : validation de l'ouverture.
- Activation : établissement rendu opérationnel.
- Abonnement : souscription et gestion des modules payants.
- Factures : factures d'abonnement.
- Suspension : mise hors service temporaire.
- Réactivation : remise en service.
- Support : historique des demandes.
- Historique : journal des actions sur l'établissement.
- Audit : traçabilité des modifications.

**Six onglets de la fiche établissement :**
1. Vue d'ensemble : identité, statut, modules, propriétaire.
2. Propriétaire et accès : propriétaire, invitations, comptes, droits.
3. Préparation et ouverture : configuration, année scolaire, état d'avancement.
4. Modules : activation/désactivation M01-M14.
5. Abonnement et factures : plan, factures, paiements.
6. Support et historique : tickets, journal d'audit.

**États de l'établissement :** brouillon, actif, suspendu, fermé.
**États de l'invitation :** en attente, acceptée, expirée, révoquée.
**États du dossier d'ouverture :** brouillon, soumis, complément demandé, approuvé, rejeté.
**États de l'abonnement :** actif, expiré, suspendu, annulé.

**Séparation des états :** Aucun statut unique ne mélange établissement, invitation, dossier et abonnement.

### 02.4 Espace Groupe

**URL d'entrée :** `/group`

**Rôles autorisés :** `group_owner`, `group_director`, `group_pedagogy`, `group_finance`, `group_administration`, group_auditor, group_secretary`.

**Mission :** Pilotage et consolidation de plusieurs établissements rattachés au groupe. Le groupe ne devient pas un Super Admin SaaS et n'accède pas aux établissements hors de son périmètre.

**Pages :**
- `/group` : Tableau de bord groupe (consolidation).
- `/group/admissions` : Admissions consolidées.
- `/group/communication` : Communication groupe.
- `/group/finance` : Finance consolidée.
- `/group/hr` : Ressources humaines groupe.
- `/group/pedagogy` : Pédagogie groupe.
- `/group/policies` : Politiques communes et dérogations.

**Périmètre de données :** Uniquement les établissements rattachés et consentis au groupe. Aucune donnée d'établissement extérieur.

**Rattachement :** Consenti par le propriétaire de l'établissement via `request_group_school_link` et accepté par le propriétaire de l'école via `decide_group_school_link`.

### 02.5 Espace Établissement

**URL d'entrée :** `/school`

**Rôles autorisés :** `owner`, `director`, `pedagogic_director`, `finance`, `school_admin`, `secretary`, `admissions`, `hr`, `communication`, `surveillant_general`, `surveillant`, `teacher`, `staff`, `transport_manager`, `canteen_manager`, `librarian`, `nurse`.

**Mission :** Organisation interne complète de l'établissement.

**Pages principales :**
- `/school/dashboard` : Tableau de bord.
- `/school/academics/*` : Classes, matières, programmes, évaluations, examens, emplois du temps, compétences.
- `/school/admissions/*` : Candidatures, dossiers, listes d'attente, décisions.
- `/school/attendance` : Présences, absences, retards, justificatifs.
- `/school/communication/*` : Messages, annonces, notifications.
- `/school/finance/*` : Tarifs, factures, paiements, caisses, budgets.
- `/school/governance/*` : Rôles, permissions, délégations, responsabilités, audit.
- `/school/grades/*` : Notes, bulletins.
- `/school/hr/*` : Personnel, contrats, congés, paie.
- `/school/logistics/*` : Cantine, transport, bibliothèque, infirmerie, activités, installations.
- `/school/massar` : Exports Massar.
- `/school/settings/branding` : Identité visuelle.
- `/school/students` : Dossiers élèves, responsables légaux.
- `/school/tasks` : Tâches.
- `/school/workspace` : Espace de travail personnel.
- `/school/year-transition` : Rentrée N+1.

**Périmètre de données :** Uniquement l'établissement auquel l'utilisateur est affecté. Aucun accès aux données d'un autre établissement.

**Changement d'établissement :** Un utilisateur affecté à plusieurs établissements peut en sélectionner un via le sélecteur d'établissement. Un établissement extérieur fourni dans l'URL est refusé.

**Changement de rôle :** Si l'utilisateur a plusieurs rôles, il peut en sélectionner un pour l'atterrissage et la navigation.

**Conditions d'accès :** Authentification requise. Affectation active à l'établissement. Module activé si applicable. Permission métier requise.

**Conditions de suspension :** Compte suspendu → refus d'accès. Établissement suspendu → refus d'accès.

**Redirections après connexion :** Vers la route d'atterrissage du rôle (`/school/dashboard` pour owner, `/school/academics` pour pedagogic_director, etc.) ou `/group` pour les rôles groupe sans membership école.

**Redirections en cas d'accès interdit :** Vers `/school/dashboard?error=...` ou `/group?error=...` avec message explicite.

### 02.6 Espace Portail Enseignant

**URL d'entrée :** `/portal/teacher`

**Rôles autorisés :** `teacher`.

**Mission :** Accès par affectation aux classes et matières de l'enseignant.

**Pages :**
- `/portal/teacher` : Tableau de bord.
- `/portal/teacher/agenda` : Emploi du temps.
- `/portal/teacher/attendance` : Appel et présences.
- `/portal/teacher/grades` : Saisie des notes.
- `/portal/teacher/homework` : Devoirs et contenus.
- `/portal/teacher/messages` : Communication autorisée.
- `/portal/teacher/resources` : Cours et ressources.

**Périmètre de données :** Uniquement les classes et matières affectées à l'enseignant. Aucun accès aux données d'autres classes.

**Restrictions :** Accès limité aux propres classes et élèves. Aucune donnée financière ou de gouvernance.

### 02.7 Espace Portail Parent

**URL d'entrée :** `/portal/parent`

**Rôles autorisés :** `parent`.

**Mission :** Accès borné aux enfants liés au compte parent.

**Pages :**
- `/portal/parent` : Tableau de bord (enfants).
- `/portal/parent/bulletins` : Résultats publiés.
- `/portal/parent/cantine` : Cantine.
- `/portal/parent/transport` : Transport scolaire.

**Périmètre de données :** Uniquement les enfants liés au compte parent via `student_guardians` / `guardian_relationships`. Aucun accès aux données d'autres familles.

**Restrictions :** Sélecteur enfants. Si plusieurs écoles sous réserve de rattachements vérifiés. Aucune donnée d'autres élèves.

### 02.8 Espace Portail Élève

**URL d'entrée :** `/portal/student`

**Rôles autorisés :** `student`.

**Mission :** Accès borné aux propres données.

**Pages :**
- `/portal/student` : Tableau de bord.
- `/portal/student/library` : Bibliothèque.
- `/portal/student/timetable` : Emploi du temps.

**Périmètre de données :** Uniquement les propres données de l'élève.

**Restrictions :** Aucune donnée d'autres élèves. Aucune donnée financière ou de gouvernance.

### 02.7 Carte des espaces et relations

```
Super Admin Interface 1 (/platform)
    ↓ (gestion)
Super Admin Interface 2 (/platform/schools)
    ↓ (création, rattachement)
Étabissement (/school/*) ← Groupe (/group)
    ↓ (accès borné)
Portail Enseignant (/portal/teacher/*)   Portail Parent (/portal/parent/*)   Portail Élève (/portal/student/*)
```

**Relations inter-espaces :**
- Un utilisateur peut appartenir à plusieurs établissements (via `memberships`).
- Un utilisateur peut appartenir à un groupe (via `group_memberships`).
- Un parent peut avoir des enfants dans plusieurs écoles (si rattachements vérifiés).
- Le propriétaire de groupe pilote plusieurs établissements sans devenir Super Admin.
- Le Super Admin ne se substitut pas au propriétaire/directeur dans la gestion quotidienne.

### 02.9 Changement d'établissement et de rôle

**Changement d'établissement :** Si l'utilisateur est affecté à plusieurs établissements, un sélecteur d'établissement permet d'en choisir un. Les données affichées sont filtrées par établissement sélectionné. Un établissement extérieur fourni dans l'URL est refusé (redirection avec erreur).

**Changement de rôle :** Si l'utilisateur a plusieurs rôles, il peut en sélectionner un pour l'atterrissage et la navigation. La route d'atterrissage dépend du rôle sélectionné.

**Comportement d'un utilisateur ayant plusieurs affectations :** Le contexte groupe ou école est résolu côté serveur (`requireGroupContext` / `requireSchoolContext`). Les permissions sont calculées selon le rôle et l'établissement sélectionnés.

---

---

## 03 — Super Admin : deux interfaces distinctes

Le Super Admin SaaS dispose de deux interfaces clairement identifiées et visibles. Chaque interface a une mission, des pages et des permissions distinctes. Le Super Admin ne se substitue pas au propriétaire ou au directeur dans la gestion quotidienne d'un établissement.

### 03.1 Interface 1 — Pilotage SaaS (Commercial/Plateforme)

**URL d'entrée :** `/platform`

**Rôle autorisé :** `super_admin` uniquement.

**Mission :** Pilotage commercial de la plateforme SaaS. Cette interface gère les prospects, les clients, les abonnements, la facturation SaaS et le support. Elle ne gère pas la pédagogie quotidienne d'un établissement.

#### 03.1.1 Tableau de bord SaaS

**Objectif :** Vue d'ensemble de la plateforme.

**Éléments attendus à l'écran :**
- Nombre d'écoles actives.
- Nombre d'abonnements actifs.
- Chiffre d'affaires SaaS.
- Taux de churn.
- Alertes récentes.

**Actions disponibles :** Filtrer par période, exporter le rapport.

**Permissions :** `platform.dashboard.read` (super_admin uniquement).

#### 03.1.2 Prospects

**Objectif :** Gestion des prospects commerciaux.

**Éléments attendus :** Liste des prospects, statut, contact, valeur estimée.

**Actions :** Créer, modifier, supprimer, changer le statut.

**Permissions :** `platform.prospects.read`, `platform.prospects.create`, `platform.prospects.update`, `platform.prospects.delete`.

#### 03.1.3 Accords commerciaux

**Objectif :** Gestion des contrats avec les écoles.

**Éléments attendus :** Liste des accords, école concernée, dates, montant, statut.

**Actions :** Créer, modifier, résilier.

**Permissions :** `platform.agreements.read`, `platform.agreements.create`, `platform.agreements.update`, `platform.agreements.delete`.

#### 03.1.4 Abonnements

**Objectif :** Gestion des plans d'abonnement et des renouvellements.

**Éléments attendus :** Liste des abonnements, école, plan, date de début, date de fin, statut.

**Actions :** Créer, modifier, résilier, renouveler.

**Permissions :** `platform.subscriptions.read`, `platform.subscriptions.create`, `platform.subscriptions.update`, `platform.subscriptions.delete`.

#### 03.1.5 Facturation SaaS

**Objectif :** Factures et encaissements SaaS.

**Éléments attendus :** Liste des factures SaaS, école, montant, statut (impayé, payé, annulé).

**Actions :** Créer une facture, enregistrer un encaissement, annuler.

**Permissions :** `platform.invoices.read`, `platform.invoices.create`, `platform.invoices.update`, `platform.invoices.delete`.

#### 03.1.6 Encaissements

**Objectif :** Suivi des paiements SaaS.

**Éléments attendus :** Liste des encaissements, facture concernée, montant, date, mode de paiement.

**Actions :** Enregistrer un encaissement, annuler.

**Permissions :** `platform.payments.read`, `platform.payments.create`, `platform.payments.delete`.

#### 03.1.7 Offres et tarifs

**Objectif :** Catalogue des offres commerciales.

**Éléments attendus :** Liste des offres, nom, prix, modules inclus, statut.

**Actions :** Créer, modifier, supprimer, activer/désactiver.

**Permissions :** `platform.offers.read`, `platform.offers.create`, `platform.offers.update`, `platform.offers.delete`.

#### 03.1.8 Support

**Objectif :** Tickets et demandes des écoles.

**Éléments attendus :** Liste des tickets, école, sujet, statut, priorité.

**Actions :** Créer, répondre, changer le statut, clôturer.

**Permissions :** `platform.support.read`, `platform.support.create`, `platform.support.update`.

#### 03.1.9 Paramètres

**Objectif :** Configuration de la plateforme.

**Éléments attendus :** Paramètres généraux, emails, URLs, limites.

**Actions :** Modifier les paramètres.

**Permissions :** `platform.settings.read`, `platform.settings.update`.

**Contraintes :** Toutes les pages `/platform/*` sont réservées à `is_platform_admin()`. Garde serveur obligatoire. Pas d'accès aux données pédagogiques ou financières scolaires.

---

### 03.2 Interface 2 — Gestion des établissements

**URL d'entrée :** `/platform/schools`

**Rôle autorisé :** `super_admin` uniquement.

**Mission :** Exclusivement consacrée à la gestion des établissements et de leur ouverture. Accessible depuis l'Interface 1.

#### 03.2.1 Liste des établissements

**Objectif :** Voir tous les établissements avec leurs statuts.

**Éléments attendus :** Tableau (nom, code, ville, statut, groupe, modules, propriétaire).

**Actions :** Recherche, filtres, tri, export.

**Permissions :** `platform.schools.read`.

#### 03.2.2 Recherche et filtres

**Objectif :** Trouver un établissement rapidement.

**Champs recherchables :** Nom, code, ville, statut, groupe, propriétaire.

**Filtres :** Statut (brouillon, actif, suspendu, fermé), modules activés, groupe.

#### 03.2.3 Création d'un établissement

**Objectif :** Créer un nouvel établissement.

**Étape 1 — Identité :** Nom, code, ville, adresse, pays, email, téléphone, nom commercial.

**Étape 2 — Modules :** Sélection des modules activés (M01-M14).

**Étape 3 — Comptes et droits :** Désignation du propriétaire, création du compte propriétaire, mot de passe initial généré côté serveur (jamais stocké en clair).

**Étape 4 — Activation :** Brouillon → actif après approbation.

**Permissions :** `platform.schools.create`.

**RPC serveur :** `saas_create_school` (SECURITY DEFINER, `is_platform_admin()` requis, validations strictes, audit atomique).

#### 03.2.4 Modification des informations

**Objectif :** Mettre à jour la fiche établissement.

**Champs modifiables :** Nom, commercial_name, adresse, ville, pays, email, téléphone, logo, couleurs.

**Permissions :** `platform.schools.update`.

#### 03.2.5 Fiche établissement

**Objectif :** Vue complète d'un établissement.

**Six onglets :**

**Onglet 1 — Vue d'ensemble :**
- Identité (nom, code, ville, pays).
- Statut (brouillon, actif, suspendu, fermé).
- Modules activés.
- Propriétaire.
- Date de création.

**Onglet 2 — Propriétaire et accès :**
- Compte propriétaire (email, nom, statut).
- Invitations en cours.
- Comptes actifs.
- Droits et permissions.

**Onglet 3 — Préparation et ouverture :**
- Année scolaire configurée.
- Modules activés.
- État d'avancement (brouillon, prêt, ouvert).
- Checklist d'ouverture.

**Onglet 4 — Modules :**
- Liste des 14 modules (M01-M14).
- Toggle activation/désactivation pour chaque module.
- Dépendances entre modules (M02 dépend de M01, etc.).

**Onglet 5 — Abonnement et factures :**
- Plan d'abonnement.
- Factures émises.
- Paiements enregistrés.
- Statut d'abonnement (actif, expiré, suspendu, annulé).

**Onglet 6 — Support et historique :**
- Tickets de support.
- Journal d'audit des actions sur l'établissement.

**Permissions :** `platform.schools.read`.

#### 03.2.6 Affectation à un groupe

**Objectif :** Lier un établissement à un groupe scolaire.

**Condition :** Le propriétaire de l'établissement doit consentir au rattachement.

**RPC serveur :** `request_group_school_link` (demande), `decide_group_school_link` (acceptation/rejet/révocation par le propriétaire de l'école ou le propriétaire du groupe).

**Permissions :** `platform.schools.update` + `group.links.request`.

#### 03.2.7 Désignation du propriétaire

**Objectif :** Désigner le compte propriétaire de l'établissement.

**Règle :** Un établissement a un seul propriétaire. Le propriétaire peut être changé par le Super Admin.

**Permissions :** `platform.schools.update`.

#### 03.2.8 Invitation du propriétaire

**Objectif :** Inviter le propriétaire à créer son compte.

**Flux :** Le Super Admin envoie une invitation par email. Le mot de passe initial est généré côté serveur, jamais stocké en clair. Le propriétaire reçoit un lien d'activation.

**Permissions :** `platform.schools.invite`.

#### 03.2.9 Gestion de l'accès

**Objectif :** Activer/désactiver les comptes.

**Actions :** Suspendre un compte, réactiver un compte, révoquer un accès.

**Permissions :** `platform.schools.manage_access`.

#### 03.2.10 Activation et désactivation des modules

**Objectif :** Activer ou désactiver un module pour l'établissement.

**Règles :**
- Un module ne peut être activé que si ses dépendances sont respectées (ex: M02 dépend de M01).
- La désactivation d'un module masque les pages et actions correspondantes.
- Les données historiques sont conservées selon les règles canoniques.
- Les accès directs aux routes du module désactivé sont bloqués par le garde serveur (`module-guard`).

**Permissions :** `platform.schools.manage_modules`.

#### 03.2.11 Préparation de l'ouverture

**Objectif :** Configurer l'établissement avant la rentrée.

**Checklist :**
- Année scolaire créée et activée.
- Niveaux et classes créés.
- Matières et coefficients configurés.
- Enseignants affectés.
- Tarifs scolaires définis.
- Propriétaire invité et activé.

**Permissions :** `platform.schools.prepare_opening`.

#### 03.2.12 Soumission du dossier

**Objectif :** Le propriétaire soumet son dossier d'ouverture.

**État du dossier :** brouillon → soumis.

**Permissions :** `platform.schools.submit`.

#### 03.2.13 Demande de complément

**Objectif :** Le Super Admin demande des pièces manquantes.

**Action :** Retour du dossier au statut brouillon avec motif.

**Permissions :** `platform.schools.request_complement`.

#### 03.2.14 Approbation

**Objectif :** Le Super Admin valide l'ouverture.

**Action :** Passer le dossier en statut approuvé.

**Permissions :** `platform.schools.approve`.

#### 03.2.15 Activation

**Objectif :** Rendre l'établissement opérationnel.

**Action :** Passer le statut en actif. Le propriétaire peut se connecter.

**Permissions :** `platform.schools.activate`.

#### 03.2.16 Abonnement

**Objectif :** Souscription et gestion des modules payants.

**Actions :** Choisir un plan, activer des modules payants, renouveler.

**Permissions :** `platform.subscriptions.manage`.

#### 03.2.17 Factures

**Objectif :** Factures d'abonnement.

**Actions :** Voir, télécharger, marquer comme payée.

**Permissions :** `platform.invoices.read`.

#### 03.2.18 Suspension

**Objectif :** Mise hors service temporaire.

**Action :** Passer le statut en suspendu. L'établissement ne peut plus être utilisé.

**Permissions :** `platform.schools.suspend`.

#### 03.2.19 Réactivation

**Objectif :** Remise en service.

**Action :** Passer le statut en actif.

**Permissions :** `platform.schools.reactivate`.

#### 03.2.20 Support

**Objectif :** Historique des demandes de support.

**Actions :** Voir les tickets, répondre.

**Permissions :** `platform.support.read`.

#### 03.2.21 Historique

**Objectif :** Journal des actions sur l'établissement.

**Éléments :** Date, acteur, action, entité, résultat.

**Permissions :** `platform.audit.read`.

#### 03.2.22 États de l'établissement

| État | Signification | Actions possibles |
|------|---------------|-------------------|
| brouillon | Création en cours | Modifier, supprimer, soumettre |
| actif | Opérationnel | Utiliser normalement, suspendre |
| suspendu | Hors service temporaire | Réactiver |
| fermé | Définitivement fermé | Archiver (pas de suppression destructive) |

#### 03.2.23 États de l'invitation

| État | Signification |
|------|---------------|
| en attente | Invitation envoyée, non acceptée |
| acceptée | Propriétaire a créé son compte |
| expirée | Délai dépassé |
| révoquée | Annulée par le Super Admin |

#### 03.2.24 États du dossier d'ouverture

| État | Signification |
|------|---------------|
| brouillon | En préparation |
| soumis | Envoyé pour approbation |
| complément demandé | Pièces manquantes |
| approuvé | Validé par le Super Admin |
| rejeté | Refusé |

#### 03.2.25 États de l'abonnement

| État | Signification |
|------|---------------|
| actif | En cours de validité |
| expiré | Arrivé à échéance |
| suspendu | Suspendu par l'admin |
| annulé | Résilié |

**Séparation des états :** Aucun statut unique ne mélange établissement, invitation, dossier d'ouverture et abonnement. Chaque entité a son propre statut.

#### 03.2.26 Parcours normal d'ouverture

1. Super Admin crée l'établissement (brouillon).
2. Super Admin désigne le propriétaire et envoie l'invitation.
3. Propriétaire crée son compte et configure l'établissement.
4. Propriétaire soumet le dossier.
5. Super Admin approuve ou demande un complément.
6. Super Admin active l'établissement.
7. L'établissement est opérationnel.

#### 03.2.27 Parcours de démonstration autorisé

Un parcours démo peut être exécuté sur une école de recette dédiée, jamais sur l'École Démonstration partagée. Les données sont synthétiques et identifiables.

#### 03.2.28 Différences entre création, activation et ouverture

| Action | Qui | Résultat |
|--------|-----|----------|
| Création d'un brouillon | Super Admin | Existence de l'entité, pas encore opérationnel |
| Activation du compte propriétaire | Propriétaire | Le propriétaire peut se connecter |
| Ouverture de l'établissement | Super Admin (approbation + activation) | L'établissement est opérationnel pour tous les utilisateurs |
| Ouverture des accès aux familles | Propriétaire | Les parents et élèves peuvent se connecter |

---

---

## 04 — Les 27 rôles obligatoires

Les 27 rôles ci-dessous sont identifiés par leur code technique canonique. Aucun rôle ne doit être fusionné avec un autre. Aucun rôle générique ne remplace les fiches individuelles.

### Tableau récapitulatif des 27 rôles

| # | Rôle | Code technique | Espace | Atterrissage après connexion |
|---|------|----------------|--------|------------------------------|
| R01 | Super Admin SaaS | `super_admin` | Super Admin | `/platform` |
| R02 | Propriétaire du groupe | `group_owner` | Groupe | `/group` |
| R03 | Directeur du groupe | `group_director` | Groupe | `/group` |
| R04 | Responsable pédagogique du groupe | `group_pedagogy` | Groupe | `/group` |
| R05 | Responsable financier du groupe | `group_finance` | Groupe | `/group` |
| R06 | Responsable administratif du groupe | `group_administration` | Groupe | `/group` |
| R07 | Auditeur du groupe | `group_auditor` | Groupe | `/group` |
| R08 | Secrétaire du groupe | `group_secretary` | Groupe | `/group` |
| R09 | Propriétaire | `owner` | Établissement | `/school/dashboard` |
| R10 | Directeur | `director` | Établissement | `/school/dashboard` |
| R11 | Directeur pédagogique | `pedagogic_director` | Établissement | `/school/academics` |
| R12 | Responsable financier | `finance` | Établissement | `/school/finance` |
| R13 | Administrateur établissement | `school_admin` | Établissement | `/school/workspace` |
| R14 | Secrétaire | `secretary` | Établissement | `/school/admissions` |
| R15 | Responsable admissions | `admissions` | Établissement | `/school/admissions` |
| R16 | Responsable RH | `hr` | Établissement | `/school/hr` |
| R17 | Responsable communication | `communication` | Établissement | `/school/communication` |
| R18 | Surveillant général | `surveillant_general` | Établissement | `/school/attendance` |
| R19 | Surveillant | `surveillant` | Établissement | `/school/attendance` |
| R20 | Enseignant | `teacher` | Portail enseignant | `/portal/teacher` |
| R21 | Personnel | `staff` | Établissement | `/school/workspace` |
| R22 | Responsable transport | `transport_manager` | Établissement | `/school/logistics/transport` |
| R23 | Responsable cantine | `canteen_manager` | Établissement | `/school/logistics/canteen` |
| R24 | Bibliothécaire | `librarian` | Établissement | `/school/logistics/library` |
| R25 | Infirmier | `nurse` | Établissement | `/school/logistics/infirmary` |
| R26 | Parent | `parent` | Portail parent | `/portal/parent` |
| R27 | Élève | `student` | Portail élève | `/portal/student` |

**Comptes de démonstration (Supabase DEV `jnqxiggbzpbrbuydvlwf`) :** 27 comptes existent (`demo.superadmin@recette.local`, `demo.group-owner@recette.local`, `demo.owner@recette.local`, `demo.director@recette.local`, `demo.pedagogic@recette.local`, `demo.finance@recette.local`, `demo.admin@recette.local`, `demo.secretary@recette.local`, `demo.admissions@recette.local`, `demo.hr@recette.local`, `demo.communication@recette.local`, `demo.surveillant.general@recette.local`, `demo.surveillant@recette.local`, `demo.teacher@recette.local`, `demo.staff@recette.local`, `demo.transport@recette.local`, `demo.canteen@recette.local`, `demo.librarian@recette.local`, `demo.nurse@recette.local`, `demo.parent@recette.local`, `demo.student@recette.local`, et 6 autres). Les mots de passe ne sont pas dans le dépôt (gérés par le fondateur).

**Affectations :** Groupe GRP-DEMO (7 rôles groupe) ; École Démonstration (19 rôles établissement + portails) ; Plateforme (super_admin).

---

---

## 05 — Contrat obligatoire pour chaque rôle (40 sections)

Pour chacun des 27 rôles, les 40 sections suivantes doivent être renseignées. Une fiche n'est complète que lorsque toutes les sections sont présentes. Une section non applicable doit être explicitement justifiée (N/A avec raison).

### Template de fiche de rôle

| # | Section | Contenu attendu |
|---|---------|-----------------|
| 01 | Identifiant technique | Code canonique (ex: `group_owner`) |
| 02 | Nom affiché | Libellé à l'écran (ex: "Propriétaire du Groupe") |
| 03 | Espace d'appartenance | Groupe / Établissement / Portail |
| 04 | Mission principale | But du rôle en une phrase |
| 05 | Position dans l'organisation | Hiérarchie et dépendances |
| 06 | Supérieur hiérarchique éventuel | Qui valide ce rôle |
| 07 | Collaborateurs | Autres rôles avec lesquels il interagit |
| 08 | Utilisateurs avec lesquels il interagit | Parents, élèves, autres écoles |
| 09 | Responsabilités obligatoires de base | Devoirs incontournables |
| 10 | Responsabilités supplémentaires disponibles | Options configurables par le propriétaire |
| 11 | Responsabilités interdites | Actions jamais autorisées pour ce rôle |
| 12 | Conditions d'affectation | Comment on obtient ce rôle |
| 13 | Conditions d'activation | Quand le rôle devient actif |
| 14 | Conditions de suspension | Quand le rôle est suspendu |
| 15 | Conditions de révocation | Quand le rôle est retiré |
| 16 | Route d'atterrissage après connexion | URL de destination |
| 17 | Périmètre des données visibles | Tables et lignes accessibles en lecture |
| 18 | Périmètre des données modifiables | Tables et lignes accessibles en écriture |
| 19 | Inventaire exhaustif des pages | Toutes les pages accessibles |
| 20 | Inventaire exhaustif des sous-pages et sous-écrans | Modales, onglets, panels |
| 21 | Menu latéral complet et ordonné | Liste des entrées avec positions |
| 22 | Barre supérieure | Éléments spécifiques au rôle |
| 23 | Dashboard complet | KPI, graphiques, tableaux |
| 24 | Wireframe desktop du dashboard | Schéma ASCII |
| 25 | Wireframe mobile du dashboard | Schéma ASCII mobile |
| 26 | Indicateurs KPI | Liste avec formules |
| 27 | Graphiques | Types, données, filtres |
| 28 | Tableaux du dashboard | Colonnes, lignes, actions |
| 29 | Calendrier et échéances | Dates importantes |
| 30 | Alertes | Notifications proactives |
| 31 | Actions rapides | Boutons d'action directe |
| 32 | Notifications reçues | Ce que le rôle reçoit |
| 33 | Notifications déclenchées | Ce que le rôle envoie |
| 34 | Circuits qu'il peut initier | Circuits démarrés par ce rôle |
| 35 | Circuits qu'il peut valider | Circuits où ce rôle approuve |
| 36 | Circuits auxquels il contribue | Circuits où ce rôle participe |
| 37 | Rapports et exports autorisés | Documents exportables |
| 38 | Permissions détaillées par action | Lecture, création, modification, suppression, validation, export |
| 39 | Parcours quotidien type | Séquence d'actions typique |
| 40 | Scénarios de recette positifs et négatifs | Tests à exécuter |

---

### R01 — Super Admin SaaS (`super_admin`)

**01 Identifiant technique :** `super_admin`

**02 Nom affiché :** Super Admin SaaS

**03 Espace d'appartenance :** Super Admin (Interfaces 1 et 2)

**04 Mission principale :** Piloter la plateforme SaaS, gérer les établissements, les abonnements, les groupes et le support. Ne se substitue pas au propriétaire ou au directeur dans la gestion quotidienne.

**05 Position dans l'organisation :** Sommet de la hiérarchie. Accès à toutes les écoles et tous les groupes.

**06 Supérieur hiérarchique éventuel :** Aucun (niveau propriétaire du produit).

**07 Collaborateurs :** Propriétaires d'établissements, propriétaires de groupes, équipes support.

**08 Utilisateurs avec lesquels il interagit :** Propriétaires d'écoles, directeurs, équipes commerciales, support.

**09 Responsabilités obligatoires de base :**
- Gérer les établissements (création, modification, suspension, réactivation).
- Gérer les abonnements et la facturation SaaS.
- Gérer les groupes scolaires (création, rattachement).
- Inviter et désigner les propriétaires d'établissements.
- Valider les ouvertures d'établissements.
- Gérer le support et l'audit.

**10 Responsabilités supplémentaires disponibles :** Aucune (accès total par définition).

**11 Responsabilités interdites :** Gérer la pédagogie quotidienne d'un établissement spécifique (delegué au propriétaire/directeur). Modifier les notes ou présences d'élèves.

**12 Conditions d'affectation :** Créé par le propriétaire du produit. Compte unique ou multi.

**13 Conditions d'activation :** Compte actif, non suspendu.

**14 Conditions de suspension :** Suspension par le propriétaire du produit.

**15 Conditions de révocation :** Suppression du compte par le propriétaire du produit.

**16 Route d'atterrissage après connexion :** `/platform`

**17 Périmètre des données visibles :** Toutes les écoles, tous les abonnements, toutes les factures SaaS, tous les groupes. Aucune donnée pédagogique individuelle (notes, présences) sauf en cas d'audit exceptionnel.

**18 Périmètre des données modifiables :** Informations d'établissement, abonnements, modules activés, propriétaire désigné. Aucune donnée métier scolaire (notes, présences).

**19 Inventaire exhaustif des pages :** `/platform`, `/platform/schools` (voir section 03).

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Six onglets de la fiche établissement (voir section 03.2.5).

**21 Menu latéral complet et ordonné :** Tableau de bord, Prospects, Accords commerciaux, Abonnements, Facturation SaaS, Encaissements, Offres et tarifs, Support, Paramètres (Interface 1) ; Tableau de bord, Établissements, Créer une école, Groupes scolaires, Modules, Utilisateurs, Rôles et autorisations, Historique, Paramètres (Interface 2).

**22 Barre supérieure :** Logo, nom de l'établissement sélectionné (si applicable), année scolaire, recherche, notifications, profil, déconnexion.

**23 Dashboard complet :** Nombre d'écoles, abonnements actifs, chiffre d'affaires, taux de churn, alertes récentes.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | Super Admin | Année scolaire | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU SAAS        | Tableau de bord SaaS                      |
|                  |                                           |
| Prospects        | [Écoles actives: 42] [Abonnements: 38]   |
| Accords          | [Chiffre d'affaires: 125 000 MAD]         |
| Abonnements      |                                           |
| Facturation      | [Alertes: 3]                              |
| Encaissements    |                                           |
| Offres           | [École A] [École B] [École C]             |
| Support          |                                           |
| Paramètres       |                                           |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées verticalement, liste des actions principales.

**26 Indicateurs KPI :**
- `nb_ecoles_actives` : COUNT(écoles WHERE statut='actif')
- `nb_abonnements_actifs` : COUNT(abonnements WHERE statut='actif')
- `chiffre_affaires_saas` : SUM(factures_saas.montant WHERE statut='payé')
- `taux_churn` : (abonnements résiliés / abonnements totaux) * 100

**27 Graphiques :** Évolution des abonnements (courbe), répartition par module (camembert), chiffre d'affaires mensuel (barres).

**28 Tableaux du dashboard :** Liste des écoles (nom, statut, modules, propriétaire, dernier accès).

**29 Calendrier et échéances :** Renouvellements d'abonnement, dates de facturation.

**30 Alertes :** Abonnement expiré, école suspendue, ticket support non traité.

**31 Actions rapides :** Créer une école, inviter un propriétaire, valider une ouverture.

**32 Notifications reçues :** Nouvelle inscription, demande d'ouverture, ticket support.

**33 Notifications déclenchées :** Invitation envoyée, approbation d'ouverture, facture émise.

**34 Circuits qu'il peut initier :** Création école, création abonnement, création ticket support.

**35 Circuits qu'il peut valider :** Ouverture d'établissement, changement de propriétaire.

**36 Circuits auxquels il contribue :** Aucun (initiateur et validateur principal).

**37 Rapports et exports autorisés :** Rapport d'activité SaaS, export des factures, export des écoles.

**38 Permissions détaillées par action :**
- `platform.schools.read` : Lire les écoles.
- `platform.schools.create` : Créer une école.
- `platform.schools.update` : Modifier une école.
- `platform.schools.suspend` : Suspendre une école.
- `platform.schools.reactivate` : Réactiver une école.
- `platform.subscriptions.read` : Lire les abonnements.
- `platform.subscriptions.create` : Créer un abonnement.
- `platform.subscriptions.update` : Modifier un abonnement.
- `platform.invoices.read` : Lire les factures SaaS.
- `platform.invoices.create` : Créer une facture SaaS.
- `platform.support.read` : Lire les tickets support.
- `platform.support.create` : Créer un ticket support.
- `platform.support.update` : Répondre à un ticket.

**39 Parcours quotidien type :** Connexion → tableau de bord SaaS → vérifier les alertes → traiter les tickets support → valider les ouvertures en attente → gérer les abonnements expirés → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Créer une école → inviter le propriétaire → le propriétaire se connecte → l'école est opérationnelle.
- Négatif : Tentative de création d'école avec un code déjà existant → erreur `SCHOOL_CODE_ALREADY_EXISTS`. Tentative d'accès à `/platform` par un non-super-admin → redirection avec erreur.

---

### R02 — Propriétaire du groupe (`group_owner`)

**01 Identifiant technique :** `group_owner`

**02 Nom affiché :** Propriétaire du Groupe

**03 Espace d'appartenance :** Groupe

**04 Mission principale :** Gouvernance complète du groupe scolaire (hors Super Admin SaaS). Piloter les établissements rattachés, gérer les membres et mandats, valider les politiques communes.

**05 Position dans l'organisation :** Sommet de la hiérarchie du groupe. Propriétaire du groupe scolaire.

**06 Supérieur hiérarchique éventuel :** Aucun au sein du groupe (relevant du propriétaire du produit SaaS).

**07 Collaborateurs :** Directeur du groupe, responsables groupe (finance, pédagogie, administration, secrétaire, auditeur), propriétaires d'établissements rattachés.

**08 Utilisateurs avec lesquels il interagit :** Propriétaires d'écoles, directeurs d'écoles, membres du groupe.

**09 Responsabilités obligatoires de base :**
- Valider ou refuser le rattachement d'une école au groupe.
- Gérer les membres et mandats du groupe (6 rôles attribuables).
- Valider ou révoquer les politiques communes.
- Valider les dérogations locales.
- Consulter les indicateurs consolidés.
- Gérer l'audit et la traçabilité.

**10 Responsabilités supplémentaires disponibles :** Aucune (accès total au groupe par définition, sauf élévation à `group_owner` interdite pour les non-platform-admin).

**11 Responsabilités interdites :** Accéder aux établissements hors de son groupe. Obtenir automatiquement les droits Super Admin SaaS. S'auto-attribuer le rôle `group_owner` sans être platform_admin.

**12 Conditions d'affectation :** Créé par le propriétaire du groupe lors de la constitution du groupe, ou désigné par un platform_admin.

**13 Conditions d'activation :** Membre actif du groupe avec rôle `group_owner`.

**14 Conditions de suspension :** Suspension du mandat groupe (statut `suspended` ou `revoked`).

**15 Conditions de révocation :** Révocation du mandat par un platform_admin ou par le propriétaire du groupe (sauf auto-révocation interdite sans platform_admin).

**16 Route d'atterrissage après connexion :** `/group`

**17 Périmètre des données visibles :** Tous les établissements rattachés au groupe. Données consolidées (élèves, présences, factures, etc.) sans PII individuelle.

**18 Périmètre des données modifiables :** Politiques communes, dérogations locales, mandats membres, rattachements écoles. Aucune donnée métier scolaire individuelle (notes, présences d'élèves spécifiques).

**19 Inventaire exhaustif des pages :** `/group`, `/group/admissions`, `/group/communication`, `/group/finance`, `/group/hr`, `/group/pedagogy`, `/group/policies`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Dashboard groupe, table des établissements, gestion des mandats, gestion des politiques, gestion des dérogations, gestion des rattachements, journal d'audit, export CSV.

**21 Menu latéral complet et ordonné :** Tableau de bord groupe, Admissions, Finance, Pédagogie, Ressources humaines, Communication, Politiques communes & Dérogations.

**22 Barre supérieure :** Nom du groupe, sélecteur d'établissement, notifications, profil, déconnexion.

**23 Dashboard complet :** Nombre d'établissements, effectif total, taux d'assiduité consolidé, recouvrement scolaire, tableau des établissements, rattachements consentis, mandats groupe.

**24 Wireframe desktop du dashboard :**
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

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées, liste des établissements, boutons d'action principaux.

**26 Indicateurs KPI :**
- `nb_etablissements` : COUNT(écoles WHERE group_id = groupe_id)
- `total_eleves` : SUM(eleves par école du groupe)
- `taux_assiduite` : (présences / total présences) * 100 (pondéré par école)
- `total_facture` : SUM(factures scolaires par école du groupe)
- `total_encaisse` : SUM(encaissements scolaires par école du groupe)

**27 Graphiques :** Évolution des effectifs par école (courbes), taux d'assiduité par école (barres), recouvrement financier (camembert payé/impayé).

**28 Tableaux du dashboard :** Liste des établissements avec nom, statut, élèves, inscriptions actives, assiduité, facturé, encaissé, lien "Ouvrir".

**29 Calendrier et échéances :** Renouvellements des rattachements écoles, dates de facturation groupe.

**30 Alertes :** École hors périmètre, rattachement expiré, mandat révoqué.

**31 Actions rapides :** Demander rattachement d'école, accepter/rejeter un rattachement, inviter un membre du groupe.

**32 Notifications reçues :** Demande de rattachement, décision de rattachement, modification de mandat.

**33 Notifications déclenchées :** Invitation membre, validation de politique, dérogation locale.

**34 Circuits qu'il peut initier :** Rattachement école/groupe, création de mandat groupe, publication de politique commune.

**35 Circuits qu'il peut valider :** Acceptation de rattachement d'école (avec consentement du propriétaire de l'école), révocation de rattachement.

**36 Circuits auxquels il contribue :** Consolidation financière et pédagogique (lecture).

**37 Rapports et exports autorisés :** Export CSV agrégé (sans PII), rapport de consolidation, journal d'audit.

**38 Permissions détaillées par action :**
- `group.dashboard.read` : Lire le dashboard groupe.
- `group.admissions.read` : Lire les admissions du groupe.
- `group.admissions.export` : Exporter les admissions.
- `group.communication.read` : Lire la communication du groupe.
- `group.communication.create` : Créer une annonce.
- `group.communication.publish` : Publier une annonce (directement publiée, pas brouillon).
- `group.finance.read` : Lire la finance du groupe.
- `group.finance.export` : Exporter la finance.
- `group.finance.validate` : Valider des écritures financières.
- `group.hr.read` : Lire les RH du groupe.
- `group.hr.export` : Exporter les RH.
- `group.pedagogy.read` : Lire la pédagogie du groupe.
- `group.pedagogy.export` : Exporter la pédagogie.
- `group.pedagogy.policies` : Gérer les politiques pédagogiques.
- `group.policies.read` : Lire les politiques communes.
- `group.policies.manage` : Publier/révoquer des politiques communes.
- `group.policies.override` : Gérer les dérogations locales.
- `group.members.read` : Lire les membres du groupe.
- `group.members.manage` : Attenter/révoquer des mandats.
- `group.links.read` : Lire les rattachements écoles.
- `group.links.request` : Demander un rattachement.
- `group.links.decide` : Accepter/rejeter/révoquer un rattachement.
- `group.audit.read` : Lire l'audit du groupe.
- `group.audit.export` : Exporter l'audit.
- `group.delegations.read` : Lire les délégations.
- `group.delegations.manage` : Gérer les délégations.

**39 Parcours quotidien type :** Connexion → dashboard groupe → vérifier les indicateurs consolidés → consulter les établissements → gérer les mandats et politiques → valider les rattachements → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Demander rattachement d'école → propriétaire de l'école accepte → école apparaît dans le groupe → consolidation affichée.
- Négatif : Tentative d'accès à `/group/finance` par un `group_pedagogy` → refus `FORBIDDEN:group.finance.read`. Tentative d'auto-attribution de `group_owner` → refus `FORBIDDEN_OWNER_ESCALATION`. Tentative d'accès aux données d'un autre groupe → refus `FORBIDDEN_GROUP_ACCESS`.

---

### R03 — Directeur du groupe (`group_director`)

**01 Identifiant technique :** `group_director`

**02 Nom affiché :** Directeur du Groupe

**03 Espace d'appartenance :** Groupe

**04 Mission principale :** Pilotage opérationnel consolidé du groupe. Dérogations locales, publication d'annonces, exports. Pas de gestion des mandats ni des politiques communes.

**05 Position dans l'organisation :** Second du propriétaire du groupe. Pilote l'opérationnel sans pouvoir de gouvernance fondamentale.

**06 Supérieur hiérarchique éventuel :** Propriétaire du groupe.

**07 Collaborateurs :** Responsables groupe (pédagogie, finance, administration, secrétaire), propriétaires d'écoles.

**08 Utilisateurs avec lesquels il interagit :** Directeurs d'écoles, responsables pédagogiques, responsables financiers.

**09 Responsabilités obligatoires de base :**
- Consulter les indicateurs consolidés.
- Gérer les dérogations locales.
- Publier des annonces.
- Exporter les données (finance, pédagogie, admissions, RH).

**10 Responsabilités supplémentaires disponibles :** Aucune supplémentaire spécifique.

**11 Responsabilités interdites :** Gérer les mandats groupe. Publier ou révoquer les politiques communes. Demander un rattachement d'école. Gérer les membres du groupe.

**12 Conditions d'affectation :** Attribué par le propriétaire du groupe.

**13 Conditions d'activation :** Membre actif du groupe avec rôle `group_director`.

**14 Conditions de suspension :** Suspension du mandat groupe.

**15 Conditions de révocation :** Révocation par le propriétaire du groupe.

**16 Route d'atterrissage après connexion :** `/group`

**17 Périmètre des données visibles :** Tous les établissements du groupe. Données consolidées (lecture).

**18 Périmètre des données modifiables :** Dérogations locales, annonces (brouillon ou publié selon permission).

**19 Inventaire exhaustif des pages :** `/group`, `/group/admissions`, `/group/communication`, `/group/finance`, `/group/hr`, `/group/pedagogy`, `/group/policies`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Dashboard groupe, table des établissements, gestion des dérogations, création d'annonces, exports.

**21 Menu latéral complet et ordonné :** Tableau de bord groupe, Admissions, Finance, Pédagogie, Ressources humaines, Communication, Politiques communes & Dérogations.

**22 Barre supérieure :** Nom du groupe, sélecteur d'établissement, notifications, profil, déconnexion.

**23 Dashboard complet :** Même que le propriétaire (lecture seule sur les données consolidées).

**24 Wireframe desktop du dashboard :** Identique au propriétaire, mais sans les actions de gestion des mandats et politiques.

**25 Wireframe mobile du dashboard :** Identique au propriétaire, actions réduites.

**26 Indicateurs KPI :** Identique au propriétaire (nombre établissements, effectifs, assiduité, recouvrement).

**27 Graphiques :** Identique au propriétaire.

**28 Tableaux du dashboard :** Identique au propriétaire (liste des établissements avec données consolidées).

**29 Calendrier et échéances :** Identique au propriétaire.

**30 Alertes :** Identique au propriétaire.

**31 Actions rapides :** Créer une annonce, gérer une dérogation, exporter des données.

**32 Notifications reçues :** Demande de dérogation, validation d'annonce.

**33 Notifications déclenchées :** Annonce publiée, dérogation créée.

**34 Circuits qu'il peut initier :** Création d'annonce, création de dérogation locale.

**35 Circuits qu'il peut valider :** Aucun (pas de pouvoir de validation des politiques ou mandats).

**36 Circuits auxquels il contribue :** Consolidation (lecture), communication (création d'annonces).

**37 Rapports et exports autorisés :** Export CSV des admissions, finance, pédagogie, RH.

**38 Permissions détaillées par action :**
- `group.dashboard.read`, `group.admissions.read`, `group.admissions.export`
- `group.communication.read`, `group.communication.create`, `group.communication.publish`
- `group.finance.read`, `group.finance.export`
- `group.hr.read`, `group.hr.export`
- `group.pedagogy.read`, `group.pedagogy.export`, `group.pedagogy.policies`
- `group.policies.read`, `group.policies.override`
- `group.members.read`, `group.links.read`
- `group.audit.read`, `group.delegations.read`
- NOT: `group.members.manage`, `group.policies.manage`, `group.links.request`, `group.links.decide`

**39 Parcours quotidien type :** Connexion → dashboard groupe → consulter les indicateurs → créer ou valider des annonces → gérer les dérogations → exporter des rapports → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Créer une annonce → publiée directement (droit publish) → visible par les membres du groupe.
- Négatif : Tentative de gérer un mandat → refus `FORBIDDEN:group.members.manage`. Tentative de publier une politique commune → refus `FORBIDDEN:group.policies.manage`.

---

### R04 — Responsable pédagogique du groupe (`group_pedagogy`)

**01 Identifiant technique :** `group_pedagogy`

**02 Nom affiché :** Responsable pédagogique du Groupe

**03 Espace d'appartenance :** Groupe

**04 Mission principale :** Piloter la pédagogie consolidée du groupe. Consulter les indicateurs pédagogiques par établissement, publier des annonces pédagogiques, gérer les dérogations pédagogiques locales.

**05 Position dans l'organisation :** Membre du comité de direction du groupe. Relevant du propriétaire du groupe.

**06 Supérieur hiérarchique éventuel :** Propriétaire du groupe.

**07 Collaborateurs :** Directeur du groupe, responsables pédagogiques d'établissements, secrétaire du groupe.

**08 Utilisateurs avec lesquels il interagit :** Directeurs pédagogiques d'écoles, enseignants, propriétaires d'écoles.

**09 Responsabilités obligatoires de base :**
- Consulter les indicateurs pédagogiques consolidés du groupe.
- Gérer les dérogations pédagogiques locales par établissement.
- Publier des annonces pédagogiques visibles par les établissements du groupe.
- Valider les contenus pédagogiques partagés.

**10 Responsabilités supplémentaires disponibles :** Aucune spécifique.

**11 Responsabilités interdites :** Gérer les mandats groupe. Publier ou révoquer les politiques communes (gouvernance). Demander un rattachement d'école. Accéder aux données financières.

**12 Conditions d'affectation :** Attribué par le propriétaire du groupe.

**13 Conditions d'activation :** Membre actif du groupe avec rôle `group_pedagogy`.

**14 Conditions de suspension :** Suspension du mandat groupe.

**15 Conditions de révocation :** Révocation par le propriétaire du groupe.

**16 Route d'atterrissage après connexion :** `/group`

**17 Périmètre des données visibles :** Tous les établissements du groupe. Données pédagogiques consolidées (classes, matières, évaluations, présences agrégées). Sans PII individuelle d'élèves.

**18 Périmètre des données modifiables :** Dérogations pédagogiques locales, annonces pédagogiques. Aucune donnée métier scolaire individuelle.

**19 Inventaire exhaustif des pages :** `/group`, `/group/pedagogy`, `/group/communication`, `/group/policies`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Dashboard groupe, indicateurs pédagogiques, gestion des dérogations pédagogiques, création d'annonces, lecture des politiques.

**21 Menu latéral complet et ordonné :** Tableau de bord groupe, Pédagogie, Communication, Politiques communes (lecture).

**22 Barre supérieure :** Nom du groupe, sélecteur d'établissement, notifications, profil, déconnexion.

**23 Dashboard complet :** Nombre d'établissements, effectifs pédagogiques, taux de réussite consolidé, assiduité, alertes pédagogiques.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | Groupe XYZ | Sélecteur école | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU GROUPE      | Pilotage Pédagogique du Groupe            |
|                  |                                           |
| Tableau de bord  | [Établissements: 1] [Classes: 4]         |
| Pédagogie        | [Élèves: 45] [Taux réussite: 82%]        |
| Communication    | [Alertes pédagogiques: 2]                 |
| Politiques       |                                           |
|                  | Indicateurs pédagogiques                  |
|                  |   École A — Réussite: 82% | Assiduité: 90%|
|                  |   [Voir détail]                           |
|                  |                                           |
|                  | Annonces pédagogiques                     |
|                  |   [Nouvelle annonce]                      |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées, liste des établissements avec indicateurs pédagogiques.

**26 Indicateurs KPI :**
- `nb_etablissements` : COUNT(écoles du groupe)
- `total_classes` : SUM(classes par école du groupe)
- `taux_reussite` : Moyenne pondérée des taux de réussite par école
- `taux_assiduite_pedago` : (présences / total) * 100

**27 Graphiques :** Taux de réussite par école (barres), évolution des effectifs (courbe), répartition par niveau (camembert).

**28 Tableaux du dashboard :** Liste des établissements avec nom, nombre de classes, effectif, taux de réussite, assiduité, lien "Voir détail".

**29 Calendrier et échéances :** Calendrier scolaire, dates d'évaluation, périodes de bulletins.

**30 Alertes :** Taux de réussite faible, assiduité en baisse, contenus en attente de validation.

**31 Actions rapides :** Créer une annonce pédagogique, gérer une dérogation, consulter les indicateurs.

**32 Notifications reçues :** Demande de dérogation pédagogique, validation d'annonce, alerte pédagogique.

**33 Notifications déclenchées :** Annonce pédagogique publiée, dérogation créée.

**34 Circuits qu'il peut initier :** Création d'annonce pédagogique, création de dérogation pédagogique.

**35 Circuits qu'il peut valider :** Aucun (pas de pouvoir de validation des politiques ou mandats).

**36 Circuits auxquels il contribue :** Consolidation pédagogique (lecture), communication (création d'annonces).

**37 Rapports et exports autorisés :** Export CSV des indicateurs pédagogiques, rapport de consolidation pédagogique.

**38 Permissions détaillées par action :**
- `group.dashboard.read` : Lire le dashboard groupe.
- `group.pedagogy.read` : Lire les données pédagogiques du groupe.
- `group.pedagogy.export` : Exporter les données pédagogiques.
- `group.pedagogy.policies` : Gérer les politiques pédagogiques locales.
- `group.communication.read` : Lire la communication du groupe.
- `group.communication.create` : Créer une annonce.
- `group.communication.publish` : Publier une annonce.
- `group.policies.read` : Lire les politiques communes.
- `group.policies.override` : Gérer les dérogations pédagogiques locales.
- `group.audit.read` : Lire l'audit du groupe (lecture seule).
- NOT: `group.members.manage`, `group.policies.manage`, `group.finance.*`, `group.links.*`

**39 Parcours quotidien type :** Connexion → dashboard groupe → consulter les indicateurs pédagogiques → publier une annonce → gérer les dérogations → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Publier une annonce pédagogique → visible par tous les établissements du groupe.
- Négatif : Tentative d'accès aux données financières du groupe → refus `FORBIDDEN:group.finance.read`. Tentative de gérer un mandat → refus `FORBIDDEN:group.members.manage`.

---

### R05 — Responsable financier du groupe (`group_finance`)

**01 Identifiant technique :** `group_finance`

**02 Nom affiché :** Responsable financier du Groupe

**03 Espace d'appartenance :** Groupe

**04 Mission principale :** Piloter les finances consolidées du groupe. Consulter les indicateurs financiers par établissement, valider les écritures financières, gérer les dérogations financières.

**05 Position dans l'organisation :** Membre du comité de direction du groupe. Relevant du propriétaire du groupe.

**06 Supérieur hiérarchique éventuel :** Propriétaire du groupe.

**07 Collaborateurs :** Directeur du groupe, responsables financiers d'établissements, secrétaire du groupe.

**08 Utilisateurs avec lesquels il interagit :** Directeurs d'écoles, responsables financiers, comptables externes.

**09 Responsabilités obligatoires de base :**
- Consulter les indicateurs financiers consolidés du groupe.
- Valider les écritures financières du groupe.
- Gérer les dérogations financières locales.
- Exporter les données financières du groupe.

**10 Responsabilités supplémentaires disponibles :** Aucune spécifique.

**11 Responsabilités interdites :** Gérer les mandats groupe. Publier ou révoquer les politiques communes (gouvernance). Demander un rattachement d'école. Gérer les membres du groupe. Accéder aux données pédagogiques individuelles.

**12 Conditions d'affectation :** Attribué par le propriétaire du groupe.

**13 Conditions d'activation :** Membre actif du groupe avec rôle `group_finance`.

**14 Conditions de suspension :** Suspension du mandat groupe.

**15 Conditions de révocation :** Révocation par le propriétaire du groupe.

**16 Route d'atterrissage après connexion :** `/group`

**17 Périmètre des données visibles :** Tous les établissements du groupe. Données financières consolidées (factures, encaissements, budgets, soldes). Sans PII individuelle d'élèves.

**18 Périmètre des données modifiables :** Dérogations financières locales, validation des écritures. Aucune donnée métier scolaire individuelle.

**19 Inventaire exhaustif des pages :** `/group`, `/group/finance`, `/group/policies`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Dashboard groupe, indicateurs financiers, validation des écritures, gestion des dérogations financières, lecture des politiques.

**21 Menu latéral complet et ordonné :** Tableau de bord groupe, Finance, Politiques communes (lecture).

**22 Barre supérieure :** Nom du groupe, sélecteur d'établissement, notifications, profil, déconnexion.

**23 Dashboard complet :** Nombre d'établissements, facturé total, encaissé total, impayés, taux de recouvrement.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | Groupe XYZ | Sélecteur école | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU GROUPE      | Pilotage Financier du Groupe              |
|                  |                                           |
| Tableau de bord  | [Établissements: 1] [Facturé: 5 200 MAD] |
| Finance          | [Encaissé: 4 600 MAD] [Impayés: 600 MAD] |
| Politiques       | [Taux de recouvrement: 88%]               |
|                  |                                           |
|                  | Indicateurs financiers consolidés         |
|                  |   École A — Facturé: 5 200 | Encaissé: 4 600 |
|                  |   [Voir détail]                           |
|                  |                                           |
|                  | Dérogations financières                   |
|                  |   [Nouvelle dérogation]                   |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées, liste des établissements avec indicateurs financiers.

**26 Indicateurs KPI :**
- `nb_etablissements` : COUNT(écoles du groupe)
- `total_facture` : SUM(factures scolaires par école du groupe)
- `total_encaisse` : SUM(encaissements scolaires par école du groupe)
- `taux_recouvrement` : (encaissé / facturé) * 100

**27 Graphiques :** Évolutions du facturé et encaissé (courbes), taux de recouvrement par école (barres), répartition par statut de paiement (camembert).

**28 Tableaux du dashboard :** Liste des établissements avec nom, facturé, encaissé, impayés, taux de recouvrement, lien "Voir détail".

**29 Calendrier et échéances :** Dates de facturation, échéances de paiement, clôtures mensuelles.

**30 Alertes :** Factures impayées, taux de recouvrement faible, écritures en attente de validation.

**31 Actions rapides :** Valider une écriture, gérer une dérogation financière, exporter un rapport.

**32 Notifications reçues :** Écriture en attente de validation, alerte impayé, demande de dérogation financière.

**33 Notifications déclenchées :** Écriture validée, dérogation créée, rapport exporté.

**34 Circuits qu'il peut initier :** Validation d'écriture financière, création de dérogation financière.

**35 Circuits qu'il peut valider :** Validation d'écriture financière (circuit de facturation).

**36 Circuits auxquels il contribue :** Consolidation financière (lecture + validation).

**37 Rapports et exports autorisés :** Export CSV des données financières, rapport de consolidation financière, journal d'audit financier.

**38 Permissions détaillées par action :**
- `group.dashboard.read` : Lire le dashboard groupe.
- `group.finance.read` : Lire les données financières du groupe.
- `group.finance.export` : Exporter les données financières.
- `group.finance.validate` : Valider des écritures financières.
- `group.policies.read` : Lire les politiques communes.
- `group.policies.override` : Gérer les dérogations financières locales.
- `group.audit.read` : Lire l'audit du groupe (lecture seule).
- NOT: `group.members.manage`, `group.policies.manage`, `group.links.*`, `group.admissions.manage`, `group.hr.manage`

**39 Parcours quotidien type :** Connexion → dashboard groupe → consulter les indicateurs financiers → valider les écritures en attente → gérer les dérogations → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Valider une écriture financière → écriture passée en statut validé, audit journalisé.
- Négatif : Tentative de gérer un mandat groupe → refus `FORBIDDEN:group.members.manage`. Tentative d'accès aux données pédagogiques individuelles → refus `FORBIDDEN:group.pedagogy.read_individual`.

---

### R06 — Responsable administratif du groupe (`group_administration`)

**01 Identifiant technique :** `group_administration`

**02 Nom affiché :** Responsable administratif du Groupe

**03 Espace d'appartenance :** Groupe

**04 Mission principale :** Piloter l'administration consolidée du groupe. Gérer les admissions, les ressources humaines et la communication du groupe. Exporter les données administratives.

**05 Position dans l'organisation :** Membre du comité de direction du groupe. Relevant du propriétaire du groupe.

**06 Supérieur hiérarchique éventuel :** Propriétaire du groupe.

**07 Collaborateurs :** Directeur du groupe, responsables admissions, RH et communication d'établissements, secrétaire du groupe.

**08 Utilisateurs avec lesquels il interagit :** Directeurs d'écoles, responsables administratifs, familles (via communication).

**09 Responsabilités obligatoires de base :**
- Consulter les indicateurs d'admissions du groupe.
- Gérer les données RH du groupe.
- Publier des annonces de communication du groupe.
- Exporter les données administratives (admissions, RH).

**10 Responsabilités supplémentaires disponibles :** Aucune spécifique.

**11 Responsabilités interdites :** Gérer les mandats groupe. Publier ou révoquer les politiques communes (gouvernance). Demander un rattachement d'école. Gérer les membres du groupe. Accéder aux données financières.

**12 Conditions d'affectation :** Attribué par le propriétaire du groupe.

**13 Conditions d'activation :** Membre actif du groupe avec rôle `group_administration`.

**14 Conditions de suspension :** Suspension du mandat groupe.

**15 Conditions de révocation :** Révocation par le propriétaire du groupe.

**16 Route d'atterrissage après connexion :** `/group`

**17 Périmètre des données visibles :** Tous les établissements du groupe. Données administratives consolidées (admissions, RH, communication). Sans PII individuelle d'élèves ni de personnel.

**18 Périmètre des données modifiables :** Annonces de communication du groupe. Aucune donnée métier scolaire individuelle.

**19 Inventaire exhaustif des pages :** `/group`, `/group/admissions`, `/group/hr`, `/group/communication`, `/group/policies`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Dashboard groupe, table des admissions, données RH, création d'annonces, lecture des politiques.

**21 Menu latéral complet et ordonné :** Tableau de bord groupe, Admissions, Ressources humaines, Communication, Politiques communes (lecture).

**22 Barre supérieure :** Nom du groupe, sélecteur d'établissement, notifications, profil, déconnexion.

**23 Dashboard complet :** Nombre d'établissements, admissions en cours, effectif personnel, annonces récentes.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | Groupe XYZ | Sélecteur école | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU GROUPE      | Pilotage Administratif du Groupe          |
|                  |                                           |
| Tableau de bord  | [Établissements: 1] [Admissions: 5]       |
| Admissions       | [Personnel: 12] [Annonces: 3]             |
| RH               |                                           |
| Communication    |                                           |
| Politiques       |                                           |
|                  | Admissions en cours                       |
|                  |   École A — 5 dossiers en attente         |
|                  |   [Voir détail]                           |
|                  |                                           |
|                  | Effectif personnel                        |
|                  |   12 enseignants et personnels actifs     |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées, liste des admissions et annonces.

**26 Indicateurs KPI :**
- `nb_etablissements` : COUNT(écoles du groupe)
- `admissions_en_cours` : COUNT(dossiers admission statut='en_cours')
- `total_personnel` : SUM(personnel par école du groupe)
- `annonces_actives` : COUNT(annonces statut='publié')

**27 Graphiques :** Évolutions des admissions (courbes), répartition du personnel par fonction (camembert), annonces par mois (barres).

**28 Tableaux du dashboard :** Liste des établissements avec nom, admissions en cours, personnel, dernières annonces, lien "Voir détail".

**29 Calendrier et échéances :** Calendrier des admissions, campagnes de recrutement, dates de publication.

**30 Alertes :** Dossiers d'admission en attente, annonces expirées, contrats arrivant à échéance.

**31 Actions rapides :** Publier une annonce, consulter les admissions, exporter les données RH.

**32 Notifications reçues :** Nouveau dossier d'admission, demande de dérogation administrative, alerte contrat.

**33 Notifications déclenchées :** Annonce publiée, dossier d'admission traité, rapport exporté.

**34 Circuits qu'il peut initier :** Création d'annonce de communication, traitement de dossier d'admission.

**35 Circuits qu'il peut valider :** Aucun (pas de pouvoir de validation des politiques ou mandats).

**36 Circuits auxquels il contribue :** Consolidation administrative (lecture), communication (création d'annonces), admission (traitement).

**37 Rapports et exports autorisés :** Export CSV des admissions, export des données RH, rapport de consolidation administrative.

**38 Permissions détaillées par action :**
- `group.dashboard.read` : Lire le dashboard groupe.
- `group.admissions.read` : Lire les admissions du groupe.
- `group.admissions.export` : Exporter les admissions.
- `group.hr.read` : Lire les données RH du groupe.
- `group.hr.export` : Exporter les données RH.
- `group.communication.read` : Lire la communication du groupe.
- `group.communication.create` : Créer une annonce.
- `group.communication.publish` : Publier une annonce.
- `group.policies.read` : Lire les politiques communes.
- `group.audit.read` : Lire l'audit du groupe (lecture seule).
- NOT: `group.members.manage`, `group.policies.manage`, `group.finance.*`, `group.links.*`, `group.pedagogy.manage`

**39 Parcours quotidien type :** Connexion → dashboard groupe → consulter les admissions → publier une annonce → gérer les données RH → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Publier une annonce de communication → visible par tous les membres du groupe.
- Négatif : Tentative de gérer un mandat groupe → refus `FORBIDDEN:group.members.manage`. Tentative d'accéder aux données financières → refus `FORBIDDEN:group.finance.read`.

---

### R07 — Auditeur du groupe (`group_auditor`)

**01 Identifiant technique :** `group_auditor`

**02 Nom affiché :** Auditeur du Groupe

**03 Espace d'appartenance :** Groupe

**04 Mission principale :** Auditer et tracer toutes les activités du groupe. Lecture seule sur tous les domaines du groupe. Exporter les journaux d'audit.

**05 Position dans l'organisation :** Fonction de contrôle indépendante. Relevant du propriétaire du groupe.

**06 Supérieur hiérarchique éventuel :** Propriétaire du groupe.

**07 Collaborateurs :** Propriétaire du groupe, directeur du groupe, responsables de chaque domaine.

**08 Utilisateurs avec lesquels il interagit :** Propriétaires d'écoles, directeurs d'écoles, auditeurs externes.

**09 Responsabilités obligatoires de base :**
- Consulter tous les journaux d'audit du groupe (lecture seule).
- Exporter les journaux d'audit pour contrôle externe.
- Vérifier la conformité des actions des membres du groupe.
- Signaler les anomalies détectées.

**10 Responsabilités supplémentaires disponibles :** Aucune spécifique.

**11 Responsabilités interdites :** Toute modification de donnée. Gérer les mandats groupe. Publier ou révoquer les politiques. Créer des annonces. Accéder en écriture à quelque domaine que ce soit.

**12 Conditions d'affectation :** Attribué par le propriétaire du groupe.

**13 Conditions d'activation :** Membre actif du groupe avec rôle `group_auditor`.

**14 Conditions de suspension :** Suspension du mandat groupe.

**15 Conditions de révocation :** Révocation par le propriétaire du groupe.

**16 Route d'atterrissage après connexion :** `/group`

**17 Périmètre des données visibles :** Tous les établissements du groupe. Toutes les données d'audit (lecture seule sur tous les domaines).

**18 Périmètre des données modifiables :** Aucune (lecture seule).

**19 Inventaire exhaustif des pages :** `/group`, `/group/audit` (lecture seule sur tous les domaines).

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Dashboard groupe, journal d'audit, export d'audit, lecture des politiques.

**21 Menu latéral complet et ordonné :** Tableau de bord groupe, Audit, Politiques communes (lecture).

**22 Barre supérieure :** Nom du groupe, sélecteur d'établissement, notifications, profil, déconnexion.

**23 Dashboard complet :** Nombre d'actions auditées, anomalies détectées, exports récents, alertes de conformité.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | Groupe XYZ | Sélecteur école | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU GROUPE      | Audit et Conformité du Groupe             |
|                  |                                           |
| Tableau de bord  | [Actions auditées: 1 240]                 |
| Audit            | [Anomalies: 3] [Exports: 12]              |
| Politiques       | [Alertes conformité: 2]                   |
|                  |                                           |
|                  | Activités récentes                        |
|                  |   14h30 — group_owner — Modification mandat |
|                  |   14h15 — group_director — Annonce publiée |
|                  |   [Voir journal complet]                  |
|                  |                                           |
|                  | Alertes de conformité                     |
|                  |   Accès hors périmètre détecté            |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées, liste des activités récentes.

**26 Indicateurs KPI :**
- `nb_actions_auditees` : COUNT(entrées audit_logs du groupe)
- `nb_anomalies` : COUNT(entrées audit_logs avec statut='anomalie')
- `nb_exports` : COUNT(exports d'audit effectués)
- `alertes_conformite` : COUNT(alertes non résolues)

**27 Graphiques :** Évolution des actions auditées (courbes), types d'actions par rôle (camembert), anomalies par sévérité (barres).

**28 Tableaux du dashboard :** Liste des activités récentes avec horodatage, rôle, action, établissement, statut, lien "Voir détail".

**29 Calendrier et échéances :** Calendrier des audits périodiques, dates de conformité.

**30 Alertes :** Accès hors périmètre, tentative d'escalade de privilèges, action non autorisée.

**31 Actions rapides :** Exporter le journal d'audit, consulter une anomalie, valider une alerte.

**32 Notifications reçues :** Nouvelle anomalie détectée, demande d'export d'audit, alerte de conformité.

**33 Notifications déclenchées :** Rapport d'audit généré, alerte de conformité levée.

**34 Circuits qu'il peut initier :** Aucun (lecture seule, pas d'initiation de circuit métier).

**35 Circuits qu'il peut valider :** Aucun (pas de pouvoir de validation métier).

**36 Circuits auxquels il contribue :** Tous les circuits (observation et audit).

**37 Rapports et exports autorisés :** Export CSV du journal d'audit, rapport de conformité, rapport d'anomalies.

**38 Permissions détaillées par action :**
- `group.dashboard.read` : Lire le dashboard groupe.
- `group.*.read` : Lecture de tous les domaines du groupe (admissions, finance, pedagogy, hr, communication, policies, links, members, delegations).
- `group.audit.read` : Lire le journal d'audit du groupe.
- `group.audit.export` : Exporter le journal d'audit.
- NOT: Toute permission d'écriture (`*.create`, `*.update`, `*.delete`, `*.manage`, `*.publish`, `*.validate`, `*.override`, `*.request`, `*.decide`)

**39 Parcours quotidien type :** Connexion → dashboard groupe → consulter les activités récentes → vérifier les anomalies → exporter le journal d'audit → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Exporter le journal d'audit → fichier CSV généré avec toutes les entrées d'audit du groupe.
- Négatif : Tentative de modifier une donnée → refus `FORBIDDEN:audit_write_forbidden`. Tentative de gérer un mandat → refus `FORBIDDEN:group.members.manage`.

---

### R08 — Secrétaire du groupe (`group_secretary`)

**01 Identifiant technique :** `group_secretary`

**02 Nom affiché :** Secrétaire du Groupe

**03 Espace d'appartenance :** Groupe

**04 Mission principale :** Assurer le secrétariat et la coordination administrative du groupe. Gérer les admissions, la communication et les rattachements écoles.

**05 Position dans l'organisation :** Fonction de coordination administrative. Relevant du propriétaire du groupe.

**06 Supérieur hiérarchique éventuel :** Propriétaire du groupe.

**07 Collaborateurs :** Directeur du groupe, responsables admissions et communication d'établissements, secrétaire d'établissement.

**08 Utilisateurs avec lesquels il interagit :** Propriétaires d'écoles, directeurs d'écoles, familles (via communication).

**09 Responsabilités obligatoires de base :**
- Gérer les admissions du groupe.
- Publier des annonces de communication du groupe.
- Gérer les rattachements écoles du groupe.
- Coordonner les secrétaires d'établissements.

**10 Responsabilités supplémentaires disponibles :** Aucune spécifique.

**11 Responsabilités interdites :** Gérer les mandats groupe. Publier ou révoquer les politiques communes (gouvernance). Accéder aux données financières. Gérer les membres du groupe.

**12 Conditions d'affectation :** Attribué par le propriétaire du groupe.

**13 Conditions d'activation :** Membre actif du groupe avec rôle `group_secretary`.

**14 Conditions de suspension :** Suspension du mandat groupe.

**15 Conditions de révocation :** Révocation par le propriétaire du groupe.

**16 Route d'atterrissage après connexion :** `/group`

**17 Périmètre des données visibles :** Tous les établissements du groupe. Données d'admissions, de communication et de rattachements.

**18 Périmètre des données modifiables :** Annonces de communication, dossiers d'admission, rattachements écoles.

**19 Inventaire exhaustif des pages :** `/group`, `/group/admissions`, `/group/communication`, `/group/policies`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Dashboard groupe, table des admissions, gestion des rattachements, création d'annonces, lecture des politiques.

**21 Menu latéral complet et ordonné :** Tableau de bord groupe, Admissions, Communication, Politiques communes (lecture).

**22 Barre supérieure :** Nom du groupe, sélecteur d'établissement, notifications, profil, déconnexion.

**23 Dashboard complet :** Nombre d'établissements, admissions en cours, annonces récentes, rattachements en attente.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | Groupe XYZ | Sélecteur école | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU GROUPE      | Secrétariat du Groupe                     |
|                  |                                           |
| Tableau de bord  | [Établissements: 1] [Admissions: 5]       |
| Admissions       | [Annonces: 3] [Rattachements: 2]          |
| Communication    |                                           |
| Politiques       |                                           |
|                  | Admissions en cours                       |
|                  |   École A — 5 dossiers en attente         |
|                  |   [Traiter]                               |
|                  |                                           |
|                  | Rattachements écoles                      |
|                  |   École B — en attente de décision        |
|                  |   [Accepter] [Refuser]                    |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées, liste des admissions et rattachements.

**26 Indicateurs KPI :**
- `nb_etablissements` : COUNT(écoles du groupe)
- `admissions_en_cours` : COUNT(dossiers admission statut='en_cours')
- `rattachements_en_attente` : COUNT(rattachements statut='en_attente')
- `annonces_actives` : COUNT(annonces statut='publié')

**27 Graphiques :** Évolutions des admissions (courbes), statuts des rattachements (camembert), annonces par mois (barres).

**28 Tableaux du dashboard :** Liste des établissements avec nom, admissions en cours, rattachements, dernières annonces, lien "Voir détail".

**29 Calendrier et échéances :** Calendrier des admissions, dates de rattachement, campagnes de communication.

**30 Alertes :** Dossiers d'admission en attente, rattachements expirés, annonces à publier.

**31 Actions rapides :** Traiter un dossier d'admission, décider un rattachement, publier une annonce.

**32 Notifications reçues :** Nouveau dossier d'admission, demande de rattachement, alerte de rattachement expiré.

**33 Notifications déclenchées :** Dossier d'admission traité, décision de rattachement, annonce publiée.

**34 Circuits qu'il peut initier :** Création d'annonce de communication, demande de rattachement d'école.

**35 Circuits qu'il peut valider :** Aucun (pas de pouvoir de validation des politiques ou mandats).

**36 Circuits auxquels il contribue :** Admission (traitement), rattachement école (décision), communication (création).

**37 Rapports et exports autorisés :** Export CSV des admissions, rapport de rattachement, rapport de communication.

**38 Permissions détaillées par action :**
- `group.dashboard.read` : Lire le dashboard groupe.
- `group.admissions.read` : Lire les admissions du groupe.
- `group.communication.read` : Lire la communication du groupe.
- `group.communication.create` : Créer une annonce.
- `group.communication.publish` : Publier une annonce.
- `group.policies.read` : Lire les politiques communes.
- `group.links.read` : Lire les rattachements écoles.
- `group.audit.read` : Lire l'audit du groupe (lecture seule).
- NOT: `group.members.manage`, `group.policies.manage`, `group.finance.*`, `group.links.request`, `group.links.decide`, `group.hr.manage`

**39 Parcours quotidien type :** Connexion → dashboard groupe → traiter les admissions → décider les rattachements → publier des annonces → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Décider un rattachement d'école → école rattachée au groupe, consolidation activée.
- Négatif : Tentative d'accéder aux données financières → refus `FORBIDDEN:group.finance.read`. Tentative de gérer un mandat → refus `FORBIDDEN:group.members.manage`.

---

### R09 — Propriétaire d'établissement (`owner`)

**01 Identifiant technique :** `owner`

**02 Nom affiché :** Propriétaire

**03 Espace d'appartenance :** Établissement

**04 Mission principale :** Propriétaire légal de l'établissement. Accès total à toutes les fonctionnalités de l'établissement. Désigne le directeur et valide l'ouverture de l'établissement.

**05 Position dans l'organisation :** Sommet de la hiérarchie de l'établissement. Propriétaire légal.

**06 Supérieur hiérarchique éventuel :** Propriétaire du groupe (si rattaché) ou propriétaire du produit SaaS (si indépendant).

**07 Collaborateurs :** Directeur de l'établissement, responsables de chaque domaine (finance, pédagogie, RH, etc.).

**08 Utilisateurs avec lesquels il interagit :** Propriétaire du groupe, directeur d'établissement, familles (indirectement).

**09 Responsabilités obligatoires de base :**
- Valider l'ouverture de l'établissement.
- Désigner le directeur de l'établissement.
- Gérer l'abonnement de l'établissement.
- Valider les décisions structurantes de l'établissement.

**10 Responsabilités supplémentaires disponibles :** Aucune (accès total par définition).

**11 Responsabilités interdites :** Accéder aux établissements hors de son périmètre. Obtenir automatiquement les droits Super Admin SaaS.

**12 Conditions d'affectation :** Créé par le Super Admin SaaS ou le propriétaire du groupe.

**13 Conditions d'activation :** Compte actif, établissement rattaché et ouvert.

**14 Conditions de suspension :** Suspension du compte ou fermeture de l'établissement.

**15 Conditions de révocation :** Révocation par le propriétaire du groupe ou le Super Admin SaaS.

**16 Route d'atterrissage après connexion :** `/school/dashboard`

**17 Périmètre des données visibles :** Toutes les données de l'établissement (élèves, personnel, finances, pédagogie, etc.).

**18 Périmètre des données modifiables :** Toutes les données de l'établissement.

**19 Inventaire exhaustif des pages :** Toutes les pages `/school/*`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Toutes les sous-pages et sous-écrans de l'établissement.

**21 Menu latéral complet et ordonné :** Tableau de bord, Classes, Matières, Évaluations, Notes, Présences, Admissions, Élèves, Communication, Finance, RH, Logistique, Gouvernance, Paramètres.

**22 Barre supérieure :** Nom de l'établissement, année scolaire, notifications, profil, déconnexion.

**23 Dashboard complet :** Effectifs, admissions, résultats, finances, présences, alertes.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | École Alpha | Année 2026-27 | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU ÉCOLE       | Tableau de bord Propriétaire              |
|                  |                                           |
| Dashboard        | [Élèves: 150] [Personnel: 25]            |
| Classes          | [Admissions: 12] [Taux réussite: 85%]    |
| Matières         | [Facturé: 45 000 MAD] [Encaissé: 40 000] |
| Évaluations      |                                           |
| Notes            |                                           |
| Présences        |                                           |
| Admissions       |                                           |
| Élèves           |                                           |
| Communication    |                                           |
| Finance          |                                           |
| RH               |                                           |
| Logistique       |                                           |
| Gouvernance      |                                           |
| Paramètres       |                                           |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées, actions principales.

**26 Indicateurs KPI :**
- `nb_eleves` : COUNT(élèves inscrits)
- `nb_personnel` : COUNT(personnel actif)
- `taux_reussite` : Moyenne des taux de réussite par classe
- `total_facture` : SUM(factures scolaires)

**27 Graphiques :** Évolution des effectifs (courbes), répartition par classe (camembert), résultats financiers (barres).

**28 Tableaux du dashboard :** Liste des classes avec nom, effectif, taux de réussite, professeur principal, lien "Voir détail".

**29 Calendrier et échéances :** Calendrier scolaire, dates de facturation, périodes d'évaluation.

**30 Alertes :** Effectifs en baisse, factures impayées, alertes de sécurité.

**31 Actions rapides :** Valider l'ouverture, désigner le directeur, gérer l'abonnement.

**32 Notifications reçues :** Demande d'ouverture, alerte d'abonnement, ticket support.

**33 Notifications déclenchées :** Décision d'ouverture, désignation de directeur, modification d'abonnement.

**34 Circuits qu'il peut initier :** Création d'établissement, validation d'ouverture, changement de directeur.

**35 Circuits qu'il peut valider :** Ouverture d'établissement, changement de propriétaire.

**36 Circuits auxquels il contribue :** Tous les circuits de l'établissement (décideur final).

**37 Rapports et exports autorisés :** Rapport d'activité de l'établissement, export des données complètes, journal d'audit.

**38 Permissions détaillées par action :**
- `school.*.read` : Lecture de toutes les données de l'établissement.
- `school.*.create` : Création de toutes les données de l'établissement.
- `school.*.update` : Modification de toutes les données de l'établissement.
- `school.*.delete` : Suppression de toutes les données de l'établissement.
- `school.*.validate` : Validation de toutes les actions de l'établissement.
- `school.*.export` : Export de toutes les données de l'établissement.
- `school.subscriptions.manage` : Gestion de l'abonnement.
- `school.users.manage` : Gestion des utilisateurs de l'établissement.

**39 Parcours quotidien type :** Connexion → dashboard établissement → consulter les indicateurs → valider les décisions structurantes → gérer l'abonnement → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Valider l'ouverture de l'établissement → établissement passé en statut 'ouvert', directeur peut se connecter.
- Négatif : Tentative d'accéder à un autre établissement → refus `FORBIDDEN_SCOPE`. Tentative d'obtenir les droits Super Admin → refus `FORBIDDEN_PLATFORM_ADMIN`.

---

### R10 — Directeur d'établissement (`director`)

**01 Identifiant technique :** `director`

**02 Nom affiché :** Directeur

**03 Espace d'appartenance :** Établissement

**04 Mission principale :** Pilotage opérationnel de l'établissement. Gestion quotidienne de toutes les fonctions pédagogiques, administratives et financières sous la responsabilité du propriétaire.

**05 Position dans l'organisation :** Second du propriétaire. Responsable opérationnel de l'établissement.

**06 Supérieur hiérarchique éventuel :** Propriétaire de l'établissement.

**07 Collaborateurs :** Directeur pédagogique, responsable financier, administrateur, secrétaire, responsables de chaque domaine.

**08 Utilisateurs avec lesquels il interagit :** Enseignants, surveillants, familles, propriétaire du groupe.

**09 Responsabilités obligatoires de base :**
- Piloter l'opérationnel de l'établissement.
- Valider les inscriptions et réinscriptions.
- Superviser les résultats pédagogiques.
- Gérer le budget de l'établissement.

**10 Responsabilités supplémentaires disponibles :** Configuration des responsabilités supplémentaires par le propriétaire.

**11 Responsabilités interdites :** Accéder aux établissements hors de son périmètre. Modifier l'abonnement SaaS (réservé au propriétaire).

**12 Conditions d'affectation :** Attribué par le propriétaire de l'établissement.

**13 Conditions d'activation :** Compte actif, établissement ouvert, rôle `director` actif.

**14 Conditions de suspension :** Suspension du compte ou fermeture de l'établissement.

**15 Conditions de révocation :** Révocation par le propriétaire de l'établissement.

**16 Route d'atterrissage après connexion :** `/school/dashboard`

**17 Périmètre des données visibles :** Toutes les données de l'établissement selon ses permissions fines.

**18 Périmètre des données modifiables :** Données selon ses permissions fines (34 permissions).

**19 Inventaire exhaustif des pages :** `/school/*` (selon permissions).

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Toutes les sous-pages selon permissions.

**21 Menu latéral complet et ordonné :** Tableau de bord, Classes, Matières, Évaluations, Notes, Présences, Admissions, Élèves, Communication, Finance, RH, Logistique, Gouvernance.

**22 Barre supérieure :** Nom de l'établissement, année scolaire, notifications, profil, déconnexion.

**23 Dashboard complet :** Effectifs, admissions, résultats, présences, finances, alertes opérationnelles.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | École Alpha | Année 2026-27 | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU ÉCOLE       | Tableau de bord Directeur                 |
|                  |                                           |
| Dashboard        | [Élèves: 150] [Personnel: 25]            |
| Classes          | [Admissions: 12] [Taux réussite: 85%]    |
| Matières         | [Facturé: 45 000 MAD] [Encaissé: 40 000] |
| Évaluations      | [Alertes: 3]                              |
| Notes            |                                           |
| Présences        |                                           |
| Admissions       |                                           |
| Élèves           |                                           |
| Communication    |                                           |
| Finance          |                                           |
| RH               |                                           |
| Logistique       |                                           |
| Gouvernance      |                                           |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées.

**26 Indicateurs KPI :**
- `nb_eleves` : COUNT(élèves inscrits)
- `taux_reussite` : Moyenne des taux de réussite
- `taux_assiduite` : (présences / total) * 100
- `total_facture` : SUM(factures scolaires)

**27 Graphiques :** Répartition des effectifs par classe, évolution des résultats, présence/absence.

**28 Tableaux du dashboard :** Liste des classes avec effectif, taux de réussite, professeur principal.

**29 Calendrier et échéances :** Calendrier scolaire, dates d'évaluation, échéances financières.

**30 Alertes :** Taux d'absentéisme élevé, impayés, résultats en baisse.

**31 Actions rapides :** Valider une inscription, consulter les résultats, gérer une alerte.

**32 Notifications reçues :** Nouvelle inscription, alerte de résultat, ticket parent.

**33 Notifications déclenchées :** Décision d'inscription, publication de résultat, communication famille.

**34 Circuits qu'il peut initier :** Admission, pédagogie, notes, présences, discipline.

**35 Circuits qu'il peut valider :** Admission, validation des résultats, validation des présences.

**36 Circuits auxquels il contribue :** Tous les circuits de l'établissement.

**37 Rapports et exports autorisés :** Rapport d'activité, export des classes, export des résultats, export des présences.

**38 Permissions détaillées par action (34 permissions fines) :**
- `school.dashboard.read`, `school.classes.read/write`, `school.subjects.read/write`
- `school.evaluations.read/write`, `school.grades.read/write/validate`
- `school.attendance.read/write`, `school.admissions.read/write/validate`
- `school.students.read/write`, `school.communication.read/write`
- `school.finance.read`, `school.hr.read`
- `school.settings.read/write`, `school.users.read`

**39 Parcours quotidien type :** Connexion → dashboard → consulter les alertes → valider les admissions → superviser les résultats → gérer les présences → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Valider une admission → élève inscrit, dossier créé, famille notifiée.
- Négatif : Tentative de modifier l'abonnement SaaS → refus `FORBIDDEN:school.subscriptions.manage`. Tentative d'accéder à un autre établissement → refus `FORBIDDEN_SCOPE`.

---

### R11 — Directeur pédagogique (`pedagogic_director`)

**01 Identifiant technique :** `pedagogic_director`

**02 Nom affiché :** Directeur pédagogique

**03 Espace d'appartenance :** Établissement

**04 Mission principale :** Pilotage pédagogique de lénagement. Gestion des classes, matières, programmes, évaluations et notes. Supervision des enseignants.

**05 Position dans l'organisation :** Responsable pédagogique de l'établissement. Relevant du directeur.

**06 Supérieur hiérarchique éventuel :** Directeur de l'établissement.

**07 Collaborateurs :** Enseignants, surveillant général, secrétaire, responsable admissions.

**08 Utilisateurs avec lesquels il interagit :** Élèves, familles (via communication), directeurs d'autres établissements.

**09 Responsabilités obligatoires de base :**
- Gérer les classes, matières et programmes.
- Superviser les évaluations et la publication des notes.
- Valider les emplois du temps.
- Superviser les enseignants.

**10 Responsabilités supplémentaires disponibles :** Configuration par le directeur.

**11 Responsabilités interdites :** Accéder aux données financières complètes. Gérer le personnel RH. Accéder aux établissements hors de son périmètre.

**12 Conditions d'affectation :** Attribué par le directeur de l'établissement.

**13 Conditions d'activation :** Compte actif, rôle `pedagogic_director` actif.

**14 Conditions de suspension :** Suspension du compte.

**15 Conditions de révocation :** Révocation par le directeur de l'établissement.

**16 Route d'atterrissage après connexion :** `/school/academics`

**17 Périmètre des données visibles :** Données pédagogiques de l'établissement (classes, matières, évaluations, notes, présences agrégées par classe).

**18 Périmètre des données modifiables :** Classes, matières, programmes, évaluations, notes.

**19 Inventaire exhaustif des pages :** `/school/academics/*`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Classes, matières, programmes, évaluations, examens, emplois du temps, compétences, années scolaires.

**21 Menu latéral complet et ordonné :** Tableau de bord, Classes, Matières, Programmes, Évaluations, Examens, Emplois du temps, Compétences, Années scolaires.

**22 Barre supérieure :** Nom de l'établissement, année scolaire, notifications, profil, déconnexion.

**23 Dashboard complet :** Nombre de classes, matières, évaluations en cours, taux de réussite, alertes pédagogiques.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | École Alpha | Année 2026-27 | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU ÉCOLE       | Tableau de bord Directeur Pédagogique     |
|                  |                                           |
| Dashboard        | [Classes: 8] [Matières: 24]              |
| Classes          | [Évaluations: 15] [Taux réussite: 82%]   |
| Matières         | [Alertes pédagogiques: 2]                |
| Programmes       |                                           |
| Évaluations      |                                           |
| Examens          |                                           |
| Emplois du temps |                                           |
| Compétences      |                                           |
| Années scolaires |                                           |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées.

**26 Indicateurs KPI :**
- `nb_classes` : COUNT(classes)
- `nb_matieres` : COUNT(matières)
- `nb_evaluations_en_cours` : COUNT(évaluations statut='en_cours')
- `taux_reussite` : Moyenne des taux de réussite

**27 Graphiques :** Répartition des classes par niveau, évolution des taux de réussite, évaluations par matière.

**28 Tableaux du dashboard :** Liste des classes avec nom, effectif, taux de réussite, professeur principal.

**29 Calendrier et échéances :** Calendrier pédagogique, dates d'évaluation, périodes de bulletins.

**30 Alertes :** Évaluations en retard, taux de réussite faible, matières sans enseignant.

**31 Actions rapides :** Valider un emploi du temps, publier des notes, gérer une évaluation.

**32 Notifications reçues :** Évaluation en attente, demande d'emploi du temps, alerte pédagogique.

**33 Notifications déclenchées :** Notes publiées, emploi du temps validé, évaluation créée.

**34 Circuits qu'il peut initier :** Pédagogie, notes, devoirs, planning.

**35 Circuits qu'il peut valider :** Pédagogie, notes, validation des résultats.

**36 Circuits auxquels il contribue :** Pédagogie, admissions (affectation classe), planning.

**37 Rapports et exports autorisés :** Rapport pédagogique, export des classes, export des notes, export des matières.

**38 Permissions détaillées par action (16 permissions pédagogie) :**
- `school.classes.read/write`, `school.subjects.read/write`
- `school.programs.read/write`, `school.evaluations.read/write`
- `school.grades.read/write/validate`, `school.timetable.read/write`
- `school.competencies.read/write`, `school.academic_years.read/write`

**39 Parcours quotidien type :** Connexion → dashboard pédagogique → consulter les évaluations → valider les notes → gérer les emplois du temps → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Publier des notes → notes visibles par les enseignants et familles, bulletins générés.
- Négatif : Tentative d'accéder aux finances complètes → refus `FORBIDDEN:school.finance.read`. Tentative d'accéder à un autre établissement → refus `FORBIDDEN_SCOPE`.

---

### R12 — Responsable financier (`finance`)

**01 Identifiant technique :** `finance`

**02 Nom affiché :** Responsable financier

**03 Espace d'appartenance :** Établissement

**04 Mission principale :** Gestion financière de l'établissement. Tarifs, factures, encaissements, budgétisation, comptabilité.

**05 Position dans l'organisation :** Responsable financier de l'établissement. Relevant du directeur.

**06 Supérieur hiérarchique éventuel :** Directeur de l'établissement.

**07 Collaborateurs :** Caissier, comptable, secrétaire, directeur.

**08 Utilisateurs avec lesquels il interagit :** Familles (paiements), fournisseurs, propriétaire de l'établissement.

**09 Responsabilités obligatoires de base :**
- Gérer les grilles tarifaires et les frais.
- Émettre et suivre les factures scolaires.
- Enregistrer les encaissements et paiements.
- Gérer la caisse et le rapprochement.

**10 Responsabilités supplémentaires disponibles :** Configuration par le directeur.

**11 Responsabilités interdites :** Accéder aux données pédagogiques individuelles. Gérer le personnel RH. Accéder aux établissements hors de son périmètre.

**12 Conditions d'affectation :** Attribué par le directeur de l'établissement.

**13 Conditions d'activation :** Compte actif, rôle `finance` actif.

**14 Conditions de suspension :** Suspension du compte.

**15 Conditions de révocation :** Révocation par le directeur de l'établissement.

**16 Route d'atterrissage après connexion :** `/school/finance`

**17 Périmètre des données visibles :** Données financières de l'établissement (tarifs, factures, paiements, caisses, budgets).

**18 Périmètre des données modifiables :** Tarifs, factures, paiements, caisses, dépenses, budgets.

**19 Inventaire exhaustif des pages :** `/school/finance/*`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Tarifs, factures, paiements, caisses, dépenses, budgets, comptabilité.

**21 Menu latéral complet et ordonné :** Tableau de bord, Tarifs, Factures, Paiements, Caisses, Dépenses, Budgets, Comptabilité.

**22 Barre supérieure :** Nom de l'établissement, année scolaire, notifications, profil, déconnexion.

**23 Dashboard complet :** Facturé, encaissé, impayés, taux de recouvrement, soldes de caisse.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | École Alpha | Année 2026-27 | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU ÉCOLE       | Tableau de bord Responsable Financier     |
|                  |                                           |
| Dashboard        | [Facturé: 45 000 MAD] [Encaissé: 40 000] |
| Tarifs           | [Impayés: 5 000 MAD] [Taux recouvrement: 89%]|
| Factures         |                                           |
| Paiements        |                                           |
| Caisses          |                                           |
| Dépenses         |                                           |
| Budgets          |                                           |
| Comptabilité     |                                           |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées.

**26 Indicateurs KPI :**
- `total_facture` : SUM(factures scolaires)
- `total_encaisse` : SUM(encaissements)
- `total_impaye` : SUM(factures statut='impayé')
- `taux_recouvrement` : (encaissé / facturé) * 100

**27 Graphiques :** Évolution du facturé et encaissé, répartition par statut de paiement, dépenses par catégorie.

**28 Tableaux du dashboard :** Liste des factures avec numéro, élève, montant, statut, date échéance.

**29 Calendrier et échéances :** Dates de facturation, échéances de paiement, clôtures mensuelles.

**30 Alertes :** Factures impayées, taux de recouvrement faible, solde de caisse bas.

**31 Actions rapides :** Émettre une facture, enregistrer un paiement, relancer un impayé.

**32 Notifications reçues :** Paiement en retard, facture impayée, alerte de caisse.

**33 Notifications déclenchées :** Facture émise, paiement enregistré, relance envoyée.

**34 Circuits qu'il peut initier :** Facturation, dépenses, encaissements.

**35 Circuits qu'il peut valider :** Facturation, validation des dépenses.

**36 Circuits auxquels il contribue :** Admission (facturation inscription), cantine (facturation repas), transport (facturation abonnement).

**37 Rapports et exports autorisés :** Rapport financier, export des factures, export des paiements, export comptable.

**38 Permissions détaillées par action (5 permissions finance scolaire) :**
- `school.finance.fees.read/write`, `school.finance.invoices.read/write`
- `school.finance.payments.read/write`, `school.finance.cash.read/write`
- `school.finance.expenses.read/write`

**39 Parcours quotidien type :** Connexion → dashboard financier → consulter les impayés → émettre des factures → enregistrer les encaissements → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Émettre une facture → facture créée, famille notifiée, échéance programmée.
- Négatif : Tentative d'accéder aux données pédagogiques individuelles → refus `FORBIDDEN:school.grades.read`. Tentative d'accéder à un autre établissement → refus `FORBIDDEN_SCOPE`.

---

### R13 — Administrateur d'établissement (`school_admin`)

**01 Identifiant technique :** `school_admin`

**02 Nom affiché :** Administrateur Établissement

**03 Espace d'appartenance :** Établissement

**04 Mission principale :** Administration technique de l'établissement. Gestion des utilisateurs, rôles, permissions, modules et gouvernance de l'établissement.

**05 Position dans l'organisation :** Responsable administratif et technique de l'établissement. Relevant du directeur.

**06 Supérieur hiérarchique éventuel :** Directeur de l'établissement.

**07 Collaborateurs :** Secrétaire, directeur, responsables de chaque domaine.

**08 Utilisateurs avec lesquels il interagit :** Enseignants, personnel, familles (via comptes), propriétaire de l'établissement.

**09 Responsabilités obligatoires de base :**
- Gérer les utilisateurs et leurs comptes de l'établissement.
- Attribuer les rôles et permissions aux utilisateurs.
- Configurer les modules activables de l'établissement.
- Gérer la gouvernance de l'établissement (délégations, approbations).

**10 Responsabilités supplémentaires disponibles :** Configuration par le directeur.

**11 Responsabilités interdites :** Accéder aux données pédagogiques individuelles (notes, présences élèves). Gérer les finances de l'établissement. Accéder aux établissements hors de son périmètre.

**12 Conditions d'affectation :** Attribué par le directeur de l'établissement.

**13 Conditions d'activation :** Compte actif, rôle `school_admin` actif.

**14 Conditions de suspension :** Suspension du compte.

**15 Conditions de révocation :** Révocation par le directeur de l'établissement.

**16 Route d'atterrissage après connexion :** `/school/governance`

**17 Périmètre des données visibles :** Données de gouvernance de l'établissement (utilisateurs, rôles, permissions, modules, délégations).

**18 Périmètre des données modifiables :** Utilisateurs, rôles, permissions, modules, délégations, approbations.

**19 Inventaire exhaustif des pages :** `/school/governance/*`, `/school/workspace`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Gouvernance, approbations, audit, délégations, rôles, permissions, organisation, privacy, sécurité, workflows, workspace.

**21 Menu latéral complet et ordonné :** Tableau de bord, Gouvernance, Approbations, Audit, Délégations, Rôles, Permissions, Organisation, Privacy, Sécurité, Workflows, Workspace.

**22 Barre supérieure :** Nom de l'établissement, année scolaire, notifications, profil, déconnexion.

**23 Dashboard complet :** Nombre d'utilisateurs, rôles actifs, modules activés, demandes d'approbation, alertes de sécurité.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | École Alpha | Année 2026-27 | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU ÉCOLE       | Tableau de bord Administrateur            |
|                  |                                           |
| Dashboard        | [Utilisateurs: 45] [Rôles actifs: 12]    |
| Gouvernance      | [Modules activés: 10] [Approbations: 3]  |
| Approbations     |                                           |
| Audit            |                                           |
| Délégations      |                                           |
| Rôles            |                                           |
| Permissions      |                                           |
| Organisation     |                                           |
| Privacy          |                                           |
| Sécurité         |                                           |
| Workflows        |                                           |
| Workspace        |                                           |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées.

**26 Indicateurs KPI :**
- `nb_utilisateurs` : COUNT(utilisateurs de l'établissement)
- `nb_roles_actifs` : COUNT(roles distincts utilisés)
- `nb_modules_actives` : COUNT(modules activés)
- `nb_approbations_attente` : COUNT(demandes approbation statut='en_attente')

**27 Graphiques :** Répartition des utilisateurs par rôle, modules les plus utilisés, demandes d'approbation par type.

**28 Tableaux du dashboard :** Liste des utilisateurs avec nom, rôle, email, statut, dernière connexion.

**29 Calendrier et échéances :** Calendrier des révisions de permissions, renouvellements de modules.

**30 Alertes :** Utilisateur sans rôle, demande d'approbation en attente, module expiré.

**31 Actions rapides :** Créer un utilisateur, attribuer un rôle, valider une approbation.

**32 Notifications reçues :** Nouvelle demande d'approbation, alerte de sécurité, demande de délégation.

**33 Notifications déclenchées :** Utilisateur créé, rôle attribué, approbation validée.

**34 Circuits qu'il peut initier :** Délégations, workflows, approbations.

**35 Circuits qu'il peut valider :** Approbations, délégations.

**36 Circuits auxquels il contribue :** Tous les circuits (gestion des permissions et déléguations).

**37 Rapports et exports autorisés :** Rapport de gouvernance, export des utilisateurs, export des rôles, journal d'audit.

**38 Permissions détaillées par action (18 permissions) :**
- `school.users.read/write`, `school.roles.read/write`
- `school.permissions.read/write`, `school.modules.read/write`
- `school.governance.read/write`, `school.delegations.read/write`
- `school.approvals.read/write`, `school.audit.read`

**39 Parcours quotidien type :** Connexion → dashboard administrateur → gérer les utilisateurs → valider les approbations → configurer les modules → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Créer un utilisateur et lui attribuer un rôle → compte créé, utilisateur peut se connecter avec son rôle.
- Négatif : Tentative d'accéder aux notes des élèves → refus `FORBIDDEN:school.grades.read`. Tentative d'accéder à un autre établissement → refus `FORBIDDEN_SCOPE`.

---

### R14 — Secrétaire (`secretary`)

**01 Identifiant technique :** `secretary`

**02 Nom affiché :** Secrétaire

**03 Espace d'appartenance :** Établissement

**04 Mission principale :** Secrétariat de l'établissement. Gestion des admissions, de la communication et des tâches administratives courantes.

**05 Position dans l'organisation :** Responsable du secrétariat. Relevant du directeur.

**06 Supérieur hiérarchique éventuel :** Directeur de l'établissement.

**07 Collaborateurs :** Responsable admissions, responsable communication, directeur, enseignants.

**08 Utilisateurs avec lesquels il interagit :** Familles, élèves, enseignants, fournisseurs.

**09 Responsabilités obligatoires de base :**
- Traiter les dossiers d'admission et de réinscription.
- Gérer la communication interne et externe de l'établissement.
- Gérer les tâches administratives et les courriers.
- Accueillir et orienter les visiteurs et familles.

**10 Responsabilités supplémentaires disponibles :** Configuration par le directeur.

**11 Responsabilités interdites :** Accéder aux données financières complètes. Gérer les notes et évaluations. Gérer le personnel RH. Accéder aux établissements hors de son périmètre.

**12 Conditions d'affectation :** Attribué par le directeur de l'établissement.

**13 Conditions d'activation :** Compte actif, rôle `secretary` actif.

**14 Conditions de suspension :** Suspension du compte.

**15 Conditions de révocation :** Révocation par le directeur de l'établissement.

**16 Route d'atterrissage après connexion :** `/school/admissions`

**17 Périmètre des données visibles :** Données d'admissions, de communication et de tâches de l'établissement.

**18 Périmètre des données modifiables :** Dossiers d'admission, annonces de communication, tâches administratives.

**19 Inventaire exhaustif des pages :** `/school/admissions`, `/school/communication`, `/school/tasks`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Admissions, réinscriptions, messages, notifications, tâches, workflows.

**21 Menu latéral complet et ordonné :** Tableau de bord, Admissions, Communication, Messages, Notifications, Tâches.

**22 Barre supérieure :** Nom de l'établissement, année scolaire, notifications, profil, déconnexion.

**23 Dashboard complet :** Admissions en cours, messages non lus, tâches en attente, annonces récentes.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | École Alpha | Année 2026-27 | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU ÉCOLE       | Tableau de bord Secrétaire                |
|                  |                                           |
| Dashboard        | [Admissions: 8] [Messages: 15]           |
| Admissions       | [Tâches: 12] [Annonces: 3]               |
| Communication    |                                           |
| Messages         |                                           |
| Notifications    |                                           |
| Tâches           |                                           |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées.

**26 Indicateurs KPI :**
- `admissions_en_cours` : COUNT(dossiers admission statut='en_cours')
- `messages_non_lus` : COUNT(messages statut='non_lu')
- `taches_en_attente` : COUNT(tâches statut='en_attente')
- `annonces_recentes` : COUNT(annonces période='semaine')

**27 Graphiques :** Évolutions des admissions, messages par type, tâches par statut.

**28 Tableaux du dashboard :** Liste des admissions en cours avec nom d'élève, statut, date de dossier, lien "Traiter".

**29 Calendrier et échéances :** Calendrier des admissions, dates de réinscription, campagnes de communication.

**30 Alertes :** Dossiers d'admission en attente, messages urgents, tâches en retard.

**31 Actions rapides :** Traiter un dossier d'admission, envoyer un message, créer une tâche.

**32 Notifications reçues :** Nouveau dossier d'admission, message parent, alerte de tâche.

**33 Notifications déclenchées :** Dossier traité, message envoyé, tâche créée.

**34 Circuits qu'il peut initier :** Admission, communication, tâches.

**35 Circuits qu'il peut valider :** Admission (traitement), communication (envoi).

**36 Circuits auxquels il contribue :** Admission, communication, planning (tâches).

**37 Rapports et exports autorisés :** Rapport d'admission, export des messages, export des tâches.

**38 Permissions détaillées par action (10 permissions) :**
- `school.admissions.read/write`, `school.admissions.enrollments.read/write`
- `school.communication.read/write`, `school.communication.messages.read/write`
- `school.communication.notifications.read/write`
- `school.tasks.read/write`

**39 Parcours quotidien type :** Connexion → dashboard secrétaire → traiter les admissions → répondre aux messages → gérer les tâches → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Traiter un dossier d'admission → admission validée, famille notifiée, élève inscrit.
- Négatif : Tentative d'accéder aux données financières → refus `FORBIDDEN:school.finance.read`. Tentative d'accéder à un autre établissement → refus `FORBIDDEN_SCOPE`.

---

### R15 — Responsable admissions (`admissions`)

**01 Identifiant technique :** `admissions`

**02 Nom affiché :** Responsable admissions

**03 Espace d'appartenance :** Établissement

**04 Mission principale :** Gestion complète des admissions et réinscriptions. Dossiers de candidature, décisions d'admission, listes d'attente.

**05 Position dans l'organisation :** Responsable des admissions. Relevant du directeur.

**06 Supérieur hiérarchique éventuel :** Directeur de l'établissement.

**07 Collaborateurs :** Secrétaire, directeur, responsable pédagogique, familles.

**08 Utilisateurs avec lesquels il interagit :** Familles, futurs élèves, écoles d'origine.

**09 Responsabilités obligatoires de base :**
- Gérer les formulaires de candidature et les dossiers d'admission.
- Traiter les réinscriptions annuelles.
- Gérer les listes d'attente.
- Prendre les décisions d'admission (avec validation du directeur).

**10 Responsabilités supplémentaires disponibles :** Configuration par le directeur.

**11 Responsabilités interdites :** Accéder aux données financières complètes. Gérer les notes et évaluations. Valider seul une admission (nécessite validation du directeur).

**12 Conditions d'affectation :** Attribué par le directeur de l'établissement.

**13 Conditions d'activation :** Compte actif, rôle `admissions` actif.

**14 Conditions de suspension :** Suspension du compte.

**15 Conditions de révocation :** Révocation par le directeur de l'établissement.

**16 Route d'atterrissage après connexion :** `/school/admissions`

**17 Périmètre des données visibles :** Données d'admissions de l'établissement (candidatures, dossiers, décisions, listes d'attente).

**18 Périmètre des données modifiables :** Dossiers d'admission, décisions, listes d'attente, réinscriptions.

**19 Inventaire exhaustif des pages :** `/school/admissions`, `/school/admissions/enrollments`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Formulaires de candidature, pièces et dossiers, listes d'attente, décisions d'admission, réinscriptions.

**21 Menu latéral complet et ordonné :** Tableau de bord, Admissions, Réinscriptions.

**22 Barre supérieure :** Nom de l'établissement, année scolaire, notifications, profil, déconnexion.

**23 Dashboard complet :** Candidatures en cours, admissions validées, réinscriptions, listes d'attente.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | École Alpha | Année 2026-27 | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU ÉCOLE       | Tableau de bord Responsable Admissions    |
|                  |                                           |
| Dashboard        | [Candidatures: 25] [Admissions: 12]      |
| Admissions       | [Réinscriptions: 45] [Liste attente: 8]  |
| Réinscriptions   |                                           |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées.

**26 Indicateurs KPI :**
- `candidatures_en_cours` : COUNT(dossiers statut='en_cours')
- `admissions_validees` : COUNT(dossiers statut='admis')
- `reinscriptions` : COUNT(élèves réinscrits)
- `liste_attente` : COUNT(élèves en liste d'attente)

**27 Graphiques :** Évolutions des candidatures, répartition par statut d'admission, réinscriptions par niveau.

**28 Tableaux du dashboard :** Liste des candidatures avec nom d'élève, niveau, statut, date de dossier, lien "Traiter".

**29 Calendrier et échéances :** Calendrier des admissions, campagnes de réinscription, dates de rentrée.

**30 Alertes :** Dossiers incomplets, candidatures en attente, places limitées par niveau.

**31 Actions rapides :** Traiter une candidature, valider une admission, gérer une liste d'attente.

**32 Notifications reçues :** Nouvelle candidature, dossier incomplet, demande de réinscription.

**33 Notifications déclenchées :** Décision d'admission, notification famille, confirmation d'inscription.

**34 Circuits qu'il peut initier :** Admission, réinscription.

**35 Circuits qu'il peut valider :** Admission (traitement du dossier, décision sous validation du directeur).

**36 Circuits auxquels il contribue :** Admission, pédagogie (affectation classe), finance (facturation inscription).

**37 Rapports et exports autorisés :** Rapport d'admission, export des candidatures, export des admissions, export des réinscriptions.

**38 Permissions détaillées par action (7 permissions) :**
- `school.admissions.read/write`, `school.admissions.enrollments.read/write`
- `school.admissions.decisions.read/write`, `school.admissions.waitlist.read/write`

**39 Parcours quotidien type :** Connexion → dashboard admissions → traiter les candidatures → gérer les listes d'attente → valider les réinscriptions → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Valider une admission → élève admis, famille notifiée, place réservée.
- Négatif : Tentative d'accéder aux données financières → refus `FORBIDDEN:school.finance.read`. Tentative d'accéder à un autre établissement → refus `FORBIDDEN_SCOPE`.

---

### R16 — Responsable RH (`hr`)

**01 Identifiant technique :** `hr`

**02 Nom affiché :** Responsable RH

**03 Espace d'appartenance :** Établissement

**04 Mission principale :** Gestion des ressources humaines de l'établissement. Dossiers du personnel, contrats, congés, paie, recrutement.

**05 Position dans l'organisation :** Responsable RH de l'établissement. Relevant du directeur.

**06 Supérieur hiérarchique éventuel :** Directeur de l'établissement.

**07 Collaborateurs :** Directeur, secrétaire, responsables de département, personnel.

**08 Utilisateurs avec lesquels il interagit :** Enseignants, personnel administratif, candidats, organismes sociaux.

**09 Responsabilités obligatoires de base :**
- Gérer les dossiers du personnel et les contrats.
- Gérer les congés et absences du personnel.
- Suivre les qualifications et habilitations.
- Gérer le recrutement et l'onboarding.

**10 Responsabilités supplémentaires disponibles :** Configuration par le directeur.

**11 Responsabilités interdites :** Accéder aux données financières complètes. Gérer les notes des élèves. Accéder aux établissements hors de son périmètre.

**12 Conditions d'affectation :** Attribué par le directeur de l'établissement.

**13 Conditions d'activation :** Compte actif, rôle `hr` actif.

**14 Conditions de suspension :** Suspension du compte.

**15 Conditions de révocation :** Révocation par le directeur de l'établissement.

**16 Route d'atterrissage après connexion :** `/school/hr`

**17 Périmètre des données visibles :** Données RH de l'établissement (dossiers personnel, contrats, congés, qualifications).

**18 Périmètre des données modifiables :** Dossiers du personnel, congés, qualifications, recrutement.

**19 Inventaire exhaustif des pages :** `/school/hr/*`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Employés, carrière, congés, paie, qualifications, recrutement.

**21 Menu latéral complet et ordonné :** Tableau de bord, RH, Employés, Carrière, Congés, Paie, Qualifications, Recrutement.

**22 Barre supérieure :** Nom de l'établissement, année scolaire, notifications, profil, déconnexion.

**23 Dashboard complet :** Effectif personnel, congés en cours, recrutements en cours, contrats arrivant à échéance.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | École Alpha | Année 2026-27 | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU ÉCOLE       | Tableau de bord Responsable RH            |
|                  |                                           |
| Dashboard        | [Personnel: 45] [Congés: 8]              |
| RH               | [Recrutements: 3] [Contrats échus: 2]    |
| Employés         |                                           |
| Carrière         |                                           |
| Congés           |                                           |
| Paie             |                                           |
| Qualifications   |                                           |
| Recrutement      |                                           |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées.

**26 Indicateurs KPI :**
- `effectif_personnel` : COUNT(personnel actif)
- `conges_en_cours` : COUNT(congés statut='en_cours')
- `recrutements_en_cours` : COUNT(recrutements statut='en_cours')
- `contrats_echeance` : COUNT(contrats date_fin < +30j)

**27 Graphiques :** Répartition du personnel par fonction, congés par type, évolutions des effectifs.

**28 Tableaux du dashboard :** Liste du personnel avec nom, fonction, contrat, statut, date d'embauche.

**29 Calendrier et échéances :** Calendrier des congés, dates de paie, échéances de contrats.

**30 Alertes :** Contrats arrivant à échéance, congés non soldés, absences prolongées.

**31 Actions rapides :** Gérer un congé, créer un recrutement, mettre à jour un dossier.

**32 Notifications reçues :** Demande de congé, contrat arrivant à échéance, nouvelle candidature.

**33 Notifications déclenchées :** Congé validé, contrat signé, candidature traitée.

**34 Circuits qu'il peut initier :** RH (congés), recrutement.

**35 Circuits qu'il peut valider :** RH (congés, absences).

**36 Circuits auxquels il contribue :** RH, planning (remplacements).

**37 Rapports et exports autorisés :** Rapport RH, export des employés, export des congés, export de la paie.

**38 Permissions détaillées par action (2 permissions couverture fine faible) :**
- `school.hr.employees.read/write`, `school.hr.leaves.read/write`

**39 Parcours quotidien type :** Connexion → dashboard RH → gérer les congés → suivre le recrutement → mettre à jour les dossiers → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Valider un congé → congé passé en statut validé, planning mis à jour, employé notifié.
- Négatif : Tentative d'accéder aux données financières → refus `FORBIDDEN:school.finance.read`. Tentative d'accéder à un autre établissement → refus `FORBIDDEN_SCOPE`.

---

### R17 — Responsable communication (`communication`)

**01 Identifiant technique :** `communication`

**02 Nom affiché :** Responsable communication

**03 Espace d'appartenance :** Établissement

**04 Mission principale :** Gestion de la communication de l'établissement. Messages, notifications, annonces, calendrier et événements.

**05 Position dans l'organisation :** Responsable de la communication. Relevant du directeur.

**06 Supérieur hiérarchique éventuel :** Directeur de l'établissement.

**07 Collaborateurs :** Secrétaire, directeur, enseignants, familles.

**08 Utilisateurs avec lesquels il interagit :** Familles, élèves, enseignants, partenaires extérieurs.

**09 Responsabilités obligatoires de base :**
- Gérer les messages et conversations internes.
- Envoyer les notifications aux familles et au personnel.
- Publier les annonces de l'établissement.
- Gérer le calendrier scolaire et les événements.

**10 Responsabilités supplémentaires disponibles :** Configuration par le directeur.

**11 Responsabilités interdites :** Accéder aux données financières complètes. Gérer les notes des élèves. Gérer le personnel RH. Accéder aux établissements hors de son périmètre.

**12 Conditions d'affectation :** Attribué par le directeur de l'établissement.

**13 Conditions d'activation :** Compte actif, rôle `communication` actif.

**14 Conditions de suspension :** Suspension du compte.

**15 Conditions de révocation :** Révocation par le directeur de l'établissement.

**16 Route d'atterrissage après connexion :** `/school/communication`

**17 Périmètre des données visibles :** Données de communication de l'établissement (messages, notifications, annonces, calendrier).

**18 Périmètre des données modifiables :** Messages, notifications, annonces, événements du calendrier.

**19 Inventaire exhaustif des pages :** `/school/communication/*`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Messages, notifications, tâches, calendrier, événements, enquêtes.

**21 Menu latéral complet et ordonné :** Tableau de bord, Communication, Messages, Notifications, Tâches.

**22 Barre supérieure :** Nom de l'établissement, année scolaire, notifications, profil, déconnexion.

**23 Dashboard complet :** Messages non lus, notifications en attente, annonces récentes, événements à venir.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | École Alpha | Année 2026-27 | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU ÉCOLE       | Tableau de bord Responsable Communication |
|                  |                                           |
| Dashboard        | [Messages: 25] [Notifications: 12]       |
| Communication    | [Annonces: 5] [Événements: 8]            |
| Messages         |                                           |
| Notifications    |                                           |
| Tâches           |                                           |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées.

**26 Indicateurs KPI :**
- `messages_non_lus` : COUNT(messages statut='non_lu')
- `notifications_en_attente` : COUNT(notifications statut='en_attente')
- `annonces_recentes` : COUNT(annonces période='semaine')
- `evenements_a_venir` : COUNT(événements date > aujourd'hui)

**27 Graphiques :** Messages par type, notifications par canal, annonces par mois, événements par type.

**28 Tableaux du dashboard :** Liste des messages récents avec expéditeur, destinataire, sujet, date, statut.

**29 Calendrier et échéances :** Calendrier scolaire, réunions parents-enseignants, sorties et événements.

**30 Alertes :** Messages non lus urgents, notifications en échec, événements oubliés.

**31 Actions rapides :** Envoyer un message, publier une annonce, créer un événement.

**32 Notifications reçues :** Message parent, notification système, demande de communication.

**33 Notifications déclenchées :** Message envoyé, annonce publiée, notification envoyée.

**34 Circuits qu'il peut initier :** Communication, notifications, événements.

**35 Circuits qu'il peut valider :** Communication (envoi de messages).

**36 Circuits auxquels il contribue :** Communication, admission (accueil familles), planning (événements).

**37 Rapports et exports autorisés :** Rapport de communication, export des messages, export des notifications, journal d'envoi.

**38 Permissions détaillées par action (2 permissions) :**
- `school.communication.read/write`, `school.communication.messages.read/write`

**39 Parcours quotidien type :** Connexion → dashboard communication → répondre aux messages → publier des annonces → gérer le calendrier → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Publier une annonce → annonce visible par les familles et le personnel, notification envoyée.
- Négatif : Tentative d'accéder aux données financières → refus `FORBIDDEN:school.finance.read`. Tentative d'accéder à un autre établissement → refus `FORBIDDEN_SCOPE`.

---

### R18 — Surveillant général (`surveillant_general`)

**01 Identifiant technique :** `surveillant_general`

**02 Nom affiché :** Surveillant général

**03 Espace d'appartenance :** Établissement

**04 Mission principale :** Supervision de la vie scolaire. Gestion des présences, absences, retards, discipline et encadrement des élèves.

**05 Position dans l'organisation :** Responsable de la vie scolaire. Relevant du directeur.

**06 Supérieur hiérarchique éventuel :** Directeur de l'établissement.

**07 Collaborateurs :** Surveillants, directeur pédagogique, secrétaire, enseignants.

**08 Utilisateurs avec lesquels il interagit :** Élèves, familles (via secrétaire), agents de sécurité.

**09 Responsabilités obligatoires de base :**
- Superviser les appels de présence et les retards.
- Gérer les absences et les justificatifs.
- Gérer les incidents de discipline et les sanctions.
- Encadrer les élèves hors des cours (récréation, entrées/sorties).

**10 Responsabilités supplémentaires disponibles :** Configuration par le directeur.

**11 Responsabilités interdites :** Accéder aux données financières complètes. Modifier les notes des élèves. Gérer le personnel RH. Accéder aux établissements hors de son périmètre.

**12 Conditions d'affectation :** Attribué par le directeur de l'établissement.

**13 Conditions d'activation :** Compte actif, rôle `surveillant_general` actif.

**14 Conditions de suspension :** Suspension du compte.

**15 Conditions de révocation :** Révocation par le directeur de l'établissement.

**16 Route d'atterrissage après connexion :** `/school/attendance`

**17 Périmètre des données visibles :** Données de vie scolaire de l'établissement (présences, absences, retards, discipline).

**18 Périmètre des données modifiables :** Présences, absences, retards, incidents de discipline.

**19 Inventaire exhaustif des pages :** `/school/attendance`, `/school/discipline`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Appel de présence, absences et retards, justificatifs, alertes, incidents de discipline, sanctions.

**21 Menu latéral complet et ordonné :** Tableau de bord, Présences, Discipline.

**22 Barre supérieure :** Nom de l'établissement, année scolaire, notifications, profil, déconnexion.

**23 Dashboard complet :** Présences du jour, absences non justifiées, retards, incidents de discipline, alertes.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | École Alpha | Année 2026-27 | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU ÉCOLE       | Tableau de bord Surveillant Général       |
|                  |                                           |
| Dashboard        | [Présences aujourd'hui: 95%]             |
| Présences        | [Absences non justifiées: 3]             |
| Discipline       | [Retards: 7] [Incidents: 2]              |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées.

**26 Indicateurs KPI :**
- `taux_presence` : (présences / total élèves) * 100
- `absences_non_justifiees` : COUNT(absences statut='non_justifiée')
- `retards` : COUNT(retards du jour)
- `incidents_discipline` : COUNT(incidents statut='ouvert')

**27 Graphiques :** Taux de présence par classe, absences par motif, retards par heure, incidents par type.

**28 Tableaux du dashboard :** Liste des absences non justifiées avec nom d'élève, classe, date, motif, lien "Justifier".

**29 Calendrier et échéances :** Calendrier des présences, périodes de contrôle des absences.

**30 Alertes :** Absences non justifiées, retards répétés, incidents de discipline non traités.

**31 Actions rapides :** Valider une présence, justifier une absence, enregistrer un incident.

**32 Notifications reçues :** Absence non justifiée, retard répété, incident signalé.

**33 Notifications déclenchées :** Absence signalée, incident enregistré, famille notifiée.

**34 Circuits qu'il peut initier :** Présences, discipline.

**35 Circuits qu'il peut valider :** Présences, absences, discipline.

**36 Circuits auxquels il contribue :** Présences, discipline, pédagogique (suivi des absences).

**37 Rapports et exports autorisés :** Rapport de vie scolaire, export des présences, export des absences, export des incidents de discipline.

**38 Permissions détaillées par action (7 permissions) :**
- `school.attendance.read/write`, `school.attendance.justifications.read/write`
- `school.discipline.read/write`, `school.discipline.sanctions.read/write`

**39 Parcours quotidien type :** Connexion → dashboard vie scolaire → valider les présences du jour → traiter les absences → gérer les incidents → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Justifier une absence → absence passée en statut justifiée, famille notifiée, dossier mis à jour.
- Négatif : Tentative d'accéder aux données financières → refus `FORBIDDEN:school.finance.read`. Tentative d'accéder à un autre établissement → refus `FORBIDDEN_SCOPE`.

---

### R19 — Surveillant (`surveillant`)

**01 Identifiant technique :** `surveillant`

**02 Nom affiché :** Surveillant

**03 Espace d'appartenance :** Établissement

**04 Mission principale :** Encadrement des élèves et prise des présences. Assistance au surveillant général pour la surveillance des espaces scolaires.

**05 Position dans l'organisation :** Membre de l'équipe de vie scolaire. Relevant du surveillant général.

**06 Supérieur hiérarchique éventuel :** Surveillant général de l'établissement.

**07 Collaborateurs :** Surveillant général, enseignants, secrétaire, agents de sécurité.

**08 Utilisateurs avec lesquels il interagit :** Élèves, familles (via surveillant général).

**09 Responsabilités obligatoires de base :**
- Prendre les présences des classes affectées.
- Surveiller les espaces scolaires (courriers, entrées/sorties, récréation).
- Signaler les absences et retards au surveillant général.
- Signaler les incidents de discipline.

**10 Responsabilités supplémentaires disponibles :** Configuration par le surveillant général.

**11 Responsabilités interdites :** Valider seul une absence ou un incident (nécessite l'approbation du surveillant général). Accéder aux données financières complètes. Modifier les notes des élèves. Accéder aux établissements hors de son périmètre.

**12 Conditions d'affectation :** Attribué par le surveillant général ou le directeur.

**13 Conditions d'activation :** Compte actif, rôle `surveillant` actif.

**14 Conditions de suspension :** Suspension du compte.

**15 Conditions de révocation :** Révocation par le surveillant général ou le directeur.

**16 Route d'atterrissage après connexion :** `/school/attendance`

**17 Périmètre des données visibles :** Données de présence des classes affectées et des incidents signalés.

**18 Périmètre des données modifiables :** Présences des classes affectées, signalements d'incidents.

**19 Inventaire exhaustif des pages :** `/school/attendance`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Appel de présence, signalement d'incidents, liste des absences.

**21 Menu latéral complet et ordonné :** Tableau de bord, Présences.

**22 Barre supérieure :** Nom de l'établissement, année scolaire, notifications, profil, déconnexion.

**23 Dashboard complet :** Présences des classes affectées, absences du jour, signalements en attente.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | École Alpha | Année 2026-27 | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU ÉCOLE       | Tableau de bord Surveillant               |
|                  |                                           |
| Dashboard        | [Mes classes: 4] [Présences: 120]        |
| Présences        | [Absences du jour: 5] [Signalements: 2]  |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées.

**26 Indicateurs KPI :**
- `mes_classes` : COUNT(classes affectées)
- `eleves_presents` : COUNT(élèves présents dans mes classes)
- `absences_mes_classes` : COUNT(absences dans mes classes)
- `signalements_en_attente` : COUNT(signalements statut='en_attente')

**27 Graphiques :** Présences par classe, absences par jour, signalements par type.

**28 Tableaux du dashboard :** Liste des classes avec nom, effectif, présences, absences, lien "Appeler".

**29 Calendrier et échéances :** Calendrier des appels de présence, périodes de contrôle.

**30 Alertes :** Absences non signalées, élèves absents sans justificatif.

**31 Actions rapides :** Appeler une présence, signaler un incident, consulter la liste des absences.

**32 Notifications reçues :** Rappel d'appel de présence, incident à signaler, absence à traiter.

**33 Notifications déclenchées :** Présence appelée, incident signalé, absence déclarée.

**34 Circuits qu'il peut initier :** Présences (appel), signalements d'incidents.

**35 Circuits qu'il peut valider :** Aucun (pas de pouvoir de validation, seulement signalement).

**36 Circuits auxquels il contribue :** Présences, discipline (signalement).

**37 Rapports et exports autorisés :** Rapport de présence, export des présences de ses classes.

**38 Permissions détaillées par action (2 permissions) :**
- `school.attendance.read` (classes affectées), `school.discipline.read` (signalements)

**39 Parcours quotidien type :** Connexion → dashboard surveillant → appeler les présences de mes classes → signaler les incidents → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Appeler une présence → présences enregistrées, absences détectées, surveillant général notifié.
- Négatif : Tentative de valider une absence seul → refus `FORBIDDEN:school.attendance.validate`. Tentative d'accéder à un autre établissement → refus `FORBIDDEN_SCOPE`.

---

### R20 — Enseignant (`teacher`)

**01 Identifiant technique :** `teacher`

**02 Nom affiché :** Enseignant

**03 Espace d'appartenance :** Portail enseignant

**04 Mission principale :** Enseignement et suivi pédagogique des élèves. Préparation des cours, prise des présences, saisie des notes, création de devoirs, communication avec les familles.

**05 Position dans l'organisation :** Personnel pédagogique. Relevant du directeur pédagogique.

**06 Supérieur hiérarchique éventuel :** Directeur pédagogique de l'établissement.

**07 Collaborateurs :** Directeur pédagogique, autres enseignants, surveillant général, secrétaire.

**08 Utilisateurs avec lesquels il interagit :** Élèves, familles (via portail), directeur pédagogique.

**09 Responsabilités obligatoires de base :**
- Préparer et dispenser les cours.
- Prendre les présences de ses classes.
- Saisir les notes et évaluations.
- Créer et corriger les devoirs.
- Communiquer avec les familles via le portail.

**10 Responsabilités supplémentaires disponibles :** Configuration par le directeur pédagogique.

**11 Responsabilités interdites :** Valider seul les notes (nécessite validation du directeur pédagogique pour certaines étapes). Accéder aux données financières complètes. Gérer le personnel RH. Accéder aux établissements hors de son périmètre. Accéder aux données des élèves qui ne sont pas dans ses classes.

**12 Conditions d'affectation :** Attribué par le directeur pédagogique. Affecté à des classes et matières spécifiques.

**13 Conditions d'activation :** Compte actif, rôle `teacher` actif, affectation à au moins une classe.

**14 Conditions de suspension :** Suspension du compte ou fin de l'affectation aux classes.

**15 Conditions de révocation :** Révocation par le directeur pédagogique ou le directeur.

**16 Route d'atterrissage après connexion :** `/portal/teacher`

**17 Périmètre des données visibles :** Données des classes et matières affectées (élèves, présences, notes, devoirs).

**18 Périmètre des données modifiables :** Présences, notes, devoirs, contenus pédagogiques des classes affectées.

**19 Inventaire exhaustif des pages :** `/portal/teacher/*`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Agenda, présences, notes, devoirs, messages, ressources.

**21 Menu latéral complet et ordonné :** Tableau de bord, Agenda, Présences, Notes, Devoirs, Messages, Ressources.

**22 Barre supérieure :** Nom de l'établissement, année scolaire, notifications, profil, déconnexion.

**23 Dashboard complet :** Mes classes, présences du jour, devoirs à corriger, notes à saisir, messages non lus.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | École Alpha | Année 2026-27 | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU ENSEIGNANT  | Tableau de bord Enseignant                |
|                  |                                           |
| Dashboard        | [Mes classes: 4] [Élèves: 120]           |
| Agenda           | [Devoirs à corriger: 8] [Notes à saisir: 15]|
| Présences        | [Messages non lus: 3]                    |
| Notes            |                                           |
| Devoirs          |                                           |
| Messages         |                                           |
| Ressources       |                                           |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées.

**26 Indicateurs KPI :**
- `mes_classes` : COUNT(classes affectées)
- `eleves_total` : SUM(élèves dans mes classes)
- `devoirs_a_corriger` : COUNT(devoirs statut='a_corriger')
- `notes_a_saisir` : COUNT(évaluations sans note)

**27 Graphiques :** Répartition des élèves par classe, évolution des notes moyennes, charges de travail par jour.

**28 Tableaux du dashboard :** Liste des classes avec nom, effectif, prochain cours, lien "Accéder".

**29 Calendrier et échéances :** Emploi du temps, dates de devoirs, périodes de saisie des notes.

**30 Alertes :** Devoirs en retard de correction, notes non saisies, absences non signalées.

**31 Actions rapides :** Appeler une présence, saisir une note, créer un devoir, envoyer un message.

**32 Notifications reçues :** Devoir rendu, message parent, rappel de saisie de notes.

**33 Notifications déclenchées :** Devoir créé, note saisie, message envoyé.

**34 Circuits qu'il peut initier :** Devoir, notes, communication (messages).

**35 Circuits qu'il peut valider :** Notes (saisie, validation partielle), présences (appel).

**36 Circuits auxquels il contribue :** Pédagogie, notes, devoirs, présences, communication.

**37 Rapports et exports autorisés :** Rapport de classe, export des notes, export des présences, export des devoirs.

**38 Permissions détaillées par action (accès par affectation classes/matières) :**
- `school.attendance.read/write` (mes classes uniquement)
- `school.grades.read/write` (mes classes et matières uniquement)
- `school.homework.read/write` (mes classes uniquement)
- `school.communication.messages.read/write` (mes classes et familles liées uniquement)

**39 Parcours quotidien type :** Connexion → dashboard enseignant → consulter l'agenda → appeler les présences → saisir les notes → créer des devoirs → répondre aux messages → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Saisir une note → note enregistrée, moyenne mise à jour, famille notifiée via le portail parent.
- Négatif : Tentative d'accéder aux données d'une classe non affectée → refus `FORBIDDEN:school.grades.read_other_class`. Tentative d'accéder à un autre établissement → refus `FORBIDDEN_SCOPE`.

---

### R21 — Personnel (`staff`)

**01 Identifiant technique :** `staff`

**02 Nom affiché :** Personnel

**03 Espace d'appartenance :** Établissement

**04 Mission principale :** Personnel administratif et technique de l'établissement. Accès à l'espace de travail collaboratif pour les tâches communes.

**05 Position dans l'organisation :** Personnel de support. Relevant du directeur ou du responsable administratif.

**06 Supérieur hiérarchique éventuel :** Directeur de l'établissement ou administrateur d'établissement.

**07 Collaborateurs :** Secrétaire, administrateur, autres personnels, enseignants.

**08 Utilisateurs avec lesquels il interagit :** Enseignants, élèves (indirectement), familles (indirectement).

**09 Responsabilités obligatoires de base :**
- Accomplir les tâches administratives assignées.
- Utiliser l'espace de travail collaboratif (workspace).
- Participer aux workflows et processus de l'établissement.

**10 Responsabilités supplémentaires disponibles :** Configuration par l'administrateur.

**11 Responsabilités interdites :** Accéder aux données pédagogiques individuelles (notes, présences élèves). Gérer les finances de l'établissement. Gérer le personnel RH. Accéder aux établissements hors de son périmètre.

**12 Conditions d'affectation :** Attribué par le directeur ou l'administrateur de l'établissement.

**13 Conditions d'activation :** Compte actif, rôle `staff` actif.

**14 Conditions de suspension :** Suspension du compte.

**15 Conditions de révocation :** Révocation par le directeur ou l'administrateur de l'établissement.

**16 Route d'atterrissage après connexion :** `/school/workspace`

**17 Périmètre des données visibles :** Données de l'espace de travail et des tâches assignées.

**18 Périmètre des données modifiables :** Tâches assignées, documents de l'espace de travail.

**19 Inventaire exhaustif des pages :** `/school/workspace`, `/school/tasks`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Workspace, tâches, documents, workflows.

**21 Menu latéral complet et ordonné :** Tableau de bord, Workspace, Tâches.

**22 Barre supérieure :** Nom de l'établissement, année scolaire, notifications, profil, déconnexion.

**23 Dashboard complet :** Mes tâches, documents récents, notifications de workflow, échéances.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | École Alpha | Année 2026-27 | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU ÉCOLE       | Tableau de bord Personnel                 |
|                  |                                           |
| Dashboard        | [Mes tâches: 5] [Documents: 12]          |
| Workspace        | [Notifications: 3] [Échéances: 2]        |
| Tâches           |                                           |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées.

**26 Indicateurs KPI :**
- `mes_taches` : COUNT(tâches assignées)
- `taches_en_cours` : COUNT(tâches statut='en_cours')
- `documents_recents` : COUNT(documents consultés récemment)
- `echeances` : COUNT(tâches avec échéance dans 7 jours)

**27 Graphiques :** Répartition des tâches par statut, tâches par type, échéances par semaine.

**28 Tableaux du dashboard :** Liste des tâches avec nom, statut, échéance, priorité, lien "Accomplir".

**29 Calendrier et échéances :** Calendrier des tâches, échéances de workflow.

**30 Alertes :** Tâches en retard, échéances proches, documents à valider.

**31 Actions rapides :** Accomplir une tâche, consulter un document, répondre à une notification.

**32 Notifications reçues :** Nouvelle tâche assignée, échéance proche, document à valider.

**33 Notifications déclenchées :** Tâche accomplie, document modifié, réponse envoyée.

**34 Circuits qu'il peut initier :** Tâches, workflows (participation).

**35 Circuits qu'il peut valider :** Aucun (pas de pouvoir de validation).

**36 Circuits auxquels il contribue :** Tâches, workflows, processus administratifs.

**37 Rapports et exports autorisés :** Rapport de tâches, export de mes tâches, export des documents.

**38 Permissions détaillées par action (5 permissions) :**
- `school.workspace.read/write`, `school.tasks.read/write` (tâches assignées uniquement)
- `school.documents.read/write` (documents de l'espace de travail)

**39 Parcours quotidien type :** Connexion → dashboard personnel → consulter mes tâches → accomplir les tâches prioritaires → consulter les documents → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Accomplir une tâche → tâche passée en statut terminé, notification envoyée, échéance respectée.
- Négatif : Tentative d'accéder aux notes des élèves → refus `FORBIDDEN:school.grades.read`. Tentative d'accéder à un autre établissement → refus `FORBIDDEN_SCOPE`.

---

### R22 — Responsable transport (`transport_manager`)

**01 Identifiant technique :** `transport_manager`

**02 Nom affiché :** Responsable transport

**03 Espace d'appartenance :** Établissement

**04 Mission principale :** Gestion du transport scolaire. Lignes, arrêts, affectation élèves, chauffeurs, véhicules, pointage montée-descente.

**05 Position dans l'organisation :** Responsable logistique transport. Relevant du directeur.

**06 Supérieur hiérarchique éventuel :** Directeur de l'établissement.

**07 Collaborateurs :** Chauffeurs, secrétaire, directeur, familles.

**08 Utilisateurs avec lesquels il interagit :** Élèves, familles (via secrétaire), chauffeurs, compagnies de transport.

**09 Responsabilités obligatoires de base :**
- Gérer les lignes et arrêts de transport.
- Affecter les élèves aux lignes de transport.
- Gérer les chauffeurs et véhicules.
- Assurer le pointage montée-descente des élèves.

**10 Responsabilités supplémentaires disponibles :** Configuration par le directeur.

**11 Responsabilités interdites :** Accéder aux données financières complètes (sauf facturation transport). Gérer les notes des élèves. Gérer le personnel RH. Accéder aux établissements hors de son périmètre.

**12 Conditions d'affectation :** Attribué par le directeur de l'établissement.

**13 Conditions d'activation :** Compte actif, rôle `transport_manager` actif.

**14 Conditions de suspension :** Suspension du compte.

**15 Conditions de révocation :** Révocation par le directeur de l'établissement.

**16 Route d'atterrissage après connexion :** `/school/logistics/transport`

**17 Périmètre des données visibles :** Données de transport de l'établissement (lignes, arrêts, élèves affectés, chauffeurs, véhicules).

**18 Périmètre des données modifiables :** Lignes, arrêts, affectations élèves, chauffeurs, véhicules, pointages.

**19 Inventaire exhaustif des pages :** `/school/logistics/transport`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Lignes et arrêts, affectation élèves, chauffeurs et véhicules, pointage montée-descente, incidents de trajet.

**21 Menu latéral complet et ordonné :** Tableau de bord, Transport, Lignes, Arrêts, Élèves, Chauffeurs, Véhicules, Incidents.

**22 Barre supérieure :** Nom de l'établissement, année scolaire, notifications, profil, déconnexion.

**23 Dashboard complet :** Nombre de lignes, élèves transportés, chauffeurs actifs, incidents du jour, pointages en attente.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | École Alpha | Année 2026-27 | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU ÉCOLE       | Tableau de bord Responsable Transport     |
|                  |                                           |
| Dashboard        | [Lignes: 6] [Élèves transportés: 85]     |
| Transport        | [Chauffeurs: 6] [Véhicules: 6]           |
| Lignes           | [Incidents du jour: 1] [Pointages: 42]   |
| Arrêts           |                                           |
| Élèves           |                                           |
| Chauffeurs       |                                           |
| Véhicules        |                                           |
| Incidents        |                                           |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées.

**26 Indicateurs KPI :**
- `nb_lignes` : COUNT(lignes de transport actives)
- `eleves_transportes` : COUNT(élèves affectés à une ligne)
- `chauffeurs_actifs` : COUNT(chauffeurs statut='actif')
- `incidents_du_jour` : COUNT(incidents date=aujourd'hui)

**27 Graphiques :** Répartition des élèves par ligne, incidents par type, ponctualité par ligne.

**28 Tableaux du dashboard :** Liste des lignes avec nom, nombre d'élèves, chauffeur, véhicule, statut, lien "Voir détail".

**29 Calendrier et échéances :** Calendrier des circuits de transport, dates de maintenance des véhicules.

**30 Alertes :** Incidents de trajet, véhicule en panne, chauffeur absent, pointage manquant.

**31 Actions rapides :** Créer une ligne, affecter un élève, enregistrer un incident, gérer un pointage.

**32 Notifications reçues :** Incident de trajet, absence d'un chauffeur, pointage manquant, demande famille.

**33 Notifications déclenchées :** Incident enregistré, modification de ligne, notification famille.

**34 Circuits qu'il peut initier :** Transport, pointage montée-descente.

**35 Circuits qu'il peut valider :** Transport (validation des affectations élèves).

**36 Circuits auxquels il contribue :** Transport, cantine (coordination horaires), finance (facturation transport).

**37 Rapports et exports autorisés :** Rapport de transport, export des lignes, export des élèves transportés, export des incidents.

**38 Permissions détaillées par action (2 permissions) :**
- `school.logistics.transport.read/write`, `school.logistics.transport.pointage.read/write`

**39 Parcours quotidien type :** Connexion → dashboard transport → consulter les lignes → gérer les affectations → traiter les incidents → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Affecter un élève à une ligne → élève ajouté à la liste de transport, famille notifiée, pointage activé.
- Négatif : Tentative d'accéder aux données financières complètes → refus `FORBIDDEN:school.finance.read`. Tentative d'accéder à un autre établissement → refus `FORBIDDEN_SCOPE`.

---

### R23 — Responsable cantine (`canteen_manager`)

**01 Identifiant technique :** `canteen_manager`

**02 Nom affiché :** Responsable cantine

**03 Espace d'appartenance :** Établissement

**04 Mission principale :** Gestion de la cantine scolaire. Menus, régimes alimentaires, réservations de repas, pointage de consommation, facturation cantine.

**05 Position dans l'organisation :** Responsable logistique cantine. Relevant du directeur.

**06 Supérieur hiérarchique éventuel :** Directeur de l'établissement.

**07 Collaborateurs :** Personnel de cuisine, secrétaire, responsable financier, familles.

**08 Utilisateurs avec lesquels il interagit :** Élèves, familles (réservations et paiements), personnel de cuisine.

**09 Responsabilités obligatoires de base :**
- Gérer les menus et régimes alimentaires.
- Gérer les réservations de repas.
- Assurer le pointage de consommation.
- Gérer la facturation cantine.

**10 Responsabilités supplémentaires disponibles :** Configuration par le directeur.

**11 Responsabilités interdites :** Accéder aux données financières complètes (sauf facturation cantine). Gérer les notes des élèves. Gérer le personnel RH. Accéder aux établissements hors de son périmètre.

**12 Conditions d'affectation :** Attribué par le directeur de l'établissement.

**13 Conditions d'activation :** Compte actif, rôle `canteen_manager` actif.

**14 Conditions de suspension :** Suspension du compte.

**15 Conditions de révocation :** Révocation par le directeur de l'établissement.

**16 Route d'atterrissage après connexion :** `/school/logistics/canteen`

**17 Périmètre des données visibles :** Données de cantine de l'établissement (menus, réservations, consommations, facturation).

**18 Périmètre des données modifiables :** Menus, régimes, réservations, pointages de consommation, facturation cantine.

**19 Inventaire exhaustif des pages :** `/school/logistics/canteen`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Menus et régimes, réservations de repas, pointage de consommation, facturation cantine.

**21 Menu latéral complet et ordonné :** Tableau de bord, Cantine, Menus, Réservations, Consommation, Facturation.

**22 Barre supérieure :** Nom de l'établissement, année scolaire, notifications, profil, déconnexion.

**23 Dashboard complet :** Repas du jour, réservations, consommations, régimes spéciaux, facturation en attente.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | École Alpha | Année 2026-27 | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU ÉCOLE       | Tableau de bord Responsable Cantine       |
|                  |                                           |
| Dashboard        | [Repas aujourd'hui: 120]                 |
| Cantine          | [Réservations: 115] [Régimes spéciaux: 8]|
| Menus            | [Facturation en attente: 15]             |
| Réservations     |                                           |
| Consommation     |                                           |
| Facturation      |                                           |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées.

**26 Indicateurs KPI :**
- `repas_du_jour` : COUNT(repas prévus aujourd'hui)
- `reservations` : COUNT(réservations confirmées)
- `regimes_speciaux` : COUNT(élèves avec régime spécial)
- `facturation_attente` : COUNT(factures cantine statut='en_attente')

**27 Graphiques :** Répartition des repas par jour, régimes par type, facturation par mois.

**28 Tableaux du dashboard :** Liste des réservations avec nom d'élève, classe, date, statut, lien "Gérer".

**29 Calendrier et échéances :** Calendrier des menus, dates de facturation cantine.

**30 Alertes :** Régimes spéciaux non pris en compte, réservations impayées, stocks faibles.

**31 Actions rapides :** Créer un menu, gérer une réservation, pointer une consommation, émettre une facture.

**32 Notifications reçues :** Nouvelle réservation, régime spécial à prendre en compte, paiement impayé.

**33 Notifications déclenchées :** Réservation confirmée, menu publié, facture émise.

**34 Circuits qu'il peut initier :** Cantine, réservations, facturation cantine.

**35 Circuits qu'il peut valider :** Cantine (validation des réservations et consommations).

**36 Circuits auxquels il contribue :** Cantine, finance (facturation cantine), transport (coordination horaires).

**37 Rapports et exports autorisés :** Rapport de cantine, export des réservations, export des consommations, export de la facturation cantine.

**38 Permissions détaillées par action (2 permissions) :**
- `school.logistics.canteen.read/write`, `school.logistics.canteen.billing.read/write`

**39 Parcours quotidien type :** Connexion → dashboard cantine → gérer les menus → traiter les réservations → pointer les consommations → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Gérer une réservation → réservation confirmée, repas préparé, famille notifiée.
- Négatif : Tentative d'accéder aux données financières complètes → refus `FORBIDDEN:school.finance.read`. Tentative d'accéder à un autre établissement → refus `FORBIDDEN_SCOPE`.

---

### R24 — Bibliothécaire (`librarian`)

**01 Identifiant technique :** `librarian`

**02 Nom affiché :** Bibliothécaire

**03 Espace d'appartenance :** Établissement

**04 Mission principale :** Gestion de la bibliothèque et CDI. Catalogue, exemplaires, prêts, retours, réservations et relances.

**05 Position dans l'organisation :** Responsable de la bibliothèque. Relevant du directeur.

**06 Supérieur hiérarchique éventuel :** Directeur de l'établissement.

**07 Collaborateurs :** Secrétaire, directeur pédagogique, enseignants, élèves.

**08 Utilisateurs avec lesquels il interagit :** Élèves, enseignants, familles (via secrétaire).

**09 Responsabilités obligatoires de base :**
- Gérer le catalogue et les exemplaires de la bibliothèque.
- Enregistrer les prêts et les retours.
- Gérer les réservations et les relances.
- Accueillir les élèves et enseignants au CDI.

**10 Responsabilités supplémentaires disponibles :** Configuration par le directeur.

**11 Responsabilités interdites :** Accéder aux données financières complètes. Gérer les notes des élèves. Gérer le personnel RH. Accéder aux établissements hors de son périmètre.

**12 Conditions d'affectation :** Attribué par le directeur de l'établissement.

**13 Conditions d'activation :** Compte actif, rôle `librarian` actif.

**14 Conditions de suspension :** Suspension du compte.

**15 Conditions de révocation :** Révocation par le directeur de l'établissement.

**16 Route d'atterrissage après connexion :** `/school/logistics/library`

**17 Périmètre des données visibles :** Données de la bibliothèque de l'établissement (catalogue, exemplaires, prêts, réservations).

**18 Périmètre des données modifiables :** Catalogue, exemplaires, prêts, retours, réservations, relances.

**19 Inventaire exhaustif des pages :** `/school/logistics/library`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Catalogue et exemplaires, prêts et retours, codes-barres, réservations et relances.

**21 Menu latéral complet et ordonné :** Tableau de bord, Bibliothèque, Catalogue, Prêts, Réservations.

**22 Barre supérieure :** Nom de l'établissement, année scolaire, notifications, profil, déconnexion.

**23 Dashboard complet :** Exemplaires disponibles, prêts en cours, retours en retard, réservations, relances.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | École Alpha | Année 2026-27 | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU ÉCOLE       | Tableau de bord Bibliothécaire            |
|                  |                                           |
| Dashboard        | [Exemplaires: 2 500] [Prêts: 45]         |
| Bibliothèque     | [Retours en retard: 12] [Réservations: 8]|
| Catalogue        |                                           |
| Prêts            |                                           |
| Réservations     |                                           |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées.

**26 Indicateurs KPI :**
- `exemplaires_disponibles` : COUNT(exemplaires statut='disponible')
- `prets_en_cours` : COUNT(prêts statut='en_cours')
- `retours_en_retard` : COUNT(retours date_retour < aujourd'hui)
- `reservations_actives` : COUNT(réservations statut='active')

**27 Graphiques :** Répartition des prêts par catégorie, évolution des prêts par mois, retards par type de document.

**28 Tableaux du dashboard :** Liste des retours en retard avec nom d'emprunteur, document, date de retour prévue, lien "Relancer".

**29 Calendrier et échéances :** Calendrier des retours, campagnes de relance.

**30 Alertes :** Retours en retard, réservations expirées, documents endommagés.

**31 Actions rapides :** Enregistrer un prêt, enregistrer un retour, créer une réservation, envoyer une relance.

**32 Notifications reçues :** Retour en retard, réservation disponible, demande de prêt.

**33 Notifications déclenchées :** Prêt enregistré, retour enregistré, relance envoyée.

**34 Circuits qu'il peut initier :** Bibliothèque (prêts, retours, réservations).

**35 Circuits qu'il peut valider :** Bibliothèque (validation des prêts et retours).

**36 Circuits auxquels il contribue :** Bibliothèque, pédagogique (ressources pour les cours).

**37 Rapports et exports autorisés :** Rapport de bibliothèque, export des prêts, export des retours, export du catalogue.

**38 Permissions détaillées par action (2 permissions) :**
- `school.logistics.library.read/write`, `school.logistics.library.reservations.read/write`

**39 Parcours quotidien type :** Connexion → dashboard bibliothèque → gérer les prêts → traiter les retours → envoyer les relances → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Enregistrer un prêt → prêt créé, exemplaire marqué comme indisponible, échéance de retour programmée.
- Négatif : Tentative d'accéder aux données financières complètes → refus `FORBIDDEN:school.finance.read`. Tentative d'accéder à un autre établissement → refus `FORBIDDEN_SCOPE`.

---

### R25 — Infirmier (`nurse`)

**01 Identifiant technique :** `nurse`

**02 Nom affiché :** Infirmier

**03 Espace d'appartenance :** Établissement

**04 Mission principale :** Gestion de l'infirmerie scolaire. Contacts d'urgence, passages et soins, plans d'accueil individualisés, stock de médicaments, habilitations sanitaires.

**05 Position dans l'organisation :** Responsable de la santé scolaire. Relevant du directeur.

**06 Supérieur hiérarchique éventuel :** Directeur de l'établissement.

**07 Collaborateurs :** Surveillant général, directeur, secrétaire, familles, services de santé externes.

**08 Utilisateurs avec lesquels il interagit :** Élèves, familles (contacts d'urgence), enseignants, services de santé.

**09 Responsabilités obligatoires de base :**
- Gérer les contacts d'urgence des élèves.
- Enregistrer les passages et soins à l'infirmerie.
- Gérer les plans d'accueil individualisés (PAI).
- Gérer le stock de médicaments et les habilitations sanitaires.

**10 Responsabilités supplémentaires disponibles :** Configuration par le directeur.

**11 Responsabilités interdites :** Accéder aux données financières complètes. Gérer les notes des élèves. Gérer le personnel RH. Accéder aux établissements hors de son périmètre. Poser un diagnostic médical (réservé au médecin).

**12 Conditions d'affectation :** Attribué par le directeur de l'établissement.

**13 Conditions d'activation :** Compte actif, rôle `nurse` actif, habilitation sanitaire valide.

**14 Conditions de suspension :** Suspension du compte ou expiration de l'habilitation.

**15 Conditions de révocation :** Révocation par le directeur de l'établissement.

**16 Route d'atterrissage après connexion :** `/school/logistics/infirmary`

**17 Périmètre des données visibles :** Données de santé des élèves de l'établissement (contacts d'urgence, passages, soins, PAI).

**18 Périmètre des données modifiables :** Contacts d'urgence, passages et soins, PAI, stock de médicaments.

**19 Inventaire exhaustif des pages :** `/school/logistics/infirmary`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Contacts d'urgence, passages et soins, plans d'accueil individualisés, stock de médicaments, habilitations sanitaires.

**21 Menu latéral complet et ordonné :** Tableau de bord, Infirmerie, Urgences, Soins, PAI, Médicaments.

**22 Barre supérieure :** Nom de l'établissement, année scolaire, notifications, profil, déconnexion.

**23 Dashboard complet :** Passages du jour, urgences, PAI actifs, stock de médicaments, alertes sanitaires.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | École Alpha | Année 2026-27 | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU ÉCOLE       | Tableau de bord Infirmerie                |
|                  |                                           |
| Dashboard        | [Passages aujourd'hui: 8]                |
| Infirmerie       | [Urgences: 0] [PAI actifs: 12]           |
| Urgences         | [Stock médicaments: OK] [Alertes: 1]     |
| Soins            |                                           |
| PAI              |                                           |
| Médicaments      |                                           |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées.

**26 Indicateurs KPI :**
- `passages_du_jour` : COUNT(passages infirmerie date=aujourd'hui)
- `urgences` : COUNT(urgences statut='ouvert')
- `pai_actifs` : COUNT(PAI statut='actif')
- `alertes_sanitaires` : COUNT(alertes non résolues)

**27 Graphiques :** Évolutions des passages par jour, types de soins, stock de médicaments par catégorie.

**28 Tableaux du dashboard :** Liste des passages du jour avec nom d'élève, heure, motif, soin donné, lien "Voir détail".

**29 Calendrier et échéances :** Calendrier des renouvellements de PAI, dates de réapprovisionnement des médicaments.

**30 Alertes :** Urgences non traitées, PAI expirés, stock de médicaments bas, contacts d'urgence manquants.

**31 Actions rapides :** Enregistrer un passage, gérer une urgence, mettre à jour un PAI, commander des médicaments.

**32 Notifications reçues :** Passage d'élève, urgence, PAI à renouveler, médicament en rupture.

**33 Notifications déclenchées :** Passage enregistré, urgence signalée, famille contactée.

**34 Circuits qu'il peut initier :** Santé (passages, soins, PAI).

**35 Circuits qu'il peut valider :** Santé (validation des soins et PAI).

**36 Circuits auxquels il contribue :** Santé, surveillance (élèves à besoins particuliers).

**37 Rapports et exports autorisés :** Rapport de santé, export des passages, export des PAI, export du stock de médicaments.

**38 Permissions détaillées par action (2 permissions) :**
- `school.logistics.infirmary.read/write`, `school.logistics.infirmary.pai.read/write`

**39 Parcours quotidien type :** Connexion → dashboard infirmerie → consulter les passages du jour → gérer les urgences → mettre à jour les PAI → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Enregistrer un passage → passage créé, soins consignés, famille notifiée si nécessaire.
- Négatif : Tentative d'accéder aux données financières complètes → refus `FORBIDDEN:school.finance.read`. Tentative d'accéder à un autre établissement → refus `FORBIDDEN_SCOPE`.

---

### R26 — Parent (`parent`)

**01 Identifiant technique :** `parent`

**02 Nom affiché :** Parent

**03 Espace d'appartenance :** Portail parent

**04 Mission principale :** Suivi de la scolarité de ses enfants. Consultation des résultats, présences, factures, emplois du temps et communication avec l'établissement.

**05 Position dans l'organisation :** Utilisateur du portail parent. Lié à un ou plusieurs élèves.

**06 Supérieur hiérarchique éventuel :** Aucun (utilisateur externe).

**07 Collaborateurs :** Enseignants de ses enfants, secrétaire de l'établissement, surveillant général.

**08 Utilisateurs avec lesquels il interagit :** Ses enfants, enseignants, personnel de l'établissement.

**09 Responsabilités obligatoires de base :**
- Consulter les résultats et bulletins de ses enfants.
- Suivre les présences et absences de ses enfants.
- Payer les factures scolaires de ses enfants.
- Gérer les autorisations parentales.
- Communiquer avec l'établissement via le portail.

**10 Responsabilités supplémentaires disponibles :** Aucune spécifique.

**11 Responsabilités interdites :** Accéder aux données d'autres familles. Modifier les notes ou présences. Gérer l'admission d'un autre enfant. Accéder aux établissements hors de son périmètre.

**12 Conditions d'affectation :** Créé par l'établissement lors de l'inscription de l'enfant. Lié à un ou plusieurs élèves.

**13 Conditions d'activation :** Compte actif, au moins un enfant lié et inscrit.

**14 Conditions de suspension :** Suspension du compte ou désinscription de tous ses enfants.

**15 Conditions de révocation :** Révocation par l'établissement (désinscription de l'enfant).

**16 Route d'atterrissage après connexion :** `/portal/parent`

**17 Périmètre des données visibles :** Données de ses enfants uniquement (résultats, présences, factures, emplois du temps, communications).

**18 Périmètre des données modifiables :** Ses propres coordonnées, autorisations parentales, paiements de factures.

**19 Inventaire exhaustif des pages :** `/portal/parent/*`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Tableau de bord parent, bulletins, cantine, transport, autorisations, factures et paiements.

**21 Menu latéral complet et ordonné :** Tableau de bord, Mes enfants, Résultats, Présences, Factures, Cantine, Transport, Autorisations, Messages.

**22 Barre supérieure :** Nom de l'établissement, année scolaire, notifications, profil, déconnexion.

**23 Dashboard complet :** Mes enfants, résultats récents, présences du jour, factures à payer, messages non lus.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | École Alpha | Année 2026-27 | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU PARENT      | Tableau de bord Parent                    |
|                  |                                           |
| Dashboard        | [Mes enfants: 2] [Résultats récents: 3]  |
| Mes enfants      | [Présences aujourd'hui: présent]         |
| Résultats        | [Factures à payer: 1] [Messages: 2]      |
| Présences        |                                           |
| Factures         |                                           |
| Cantine          |                                           |
| Transport        |                                           |
| Autorisations    |                                           |
| Messages         |                                           |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées.

**26 Indicateurs KPI :**
- `mes_enfants` : COUNT(enfants liés)
- `factures_a_payer` : COUNT(factures statut='impayé')
- `messages_non_lus` : COUNT(messages statut='non_lu')
- `autorisations_en_attente` : COUNT(autorisations statut='en_attente')

**27 Graphiques :** Évolution des résultats de mes enfants, présences par mois, factures par période.

**28 Tableaux du dashboard :** Liste des enfants avec nom, classe, moyenne générale, statut présence, lien "Voir détail".

**29 Calendrier et échéances :** Calendrier scolaire, dates de facturation, réunions parents-enseignants.

**30 Alertes :** Factures impayées, absences non justifiées, messages non lus, autorisations expirées.

**31 Actions rapides :** Payer une facture, consulter un bulletin, donner une autorisation, envoyer un message.

**32 Notifications reçues :** Nouveau bulletin, absence de mon enfant, facture émise, message de l'enseignant.

**33 Notifications déclenchées :** Paiement effectué, autorisation donnée, message envoyé.

**34 Circuits qu'il peut initier :** Autorisations parentales, paiements, communication.

**35 Circuits qu'il peut valider :** Autorisations parentales, paiements.

**36 Circuits auxquels il contribue :** Admission (autorisations), communication (échanges parents-école).

**37 Rapports et exports autorisés :** Bulletin de l'enfant, export des factures, export des présences.

**38 Permissions détaillées par action (6 permissions, enfants liés uniquement) :**
- `portal.parent.children.read` (mes enfants uniquement)
- `portal.parent.grades.read` (résultats de mes enfants uniquement)
- `portal.parent.attendance.read` (présences de mes enfants uniquement)
- `portal.parent.invoices.read/pay` (factures de mes enfants uniquement)
- `portal.parent.authorizations.read/write` (mes autorisations uniquement)
- `portal.parent.messages.read/write` (mes conversations uniquement)

**39 Parcours quotidien type :** Connexion → dashboard parent → consulter les résultats de mes enfants → vérifier les présences → payer une facture → répondre aux messages → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Payer une facture → paiement enregistré, facture passée en statut payé, reçu émis.
- Négatif : Tentative d'accéder aux données d'un autre enfant → refus `FORBIDDEN:portal.parent.read_other_child`. Tentative de modifier une note → refus `FORBIDDEN:portal.parent.write_grades`.

---

### R27 — Élève (`student`)

**01 Identifiant technique :** `student`

**02 Nom affiché :** Élève

**03 Espace d'appartenance :** Portail élève

**04 Mission principale :** Suivi de sa propre scolarité. Consultation de ses résultats, emplois du temps, devoirs, ressources et communications de l'établissement.

**05 Position dans l'organisation :** Utilisateur du portail élève. Lié à sa propre fiche élève.

**06 Supérieur hiérarchique éventuel :** Aucun (utilisateur externe, surveillé par les enseignants et parents).

**07 Collaborateurs :** Enseignants, surveillant, bibliothécaire.

**08 Utilisateurs avec lesquels il interagit :** Ses enseignants, ses parents (via le portail parent), le personnel de l'établissement.

**09 Responsabilités obligatoires de base :**
- Consulter ses résultats et bulletins.
- Suivre son emploi du temps.
- Consulter et rendre ses devoirs.
- Accéder aux ressources de la bibliothèque.
- Lire les communications de l'établissement.

**10 Responsabilités supplémentaires disponibles :** Aucune spécifique.

**11 Responsabilités interdites :** Accéder aux données d'autres élèves. Modifier ses propres notes ou présences. Accéder aux données administratives de l'établissement. Accéder aux établissements hors de son périmètre.

**12 Conditions d'affectation :** Créé par l'établissement lors de l'inscription. Lié à sa fiche élève.

**13 Conditions d'activation :** Compte actif, élève inscrit dans une classe.

**14 Conditions de suspension :** Suspension du compte ou désinscription de l'établissement.

**15 Conditions de révocation :** Révocation par l'établissement (désinscription de l'élève).

**16 Route d'atterrissage après connexion :** `/portal/student`

**17 Périmètre des données visibles :** Ses propres données uniquement (résultats, emplois du temps, devoirs, ressources, communications).

**18 Périmètre des données modifiables :** Ses propres coordonnées, rendu de devoirs, demandes d'autorisation.

**19 Inventaire exhaustif des pages :** `/portal/student/*`.

**20 Inventaire exhaustif des sous-pages et sous-écrans :** Tableau de bord élève, emploi du temps, devoirs et ressources, résultats publiés, demandes autorisées.

**21 Menu latéral complet et ordonné :** Tableau de bord, Mon emploi du temps, Mes devoirs, Mes ressources, Mes résultats, Mes demandes, Messages.

**22 Barre supérieure :** Nom de l'établissement, année scolaire, notifications, profil, déconnexion.

**23 Dashboard complet :** Mes devoirs à rendre, mon emploi du jour, mes résultats récents, mes notifications.

**24 Wireframe desktop du dashboard :**
```
+--------------------------------------------------------------+
| Logo | École Alpha | Année 2026-27 | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU ÉLÈVE       | Tableau de bord Élève                     |
|                  |                                           |
| Dashboard        | [Mes devoirs: 3] [Emploi du jour: 6h]    |
| Mon emploi du temps| [Résultats récents: 2] [Notifications: 1]|
| Mes devoirs      |                                           |
| Mes ressources   |                                           |
| Mes résultats    |                                           |
| Mes demandes     |                                           |
| Messages         |                                           |
+------------------+-------------------------------------------+
```

**25 Wireframe mobile du dashboard :** Menu en hamburger, cartes KPI empilées.

**26 Indicateurs KPI :**
- `devoirs_a_rendre` : COUNT(devoirs statut='a_rendre')
- `cours_aujourd_hui` : COUNT(cours date=aujourd'hui)
- `resultats_recents` : COUNT(évaluations publiées période='semaine')
- `notifications` : COUNT(notifications statut='non_lue')

**27 Graphiques :** Évolution de mes moyennes par matière, charges de devoirs par semaine, présences par mois.

**28 Tableaux du dashboard :** Liste des devoirs avec nom, matière, date de rendu, statut, lien "Rendre".

**29 Calendrier et échéances :** Emploi du temps, dates de rendu des devoirs, dates de conseil de classe.

**30 Alertes :** Devoirs en retard de rendu, notifications non lues, changements d'emploi du temps.

**31 Actions rapides :** Consulter un devoir, rendre un devoir, voir mes résultats, envoyer un message.

**32 Notifications reçues :** Nouveau devoir, résultat publié, changement d'emploi du temps, message de l'enseignant.

**33 Notifications déclenchées :** Devoir rendu, demande d'autorisation, message envoyé.

**34 Circuits qu'il peut initier :** Devoir (rendu), demandes autorisées, communication.

**35 Circuits qu'il peut valider :** Aucun (pas de pouvoir de validation).

**36 Circuits auxquels il contribue :** Pédagogie (rendu de devoirs), communication (échanges avec enseignants).

**37 Rapports et exports autorisés :** Mon bulletin, export de mes résultats, export de mes présences.

**38 Permissions détaillées par action (5 permissions, propres données uniquement) :**
- `portal.student.grades.read` (mes résultats uniquement)
- `portal.student.timetable.read` (mon emploi du temps uniquement)
- `portal.student.homework.read/write` (mes devoirs uniquement)
- `portal.student.library.read` (ressources de la bibliothèque)
- `portal.student.messages.read/write` (mes conversations uniquement)

**39 Parcours quotidien type :** Connexion → dashboard élève → consulter mon emploi du jour → voir mes devoirs → vérifier mes résultats → répondre aux messages → déconnexion.

**40 Scénarios de recette positifs et négatifs :**
- Positif : Rendre un devoir → devoir marqué comme rendu, enseignant notifié, note à venir.
- Négatif : Tentative d'accéder aux données d'un autre élève → refus `FORBIDDEN:portal.student.read_other_student`. Tentative de modifier une note → refus `FORBIDDEN:portal.student.write_grades`.

---

## 06 — Menus latéraux : précision absolue

### 06.1 Principe général

Pour chaque rôle, le menu latéral est construit dynamiquement à partir des permissions effectives. Un composant technique commun est autorisé, mais les configurations fonctionnelles doivent être distinctes et précises par rôle. Aucun rôle ne doit avoir le même menu qu'un autre, sauf si les permissions sont identiques (ce qui est rare).

### 06.2 Structure d'une entrée de menu

Chaque entrée de menu possède les attributs suivants :

| Attribut | Description |
|----------|-------------|
| Identifiant | Identifiant stable de l'entrée |
| Libellé affiché | Texte visible à l'écran |
| Icône | Icône du design system Horizon |
| Position verticale | Ordre dans le menu |
| Groupe d'appartenance | Catégorie du menu (ex: "Gestion", "Pédagogie", "Finance") |
| Ordre dans le groupe | Position au sein du groupe |
| Route | URL cible |
| Permission requise | Permission nécessaire pour voir l'entrée |
| Module requis | Module activable nécessaire (M01-M14) |
| Responsabilité supplémentaire | Responsabilité configurable éventuelle |
| Sous-menu | Entrées enfants (si dropdown) |
| Ordre des sous-menus | Position des enfants |
| Conditions de visibilité | Conditions d'affichage |
| Conditions d'activation | Conditions pour que l'entrée soit cliquable |
| État sélectionné | Style quand l'entrée est active |
| État survolé | Style au survol |
| État désactivé | Style quand l'entrée est désactivée |
| Badge numérique | Nombre affiché (si applicable) |
| Formule du badge | Comment le badge est calculé |
| Comportement au clic | Action effectuée |
| Comportement mobile | Affichage sur mobile |
| Comportement module désactivé | Affichage si le module est désactivé |
| Comportement permission retirée | Affichage si la permission est retirée |

### 06.3 Menu du rôle `group_owner` (Espace Groupe)

| ID | Libellé | Icône | Groupe | Ordre | Route | Permission | Module |
|----|---------|-------|--------|-------|-------|----------|--------|
| G-MENU-01 | Tableau de bord | LayoutDashboard | Navigation | 1 | `/group` | `group.dashboard.read` | — |
| G-MENU-02 | Admissions | Users | Navigation | 2 | `/group/admissions` | `group.admissions.read` | — |
| G-MENU-03 | Finance | Banknote | Navigation | 3 | `/group/finance` | `group.finance.read` | — |
| G-MENU-04 | Pédagogie | GraduationCap | Navigation | 4 | `/group/pedagogy` | `group.pedagogy.read` | — |
| G-MENU-05 | Ressources humaines | Users | Navigation | 5 | `/group/hr` | `group.hr.read` | — |
| G-MENU-06 | Communication | Mail | Navigation | 6 | `/group/communication` | `group.communication.read` | — |
| G-MENU-07 | Politiques communes & Dérogations | FileText | Navigation | 7 | `/group/policies` | `group.policies.read` | — |

**Wireframe ASCII du menu group_owner :**
```
+----------------------------------+
| Logo | Groupe XYZ | [Notifier] [Profil] |
+------------------+-------------------+
| MENU GROUPE      | Votre école scolaire |
|                  | MadrassaOS · Horizon |
|                  |                       |
| [●] Tableau de bord   |
| [ ] Admissions        |
| [ ] Finance           |
| [ ] Pédagogie         |
| [ ] Ressources hum.   |
| [ ] Communication     |
| [ ] Politiques & Déro |
|                       |
| [Déconnexion]         |
+----------------------------------+
```

**Conditions de visibilité :** Toutes les entrées sont visibles pour `group_owner` (toutes les permissions du groupe).

### 06.4 Menu du rôle `group_director` (Espace Groupe)

Même structure que `group_owner`, mais sans les entrées de gestion des mandats et politiques (ces actions sont gérées via les pages, pas le menu latéral principal). Les 7 entrées de navigation sont identiques car le directeur a accès en lecture à tous les domaines.

### 06.5 Menu du rôle `group_pedagogy` (Espace Groupe)

| ID | Libellé | Route | Permission | Visible |
|----|---------|-------|----------|---------|
| GP-MENU-01 | Tableau de bord | `/group` | `group.dashboard.read` | Oui |
| GP-MENU-02 | Pédagogie | `/group/pedagogy` | `group.pedagogy.read` | Oui |
| GP-MENU-03 | Communication | `/group/communication` | `group.communication.read` | Oui |
| GP-MENU-04 | Politiques communes | `/group/policies` | `group.policies.read` | Oui |
| GP-MENU-05 | Admissions | `/group/admissions` | `group.admissions.read` | NON (refusé) |
| GP-MENU-06 | Finance | `/group/finance` | `group.finance.read` | NON (refusé) |
| GP-MENU-07 | Ressources humaines | `/group/hr` | `group.hr.read` | NON (refusé) |

**Wireframe ASCII du menu group_pedagogy :**
```
+----------------------------------+
| Logo | Groupe XYZ | [Notifier] [Profil] |
+------------------+-------------------+
| MENU GROUPE      | Votre école scolaire |
|                  | MadrassaOS · Horizon |
|                  |                       |
| [●] Tableau de bord   |
| [ ] Pédagogie         |
| [ ] Communication     |
| [ ] Politiques & Déro |
|                       |
| [Admissions]  [REFUSÉ] |
| [Finance]     [REFUSÉ] |
| [RH]          [REFUSÉ] |
|                       |
| [Déconnexion]         |
+----------------------------------+
```

### 06.6 Menu du rôle `group_finance` (Espace Groupe)

| ID | Libellé | Route | Permission | Visible |
|----|---------|-------|----------|---------|
| GF-MENU-01 | Tableau de bord | `/group` | `group.dashboard.read` | Oui |
| GF-MENU-02 | Finance | `/group/finance` | `group.finance.read` | Oui |
| GF-MENU-03 | Politiques communes | `/group/policies` | `group.policies.read` | Oui |
| GF-MENU-04 | Admissions | `/group/admissions` | `group.admissions.read` | NON |
| GF-MENU-05 | Pédagogie | `/group/pedagogy` | `group.pedagogy.read` | NON |
| GF-MENU-06 | Ressources humaines | `/group/hr` | `group.hr.read` | NON |
| GF-MENU-07 | Communication | `/group/communication` | `group.communication.read` | NON |

### 06.7 Menu du rôle `group_administration` (Espace Groupe)

| ID | Libellé | Route | Permission | Visible |
|----|---------|-------|----------|---------|
| GA-MENU-01 | Tableau de bord | `/group` | `group.dashboard.read` | Oui |
| GA-MENU-02 | Admissions | `/group/admissions` | `group.admissions.read` | Oui |
| GA-MENU-03 | Ressources humaines | `/group/hr` | `group.hr.read` | Oui |
| GA-MENU-04 | Communication | `/group/communication` | `group.communication.read` | Oui |
| GA-MENU-05 | Politiques communes | `/group/policies` | `group.policies.read` | Oui |
| GA-MENU-06 | Finance | `/group/finance` | `group.finance.read` | NON |
| GF-MENU-07 | Pédagogie | `/group/pedagogy` | `group.pedagogy.read` | NON |

### 06.8 Menu du rôle `group_auditor` (Espace Groupe)

| ID | Libellé | Route | Permission | Visible |
|----|---------|-------|----------|---------|
| GA-MENU-01 | Tableau de bord | `/group` | `group.dashboard.read` | Oui (RO) |
| GA-MENU-02 | Admissions | `/group/admissions` | `group.admissions.read` | Oui (RO) |
| GA-MENU-03 | Finance | `/group/finance` | `group.finance.read` | Oui (RO) |
| GA-MENU-04 | Pédagogie | `/group/pedagogy` | `group.pedagogy.read` | Oui (RO) |
| GA-MENU-05 | Ressources humaines | `/group/hr` | `group.hr.read` | Oui (RO) |
| GA-MENU-06 | Communication | `/group/communication` | `group.communication.read` | Oui (RO) |
| GA-MENU-07 | Politiques communes | `/group/policies` | `group.policies.read` | Oui (RO) |

**Spécificité :** Toutes les entrées sont visibles en lecture seule (RO). Aucun bouton de modification n'est affiché.

### 06.9 Menu du rôle `group_secretary` (Espace Groupe)

| ID | Libellé | Route | Permission | Visible |
|----|---------|-------|----------|---------|
| GS-MENU-01 | Tableau de bord | `/group` | `group.dashboard.read` | Oui |
| GS-MENU-02 | Admissions | `/group/admissions` | `group.admissions.read` | Oui |
| GS-MENU-03 | Communication | `/group/communication` | `group.communication.read` | Oui |
| GS-MENU-04 | Politiques communes | `/group/policies` | `group.policies.read` | Oui |
| GS-MENU-05 | Finance | `/group/finance` | `group.finance.read` | NON |
| GS-MENU-06 | Pédagogie | `/group/pedagogy` | `group.pedagogy.read` | NON |
| GS-MENU-07 | Ressources humaines | `/group/hr` | `group.hr.read` | NON |

### 06.10 Menus des rôles d'établissement (R09-R27)

Les menus des rôles d'établissement sont construits de la même manière, basés sur les permissions fines par rôle (voir section 07 pour la matrice complète).

**Exemple : Rôle `owner` (R09)**
Toutes les pages de l'établissement sont accessibles. Menu complet avec tous les onglets de gouvernance, admissions, élèves, pédagogie, finance, RH, communication, logistique, etc.

**Exemple : Rôle `teacher` (R20)**
Menu réduit aux pages du portail enseignant : Mes classes, Emploi du temps, Cahier de texte, Cours et ressources, Devoirs, Évaluations et notes, Bulletins, Appel et présences, Discipline, Messagerie, Agenda, Mes documents, Mon profil.

**Exemple : Rôle `parent` (R26)**
Menu réduit aux pages du portail parent : Mes enfants, Emploi du temps, Cours et ressources, Devoirs, Notes et résultats, Bulletins, Absences et retards, Discipline, Finance, Autorisations, Transport scolaire, Cantine, Santé scolaire, Documents, Messagerie, Agenda et événements, Notifications, Mon profil.

### 06.11 Règles de construction des menus

1. Un menu est généré dynamiquement à partir des permissions effectives de l'utilisateur.
2. Si une permission est retirée, l'entrée correspondante disparaît du menu.
3. Si un module est désactivé, les entrées correspondantes sont masquées ou grises.
4. Les badges numériques affichent le nombre d'éléments en attente (ex: nombre de demandes d'admission en attente).
5. Sur mobile, le menu se replie en hamburger avec les mêmes entrées et permissions.

---

---

## 07 — Barre supérieure

### 07.1 Présentation générale

La barre supérieure est commune à tous les espaces. Elle contient les éléments de navigation globale, d'identification et d'action rapide. Son contenu varie selon l'espace et le rôle connecté.

### 07.2 Éléments de la barre supérieure

| Élément | Position | Contenu | Comportement | Rôles |
|---------|----------|---------|--------------|-------|
| Logo | Gauche | Logo MadrassaOS Horizon | Clic → retour dashboard | Tous |
| Nom du produit | Gauche | "MadrassaOS · Horizon" | Statique | Tous |
| Nom de l'établissement | Gauche (si établi) | Nom commercial de l'école | Clic → fiche établissement | Établissement, Groupe |
| Nom du groupe | Gauche (si groupe) | Nom du groupe | Clic → fiche groupe | Groupe |
| Année scolaire active | Centre | Année en cours | Sélecteur déroulant | Établissement, Groupe |
| Fil d'Ariane | Centre | Chemin de navigation | Clic sur un élément → retour | Tous |
| Recherche | Centre | Champ de recherche globale | Recherche dans les données autorisées | Tous (selon permissions) |
| Notifications | Droite | Cloche avec badge | Ouverture du panel notifications | Tous |
| Messagerie | Droite | Enveloppe avec badge | Ouverture de la messagerie | Tous (selon permissions) |
| Aide | Droite | Point d'interrogation | Ouverture de l'aide contextuelle | Tous |
| Profil utilisateur | Droite | Nom + photo + rôle | Menu déroulant profil | Tous |
| Changement de rôle | Droite (si multi-rôles) | Sélecteur de rôle | Changement du rôle actif | Multi-rôles |
| Changement d'établissement | Droite (si multi-établissements) | Sélecteur d'école | Changement de l'école active | Multi-établissements |
| Déconnexion | Droite | Bouton "Déconnexion" | Fermeture de session | Tous |

### 07.3 Comportement des menus déroulants

**Menu profil :**
- Afficher le profil
- Modifier le profil
- Changer le mot de passe
- Paramètres de notification
- Déconnexion

**Menu notifications :**
- Liste des notifications non lues
- Marquer comme lue
- Marquer tout comme lu
- Voir toutes les notifications

**Menu changement de rôle (si applicable) :**
- Liste des rôles de l'utilisateur
- Sélection d'un rôle → redirection vers la route d'atterrissage du rôle

**Menu changement d'établissement (si applicable) :**
- Liste des établissements de l'utilisateur
- Sélection d'un établissement → redirection vers le dashboard de l'établissement

### 07.4 Sécurité de session

- La barre supérieure affiche toujours le statut de connexion.
- En cas de session expirée, redirection automatique vers `/auth/login` avec message "Session expirée, veuillez vous reconnecter".
- En cas de compte suspendu, affichage d'un message d'erreur et blocage des actions.

---

---

## 08 — Dashboards des 27 rôles

### 08.1 Présentation générale

Chaque rôle dispose d'un dashboard spécifique avec des KPI, graphiques, tableaux et actions rapides adaptés à ses responsabilités. Les wireframes ci-dessous sont au format ASCII desktop et mobile.

### 08.2 Template de dashboard

| Élément | Description |
|---------|-------------|
| KPI | Cartes avec valeur, unité, tendance |
| Graphiques | Courbes, barres, camemberts |
| Tableaux | Listes avec colonnes, filtres, actions |
| Alertes | Notifications proactives |
| Actions rapides | Boutons d'action directe |
| Calendrier | Échéances à venir |

### 08.3 Dashboard R01 — Super Admin SaaS

**KPI :**
- `nb_ecoles_actives` : Nombre d'écoles actives
- `nb_abonnements_actifs` : Nombre d'abonnements actifs
- `ca_saas` : Chiffre d'affaires SaaS (MAD)
- `taux_churn` : Taux de désabonnement (%)

**Graphiques :**
- Évolution des abonnements (courbe, 12 mois)
- Répartition par module (camembert)
- CA mensuel (barres, 12 mois)

**Tableaux :**
- Liste des écoles (nom, statut, modules, propriétaire, dernier accès)
- Alertes récentes (écoles suspendues, abonnements expirés)

**Actions rapides :** Créer une école, inviter un propriétaire, valider une ouverture.

**Wireframe desktop :**
```
+--------------------------------------------------------------+
| Logo | Super Admin | Année | Notif | Profil |
+------------------+-------------------------------------------+
| MENU SAAS        | Tableau de bord SaaS                      |
|                  |                                           |
| Dashboard        | [Écoles: 42] [Abonnements: 38]            |
|                  | [CA: 125 000 MAD] [Churn: 3.2%]           |
|                  |                                           |
|                  | [Écoles actives]                          |
|                  | Nom    | Statut  | Modules | Proprio   |
|                  | École A| Actif   | 14/14   | proprio1  |
|                  | École B| Actif   | 10/14   | proprio2  |
|                  | ...                                          |
+------------------+-------------------------------------------+
```

**Wireframe mobile :**
```
[Logo] [Menu] [Profil]
+--------------------------+
| Tableau de bord SaaS     |
|                          |
| [●] Écoles actives: 42   |
| [●] Abonnements: 38      |
| [●] CA: 125 000 MAD      |
| [●] Churn: 3.2%          |
|                          |
| [Écoles actives]         |
| École A · Actif · 14/14  |
| École B · Actif · 10/14  |
| ...                      |
+--------------------------+
```

### 08.4 Dashboard R02 — Propriétaire du groupe (`group_owner`)

**KPI :**
- `nb_etablissements` : Nombre d'établissements rattachés
- `total_eleves` : Effectif total élèves
- `taux_assiduite` : Taux d'assiduité consolidé (%)
- `total_facture` : Facturé scolaire (MAD)
- `total_encaisse` : Encaissé scolaire (MAD)

**Graphiques :**
- Évolution des effectifs par école (courbes multiples)
- Taux d'assiduité par école (barres groupées)
- Recouvrement financier (camembert payé/impayé)

**Tableaux :**
- Liste des établissements (nom, statut, élèves, inscriptions actives, assiduité, facturé, encaissé, action "Ouvrir")
- Rattachements consentis (statut, action accepter/rejeter/révoquer)
- Mandats groupe (utilisateur, rôle, statut)

**Actions rapides :** Demander rattachement, inviter un membre du groupe, publier une politique.

**Wireframe desktop :** (Voir exemple dans la section 04, fiche R02)

**Wireframe mobile :**
```
[Logo] [Menu] [Profil]
+--------------------------+
| Gouvernance de Groupe    |
|                          |
| [●] Établissements: 1    |
| [●] Élèves: 2            |
| [●] Assiduité: 50%       |
| [●] Recouvrement: 88.5%  |
|                          |
| [École Démo]             |
|   trial · 2 élèves · 50% |
|   5 200 MAD · 4 600 MAD  |
|   [Ouvrir]               |
|                          |
| [Rattachements]          |
|   École Démo · active    |
|   [Révoquer]             |
|                          |
| [Mandats (7)]            |
|   owner, director, ...   |
+--------------------------+
```

### 08.5 Dashboard R03 — Directeur du groupe (`group_director`)

**KPI :** Identique au propriétaire (lecture seule).

**Graphiques :** Identique au propriétaire.

**Tableaux :** Identique au propriétaire.

**Actions rapides :** Créer une annonce, gérer une dérogation, exporter des données.

**Restrictions :** Pas de gestion des mandats, pas de publication/révocation des politiques communes.

---

### 08.6 Dashboard R04 — Responsable pédagogique du groupe (`group_pedagogy`)

**KPI :**
- `nb_etablissements` : Nombre d'établissements
- `total_eleves` : Effectif total
- `taux_assiduite` : Taux d'assiduité
- `nb_classes` : Nombre de classes

**Graphiques :**
- Répartition des élèves par école
- Taux d'assiduité par école
- Nombre d'inscriptions actives par école

**Tableaux :**
- Liste des établissements avec indicateurs pédagogiques

**Actions rapides :** Consulter les résultats, exporter les données pédagogiques.

**Restrictions :** Pas d'accès à `/group/finance`, `/group/hr`, `/group/admissions`.

---

### 08.7 Dashboard R05 — Responsable financier du groupe (`group_finance`)

**KPI :**
- `total_facture` : Facturé total (MAD)
- `total_encaisse` : Encaissé total (MAD)
- `total_impaye` : Impayé total (MAD)
- `taux_recouvrement` : Taux de recouvrement (%)

**Graphiques :**
- Facturé vs encaissé par école (barres groupées)
- Répartition du recouvrement par école (camembert)
- Évolution du recouvrement (courbe)

**Tableaux :**
- Liste des établissements avec indicateurs financiers

**Actions rapides :** Exporter les données financières, valider des écritures.

**Restrictions :** Pas d'accès à `/group/pedagogy`, `/group/hr`, `/group/admissions`, `/group/communication`.

---

### 08.8 Dashboard R06 — Responsable administratif du groupe (`group_administration`)

**KPI :**
- `nb_admissions` : Nombre d'admissions
- `nb_personnel` : Nombre de personnel
- `taux_remplissage` : Taux de remplissage des classes

**Graphiques :**
- Répartition des admissions par école
- Effectifs du personnel par école

**Tableaux :**
- Liste des établissements avec indicateurs administratifs

**Restrictions :** Pas d'accès à `/group/finance`, `/group/pedagogy`.

---

### 08.9 Dashboard R07 — Auditeur du groupe (`group_auditor`)

**KPI :**
- `nb_actions_audit` : Nombre d'actions auditées
- `nb_alertes_securite` : Nombre d'alertes de sécurité

**Graphiques :**
- Répartition des actions par type (camembert)
- Évolution des actions dans le temps (courbe)

**Tableaux :**
- Journal d'audit (date, acteur, action, entité, résultat)
- Alertes de sécurité

**Actions rapides :** Exporter l'audit, filtrer par période.

**Restrictions :** Lecture seule sur toutes les pages. Aucune écriture.

---

### 08.10 Dashboard R08 — Secrétaire du groupe (`group_secretary`)

**KPI :**
- `nb_admissions` : Nombre d'admissions en cours
- `nb_annonces` : Nombre d'annonces publiées

**Graphiques :**
- Répartition des admissions par école
- Évolution des annonces

**Tableaux :**
- Liste des admissions du groupe
- Liste des annonces

**Actions rapides :** Créer une annonce (brouillon), consulter les admissions.

**Restrictions :** Pas d'accès à `/group/finance`, `/group/hr`, `/group/pedagogy`. Pas de publication directe (brouillon uniquement).

---

### 08.11 Dashboard R09 — Propriétaire (`owner`)

**KPI :**
- `nb_eleves` : Nombre d'élèves
- `taux_assiduite` : Taux d'assiduité
- `total_facture` : Facturé (MAD)
- `total_encaisse` : Encaissé (MAD)

**Graphiques :**
- Évolution des effectifs (courbe)
- Taux d'assiduité (barres)
- Recouvrement financier (camembert)

**Tableaux :**
- Liste des classes avec effectifs
- Liste des factures en attente

**Actions rapides :** Gérer les membres, configurer les rôles, créer une délégation, valider une politique.

---

### 08.12 Dashboard R10 — Directeur (`director`)

**KPI :**
- `nb_eleves` : Nombre d'élèves
- `taux_assiduite` : Taux d'assiduité
- `nb_absences` : Nombre d'absences
- `nb_discipline` : Nombre d'incidents disciplinaires

**Graphiques :**
- Répartition des absences par classe
- Évolution des incidents disciplinaires

**Tableaux :**
- Liste des classes avec effectifs et assiduité
- Liste des absences du jour

**Actions rapides :** Valider une absence, traiter un incident, envoyer une communication.

---

### 08.13 Dashboard R11 — Directeur pédagogique (`pedagogic_director`)

**KPI :**
- `nb_classes` : Nombre de classes
- `nb_matieres` : Nombre de matières
- `nb_enseignants` : Nombre d'enseignants
- `taux_reussite` : Taux de réussite

**Graphiques :**
- Répartition des élèves par classe
- Moyennes par matière (barres)
- Progression pédagogique (courbe)

**Tableaux :**
- Liste des classes avec programmes
- Liste des évaluations à venir

**Actions rapides :** Créer une évaluation, valider des résultats, publier des bulletins.

---

### 08.14 Dashboard R12 — Responsable financier (`finance`)

**KPI :**
- `total_facture` : Facturé (MAD)
- `total_encaisse` : Encaissé (MAD)
- `total_impaye` : Impayé (MAD)
- `taux_recouvrement` : Taux de recouvrement (%)

**Graphiques :**
- Facturé vs encaissé (barres groupées)
- Répartition des impayés par classe (camembert)
- Évolution du recouvrement (courbe)

**Tableaux :**
- Liste des factures en attente
- Liste des encaissements du jour

**Actions rapides :** Créer un encaissement, valider un paiement, exporter le grand livre.

---

### 08.15 Dashboard R13 — Administrateur établissement (`school_admin`)

**KPI :**
- `nb_utilisateurs` : Nombre d'utilisateurs
- `nb_roles` : Nombre de rôles configurés
- `nb_delegations` : Nombre de délégations actives

**Graphiques :**
- Répartition des utilisateurs par rôle (camembert)
- Évolution des délégations

**Tableaux :**
- Liste des utilisateurs avec rôles
- Liste des délégations actives

**Actions rapides :** Gérer un utilisateur, configurer un rôle, créer une délégation.

---

### 08.16 Dashboard R14 — Secrétaire (`secretary`)

**KPI :**
- `nb_admissions` : Admissions en cours
- `nb_documents` : Documents à traiter
- `nb_autorisations` : Autorisations en attente

**Graphiques :**
- Répartition des admissions par statut
- Évolution des documents

**Tableaux :**
- Liste des admissions en cours
- Liste des documents à traiter

**Actions rapides :** Traiter une admission, générer un document, envoyer une autorisation.

---

### 08.17 Dashboard R15 — Responsable admissions (`admissions`)

**KPI :**
- `nb_candidatures` : Nombre de candidatures
- `nb_admissions` : Nombre d'admissions
- `taux_conversion` : Taux de conversion (%)

**Graphiques :**
- Répartition des candidatures par statut
- Évolution des admissions (courbe)

**Tableaux :**
- Liste des candidatures avec statut
- Liste des admissions confirmées

**Actions rapides :** Traiter une candidature, prendre une décision d'admission, générer un contrat.

---

### 08.18 Dashboard R16 — Responsable RH (`hr`)

**KPI :**
- `nb_personnel` : Nombre de personnel
- `nb_contrats` : Nombre de contrats actifs
- `nb_conges` : Congés en cours
- `nb_absences` : Absences du mois

**Graphiques :**
- Répartition du personnel par fonction
- Évolution des congés (courbe)

**Tableaux :**
- Liste du personnel avec contrats
- Liste des congés à valider

**Actions rapides :** Valider un congé, créer un contrat, traiter une absence.

---

### 08.19 Dashboard R17 — Responsable communication (`communication`)

**KPI :**
- `nb_annonces` : Nombre d'annonces publiées
- `nb_messages` : Nombre de messages envoyés
- `taux_lecture` : Taux de lecture (%)

**Graphiques :**
- Répartition des annonces par destinataire
- Évolution des envois (courbe)

**Tableaux :**
- Liste des annonces avec statut
- Liste des messages récents

**Actions rapides :** Créer une annonce, envoyer un message, consulter les statistiques.

---

### 08.20 Dashboard R18 — Surveillant général (`surveillant_general`)

**KPI :**
- `nb_absences_jour` : Absences du jour
- `nb_retards` : Retards du jour
- `nb_incidents` : Incidents disciplinaires

**Graphiques :**
- Répartition des absences par classe
- Évolution des incidents (courbe)

**Tableaux :**
- Liste des absences du jour
- Liste des incidents en cours

**Actions rapides :** Appeler l'appel, signaler un incident, notifier les parents.

---

### 08.21 Dashboard R19 — Surveillant (`surveillant`)

**KPI :**
- `nb_absences_jour` : Absences du jour
- `nb_retards` : Retards du jour

**Graphiques :**
- Répartition des absences par classe

**Tableaux :**
- Liste des absences du jour

**Actions rapides :** Appeler l'appel, signaler un retard.

---

### 08.22 Dashboard R20 — Enseignant (`teacher`)

**KPI :**
- `nb_classes` : Nombre de classes affectées
- `nb_eleves` : Nombre d'élèves
- `nb_devoirs` : Devoirs à corriger
- `nb_evaluations` : Évaluations à publier

**Graphiques :**
- Répartition des élèves par classe
- Progression des notes (courbe)

**Tableaux :**
- Liste des classes avec emplois du temps
- Liste des devoirs à corriger

**Actions rapides :** Appel, créer un devoir, saisir des notes, publier un résultat.

---

### 08.23 Dashboard R21 — Personnel (`staff`)

**KPI :**
- `nb_taches` : Tâches assignées
- `nb_taches_terminees` : Tâches terminées

**Graphiques :**
- Répartition des tâches par statut
- Évolution des tâches

**Tableaux :**
- Liste des tâches assignées

**Actions rapides :** Marquer une tâche comme terminée, créer une demande.

---

### 08.24 Dashboard R22 — Responsable transport (`transport_manager`)

**KPI :**
- `nb_lignes` : Nombre de lignes
- `nb_eleves_transport` : Élèves inscrits
- `nb_chauffeurs` : Nombre de chauffeurs

**Graphiques :**
- Répartition des élèves par ligne
- Évolution des inscriptions

**Tableaux :**
- Liste des lignes avec arrêts
- Liste des affectations élèves

**Actions rapides :** Créer une ligne, affecter un élève, signaler un incident.

---

### 08.25 Dashboard R23 — Responsable cantine (`canteen_manager`)

**KPI :**
- `nb_menus` : Nombre de menus
- `nb_reservations` : Réservations du jour
- `nb_pointage` : Pointages du jour

**Graphiques :**
- Répartition des réservations par jour
- Taux de consommation (%)

**Tableaux :**
- Liste des menus de la semaine
- Liste des réservations du jour

**Actions rapides :** Créer un menu, prendre une réservation, pointer une consommation.

---

### 08.26 Dashboard R24 — Bibliothécaire (`librarian`)

**KPI :**
- `nb_livres` : Nombre de livres
- `nb_prets` : Prêts en cours
- `nb_retards` : Retards de retour

**Graphiques :**
- Répartition des prêts par catégorie
- Évolution des emprunts

**Tableaux :**
- Catalogue des livres
- Liste des prêts en cours

**Actions rapides :** Créer un livre, enregistrer un prêt, enregistrer un retour.

---

### 08.27 Dashboard R25 — Infirmier (`nurse`)

**KPI :**
- `nb_visites` : Visites du jour
- `nb_soins` : Soins prodigués
- `nb_pai` : Plans d'accueil individualisés

**Graphiques :**
- Répartition des visites par motif
- Évolution des visites (courbe)

**Tableaux :**
- Liste des visites du jour
- Liste des PAI actifs

**Actions rapides :** Enregistrer une visite, créer un PAI, notifier les parents.

---

### 08.28 Dashboard R26 — Parent (`parent`)

**KPI :**
- `nb_enfants` : Nombre d'enfants liés
- `nb_absences` : Absences des enfants
- `nb_notes` : Notes publiées
- `nb_factures` : Factures en attente

**Graphiques :**
- Répartition des notes par enfant (barres groupées)
- Évolution des présences (courbe)

**Tableaux :**
- Liste des enfants avec notes et présences
- Liste des factures en attente

**Actions rapides :** Consulter le bulletin d'un enfant, payer une facture, autoriser une sortie.

**Restrictions :** Accès uniquement aux enfants liés au compte.

---

### 08.29 Dashboard R27 — Élève (`student`)

**KPI :**
- `nb_devoirs` : Devoirs à rendre
- `nb_evaluations` : Évaluations publiées
- `moyenne_generale` : Moyenne générale

**Graphiques :**
- Répartition des notes par matière (barres)
- Progression des notes (courbe)

**Tableaux :**
- Liste des devoirs avec dates de rendu
- Liste des évaluations avec notes

**Actions rapides :** Consulter un cours, rendre un devoir, consulter une note.

**Restrictions :** Accès uniquement aux propres données.

---

---

## 09 — Inventaire exhaustif des écrans

### 09.1 Principes de construction

Un écran peut être :
- Une page principale (route `page.tsx`)
- Une sous-page (route imbriquée)
- Une fiche de détail
- Un onglet
- Un assistant de création
- Un formulaire
- Une fenêtre modale
- Un panneau latéral
- Une vue d'impression
- Un aperçu de document
- Un écran de confirmation
- Un écran d'erreur
- Une variante propre à un rôle
- Un écran mobile spécifique

Chaque écran possède un identifiant stable de la forme `BP-ECRAN-XXX` et est relié à un module, un sous-module, un ou plusieurs rôles et un parcours utilisateur.

### 09.2 Inventaire des écrans par espace

#### Espace Super Admin Interface 1 (`/platform`)

| ID | Écran | Route | Rôle | Module | Sous-module | Parcours |
|----|-------|-------|------|--------|-------------|----------|
| BP-SA1-001 | Tableau de bord SaaS | `/platform` | super_admin | PIL | PIL-DAS-01 | Connexion → Dashboard |
| BP-SA1-002 | Liste des prospects | `/platform/prospects` | super_admin | GOV | GOV-EST-01 | Dashboard → Prospects |
| BP-SA1-003 | Fiche prospect | `/platform/prospects/[id]` | super_admin | GOV | GOV-EST-01 | Prospects → Fiche |
| BP-SA1-004 | Liste des accords commerciaux | `/platform/agreements` | super_admin | GOV | GOV-EST-01 | Dashboard → Accords |

#### BP-SA1-004 — Liste des accords commerciaux (détaillé)

**A — Identité et mission**
- Identifiant : BP-SA1-004
- Nom exact : Liste des accords commerciaux
- Route cible : `/platform/agreements`
- Route existante : Non (à créer)
- Espace : Super Admin Interface 1
- Pôle : GOV (Gouvernance et administration)
- Module : GOV-EST (Structure établissement)
- Sous-modules : GOV-EST-01 (Fiche école et identité visuelle)
- Rôles autorisés : super_admin
- Objectif : Liste et gestion des accords commerciaux conclus avec les établissements.
- Prérequis : Utilisateur authentifié, rôle super_admin.
- Point d'entrée : Menu latéral Super Admin > Accords commerciaux.
- Point de sortie : Retour au tableau de bord ou fiche d'un accord.
- Sources : Table `saas_agreements`.
- Statut de spécification : DÉTAILLÉ.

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

**C — Composition exacte**

| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom produit + année scolaire + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu Super Admin Interface 1 | Gauche | Toujours | Rôle super_admin |
| C3 | Titre de page | « Accords commerciaux » | Haut, sous barre supérieure | Toujours | — |
| C4 | Sous-titre | « Gestion des accords commerciaux » | Sous le titre | Toujours | — |
| C5 | Fil d'Ariane | Accords commerciaux | Sous le sous-titre | Toujours | — |
| C6 | Cartes KPI | 4 cartes (Accords actifs, Renouvellements, À renouveler, Valeur totale) | Sous le fil d'Ariane | Toujours | Rôle super_admin |
| C7 | Barre de filtres | Recherche, Statut, Période | Sous les KPI | Toujours | Rôle super_admin |
| C8 | Bouton action | « Créer un accord » | Haut droite | Toujours | Rôle super_admin |
| C9 | Bouton action | « Exporter CSV » | Haut droite | Toujours | Rôle super_admin |
| C10 | Tableau | Liste des accords | Centre | Toujours | Rôle super_admin |
| C11 | Pagination | < 1 2 3 > | Sous le tableau | Toujours | Rôle super_admin |

**D — Boutons et actions**

| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Créer un accord | Plus | Haut droite | Bouton primaire | super_admin | platform.agreements.create | Toujours | Abonnement actif | Ouvre le formulaire de création d'accord | `/platform/agreements/create` | Aucune | Oui | Accord créé | « Accord créé » | « Échec de la création » | INSERT sur saas_agreements | Notification au commercial | audit_logs (SAAS_AGREEMENT_CREATED) | Redirection avec erreur |
| D2 | Exporter CSV | Download | Haut droite | Bouton secondaire | super_admin | platform.agreements.export | Toujours | Données présentes | Téléchargement CSV des accords filtrés | Téléchargement navigateur | Filtres appliqués | Non | Fichier CSV généré | « Export terminé » | « Échec de l'export » | Aucune | Non | audit_logs (SAAS_AGREEMENT_EXPORTED) | Redirection avec erreur |
| D3 | Voir fiche accord | Voir | Ligne du tableau | Lien | super_admin | platform.agreements.read | Toujours | Abonnement actif | Ouverture de la fiche détaillée de l'accord | `/platform/agreements/[id]` | ID de l'accord | Non | Affichage des détails | — | — | Aucune | Non | audit_logs (SAAS_AGREEMENT_VIEWED) | Redirection avec erreur |

**E — Formulaires**

**Formulaire : Créer un accord commercial**

| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SA1-004-FORM-001 |
| Titre | Créer un accord commercial |
| Mode | Création |
| Ordre des champs | École, Accord, Date début, Date fin, Montant, Statut, Conditions |
| Sections | Informations de l'accord, Conditions commerciales |
| Boutons | Annuler, Créer |
| Comportement après soumission | Rechargement du tableau, message de succès, fermeture de la modale |
| Comportement après annulation | Fermeture de la modale sans modification |
| Gestion des modifications non enregistrées | Alerte si l'utilisateur tente de quitter sans enregistrer |

**Champs du formulaire :**

| ID | Nom technique | Libellé | Type | Position | Valeur initiale | Placeholder | Obligatoire | Lecture seule | Format | Longueur min | Longueur max | Valeurs autorisées | Source des options | Règles de dépendance | Validation | Unicité | Normalisation | Message d'erreur | Lecture si | Modification si | Persistance attendue |
|----|---------------|---------|------|----------|-----------------|-------------|-------------|---------------|--------|--------------|--------------|-------------------|-------------------|---------------------|------------|---------|-------------|----------------|------------|-----------------|---------------------|
| E1 | school_id | Établissement * | Select | 1 | Vide | « Sélectionner un établissement » | Oui | Non | UUID | — | — | Établissements existants | Table schools | — | Doit exister et être actif | Non | Trim | « Établissement invalide » | Toujours | Toujours | INSERT sur saas_agreements.school_id |
| E2 | agreement_name | Accord * | Input texte | 2 | Vide | « Nom de l'accord » | Oui | Non | Texte | 3 | 200 | — | — | — | Caractères alphanumériques et espaces | Non | Trim | « Nom d'accord invalide » | Toujours | Toujours | INSERT sur saas_agreements.name |
| E3 | start_date | Date début * | Input date | 3 | Date du jour | « Date début » | Oui | Non | Date | — | — | Date valide | — | Doit être <= date fin | Doit être une date valide | Non | Format JJ/MM/AAAA | « Date début invalide » | Toujours | Toujours | INSERT sur saas_agreements.start_date |
| E4 | end_date | Date fin | Input date | 4 | Vide | « Date fin » | Non | Non | Date | — | — | Date valide | — | Doit être >= date début | Doit être une date valide | Non | Format JJ/MM/AAAA | « Date fin invalide » | Toujours | Toujours | INSERT sur saas_agreements.end_date |
| E5 | amount_cents | Montant | Input numérique | 5 | Vide | « Montant en MAD » | Oui | Non | Décimal (MAD) | 0 | 9999999.99 | — | — | — | Nombre positif ou nul | Non | Arrondi 2 décimales | « Montant invalide » | Toujours | Toujours | INSERT sur saas_agreements.amount_cents |
| E6 | status | Statut * | Select | 7 | « actif » | « Sélectionner » | Oui | Non | Énuméré | — | — | actif, suspendu, annulé | Statique | — | Valeur valide dans la liste | Non | Lowercase | « Statut invalide » | Toujours | Toujours | INSERT sur saas_agreements.status |
| E8 | terms | Conditions | Textarea | 8 | Vide | « Conditions particulières » | Non | Non | Texte | 0 | 1000 | — | — | — | Caractères alphanumériques et espaces | Non | Trim | « Conditions invalides » | Toujours | Toujours | INSERT sur saas_agreements.terms |

**F — Tableaux et listes**

**Tableau : Liste des accords commerciaux**

| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `saas_agreements`, filtrée par établissement et statut |
| Colonnes | Date, École, Accord, Date début, Date fin, Montant, Statut, Actions |
| Ordre | Date décroissante |
| Libellés | Date, École, Accord, Date début, Date fin, Montant, Statut, Actions |
| Formats | Date : JJ/MM/AAAA, École : texte, Accord : texte, Date début/fin : JJ/MM/AAAA, Montant : MAD avec 2 décimales, Statut : badge coloré |
| Largeurs relatives | Date 12%, École 20%, Accord 15%, Date début 12%, Date fin 12%, Montant 15%, Statut 10%, Actions 8% |
| Tri initial | Date début décroissante |
| Colonnes triables | Date, École, Accord, Date début, Date fin, Montant, Statut |
| Recherche | Champ « Rechercher un accord » |
| Champs recherchables | Nom de l'accord, nom de l'école |
| Filtres | Statut, Période |
| Valeurs des filtres | Tous les statuts, Toutes les périodes |
| Pagination | Oui, 20 lignes par page |
| Nombre de lignes par page | 20 (configurable : 20, 50, 100) |
| Sélection individuelle | Non |
| Sélection multiple | Non |
| Actions groupées | Non |
| Actions de ligne | Voir fiche (icône œil) |
| Export | CSV, avec filtres appliqués |
| Impression | Oui, format A4 portrait |
| État vide | « Aucun accord enregistré » |
| État de chargement | Squelette de tableau |
| État d'erreur | « Erreur lors du chargement des accords » |
| Comportement mobile | Tableau empilé en cartes, chaque ligne devient une carte avec les champs empilés verticalement |

**G — Modales et panneaux latéraux**

**Modale : Créer un accord commercial**

| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SA1-004-MODAL-001 |
| Déclencheur | Bouton « Créer un accord » |
| Titre | Créer un accord commercial |
| Dimensions relatives | 600px de large sur desktop, plein écran sur mobile |
| Contenu | Formulaire E1-E8 |
| Champs | Voir section E |
| Texte d'aide | « Renseignez les informations de l'accord commercial » |
| Boutons | Annuler (secondaire, gauche), Créer (primaire, droite) |
| Position des boutons | Bas de la modale, alignés à droite |
| Validation | Côté client (champs requis) et côté serveur (validation des données) |
| Confirmation | Oui, avant création si le montant > 0 |
| Annulation | Fermeture de la modale sans modification |
| Fermeture | Clic sur [X] ou touche Échap |
| Échap | Ferme la modale |
| Gestion du focus | Focus sur le premier champ (Nom établissement) à l'ouverture |
| Modifications non enregistrées | Alerte si l'utilisateur tente de fermer sans enregistrer |
| Résultat | Accord créé, tableau rechargé |
| Erreurs | Affichage en rouge sous le champ concerné |
| Wireframe desktop : | Voir section B |
| Wireframe mobile : | Voir section B |

**H — Navigation et interactions**

| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Créer un accord » | Ouverture de la modale de création | Modale affichée avec formulaire vide | Même page (modale) |
| Sélection d'un statut | Filtrage du tableau | Tableau mis à jour avec les accords du statut sélectionné | Même page |
| Sélection d'une période | Filtrage du tableau | Tableau mis à jour avec les accords de la période | Même page |
| Clic sur « Exporter CSV » | Génération du CSV avec filtres appliqués | Téléchargement du fichier CSV | Téléchargement navigateur |
| Clic sur « Voir fiche » (ligne accord) | Ouverture de la fiche détaillée | Fiche de l'accord | `/platform/agreements/[id]` |
| Clic sur pagination | Chargement de la page suivante | Tableau mis à jour | Même page |

**I — États et erreurs**

| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette de tableau, cartes KPI vides | Aucune |
| Rechargement | Même que chargement initial | Aucune |
| Aucune donnée | « Aucun accord enregistré » | Bouton « Créer un accord » visible |
| Aucun résultat de recherche | « Aucun résultat trouvé » | Bouton « Réinitialiser les filtres » |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Erreur serveur | « Erreur serveur. Veuillez contacter l'administrateur. » | Bouton « Réessayer » |
| Session expirée | Redirection vers `/auth/login` | Connexion requise |
| Permission insuffisante | Redirection vers `/school/dashboard?error=forbidden` | Message d'erreur |
| Module désactivé | Non applicable (accès réservé au Super Admin) | Non applicable |
| Donnée inexistante | « L'accord demandé n'existe pas » | Bouton « Retour » |
| Donnée archivée | « Cette donnée est archivée » | Lecture seule |
| Donnée verrouillée | « Cette donnée est verrouillée par un autre utilisateur » | Lecture seule |
| Validation invalide | Message d'erreur en rouge sous le champ | Corriger le champ |
| Doublon | « Cet accord existe déjà » | Corriger les données |
| Conflit de modification | « Cette donnée a été modifiée par un autre utilisateur » | Recharger la page |
| Traitement en cours | Spinner de chargement | Aucune action possible pendant le traitement |
| Succès | Message vert « Accord créé » | Bouton « OK » pour fermer |
| Échec partiel | « Certains accords n'ont pas pu être créés » | Liste des échecs |
| Indisponibilité temporaire | « Service temporairement indisponible » | Bouton « Réessayer plus tard » |

**J — Données, sécurité et permissions**

| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `saas_agreements` |
| Relations | Aucune relation directe avec d'autres tables (accords indépendants) |
| Données visibles | Tous les accords de la plateforme (Super Admin) |
| Données modifiables | Tous les champs des accords |
| Permissions de lecture | `platform.agreements.read` |
| Permissions de création | `platform.agreements.create` |
| Permissions de modification | `platform.agreements.update` |
| Permissions de validation | Non applicable |
| Permissions d'annulation | `platform.agreements.delete` |
| Permissions d'archivage | Non applicable |
| Permissions d'export | `platform.agreements.export` |
| Permissions par champ sensible | amount_cents : modification réservée au Super Admin ; status : modification réservée au Super Admin |
| Règles de confidentialité | Les données des accords sont confidentielles, accessibles uniquement au Super Admin |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de `is_platform_admin()`, validation des données d'entrée |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'saas', action_code 'SAAS_AGREEMENT_CREATED'/'SAAS_AGREEMENT_UPDATED'/'SAAS_AGREEMENT_DELETED', entité 'saas_agreement' |

**K — Tests d'acceptation**

| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Super Admin connecté | Accès à `/platform/agreements` | Tableau des accords s'affiche | Tableau affiché avec les accords, KPI, filtres | Capture d'écran du tableau | PASS si le tableau s'affiche correctement | FAIL si erreur 403/404 |
| K2 | Création d'accord | Super Admin connecté | Clic sur « Créer un accord », remplissage, clic « Créer » | Accord créé, apparaît dans le tableau | Nouvelle ligne dans le tableau, message « Accord créé » | Capture d'écran de la création | PASS si l'accord apparaît dans le tableau | FAIL si erreur de validation |
| K3 | Export CSV | Super Admin connecté | Clic sur « Exporter CSV » | Fichier CSV téléchargé | Fichier CSV avec les colonnes et données filtrées | Fichier CSV téléchargé | PASS si le fichier contient les données filtrées | FAIL si fichier vide ou mauvaises données |
| K4 | Accès interdit (non-Super Admin) | Utilisateur avec rôle owner | Accès direct à `/platform/agreements` | Redirection avec message d'erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### BP-SA1-005 — Fiche accord (détaillé)

**A — Identité et mission**
- Identifiant : BP-SA1-005
- Nom exact : Fiche accord commercial
- Route cible : `/platform/agreements/[id]`
- Route existante : Non (à créer)
- Espace : Super Admin Interface 1
- Pôle : GOV (Gouvernance et administration)
- Module : GOV-EST (Structure établissement)
- Sous-modules : GOV-EST-01 (Fiche école et identité visuelle)
- Rôles autorisés : super_admin
- Objectif : Voir et gérer les détails d'un accord commercial spécifique.
- Prérequis : Utilisateur authentifié, rôle super_admin, accord existe.
- Point d'entrée : Clic sur une ligne du tableau des accords.
- Point de sortie : Retour à la liste des accords.
- Sources : Table `saas_agreements`.
- Statut de spécification : DÉTAILLÉ.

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

**C — Composition exacte**

| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom produit + année scolaire + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu Super Admin Interface 1 | Gauche | Toujours | Rôle super_admin |
| C3 | Titre de page | « Fiche accord » | Haut, sous barre supérieure | Toujours | — |
| C4 | Sous-titre | « Détails de l'accord commercial » | Sous le titre | Toujours | — |
| C5 | Fil d'Ariane | Accords > École Alpha | Sous le sous-titre | Toujours | — |
| C6 | Fiche d'identité | Nom, contact, email, téléphone, ville, pays, statut, valeur estimée | Haut gauche | Toujours | Rôle super_admin |
| C7 | Boutons d'action | Modifier, Supprimer | Haut droite | Toujours | Rôle super_admin |
| C9 | Historique des paiements | Liste des paiements avec dates et montants | Bas gauche | Toujours | Rôle super_admin |
| C10 | Bouton Retour | Retour à la liste | Bas gauche | Toujours | Rôle super_admin |

**D — Boutons et actions**

| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Modifier | Éditer | Haut droite | Bouton secondaire | super_admin | platform.agreements.update | Toujours | Accord existe | Ouvre le formulaire de modification | Modal | Données de l'accord | Oui | Accord modifié | « Accord modifié » | « Échec de la modification » | UPDATE sur saas_agreements | Notification au commercial | audit_logs (SAAS_AGREEMENT_UPDATED) | Redirection avec erreur |
| D2 | Supprimer | Corbeille | Haut droite | Bouton secondaire rouge | super_admin | platform.agreements.delete | Toujours | Accord existe | Supprime l'accord | Modal de confirmation | ID de l'accord | Oui | Accord supprimé | « Accord supprimé » | « Échec de la suppression » | DELETE sur saas_agreements | Notification au commercial | audit_logs (SAAS_AGREEMENT_DELETED) | Redirection avec erreur |

**E — Formulaires**

**Formulaire : Modifier un accord**

| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SA1-005-FORM-001 |
| Titre | Modifier l'accord |
| Mode | Modification |
| Ordre des champs | Nom, Contact, Email, Téléphone, Ville, Pays, Statut, Valeur estimée, Conditions |
| Sections | Informations de l'accord, Conditions commerciales |
| Boutons | Annuler, Enregistrer |
| Comportement après soumission | Rechargement de la fiche, message de succès, fermeture de la modale |
| Comportement après annulation | Fermeture de la modale sans modification |
| Gestion des modifications non enregistrées | Alerte si l'utilisateur tente de quitter sans enregistrer |

**F — Tableaux et listes**

**Tableau : Historique des paiements**

| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `saas_invoices`, filtrée par agreement_id |
| Colonnes | Date, Montant, Statut |
| Ordre | Date décroissante |
| Libellés | Date, Montant, Statut |
| Formats | Date : JJ/MM/AAAA, Montant : MAD avec 2 décimales, Statut : badge coloré |
| Largeurs relatives | Date 30%, Montant 30%, Statut 40% |
| Tri initial | Date décroissante |
| Colonnes triables | Date, Montant, Statut |
| Recherche | Non |
| Champs recherchables | Non applicable |
| Filtres | Non |
| Valeurs des filtres | Non applicable |
| Pagination | Non |
| Nombre de lignes par page | Non applicable |
| Sélection individuelle | Non |
| Sélection multiple | Non |
| Actions groupées | Non |
| Actions de ligne | Non |
| Export | Non |
| Impression | Non |
| État vide | « Aucun paiement enregistré » |
| État de chargement | Squelette de tableau |
| État d'erreur | « Erreur lors du chargement de l'historique des paiements » |
| Comportement mobile | Tableau empilé en cartes, chaque ligne devient une carte |

**G — Modales et panneaux latéraux**

**Modale : Modifier un accord**

| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SA1-005-MODAL-001 |
| Déclencheur | Bouton « Modifier » |
| Titre | Modifier l'accord |
| Dimensions relatives | 600px de large sur desktop, plein écran sur mobile |
| Contenu | Formulaire avec nom, contact, email, téléphone, ville, pays, statut, valeur |
| Champs | Voir section E |
| Texte d'aide | « Modifiez les informations de l'accord » |
| Boutons | Annuler (secondaire, gauche), Enregistrer (primaire, droite) |
| Position des boutons | Bas de la modale, alignés à droite |
| Validation | Côté client (champs requis) et côté serveur (validation des données) |
| Confirmation | Oui, avant modification si le montant > 0 |
| Annulation | Fermeture de la modale sans modification |
| Fermeture | Clic sur [X] ou touche Échap |
| Échap | Ferme la modale |
| Gestion du focus | Focus sur le premier champ (Nom) à l'ouverture |
| Modifications non enregistrées | Alerte si l'utilisateur tente de fermer sans enregistrer |
| Résultat | Accord mis à jour, fiche rechargée |
| Erreurs | Affichage en rouge sous le champ concerné |
| Wireframe desktop : | Voir section B |
| Wireframe mobile : | Voir section B |

**H — Navigation et interactions**

| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Modifier » | Ouverture de la modale de modification | Modale affichée avec les données actuelles | Même page (modale) |
| Clic sur « Supprimer » | Ouverture de la modale de confirmation de suppression | Modal de confirmation affichée | Même page (modale) |
| Clic sur « Confirmer suppression » | Suppression de l'accord | Accord supprimé, retour à la liste des accords | `/platform/agreements` |
| Clic sur « Annuler » (modale modification) | Fermeture de la modale | Modale fermée sans modification | Même page |
| Clic sur « Enregistrer » (modale modification) | Validation du formulaire, mise à jour de l'accord | Accord mis à jour, fiche rechargée | Même page |
| Clic sur « Retour » | Retour à la liste des accords | Retour à la liste des accords | `/platform/agreements` |

**I — États et erreurs**

| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette de fiche, squelette de tableau des paiements | Aucune |
| Rechargement | Même que chargement initial | Aucune |
| Donnée inexistante | « L'accord demandé n'existe pas » | Bouton « Retour à la liste » |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Erreur serveur | « Erreur serveur. Veuillez contacter l'administrateur. » | Bouton « Réessayer » |
| Session expirée | Redirection vers `/auth/login` | Connexion requise |
| Permission insuffisante | Redirection vers `/school/dashboard?error=forbidden` | Message d'erreur |
| Module désactivé | Non applicable (accès réservé au Super Admin) | Non applicable |
| Validation invalide | Message d'erreur en rouge sous le champ | Corriger le champ |
| Conflit de modification | « Cette donnée a été modifiée par un autre utilisateur » | Recharger la page |
| Traitement en cours | Spinner de chargement | Aucune action possible pendant le traitement |
| Succès | Message vert « Accord modifié » | Bouton « OK » pour fermer |
| Indisponibilité temporaire | « Service temporairement indisponible » | Bouton « Réessayer plus tard » |

**J — Données, sécurité et permissions**

| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `saas_agreements` |
| Relations | Aucune relation directe avec d'autres tables (accords indépendants) |
| Données visibles | Toutes les données de l'accord (nom, contact, email, téléphone, ville, pays, statut, valeur, dates) |
| Données modifiables | Tous les champs sauf l'identifiant et la date de création |
| Permissions de lecture | `platform.agreements.read` |
| Permissions de création | `platform.agreements.create` |
| Permissions de modification | `platform.agreements.update` |
| Permissions d'annulation | `platform.agreements.delete` |
| Permissions d'export | Non applicable |
| Permissions par champ sensible | amount_cents : modification réservée au Super Admin ; status : modification réservée au Super Admin |
| Règles de confidentialité | Les données des accords sont confidentielles, accessibles uniquement au Super Admin |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de `is_platform_admin()`, vérification que l'accord existe, validation des données d'entrée |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'saas', action_code 'SAAS_AGREEMENT_UPDATED'/'SAAS_AGREEMENT_DELETED', entité 'saas_agreement' |

**K — Tests d'acceptation**

| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Super Admin connecté, accord existe | Accès à `/platform/agreements/[id]` | Fiche accord s'affiche avec toutes les données | Fiche affichée avec nom, contact, email, téléphone, ville, pays, statut, valeur, dates | Capture d'écran de la fiche | PASS si l'accord s'affiche correctement | FAIL si erreur 403/404 |
| K2 | Modification de l'accord | Super Admin connecté | Clic sur « Modifier », changement de statut, clic « Enregistrer » | Accord modifié, fiche rechargée | Statut modifié dans la fiche, message « Accord modifié » | Capture d'écran de la modification | PASS si le statut est modifié | FAIL si erreur de validation |
| K3 | Suppression de l'accord | Super Admin connecté | Clic sur « Supprimer », clic sur « Confirmer suppression » | Accord supprimé, retour à la liste | Accord absent de la liste, message « Accord supprimé » | Capture d'écran de la suppression | PASS si l'accord n'apparaît plus dans la liste | FAIL si l'accord est toujours présent |
| K4 | Accès interdit (non-Super Admin) | Utilisateur avec rôle owner | Accès direct à `/platform/agreements/[id]` | Redirection avec message d'erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### Espace Super Admin Interface 2 (`/platform/schools`)
| BP-SA1-006 | Liste des abonnements | `/platform/subscriptions` | super_admin | GOV | GOV-EST-01 | Dashboard → Abonnements |
| BP-SA1-007 | Fiche abonnement | `/platform/subscriptions/[id]` | super_admin | GOV | GOV-EST-01 | Abonnements → Fiche |

#### BP-SA1-007 — Fiche abonnement (détaillé)

**A — Identité et mission**
- Identifiant : BP-SA1-007
- Nom exact : Fiche abonnement
- Route cible : `/platform/subscriptions/[id]`
- Route existante : Non (à créer)
- Espace : Super Admin Interface 1
- Pôle : GOV (Gouvernance et administration)
- Module : GOV-EST (Structure établissement)
- Sous-modules : GOV-EST-01 (Fiche école et identité visuelle)
- Rôles autorisés : super_admin
- Objectif : Voir et gérer les détails d'un abonnement spécifique.
- Prérequis : Utilisateur authentifié, rôle super_admin, abonnement existe.
- Point d'entrée : Clic sur une ligne du tableau des abonnements.
- Point de sortie : Retour à la liste des abonnements.
- Sources : Table `saas_subscriptions`.
- Statut de spécification : DÉTAILLÉ.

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

**C — Composition exacte**

| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom produit + année scolaire + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu Super Admin Interface 1 | Gauche | Toujours | Rôle super_admin |
| C3 | Titre de page | « Fiche abonnement » | Haut, sous barre supérieure | Toujours | — |
| C4 | Sous-titre | « Détails de l'abonnement » | Sous le titre | Toujours | — |
| C5 | Fil d'Ariane | Abonnements > École Alpha | Sous le sous-titre | Toujours | — |
| C6 | Fiche d'identité | École, contact, email, téléphone, ville, pays, statut, valeur, dates | Haut gauche | Toujours | Rôle super_admin |
| C7 | Boutons d'action | Modifier, Renouveler, Supprimer | Haut droite | Toujours | Rôle super_admin |
| C9 | Historique des paiements | Liste des paiements avec dates et montants | Bas gauche | Toujours | Rôle super_admin |
| C10 | Bouton Retour | Retour à la liste | Bas gauche | Toujours | Rôle super_admin |

**D — Boutons et actions**

| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Modifier | Éditer | Haut droite | Bouton secondaire | super_admin | platform.subscriptions.update | Toujours | Abonnement existe | Ouvre le formulaire de modification | Modal | Données de l'abonnement | Oui | Accord modifié | « Accord modifié » | « Échec de la modification » | UPDATE sur saas_subscriptions | Notification au commercial | audit_logs (SAAS_SUBSCRIPTION_UPDATED) | Redirection avec erreur |
| D2 | Renouveler | Refresh | Haut droite | Bouton primaire | super_admin | platform.subscriptions.update | Toujours | Abonnement existe | Renouvelle l'abonnement pour une nouvelle période | `/platform/subscriptions/[id]/renew` | ID de l'abonnement | Oui | Abonnement renouvelé | « Abonnement renouvelé » | « Échec du renouvellement » | UPDATE sur saas_subscriptions | Notification au propriétaire | audit_logs (SAAS_SUBSCRIPTION_RENEWED) | Redirection avec erreur |
| D3 | Supprimer | Corbeille | Haut droite | Bouton secondaire rouge | super_admin | platform.subscriptions.delete | Toujours | Abonnement existe | Supprime l'abonnement | Modal de confirmation | ID de l'abonnement | Oui | Abonnement supprimé | « Abonnement supprimé » | « Échec de la suppression » | DELETE sur saas_subscriptions | Notification au commercial | audit_logs (SAAS_SUBSCRIPTION_DELETED) | Redirection avec erreur |

**E — Formulaires**

**Formulaire : Modifier un abonnement**

| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SA1-007-FORM-001 |
| Titre | Modifier l'abonnement |
| Mode | Modification |
| Ordre des champs | École, Plan, Date début, Date fin, Montant, Statut |
| Sections | Informations de l'abonnement, Informations commerciales |
| Boutons | Annuler, Enregistrer |
| Comportement après soumission | Rechargement de la fiche, message de succès, fermeture de la modale |
| Comportement après annulation | Fermeture de la modale sans modification |
| Gestion des modifications non enregistrées | Alerte si l'utilisateur tente de quitter sans enregistrer |

**Champs du formulaire :**

| ID | Nom technique | Libellé | Type | Position | Valeur initiale | Placeholder | Obligatoire | Lecture seule | Format | Longueur min | Longueur max | Valeurs autorisées | Source des options | Règles de dépendance | Validation | Unicité | Normalisation | Message d'erreur | Lecture si | Modification si | Persistance attendue |
|----|---------------|---------|------|----------|-----------------|-------------|-------------|---------------|--------|--------------|--------------|-------------------|-------------------|---------------------|------------|---------|-------------|----------------|------------|-----------------|---------------------|
| E1 | school_id | Établissement * | Select | 1 | Valeur actuelle | « Sélectionner un établissement » | Oui | Non | UUID | — | — | Établissements existants | Table schools | — | Doit exister et être actif | Non | Trim | « Établissement invalide » | Toujours | Toujours | UPDATE sur saas_subscriptions.school_id |
| E2 | agreement_name | Accord * | Input texte | 2 | Valeur actuelle | « Nom de l'accord » | Oui | Non | Texte | 3 | 200 | — | — | — | Caractères alphanumériques et espaces | Non | Trim | « Nom d'accord invalide » | Toujours | Toujours | UPDATE sur saas_agreements.name |
| E3 | start_date | Date début * | Input date | 3 | Valeur actuelle | « Date début » | Oui | Non | Date | — | — | Date valide | — | Doit être <= date fin | Doit être une date valide | Non | Format JJ/MM/AAAA | « Date début invalide » | Toujours | Toujours | INSERT sur saas_agreements.start_date |
| E4 | end_date | Date fin | Input date | 4 | Valeur actuelle | « Date fin » | Non | Non | Date | — | — | Date valide | — | Doit être >= date début | Doit être une date valide | Non | Format JJ/MM/AAAA | « Date fin invalide » | Toujours | Toujours | INSERT sur saas_agreements.end_date |
| E5 | amount_cents | Montant | Input numérique | 5 | Valeur actuelle | « Montant en MAD » | Oui | Non | Décimal (MAD) | 0 | 9999999.99 | — | — | — | Nombre positif ou nul | Non | Arrondi 2 décimales | « Montant invalide » | Toujours | Toujours | UPDATE sur saas_subscriptions.amount_cents |
| E6 | status | Statut * | Select | 7 | Valeur actuelle | « Sélectionner » | Oui | Non | Énuméré | — | — | actif, suspendu, annulé | Statique | — | Valeur valide dans la liste | Non | Lowercase | « Statut invalide » | Toujours | Toujours | UPDATE sur saas_subscriptions.status |

**F — Tableaux et listes**

**Tableau : Historique des paiements**

| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `saas_invoices`, filtrée par agreement_id |
| Colonnes | Date, Montant, Statut |
| Ordre | Date décroissante |
| Libellés | Date, Montant, Statut |
| Formats | Date : JJ/MM/AAAA, Montant : MAD avec 2 décimales, Statut : badge coloré |
| Largeurs relatives | Date 40%, Montant 35%, Statut 30% |
| Tri initial | Date décroissante |
| Colonnes triables | Date, Montant, Statut |
| Recherche | Non |
| Champs recherchables | Non applicable |
| Filtres | Non |
| Valeurs des filtres | Non applicable |
| Pagination | Non |
| Nombre de lignes par page | Non applicable |
| Sélection individuelle | Non |
| Sélection multiple | Non |
| Actions groupées | Non |
| Actions de ligne | Non |
| Export | Non |
| Impression | Non |
| État vide | « Aucun paiement enregistré » |
| État de chargement | Squelette de tableau |
| État d'erreur | « Erreur lors du chargement de l'historique des paiements » |
| Comportement mobile | Tableau empilé en cartes, chaque ligne devient une carte |

**G — Modales et panneaux latéraux**

**Modale : Modifier un abonnement**

| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SA1-007-MODAL-001 |
| Déclencheur | Bouton « Modifier » |
| Titre | Modifier l'abonnement |
| Dimensions relatives | 600px de large sur desktop, plein écran sur mobile |
| Contenu | Formulaire E1-E6 |
| Champs | Voir section E |
| Texte d'aide | « Modifiez les informations de l'abonnement » |
| Boutons | Annuler (secondaire, gauche), Enregistrer (primaire, droite) |
| Position des boutons | Bas de la modale, alignés à droite |
| Validation | Côté client (champs requis) et côté serveur (validation des données) |
| Confirmation | Oui, avant modification si le montant > 0 |
| Annulation | Fermeture de la modale sans modification |
| Fermeture | Clic sur [X] ou touche Échap |
| Échap | Ferme la modale |
| Gestion du focus | Focus sur le premier champ (Nom établissement) à l'ouverture |
| Modifications non enregistrées | Alerte si l'utilisateur tente de fermer sans enregistrer |
| Résultat | Abonnement mis à jour, fiche rechargée |
| Erreurs | Affichage en rouge sous le champ concerné |
| Wireframe desktop : | Voir section B |
| Wireframe mobile : | Voir section B |

**H — Navigation et interactions**

| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Modifier » | Ouverture de la modale de modification | Modale affichée avec les données actuelles | Même page (modale) |
| Clic sur « Renouveler » | Ouverture du formulaire de renouvellement | Abonnement renouvelé pour une nouvelle période | `/platform/subscriptions/[id]/renew` |
| Clic sur « Supprimer » | Ouverture de la modale de confirmation de suppression | Modal de confirmation affichée | Même page (modale) |
| Clic sur « Confirmer suppression » | Suppression de l'abonnement | Abonnement supprimé, retour à la liste des abonnements | `/platform/subscriptions` |
| Clic sur « Annuler » (modale modification) | Fermeture de la modale | Modale fermée sans modification | Même page |
| Clic sur « Enregistrer » (modale modification) | Validation du formulaire, mise à jour de l'abonnement | Abonnement mis à jour, fiche rechargée | Même page |
| Clic sur « Retour » | Retour à la liste des abonnements | Retour à la liste des abonnements | `/platform/subscriptions` |

**I — États et erreurs**

| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette de fiche, squelette de tableau des paiements | Aucune |
| Rechargement | Même que chargement initial | Aucune |
| Donnée inexistante | « L'abonnement demandé n'existe pas » | Bouton « Retour à la liste » |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Erreur serveur | « Erreur serveur. Veuillez contacter l'administrateur. » | Bouton « Réessayer » |
| Session expirée | Redirection vers `/auth/login` | Connexion requise |
| Permission insuffisante | Redirection vers `/school/dashboard?error=forbidden` | Message d'erreur |
| Module désactivé | Non applicable (accès réservé au Super Admin) | Non applicable |
| Validation invalide | Message d'erreur en rouge sous le champ | Corriger le champ |
| Conflit de modification | « Cette donnée a été modifiée par un autre utilisateur » | Recharger la page |
| Traitement en cours | Spinner de chargement | Aucune action possible pendant le traitement |
| Succès | Message vert « Abonnement modifié » | Bouton « OK » pour fermer |
| Indisponibilité temporaire | « Service temporairement indisponible » | Bouton « Réessayer plus tard » |

**J — Données, sécurité et permissions**

| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `saas_subscriptions` |
| Relations | Aucune relation directe avec d'autres tables (abonnements indépendants) |
| Données visibles | Tous les abonnements de la plateforme (Super Admin) |
| Données modifiables | Tous les champs des abonnements |
| Permissions de lecture | `platform.subscriptions.read` |
| Permissions de création | `platform.subscriptions.create` |
| Permissions de modification | `platform.subscriptions.update` |
| Permissions d'annulation | `platform.subscriptions.delete` |
| Permissions d'archivage | Non applicable |
| Permissions d'export | `platform.subscriptions.export` |
| Permissions par champ sensible | amount_cents : modification réservée au Super Admin ; status : modification réservée au Super Admin |
| Règles de confidentialité | Les données des abonnements sont confidentielles, accessibles uniquement au Super Admin |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de `is_platform_admin()`, validation des données d'entrée |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'saas', action_code 'SAAS_SUBSCRIPTION_UPDATED'/'SAAS_SUBSCRIPTION_DELETED', entité 'saas_subscription' |

**K — Tests d'acceptation**

| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Super Admin connecté, abonnement existe | Accès à `/platform/subscriptions/[id]` | Fiche abonnement s'affiche avec toutes les données | Fiche affichée avec nom, contact, email, téléphone, ville, pays, statut, valeur, dates | Capture d'écran de la fiche | PASS si l'abonnement s'affiche correctement | FAIL si erreur 403/404 |
| K2 | Modification de l'abonnement | Super Admin connecté | Clic sur « Modifier », changement de statut, clic « Enregistrer » | Abonnement modifié, fiche rechargée | Statut modifié dans la fiche, message « Abonnement modifié » | Capture d'écran de la modification | PASS si le statut est modifié | FAIL si erreur de validation |
| K3 | Suppression de l'abonnement | Super Admin connecté | Clic sur « Supprimer », clic sur « Confirmer suppression » | Abonnement supprimé, retour à la liste | Abonnement absent de la liste, message « Abonnement supprimé » | Capture d'écran de la suppression | PASS si l'abonnement n'apparaît plus dans la liste | FAIL si l'abonnement est toujours présent |
| K4 | Accès interdit (non-Super Admin) | Utilisateur avec rôle owner | Accès direct à `/platform/subscriptions/[id]` | Redirection avec message d'erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### Espace Super Admin Interface 2 (`/platform/schools`)

**A — Identité et mission**
- Identifiant : BP-SA1-006
- Nom exact : Liste des abonnements
- Route cible : `/platform/subscriptions`
- Route existante : Non (à créer)
- Espace : Super Admin Interface 1
- Pôle : GOV (Gouvernance et administration)
- Module : GOV-EST (Structure établissement)
- Sous-modules : GOV-EST-01 (Fiche école et identité visuelle)
- Rôles autorisés : super_admin
- Objectif : Liste et gestion des abonnements SaaS actifs, expirés et suspendus.
- Prérequis : Utilisateur authentifié, rôle super_admin.
- Point d'entrée : Menu latéral Super Admin > Abonnements.
- Point de sortie : Retour au tableau de bord ou fiche d'un abonnement.
- Sources : Table `saas_subscriptions`.
- Statut de spécification : DÉTAILLÉ.

**B — Wireframes**

*Wireframe desktop :*
```
+--------------------------------------------------------------+
| Logo | Super Admin | Année | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU SAAS        | Abonnements                               |
|                  |                                           |
| Dashboard        | [Abonnements: 38] [Actifs: 32]            |
| Prospects        | [Expirés: 4] [Suspendus: 2]               |
| Accords          |                                           |
| Facturation      | [Rechercher un abonnement: __________]    |
| Encaissements    | [Statut: Tous v] [Période: Tous v]        |
| Offres           |                                           |
| Support          | [Exporter CSV]                            |
| Paramètres       |                                           |
|                  |-------------------------------------------|
|                  | Date | École | Plan | Date début | Date fin |
|                  |      |       |      | Montant    | Statut   |
|                  |-------------------------------------------|
|                  | 01/09 | École A | Standard | 01/09/2026 | 01/09/2027 |
|                  |      |       |      | 12 000 MAD | Actif    |
|                  | ...                                          |
|                  |-------------------------------------------|
|                  | Résultats                  < 1 2 3 >     |
+--------------------------------------------------------------+
```

**C — Composition exacte**

| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom produit + année scolaire + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu Super Admin Interface 1 | Gauche | Toujours | Rôle super_admin |
| C3 | Titre de page | « Abonnements » | Haut, sous barre supérieure | Toujours | — |
| C4 | Sous-titre | « Gestion des abonnements SaaS » | Sous le titre | Toujours | — |
| C5 | Fil d'Ariane | Abonnements | Sous le sous-titre | Toujours | — |
| C6 | Cartes KPI | 4 cartes (Abonnements actifs, Renouvellements, À renouveler, Valeur totale) | Sous le fil d'Ariane | Toujours | Rôle super_admin |
| C7 | Barre de filtres | Recherche, Statut, Période | Sous les KPI | Toujours | Rôle super_admin |
| C8 | Bouton action | « Créer un abonnement » | Haut droite | Toujours | Rôle super_admin |
| C9 | Bouton action | « Exporter CSV » | Haut droite | Toujours | Rôle super_admin |
| C10 | Tableau | Liste des abonnements | Centre | Toujours | Rôle super_admin |
| C11 | Pagination | < 1 2 3 > | Sous le tableau | Toujours | Rôle super_admin |

**D — Boutons et actions**

| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Créer un abonnement | Plus | Haut droite | Bouton primaire | super_admin | platform.subscriptions.create | Toujours | Abonnement actif | Ouvre le formulaire de création d'abonnement | `/platform/subscriptions/create` | Aucune | Oui | Abonnement créé | « Abonnement créé » | « Échec de la création » | INSERT sur saas_subscriptions | Notification au commercial | audit_logs (SAAS_SUBSCRIPTION_CREATED) | Redirection avec erreur |
| D2 | Exporter CSV | Download | Haut droite | Bouton secondaire | super_admin | platform.subscriptions.export | Toujours | Données présentes | Téléchargement CSV des abonnements filtrés | Téléchargement navigateur | Filtres appliqués | Non | Fichier CSV généré | « Export terminé » | « Échec de l'export » | Aucune | Non | audit_logs (SAAS_SUBSCRIPTION_EXPORTED) | Redirection avec erreur |
| D3 | Voir fiche abonnement | Voir | Ligne du tableau | Lien | super_admin | platform.subscriptions.read | Toujours | Abonnement actif | Ouverture de la fiche détaillée de l'abonnement | `/platform/subscriptions/[id]` | ID de l'abonnement | Non | Affichage des détails | — | — | Aucune | Non | audit_logs (SAAS_SUBSCRIPTION_VIEWED) | Redirection avec erreur |

**E — Formulaires**

**Formulaire : Créer un abonnement**

| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SA1-006-FORM-001 |
| Titre | Créer un abonnement |
| Mode | Création |
| Ordre des champs | École, Plan, Date début, Date fin, Montant, Statut |
| Sections | Informations de l'abonnement, Informations commerciales |
| Boutons | Annuler, Créer |
| Comportement après soumission | Rechargement du tableau, message de succès, fermeture de la modale |
| Comportement après annulation | Fermeture de la modale sans modification |
| Gestion des modifications non enregistrées | Alerte si l'utilisateur tente de quitter sans enregistrer |

**Champs du formulaire :**

| ID | Nom technique | Libellé | Type | Position | Valeur initiale | Placeholder | Obligatoire | Lecture seule | Format | Longueur min | Longueur max | Valeurs autorisées | Source des options | Règles de dépendance | Validation | Unicité | Normalisation | Message d'erreur | Lecture si | Modification si | Persistance attendue |
|----|---------------|---------|------|----------|-----------------|-------------|-------------|---------------|--------|--------------|--------------|-------------------|-------------------|---------------------|------------|---------|-------------|----------------|------------|-----------------|---------------------|
| E1 | school_id | Établissement * | Select | 1 | Vide | « Sélectionner un établissement » | Oui | Non | UUID | — | — | Établissements existants | Table schools | — | Doit exister et être actif | Non | Trim | « Établissement invalide » | Toujours | Toujours | INSERT sur saas_subscriptions.school_id |
| E2 | agreement_name | Accord * | Input texte | 2 | Vide | « Nom de l'accord » | Oui | Non | Texte | 3 | 200 | — | — | — | Caractères alphanumériques et espaces | Non | Trim | « Nom d'accord invalide » | Toujours | Toujours | INSERT sur saas_agreements.name |
| E3 | start_date | Date début * | Input date | 3 | Date du jour | « Date début » | Oui | Non | Date | — | — | Date valide | — | Doit être <= date fin | Doit être une date valide | Non | Format JJ/MM/AAAA | « Date début invalide » | Toujours | Toujours | INSERT sur saas_agreements.start_date |
| E4 | end_date | Date fin | Input date | 4 | Vide | « Date fin » | Non | Non | Date | — | — | Date valide | — | Doit être >= date début | Doit être une date valide | Non | Format JJ/MM/AAAA | « Date fin invalide » | Toujours | Toujours | INSERT sur saas_agreements.end_date |
| E5 | amount_cents | Montant | Input numérique | 5 | Vide | « Montant en MAD » | Oui | Non | Décimal (MAD) | 0 | 9999999.99 | — | — | — | Nombre positif ou nul | Non | Arrondi 2 décimales | « Montant invalide » | Toujours | Toujours | INSERT sur saas_agreements.amount_cents |
| E6 | status | Statut * | Select | 7 | « actif » | « Sélectionner » | Oui | Non | Énuméré | — | — | actif, suspendu, annulé | Statique | — | Valeur valide dans la liste | Non | Lowercase | « Statut invalide » | Toujours | Toujours | INSERT sur saas_agreements.status |

**F — Tableaux et listes**

**Tableau : Liste des abonnements**

| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `saas_subscriptions`, filtrée par établissement et statut |
| Colonnes | Date, École, Plan, Date début, Date fin, Montant, Statut, Actions |
| Ordre | Date décroissante |
| Libellés | Date, École, Plan, Date début, Date fin, Montant, Statut, Actions |
| Formats | Date : JJ/MM/AAAA, École : texte, Plan : texte, Date début/fin : JJ/MM/AAAA, Montant : MAD avec 2 décimales, Statut : badge coloré |
| Largeurs relatives | Date 12%, École 20%, Plan 15%, Date début 12%, Date fin 12%, Montant 15%, Statut 10%, Actions 8% |
| Tri initial | Date début décroissante |
| Colonnes triables | Date, École, Plan, Date début, Date fin, Montant, Statut |
| Recherche | Champ « Rechercher un abonnement » |
| Champs recherchables | Nom de l'accord, nom de l'école |
| Filtres | Statut, Période |
| Valeurs des filtres | Tous les statuts, Toutes les périodes |
| Pagination | Oui, 20 lignes par page |
| Nombre de lignes par page | 20 (configurable : 20, 50, 100) |
| Sélection individuelle | Non |
| Sélection multiple | Non |
| Actions groupées | Non |
| Actions de ligne | Voir fiche (icône œil) |
| Export | CSV, avec filtres appliqués |
| Impression | Oui, format A4 portrait |
| État vide | « Aucun abonnement enregistré » |
| État de chargement | Squelette de tableau |
| État d'erreur | « Erreur lors du chargement des abonnements » |
| Comportement mobile | Tableau empilé en cartes, chaque ligne devient une carte avec les champs empilés verticalement |

**G — Modales et panneaux latéraux**

**Modale : Créer un abonnement**

| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SA1-006-MODAL-001 |
| Déclencheur | Bouton « Créer un abonnement » |
| Titre | Créer un abonnement |
| Dimensions relatives | 600px de large sur desktop, plein écran sur mobile |
| Contenu | Formulaire E1-E8 |
| Champs | Voir section E |
| Texte d'aide | « Renseignez les informations de l'abonnement » |
| Boutons | Annuler (secondaire, gauche), Créer (primaire, droite) |
| Position des boutons | Bas de la modale, alignés à droite |
| Validation | Côté client (champs requis) et côté serveur (validation des données) |
| Confirmation | Oui, avant création si le montant > 0 |
| Annulation | Fermeture de la modale sans modification |
| Fermeture | Clic sur [X] ou touche Échap |
| Échap | Ferme la modale |
| Gestion du focus | Focus sur le premier champ (Nom établissement) à l'ouverture |
| Modifications non enregistrées | Alerte si l'utilisateur tente de fermer sans enregistrer |
| Résultat | Abonnement créé, tableau rechargé |
| Erreurs | Affichage en rouge sous le champ concerné |
| Wireframe desktop : | Voir section B |
| Wireframe mobile : | Voir section B |

**H — Navigation et interactions**

| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Créer un abonnement » | Ouverture de la modale de création | Modale affichée avec formulaire vide | Même page (modale) |
| Sélection d'un statut | Filtrage du tableau | Tableau mis à jour avec les abonnements du statut sélectionné | Même page |
| Sélection d'une période | Filtrage du tableau | Tableau mis à jour avec les abonnements de la période | Même page |
| Clic sur « Exporter CSV » | Génération du CSV avec filtres appliqués | Téléchargement du fichier CSV | Téléchargement navigateur |
| Clic sur « Voir fiche » (ligne abonnement) | Ouverture de la fiche détaillée | Fiche de l'abonnement | `/platform/subscriptions/[id]` |
| Clic sur pagination | Chargement de la page suivante | Tableau mis à jour | Même page |

**I — États et erreurs**

| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette de tableau, cartes KPI vides | Aucune |
| Rechargement | Même que chargement initial | Aucune |
| Aucune donnée | « Aucun abonnement enregistré » | Bouton « Créer un abonnement » visible |
| Aucun résultat de recherche | « Aucun résultat trouvé » | Bouton « Réinitialiser les filtres » |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Erreur serveur | « Erreur serveur. Veuillez contacter l'administrateur. » | Bouton « Réessayer » |
| Session expirée | Redirection vers `/auth/login` | Connexion requise |
| Permission insuffisante | Redirection vers `/school/dashboard?error=forbidden` | Message d'erreur |
| Module désactivé | Non applicable (accès réservé au Super Admin) | Non applicable |
| Donnée inexistante | « L'abonnement demandé n'existe pas » | Bouton « Retour » |
| Donnée archivée | « Cette donnée est archivée » | Lecture seule |
| Donnée verrouillée | « Cette donnée est verrouillée par un autre utilisateur » | Lecture seule |
| Validation invalide | Message d'erreur en rouge sous le champ | Corriger le champ |
| Doublon | « Cet abonnement existe déjà » | Corriger les données |
| Conflit de modification | « Cette donnée a été modifiée par un autre utilisateur » | Recharger la page |
| Traitement en cours | Spinner de chargement | Aucune action possible pendant le traitement |
| Succès | Message vert « Abonnement créé » | Bouton « OK » pour fermer |
| Échec partiel | « Certains abonnements n'ont pas pu être créés » | Liste des échecs |
| Indisponibilité temporaire | « Service temporairement indisponible » | Bouton « Réessayer plus tard » |

**J — Données, sécurité et permissions**

| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `saas_subscriptions` |
| Relations | Aucune relation directe avec d'autres tables (abonnements indépendants) |
| Données visibles | Tous les abonnements de la plateforme (Super Admin) |
| Données modifiables | Tous les champs des abonnements |
| Permissions de lecture | `platform.subscriptions.read` |
| Permissions de création | `platform.subscriptions.create` |
| Permissions de modification | `platform.subscriptions.update` |
| Permissions de validation | Non applicable |
| Permissions d'annulation | `platform.subscriptions.delete` |
| Permissions d'archivage | Non applicable |
| Permissions d'export | `platform.subscriptions.export` |
| Permissions par champ sensible | amount_cents : modification réservée au Super Admin ; status : modification réservée au Super Admin |
| Règles de confidentialité | Les données des abonnements sont confidentielles, accessibles uniquement au Super Admin |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de `is_platform_admin()`, validation des données d'entrée |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'saas', action_code 'SAAS_SUBSCRIPTION_CREATED'/'SAAS_SUBSCRIPTION_UPDATED'/'SAAS_SUBSCRIPTION_DELETED', entité 'saas_subscription' |

**K — Tests d'acceptation**

| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Super Admin connecté | Accès à `/platform/subscriptions` | Tableau des abonnements s'affiche | Tableau affiché avec les abonnements, KPI, filtres | Capture d'écran du tableau | PASS si le tableau s'affiche correctement | FAIL si erreur 403/404 |
| K2 | Création d'abonnement | Super Admin connecté | Clic sur « Créer un abonnement », remplissage, clic « Créer » | Abonnement créé, apparaît dans le tableau | Nouvelle ligne dans le tableau, message « Abonnement créé » | Capture d'écran de la création | PASS si l'abonnement apparaît dans le tableau | FAIL si erreur de validation |
| K3 | Export CSV | Super Admin connecté | Clic sur « Exporter CSV » | Fichier CSV téléchargé | Fichier CSV avec les colonnes et données filtrées | Fichier CSV téléchargé | PASS si le fichier contient les données filtrées | FAIL si fichier vide ou mauvaises données |
| K4 | Accès interdit (non-Super Admin) | Utilisateur avec rôle owner | Accès direct à `/platform/subscriptions` | Redirection avec message d'erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### Espace Super Admin Interface 2 (`/platform/schools`)
| BP-SA1-007 | Fiche abonnement | `/platform/subscriptions/[id]` | super_admin | GOV | GOV-EST-01 | Abonnements → Fiche |
| BP-SA1-008 | Liste des factures SaaS | `/platform/invoices` | super_admin | FIN | FIN-INV-01 | Dashboard → Factures |

#### BP-SA1-008 — Liste des factures SaaS (détaillé)

**A — Identité et mission**
- Identifiant : BP-SA1-008
- Nom exact : Liste des factures SaaS
- Route cible : `/platform/invoices`
- Route existante : Non (à créer)
- Espace : Super Admin Interface 1
- Pôle : FIN (Finance scolaire et comptabilité)
- Module : FIN-INV (Facturation scolaire)
- Sous-modules : FIN-INV-01 (Factures par élève)
- Rôles autorisés : super_admin
- Objectif : Liste et gestion des factures SaaS émises aux établissements.
- Prérequis : Utilisateur authentifié, rôle super_admin.
- Point d'entrée : Menu latéral Super Admin > Facturation.
- Point de sortie : Retour au tableau de bord ou fiche d'une facture.
- Sources : Table `saas_invoices`.
- Statut de spécification : DÉTAILLÉ.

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

**C — Composition exacte**

| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom produit + année scolaire + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu Super Admin Interface 1 | Gauche | Toujours | Rôle super_admin |
| C3 | Titre de page | « Factures SaaS » | Haut, sous barre supérieure | Toujours | — |
| C4 | Sous-titre | « Gestion des factures SaaS » | Sous le titre | Toujours | — |
| C5 | Fil d'Ariane | Factures SaaS | Sous le sous-titre | Toujours | — |
| C6 | Cartes KPI | 4 cartes (Factures totales, Payées, Impayées, Valeur totale) | Sous le fil d'Ariane | Toujours | Rôle super_admin |
| C7 | Barre de filtres | Recherche, Statut, Période | Sous les KPI | Toujours | Rôle super_admin |
| C8 | Bouton action | « Créer une facture » | Haut droite | Toujours | Rôle super_admin |
| C9 | Bouton action | « Exporter CSV » | Haut droite | Toujours | Rôle super_admin |
| C10 | Tableau | Liste des factures SaaS | Centre | Toujours | Rôle super_admin |
| C11 | Pagination | < 1 2 3 > | Sous le tableau | Toujours | Rôle super_admin |

**D — Boutons et actions**

| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Créer une facture | Plus | Haut droite | Bouton primaire | super_admin | platform.invoices.create | Toujours | Abonnement actif | Ouvre le formulaire de création de facture | `/platform/invoices/create` | Aucune | Oui | Facture créée | « Facture créée » | « Échec de la création » | INSERT sur saas_invoices | Notification au propriétaire | audit_logs (SAAS_INVOICE_CREATED) | Redirection avec erreur |
| D2 | Exporter CSV | Download | Haut droite | Bouton secondaire | super_admin | platform.invoices.export | Toujours | Données présentes | Téléchargement CSV des factures filtrées | Téléchargement navigateur | Filtres appliqués | Non | Fichier CSV généré | « Export terminé » | « Échec de l'export » | Aucune | Non | audit_logs (SAAS_INVOICE_EXPORTED) | Redirection avec erreur |
| D3 | Voir fiche facture | Voir | Ligne du tableau | Lien | super_admin | platform.invoices.read | Toujours | Abonnement actif | Ouverture de la fiche détaillée de la facture | `/platform/invoices/[id]` | ID de la facture | Non | Affichage des détails | — | — | Aucune | Non | audit_logs (SAAS_INVOICE_VIEWED) | Redirection avec erreur |

**E — Formulaires**

**Formulaire : Créer une facture SaaS**

| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SA1-008-FORM-001 |
| Titre | Créer une facture |
| Mode | Création |
| Ordre des champs | Établissement, Plan, Date début, Date fin, Montant, Statut |
| Sections | Informations de l'abonnement, Informations financières |
| Boutons | Annuler, Créer |
| Comportement après soumission | Rechargement du tableau, message de succès, fermeture de la modale |
| Comportement après annulation | Fermeture de la modale sans modification |
| Gestion des modifications non enregistrées | Alerte si l'utilisateur tente de quitter sans enregistrer |

**Champs du formulaire :**

| ID | Nom technique | Libellé | Type | Position | Valeur initiale | Placeholder | Obligatoire | Lecture seule | Format | Longueur min | Longueur max | Valeurs autorisées | Source des options | Règles de dépendance | Validation | Unicité | Normalisation | Message d'erreur | Lecture si | Modification si | Persistance attendue |
|----|---------------|---------|------|----------|-----------------|-------------|-------------|---------------|--------|--------------|--------------|-------------------|-------------------|---------------------|------------|---------|-------------|----------------|------------|-----------------|---------------------|
| E1 | school_id | Établissement * | Select | 1 | Vide | « Sélectionner un établissement » | Oui | Non | UUID | — | — | Établissements existants | Table schools | — | Doit exister et être actif | Non | Trim | « Établissement invalide » | Toujours | Toujours | INSERT sur saas_invoices.school_id |
| E2 | agreement_name | Accord * | Input texte | 2 | Vide | « Nom de l'accord » | Oui | Non | Texte | 3 | 200 | — | — | — | Caractères alphanumériques et espaces | Non | Trim | « Nom d'accord invalide » | Toujours | Toujours | INSERT sur saas_agreements.name |
| E3 | start_date | Date début * | Input date | 3 | Valeur actuelle | « Date début » | Oui | Non | Date | — | — | Date valide | — | Doit être <= date fin | Doit être une date valide | Non | Format JJ/MM/AAAA | « Date début invalide » | Toujours | Toujours | INSERT sur saas_agreements.start_date |
| E4 | end_date | Date fin | Input date | 4 | Valeur actuelle | « Date fin » | Non | Non | Date | — | — | Date valide | — | Doit être >= date début | Doit être une date valide | Non | Format JJ/MM/AAAA | « Date fin invalide » | Toujours | Toujours | INSERT sur saas_agreements.end_date |
| E5 | amount_cents | Montant | Input numérique | 5 | Valeur actuelle | « Montant en MAD » | Oui | Non | Décimal (MAD) | 0 | 9999999.99 | — | — | — | Nombre positif ou nul | Non | Arrondi 2 décimales | « Montant invalide » | Toujours | Toujours | INSERT sur saas_agreements.amount_cents |
| E6 | status | Statut * | Select | 7 | Valeur actuelle | « Sélectionner » | Oui | Non | Énuméré | — | — | actif, suspendu, annulé | Statique | — | Valeur valide dans la liste | Non | Lowercase | « Statut invalide » | Toujours | Toujours | UPDATE sur saas_agreements.status |

**F — Tableaux et listes**

**Tableau : Liste des factures SaaS**

| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `saas_invoices`, filtrée par établissement et statut |
| Colonnes | Date, École, Facture, Date début, Date fin, Montant, Statut, Actions |
| Ordre | Date décroissante |
| Libellés | Date, École, Facture, Date début, Date fin, Montant, Statut, Actions |
| Formats | Date : JJ/MM/AAAA, École : texte, Facture : texte, Date début/fin : JJ/MM/AAAA, Montant : MAD avec 2 décimales, Statut : badge coloré |
| Largeurs relatives | Date 12%, École 20%, Facture 15%, Date début 12%, Date fin 12%, Montant 15%, Statut 10%, Actions 8% |
| Tri initial | Date début décroissante |
| Colonnes triables | Date, École, Facture, Date début, Date fin, Montant, Statut |
| Recherche | Champ « Rechercher une facture » |
| Champs recherchables | Nom de la facture, nom de l'école |
| Filtres | Statut, Période |
| Valeurs des filtres | Tous les statuts, Toutes les périodes |
| Pagination | Oui, 20 lignes par page |
| Nombre de lignes par page | 20 (configurable : 20, 50, 100) |
| Sélection individuelle | Non |
| Sélection multiple | Non |
| Actions groupées | Non |
| Actions de ligne | Voir fiche (icône œil) |
| Export | CSV, avec filtres appliqués |
| Impression | Oui, format A4 portrait |
| État vide | « Aucune facture enregistrée » |
| État de chargement | Squelette de tableau |
| État d'erreur | « Erreur lors du chargement des factures » |
| Comportement mobile | Tableau empilé en cartes, chaque ligne devient une carte avec les champs empilés verticalement |

**G — Modales et panneaux latéraux**

**Modale : Créer une facture SaaS**

| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SA1-008-MODAL-001 |
| Déclencheur | Bouton « Créer une facture » |
| Titre | Créer une facture |
| Dimensions relatives | 600px de large sur desktop, plein écran sur mobile |
| Contenu | Formulaire E1-E6 |
| Champs | Voir section E |
| Texte d'aide | « Renseignez les informations de la facture » |
| Boutons | Annuler (secondaire, gauche), Créer (primaire, droite) |
| Position des boutons | Bas de la modale, alignés à droite |
| Validation | Côté client (champs requis) et côté serveur (validation des données) |
| Confirmation | Oui, avant création si le montant > 0 |
| Annulation | Fermeture de la modale sans modification |
| Fermeture | Clic sur [X] ou touche Échap |
| Échap | Ferme la modale |
| Gestion du focus | Focus sur le premier champ (Établissement) à l'ouverture |
| Modifications non enregistrées | Alerte si l'utilisateur tente de fermer sans enregistrer |
| Résultat | Facture créée, tableau rechargé |
| Erreurs | Affichage en rouge sous le champ concerné |
| Wireframe desktop : | Voir section B |
| Wireframe mobile : | Voir section B |

**H — Navigation et interactions**

| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Créer une facture » | Ouverture de la modale de création | Modale affichée avec formulaire vide | Même page (modale) |
| Sélection d'un statut | Filtrage du tableau | Tableau mis à jour avec les factures du statut sélectionné | Même page |
| Sélection d'une période | Filtrage du tableau | Tableau mis à jour avec les factures de la période | Même page |
| Clic sur « Exporter CSV » | Génération du CSV avec filtres appliqués | Téléchargement du fichier CSV | Téléchargement navigateur |
| Clic sur « Voir fiche » (ligne facture) | Ouverture de la fiche détaillée | Fiche de la facture | `/platform/invoices/[id]` |
| Clic sur pagination | Chargement de la page suivante | Tableau mis à jour | Même page |

**I — États et erreurs**

| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette de tableau, cartes KPI vides | Aucune |
| Rechargement | Même que chargement initial | Aucune |
| Aucune donnée | « Aucune facture enregistrée » | Bouton « Créer une facture » visible |
| Aucun résultat de recherche | « Aucun résultat trouvé » | Bouton « Réinitialiser les filtres » |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Erreur serveur | « Erreur serveur. Veuillez contacter l'administrateur. » | Bouton « Réessayer » |
| Session expirée | Redirection vers `/auth/login` | Connexion requise |
| Permission insuffisante | Redirection vers `/school/dashboard?error=forbidden` | Message d'erreur |
| Module désactivé | Non applicable (accès réservé au Super Admin) | Non applicable |
| Donnée inexistante | « La facture demandée n'existe pas » | Bouton « Retour » |
| Donnée archivée | « Cette donnée est archivée » | Lecture seule |
| Donnée verrouillée | « Cette donnée est verrouillée par un autre utilisateur » | Lecture seule |
| Validation invalide | Message d'erreur en rouge sous le champ | Corriger le champ |
| Doublon | « Cette facture existe déjà » | Corriger les données |
| Conflit de modification | « Cette donnée a été modifiée par un autre utilisateur » | Recharger la page |
| Traitement en cours | Spinner de chargement | Aucune action possible pendant le traitement |
| Succès | Message vert « Facture créée » | Bouton « OK » pour fermer |
| Échec partiel | « Certaines factures n'ont pas pu être créées » | Liste des échecs |
| Indisponibilité temporaire | « Service temporairement indisponible » | Bouton « Réessayer plus tard » |

**J — Données, sécurité et permissions**

| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `saas_invoices` |
| Relations | Aucune relation directe avec d'autres tables (factures indépendantes) |
| Données visibles | Toutes les factures SaaS de la plateforme (Super Admin) |
| Données modifiables | Tous les champs des factures |
| Permissions de lecture | `platform.invoices.read` |
| Permissions de création | `platform.invoices.create` |
| Permissions de modification | `platform.invoices.update` |
| Permissions d'annulation | `platform.invoices.delete` |
| Permissions d'archivage | Non applicable |
| Permissions d'export | `platform.invoices.export` |
| Permissions par champ sensible | amount_cents : modification réservée au Super Admin ; status : modification réservée au Super Admin |
| Règles de confidentialité | Les données des factures sont confidentielles, accessibles uniquement au Super Admin |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de `is_platform_admin()`, validation des données d'entrée |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'saas', action_code 'SAAS_INVOICE_CREATED'/'SAAS_INVOICE_UPDATED'/'SAAS_INVOICE_DELETED', entité 'saas_invoice' |

**K — Tests d'acceptation**

| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Super Admin connecté | Accès à `/platform/invoices` | Tableau des factures s'affiche | Tableau affiché avec les factures, KPI, filtres | Capture d'écran du tableau | PASS si le tableau s'affiche correctement | FAIL si erreur 403/404 |
| K2 | Création de facture | Super Admin connecté | Clic sur « Créer une facture », remplissage, clic « Créer » | Facture créée, apparaît dans le tableau | Nouvelle ligne dans le tableau, message « Facture créée » | Capture d'écran de la création | PASS si la facture apparaît dans le tableau | FAIL si erreur de validation |
| K3 | Export CSV | Super Admin connecté | Clic sur « Exporter CSV » | Fichier CSV téléchargé | Fichier CSV avec les colonnes et données filtrées | Fichier CSV téléchargé | PASS si le fichier contient les données filtrées | FAIL si fichier vide ou mauvaises données |
| K4 | Accès interdit (non-Super Admin) | Utilisateur avec rôle owner | Accès direct à `/platform/invoices` | Redirection avec message d'erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### Espace Super Admin Interface 2 (`/platform/schools`)

**A — Identité et mission**
- Identifiant : BP-SA1-007
- Nom exact : Fiche abonnement
- Route cible : `/platform/subscriptions/[id]`
- Route existante : Non (à créer)
- Espace : Super Admin Interface 1
- Pôle : GOV (Gouvernance et administration)
- Module : GOV-EST (Structure établissement)
- Sous-modules : GOV-EST-01 (Fiche école et identité visuelle)
- Rôles autorisés : super_admin
- Objectif : Voir et gérer les détails d'un abonnement spécifique.
- Prérequis : Utilisateur authentifié, rôle super_admin, abonnement existe.
- Point d'entrée : Clic sur une ligne du tableau des abonnements.
- Point de sortie : Retour à la liste des abonnements.
- Sources : Table `saas_subscriptions`.
- Statut de spécification : DÉTAILLÉ.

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

**C — Composition exacte**

| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom produit + année scolaire + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu Super Admin Interface 1 | Gauche | Toujours | Rôle super_admin |
| C3 | Titre de page | « Fiche abonnement » | Haut, sous barre supérieure | Toujours | — |
| C4 | Sous-titre | « Détails de l'abonnement » | Sous le titre | Toujours | — |
| C5 | Fil d'Ariane | Abonnements > École Alpha | Sous le sous-titre | Toujours | — |
| C6 | Fiche d'identité | École, contact, email, téléphone, ville, pays, statut, valeur, dates | Haut gauche | Toujours | Rôle super_admin |
| C7 | Boutons d'action | Modifier, Renouveler, Supprimer | Haut droite | Toujours | Rôle super_admin |
| C9 | Historique des paiements | Liste des paiements avec dates et montants | Bas gauche | Toujours | Rôle super_admin |
| C10 | Bouton Retour | Retour à la liste | Bas gauche | Toujours | Rôle super_admin |

**D — Boutons et actions**

| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Modifier | Éditer | Haut droite | Bouton secondaire | super_admin | platform.subscriptions.update | Toujours | Abonnement existe | Ouvre le formulaire de modification | Modal | Données de l'abonnement | Oui | Abonnement modifié | « Abonnement modifié » | « Échec de la modification » | UPDATE sur saas_subscriptions | Notification au commercial | audit_logs (SAAS_SUBSCRIPTION_UPDATED) | Redirection avec erreur |
| D2 | Renouveler | Refresh | Haut droite | Bouton primaire | super_admin | platform.subscriptions.update | Toujours | Abonnement existe | Renouvelle l'abonnement pour une nouvelle période | `/platform/subscriptions/[id]/renew` | ID de l'abonnement | Oui | Abonnement renouvelé | « Abonnement renouvelé » | « Échec du renouvellement » | UPDATE sur saas_subscriptions | Notification au propriétaire | audit_logs (SAAS_SUBSCRIPTION_RENEWED) | Redirection avec erreur |
| D3 | Supprimer | Corbeille | Haut droite | Bouton secondaire rouge | super_admin | platform.subscriptions.delete | Toujours | Abonnement existe | Supprime l'abonnement | Modal de confirmation | ID de l'abonnement | Oui | Abonnement supprimé | « Abonnement supprimé » | « Échec de la suppression » | DELETE sur saas_subscriptions | Notification au commercial | audit_logs (SAAS_SUBSCRIPTION_DELETED) | Redirection avec erreur |

**E — Formulaires**

**Formulaire : Modifier un abonnement**

| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SA1-007-FORM-001 |
| Titre | Modifier l'abonnement |
| Mode | Modification |
| Ordre des champs | École, Plan, Date début, Date fin, Montant, Statut |
| Sections | Informations de l'abonnement, Informations commerciales |
| Boutons | Annuler, Enregistrer |
| Comportement après soumission | Rechargement de la fiche, message de succès, fermeture de la modale |
| Comportement après annulation | Fermeture de la modale sans modification |
| Gestion des modifications non enregistrées | Alerte si l'utilisateur tente de quitter sans enregistrer |

**Champs du formulaire :**

| ID | Nom technique | Libellé | Type | Position | Valeur initiale | Placeholder | Obligatoire | Lecture seule | Format | Longueur min | Longueur max | Valeurs autorisées | Source des options | Règles de dépendance | Validation | Unicité | Normalisation | Message d'erreur | Lecture si | Modification si | Persistance attendue |
|----|---------------|---------|------|----------|-----------------|-------------|-------------|---------------|--------|--------------|--------------|-------------------|-------------------|---------------------|------------|---------|-------------|----------------|------------|-----------------|---------------------|
| E1 | school_id | Établissement * | Select | 1 | Valeur actuelle | « Sélectionner un établissement » | Oui | Non | UUID | — | — | Établissements existants | Table schools | — | Doit exister et être actif | Non | Trim | « Établissement invalide » | Toujours | Toujours | UPDATE sur saas_subscriptions.school_id |
| E2 | agreement_name | Accord * | Input texte | 2 | Valeur actuelle | « Nom de l'accord » | Oui | Non | Texte | 3 | 200 | — | — | — | Caractères alphanumériques et espaces | Non | Trim | « Nom d'accord invalide » | Toujours | Toujours | UPDATE sur saas_agreements.name |
| E3 | start_date | Date début * | Input date | 3 | Valeur actuelle | « Date début » | Oui | Non | Date | — | — | Date valide | — | Doit être <= date fin | Doit être une date valide | Non | Format JJ/MM/AAAA | « Date début invalide » | Toujours | Toujours | UPDATE sur saas_subscriptions.start_date |
| E4 | end_date | Date fin | Input date | 4 | Valeur actuelle | « Date fin » | Non | Non | Date | — | — | Date valide | — | Doit être >= date début | Doit être une date valide | Non | Format JJ/MM/AAAA | « Date fin invalide » | Toujours | Toujours | UPDATE sur saas_subscriptions.end_date |
| E5 | amount_cents | Montant | Input numérique | 5 | Valeur actuelle | « Montant en MAD » | Oui | Non | Décimal (MAD) | 0 | 9999999.99 | — | — | — | Nombre positif ou nul | Non | Arrondi 2 décimales | « Montant invalide » | Toujours | Toujours | UPDATE sur saas_subscriptions.amount_cents |
| E6 | status | Statut * | Select | 7 | Valeur actuelle | « Sélectionner » | Oui | Non | Énuméré | — | — | actif, suspendu, annulé | Statique | — | Valeur valide dans la liste | Non | Lowercase | « Statut invalide » | Toujours | Toujours | UPDATE sur saas_subscriptions.status |

**F — Tableaux et listes**

**Tableau : Historique des paiements**

| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `saas_invoices`, filtrée par agreement_id |
| Colonnes | Date, Montant, Statut |
| Ordre | Date décroissante |
| Libellés | Date, Montant, Statut |
| Formats | Date : JJ/MM/AAAA, Montant : MAD avec 2 décimales, Statut : badge coloré |
| Largeurs relatives | Date 40%, Montant 35%, Statut 30% |
| Tri initial | Date décroissante |
| Colonnes triables | Date, Montant, Statut |
| Recherche | Non |
| Champs recherchables | Non applicable |
| Filtres | Non |
| Valeurs des filtres | Non applicable |
| Pagination | Non |
| Nombre de lignes par page | Non applicable |
| Sélection individuelle | Non |
| Sélection multiple | Non |
| Actions groupées | Non |
| Actions de ligne | Non |
| Export | Non |
| Impression | Non |
| État vide | « Aucun paiement enregistré » |
| État de chargement | Squelette de tableau |
| État d'erreur | « Erreur lors du chargement de l'historique des paiements » |
| Comportement mobile | Tableau empilé en cartes, chaque ligne devient une carte |

**G — Modales et panneaux latéraux**

**Modale : Modifier un abonnement**

| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SA1-007-MODAL-001 |
| Déclencheur | Bouton « Modifier » |
| Titre | Modifier l'abonnement |
| Dimensions relatives | 600px de large sur desktop, plein écran sur mobile |
| Contenu | Formulaire E1-E6 |
| Champs | Voir section E |
| Texte d'aide | « Modifiez les informations de l'abonnement » |
| Boutons | Annuler (secondaire, gauche), Enregistrer (primaire, droite) |
| Position des boutons | Bas de la modale, alignés à droite |
| Validation | Côté client (champs requis) et côté serveur (validation des données) |
| Confirmation | Oui, avant modification si le montant > 0 |
| Annulation | Fermeture de la modale sans modification |
| Fermeture | Clic sur [X] ou touche Échap |
| Échap | Ferme la modale |
| Gestion du focus | Focus sur le premier champ (Nom établissement) à l'ouverture |
| Modifications non enregistrées | Alerte si l'utilisateur tente de fermer sans enregistrer |
| Résultat | Abonnement mis à jour, fiche rechargée |
| Erreurs | Affichage en rouge sous le champ concerné |
| Wireframe desktop : | Voir section B |
| Wireframe mobile : | Voir section B |

**H — Navigation et interactions**

| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Modifier » | Ouverture de la modale de modification | Modale affichée avec les données actuelles | Même page (modale) |
| Clic sur « Renouveler » | Ouverture du formulaire de renouvellement | Abonnement renouvelé pour une nouvelle période | `/platform/subscriptions/[id]/renew` |
| Clic sur « Supprimer » | Ouverture de la modale de confirmation de suppression | Modal de confirmation affichée | Même page (modale) |
| Clic sur « Confirmer suppression » | Suppression de l'abonnement | Abonnement supprimé, retour à la liste des abonnements | `/platform/subscriptions` |
| Clic sur « Annuler » (modale modification) | Fermeture de la modale | Modale fermée sans modification | Même page |
| Clic sur « Enregistrer » (modale modification) | Validation du formulaire, mise à jour de l'abonnement | Abonnement mis à jour, fiche rechargée | Même page |
| Clic sur « Retour » | Retour à la liste des abonnements | Retour à la liste des abonnements | `/platform/subscriptions` |

**I — États et erreurs**

| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette de fiche, squelette de tableau des paiements | Aucune |
| Rechargement | Même que chargement initial | Aucune |
| Donnée inexistante | « L'abonnement demandé n'existe pas » | Bouton « Retour à la liste » |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Erreur serveur | « Erreur serveur. Veuillez contacter l'administrateur. » | Bouton « Réessayer » |
| Session expirée | Redirection vers `/auth/login` | Connexion requise |
| Permission insuffisante | Redirection vers `/school/dashboard?error=forbidden` | Message d'erreur |
| Module désactivé | Non applicable (accès réservé au Super Admin) | Non applicable |
| Validation invalide | Message d'erreur en rouge sous le champ | Corriger le champ |
| Conflit de modification | « Cette donnée a été modifiée par un autre utilisateur » | Recharger la page |
| Traitement en cours | Spinner de chargement | Aucune action possible pendant le traitement |
| Succès | Message vert « Abonnement modifié » | Bouton « OK » pour fermer |
| Indisponibilité temporaire | « Service temporairement indisponible » | Bouton « Réessayer plus tard » |

**J — Données, sécurité et permissions**

| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `saas_subscriptions` |
| Relations | Aucune relation directe avec d'autres tables (abonnements indépendants) |
| Données visibles | Tous les abonnements de la plateforme (Super Admin) |
| Données modifiables | Tous les champs des abonnements |
| Permissions de lecture | `platform.subscriptions.read` |
| Permissions de création | `platform.subscriptions.create` |
| Permissions de modification | `platform.subscriptions.update` |
| Permissions d'annulation | `platform.subscriptions.delete` |
| Permissions d'archivage | Non applicable |
| Permissions d'export | `platform.subscriptions.export` |
| Permissions par champ sensible | amount_cents : modification réservée au Super Admin ; status : modification réservée au Super Admin |
| Règles de confidentialité | Les données des abonnements sont confidentielles, accessibles uniquement au Super Admin |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de `is_platform_admin()`, validation des données d'entrée |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'saas', action_code 'SAAS_SUBSCRIPTION_UPDATED'/'SAAS_SUBSCRIPTION_DELETED', entité 'saas_subscription' |

**K — Tests d'acceptation**

| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Super Admin connecté, abonnement existe | Accès à `/platform/subscriptions/[id]` | Fiche abonnement s'affiche avec toutes les données | Fiche affichée avec nom, contact, email, téléphone, ville, pays, statut, valeur, dates | Capture d'écran de la fiche | PASS si l'abonnement s'affiche correctement | FAIL si erreur 403/404 |
| K2 | Modification de l'abonnement | Super Admin connecté | Clic sur « Modifier », changement de statut, clic « Enregistrer » | Abonnement modifié, fiche rechargée | Statut modifié dans la fiche, message « Abonnement modifié » | Capture d'écran de la modification | PASS si le statut est modifié | FAIL si erreur de validation |
| K3 | Suppression de l'abonnement | Super Admin connecté | Clic sur « Supprimer », clic sur « Confirmer suppression » | Abonnement supprimé, retour à la liste | Abonnement absent de la liste, message « Abonnement supprimé » | Capture d'écran de la suppression | PASS si l'abonnement n'apparaît plus dans la liste | FAIL si l'abonnement est toujours présent |
| K4 | Accès interdit (non-Super Admin) | Utilisateur avec rôle owner | Accès direct à `/platform/subscriptions/[id]` | Redirection avec message d'erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### Espace Super Admin Interface 2 (`/platform/schools`)
| BP-SA1-010 | Liste des encaissements SaaS | `/platform/payments` | super_admin | FIN | FIN-PAY-01 | Dashboard → Encaissements |
| BP-SA1-011 | Catalogue des offres | `/platform/offers` | super_admin | GOV | GOV-EST-01 | Dashboard → Offres |
| BP-SA1-012 | Fiche offre | `/platform/offers/[id]` | super_admin | GOV | GOV-EST-01 | Offres → Fiche |
| BP-SA1-013 | Tickets support | `/platform/support` | super_admin | COM | COM-MSG-01 | Dashboard → Support |
| BP-SA1-014 | Fiche ticket | `/platform/support/[id]` | super_admin | COM | COM-MSG-01 | Support → Fiche |
| BP-SA1-015 | Paramètres plateforme | `/platform/settings` | super_admin | GOV | GOV-EST-01 | Dashboard → Paramètres |

#### BP-SA1-002 — Liste des prospects (détaillé)

**A — Identité et mission**
- Identifiant : BP-SA1-002
- Nom exact : Liste des prospects
- Route cible : `/platform/prospects`
- Route existante : Non (à créer)
- Espace : Super Admin Interface 1
- Pôle : GOV (Gouvernance et administration)
- Module : GOV-EST (Structure établissement)
- Sous-modules : GOV-EST-01 (Fiche école et identité visuelle)
- Rôles autorisés : super_admin
- Objectif : Liste et gestion des prospects commerciaux (écoles potentiellement intéressées par la plateforme SaaS).
- Prérequis : Utilisateur authentifié, rôle super_admin.
- Point d'entrée : Menu latéral Super Admin > Prospects.
- Point de sortie : Retour au tableau de bord ou fiche d'un prospect.
- Sources : Table `saas_prospects`.
- Statut de spécification : DÉTAILLÉ.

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

**C — Composition exacte**

| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom produit + année scolaire + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu Super Admin Interface 1 | Gauche | Toujours | Rôle super_admin |
| C3 | Titre de page | « Prospects » | Haut, sous barre supérieure | Toujours | — |
| C4 | Sous-titre | « Gestion des prospects commerciaux » | Sous le titre | Toujours | — |
| C5 | Fil d'Ariane | Prospects | Sous le sous-titre | Toujours | — |
| C6 | Cartes KPI | 4 cartes (Prospects totaux, En cours, Contactés, Convertis) | Sous le fil d'Ariane | Toujours | Rôle super_admin |
| C7 | Barre de filtres | Recherche, Statut, Région | Sous les KPI | Toujours | Rôle super_admin |
| C8 | Bouton action | « Créer un prospect » | Haut droite | Toujours | Rôle super_admin |
| C9 | Bouton action | « Exporter CSV » | Haut droite | Toujours | Rôle super_admin |
| C10 | Tableau | Liste des prospects | Centre | Toujours | Rôle super_admin |
| C11 | Pagination | < 1 2 3 > | Sous le tableau | Toujours | Rôle super_admin |

**D — Boutons et actions**

| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Créer un prospect | Plus | Haut droite | Bouton primaire | super_admin | platform.prospects.create | Toujours | Abonnement actif | Ouvre le formulaire de création de prospect | `/platform/prospects/create` | Aucune | Oui | Prospect créé | « Prospect créé » | « Échec de la création » | INSERT sur saas_prospects | Notification au commercial | audit_logs (SAAS_PROSPECT_CREATED) | Redirection avec erreur |
| D2 | Exporter CSV | Download | Haut droite | Bouton secondaire | super_admin | platform.prospects.export | Toujours | Données présentes | Téléchargement CSV des prospects filtrés | Téléchargement navigateur | Filtres appliqués | Non | Fichier CSV généré | « Export terminé » | « Échec de l'export » | Aucune | Non | audit_logs (PROSPECT_EXPORTED) | Redirection avec erreur |
| D3 | Voir fiche prospect | Voir | Ligne du tableau | Lien | super_admin | platform.prospects.read | Toujours | Abonnement actif | Ouverture de la fiche détaillée du prospect | `/platform/prospects/[id]` | ID du prospect | Non | Affichage des détails | — | — | Aucune | Non | audit_logs (PROSPECT_VIEWED) | Redirection avec erreur |

**E — Formulaires**

**Formulaire : Créer un prospect**

| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SA1-002-FORM-001 |
| Titre | Créer un prospect |
| Mode | Création |
| Ordre des champs | Nom établissement, Contact, Email, Téléphone, Ville, Pays, Statut, Valeur estimée, Notes |
| Sections | Informations du prospect, Informations commerciales |
| Boutons | Annuler, Créer |
| Comportement après soumission | Rechargement du tableau, message de succès, fermeture de la modale |
| Comportement après annulation | Fermeture de la modale sans modification |
| Gestion des modifications non enregistrées | Alerte si l'utilisateur tente de quitter sans enregistrer |

**Champs du formulaire :**

| ID | Nom technique | Libellé | Type | Position | Valeur initiale | Placeholder | Obligatoire | Lecture seule | Format | Longueur min | Longueur max | Valeurs autorisées | Source des options | Règles de dépendance | Validation | Unicité | Normalisation | Message d'erreur | Lecture si | Modification si | Persistance attendue |
|----|---------------|---------|------|----------|-----------------|-------------|-------------|---------------|--------|--------------|--------------|-------------------|-------------------|---------------------|------------|---------|-------------|----------------|------------|-----------------|---------------------|
| E1 | name | Nom établissement * | Input texte | 1 | Vide | « Nom de l'établissement » | Oui | Non | Texte | 2 | 120 | — | — | — | Caractères alphanumériques et espaces | Non | Trim | « Nom d'établissement invalide » | Toujours | Toujours | INSERT sur saas_prospects.name |
| E2 | contact | Contact * | Input texte | 2 | Vide | « Nom du contact » | Oui | Non | Texte | 2 | 100 | — | — | — | Caractères alphanumériques et espaces | Non | Trim | « Nom du contact invalide » | Toujours | Toujours | INSERT sur saas_prospects.contact_name |
| E3 | email | Email * | Input email | 3 | Vide | « email@exemple.com » | Oui | Non | Email | 5 | 120 | — | — | — | Format email valide | Non | Lowercase, Trim | « Email invalide » | Toujours | Toujours | INSERT sur saas_prospects.contact_email |
| E4 | phone | Téléphone | Input téléphone | 4 | Vide | « 01 23 45 67 89 » | Non | Non | Téléphone | 8 | 20 | — | — | — | Format téléphone valide | Non | Trim, Espaces supprimés | « Téléphone invalide » | Toujours | Toujours | INSERT sur saas_prospects.phone |
| E5 | city | Ville | Input texte | 5 | Vide | « Ville » | Non | Non | Texte | 2 | 80 | — | — | — | Caractères alphanumériques et espaces | Non | Trim | « Ville invalide » | Toujours | Toujours | INSERT sur saas_prospects.city |
| E6 | country_code | Pays | Select | 6 | Vide | « Sélectionner un pays » | Non | Non | Énuméré | — | — | Codes ISO 2 (FR, BE, CH, etc.) | Liste statique des pays ISO 3166-1 | — | Valeur valide dans la liste | Non | Uppercase | « Code pays invalide » | Toujours | Toujours | INSERT sur saas_prospects.country_code |
| E7 | estimated_value | Valeur estimée | Input numérique | 7 | Vide | « 0 » | Non | Non | Décimal (MAD) | 0 | 9999999.99 | — | — | — | Nombre positif ou nul | Non | Arrondi 2 décimales | « Valeur estimée invalide » | Toujours | Toujours | INSERT sur saas_prospects.estimated_value |
| E8 | status | Statut * | Select | 8 | « prospect » | « Sélectionner » | Oui | Non | Énuméré | — | — | prospect, contacté, rencontré, converti, perdu | Statique | — | Valeur valide dans la liste | Non | Lowercase | « Statut invalide » | Toujours | Toujours | INSERT sur saas_prospects.status |
| E9 | notes | Notes | Textarea | 9 | Vide | « Notes » | Non | Non | Texte | 0 | 1000 | — | — | — | Caractères alphanumériques et espaces | Non | Trim | « Notes invalides » | Toujours | Toujours | INSERT sur saas_prospects.notes |

**F — Tableaux et listes**

**Tableau : Liste des prospects**

| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `saas_prospects`, filtrée par utilisateur connecté (tous pour super_admin) |
| Colonnes | Date, Nom, Contact, Email, Téléphone, Ville, Pays, Statut, Valeur, Actions |
| Ordre | Date décroissante |
| Libellés | Date, Nom, Contact, Email, Téléphone, Ville, Pays, Statut, Valeur estimée, Actions |
| Formats | Date : JJ/MM/AAAA, Nom : texte, Contact : texte, Email : email, Téléphone : téléphone, Ville : texte, Pays : texte, Statut : badge coloré, Valeur estimée : MAD avec 2 décimales, Actions : boutons |
| Largeurs relatives | Date 12%, Nom 20%, Contact 15%, Email 15%, Téléphone 12%, Ville 10%, Pays 10%, Statut 10%, Valeur 10%, Actions 8% |
| Tri initial | Date décroissante |
| Colonnes triables | Date, Nom, Contact, Email, Téléphone, Ville, Pays, Statut, Valeur estimée |
| Recherche | Champ « Rechercher un prospect » |
| Champs recherchables | Nom de l'établissement, contact, email |
| Filtres | Statut, Région (pays), Valeur estimée |
| Valeurs des filtres | Tous les statuts, Tous les pays, Toutes les plages de valeur |
| Pagination | Oui, 20 lignes par page |
| Nombre de lignes par page | 20 (configurable : 20, 50, 100) |
| Sélection individuelle | Non |
| Sélection multiple | Non |
| Actions groupées | Non |
| Actions de ligne | Voir fiche (icône œil) |
| Export | CSV, avec filtres appliqués |
| Impression | Oui, format A4 portrait |
| État vide | « Aucun prospect enregistré » |
| État de chargement | Squelette de tableau |
| État d'erreur | « Erreur lors du chargement des prospects » |
| Comportement mobile | Tableau empilé en cartes, chaque ligne devient une carte avec les champs empilés verticalement |

**G — Modales et panneaux latéraux**

Aucune modale sur cette page principale (les formulaires sont dans les sous-pages).

**H — Navigation et interactions**

| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Créer un prospect » | Ouverture de la modale de création | Modal de création affichée | Même page (modale) |
| Sélection d'un statut | Filtrage du tableau | Tableau mis à jour avec les prospects du statut sélectionné | Même page |
| Sélection d'une région | Filtrage du tableau | Tableau mis à jour avec les prospects de la région | Même page |
| Clic sur « Exporter CSV » | Génération du CSV avec filtres appliqués | Téléchargement du fichier CSV | Téléchargement navigateur |
| Clic sur « Voir fiche » (ligne prospect) | Ouverture de la fiche détaillée | Fiche du prospect | `/platform/prospects/[id]` |
| Clic sur pagination | Chargement de la page suivante | Tableau mis à jour | Même page |

**I — États et erreurs**

| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette de tableau, cartes KPI vides | Aucune |
| Rechargement | Même que chargement initial | Aucune |
| Aucune donnée | « Aucun prospect enregistré » | Bouton « Créer un prospect » visible |
| Aucun résultat de recherche | « Aucun résultat trouvé » | Bouton « Réinitialiser les filtres » |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Erreur serveur | « Erreur serveur. Veuillez contacter l'administrateur. » | Bouton « Réessayer » |
| Session expirée | Redirection vers `/auth/login` | Connexion requise |
| Permission insuffisante | Redirection vers `/school/dashboard?error=forbidden` | Message d'erreur |
| Module désactivé | Non applicable (accès réservé au Super Admin) | Non applicable |
| Donnée inexistante | « Le prospect demandé n'existe pas » | Bouton « Retour » |
| Donnée archivée | « Cette donnée est archivée » | Lecture seule |
| Donnée verrouillée | « Cette donnée est verrouillée par un autre utilisateur » | Lecture seule |
| Validation invalide | Message d'erreur en rouge sous le champ | Corriger le champ |
| Doublon | « Ce prospect existe déjà » | Corriger les données |
| Conflit de modification | « Cette donnée a été modifiée par un autre utilisateur » | Recharger la page |
| Traitement en cours | Spinner de chargement | Aucune action possible pendant le traitement |
| Succès | Message vert « Prospect créé » | Bouton « OK » pour fermer |
| Échec partiel | « Certains prospects n'ont pas pu être créés » | Liste des échecs |
| Indisponibilité temporaire | « Service temporairement indisponible » | Bouton « Réessayer plus tard » |

**J — Données, sécurité et permissions**

| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `saas_prospects` |
| Relations | Aucune relation avec d'autres tables (prospects indépendants des écoles) |
| Données visibles | Tous les prospects de la plateforme (Super Admin) |
| Données modifiables | Tous les champs des prospects |
| Périmètre établissement | Non applicable (niveau plateforme) |
| Périmètre groupe | Non applicable (niveau plateforme) |
| Permissions de lecture | `platform.prospects.read` |
| Permissions de création | `platform.prospects.create` |
| Permissions de modification | `platform.prospects.update` |
| Permissions de validation | Non applicable |
| Permissions d'annulation | `platform.prospects.delete` |
| Permissions d'archivage | Non applicable |
| Permissions d'export | `platform.prospects.export` |
| Permissions par champ sensible | email : modification réservée au Super Admin ; phone : modification réservée au Super Admin |
| Conditions liées aux responsabilités supplémentaires | Aucune |
| Règles de confidentialité | Les données de prospects sont confidentielles, accessibles uniquement au Super Admin |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de `is_platform_admin()`, validation des données d'entrée |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'saas', action_code 'SAAS_PROSPECT_CREATED'/'SAAS_PROSPECT_UPDATED'/'SAAS_PROSPECT_DELETED', entité 'saas_prospect' |

**K — Tests d'acceptation**

| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Super Admin connecté | Accès à `/platform/prospects` | Tableau des prospects s'affiche | Tableau affiché avec les prospects, KPI, filtres | Capture d'écran du tableau | PASS si le tableau s'affiche correctement | FAIL si erreur 403/404 |
| K2 | Création de prospect | Super Admin connecté | Clic sur « Créer un prospect », remplissage, clic « Créer » | Prospect créé, apparaît dans le tableau | Nouvelle ligne dans le tableau, message « Prospect créé » | Capture d'écran de la création | PASS si le prospect apparaît dans le tableau | FAIL si erreur de validation |
| K3 | Export CSV | Super Admin connecté | Clic sur « Exporter CSV » | Fichier CSV téléchargé | Fichier CSV avec les colonnes et données filtrées | Fichier CSV téléchargé | PASS si le fichier contient les données filtrées | FAIL si fichier vide ou mauvaises données |
| K4 | Accès interdit (non-Super Admin) | Utilisateur avec rôle owner | Accès direct à `/platform/prospects` | Redirection avec message d'erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### BP-SA1-003 — Fiche prospect (détaillé)

**A — Identité et mission**
- Identifiant : BP-SA1-003
- Nom exact : Fiche prospect
- Route cible : `/platform/prospects/[id]`
- Route existante : Non (à créer)
- Espace : Super Admin Interface 1
- Pôle : GOV (Gouvernance et administration)
- Module : GOV-EST (Structure établissement)
- Sous-modules : GOV-EST-01 (Fiche école et identité visuelle)
- Rôles autorisés : super_admin
- Objectif : Voir et gérer les détails d'un prospect commercial spécifique.
- Prérequis : Utilisateur authentifié, rôle super_admin, prospect existe.
- Point d'entrée : Clic sur une ligne du tableau des prospects.
- Point de sortie : Retour à la liste des prospects ou création d'école.
- Sources : Table `saas_prospects`.
- Statut de spécification : DÉTAILLÉ.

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

**C — Composition exacte**

| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom produit + année scolaire + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu Super Admin Interface 1 | Gauche | Toujours | Rôle super_admin |
| C3 | Titre de page | « Fiche prospect » | Haut, sous barre supérieure | Toujours | — |
| C4 | Sous-titre | « Détails du prospect » | Sous le titre | Toujours | — |
| C5 | Fil d'Ariane | Prospects > École Alpha | Sous le sous-titre | Toujours | — |
| C6 | Fiche d'identité | Nom, contact, email, téléphone, ville, pays, statut, valeur estimée | Haut gauche | Toujours | Rôle super_admin |
| C7 | Boutons d'action | Modifier, Convertir en école, Supprimer | Haut droite | Toujours | Rôle super_admin |
| C8 | Historique des interactions | Liste des interactions avec dates et types | Bas gauche | Toujours | Rôle super_admin |
| C9 | Bouton Retour | Retour à la liste | Bas gauche | Toujours | Rôle super_admin |

**D — Boutons et actions**

| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Modifier | Éditer | Haut droite | Bouton secondaire | super_admin | platform.prospects.update | Toujours | Prospect existe | Ouvre le formulaire de modification | Modal | Données du prospect | Oui | Prospect modifié | « Prospect modifié » | « Échec de la modification » | UPDATE sur saas_prospects | Notification au commercial | audit_logs (SAAS_PROSPECT_UPDATED) | Redirection avec erreur |
| D2 | Convertir en école | Plus | Haut droite | Bouton primaire | super_admin | platform.schools.create | Toujours | Prospect existe et statut != converti | Crée une école à partir du prospect | `/platform/schools/create` | Données du prospect | Oui | École créée à partir du prospect | « École créée » | « Échec de la création » | INSERT sur schools, UPDATE sur saas_prospects | Notification au propriétaire | audit_logs (SAAS_SCHOOL_CREATED_FROM_PROSPECT) | Redirection avec erreur |
| D3 | Supprimer | Corbeille | Haut droite | Bouton secondaire rouge | super_admin | platform.prospects.delete | Toujours | Prospect existe | Supprime le prospect | Modal de confirmation | ID du prospect | Oui | Prospect supprimé | « Prospect supprimé » | « Échec de la suppression » | DELETE sur saas_prospects | Notification au commercial | audit_logs (SAAS_PROSPECT_DELETED) | Redirection avec erreur |

**E — Formulaires**

**Formulaire : Modifier un prospect**

| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SA1-003-FORM-001 |
| Titre | Modifier le prospect |
| Mode | Modification |
| Ordre des champs | Nom établissement, Contact, Email, Téléphone, Ville, Pays, Statut, Valeur estimée, Notes |
| Sections | Informations du prospect, Informations commerciales |
| Boutons | Annuler, Enregistrer |
| Comportement après soumission | Rechargement de la fiche, message de succès, fermeture de la modale |
| Comportement après annulation | Fermeture de la modale sans modification |
| Gestion des modifications non enregistrées | Alerte si l'utilisateur tente de quitter sans enregistrer |

**Champs du formulaire :**

| ID | Nom technique | Libellé | Type | Position | Valeur initiale | Placeholder | Obligatoire | Lecture seule | Format | Longueur min | Longueur max | Valeurs autorisées | Source des options | Règles de dépendance | Validation | Unicité | Normalisation | Message d'erreur | Lecture si | Modification si | Persistance attendue |
|----|---------------|---------|------|----------|-----------------|-------------|-------------|---------------|--------|--------------|--------------|-------------------|-------------------|---------------------|------------|---------|-------------|----------------|------------|-----------------|---------------------|
| E1 | name | Nom établissement * | Input texte | 1 | Valeur actuelle | « Nom de l'établissement » | Oui | Non | Texte | 2 | 120 | — | — | — | Caractères alphanumériques et espaces | Non | Trim | « Nom d'établissement invalide » | Toujours | Toujours | UPDATE sur saas_prospects.name |
| E2 | contact | Contact * | Input texte | 2 | Valeur actuelle | « Nom du contact » | Oui | Non | Texte | 2 | 100 | — | — | — | Caractères alphanumériques et espaces | Non | Trim | « Nom du contact invalide » | Toujours | Toujours | UPDATE sur saas_prospects.contact_name |
| E3 | email | Email * | Input email | 3 | Valeur actuelle | « email@exemple.com » | Oui | Non | Email | 5 | 120 | — | — | — | Format email valide | Non | Lowercase, Trim | « Email invalide » | Toujours | Toujours | UPDATE sur saas_prospects.contact_email |
| E4 | phone | Téléphone | Input téléphone | 4 | Valeur actuelle | « 01 23 45 67 89 » | Non | Non | Téléphone | 8 | 20 | — | — | — | Format téléphone valide | Non | Trim, Espaces supprimés | « Téléphone invalide » | Toujours | Toujours | UPDATE sur saas_prospects.phone |
| E5 | city | Ville | Input texte | 5 | Valeur actuelle | « Ville » | Non | Non | Texte | 2 | 80 | — | — | — | Caractères alphanumériques et espaces | Non | Trim | « Ville invalide » | Toujours | Toujours | UPDATE sur saas_prospects.city |
| E6 | country_code | Pays | Select | 6 | Valeur actuelle | « Sélectionner un pays » | Non | Non | Énuméré | — | — | Codes ISO 2 (FR, BE, CH, etc.) | Liste statique des pays ISO 3166-1 | — | Valeur valide dans la liste | Non | Uppercase | « Code pays invalide » | Toujours | Toujours | UPDATE sur saas_prospects.country_code |
| E7 | estimated_value | Valeur estimée | Input numérique | 7 | Valeur actuelle | « 0 » | Non | Non | Décimal (MAD) | 0 | 9999999.99 | — | — | — | Nombre positif ou nul | Non | Arrondi 2 décimales | « Valeur estimée invalide » | Toujours | Toujours | UPDATE sur saas_prospects.estimated_value |
| E8 | status | Statut * | Select | 8 | Valeur actuelle | « Sélectionner » | Oui | Non | Énuméré | — | — | prospect, contacté, rencontré, converti, perdu | Statique | — | Valeur valide dans la liste | Non | Lowercase | « Statut invalide » | Toujours | Toujours | UPDATE sur saas_prospects.status |
| E9 | notes | Notes | Textarea | 9 | Valeur actuelle | « Notes » | Non | Non | Texte | 0 | 1000 | — | — | — | Caractères alphanumériques et espaces | Non | Trim | « Notes invalides » | Toujours | Toujours | UPDATE sur saas_prospects.notes |

**F — Tableaux et listes**

**Tableau : Historique des interactions**

| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `saas_prospect_interactions`, filtré par prospect_id |
| Colonnes | Date, Type, Utilisateur, Détails |
| Ordre | Date décroissante |
| Libellés | Date, Type, Utilisateur, Détails |
| Formats | Date : JJ/MM/AAAA, Type : texte, Utilisateur : nom, Détails : texte |
| Largeurs relatives | Date 20%, Type 20%, Utilisateur 30%, Détails 30% |
| Tri initial | Date décroissante |
| Colonnes triables | Date, Type, Utilisateur |
| Recherche | Non |
| Champs recherchables | Non applicable |
| Filtres | Non |
| Valeurs des filtres | Non applicable |
| Pagination | Non |
| Nombre de lignes par page | Non applicable |
| Sélection individuelle | Non |
| Sélection multiple | Non |
| Actions groupées | Non |
| Actions de ligne | Non |
| Export | Non |
| Impression | Non |
| État vide | « Aucune interaction enregistrée » |
| État de chargement | Squelette de tableau |
| État d'erreur | « Erreur lors du chargement de l'historique » |
| Comportement mobile | Tableau empilé en cartes |

**G — Modales et panneaux latéraux**

**Modale : Modifier un prospect**

| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SA1-003-MODAL-001 |
| Déclencheur | Bouton « Modifier » |
| Titre | Modifier le prospect |
| Dimensions relatives | 600px de large sur desktop, plein écran sur mobile |
| Contenu | Formulaire E1-E9 |
| Champs | Voir section E |
| Texte d'aide | « Modifiez les informations du prospect » |
| Boutons | Annuler (secondaire, gauche), Enregistrer (primaire, droite) |
| Position des boutons | Bas de la modale, alignés à droite |
| Validation | Côté client (champs requis) et côté serveur (validation des données) |
| Confirmation | Non |
| Annulation | Fermeture de la modale sans modification |
| Fermeture | Clic sur [X] ou touche Échap |
| Échap | Ferme la modale |
| Gestion du focus | Focus sur le premier champ (Nom établissement) à l'ouverture |
| Modifications non enregistrées | Alerte si l'utilisateur tente de fermer sans enregistrer |
| Résultat | Prospect mis à jour, fiche rechargée |
| Erreurs | Affichage en rouge sous le champ concerné |
| Wireframe desktop : | Voir section B |
| Wireframe mobile : | Voir section B |

**H — Navigation et interactions**

| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Modifier » | Ouverture de la modale de modification | Modale affichée avec les données actuelles | Même page (modale) |
| Clic sur « Convertir en école » | Vérification que le prospect n'est pas déjà une école | Ouverture de l'assistant de création d'école avec les données du prospect pré-remplies | `/platform/schools/create` |
| Clic sur « Supprimer » | Ouverture de la modale de confirmation de suppression | Modal de confirmation affichée | Même page (modale) |
| Clic sur « Confirmer suppression » | Suppression du prospect | Prospect supprimé, retour à la liste des prospects | `/group/admissions` |
| Clic sur « Annuler » (modale modification) | Fermeture de la modale | Modale fermée sans modification | Même page |
| Clic sur « Enregistrer » (modale modification) | Validation du formulaire, mise à jour du prospect | Prospect mis à jour, fiche rechargée | Même page |
| Clic sur « Retour » | Retour à la liste des prospects | `/group/admissions` | `/group/admissions` |

**I — États et erreurs**

| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette de fiche, squelette de tableau d'historique | Aucune |
| Rechargement | Même que chargement initial | Aucune |
| Donnée inexistante | « Le prospect demandé n'existe pas » | Bouton « Retour à la liste » |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Erreur serveur | « Erreur serveur. Veuillez contacter l'administrateur. » | Bouton « Réessayer » |
| Session expirée | Redirection vers `/auth/login` | Connexion requise |
| Permission insuffisante | Redirection vers `/school/dashboard?error=forbidden` | Message d'erreur |
| Module désactivé | Non applicable (accès réservé au Super Admin) | Non applicable |
| Validation invalide | Message d'erreur en rouge sous le champ | Corriger le champ |
| Doublon | « Ce prospect existe déjà » | Corriger les données |
| Conflit de modification | « Cette donnée a été modifiée par un autre utilisateur » | Recharger la page |
| Traitement en cours | Spinner de chargement | Aucune action possible pendant le traitement |
| Succès | Message vert « Prospect modifié » | Bouton « OK » pour fermer |
| Échec partiel | « Certaines informations n'ont pas pu être enregistrées » | Liste des échecs |
| Indisponibilité temporaire | « Service temporairement indisponible » | Bouton « Réessayer plus tard » |

**J — Données, sécurité et permissions**

| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `saas_prospects`, `saas_prospect_interactions` |
| Relations | saas_prospect_interactions.prospect_id → saas_prospects.id |
| Données visibles | Toutes les données du prospect (nom, contact, email, téléphone, ville, pays, statut, valeur estimée, notes) |
| Données modifiables | Tous les champs sauf l'identifiant et la date de création |
| Périmètre établissement | Non applicable (niveau plateforme) |
| Périmètre groupe | Non applicable (niveau plateforme) |
| Permissions de lecture | `platform.prospects.read` |
| Permissions de création | `platform.prospects.create` |
| Permissions de modification | `platform.prospects.update` |
| Permissions de validation | Non applicable |
| Permissions d'annulation | `platform.prospects.delete` |
| Permissions d'archivage | Non applicable |
| Permissions d'export | Non applicable |
| Permissions par champ sensible | email : modification réservée au Super Admin ; phone : modification réservée au Super Admin |
| Conditions liées aux responsabilités supplémentaires | Aucune |
| Règles de confidentialité | Les données de prospects sont confidentielles, accessibles uniquement au Super Admin |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de `is_platform_admin()`, vérification que le prospect existe, validation des données d'entrée |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'saas', action_code 'SAAS_PROSPECT_UPDATED'/'SAAS_PROSPECT_DELETED', entité 'saas_prospect' |

**K — Tests d'acceptation**

| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Super Admin connecté, prospect existe | Accès à `/platform/prospects/[id]` | Fiche prospect s'affiche avec toutes les données | Fiche affichée avec nom, contact, email, téléphone, ville, pays, statut, valeur estimée | Capture d'écran de la fiche | PASS si le prospect s'affiche correctement | FAIL si erreur 403/404 |
| K2 | Modification de prospect | Super Admin connecté | Clic sur « Modifier », changement de statut, clic « Enregistrer » | Prospect modifié, fiche rechargée | Statut modifié dans la fiche, message « Prospect modifié » | Capture d'écran de la modification | PASS si le statut est modifié | FAIL si erreur de validation |
| K3 | Conversion en école | Super Admin connecté | Clic sur « Convertir en école », clic « Créer » | École créée à partir du prospect, prospect marqué comme converti | Nouvelle école créée, message « École créée » | Capture d'écran de la création | PASS si l'école est créée à partir du prospect | FAIL si erreur de création |
| K4 | Suppression de prospect | Super Admin connecté | Clic sur « Supprimer », clic sur « Confirmer suppression » | Prospect supprimé, retour à la liste | Prospect absent de la liste, message « Prospect supprimé » | Capture d'écran de la suppression | PASS si le prospect n'apparaît plus dans la liste | FAIL si le prospect est toujours présent |
| K5 | Accès interdit (non-Super Admin) | Utilisateur avec rôle owner | Accès direct à `/platform/prospects/[id]` | Redirection avec message d'erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### Espace Super Admin Interface 2 (`/platform/schools`)

**A — Identité et mission**
- Identifiant : BP-SA1-001
- Nom exact : Tableau de bord SaaS
- Route cible : `/platform`
- Route existante : `/platform` (présente dans le code)
- Espace : Super Admin Interface 1
- Pôle : PIL (Direction et pilotage)
- Module : PIL-DAS (Tableaux de bord)
- Sous-modules : PIL-DAS-01 (Effectifs et admissions), PIL-DAS-02 (Réussite et résultats), PIL-DAS-03 (Absentéisme), PIL-DAS-04 (Indicateurs financiers), PIL-DAS-05 (Indicateurs RH)
- Rôles autorisés : super_admin
- Objectif : Vue d'ensemble de la plateforme SaaS avec indicateurs globaux (nombre d'écoles, abonnements actifs, chiffre d'affaires, taux de churn).
- Prérequis : Utilisateur authentifié, rôle super_admin.
- Point d'entrée : Menu latéral Super Admin > Tableau de bord SaaS.
- Point de sortie : Retour au tableau de bord ou navigation vers une autre page SaaS.
- Sources : Tables schools, saas_subscriptions, saas_invoices, saas_plans.
- Statut de spécification : DÉTAILLÉ.

**B — Wireframes**

*Wireframe desktop :*
```
+--------------------------------------------------------------+
| Logo | Super Admin | Année | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU SAAS        | Tableau de bord SaaS                      |
|                  |                                           |
| Dashboard        | [Écoles: 42] [Abonnements: 38]            |
| Prospects        | [CA: 125 000 MAD] [Churn: 3.2%]           |
| Accords          |                                           |
| Facturation      | [Alertes: 3]                              |
| Encaissements    |                                           |
| Offres           | [École A] [École B] [École C]             |
| Support          |                                           |
| Paramètres       |                                           |
+--------------------------------------------------------------+
```

*Wireframe mobile :*
```
[Logo] [Menu] [Profil]
+--------------------------+
| Tableau de bord SaaS     |
|                          |
| [●] Écoles actives: 42   |
| [●] Abonnements: 38      |
| [●] CA: 125 000 MAD      |
| [●] Churn: 3.2%          |
|                          |
| [Écoles actives]         |
| École A · Actif · 14/14  |
| École B · Actif · 10/14  |
| ...                      |
+--------------------------+
```

**C — Composition exacte**

| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom produit + année scolaire + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu Super Admin Interface 1 | Gauche | Toujours | Rôle super_admin |
| C3 | Titre de page | « Tableau de bord SaaS » | Haut, sous barre supérieure | Toujours | — |
| C4 | Sous-titre | « Pilotage de la plateforme SaaS » | Sous le titre | Toujours | — |
| C5 | Fil d'Ariane | Dashboard SaaS | Sous le sous-titre | Toujours | — |
| C6 | Cartes KPI | 4 cartes (Écoles actives, Abonnements, CA, Churn) | Sous le fil d'Ariane | Toujours | Rôle super_admin |
| C7 | Graphique 1 | Évolution des abonnements (courbe, 12 mois) | Milieu gauche | Toujours | Rôle super_admin |
| C8 | Graphique 2 | Répartition par module (camembert) | Milieu droite | Toujours | Rôle super_admin |
| C9 | Graphique 3 | CA mensuel (barres, 12 mois) | Largeur complète | Toujours | Rôle super_admin |
| C10 | Tableau | Liste des écoles (nom, statut, modules, propriétaire, dernier accès) | Bas | Toujours | Rôle super_admin |
| C11 | Bouton actions rapides | Créer une école, inviter un propriétaire, valider une ouverture | Haut droite | Toujours | Rôle super_admin |

**D — Boutons et actions**

| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Créer une école | Plus | Haut droite | Bouton primaire | super_admin | platform.schools.create | Toujours | Abonnement actif | Ouvre l'assistant de création d'école | `/platform/schools/create` | Aucune | Oui | École créée en brouillon | « École créée » | « Échec de la création » | INSERT sur schools | Notification au propriétaire | audit_logs (SAAS_SCHOOL_CREATED) | Redirection avec erreur « Permissions insuffisantes » |
| D2 | Inviter un propriétaire | Utilisateur | Haut droite | Bouton secondaire | super_admin | platform.schools.invite | Toujours | École sélectionnée | Ouvre le formulaire d'invitation | Modal | Email du propriétaire | Oui | Invitation envoyée | « Invitation envoyée » | « Échec de l'envoi » | Aucune | Email d'invitation | audit_logs (SAAS_INVITATION_SENT) | Redirection avec erreur |
| D3 | Valider une ouverture | Cocher | Haut droite | Bouton secondaire | super_admin | platform.schools.approve | Toujours | Dossier en attente | Valide l'ouverture de l'école | `/platform/schools/[id]` | ID de l'école | Oui | École activée | « École activée » | « Échec de l'activation » | UPDATE sur schools (status=active) | Notification au propriétaire | audit_logs (SCHOOL_ACTIVATED) | Redirection avec erreur |

**E — Formulaires**

Aucun formulaire direct sur cette page (les formulaires sont dans les modales et sous-pages).

**F — Tableaux et listes**

**Tableau : Liste des écoles**

| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `schools` joint avec `school_groups` et `profiles`, filtré par plateforme |
| Colonnes | Nom, Statut, Modules, Propriétaire, Dernier accès, Actions |
| Ordre | Nom croissant |
| Libellés | Nom, Statut, Modules, Propriétaire, Dernier accès, Actions |
| Formats | Nom : texte, Statut : badge coloré, Modules : texte « X/Y », Propriétaire : email, Dernier accès : date, Actions : boutons |
| Largeurs relatives | Nom 25%, Statut 15%, Modules 20%, Propriétaire 20%, Dernier accès 10%, Actions 5% |
| Tri initial | Nom croissant |
| Colonnes triables | Nom, Statut, Modules, Propriétaire, Dernier accès |
| Recherche | Champ « Rechercher une école » |
| Champs recherchables | Nom de l'école, code, email du propriétaire |
| Filtres | Statut, Nombre de modules, Groupe |
| Valeurs des filtres | Toutes les statuts, Tous les nombres de modules, Tous les groupes |
| Pagination | Oui, 20 lignes par page |
| Nombre de lignes par page | 20 (configurable : 20, 50, 100) |
| Sélection individuelle | Non |
| Sélection multiple | Non |
| Actions groupées | Non |
| Actions de ligne | Voir fiche (icône œil) |
| Export | CSV, avec filtres appliqués |
| Impression | Oui, format A4 portrait |
| État vide | « Aucun établissement enregistré » |
| État de chargement | Squelette de tableau |
| État d'erreur | « Erreur lors du chargement des établissements » |
| Comportement mobile | Tableau empilé en cartes, chaque ligne devient une carte |

**G — Modales et panneaux latéraux**

Aucune modale sur cette page principale (les formulaires sont dans les sous-pages).

**H — Navigation et interactions**

| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Créer une école » | Ouverture de l'assistant de création | Page de création d'école | `/platform/schools/create` |
| Clic sur « Inviter un propriétaire » | Ouverture de la modale d'invitation | Modal d'invitation affichée | Même page (modale) |
| Clic sur « Valider une ouverture » | Validation du dossier d'ouverture | École activée, propriétaire notifié | Même page (tableau mis à jour) |
| Clic sur « Voir fiche » (ligne école) | Ouverture de la fiche détaillée | Fiche de l'école | `/platform/schools/[id]` |
| Clic sur pagination | Chargement de la page suivante | Tableau mis à jour | Même page |

**I — États et erreurs**

| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette de tableau, cartes KPI vides | Aucune |
| Rechargement | Même que chargement initial | Aucune |
| Aucune donnée | « Aucun établissement enregistré » | Bouton « Créer une école » visible |
| Aucun résultat de recherche | « Aucun résultat trouvé » | Bouton « Réinitialiser les filtres » |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Erreur serveur | « Erreur serveur. Veuillez contacter l'administrateur. » | Bouton « Réessayer » |
| Session expirée | Redirection vers `/auth/login` | Connexion requise |
| Permission insuffisante | Redirection vers `/school/dashboard?error=forbidden` | Message d'erreur |
| Module désactivé | Non applicable (accès réservé au Super Admin) | Non applicable |
| Donnée inexistante | « L'établissement demandé n'existe pas » | Bouton « Retour » |
| Donnée archivée | « Cette donnée est archivée » | Lecture seule |
| Donnée verrouillée | « Cette donnée est verrouillée par un autre utilisateur » | Lecture seule |
| Validation invalide | Message d'erreur en rouge sous le champ | Corriger le champ |
| Doublon | « Cette école existe déjà » | Corriger les données |
| Conflit de modification | « Cette donnée a été modifiée par un autre utilisateur » | Recharger la page |
| Traitement en cours | Spinner de chargement | Aucune action possible pendant le traitement |
| Succès | Message vert « École créée » | Bouton « OK » pour fermer |
| Échec partiel | « Certaines écoles n'ont pas pu être créées » | Liste des échecs |
| Indisponibilité temporaire | « Service temporairement indisponible » | Bouton « Réessayer plus tard » |

**J — Données, sécurité et permissions**

| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `schools`, `school_groups`, `profiles`, `saas_subscriptions` |
| Relations | schools.owner_user_id → profiles.id, schools.group_id → school_groups.id, saas_subscriptions.school_id → schools.id |
| Données visibles | Toutes les écoles, tous les abonnements, toutes les factures SaaS, tous les groupes |
| Données modifiables | Informations d'établissement, abonnements, modules activés, propriétaire désigné |
| Périmètre établissement | Toutes les écoles (Super Admin) |
| Périmètre groupe | Tous les groupes |
| Permissions de lecture | `platform.schools.read` |
| Permissions de création | `platform.schools.create` |
| Permissions de modification | `platform.schools.update` |
| Permissions de validation | `platform.schools.approve` |
| Permissions d'annulation | `platform.schools.suspend`, `platform.schools.reactivate` |
| Permissions d'archivage | Non applicable |
| Permissions d'export | `platform.schools.export` |
| Permissions par champ sensible | group_id : modification réservée au Super Admin ; owner_user_id : modification réservée au Super Admin |
| Conditions liées aux responsabilités supplémentaires | Aucune |
| Règles de confidentialité | Les données des écoles sont isolées entre elles |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de `is_platform_admin()`, vérification du périmètre école, validation des données d'entrée |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'saas', action_code 'SAAS_SCHOOL_CREATED'/'SAAS_SCHOOL_UPDATED'/'SAAS_SCHOOL_ACTIVATED', entité 'school' |

**K — Tests d'acceptation**

| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Super Admin connecté, abonnement actif | Accès à `/platform` | Tableau de bord SaaS s'affiche avec les indicateurs | Tableau affiché avec les écoles, KPI, graphiques | Capture d'écran du tableau | PASS si le tableau s'affiche correctement avec les données | FAIL si erreur 403/404 ou données d'une autre école |
| K2 | Création d'école | Super Admin connecté | Clic sur « Créer une école », remplissage du formulaire, clic « Créer » | École créée, apparaît dans le tableau | Nouvelle ligne dans le tableau, message « École créée » | Capture d'écran de la création et du tableau mis à jour | PASS si l'école apparaît dans le tableau | FAIL si erreur de validation ou pas de mise à jour |
| K3 | Accès interdit (directeur d'école) | Utilisateur avec rôle director | Accès direct à `/platform` | Redirection avec message d'erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |
| K4 | Accès non authentifié | Aucun utilisateur connecté | Accès direct à `/platform` | Redirection vers `/auth/login` | Page de connexion affichée | Capture d'écran de la page de connexion | PASS si redirection vers login | FAIL si accès direct sans authentification |

---

#### Espace Super Admin Interface 2 (`/platform/schools`)

| ID | Écran | Route | Rôle | Module | Sous-module | Parcours |
|----|-------|-------|------|--------|-------------|----------|
| BP-SA2-001 | Liste des établissements | `/platform/schools` | super_admin | GOV | GOV-EST-01 | Dashboard → Établissements |
| BP-SA2-002 | Fiche établissement | `/platform/schools/[id]` | super_admin | GOV | GOV-EST-01 | Établissements → Fiche |
| BP-SA2-003 | Onglet Vue d'ensemble | `/platform/schools/[id]` | super_admin | GOV | GOV-EST-01 | Fiche → Onglet 1 |
| BP-SA2-004 | Onglet Propriétaire et accès | `/platform/schools/[id]` | super_admin | GOV | GOV-EST-01 | Fiche → Onglet 2 |
| BP-SA2-005 | Onglet Préparation et ouverture | `/platform/schools/[id]` | super_admin | GOV | GOV-EST-01 | Fiche → Onglet 3 |
| BP-SA2-006 | Onglet Modules | `/platform/schools/[id]` | super_admin | GOV | GOV-EST-01 | Fiche → Onglet 4 |
| BP-SA2-007 | Onglet Abonnement et factures | `/platform/schools/[id]` | super_admin | FIN | FIN-INV-01 | Fiche → Onglet 5 |
| BP-SA2-008 | Onglet Support et historique | `/platform/schools/[id]` | super_admin | SEC | SEC-AUD-01 | Fiche → Onglet 6 |
| BP-SA2-009 | Créer une école | `/platform/schools/create` | super_admin | GOV | GOV-EST-01 | Établissements → Créer |
| BP-SA2-010 | Assistant création école | `/platform/schools/create/wizard` | super_admin | GOV | GOV-EST-01 | Créer → Assistant |
| BP-SA2-011 | Invitation propriétaire | `/platform/schools/[id]/invite` | super_admin | SEC | SEC-IAM-01 | Fiche → Inviter |
| BP-SA2-012 | Gestion modules | `/platform/schools/[id]/modules` | super_admin | GOV | GOV-EST-01 | Fiche → Modules |

#### Espace Groupe (`/group`)

| ID | Écran | Route | Rôle | Module | Sous-module | Parcours |
|----|-------|-------|------|--------|-------------|----------|
| BP-GRP-001 | Tableau de bord groupe | `/group` | group_owner, group_director, group_pedagogy, group_finance, group_administration, group_auditor, group_secretary | PIL | PIL-DAS-01 | Connexion → Dashboard |
| BP-GRP-002 | Admissions groupe | `/group/admissions` | group_owner, group_director, group_pedagogy, group_administration, group_secretary, group_auditor | PED | PED-ADM-01 | Dashboard → Admissions |
| BP-GRP-003 | Communication groupe | `/group/communication` | group_owner, group_director, group_pedagogy, group_administration, group_secretary, group_auditor | COM | COM-MSG-01 | Dashboard → Communication |
| BP-GRP-004 | Finance groupe | `/group/finance` | group_owner, group_director, group_finance, group_auditor | FIN | FIN-INV-01 | Dashboard → Finance |
| BP-GRP-005 | RH groupe | `/group/hr` | group_owner, group_director, group_administration, group_auditor | HR | HR-EMP-01 | Dashboard → RH |
| BP-GRP-006 | Pédagogie groupe | `/group/pedagogy` | group_owner, group_director, group_pedagogy, group_auditor | PED | PED-GRD-01 | Dashboard → Pédagogie |
| BP-GRP-007 | Politiques communes | `/group/policies` | group_owner, group_director, group_pedagogy, group_finance, group_administration, group_secretary, group_auditor | GOV | GOV-APR-01 | Dashboard → Politiques |
| BP-GRP-008 | Gestion mandats | `/group/members` | group_owner | GOV | GOV-NOM-01 | Dashboard → Mandats |
| BP-GRP-009 | Rattachements écoles | `/group/links` | group_owner, group_director, group_auditor | GOV | GOV-GRP-01 | Dashboard → Rattachements |
| BP-GRP-010 | Journal d'audit groupe | `/group/audit` | group_owner, group_auditor | SEC | SEC-AUD-01 | Dashboard → Audit |
| BP-GRP-011 | Export CSV groupe | `/group/export` | group_owner, group_director, group_finance, group_pedagogy, group_administration, group_secretary, group_auditor | DOC | DOC-MSS-02 | Dashboard → Export |

#### BP-GRP-001 — Tableau de bord groupe (détaillé)

**A — Identité et mission**
- Identifiant : BP-GRP-001
- Nom exact : Tableau de bord groupe
- Route cible : `/group`
- Route existante : Oui
- Espace : Groupe
- Pôle : PIL (Direction et pilotage)
- Module : PIL-DAS (Tableaux de bord)
- Sous-modules : PIL-DAS-01 (Tableaux de bord)
- Rôles autorisés : group_owner, group_director, group_pedagogy, group_finance, group_administration, group_auditor, group_secretary
- Objectif : Vue d'ensemble consolidée du groupe scolaire avec indicateurs par établissement.
- Prérequis : Utilisateur authentifié, membre actif d'un groupe avec l'un des 7 rôles groupe.
- Point d'entrée : Connexion avec rôle groupe → redirection vers `/group`.
- Point de sortie : Navigation vers une page du groupe ou déconnexion.
- Sources : Tables `school_groups`, `group_memberships`, `schools`, `group_school_links`, `audit_logs`.
- Statut de spécification : DÉTAILLÉ.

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

*Wireframe mobile :* Menu en hamburger, cartes KPI empilées verticalement, liste des établissements, boutons d'action principaux.

**C — Composition exacte**

| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom du groupe + sélecteur d'école + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu latéral Groupe (7 entrées selon rôle) | Gauche | Toujours | Rôle groupe |
| C3 | Titre de page | « Gouvernance de Groupe Scolaire » | Haut, sous barre supérieure | Toujours | — |
| C4 | Sous-titre | « Consolidation multi-établissements » | Sous le titre | Toujours | — |
| C5 | Cartes KPI | 4 cartes (Établissements, Élèves, Assiduité, Recouvrement) | Sous le sous-titre | Toujours | Rôle groupe |
| C6 | Tableau établissements | Liste des établissements rattachés avec statut | Centre | Toujours | Rôle groupe |
| C7 | Section mandats | Liste des 7 mandats groupe avec rôles | Bas | Toujours | group_owner, group_auditor |
| C8 | Bouton action | « Ouvrir » (accéder à une école) | Ligne établissement | Toujours | group_owner, group_director |

**D — Boutons et actions**

| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Ouvrir école | Flèche externe | Ligne établissement | Lien | group_owner, group_director | group.links.read | Toujours | École rattachée | Ouverture de l'école sélectionnée | `/school/dashboard` | ID de l'école | Non | Dashboard de l'école affiché | — | — | Aucune | Non | audit_logs (GROUP_SCHOOL_OPENED) | Redirection avec erreur |
| D2 | Révoquer rattachement | Corbeille | Ligne établissement | Bouton secondaire | group_owner | group.links.decide | Toujours | École active | Suppression du rattachement | Modal de confirmation | ID de l'école | Oui | Rattachement révoqué | « Rattachement révoqué » | « Échec de la révocation » | DELETE sur group_school_links | Notification au propriétaire | audit_logs (GROUP_LINK_REVOKED) | Redirection avec erreur |
| D3 | Gérer mandats | Utilisateurs | Menu latéral | Navigation | group_owner | group.members.manage | Toujours | — | Ouverture de la gestion des mandats | `/group/members` | Aucune | Non | Page gestion mandats | — | — | Aucune | Non | audit_logs (GROUP_MEMBERS_VIEWED) | Redirection avec erreur |

**E — Formulaires**

**Formulaire : Aucun (page de consultation)**
- Aucun formulaire sur cette page (consultation uniquement).

**F — Tableaux et listes**

**Tableau : Établissements rattachés**

| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `group_school_links` jointe avec `schools` |
| Colonnes | Nom école, Statut, Élèves, Inscriptions actives, Assiduité, Facturé, Encaissé, Actions |
| Ordre | Nom croissant |
| Libellés | Nom école, Statut, Élèves, Inscriptions actives, Assiduité, Facturé, Encaissé, Actions |
| Formats | Statut : badge coloré, Assiduité : pourcentage, Montants : MAD avec 2 décimales |
| Largeurs relatives | Nom 25%, Statut 15%, Élèves 10%, Inscriptions 12%, Assiduité 12%, Facturé 12%, Encaissé 10%, Actions 6% |
| Tri initial | Nom croissant |
| Colonnes triables | Nom école, Statut, Élèves, Assiduité, Facturé, Encaissé |
| Recherche | Non |
| Champs recherchables | Non applicable |
| Filtres | Statut de l'établissement |
| Valeurs des filtres | Actif, Suspendu, Inactif |
| Pagination | Oui, 20 lignes par page |
| Nombre de lignes par page | 20 (configurable : 20, 50, 100) |
| Sélection individuelle | Non |
| Sélection multiple | Non |
| Actions groupées | Non |
| Actions de ligne | Ouvrir (lien), Révoquer (bouton, owner uniquement) |
| Export | CSV, avec filtres appliqués |
| Impression | Oui, format A4 portrait |
| État vide | « Aucun établissement rattaché » |
| État de chargement | Squelette de tableau |
| État d'erreur | « Erreur lors du chargement des établissements » |
| Comportement mobile | Tableau empilé en cartes |

**G — Modales et panneaux latéraux**

**Modale : Confirmer révocation de rattachement**

| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-GRP-001-MODAL-001 |
| Déclencheur | Bouton « Révoquer » (ligne établissement) |
| Titre | Révoquer le rattachement |
| Dimensions relatives | 500px de large sur desktop, plein écran sur mobile |
| Contenu | Texte de confirmation + nom de l'école |
| Champs | Aucun |
| Texte d'aide | « Cette action retirera l'école du groupe. Les données consolidées ne seront plus incluses. » |
| Boutons | Annuler (secondaire, gauche), Révoquer (primaire rouge, droite) |
| Position des boutons | Bas de la modale, alignés à droite |
| Validation | Aucune |
| Confirmation | Oui, obligatoire avant révocation |
| Annulation | Fermeture de la modale sans modification |
| Fermeture | Clic sur [X] ou touche Échap |
| Échap | Ferme la modale |
| Gestion du focus | Focus sur « Annuler » à l'ouverture |
| Modifications non enregistrées | N/A |
| Résultat | Rattachement supprimé, tableau rechargé |
| Erreurs | Affichage en rouge sous le bouton |
| Wireframe desktop : | Voir section B |
| Wireframe mobile : | Voir section B |

**H — Navigation et interactions**

| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Ouvrir » | Redirection vers l'école | Dashboard de l'école | `/school/dashboard` |
| Clic sur « Révoquer » | Ouverture de la modale de confirmation | Modale affichée | Même page (modale) |
| Clic sur « Confirmer révocation » | Suppression du rattachement | Tableau rechargé sans l'école | Même page |
| Clic sur menu « Admissions » | Navigation vers admissions groupe | Page admissions | `/group/admissions` |
| Clic sur menu « Finance » | Navigation vers finance groupe | Page finance | `/group/finance` |
| Clic sur menu « Mandats » | Navigation vers gestion mandats | Page mandats | `/group/members` |
| Clic sur pagination | Chargement de la page suivante | Tableau mis à jour | Même page |

**I — États et erreurs**

| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette des cartes KPI et du tableau | Aucune |
| Rechargement | Même que chargement initial | Aucune |
| Aucune donnée | « Aucun établissement rattaché » | Boutons du menu latéral visibles |
| Aucun résultat de recherche | « Aucun résultat trouvé » | Bouton « Réinitialiser les filtres » |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Erreur serveur | « Erreur serveur. Veuillez contacter l'administrateur. » | Bouton « Réessayer » |
| Session expirée | Redirection vers `/auth/login` | Connexion requise |
| Permission insuffisante | Redirection avec message d'erreur | Page d'erreur « Permissions insuffisantes » |
| Module désactivé | Entrée de menu grise ou masquée | Non applicable |
| Donnée inexistante | « L'établissement demandé n'existe pas » | Bouton « Retour » |
| Validation invalide | Message d'erreur en rouge sous le champ | Corriger le champ |
| Traitement en cours | Spinner de chargement | Aucune action possible pendant le traitement |
| Succès | Message vert « Action réussie » | Bouton « OK » pour fermer |
| Indisponibilité temporaire | « Service temporairement indisponible » | Bouton « Réessayer plus tard » |

**J — Données, sécurité et permissions**

| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `group_school_links`, `schools` |
| Relations | `group_school_links.group_id` → `school_groups.id`, `group_school_links.school_id` → `schools.id` |
| Données visibles | Tous les établissements rattachés au groupe de l'utilisateur |
| Données modifiables | Rattachements écoles (group_owner uniquement) |
| Permissions de lecture | `group.links.read` |
| Permissions de création | `group.links.request` |
| Permissions de modification | Non applicable |
| Permissions de suppression | `group.links.decide` |
| Permissions d'archivage | Non applicable |
| Permissions d'export | Non applicable sur cette page |
| Permissions par champ sensible | Aucun champ sensible spécifique |
| Règles de confidentialité | Données consolidées sans PII individuelle d'élèves |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de l'appartenance au groupe, vérification des permissions par rôle |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'group', action_code 'GROUP_LINK_REVOKED'/'GROUP_SCHOOL_OPENED', entité 'group_school_link' |

**K — Tests d'acceptation**

| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Utilisateur group_owner connecté, école rattachée | Accès à `/group` | Dashboard groupe s'affiche avec les établissements | Tableau affiché avec écoles, KPI, mandats | Capture d'écran du dashboard | PASS si le dashboard s'affiche correctement | FAIL si erreur 403/404 |
| K2 | Ouvrir une école | Utilisateur group_owner connecté | Clic sur « Ouvrir » sur une école | Dashboard de l'école s'affiche | Redirection vers `/school/dashboard` | Capture d'écran de la redirection | PASS si l'école s'ouvre | FAIL si erreur ou refus |
| K3 | Révoquer un rattachement | Utilisateur group_owner connecté | Clic sur « Révoquer », puis « Confirmer » | Rattachement supprimé | École absent du tableau, message de succès | Capture d'écran de la suppression | PASS si l'école n'apparaît plus | FAIL si l'école est toujours présente |
| K4 | Accès interdit (rôle non autorisé) | Utilisateur group_pedagogy | Clic sur « Révoquer » | Refus avec message d'erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### BP-GRP-002 — Admissions groupe (détaillé)

**A — Identité et mission**
- Identifiant : BP-GRP-002
- Nom exact : Admissions groupe
- Route cible : `/group/admissions`
- Route existante : Oui
- Espace : Groupe
- Pôle : PED (Pédagogie et vie scolaire)
- Module : PED-ADM (Admissions et inscriptions)
- Sous-modules : PED-ADM-01 (Formulaires de candidature)
- Rôles autorisés : group_owner, group_director, group_pedagogy, group_administration, group_secretary, group_auditor
- Objectif : Consultation consolidée des admissions de tous les établissements du groupe.
- Prérequis : Utilisateur authentifié, membre d'un groupe avec l'un des rôles autorisés.
- Point d'entrée : Menu latéral Groupe > Admissions.
- Point de sortie : Retour au dashboard groupe ou fiche d'un établissement.
- Sources : Tables `schools`, `enrollments`, `admissions`, `group_school_links`.
- Statut de spécification : DÉTAILLÉ.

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

*Wireframe mobile :* Menu en hamburger, cartes KPI empilées, liste des admissions par établissement avec filtres déroulants.

**C — Composition exacte**

| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom du groupe + sélecteur d'école + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu latéral Groupe | Gauche | Toujours | Rôle groupe |
| C3 | Titre de page | « Admissions groupe » | Haut, sous barre supérieure | Toujours | — |
| C4 | Sous-titre | « Consultation des admissions par établissement » | Sous le titre | Toujours | — |
| C5 | Cartes KPI | 3 cartes (Candidatures totales, En attente, Validées) | Sous le sous-titre | Toujours | Rôle autorisé |
| C6 | Barre de filtres | Statut, Période, Établissement | Sous les KPI | Toujours | Rôle autorisé |
| C7 | Tableau admissions | Liste des admissions par établissement | Centre | Toujours | Rôle autorisé |
| C8 | Bouton action | « Voir détail » (par établissement) | Ligne du tableau | Toujours | Rôle autorisé |

**D — Boutons et actions**

| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Voir détail | Voir | Ligne du tableau | Lien | group_owner, group_director, group_pedagogy, group_administration, group_secretary, group_auditor | group.admissions.read | Toujours | Candidature existe | Ouverture du détail des admissions de l'école | `/group/admissions/[school_id]` | ID de l'école | Non | Détail admissions affiché | — | — | Aucune | Non | audit_logs (GROUP_ADMISSIONS_VIEWED) | Redirection avec erreur |
| D2 | Exporter CSV | Download | Haut droite | Bouton secondaire | group_owner, group_director, group_finance, group_pedagogy, group_administration, group_secretary, group_auditor | group.admissions.export | Toujours | Données présentes | Téléchargement CSV des admissions filtrées | Téléchargement navigateur | Filtres appliqués | Non | Fichier CSV généré | « Export terminé » | « Échec de l'export » | Aucune | Non | audit_logs (GROUP_ADMISSIONS_EXPORTED) | Redirection avec erreur |
| D3 | Filtrer par statut | Filtre | Barre de filtres | Dropdown | group_owner, group_director, group_pedagogy, group_administration, group_secretary, group_auditor | group.admissions.read | Toujours | — | Filtrage du tableau par statut | Même page | Statut sélectionné | Non | Tableau filtré | — | — | Aucune | Non | audit_logs (GROUP_ADMISSIONS_FILTERED) | Redirection avec erreur |

**E — Formulaires**

**Formulaire : Aucun (page de consultation)**
- Aucun formulaire sur cette page (consultation uniquement).

**F — Tableaux et listes**

**Tableau : Admissions par établissement**

| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `admissions` jointe avec `schools` et `group_school_links` |
| Colonnes | Établissement, Total candidatures, En attente, Validées, Rejetées, Taux d'admission, Actions |
| Ordre | Total candidatures décroissant |
| Libellés | Établissement, Total candidatures, En attente, Validées, Rejetées, Taux d'admission, Actions |
| Formats | Taux d'admission : pourcentage, Statut : badge coloré |
| Largeurs relatives | Établissement 25%, Total 15%, En attente 12%, Validées 12%, Rejetées 10%, Taux 12%, Actions 14% |
| Tri initial | Total candidatures décroissant |
| Colonnes triables | Établissement, Total candidatures, En attente, Validées, Rejetées, Taux d'admission |
| Recherche | Champ « Rechercher une école » |
| Champs recherchables | Nom de l'établissement |
| Filtres | Statut, Période, Établissement |
| Valeurs des filtres | Tous les statuts, Toutes les périodes, Tous les établissements |
| Pagination | Oui, 20 lignes par page |
| Nombre de lignes par page | 20 (configurable : 20, 50, 100) |
| Sélection individuelle | Non |
| Sélection multiple | Non |
| Actions groupées | Non |
| Actions de ligne | Voir détail (lien) |
| Export | CSV, avec filtres appliqués |
| Impression | Oui, format A4 portrait |
| État vide | « Aucune admission enregistrée » |
| État de chargement | Squelette de tableau |
| État d'erreur | « Erreur lors du chargement des admissions » |
| Comportement mobile | Tableau empilé en cartes |

**G — Modales et panneaux latéraux**

Aucune modale sur cette page.

**H — Navigation et interactions**

| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Voir détail » | Ouverture du détail des admissions de l'école | Page détail admissions | `/group/admissions/[school_id]` |
| Clic sur « Exporter CSV » | Génération du CSV avec filtres | Téléchargement du fichier CSV | Téléchargement navigateur |
| Sélection d'un statut | Filtrage du tableau | Tableau mis à jour | Même page |
| Sélection d'une période | Filtrage du tableau | Tableau mis à jour | Même page |
| Clic sur pagination | Chargement de la page suivante | Tableau mis à jour | Même page |

**I — États et erreurs**

| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette des cartes KPI et du tableau | Aucune |
| Rechargement | Même que chargement initial | Aucune |
| Aucune donnée | « Aucune admission enregistrée » | Bouton « Exporter CSV » masqué |
| Aucun résultat de recherche | « Aucun résultat trouvé » | Bouton « Réinitialiser les filtres » |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Erreur serveur | « Erreur serveur. Veuillez contacter l'administrateur. » | Bouton « Réessayer » |
| Session expirée | Redirection vers `/auth/login` | Connexion requise |
| Permission insuffisante | Redirection avec message d'erreur | Page d'erreur « Permissions insuffisantes » |
| Module désactivé | Entrée de menu grise ou masquée | Non applicable |
| Traitement en cours | Spinner de chargement | Aucune action possible pendant le traitement |
| Succès | Message vert « Export terminé » | Bouton « OK » pour fermer |
| Indisponibilité temporaire | « Service temporairement indisponible » | Bouton « Réessayer plus tard » |

**J — Données, sécurité et permissions**

| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `admissions`, `schools`, `group_school_links` |
| Relations | `admissions.school_id` → `schools.id`, `group_school_links.school_id` → `schools.id` |
| Données visibles | Admissions des établissements rattachés au groupe de l'utilisateur |
| Données modifiables | Aucune (consultation uniquement sur cette page) |
| Permissions de lecture | `group.admissions.read` |
| Permissions de création | Non applicable |
| Permissions de modification | Non applicable |
| Permissions de suppression | Non applicable |
| Permissions d'archivage | Non applicable |
| Permissions d'export | `group.admissions.export` |
| Permissions par champ sensible | Aucun champ sensible spécifique |
| Règles de confidentialité | Données d'admission consolidées sans PII individuelle détaillée |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de l'appartenance au groupe, vérification des permissions par rôle |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'group', action_code 'GROUP_ADMISSIONS_VIEWED'/'GROUP_ADMISSIONS_EXPORTED'/'GROUP_ADMISSIONS_FILTERED', entité 'group_admission' |

**K — Tests d'acceptation**

| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Utilisateur groupe connecté, admissions existent | Accès à `/group/admissions` | Tableau admissions s'affiche | Tableau avec établissements, KPI, filtres | Capture d'écran du tableau | PASS si le tableau s'affiche correctement | FAIL si erreur 403/404 |
| K2 | Voir détail | Utilisateur groupe connecté | Clic sur « Voir détail » (ligne école) | Détail admissions de l'école | Page détail admissions affichée | Capture d'écran du détail | PASS si le détail s'affiche | FAIL si erreur ou refus |
| K3 | Exporter CSV | Utilisateur groupe connecté | Clic sur « Exporter CSV » | Fichier CSV téléchargé | Fichier CSV avec données filtrées | Fichier CSV téléchargé | PASS si le CSV contient les données | FAIL si fichier vide |
| K4 | Accès interdit | Utilisateur sans rôle groupe | Accès direct à `/group/admissions` | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### BP-GRP-003 — Communication groupe (détaillé)

**A — Identité et mission**
- Identifiant : BP-GRP-003
- Nom exact : Communication groupe
- Route cible : `/group/communication`
- Route existante : Oui
- Espace : Groupe
- Pôle : COM (Communication et portails)
- Module : COM-MSG (Messagerie)
- Sous-modules : COM-MSG-01 (Conversations internes)
- Rôles autorisés : group_owner, group_director, group_pedagogy, group_administration, group_secretary, group_auditor
- Objectif : Consultation et envoi d'annonces de communication à l'échelle du groupe.
- Prérequis : Utilisateur authentifié, membre d'un groupe avec l'un des rôles autorisés.
- Point d'entrée : Menu latéral Groupe > Communication.
- Point de sortie : Retour au dashboard groupe.
- Sources : Tables `group_announcements`, `group_memberships`, `audit_logs`.
- Statut de spécification : DÉTAILLÉ.

**B — Wireframes**
*Desktop :* Liste des annonces du groupe avec titre, auteur, date, statut, actions (voir, publier, archiver). Filtres par statut et date.
*Mobile :* Liste des annonces empilée verticalement, boutons d'action en bas de chaque carte.

**C — Composition exacte**
| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom du groupe + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu latéral Groupe | Gauche | Toujours | Rôle groupe |
| C3 | Titre de page | « Communication groupe » | Haut | Toujours | — |
| C4 | Liste annonces | Cartes d'annonces avec titre, auteur, date | Centre | Toujours | Rôle autorisé |
| C5 | Bouton créer | « Nouvelle annonce » | Haut droite | group_owner, group_director, group_pedagogy, group_administration, group_secretary | Rôle avec permission create |

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Nouvelle annonce | Plus | Haut droite | Bouton primaire | group_owner, group_director, group_pedagogy, group_administration, group_secretary | group.communication.create | Toujours | — | Ouverture du formulaire de création | Modale | Aucune | Non | Annonce créée | « Annonce publiée » | « Échec de la création » | INSERT sur group_announcements | Notification aux membres | audit_logs (GROUP_ANNOUNCEMENT_CREATED) | Redirection avec erreur |
| D2 | Voir annonce | Voir | Ligne annonce | Lien | group_owner, group_director, group_pedagogy, group_administration, group_secretary, group_auditor | group.communication.read | Toujours | Annonce existe | Ouverture du détail de l'annonce | `/group/communication/[id]` | ID de l'annonce | Non | Détail affiché | — | — | Aucune | Non | audit_logs (GROUP_ANNOUNCEMENT_VIEWED) | Redirection avec erreur |

**E — Formulaires**
**Formulaire : Créer une annonce**
| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-GRP-003-FORM-001 |
| Titre | Créer une annonce |
| Mode | Création |
| Ordre des champs | Titre, Contenu, Destinataires, Statut |
| Sections | Contenu de l'annonce, Options de diffusion |
| Boutons | Annuler, Publier |
| Comportement après soumission | Annonce créée, tableau rechargé, modale fermée |
| Comportement après annulation | Fermeture de la modale sans modification |
| Gestion des modifications non enregistrées | Alerte si l'utilisateur tente de quitter sans enregistrer |

**Champs du formulaire :**
| ID | Nom technique | Libellé | Type | Position | Obligatoire | Format | Longueur max | Validation | Message d'erreur |
|----|---------------|---------|------|----------|-------------|--------|--------------|------------|------------------|
| E1 | title | Titre * | Input texte | 1 | Oui | Texte | 200 | Non blanc | « Titre requis » |
| E2 | content | Contenu * | Textarea | 2 | Oui | Texte | 5000 | Non blanc | « Contenu requis » |
| E3 | recipients | Destinataires | Select multiple | 3 | Non | Énuméré | — | Valeurs valides | « Destinataires invalides » |
| E4 | status | Statut * | Select | 4 | Oui | Énuméré | — | brouillard, publié, archivé | « Statut invalide » |

**F — Tableaux et listes**
**Tableau : Annonces du groupe**
| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `group_announcements` filtrée par groupe_id |
| Colonnes | Titre, Auteur, Date, Statut, Actions |
| Ordre | Date décroissante |
| Largeurs relatives | Titre 30%, Auteur 20%, Date 15%, Statut 15%, Actions 20% |
| Pagination | Oui, 20 lignes par page |
| État vide | « Aucune annonce publiée » |

**G — Modales et panneaux latéraux**
**Modale : Créer une annonce**
| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-GRP-003-MODAL-001 |
| Déclencheur | Bouton « Nouvelle annonce » |
| Titre | Nouvelle annonce |
| Dimensions | 600px desktop, plein écran mobile |
| Contenu | Formulaire E1-E4 |
| Boutons | Annuler (secondaire, gauche), Publier (primaire, droite) |

**H — Navigation et interactions**
| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Nouvelle annonce » | Ouverture de la modale | Modale affichée | Même page (modale) |
| Clic sur « Publier » | Création de l'annonce | Annonce créée, tableau rechargé | Même page |
| Clic sur « Voir annonce » | Ouverture du détail | Détail de l'annonce | `/group/communication/[id]` |

**I — États et erreurs**
| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette de la liste | Aucune |
| Aucune donnée | « Aucune annonce publiée » | Bouton « Nouvelle annonce » visible |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Permission insuffisante | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » |

**J — Données, sécurité et permissions**
| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `group_announcements` |
| Relations | `group_announcements.group_id` → `school_groups.id`, `group_announcements.author_id` → `profiles.id` |
| Données visibles | Annonces du groupe de l'utilisateur |
| Données modifiables | Annonces créées par l'utilisateur (si propriétaire ou auteur) |
| Permissions de lecture | `group.communication.read` |
| Permissions de création | `group.communication.create` |
| Permissions de publication | `group.communication.publish` |
| Permissions d'export | Non applicable |
| Règles de confidentialité | Annonces visibles par tous les membres du groupe |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de l'appartenance au groupe |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'group', action_code 'GROUP_ANNOUNCEMENT_CREATED'/'GROUP_ANNOUNCEMENT_VIEWED', entité 'group_announcement' |

**K — Tests d'acceptation**
| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Utilisateur groupe connecté | Accès à `/group/communication` | Liste des annonces s'affiche | Tableau avec annonces, filtres, boutons | Capture d'écran de la liste | PASS si la liste s'affiche | FAIL si erreur 403/404 |
| K2 | Créer une annonce | Utilisateur avec permission create | Clic sur « Nouvelle annonce », remplissage, « Publier » | Annonce créée, apparaît dans la liste | Nouvelle ligne dans le tableau | Capture d'écran de la création | PASS si l'annonce apparaît | FAIL si erreur de validation |
| K3 | Voir une annonce | Utilisateur groupe connecté | Clic sur « Voir annonce » | Détail de l'annonce s'affiche | Page détail avec contenu complet | Capture d'écran du détail | PASS si le détail s'affiche | FAIL si erreur 403/404 |
| K4 | Accès interdit | Utilisateur sans rôle groupe | Accès direct à `/group/communication` | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### BP-GRP-004 — Finance groupe (détaillé)

**A — Identité et mission**
- Identifiant : BP-GRP-004
- Nom exact : Finance groupe
- Route cible : `/group/finance`
- Route existante : Oui
- Espace : Groupe
- Pôle : FIN (Finance scolaire et comptabilité)
- Module : FIN-INV (Facturation scolaire)
- Sous-modules : FIN-INV-01 (Factures par élève)
- Rôles autorisés : group_owner, group_director, group_finance, group_auditor
- Objectif : Consultation consolidée des données financières de tous les établissements du groupe.
- Prérequis : Utilisateur authentifié, membre d'un groupe avec l'un des rôles autorisés.
- Point d'entrée : Menu latéral Groupe > Finance.
- Point de sortie : Retour au dashboard groupe.
- Sources : Tables `school_invoices`, `school_payments`, `schools`, `group_school_links`.
- Statut de spécification : DÉTAILLÉ.

**B — Wireframes**
*Desktop :* Tableau des finances par établissement avec colonnes facturé, encaissé, impayé, taux de recouvrement. Cartes KPI en haut.
*Mobile :* Cartes financières empilées, tableau en mode carte.

**C — Composition exacte**
| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom du groupe + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu latéral Groupe | Gauche | Toujours | Rôle groupe |
| C3 | Titre de page | « Finance groupe » | Haut | Toujours | — |
| C4 | Cartes KPI | 4 cartes (Facturé, Encaissé, Impayés, Taux recouvrement) | Sous le titre | Toujours | Rôle autorisé |
| C5 | Tableau finances | Liste financière par établissement | Centre | Toujours | Rôle autorisé |

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Exporter CSV | Download | Haut droite | Bouton secondaire | group_owner, group_director, group_finance, group_auditor | group.finance.export | Toujours | Données présentes | Téléchargement CSV | Téléchargement navigateur | Filtres appliqués | Non | Fichier CSV généré | « Export terminé » | « Échec de l'export » | Aucune | Non | audit_logs (GROUP_FINANCE_EXPORTED) | Redirection avec erreur |
| D2 | Valider écriture | Valider | Ligne du tableau | Bouton | group_finance | group.finance.validate | Toujours | Écriture en attente | Validation de l'écriture financière | Modal de confirmation | ID de l'écriture | Oui | Écriture validée | « Écriture validée » | « Échec de la validation » | UPDATE sur school_invoices | Notification au propriétaire | audit_logs (GROUP_FINANCE_VALIDATED) | Redirection avec erreur |

**E — Formulaires**
Aucun formulaire sur cette page.

**F — Tableaux et listes**
**Tableau : Finances par établissement**
| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `school_invoices` jointe avec `schools` et `group_school_links` |
| Colonnes | Établissement, Facturé, Encaissé, Impayés, Taux de recouvrement, Actions |
| Ordre | Facturé décroissant |
| Pagination | Oui, 20 lignes par page |
| État vide | « Aucune donnée financière » |

**G — Modales et panneaux latéraux**
**Modale : Valider une écriture**
| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-GRP-004-MODAL-001 |
| Déclencheur | Bouton « Valider » (ligne du tableau) |
| Titre | Valider l'écriture financière |
| Dimensions | 500px desktop, plein écran mobile |
| Contenu | Texte de confirmation + montant de l'écriture |
| Boutons | Annuler (secondaire, gauche), Valider (primaire, droite) |

**H — Navigation et interactions**
| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Exporter CSV » | Génération du CSV | Téléchargement du fichier | Téléchargement navigateur |
| Clic sur « Valider » | Ouverture de la modale de confirmation | Modale affichée | Même page (modale) |
| Clic sur « Confirmer validation » | Validation de l'écriture | Tableau rechargé | Même page |

**I — États et erreurs**
| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette des cartes KPI et du tableau | Aucune |
| Aucune donnée | « Aucune donnée financière » | Bouton « Exporter CSV » masqué |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Permission insuffisante | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » |

**J — Données, sécurité et permissions**
| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `school_invoices`, `school_payments` |
| Relations | `school_invoices.school_id` → `schools.id` |
| Données visibles | Données financières des établissements rattachés au groupe |
| Données modifiables | Validation des écritures (group_finance uniquement) |
| Permissions de lecture | `group.finance.read` |
| Permissions de validation | `group.finance.validate` |
| Permissions d'export | `group.finance.export` |
| Règles de confidentialité | Données financières consolidées, accès réservé aux rôles autorisés |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de l'appartenance au groupe, vérification des permissions |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'group', action_code 'GROUP_FINANCE_VALIDATED'/'GROUP_FINANCE_EXPORTED', entité 'group_finance' |

**K — Tests d'acceptation**
| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Utilisateur group_finance connecté | Accès à `/group/finance` | Tableau finances s'affiche | Tableau avec établissements, KPI financiers | Capture d'écran du tableau | PASS si le tableau s'affiche | FAIL si erreur 403/404 |
| K2 | Valider écriture | Utilisateur group_finance connecté | Clic sur « Valider », « Confirmer » | Écriture validée, tableau rechargé | Statut de l'écriture passé en validé | Capture d'écran de la validation | PASS si l'écriture est validée | FAIL si erreur de validation |
| K3 | Exporter CSV | Utilisateur group_finance connecté | Clic sur « Exporter CSV » | Fichier CSV téléchargé | Fichier CSV avec données financières | Fichier CSV téléchargé | PASS si le CSV contient les données | FAIL si fichier vide |
| K4 | Accès interdit | Utilisateur group_pedagogy | Accès direct à `/group/finance` | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### BP-GRP-005 — RH groupe (détaillé)

**A — Identité et mission**
- Identifiant : BP-GRP-005
- Nom exact : RH groupe
- Route cible : `/group/hr`
- Route existante : Oui
- Espace : Groupe
- Pôle : HR (Ressources humaines)
- Module : HR-EMP (Dossiers du personnel)
- Sous-modules : HR-EMP-01 (Dossiers du personnel)
- Rôles autorisés : group_owner, group_director, group_administration, group_auditor
- Objectif : Consultation consolidée des données RH de tous les établissements du groupe.
- Prérequis : Utilisateur authentifié, membre d'un groupe avec l'un des rôles autorisés.
- Point d'entrée : Menu latéral Groupe > Ressources humaines.
- Point de sortie : Retour au dashboard groupe.
- Sources : Tables `school_hr_employees`, `schools`, `group_school_links`.
- Statut de spécification : DÉTAILLÉ.

**B — Wireframes**
*Desktop :* Tableau du personnel par établissement avec colonnes effectif, contrats, congés en cours. Cartes KPI en haut.
*Mobile :* Cartes RH empilées, tableau en mode carte.

**C — Composition exacte**
| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom du groupe + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu latéral Groupe | Gauche | Toujours | Rôle groupe |
| C3 | Titre de page | « RH groupe » | Haut | Toujours | — |
| C4 | Cartes KPI | 3 cartes (Effectif total, Contrats actifs, Congés en cours) | Sous le titre | Toujours | Rôle autorisé |
| C5 | Tableau RH | Liste du personnel par établissement | Centre | Toujours | Rôle autorisé |

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Exporter CSV | Download | Haut droite | Bouton secondaire | group_owner, group_director, group_administration, group_auditor | group.hr.export | Toujours | Données présentes | Téléchargement CSV | Téléchargement navigateur | Filtres appliqués | Non | Fichier CSV généré | « Export terminé » | « Échec de l'export » | Aucune | Non | audit_logs (GROUP_HR_EXPORTED) | Redirection avec erreur |

**E — Formulaires**
Aucun formulaire sur cette page.

**F — Tableaux et listes**
**Tableau : Personnel par établissement**
| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `school_hr_employees` jointe avec `schools` et `group_school_links` |
| Colonnes | Établissement, Effectif, Contrats actifs, Congés en cours, Départs, Actions |
| Ordre | Effectif décroissant |
| Pagination | Oui, 20 lignes par page |
| État vide | « Aucune donnée RH » |

**G — Modales et panneaux latéraux**
Aucune modale sur cette page.

**H — Navigation et interactions**
| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Exporter CSV » | Génération du CSV | Téléchargement du fichier | Téléchargement navigateur |
| Clic sur une ligne | Ouverture du détail RH de l'école | Page détail RH | `/group/hr/[school_id]` |

**I — États et erreurs**
| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette des cartes KPI et du tableau | Aucune |
| Aucune donnée | « Aucune donnée RH » | Bouton « Exporter CSV » masqué |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Permission insuffisante | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » |

**J — Données, sécurité et permissions**
| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `school_hr_employees` |
| Relations | `school_hr_employees.school_id` → `schools.id` |
| Données visibles | Données RH des établissements rattachés au groupe |
| Données modifiables | Aucune (consultation uniquement) |
| Permissions de lecture | `group.hr.read` |
| Permissions d'export | `group.hr.export` |
| Règles de confidentialité | Données RH sensibles, accès réservé aux rôles autorisés |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de l'appartenance au groupe, vérification des permissions |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'group', action_code 'GROUP_HR_EXPORTED', entité 'group_hr' |

**K — Tests d'acceptation**
| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Utilisateur group_administration connecté | Accès à `/group/hr` | Tableau RH s'affiche | Tableau avec établissements, données RH | Capture d'écran du tableau | PASS si le tableau s'affiche | FAIL si erreur 403/404 |
| K2 | Exporter CSV | Utilisateur group_administration connecté | Clic sur « Exporter CSV » | Fichier CSV téléchargé | Fichier CSV avec données RH | Fichier CSV téléchargé | PASS si le CSV contient les données | FAIL si fichier vide |
| K3 | Accès interdit | Utilisateur group_finance | Accès direct à `/group/hr` | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### BP-GRP-006 — Pédagogie groupe (détaillé)

**A — Identité et mission**
- Identifiant : BP-GRP-006
- Nom exact : Pédagogie groupe
- Route cible : `/group/pedagogy`
- Route existante : Oui
- Espace : Groupe
- Pôle : PED (Pédagogie et vie scolaire)
- Module : PED-GRD (Notes et bulletins)
- Sous-modules : PED-GRD-01 (Évaluations chiffrées)
- Rôles autorisés : group_owner, group_director, group_pedagogy, group_auditor
- Objectif : Consultation consolidée des indicateurs pédagogiques de tous les établissements du groupe.
- Prérequis : Utilisateur authentifié, membre d'un groupe avec l'un des rôles autorisés.
- Point d'entrée : Menu latéral Groupe > Pédagogie.
- Point de sortie : Retour au dashboard groupe.
- Sources : Tables `school_classes`, `school_grades`, `schools`, `group_school_links`.
- Statut de spécification : DÉTAILLÉ.

**B — Wireframes**
*Desktop :* Tableau des indicateurs pédagogiques par établissement avec classes, matières, taux de réussite. Cartes KPI en haut.
*Mobile :* Cartes pédagogiques empilées, tableau en mode carte.

**C — Composition exacte**
| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom du groupe + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu latéral Groupe | Gauche | Toujours | Rôle groupe |
| C3 | Titre de page | « Pédagogie groupe » | Haut | Toujours | — |
| C4 | Cartes KPI | 3 cartes (Classes totales, Matières, Taux de réussite) | Sous le titre | Toujours | Rôle autorisé |
| C5 | Tableau pédagogie | Liste pédagogique par établissement | Centre | Toujours | Rôle autorisé |

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Exporter CSV | Download | Haut droite | Bouton secondaire | group_owner, group_director, group_pedagogy, group_auditor | group.pedagogy.export | Toujours | Données présentes | Téléchargement CSV | Téléchargement navigateur | Filtres appliqués | Non | Fichier CSV généré | « Export terminé » | « Échec de l'export » | Aucune | Non | audit_logs (GROUP_PEDAGOGY_EXPORTED) | Redirection avec erreur |

**E — Formulaires**
Aucun formulaire sur cette page.

**F — Tableaux et listes**
**Tableau : Pédagogie par établissement**
| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `school_classes` jointe avec `school_grades` et `schools` |
| Colonnes | Établissement, Classes, Matières, Élèves, Taux de réussite, Assiduité, Actions |
| Ordre | Taux de réussite décroissant |
| Pagination | Oui, 20 lignes par page |
| État vide | « Aucune donnée pédagogique » |

**G — Modales et panneaux latéraux**
Aucune modale sur cette page.

**H — Navigation et interactions**
| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Exporter CSV » | Génération du CSV | Téléchargement du fichier | Téléchargement navigateur |
| Clic sur une ligne | Ouverture du détail pédagogique de l'école | Page détail pédagogie | `/group/pedagogy/[school_id]` |

**I — États et erreurs**
| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette des cartes KPI et du tableau | Aucune |
| Aucune donnée | « Aucune donnée pédagogique » | Bouton « Exporter CSV » masqué |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Permission insuffisante | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » |

**J — Données, sécurité et permissions**
| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `school_classes`, `school_grades` |
| Relations | `school_classes.school_id` → `schools.id` |
| Données visibles | Données pédagogiques des établissements rattachés au groupe |
| Données modifiables | Aucune (consultation uniquement) |
| Permissions de lecture | `group.pedagogy.read` |
| Permissions d'export | `group.pedagogy.export` |
| Règles de confidentialité | Données pédagogiques consolidées sans PII individuelle détaillée |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de l'appartenance au groupe, vérification des permissions |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'group', action_code 'GROUP_PEDAGOGY_EXPORTED', entité 'group_pedagogy' |

**K — Tests d'acceptation**
| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Utilisateur group_pedagogy connecté | Accès à `/group/pedagogy` | Tableau pédagogie s'affiche | Tableau avec établissements, données pédagogiques | Capture d'écran du tableau | PASS si le tableau s'affiche | FAIL si erreur 403/404 |
| K2 | Exporter CSV | Utilisateur group_pedagogy connecté | Clic sur « Exporter CSV » | Fichier CSV téléchargé | Fichier CSV avec données pédagogiques | Fichier CSV téléchargé | PASS si le CSV contient les données | FAIL si fichier vide |
| K3 | Accès interdit | Utilisateur group_finance | Accès direct à `/group/pedagogy` | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### BP-GRP-007 — Politiques communes (détaillé)

**A — Identité et mission**
- Identifiant : BP-GRP-007
- Nom exact : Politiques communes
- Route cible : `/group/policies`
- Route existante : Oui
- Espace : Groupe
- Pôle : GOV (Gouvernance et administration)
- Module : GOV-APR (Autorisations et validations)
- Sous-modules : GOV-APR-01 (Catalogue des permissions)
- Rôles autorisés : group_owner, group_director, group_pedagogy, group_finance, group_administration, group_secretary, group_auditor
- Objectif : Consultation et gestion des politiques communes appliquées à tous les établissements du groupe.
- Prérequis : Utilisateur authentifié, membre d'un groupe avec l'un des rôles autorisés.
- Point d'entrée : Menu latéral Groupe > Politiques communes.
- Point de sortie : Retour au dashboard groupe.
- Sources : Tables `group_policy_overrides`, `schools`, `group_school_links`.
- Statut de spécification : DÉTAILLÉ.

**B — Wireframes**
*Desktop :* Liste des politiques avec nom, description, statut, établissements concernés, actions (activer, révoquer, dérogation).
*Mobile :* Liste des politiques empilée, boutons d'action en bas de chaque carte.

**C — Composition exacte**
| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom du groupe + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu latéral Groupe | Gauche | Toujours | Rôle groupe |
| C3 | Titre de page | « Politiques communes » | Haut | Toujours | — |
| C4 | Liste politiques | Cartes de politique avec nom, statut, établissements | Centre | Toujours | Rôle autorisé |
| C5 | Bouton gérer | « Gérer les politiques » | Haut droite | group_owner, group_director | Rôle avec permission manage |

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Gérer les politiques | Réglages | Haut droite | Bouton primaire | group_owner, group_director | group.policies.manage | Toujours | — | Ouverture de la gestion des politiques | Modal | Aucune | Non | Politiques gérées | « Politiques mises à jour » | « Échec de la mise à jour » | UPDATE sur group_policy_overrides | Notification aux membres | audit_logs (GROUP_POLICIES_MANAGED) | Redirection avec erreur |
| D2 | Gérer dérogation | Dérogation | Ligne politique | Bouton | group_owner, group_director, group_pedagogy, group_finance, group_administration, group_secretary | group.policies.override | Toujours | Politique existe | Ouverture du formulaire de dérogation | Modal | ID de la politique | Oui | Dérogation créée | « Dérogation créée » | « Échec de la création » | INSERT sur group_policy_overrides | Notification aux établissements | audit_logs (GROUP_POLICY_OVERRIDE_CREATED) | Redirection avec erreur |

**E — Formulaires**
**Formulaire : Créer une dérogation**
| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-GRP-007-FORM-001 |
| Titre | Créer une dérogation |
| Mode | Création |
| Ordre des champs | Politique, Établissement, Motif, Durée, Statut |
| Sections | Détails de la dérogation, Options d'application |
| Boutons | Annuler, Créer |
| Comportement après soumission | Dérogation créée, liste rechargée, modale fermée |

**Champs du formulaire :**
| ID | Nom technique | Libellé | Type | Position | Obligatoire | Format | Validation | Message d'erreur |
|----|---------------|---------|------|----------|-------------|--------|------------|------------------|
| E1 | policy_id | Politique * | Select | 1 | Oui | Énuméré | Doit exister | « Politique invalide » |
| E2 | school_id | Établissement * | Select | 2 | Oui | UUID | Doit exister | « Établissement invalide » |
| E3 | reason | Motif * | Textarea | 3 | Oui | Texte | Non blanc | « Motif requis » |
| E4 | duration | Durée | Input texte | 4 | Non | Texte | Format valide | « Durée invalide » |
| E5 | status | Statut * | Select | 5 | Oui | Énuméré | Valeur valide | « Statut invalide » |

**F — Tableaux et listes**
**Tableau : Politiques communes**
| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `group_policy_overrides` filtrée par groupe_id |
| Colonnes | Politique, Description, Statut, Établissements, Actions |
| Ordre | Nom croissant |
| Pagination | Oui, 20 lignes par page |
| État vide | « Aucune politique définie » |

**G — Modales et panneaux latéraux**
**Modale : Gérer les politiques**
| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-GRP-007-MODAL-001 |
| Déclencheur | Bouton « Gérer les politiques » |
| Titre | Gestion des politiques communes |
| Dimensions | 700px desktop, plein écran mobile |
| Contenu | Liste des politiques avec actions d'activation/révocation |
| Boutons | Fermer (secondaire, gauche), Enregistrer (primaire, droite) |

**H — Navigation et interactions**
| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Gérer les politiques » | Ouverture de la modale | Modale affichée | Même page (modale) |
| Clic sur « Gérer dérogation » | Ouverture du formulaire de dérogation | Formulaire affiché | Même page (modale) |
| Clic sur « Créer » (dérogation) | Création de la dérogation | Dérogation créée, liste rechargée | Même page |

**I — États et erreurs**
| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette de la liste | Aucune |
| Aucune donnée | « Aucune politique définie » | Bouton « Gérer les politiques » visible |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Permission insuffisante | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » |

**J — Données, sécurité et permissions**
| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `group_policy_overrides` |
| Relations | `group_policy_overrides.group_id` → `school_groups.id`, `group_policy_overrides.school_id` → `schools.id` |
| Données visibles | Politiques du groupe de l'utilisateur |
| Données modifiables | Politiques et dérogations (selon rôle) |
| Permissions de lecture | `group.policies.read` |
| Permissions de gestion | `group.policies.manage` |
| Permissions de dérogation | `group.policies.override` |
| Règles de confidentialité | Politiques visibles par tous les membres du groupe |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de l'appartenance au groupe, vérification des permissions |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'group', action_code 'GROUP_POLICIES_MANAGED'/'GROUP_POLICY_OVERRIDE_CREATED', entité 'group_policy' |

**K — Tests d'acceptation**
| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Utilisateur groupe connecté | Accès à `/group/policies` | Liste des politiques s'affiche | Tableau avec politiques, statuts, actions | Capture d'écran de la liste | PASS si la liste s'affiche | FAIL si erreur 403/404 |
| K2 | Gérer les politiques | Utilisateur group_owner connecté | Clic sur « Gérer les politiques », modification, « Enregistrer » | Politiques mises à jour | Liste rechargée avec nouvelles politiques | Capture d'écran de la modification | PASS si les politiques sont mises à jour | FAIL si erreur de validation |
| K3 | Créer dérogation | Utilisateur avec permission override | Clic sur « Gérer dérogation », remplissage, « Créer » | Dérogation créée | Nouvelle dérogation dans la liste | Capture d'écran de la création | PASS si la dérogation apparaît | FAIL si erreur de validation |
| K4 | Accès interdit | Utilisateur sans rôle groupe | Accès direct à `/group/policies` | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### BP-GRP-008 — Gestion mandats (détaillé)

**A — Identité et mission**
- Identifiant : BP-GRP-008
- Nom exact : Gestion mandats
- Route cible : `/group/members`
- Route existante : Oui
- Espace : Groupe
- Pôle : GOV (Gouvernance et administration)
- Module : GOV-NOM (Nominations et délégations)
- Sous-modules : GOV-NOM-01 (Nomination des responsables)
- Rôles autorisés : group_owner
- Objectif : Gestion des membres et mandats du groupe (6 rôles attribuables).
- Prérequis : Utilisateur authentifié, rôle group_owner.
- Point d'entrée : Menu latéral Groupe > Gestion mandats.
- Point de sortie : Retour au dashboard groupe.
- Sources : Tables `group_memberships`, `profiles`, `school_groups`.
- Statut de spécification : DÉTAILLÉ.

**B — Wireframes**
*Desktop :* Tableau des membres du groupe avec nom, email, rôle, statut, date de mandat, actions (modifier rôle, révoquer).
*Mobile :* Liste des membres empilée, boutons d'action en bas de chaque carte.

**C — Composition exacte**
| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom du groupe + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu latéral Groupe | Gauche | Toujours | Rôle groupe_owner |
| C3 | Titre de page | « Gestion mandats » | Haut | Toujours | — |
| C4 | Tableau membres | Liste des membres du groupe avec rôle et statut | Centre | Toujours | group_owner |
| C5 | Bouton inviter | « Inviter un membre » | Haut droite | group_owner | Rôle group_owner |

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Inviter un membre | Utilisateur plus | Haut droite | Bouton primaire | group_owner | group.members.manage | Toujours | — | Ouverture du formulaire d'invitation | Modal | Aucune | Non | Invitation envoyée | « Invitation envoyée » | « Échec de l'envoi » | INSERT sur group_memberships | Notification au invité | audit_logs (GROUP_MEMBER_INVITED) | Redirection avec erreur |
| D2 | Modifier rôle | Utilisateur | Ligne membre | Bouton secondaire | group_owner | group.members.manage | Toujours | Membre existe | Ouverture du formulaire de modification de rôle | Modal | ID du membre | Oui | Rôle modifié | « Rôle modifié » | « Échec de la modification » | UPDATE sur group_memberships | Notification au membre | audit_logs (GROUP_MEMBER_ROLE_CHANGED) | Redirection avec erreur |
| D3 | Révoquer mandat | Corbeille | Ligne membre | Bouton secondaire rouge | group_owner | group.members.manage | Toujours | Membre existe | Suppression du mandat | Modal de confirmation | ID du membre | Oui | Mandat révoqué | « Mandat révoqué » | « Échec de la révocation » | DELETE sur group_memberships | Notification au membre | audit_logs (GROUP_MEMBER_REVOKED) | Redirection avec erreur |

**E — Formulaires**
**Formulaire : Inviter un membre**
| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-GRP-008-FORM-001 |
| Titre | Inviter un membre |
| Mode | Création |
| Ordre des champs | Email, Rôle, Établissement, Message |
| Sections | Informations du membre, Options de mandat |
| Boutons | Annuler, Inviter |
| Comportement après soumission | Invitation envoyée, tableau rechargé, modale fermée |

**Champs du formulaire :**
| ID | Nom technique | Libellé | Type | Position | Obligatoire | Format | Validation | Message d'erreur |
|----|---------------|---------|------|----------|-------------|--------|------------|------------------|
| E1 | email | Email * | Input email | 1 | Oui | Email valide | Format email valide | « Email invalide » |
| E2 | role | Rôle * | Select | 2 | Oui | Énuméré | Valeur dans la liste des 6 rôles | « Rôle invalide » |
| E3 | school_id | Établissement | Select | 3 | Non | UUID | Doit exister si renseigné | « Établissement invalide » |
| E4 | message | Message | Textarea | 4 | Non | Texte | Longueur max 500 | « Message trop long » |

**F — Tableaux et listes**
**Tableau : Membres du groupe**
| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `group_memberships` jointe avec `profiles` |
| Colonnes | Nom, Email, Rôle, Statut, Date de mandat, Actions |
| Ordre | Nom croissant |
| Pagination | Oui, 20 lignes par page |
| État vide | « Aucun membre dans le groupe » |

**G — Modales et panneaux latéraux**
**Modale : Inviter un membre**
| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-GRP-008-MODAL-001 |
| Déclencheur | Bouton « Inviter un membre » |
| Titre | Inviter un membre au groupe |
| Dimensions | 500px desktop, plein écran mobile |
| Contenu | Formulaire E1-E4 |
| Boutons | Annuler (secondaire, gauche), Inviter (primaire, droite) |

**Modale : Confirmer révocation de mandat**
| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-GRP-008-MODAL-002 |
| Déclencheur | Bouton « Révoquer » (ligne membre) |
| Titre | Révoquer le mandat |
| Dimensions | 500px desktop, plein écran mobile |
| Contenu | Texte de confirmation + nom du membre |
| Boutons | Annuler (secondaire, gauche), Révoquer (primaire rouge, droite) |

**H — Navigation et interactions**
| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Inviter un membre » | Ouverture de la modale d'invitation | Modale affichée | Même page (modale) |
| Clic sur « Inviter » | Envoi de l'invitation | Membre ajouté au tableau | Même page |
| Clic sur « Modifier rôle » | Ouverture du formulaire de modification | Formulaire affiché | Même page (modale) |
| Clic sur « Révoquer » | Ouverture de la modale de confirmation | Modale affichée | Même page (modale) |
| Clic sur « Confirmer révocation » | Suppression du mandat | Membre retiré du tableau | Même page |

**I — États et erreurs**
| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette du tableau | Aucune |
| Aucune donnée | « Aucun membre dans le groupe » | Bouton « Inviter un membre » visible |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Permission insuffisante | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » |

**J — Données, sécurité et permissions**
| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `group_memberships` |
| Relations | `group_memberships.group_id` → `school_groups.id`, `group_memberships.user_id` → `profiles.id` |
| Données visibles | Membres du groupe de l'utilisateur (group_owner uniquement) |
| Données modifiables | Rôles et statuts des membres (group_owner uniquement) |
| Permissions de lecture | `group.members.read` |
| Permissions de gestion | `group.members.manage` |
| Règles de confidentialité | Données des membres du groupe, accès réservé au propriétaire |
| Contrôles serveur attendus | Vérification de l'authentification, vérification du rôle group_owner, vérification que l'utilisateur ne peut pas s'auto-révocier |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'group', action_code 'GROUP_MEMBER_INVITED'/'GROUP_MEMBER_ROLE_CHANGED'/'GROUP_MEMBER_REVOKED', entité 'group_membership' |

**K — Tests d'acceptation**
| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Utilisateur group_owner connecté | Accès à `/group/members` | Tableau membres s'affiche | Tableau avec membres, rôles, statuts | Capture d'écran du tableau | PASS si le tableau s'affiche | FAIL si erreur 403/404 |
| K2 | Inviter un membre | Utilisateur group_owner connecté | Clic sur « Inviter un membre », remplissage, « Inviter » | Invitation envoyée, membre ajouté | Nouvelle ligne dans le tableau | Capture d'écran de l'invitation | PASS si le membre apparaît | FAIL si erreur de validation |
| K3 | Révoquer un mandat | Utilisateur group_owner connecté | Clic sur « Révoquer », « Confirmer » | Mandat révoqué, membre retiré | Membre absent du tableau | Capture d'écran de la révocation | PASS si le membre n'apparaît plus | FAIL si le membre est toujours présent |
| K4 | Accès interdit | Utilisateur group_director | Accès direct à `/group/members` | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### BP-GRP-009 — Rattachements écoles (détaillé)

**A — Identité et mission**
- Identifiant : BP-GRP-009
- Nom exact : Rattachements écoles
- Route cible : `/group/links`
- Route existante : Oui
- Espace : Groupe
- Pôle : GOV (Gouvernance et administration)
- Module : GOV-GRP (Gouvernance de groupe)
- Sous-modules : GOV-GRP-01 (Établissements du groupe)
- Rôles autorisés : group_owner, group_director, group_auditor
- Objectif : Gestion des rattachements écoles au groupe (demander, accepter, rejeter, révoquer).
- Prérequis : Utilisateur authentifié, membre d'un groupe avec l'un des rôles autorisés.
- Point d'entrée : Menu latéral Groupe > Rattachements écoles.
- Point de sortie : Retour au dashboard groupe.
- Sources : Tables `group_school_links`, `schools`, `group_school_links_requests`.
- Statut de spécification : DÉTAILLÉ.

**B — Wireframes**
*Desktop :* Tableau des rattachements avec école, statut, date de demande, actions (accepter, rejeter, révoquer).
*Mobile :* Liste des rattachements empilée, boutons d'action en bas de chaque carte.

**C — Composition exacte**
| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom du groupe + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu latéral Groupe | Gauche | Toujours | Rôle groupe |
| C3 | Titre de page | « Rattachements écoles » | Haut | Toujours | — |
| C4 | Tableau rattachements | Liste des rattachements avec statut et actions | Centre | Toujours | Rôle autorisé |
| C5 | Bouton demander | « Demander rattachement » | Haut droite | group_owner, group_director | Rôle avec permission request |

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Demander rattachement | École plus | Haut droite | Bouton primaire | group_owner, group_director | group.links.request | Toujours | — | Ouverture du formulaire de demande | Modal | Aucune | Non | Demande envoyée | « Demande envoyée » | « Échec de l'envoi » | INSERT sur group_school_links_requests | Notification au propriétaire | audit_logs (GROUP_LINK_REQUESTED) | Redirection avec erreur |
| D2 | Accepter rattachement | Valider | Ligne rattachement | Bouton primaire | group_owner | group.links.decide | Toujours | Demande en attente | Acceptation du rattachement | Modal de confirmation | ID du rattachement | Oui | Rattachement accepté | « Rattachement accepté » | « Échec de l'acceptation » | UPDATE sur group_school_links | Notification au propriétaire école | audit_logs (GROUP_LINK_ACCEPTED) | Redirection avec erreur |
| D3 | Rejeter rattachement | Corbeille | Ligne rattachement | Bouton secondaire rouge | group_owner | group.links.decide | Toujours | Demande en attente | Rejet du rattachement | Modal de confirmation | ID du rattachement | Oui | Rattachement rejeté | « Rattachement rejeté » | « Échec du rejet » | DELETE sur group_school_links_requests | Notification au propriétaire école | audit_logs (GROUP_LINK_REJECTED) | Redirection avec erreur |

**E — Formulaires**
**Formulaire : Demander un rattachement**
| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-GRP-009-FORM-001 |
| Titre | Demander un rattachement d'école |
| Mode | Création |
| Ordre des champs | École, Motif, Date d'effet, Statut |
| Sections | Informations du rattachement, Options d'intégration |
| Boutons | Annuler, Demander |
| Comportement après soumission | Demande envoyée, tableau rechargé, modale fermée |

**Champs du formulaire :**
| ID | Nom technique | Libellé | Type | Position | Obligatoire | Format | Validation | Message d'erreur |
|----|---------------|---------|------|----------|-------------|--------|------------|------------------|
| E1 | school_id | École * | Select | 1 | Oui | UUID | Doit exister et ne pas être déjà rattachée | « École invalide » |
| E2 | reason | Motif * | Textarea | 2 | Oui | Texte | Non blanc | « Motif requis » |
| E3 | effective_date | Date d'effet * | Input date | 3 | Oui | Date | Doit être future ou actuelle | « Date invalide » |

**F — Tableaux et listes**
**Tableau : Rattachements écoles**
| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `group_school_links` jointe avec `schools` |
| Colonnes | École, Statut, Date de demande, Date d'effet, Actions |
| Ordre | Date de demande décroissante |
| Pagination | Oui, 20 lignes par page |
| État vide | « Aucun rattachement » |

**G — Modales et panneaux latéraux**
**Modale : Demander un rattachement**
| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-GRP-009-MODAL-001 |
| Déclencheur | Bouton « Demander rattachement » |
| Titre | Demander un rattachement d'école |
| Dimensions | 500px desktop, plein écran mobile |
| Contenu | Formulaire E1-E3 |
| Boutons | Annuler (secondaire, gauche), Demander (primaire, droite) |

**Modale : Confirmer acceptation/rejet**
| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-GRP-009-MODAL-002 |
| Déclencheur | Bouton « Accepter » ou « Rejeter » (ligne rattachement) |
| Titre | Confirmer la décision de rattachement |
| Dimensions | 500px desktop, plein écran mobile |
| Contenu | Texte de confirmation + nom de l'école |
| Boutons | Annuler (secondaire, gauche), Confirmer (primaire, droite) |

**H — Navigation et interactions**
| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Demander rattachement » | Ouverture de la modale de demande | Modale affichée | Même page (modale) |
| Clic sur « Demander » | Envoi de la demande | Demande créée, tableau rechargé | Même page |
| Clic sur « Accepter » | Ouverture de la modale de confirmation | Modale affichée | Même page (modale) |
| Clic sur « Confirmer acceptation » | Acceptation du rattachement | École rattachée, tableau rechargé | Même page |
| Clic sur « Rejeter » | Ouverture de la modale de confirmation | Modale affichée | Même page (modale) |
| Clic sur « Confirmer rejet » | Rejet du rattachement | Demande retirée, tableau rechargé | Même page |

**I — États et erreurs**
| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette du tableau | Aucune |
| Aucune donnée | « Aucun rattachement » | Bouton « Demander rattachement » visible |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Permission insuffisante | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » |

**J — Données, sécurité et permissions**
| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `group_school_links`, `group_school_links_requests` |
| Relations | `group_school_links.group_id` → `school_groups.id`, `group_school_links.school_id` → `schools.id` |
| Données visibles | Rattachements du groupe de l'utilisateur |
| Données modifiables | Rattachements et demandes (selon rôle) |
| Permissions de lecture | `group.links.read` |
| Permissions de demande | `group.links.request` |
| Permissions de décision | `group.links.decide` |
| Règles de confidentialité | Rattachements visibles par les membres autorisés du groupe |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de l'appartenance au groupe, vérification des permissions, consentement du propriétaire école pour l'acceptation |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'group', action_code 'GROUP_LINK_REQUESTED'/'GROUP_LINK_ACCEPTED'/'GROUP_LINK_REJECTED'/'GROUP_LINK_REVOKED', entité 'group_school_link' |

**K — Tests d'acceptation**
| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Utilisateur group_owner connecté | Accès à `/group/links` | Tableau rattachements s'affiche | Tableau avec écoles, statuts, actions | Capture d'écran du tableau | PASS si le tableau s'affiche | FAIL si erreur 403/404 |
| K2 | Demander rattachement | Utilisateur group_owner connecté | Clic sur « Demander rattachement », remplissage, « Demander » | Demande créée, apparaît dans le tableau | Nouvelle ligne avec statut en_attente | Capture d'écran de la demande | PASS si la demande apparaît | FAIL si erreur de validation |
| K3 | Accepter rattachement | Utilisateur group_owner connecté | Clic sur « Accepter », « Confirmer » | Rattachement accepté, école active | Statut passé en actif, école dans le groupe | Capture d'écran de l'acceptation | PASS si l'école est rattachée | FAIL si erreur ou refus |
| K4 | Accès interdit | Utilisateur group_pedagogy | Accès direct à `/group/links` | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### BP-GRP-010 — Journal d'audit groupe (détaillé)

**A — Identité et mission**
- Identifiant : BP-GRP-010
- Nom exact : Journal d'audit groupe
- Route cible : `/group/audit`
- Route existante : Oui
- Espace : Groupe
- Pôle : SEC (Sécurité et traçabilité)
- Module : SEC-AUD (Audit et preuves)
- Sous-modules : SEC-AUD-01 (Journal d'audit)
- Rôles autorisés : group_owner, group_auditor
- Objectif : Consultation et export du journal d'audit des actions du groupe.
- Prérequis : Utilisateur authentifié, rôle group_owner ou group_auditor.
- Point d'entrée : Menu latéral Groupe > Journal d'audit.
- Point de sortie : Retour au dashboard groupe.
- Sources : Tables `audit_logs`, `group_memberships`, `schools`.
- Statut de spécification : DÉTAILLÉ.

**B — Wireframes**
*Desktop :* Tableau d'audit avec horodatage, utilisateur, action, entité, établissement, statut. Filtres par date, utilisateur, action.
*Mobile :* Liste d'audit empilée, filtres déroulants.

**C — Composition exacte**
| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom du groupe + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu latéral Groupe | Gauche | Toujours | Rôle groupe_owner ou group_auditor |
| C3 | Titre de page | « Journal d'audit groupe » | Haut | Toujours | — |
| C4 | Cartes KPI | 3 cartes (Actions auditées, Anomalies, Exports récents) | Sous le titre | Toujours | Rôle autorisé |
| C5 | Barre de filtres | Date, Utilisateur, Action | Sous les KPI | Toujours | Rôle autorisé |
| C6 | Tableau d'audit | Liste des actions d'audit | Centre | Toujours | Rôle autorisé |

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Exporter audit | Download | Haut droite | Bouton secondaire | group_owner, group_auditor | group.audit.export | Toujours | Données présentes | Téléchargement CSV du journal d'audit | Téléchargement navigateur | Filtres appliqués | Non | Fichier CSV généré | « Export terminé » | « Échec de l'export » | Aucune | Non | audit_logs (GROUP_AUDIT_EXPORTED) | Redirection avec erreur |
| D2 | Voir détail | Voir | Ligne d'audit | Lien | group_owner, group_auditor | group.audit.read | Toujours | Entrée d'audit existe | Ouverture du détail de l'action | `/group/audit/[id]` | ID de l'entrée | Non | Détail de l'action affiché | — | — | Aucune | Non | audit_logs (GROUP_AUDIT_VIEWED) | Redirection avec erreur |

**E — Formulaires**
Aucun formulaire sur cette page.

**F — Tableaux et listes**
**Tableau : Journal d'audit du groupe**
| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `audit_logs` filtrée par groupe_id |
| Colonnes | Horodatage, Utilisateur, Action, Entité, Établissement, Statut, Détails |
| Ordre | Horodatage décroissant |
| Pagination | Oui, 50 lignes par page |
| État vide | « Aucune action auditée » |

**G — Modales et panneaux latéraux**
Aucune modale sur cette page.

**H — Navigation et interactions**
| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Exporter audit » | Génération du CSV avec filtres | Téléchargement du fichier | Téléchargement navigateur |
| Clic sur « Voir détail » | Ouverture du détail de l'action | Page détail d'audit | `/group/audit/[id]` |
| Sélection d'un filtre | Filtrage du tableau | Tableau mis à jour | Même page |

**I — États et erreurs**
| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette du tableau | Aucune |
| Aucune donnée | « Aucune action auditée » | Bouton « Exporter audit » masqué |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Permission insuffisante | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » |

**J — Données, sécurité et permissions**
| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `audit_logs` |
| Relations | `audit_logs.group_id` → `school_groups.id` (optionnel) |
| Données visibles | Actions d'audit du groupe de l'utilisateur |
| Données modifiables | Aucune (lecture seule) |
| Permissions de lecture | `group.audit.read` |
| Permissions d'export | `group.audit.export` |
| Règles de confidentialité | Journal d'audit confidentiel, accès réservé aux rôles autorisés |
| Contrôles serveur attendus | Vérification de l'authentification, vérification du rôle group_owner ou group_auditor |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'group', action_code 'GROUP_AUDIT_EXPORTED'/'GROUP_AUDIT_VIEWED', entité 'group_audit' |

**K — Tests d'acceptation**
| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Utilisateur group_auditor connecté | Accès à `/group/audit` | Tableau d'audit s'affiche | Tableau avec actions, horodatages, statuts | Capture d'écran du tableau | PASS si le tableau s'affiche | FAIL si erreur 403/404 |
| K2 | Exporter audit | Utilisateur group_auditor connecté | Clic sur « Exporter audit » | Fichier CSV téléchargé | Fichier CSV avec données d'audit filtrées | Fichier CSV téléchargé | PASS si le CSV contient les données | FAIL si fichier vide |
| K3 | Voir détail | Utilisateur group_owner connecté | Clic sur « Voir détail » (ligne d'audit) | Détail de l'action s'affiche | Page détail avec toutes les informations | Capture d'écran du détail | PASS si le détail s'affiche | FAIL si erreur ou refus |
| K4 | Accès interdit | Utilisateur group_pedagogy | Accès direct à `/group/audit` | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### BP-GRP-011 — Export CSV groupe (détaillé)

**A — Identité et mission**
- Identifiant : BP-GRP-011
- Nom exact : Export CSV groupe
- Route cible : `/group/export`
- Route existante : Oui
- Espace : Groupe
- Pôle : DOC (Documents et intégrations)
- Module : DOC-MSS (Échanges Massar)
- Sous-modules : DOC-MSS-02 (Export agrégé)
- Rôles autorisés : group_owner, group_director, group_finance, group_pedagogy, group_administration, group_secretary, group_auditor
- Objectif : Export des données du groupe au format CSV (admissions, finance, pédagogie, RH, audit).
- Prérequis : Utilisateur authentifié, membre d'un groupe avec l'un des rôles autorisés.
- Point d'entrée : Menu latéral Groupe > Export CSV.
- Point de sortie : Téléchargement du fichier CSV.
- Sources : Toutes les tables du groupe selon le domaine sélectionné.
- Statut de spécification : DÉTAILLÉ.

**B — Wireframes**
*Desktop :* Formulaire d'export avec sélection du domaine, période, format, établissements. Bouton « Exporter ». Tableau aperçu des données.
*Mobile :* Formulaire empilé verticalement, sélecteurs déroulants.

**C — Composition exacte**
| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom du groupe + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu latéral Groupe | Gauche | Toujours | Rôle groupe |
| C3 | Titre de page | « Export CSV groupe » | Haut | Toujours | — |
| C4 | Formulaire d'export | Sélecteurs de domaine, période, établissements | Centre | Toujours | Rôle autorisé |
| C5 | Bouton exporter | « Exporter CSV » | Bas droite du formulaire | Toujours | Rôle autorisé |
| C6 | Tableau aperçu | Aperçu des données à exporter | Sous le formulaire | Toujours | Données présentes |

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Exporter CSV | Download | Bas droite | Bouton primaire | group_owner, group_director, group_finance, group_pedagogy, group_administration, group_secretary, group_auditor | group.audit.export | Toujours | Données présentes et domaine sélectionné | Génération du CSV et téléchargement | Téléchargement navigateur | Filtres, domaine, établissements | Non | Fichier CSV généré et téléchargé | « Export terminé » | « Échec de l'export » | Aucune | Non | audit_logs (GROUP_EXPORT_CSV) | Redirection avec erreur |
| D2 | Aperçu données | Œil | Sous le formulaire | Bouton secondaire | group_owner, group_director, group_finance, group_pedagogy, group_administration, group_secretary, group_auditor | group.audit.read | Toujours | Domaine sélectionné | Affichage de l'aperçu des données | Même page | Domaine, filtres | Non | Tableau aperçu affiché | — | — | Aucune | Non | audit_logs (GROUP_EXPORT_PREVIEW) | Redirection avec erreur |

**E — Formulaires**
**Formulaire : Configurer l'export**
| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-GRP-011-FORM-001 |
| Titre | Configurer l'export CSV |
| Mode | Création |
| Ordre des champs | Domaine, Période, Établissements, Inclure PII |
| Sections | Sélection des données, Options d'export |
| Boutons | Annuler, Exporter CSV |
| Comportement après soumission | Génération du CSV, téléchargement automatique |

**Champs du formulaire :**
| ID | Nom technique | Libellé | Type | Position | Obligatoire | Format | Validation | Message d'erreur |
|----|---------------|---------|------|----------|-------------|--------|------------|------------------|
| E1 | domain | Domaine * | Select | 1 | Oui | Énuméré | admissions, finance, pedagogy, hr, communication, audit | « Domaine invalide » |
| E2 | period_start | Date début | Input date | 2 | Non | Date | Doit être <= date fin | « Date début invalide » |
| E3 | period_end | Date fin | Input date | 3 | Non | Date | Doit être >= date début | « Date fin invalide » |
| E4 | schools | Établissements | Select multiple | 4 | Non | UUID | Doit exister | « Établissement invalide » |
| E5 | include_pii | Inclure PII | Checkbox | 5 | Non | Booléen | — | — |

**F — Tableaux et listes**
**Tableau : Aperçu des données à exporter**
| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Requête agrégée selon le domaine sélectionné |
| Colonnes | Selon le domaine (ex: admissions : élève, établissement, statut, date) |
| Ordre | Selon le domaine |
| Pagination | Oui, 10 lignes par page (aperçu uniquement) |
| État vide | « Aucune donnée à afficher » |

**G — Modales et panneaux latéraux**
Aucune modale sur cette page.

**H — Navigation et interactions**
| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Sélection d'un domaine | Mise à jour des champs disponibles | Formulaire mis à jour | Même page |
| Clic sur « Aperçu données » | Génération de l'aperçu | Tableau aperçu affiché | Même page |
| Clic sur « Exporter CSV » | Génération et téléchargement du CSV | Fichier téléchargé | Téléchargement navigateur |

**I — États et erreurs**
| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette du formulaire | Aucune |
| Aucune donnée | « Aucune donnée à exporter » | Bouton « Exporter CSV » désactivé |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Permission insuffisante | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » |

**J — Données, sécurité et permissions**
| Attribut | Valeur |
|----------|--------|
| Entités manipulées | Toutes les tables du groupe selon le domaine |
| Relations | Selon le domaine sélectionné |
| Données visibles | Données du groupe de l'utilisateur (sans PII si option décochée) |
| Données modifiables | Aucune (export uniquement) |
| Permissions de lecture | `group.audit.read` (pour l'export) |
| Règles de confidentialité | Export sans PII par défaut, option PII réservée aux rôles autorisés |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de l'appartenance au groupe, vérification des permissions, limitation de la taille de l'export |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'group', action_code 'GROUP_EXPORT_CSV', entité 'group_export' |

**K — Tests d'acceptation**
| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Utilisateur groupe connecté | Accès à `/group/export` | Formulaire d'export s'affiche | Formulaire avec sélecteurs, bouton exporter | Capture d'écran du formulaire | PASS si le formulaire s'affiche | FAIL si erreur 403/404 |
| K2 | Exporter CSV | Utilisateur groupe connecté | Sélection du domaine, « Exporter CSV » | Fichier CSV téléchargé | Fichier CSV avec données du domaine | Fichier CSV téléchargé | PASS si le CSV contient les données | FAIL si fichier vide |
| K3 | Aperçu données | Utilisateur groupe connecté | Sélection du domaine, « Aperçu données » | Tableau aperçu affiché | Tableau avec un échantillon de données | Capture d'écran de l'aperçu | PASS si l'aperçu s'affiche | FAIL si erreur |
| K4 | Accès interdit | Utilisateur sans rôle groupe | Accès direct à `/group/export` | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### Espace Établissement (`/school`)

| ID | Écran | Route | Rôle | Module | Sous-module | Parcours |
|----|-------|-------|------|--------|-------------|----------|
| BP-SCH-001 | Tableau de bord établissement | `/school/dashboard` | owner, director, pedagogic_director, finance, school_admin, secretary, admissions, hr, communication, surveillant_general, surveillant, teacher, staff, transport_manager, canteen_manager, librarian, nurse | PIL | PIL-DAS-01 | Connexion → Dashboard |
| BP-SCH-002 | Classes | `/school/academics/classes` | owner, director, pedagogic_director, school_admin, teacher | PED | PED-CLS-02 | Dashboard → Classes |
| BP-SCH-003 | Matières | `/school/academics/subjects` | owner, director, pedagogic_director, school_admin, teacher | PED | PED-CUR-02 | Dashboard → Matières |
| BP-SCH-004 | Programmes | `/school/academics/programs` | owner, director, pedagogic_director, school_admin, teacher | PED | PED-CUR-03 | Dashboard → Programmes |
| BP-SCH-005 | Évaluations | `/school/academics/evaluations` | owner, director, pedagogic_director, school_admin, teacher | PED | PED-GRD-01 | Dashboard → Évaluations |
| BP-SCH-006 | Examens | `/school/academics/exams` | owner, director, pedagogic_director, school_admin, teacher | PED | PED-EXM-01 | Dashboard → Examens |
| BP-SCH-007 | Emplois du temps | `/school/academics/timetable` | owner, director, pedagogic_director, school_admin, teacher | PED | PED-TIM-01 | Dashboard → Emplois du temps |
| BP-SCH-008 | Années scolaires | `/school/academics/years` | owner, director, pedagogic_director, school_admin | PED | GOV-EST-03 | Dashboard → Années |
| BP-SCH-009 | Compétences | `/school/academics/competencies` | owner, director, pedagogic_director, school_admin, teacher | PED | PED-CMP-01 | Dashboard → Compétences |
| BP-SCH-010 | Admissions | `/school/admissions` | owner, director, school_admin, secretary, admissions | PED | PED-ADM-01 | Dashboard → Admissions |
| BP-SCH-011 | Réinscriptions | `/school/admissions/enrollments` | owner, director, school_admin, secretary, admissions | PED | PED-ADM-05 | Admissions → Réinscriptions |
| BP-SCH-012 | Présences | `/school/attendance` | owner, director, pedagogic_director, school_admin, secretary, teacher, surveillant_general, surveillant | PED | PED-ATT-01 | Dashboard → Présences |
| BP-SCH-013 | Catalogue | `/school/catalog` | owner, director, school_admin | GOV | GOV-EST-01 | Dashboard → Catalogue |
| BP-SCH-014 | Communication | `/school/communication` | owner, director, school_admin, secretary, admissions, hr, communication, teacher | COM | COM-MSG-01 | Dashboard → Communication |
| BP-SCH-015 | Messages | `/school/communication/messages` | owner, director, school_admin, secretary, admissions, hr, communication, teacher | COM | COM-MSG-01 | Communication → Messages |
| BP-SCH-016 | Notifications | `/school/communication/notifications` | owner, director, school_admin, secretary, admissions, hr, communication | COM | COM-NTF-03 | Communication → Notifications |
| BP-SCH-017 | Tâches | `/school/communication/tasks` | owner, director, school_admin, secretary, admissions, hr, communication | COM | GOV-TSK-01 | Communication → Tâches |
| BP-SCH-018 | Discipline | `/school/discipline` | owner, director, pedagogic_director, school_admin, surveillant_general, surveillant | PED | PED-DIS-01 | Dashboard → Discipline |
| BP-SCH-019 | Documents | `/school/documents` | owner, director, school_admin, secretary, teacher | DOC | DOC-DMS-01 | Dashboard → Documents |
| BP-SCH-020 | Tarifs | `/school/finance/fees` | owner, director, finance, school_admin | FIN | FIN-FEE-01 | Dashboard → Tarifs |
| BP-SCH-021 | Factures | `/school/finance/invoices` | owner, director, finance, school_admin | FIN | FIN-INV-01 | Dashboard → Factures |
| BP-SCH-022 | Paiements | `/school/finance/payments` | owner, director, finance, school_admin | FIN | FIN-PAY-01 | Dashboard → Paiements |
| BP-SCH-023 | Caisses | `/school/finance/cash` | owner, director, finance, school_admin | FIN | FIN-CSH-01 | Dashboard → Caisses |
| BP-SCH-024 | Dépenses | `/school/finance/expenses` | owner, director, finance, school_admin | FIN | FIN-DUN-01 | Dashboard → Dépenses |
| BP-SCH-025 | Budgets | `/school/finance/budgets` | owner, director, finance, school_admin | FIN | FIN-BUD-01 | Dashboard → Budgets |
| BP-SCH-026 | Comptabilité | `/school/finance/accounting` | owner, director, finance, school_admin | FIN | FIN-ACC-01 | Dashboard → Comptabilité |
| BP-SCH-027 | Gouvernance | `/school/governance` | owner, director, school_admin | GOV | GOV-ORG-01 | Dashboard → Gouvernance |
| BP-SCH-028 | Approbations | `/school/governance/approvals` | owner, director, school_admin | GOV | GOV-APR-01 | Gouvernance → Approbations |
| BP-SCH-029 | Audit | `/school/governance/audit` | owner, director, school_admin | SEC | SEC-AUD-01 | Gouvernance → Audit |
| BP-SCH-030 | Délégations | `/school/governance/delegations` | owner, director, school_admin | GOV | GOV-NOM-02 | Gouvernance → Délégations |
| BP-SCH-031 | Fonctionnalités | `/school/governance/features` | owner, director, school_admin | GOV | GOV-APR-01 | Gouvernance → Fonctionnalités |
| BP-SCH-032 | Membres | `/school/governance/memberships` | owner, director, school_admin | GOV | GOV-ORG-01 | Gouvernance → Membres |
| BP-SCH-033 | Organisation | `/school/governance/org` | owner, director, school_admin | GOV | GOV-ORG-01 | Gouvernance → Organisation |
| BP-SCH-034 | Permissions | `/school/governance/permissions` | owner, director, school_admin | GOV | GOV-APR-03 | Gouvernance → Permissions |
| BP-SCH-035 | Privacy | `/school/governance/privacy` | owner, director, school_admin | SEC | SEC-PRV-01 | Gouvernance → Privacy |
| BP-SCH-036 | Rôles | `/school/governance/roles` | owner, director, school_admin | GOV | GOV-ORG-02 | Gouvernance → Rôles |
| BP-SCH-037 | Sécurité | `/school/governance/security` | owner, director, school_admin | SEC | SEC-IAM-01 | Gouvernance → Sécurité |
| BP-SCH-038 | Workflows | `/school/governance/workflows` | owner, director, school_admin | GOV | GOV-TSK-03 | Gouvernance → Workflows |
| BP-SCH-039 | Notes | `/school/grades` | owner, director, pedagogic_director, school_admin, teacher, secretary | PED | PED-GRD-01 | Dashboard → Notes |
| BP-SCH-040 | Devoirs | `/school/homework` | owner, director, pedagogic_director, school_admin, teacher | PED | PED-HOM-01 | Dashboard → Devoirs |
| BP-SCH-041 | RH | `/school/hr` | owner, director, school_admin, hr | HR | HR-EMP-01 | Dashboard → RH |
| BP-SCH-042 | Carrière | `/school/hr/career` | owner, director, school_admin, hr | HR | HR-HRD-03 | RH → Carrière |
| BP-SCH-043 | Employés | `/school/hr/employees` | owner, director, school_admin, hr | HR | HR-EMP-01 | RH → Employés |
| BP-SCH-044 | Congés | `/school/hr/leaves` | owner, director, school_admin, hr | HR | HR-WRK-02 | RH → Congés |
| BP-SCH-045 | Paie | `/school/hr/payroll` | owner, director, school_admin, hr | HR | HR-PAYR-01 | RH → Paie |
| BP-SCH-046 | Qualifications | `/school/hr/qualifications` | owner, director, school_admin, hr | HR | HR-EMP-03 | RH → Qualifications |
| BP-SCH-047 | Recrutement | `/school/hr/recruitment` | owner, director, school_admin, hr | HR | HR-HRD-01 | RH → Recrutement |
| BP-SCH-048 | Logistique | `/school/logistics` | owner, director, school_admin | LOG | LOG-AST-01 | Dashboard → Logistique |
| BP-SCH-049 | Activités | `/school/logistics/activities` | owner, director, school_admin | LOG | LOG-ACT-01 | Logistique → Activités |
| BP-SCH-050 | Cantine | `/school/logistics/canteen` | owner, director, school_admin, canteen_manager | LOG | LOG-CAN-01 | Logistique → Cantine |
| BP-SCH-051 | Installations | `/school/logistics/facilities` | owner, director, school_admin | LOG | LOG-AST-01 | Logistique → Installations |
| BP-SCH-052 | Infirmerie | `/school/logistics/infirmary` | owner, director, school_admin, nurse | LOG | LOG-HLT-01 | Logistique → Infirmerie |
| BP-SCH-053 | Bibliothèque | `/school/logistics/library` | owner, director, school_admin, librarian | LOG | LOG-LIB-01 | Logistique → Bibliothèque |
| BP-SCH-054 | Transport | `/school/logistics/transport` | owner, director, school_admin, transport_manager | LOG | LOG-TRN-01 | Logistique → Transport |
| BP-SCH-055 | Massar | `/school/massar` | owner, director, school_admin | DOC | DOC-MSS-01 | Dashboard → Massar |
| BP-SCH-056 | Branding | `/school/settings/branding` | owner, director, school_admin | GOV | GOV-EST-01 | Dashboard → Branding |
| BP-SCH-057 | Élèves | `/school/students` | owner, director, pedagogic_director, school_admin, secretary, admissions, teacher | PED | PED-STU-01 | Dashboard → Élèves |
| BP-SCH-058 | Tâches | `/school/tasks` | owner, director, school_admin, teacher | GOV | GOV-TSK-01 | Dashboard → Tâches |
| BP-SCH-059 | Workspace | `/school/workspace` | owner, director, school_admin, staff | GOV | GOV-TSK-01 | Dashboard → Workspace |
| BP-SCH-060 | Rentrée | `/school/year-transition` | owner, director, school_admin | PED | GOV-EST-04 | Dashboard → Rentrée |

#### BP-SCH-001 — Tableau de bord établissement (détaillé)

**A — Identité et mission**
- Identifiant : BP-SCH-001
- Nom exact : Tableau de bord établissement
- Route cible : `/school/dashboard`
- Route existante : Oui
- Espace : Établissement
- Pôle : PIL (Direction et pilotage)
- Module : PIL-DAS (Tableaux de bord)
- Sous-modules : PIL-DAS-01 (Tableaux de bord)
- Rôles autorisés : owner, director, pedagogic_director, finance, school_admin, secretary, admissions, hr, communication, surveillant_general, surveillant, teacher, staff, transport_manager, canteen_manager, librarian, nurse
- Objectif : Vue d'ensemble de l'établissement avec indicateurs clés par domaine.
- Prérequis : Utilisateur authentifié, membre de l'établissement avec l'un des 16 rôles.
- Point d'entrée : Connexion avec rôle établissement → redirection vers `/school/dashboard`.
- Point de sortie : Navigation vers une page de l'établissement ou déconnexion.
- Sources : Tables `schools`, `students`, `enrollments`, `school_invoices`, `school_payments`, `audit_logs`.
- Statut de spécification : DÉTAILLÉ.

**B — Wireframes**
*Desktop :* Cartes KPI en haut (élèves, personnel, taux de réussite, facturé), tableaux par domaine (classes, présences, finances), alertes récentes.
*Mobile :* Cartes KPI empilées verticalement, menus déroulants par domaine.

**C — Composition exacte**
| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom de l'établissement + année scolaire + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu latéral Établissement (selon rôle) | Gauche | Toujours | Rôle établissement |
| C3 | Titre de page | « Tableau de bord établissement » | Haut, sous barre supérieure | Toujours | — |
| C4 | Sous-titre | « Pilotage de l'établissement » | Sous le titre | Toujours | — |
| C5 | Cartes KPI | 4-6 cartes selon rôle (élèves, personnel, taux réussite, facturé, encaissé, présences) | Sous le sous-titre | Toujours | Rôle établissement |
| C6 | Tableau classes | Liste des classes avec effectif et taux de réussite | Centre gauche | Toujours | Rôle avec accès classes |
| C7 | Tableau présences | Présences du jour et absences non justifiées | Centre droite | Toujours | Rôle avec accès présences |
| C8 | Tableau finances | Facturé, encaissé, impayés du mois | Bas | Toujours | Rôle avec accès finance |
| C9 | Section alertes | Alertes récentes et notifications | Bas | Toujours | Rôle établissement |

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Voir détail classe | Voir | Ligne du tableau classes | Lien | owner, director, pedagogic_director, school_admin, teacher | school.classes.read | Toujours | Classe existe | Ouverture du détail de la classe | `/school/academics/classes/[id]` | ID de la classe | Non | Détail classe affiché | — | — | Aucune | Non | audit_logs (SCHOOL_CLASS_VIEWED) | Redirection avec erreur |
| D2 | Gérer une alerte | Cloche | Carte alerte | Bouton | owner, director, surveillant_general | school.dashboard.read | Toujours | Alerte existe | Ouverture du détail de l'alerte | `/school/dashboard/alert/[id]` | ID de l'alerte | Non | Détail alerte affiché | — | — | Aucune | Non | audit_logs (SCHOOL_ALERT_VIEWED) | Redirection avec erreur |

**E — Formulaires**
Aucun formulaire sur cette page.

**F — Tableaux et listes**
**Tableau : Classes de l'établissement**
| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `school_classes` filtrée par school_id |
| Colonnes | Classe, Niveau, Effectif, Professeur principal, Taux de réussite, Actions |
| Ordre | Nom de classe croissant |
| Pagination | Oui, 20 lignes par page |
| État vide | « Aucune classe configurée » |

**Tableau : Présences du jour**
| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `school_attendance` filtrée par school_id et date du jour |
| Colonnes | Classe, Présents, Absents, Retards, Taux de présence |
| Ordre | Taux de présence croissant |
| État vide | « Aucune présence enregistrée aujourd'hui » |

**G — Modales et panneaux latéraux**
Aucune modale sur cette page.

**H — Navigation et interactions**
| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Voir détail classe » | Ouverture du détail de la classe | Page détail classe | `/school/academics/classes/[id]` |
| Clic sur « Gérer une alerte » | Ouverture du détail de l'alerte | Page détail alerte | `/school/dashboard/alert/[id]` |
| Clic sur menu « Classes » | Navigation vers classes | Page classes | `/school/academics/classes` |
| Clic sur menu « Présences » | Navigation vers présences | Page présences | `/school/attendance` |

**I — États et erreurs**
| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette des cartes KPI et des tableaux | Aucune |
| Rechargement | Même que chargement initial | Aucune |
| Aucune donnée | « Aucune donnée disponible » | Boutons du menu latéral visibles |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Erreur serveur | « Erreur serveur. Veuillez contacter l'administrateur. » | Bouton « Réessayer » |
| Session expirée | Redirection vers `/auth/login` | Connexion requise |
| Permission insuffisante | Redirection avec message d'erreur | Page d'erreur « Permissions insuffisantes » |
| Module désactivé | Entrée de menu grise ou masquée | Non applicable |
| Traitement en cours | Spinner de chargement | Aucune action possible pendant le traitement |
| Succès | Message vert « Action réussie » | Bouton « OK » pour fermer |
| Indisponibilité temporaire | « Service temporairement indisponible » | Bouton « Réessayer plus tard » |

**J — Données, sécurité et permissions**
| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `schools`, `students`, `school_classes`, `school_attendance`, `school_invoices` |
| Relations | Toutes les tables filtrées par school_id |
| Données visibles | Données de l'établissement de l'utilisateur selon son rôle |
| Données modifiables | Aucune sur cette page (consultation uniquement) |
| Permissions de lecture | `school.dashboard.read` |
| Permissions d'export | Non applicable |
| Règles de confidentialité | Données de l'établissement uniquement, isolation par school_id (RLS) |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de l'appartenance à l'établissement, vérification des permissions par rôle |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'school', action_code 'SCHOOL_DASHBOARD_VIEWED', entité 'school_dashboard' |

**K — Tests d'acceptation**
| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Utilisateur établissement connecté | Accès à `/school/dashboard` | Dashboard s'affiche avec KPI et tableaux | Tableau avec KPI, classes, présences, finances | Capture d'écran du dashboard | PASS si le dashboard s'affiche | FAIL si erreur 403/404 |
| K2 | Voir détail classe | Utilisateur avec accès classes | Clic sur « Voir détail » (ligne classe) | Détail classe s'affiche | Page détail classe affichée | Capture d'écran du détail | PASS si le détail s'affiche | FAIL si erreur ou refus |
| K3 | Accès interdit | Utilisateur sans rôle établissement | Accès direct à `/school/dashboard` | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |
| K4 | Isolation des données | Utilisateur de l'école A | Accès à `/school/dashboard` | Seules les données de l'école A s'affichent | Aucun donnée de l'école B visible | Capture d'écran du dashboard | PASS si isolation respectée | FAIL si données d'une autre école visibles |

---

#### BP-SCH-002 — Classes (détaillé)

**A — Identité et mission**
- Identifiant : BP-SCH-002
- Nom exact : Classes
- Route cible : `/school/academics/classes`
- Route existante : Oui
- Espace : Établissement
- Pôle : PED (Pédagogie et vie scolaire)
- Module : PED-CLS (Classes et scolarité)
- Sous-modules : PED-CLS-02 (Classes et groupes)
- Rôles autorisés : owner, director, pedagogic_director, school_admin, teacher
- Objectif : Gestion des classes de l'établissement (création, modification, affectation élèves/professeurs).
- Prérequis : Utilisateur authentifié, rôle avec accès aux classes.
- Point d'entrée : Menu latéral Établissement > Classes.
- Point de sortie : Retour au dashboard ou fiche d'une classe.
- Sources : Tables `school_classes`, `school_levels`, `school_profiles`.
- Statut de spécification : DÉTAILLÉ.

**B — Wireframes**
*Desktop :* Tableau des classes avec colonnes nom, niveau, effectif, professeur principal, salle, actions. Bouton « Créer une classe » en haut.
*Mobile :* Liste des classes empilée, cartes avec effectif et professeur.

**C — Composition exacte**
| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom de l'établissement + année scolaire + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu latéral Établissement | Gauche | Toujours | Rôle établissement |
| C3 | Titre de page | « Classes » | Haut | Toujours | — |
| C4 | Sous-titre | « Gestion des classes et groupes » | Sous le titre | Toujours | — |
| C5 | Bouton action | « Créer une classe » | Haut droite | Rôle avec accès écriture | Rôle owner, director, school_admin |
| C6 | Tableau classes | Liste des classes avec effectif et professeur | Centre | Toujours | Rôle avec accès lecture |
| C7 | Barre de filtres | Niveau, Professeur principal, Salle | Sous le titre | Toujours | Rôle avec accès lecture |

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Créer une classe | Plus | Haut droite | Bouton primaire | owner, director, pedagogic_director, school_admin | school.classes.create | Toujours | — | Ouverture du formulaire de création | Modal | Aucune | Non | Classe créée | « Classe créée » | « Échec de la création » | INSERT sur school_classes | Notification au directeur | audit_logs (SCHOOL_CLASS_CREATED) | Redirection avec erreur |
| D2 | Modifier une classe | Éditer | Ligne du tableau | Bouton secondaire | owner, director, pedagogic_director, school_admin | school.classes.update | Toujours | Classe existe | Ouverture du formulaire de modification | Modal | ID de la classe | Oui | Classe modifiée | « Classe modifiée » | « Échec de la modification » | UPDATE sur school_classes | Notification au directeur | audit_logs (SCHOOL_CLASS_UPDATED) | Redirection avec erreur |
| D3 | Supprimer une classe | Corbeille | Ligne du tableau | Bouton secondaire rouge | owner, director, school_admin | school.classes.delete | Toujours | Classe existe et vide | Suppression de la classe | Modal de confirmation | ID de la classe | Oui | Classe supprimée | « Classe supprimée » | « Échec de la suppression » | DELETE sur school_classes | Notification au directeur | audit_logs (SCHOOL_CLASS_DELETED) | Redirection avec erreur |
| D4 | Voir détail | Voir | Ligne du tableau | Lien | owner, director, pedagogic_director, school_admin, teacher | school.classes.read | Toujours | Classe existe | Ouverture du détail de la classe | `/school/academics/classes/[id]` | ID de la classe | Non | Détail classe affiché | — | — | Aucune | Non | audit_logs (SCHOOL_CLASS_VIEWED) | Redirection avec erreur |

**E — Formulaires**
**Formulaire : Créer/Modifier une classe**
| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SCH-002-FORM-001 |
| Titre | Créer une classe / Modifier une classe |
| Mode | Création ou Modification |
| Ordre des champs | Nom, Niveau, Salle, Professeur principal, Effectif max |
| Sections | Informations de la classe, Affectations |
| Boutons | Annuler, Enregistrer |
| Comportement après soumission | Classe créée/modifiée, tableau rechargé, modale fermée |

**Champs du formulaire :**
| ID | Nom technique | Libellé | Type | Position | Obligatoire | Format | Validation | Message d'erreur |
|----|---------------|---------|------|----------|-------------|--------|------------|------------------|
| E1 | name | Nom * | Input texte | 1 | Oui | Texte | 3-50 caractères, non blanc | « Nom requis » |
| E2 | level_id | Niveau * | Select | 2 | Oui | UUID | Doit exister | « Niveau invalide » |
| E3 | room | Salle | Input texte | 3 | Non | Texte | 1-20 caractères | « Salle invalide » |
| E4 | head_teacher_id | Professeur principal | Select | 4 | Non | UUID | Doit être un enseignant | « Professeur invalide » |
| E5 | max_students | Effectif max | Input numérique | 5 | Non | Entier | 1-60 | « Effectif invalide » |

**F — Tableaux et listes**
**Tableau : Classes de l'établissement**
| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `school_classes` filtrée par school_id |
| Colonnes | Nom, Niveau, Salle, Professeur principal, Effectif, Actions |
| Ordre | Nom croissant |
| Pagination | Oui, 20 lignes par page |
| État vide | « Aucune classe configurée » |

**G — Modales et panneaux latéraux**
**Modale : Créer/Modifier une classe**
| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SCH-002-MODAL-001 |
| Déclencheur | Bouton « Créer une classe » ou « Modifier » |
| Titre | Créer une classe / Modifier une classe |
| Dimensions | 500px desktop, plein écran mobile |
| Contenu | Formulaire E1-E5 |
| Boutons | Annuler (secondaire, gauche), Enregistrer (primaire, droite) |

**Modale : Confirmer suppression**
| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SCH-002-MODAL-002 |
| Déclencheur | Bouton « Supprimer » |
| Titre | Supprimer la classe |
| Dimensions | 450px desktop, plein écran mobile |
| Contenu | Texte de confirmation + nom de la classe |
| Boutons | Annuler (secondaire, gauche), Supprimer (primaire rouge, droite) |

**H — Navigation et interactions**
| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Créer une classe » | Ouverture du formulaire de création | Modale affichée | Même page (modale) |
| Clic sur « Enregistrer » | Création de la classe | Classe créée, tableau rechargé | Même page |
| Clic sur « Modifier » | Ouverture du formulaire de modification | Modale affichée avec données actuelles | Même page (modale) |
| Clic sur « Supprimer » | Ouverture de la modale de confirmation | Modale affichée | Même page (modale) |
| Clic sur « Voir détail » | Ouverture du détail de la classe | Page détail classe | `/school/academics/classes/[id]` |

**I — États et erreurs**
| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette du tableau | Aucune |
| Aucune donnée | « Aucune classe configurée » | Bouton « Créer une classe » visible |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Permission insuffisante | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » |
| Doublon | « Une classe avec ce nom existe déjà » | Corriger le nom |

**J — Données, sécurité et permissions**
| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `school_classes` |
| Relations | `school_classes.level_id` → `school_levels.id`, `school_classes.head_teacher_id` → `profiles.id` |
| Données visibles | Classes de l'établissement de l'utilisateur |
| Données modifiables | Classes de l'établissement (selon rôle) |
| Permissions de lecture | `school.classes.read` |
| Permissions de création | `school.classes.create` |
| Permissions de modification | `school.classes.update` |
| Permissions de suppression | `school.classes.delete` |
| Règles de confidentialité | Données des classes de l'établissement uniquement (RLS par school_id) |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de l'appartenance à l'établissement, vérification des permissions |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'school', action_code 'SCHOOL_CLASS_CREATED'/'SCHOOL_CLASS_UPDATED'/'SCHOOL_CLASS_DELETED', entité 'school_class' |

**K — Tests d'acceptation**
| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Utilisateur avec accès classes | Accès à `/school/academics/classes` | Tableau des classes s'affiche | Tableau avec classes, effectifs, professeurs | Capture d'écran du tableau | PASS si le tableau s'affiche | FAIL si erreur 403/404 |
| K2 | Créer une classe | Utilisateur avec permission create | Clic sur « Créer une classe », remplissage, « Enregistrer » | Classe créée, apparaît dans le tableau | Nouvelle ligne dans le tableau | Capture d'écran de la création | PASS si la classe apparaît | FAIL si erreur de validation |
| K3 | Modifier une classe | Utilisateur avec permission update | Clic sur « Modifier », changement, « Enregistrer » | Classe modifiée, tableau rechargé | Données modifiées dans le tableau | Capture d'écran de la modification | PASS si la classe est modifiée | FAIL si erreur de validation |
| K4 | Supprimer une classe | Utilisateur avec permission delete | Clic sur « Supprimer », « Confirmer » | Classe supprimée, retirée du tableau | Classe absente du tableau | Capture d'écran de la suppression | PASS si la classe n'apparaît plus | FAIL si la classe est toujours présente |
| K5 | Accès interdit | Utilisateur sans rôle établissement | Accès direct à `/school/academics/classes` | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### BP-SCH-003 — Matières (détaillé)

**A — Identité et mission**
- Identifiant : BP-SCH-003
- Nom exact : Matières
- Route cible : `/school/academics/subjects`
- Route existante : Oui
- Espace : Établissement
- Pôle : PED (Pédagogie et vie scolaire)
- Module : PED-CUR (Programmes et matières)
- Sous-modules : PED-CUR-02 (Matières et coefficients)
- Rôles autorisés : owner, director, pedagogic_director, school_admin, teacher
- Objectif : Gestion des matières enseignées dans l'établissement avec coefficients.
- Prérequis : Utilisateur authentifié, rôle avec accès aux matières.
- Point d'entrée : Menu latéral Établissement > Matières.
- Point de sortie : Retour au dashboard ou fiche d'une matière.
- Sources : Tables `school_subjects`, `school_coefficients`.
- Statut de spécification : DÉTAILLÉ.

**B — Wireframes**
*Desktop :* Tableau des matières avec colonnes nom, code, coefficient, catégorie, actions. Bouton « Créer une matière » en haut.
*Mobile :* Liste des matières empilée, cartes avec nom et coefficient.

**C — Composition exacte**
| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom de l'établissement + année scolaire + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu latéral Établissement | Gauche | Toujours | Rôle établissement |
| C3 | Titre de page | « Matières » | Haut | Toujours | — |
| C4 | Sous-titre | « Gestion des matières et coefficients » | Sous le titre | Toujours | — |
| C5 | Bouton action | « Créer une matière » | Haut droite | Rôle avec accès écriture | Rôle owner, director, school_admin |
| C6 | Tableau matières | Liste des matières avec coefficient et catégorie | Centre | Toujours | Rôle avec accès lecture |
| C7 | Barre de filtres | Catégorie, Niveau | Sous le titre | Toujours | Rôle avec accès lecture |

**D — Boutons et actions**
| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Créer une matière | Plus | Haut droite | Bouton primaire | owner, director, pedagogic_director, school_admin | school.subjects.create | Toujours | — | Ouverture du formulaire de création | Modal | Aucune | Non | Matière créée | « Matière créée » | « Échec de la création » | INSERT sur school_subjects | Notification au directeur | audit_logs (SCHOOL_SUBJECT_CREATED) | Redirection avec erreur |
| D2 | Modifier une matière | Éditer | Ligne du tableau | Bouton secondaire | owner, director, pedagogic_director, school_admin | school.subjects.update | Toujours | Matière existe | Ouverture du formulaire de modification | Modal | ID de la matière | Oui | Matière modifiée | « Matière modifiée » | « Échec de la modification » | UPDATE sur school_subjects | Notification au directeur | audit_logs (SCHOOL_SUBJECT_UPDATED) | Redirection avec erreur |
| D3 | Supprimer une matière | Corbeille | Ligne du tableau | Bouton secondaire rouge | owner, director, school_admin | school.subjects.delete | Toujours | Matière existe et non utilisée | Suppression de la matière | Modal de confirmation | ID de la matière | Oui | Matière supprimée | « Matière supprimée » | « Échec de la suppression » | DELETE sur school_subjects | Notification au directeur | audit_logs (SCHOOL_SUBJECT_DELETED) | Redirection avec erreur |
| D4 | Voir détail | Voir | Ligne du tableau | Lien | owner, director, pedagogic_director, school_admin, teacher | school.subjects.read | Toujours | Matière existe | Ouverture du détail de la matière | `/school/academics/subjects/[id]` | ID de la matière | Non | Détail matière affiché | — | — | Aucune | Non | audit_logs (SCHOOL_SUBJECT_VIEWED) | Redirection avec erreur |

**E — Formulaires**
**Formulaire : Créer/Modifier une matière**
| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SCH-003-FORM-001 |
| Titre | Créer une matière / Modifier une matière |
| Mode | Création ou Modification |
| Ordre des champs | Nom, Code, Catégorie, Coefficient, Description |
| Sections | Informations de la matière, Coefficient et catégorie |
| Boutons | Annuler, Enregistrer |
| Comportement après soumission | Matière créée/modifiée, tableau rechargé, modale fermée |

**Champs du formulaire :**
| ID | Nom technique | Libellé | Type | Position | Obligatoire | Format | Validation | Message d'erreur |
|----|---------------|---------|------|----------|-------------|--------|------------|------------------|
| E1 | name | Nom * | Input texte | 1 | Oui | Texte | 3-100 caractères | « Nom requis » |
| E2 | code | Code * | Input texte | 2 | Oui | Texte | 2-10 caractères alphanumériques, unique | « Code requis ou déjà utilisé » |
| E3 | category | Catégorie * | Select | 3 | Oui | Énuméré | Valeur dans la liste | « Catégorie invalide » |
| E4 | coefficient | Coefficient * | Input décimal | 4 | Oui | Décimal | 0.1-10.0, 2 décimales | « Coefficient invalide » |
| E5 | description | Description | Textarea | 5 | Non | Texte | 0-500 caractères | « Description trop longue » |

**F — Tableaux et listes**
**Tableau : Matières de l'établissement**
| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `school_subjects` filtrée par school_id |
| Colonnes | Nom, Code, Catégorie, Coefficient, Actions |
| Ordre | Nom croissant |
| Pagination | Oui, 20 lignes par page |
| État vide | « Aucune matière configurée » |

**G — Modales et panneaux latéraux**
**Modale : Créer/Modifier une matière**
| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SCH-003-MODAL-001 |
| Déclencheur | Bouton « Créer une matière » ou « Modifier » |
| Titre | Créer une matière / Modifier une matière |
| Dimensions | 500px desktop, plein écran mobile |
| Contenu | Formulaire E1-E5 |
| Boutons | Annuler (secondaire, gauche), Enregistrer (primaire, droite) |

**Modale : Confirmer suppression**
| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-SCH-003-MODAL-002 |
| Déclencheur | Bouton « Supprimer » |
| Titre | Supprimer la matière |
| Dimensions | 450px desktop, plein écran mobile |
| Contenu | Texte de confirmation + nom de la matière |
| Boutons | Annuler (secondaire, gauche), Supprimer (primaire rouge, droite) |

**H — Navigation et interactions**
| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Créer une matière » | Ouverture du formulaire de création | Modale affichée | Même page (modale) |
| Clic sur « Enregistrer » | Création de la matière | Matière créée, tableau rechargé | Même page |
| Clic sur « Modifier » | Ouverture du formulaire de modification | Modale affichée avec données actuelles | Même page (modale) |
| Clic sur « Supprimer » | Ouverture de la modale de confirmation | Modale affichée | Même page (modale) |
| Clic sur « Voir détail » | Ouverture du détail de la matière | Page détail matière | `/school/academics/subjects/[id]` |

**I — États et erreurs**
| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette du tableau | Aucune |
| Aucune donnée | « Aucune matière configurée » | Bouton « Créer une matière » visible |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Permission insuffisante | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » |
| Doublon | « Une matière avec ce code existe déjà » | Corriger le code |

**J — Données, sécurité et permissions**
| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `school_subjects`, `school_coefficients` |
| Relations | `school_subjects.school_id` → `schools.id` |
| Données visibles | Matières de l'établissement de l'utilisateur |
| Données modifiables | Matières de l'établissement (selon rôle) |
| Permissions de lecture | `school.subjects.read` |
| Permissions de création | `school.subjects.create` |
| Permissions de modification | `school.subjects.update` |
| Permissions de suppression | `school.subjects.delete` |
| Règles de confidentialité | Données des matières de l'établissement uniquement (RLS par school_id) |
| Contrôles serveur attendus | Vérification de l'authentification, vérification de l'appartenance à l'établissement, vérification des permissions, unicité du code par établissement |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'school', action_code 'SCHOOL_SUBJECT_CREATED'/'SCHOOL_SUBJECT_UPDATED'/'SCHOOL_SUBJECT_DELETED', entité 'school_subject' |

**K — Tests d'acceptation**
| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Utilisateur avec accès matières | Accès à `/school/academics/subjects` | Tableau des matières s'affiche | Tableau avec matières, codes, coefficients | Capture d'écran du tableau | PASS si le tableau s'affiche | FAIL si erreur 403/404 |
| K2 | Créer une matière | Utilisateur avec permission create | Clic sur « Créer une matière », remplissage, « Enregistrer » | Matière créée, apparaît dans le tableau | Nouvelle ligne dans le tableau | Capture d'écran de la création | PASS si la matière apparaît | FAIL si erreur de validation |
| K3 | Modifier une matière | Utilisateur avec permission update | Clic sur « Modifier », changement, « Enregistrer » | Matière modifiée, tableau rechargé | Données modifiées dans le tableau | Capture d'écran de la modification | PASS si la matière est modifiée | FAIL si erreur de validation |
| K4 | Supprimer une matière | Utilisateur avec permission delete | Clic sur « Supprimer », « Confirmer » | Matière supprimée, retirée du tableau | Matière absente du tableau | Capture d'écran de la suppression | PASS si la matière n'apparaît plus | FAIL si la matière est toujours présente |
| K5 | Accès interdit | Utilisateur sans rôle établissement | Accès direct à `/school/academics/subjects` | Redirection avec erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |

---

#### Espace Portail Enseignant (`/portal/teacher`)

| ID | Écran | Route | Rôle | Module | Sous-module | Parcours |
|----|-------|-------|------|--------|-------------|----------|
| BP-PRT-001 | Tableau de bord enseignant | `/portal/teacher` | teacher | PIL | PIL-DAS-01 | Connexion → Dashboard |
| BP-PRT-002 | Mes classes | `/portal/teacher/agenda` | teacher | PED | PED-CLS-02 | Dashboard → Mes classes |
| BP-PRT-003 | Emploi du temps | `/portal/teacher/timetable` | teacher | PED | PED-TIM-01 | Dashboard → Emploi du temps |
| BP-PRT-004 | Appel et présences | `/portal/teacher/attendance` | teacher | PED | PED-ATT-01 | Dashboard → Appel |
| BP-PRT-005 | Devoirs et contenus | `/portal/teacher/homework` | teacher | PED | PED-HOM-01 | Dashboard → Devoirs |
| BP-PRT-006 | Évaluations et notes | `/portal/teacher/grades` | teacher | PED | PED-GRD-01 | Dashboard → Évaluations |
| BP-PRT-007 | Messagerie | `/portal/teacher/messages` | teacher | COM | COM-MSG-01 | Dashboard → Messagerie |
| BP-PRT-008 | Cahier de texte | `/portal/teacher/resources` | teacher | PED | PED-LMS-01 | Dashboard → Cahier de texte |
| BP-PRT-009 | Mes documents | `/portal/teacher/documents` | teacher | DOC | DOC-DMS-01 | Dashboard → Mes documents |
| BP-PRT-010 | Mon profil | `/portal/teacher/profile` | teacher | SEC | SEC-IAM-01 | Dashboard → Mon profil |

#### Espace Portail Parent (`/portal/parent`)

| ID | Écran | Route | Rôle | Module | Sous-module | Parcours |
|----|-------|-------|------|--------|-------------|----------|
| BP-PAR-001 | Tableau de bord parent | `/portal/parent` | parent | PIL | PIL-DAS-01 | Connexion → Dashboard |
| BP-PAR-002 | Mes enfants | `/portal/parent/children` | parent | PED | PED-STU-01 | Dashboard → Mes enfants |
| BP-PRT-002 | Emploi du temps enfant | `/portal/parent/timetable` | parent | PED | PED-TIM-01 | Mes enfants → Emploi du temps |
| BP-PAR-003 | Cours et ressources | `/portal/parent/resources` | parent | PED | PED-LMS-01 | Mes enfants → Cours |
| BP-PAR-004 | Devoirs | `/portal/parent/homework` | parent | PED | PED-HOM-01 | Mes enfants → Devoirs |
| BP-PAR-005 | Notes et résultats | `/portal/parent/grades` | parent | PED | PED-GRD-01 | Mes enfants → Notes |
| BP-PAR-006 | Bulletins | `/portal/parent/bulletins` | parent | PED | PED-GRD-05 | Mes enfants → Bulletins |
| BP-PAR-007 | Absences et retards | `/portal/parent/attendance` | parent | PED | PED-ATT-01 | Mes enfants → Absences |
| BP-PAR-008 | Discipline | `/portal/parent/discipline` | parent | PED | PED-DIS-01 | Mes enfants → Discipline |
| BP-PAR-009 | Finance | `/portal/parent/finance` | parent | FIN | FIN-INV-01 | Mes enfants → Finance |
| BP-PAR-010 | Autorisations | `/portal/parent/authorizations` | parent | SEC | SEC-PRV-02 | Mes enfants → Autorisations |
| BP-PAR-011 | Transport | `/portal/parent/transport` | parent | LOG | LOG-TRN-01 | Mes enfants → Transport |
| BP-PAR-012 | Cantine | `/portal/parent/canteen` | parent | LOG | LOG-CAN-01 | Mes enfants → Cantine |
| BP-PAR-013 | Santé scolaire | `/portal/parent/health` | parent | LOG | LOG-HLT-01 | Mes enfants → Santé |
| BP-PAR-014 | Documents | `/portal/parent/documents` | parent | DOC | DOC-DMS-01 | Mes enfants → Documents |
| BP-PAR-015 | Messagerie | `/portal/parent/messages` | parent | COM | COM-MSG-01 | Mes enfants → Messagerie |
| BP-PAR-016 | Agenda et événements | `/portal/parent/calendar` | parent | COM | COM-CAL-01 | Mes enfants → Agenda |
| BP-PAR-017 | Notifications | `/portal/parent/notifications` | parent | COM | COM-NTF-03 | Mes enfants → Notifications |
| BP-PAR-018 | Mon profil | `/portal/parent/profile` | parent | SEC | SEC-IAM-01 | Mes enfants → Mon profil |

#### Espace Portail Élève (`/portal/student`)

| ID | Écran | Route | Rôle | Module | Sous-module | Parcours |
|----|-------|-------|------|--------|-------------|----------|
| BP-STU-001 | Tableau de bord élève | `/portal/student` | student | PIL | PIL-DAS-01 | Connexion → Dashboard |
| BP-STU-002 | Mes matières | `/portal/student/subjects` | student | PED | PED-CUR-02 | Dashboard → Mes matières |
| BP-STU-003 | Emploi du temps | `/portal/student/timetable` | student | PED | PED-TIM-01 | Dashboard → Emploi du temps |
| BP-STU-004 | Cours et ressources | `/portal/student/resources` | student | PED | PED-LMS-01 | Dashboard → Cours |
| BP-STU-005 | Cahier de texte | `/portal/student/homework` | student | PED | PED-HOM-01 | Dashboard → Cahier de texte |
| BP-STU-006 | Devoirs | `/portal/student/assignments` | student | PED | PED-HOM-02 | Dashboard → Devoirs |
| BP-STU-007 | Évaluations | `/portal/student/evaluations` | student | PED | PED-GRD-01 | Dashboard → Évaluations |
| BP-STU-008 | Notes et résultats | `/portal/student/grades` | student | PED | PED-GRD-01 | Dashboard → Notes |
| BP-STU-009 | Bulletins | `/portal/student/bulletins` | student | PED | PED-GRD-05 | Dashboard → Bulletins |
| BP-STU-010 | Assiduité | `/portal/student/attendance` | student | PED | PED-ATT-01 | Dashboard → Assiduité |
| BP-STU-011 | Discipline | `/portal/student/discipline` | student | PED | PED-DIS-01 | Dashboard → Discipline |
| BP-STU-012 | Bibliothèque | `/portal/student/library` | student | LOG | LOG-LIB-01 | Dashboard → Bibliothèque |
| BP-STU-013 | Transport | `/portal/student/transport` | student | LOG | LOG-TRN-01 | Dashboard → Transport |
| BP-STU-014 | Cantine | `/portal/student/canteen` | student | LOG | LOG-CAN-01 | Dashboard → Cantine |
| BP-STU-015 | Mes demandes | `/portal/student/requests` | student | GOV | GOV-TSK-01 | Dashboard → Mes demandes |
| BP-STU-016 | Messagerie | `/portal/student/messages` | student | COM | COM-MSG-01 | Dashboard → Messagerie |
| BP-STU-017 | Agenda | `/portal/student/calendar` | student | COM | COM-CAL-01 | Dashboard → Agenda |
| BP-STU-018 | Notifications | `/portal/student/notifications` | student | COM | COM-NTF-03 | Dashboard → Notifications |
| BP-STU-019 | Mon profil | `/portal/student/profile` | student | SEC | SEC-IAM-01 | Dashboard → Mon profil |

### 09.3 Nombre total d'écrans cibles

| Espace | Nombre d'écrans |
|--------|-----------------|
| Super Admin Interface 1 | 15 |
| Super Admin Interface 2 | 12 |
| Groupe | 11 |
| Établissement | 60 |
| Portail Enseignant | 10 |
| Portail Parent | 18 |
| Portail Élève | 19 |
| **Total** | **145 écrans** |

Le nombre de 150 écrans mentionné précédemment est donc confirmé (145 écrans principaux + environ 5 écrans d'erreur/confirmation/modales transversales).

---

---

## 10 — Contrat A-K obligatoire pour chaque page

### 10.1 Présentation

Chaque écran cible doit faire l'objet d'un contrat A-K détaillant les 11 sections suivantes :
- A : Identité et mission
- B : Wireframes (desktop et mobile)
- C : Composition exacte
- D : Boutons et actions
- E : Formulaires
- F : Tableaux et listes
- G : Modales et panneaux latéraux
- H : Navigation et interactions
- I : États et erreurs
- J : Données, sécurité et permissions
- K : Tests d'acceptation

Une page ne peut être déclarée complète que si les 11 sections sont renseignées.

### 10.2 Exemple de contrat A-K : Page Finance — Encaissements

#### A — Identité et mission

| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-FIN-ENC-001 |
| Nom exact | Encaissements scolaires |
| Route cible | `/school/finance/payments` |
| Route existante | `/school/finance/payments` (présente dans le code) |
| Espace | Établissement |
| Pôle | FIN (Finance scolaire et comptabilité) |
| Module | FIN-PAY (Encaissements) |
| Sous-modules | FIN-PAY-01 (Espèces et chèques), FIN-PAY-02 (Virements), FIN-PAY-04 (Affectation des règlements), FIN-PAY-05 (Annulations et remboursements) |
| Rôles autorisés | owner, director, finance, school_admin |
| Objectif | Saisir, consulter et gérer les encaissements scolaires (espèces, chèques, virements) |
| Prérequis | Établissement actif, module M05 activé, utilisateur authentifié avec permission finance.read |
| Point d'entrée | Menu latéral Finance > Encaissements |
| Point de sortie | Retour au tableau de bord financier ou fiche élève |
| Sources | Tables `school_payments`, `school_invoices`, `students` |
| Statut de spécification | PROPOSÉ |

#### B — Wireframes

**Wireframe desktop :**
```
+--------------------------------------------------------------+
| Logo | École active | Année scolaire | Notifications | Profil |
+------------------+-------------------------------------------+
| MENU FINANCE     | Finance > Encaissements          [Nouvel encaissement]  |
|                  |                                           |
| Tableau de bord  | [Encaissé] [Restant dû] [Impayés]          |
| Tarifs et frais  |                                           |
| Facturation      | Recherche élève : [________________]     |
| Encaissements >  | Classe [Toutes v]  Période [________]     |
| Caisse           | Statut [Tous v]    [Réinitialiser]        |
| Dépenses         |                                           |
| Rapports         | [Exporter]                                |
|                  |-------------------------------------------|
|                  | Date | Élève | Facture | Montant | Statut |
|                  |-------------------------------------------|
|                  | 01/09 | Alice | FAC-001 | 500 MAD | Payé   |
|                  | 02/09 | Bob   | FAC-002 | 300 MAD | Partiel|
|                  | ...                              | [...]  |
|                  |-------------------------------------------|
|                  | Résultats                  < 1 2 3 >     |
+------------------+-------------------------------------------+
```

**Wireframe de modale « Nouvel encaissement » :**
```
+------------------------------------------------+
| Nouvel encaissement                         [X] |
|------------------------------------------------|
| Élève *           [Rechercher un élève       v] |
| Facture *         [Sélectionner une facture  v] |
|                                                |
| Montant facturé :                     2 000 MAD |
| Déjà payé :                             500 MAD |
| Reste à payer :                       1 500 MAD |
|                                                |
| Montant reçu *    [__________________________] |
| Mode paiement *   [Sélectionner              v] |
| Date *            [__________________________] |
| Référence         [__________________________] |
| Observation       [__________________________] |
|                                                |
|                    [Annuler] [Enregistrer]     |
+------------------------------------------------+
```

**Wireframe mobile :**
```
[Logo] [Menu] [Profil]
+--------------------------+
| Encaissements            |
|                          |
| [Filtrer] [Nouveau]      |
|                          |
| [Encaissé] [Restant dû]  |
| [Impayés]                |
|                          |
| Alice · FAC-001 · 500 MAD|
|   Payé                   |
| Bob · FAC-002 · 300 MAD  |
|   Partiel                |
|                          |
| [1  2  3]                |
+--------------------------+
```

#### C — Composition exacte

| Zone | Composant | Type | Position | Conditions d'affichage | Dépendances |
|------|-----------|------|----------|------------------------|-------------|
| C1 | Barre supérieure | Logo + nom établissement + année scolaire + notifications + profil | Haut | Toujours | — |
| C2 | Menu latéral | Menu Finance | Gauche | Toujours | Rôle autorisé, module M05 activé |
| C3 | Titre de page | « Encaissements » | Haut, sous barre supérieure | Toujours | — |
| C4 | Sous-titre | « Gestion des encaissements scolaires » | Sous le titre | Toujours | — |
| C5 | Fil d'Ariane | Finance > Encaissements | Sous le sous-titre | Toujours | — |
| C6 | Bouton action | « Nouvel encaissement » | Haut à droite | Toujours | Permission finance.create |
| C7 | Cartes KPI | 3 cartes (Encaissé, Restant dû, Impayés) | Sous le fil d'Ariane | Toujours | — |
| C8 | Barre de filtres | Recherche élève, Classe, Période, Statut | Sous les KPI | Toujours | — |
| C9 | Bouton export | « Exporter » | Sous les filtres, à droite | Toujours | Permission finance.export |
| C10 | Tableau | Liste des encaissements | Centre | Toujours | — |
| C11 | Pagination | < 1 2 3 > | Sous le tableau | Toujours | — |

#### D — Boutons et actions

| ID | Libellé | Icône | Position | Type | Rôles | Permission | Visible si | Activé si | Action au clic | Destination | Données transmises | Confirmation | Résultat attendu | Message succès | Message erreur | Modification données | Notification | Audit | Refus permission |
|----|---------|-------|----------|------|-------|----------|------------|------------|--------------|-------------|-------------------|-------------|------------------|----------------|----------------|---------------------|------------|-------|------------------|
| D1 | Nouvel encaissement | Plus | Haut à droite | Bouton primaire | owner, director, finance, school_admin | finance.create | Toujours | Module M05 actif | Ouvre modale « Nouvel encaissement » | Modale | Données du formulaire | Oui, confirmation | Enregistrement de l'encaissement | « Encaissement enregistré » | « Échec de l'enregistrement » | INSERT sur school_payments | Notification à l'élève/famille | Écriture audit_logs | Redirection avec erreur « Permissions insuffisantes » |
| D2 | Exporter | Download | Sous filtres, droite | Bouton secondaire | owner, director, finance, school_admin | finance.export | Toujours | Module M05 actif | Téléchargement CSV des encaissements filtrés | Téléchargement navigateur | Filtres appliqués | Non | Génération du fichier CSV | « Export terminé » | « Échec de l'export » | Aucune (lecture seule) | Non | Lecture audit_logs | Redirection avec erreur |
| D3 | Réinitialiser les filtres | Refresh | Sous filtres | Bouton secondaire | owner, director, finance, school_admin | finance.read | Toujours | Module M05 actif | Remise à zéro des filtres | Même page | Aucune | Non | Filtres remis à zéro | « Filtres réinitialisés » | — | Aucune | Non | Non | Redirection avec erreur |
| D4 | Voir détail encaissement | Voir | Ligne du tableau | Lien | owner, director, finance, school_admin | finance.read | Toujours | Module M05 actif | Ouverture de la fiche détaillée de l'encaissement | Page de détail | ID de l'encaissement | Non | Affichage des détails | — | — | Aucune | Non | Lecture audit_logs | Redirection avec erreur |

#### E — Formulaires

**Formulaire : Nouvel encaissement**

| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-FIN-ENC-FORM-001 |
| Titre | Nouvel encaissement |
| Mode | Création |
| Ordre des champs | Élève, Facture, Montant reçu, Mode paiement, Date, Référence, Observation |
| Sections | Informations de l'élève, Informations du paiement |
| Boutons | Annuler, Enregistrer |
| Comportement après soumission | Rechargement du tableau, message de succès, fermeture de la modale |
| Comportement après annulation | Fermeture de la modale sans modification |
| Gestion des modifications non enregistrées | Alerte si l'utilisateur tente de quitter sans enregistrer |

**Champs du formulaire :**

| ID | Nom technique | Libellé | Type | Position | Valeur initiale | Placeholder | Obligatoire | Lecture seule | Format | Longueur min | Longueur max | Valeurs autorisées | Source des options | Règles de dépendance | Validation | Unicité | Normalisation | Message d'erreur | Lecture si | Modification si | Persistance attendue |
|----|---------------|---------|------|----------|-----------------|-------------|-------------|---------------|--------|--------------|--------------|-------------------|-------------------|---------------------|------------|---------|-------------|----------------|------------|-----------------|---------------------|
| E1 | student_id | Élève * | Select avec recherche | 1 | Vide | « Rechercher un élève » | Oui | Non | UUID | — | — | Élèves de l'école | Table students, filtrés par school_id | Doit exister et appartenir à l'école | Doit être un UUID valide | Non | Trim | « Élève invalide » | Toujours | Toujours | INSERT sur school_payments.student_id |
| E2 | invoice_id | Facture * | Select | 2 | Vide | « Sélectionner une facture » | Oui | Non | UUID | — | — | Factures non soldées de l'élève sélectionné | Table school_invoices, filtrées par student_id et statut != 'payé' | Dépend de student_id | Doit exister et appartenir à l'élève | Non | Trim | « Facture invalide » | Toujours | Toujours | INSERT sur school_payments.invoice_id |
| E3 | remaining_amount | Montant facturé | Lecture seule | 3 | Calculé | « 2 000 MAD » | Non | Oui | Décimal (MAD) | — | — | — | Calculé depuis invoice_id | Dépend de invoice_id | Doit être >= 0 | Non | Arrondi 2 décimales | — | Toujours | Non | Aucune |
| E4 | paid_amount | Déjà payé | Lecture seule | 4 | Calculé | « 500 MAD » | Non | Oui | Décimal (MAD) | — | — | — | Calculé depuis invoice_id | Dépend de invoice_id | Doit être >= 0 | Non | Arrondi 2 décimales | — | Toujours | Non | Aucune |
| E5 | due_amount | Reste à payer | Lecture seule | 5 | Calculé | « 1 500 MAD » | Non | Oui | Décimal (MAD) | — | — | — | Calculé depuis remaining_amount - paid_amount | Dépend de E3 et E4 | Doit être >= 0 | Non | Arrondi 2 décimales | — | Toujours | Non | Aucune |
| E6 | amount_received | Montant reçu * | Input numérique | 6 | Vide | « Montant » | Oui | Non | Décimal (MAD) | 0.01 | 999999.99 | — | — | Doit être <= due_amount | Doit être un nombre positif | Non | Arrondi 2 décimales | « Montant invalide » | Toujours | Toujours | INSERT sur school_payments.amount |
| E7 | payment_mode | Mode paiement * | Select | 7 | Vide | « Sélectionner » | Oui | Non | Énuméré | — | — | Espèces, Chèque, Virement | Statique | — | Doit être une valeur valide | Non | Trim | « Mode de paiement invalide » | Toujours | Toujours | INSERT sur school_payments.payment_mode |
| E8 | payment_date | Date * | Date | 8 | Date du jour | « Date » | Oui | Non | Date | — | — | — | — | Doit être <= aujourd'hui | Doit être une date valide | Non | Format JJ/MM/AAAA | « Date invalide » | Toujours | Toujours | INSERT sur school_payments.payment_date |
| E9 | reference | Référence | Input texte | 9 | Vide | « Référence » | Non | Non | Texte | 0 | 50 | — | — | — | Caractères alphanumériques et espaces | Non | Trim | — | Toujours | Toujours | INSERT sur school_payments.reference |
| E10 | observation | Observation | Textarea | 10 | Vide | « Observation » | Non | Non | Texte | 0 | 500 | — | — | — | Caractères alphanumériques et espaces | Non | Trim | — | Toujours | Toujours | INSERT sur school_payments.observation |

#### F — Tableaux et listes

**Tableau : Liste des encaissements**

| Attribut | Valeur |
|----------|--------|
| Source fonctionnelle | Table `school_payments` joint avec `students` et `school_invoices`, filtré par school_id |
| Colonnes | Date, Élève, Facture, Montant, Statut, Actions |
| Ordre | Date décroissante |
| Libellés | Date, Élève, Facture, Montant, Statut, Actions |
| Formats | Date : JJ/MM/AAAA, Élève : Nom complet, Facture : Code, Montant : MAD avec 2 décimales, Statut : Badge coloré |
| Largeurs relatives | Date 15%, Élève 25%, Facture 15%, Montant 15%, Statut 15%, Actions 15% |
| Tri initial | Date décroissante |
| Colonnes triables | Date, Élève, Montant, Statut |
| Recherche | Champ « Recherche élève » |
| Champs recherchables | Nom de l'élève, code de la facture |
| Filtres | Classe, Période, Statut (Tous, Payé, Partiel, Impayé) |
| Valeurs des filtres | Toutes les classes de l'école, Période : Mois en cours / 3 mois / 6 mois / 1 an, Statut : Payé / Partiel / Impayé |
| Pagination | Oui, 20 lignes par page |
| Nombre de lignes par page | 20 (configurable : 20, 50, 100) |
| Sélection individuelle | Non |
| Sélection multiple | Non |
| Actions groupées | Non |
| Actions de ligne | Voir détail (icône œil) |
| Export | CSV, avec filtres appliqués |
| Impression | Oui, format A4 portrait |
| État vide | « Aucun encaissement enregistré » |
| État de chargement | Squelette de tableau |
| État d'erreur | « Erreur lors du chargement des encaissements » |
| Comportement mobile | Tableau empilé en cartes, chaque ligne devient une carte avec les champs empilés verticalement |

#### G — Modales et panneaux latéraux

**Modale : Nouvel encaissement (E1-E10)**

| Attribut | Valeur |
|----------|--------|
| Identifiant | BP-FIN-ENC-MODAL-001 |
| Déclencheur | Bouton « Nouvel encaissement » (D1) |
| Titre | Nouvel encaissement |
| Dimensions relatives | 600px de large sur desktop, plein écran sur mobile |
| Contenu | Formulaire E1-E10 |
| Champs | Voir section E |
| Texte d'aide | « Le montant reçu ne peut pas dépasser le reste à payer » |
| Boutons | Annuler (secondaire, gauche), Enregistrer (primaire, droite) |
| Position des boutons | Bas de la modale, alignés à droite |
| Validation | Côté client (champs requis, montant <= reste à payer) et côté serveur (RAC + permissions) |
| Confirmation | Oui, avant enregistrement si le montant est > 0 |
| Annulation | Fermeture de la modale sans modification |
| Fermeture | Clic sur [X] ou touche Échap |
| Échap | Ferme la modale |
| Gestion du focus | Focus sur le premier champ (Élève) à l'ouverture |
| Modifications non enregistrées | Alerte si l'utilisateur tente de fermer sans enregistrer |
| Résultat | Ligne ajoutée au tableau, message de succès |
| Erreurs | Affichage en rouge sous le champ concerné |
| Wireframe desktop : | Voir section B |
| Wireframe mobile : | Voir section B |

#### H — Navigation et interactions

| Action utilisateur | Traitement | Résultat | Destination |
|-------------------|------------|----------|-------------|
| Clic sur « Nouvel encaissement » | Ouverture de la modale de création | Modale affichée avec formulaire vide | Même page (modale) |
| Sélection d'un élève | Chargement des factures non soldées de l'élève | La liste des factures est mise à jour | Même page (modale) |
| Sélection d'une facture | Calcul du reste à payer | Les champs Montant facturé, Déjà payé, Reste à payer sont mis à jour | Même page (modale) |
| Saisie du montant reçu | Vérification que montant <= reste à payer | Message d'erreur si dépassement | Même page (modale) |
| Clic sur « Enregistrer » | Validation du formulaire, appel serveur | Enregistrement de l'encaissement, fermeture de la modale, rechargement du tableau | Même page (tableau mis à jour) |
| Clic sur « Annuler » | Fermeture de la modale | Modale fermée sans modification | Même page |
| Clic sur « Exporter » | Génération du CSV avec filtres appliqués | Téléchargement du fichier CSV | Téléchargement navigateur |
| Clic sur « Voir détail » (ligne) | Ouverture de la fiche détaillée | Page de détail de l'encaissement | `/school/finance/payments/[id]` |
| Clic sur pagination | Chargement de la page suivante | Tableau mis à jour avec les nouvelles lignes | Même page |

#### I — États et erreurs

| État | Contenu affiché | Actions disponibles |
|------|-----------------|---------------------|
| Chargement initial | Squelette de tableau, cartes KPI vides | Aucune |
| Rechargement | Même que chargement initial | Aucune |
| Aucune donnée | « Aucun encaissement enregistré » avec illustration vide | Bouton « Nouvel encaissement » visible |
| Aucun résultat de recherche | « Aucun résultat trouvé pour cette recherche » | Bouton « Réinitialiser les filtres » |
| Erreur réseau | « Erreur de connexion. Veuillez réessayer. » | Bouton « Réessayer » |
| Erreur serveur | « Erreur serveur. Veuillez contacter l'administrateur. » | Bouton « Réessayer » |
| Session expirée | Redirection vers `/auth/login` | Connexion requise |
| Permission insuffisante | Redirection vers `/school/finance?error=forbidden` | Message d'erreur |
| Module désactivé | Redirection vers `/school/dashboard?error=module_not_subscribed` | Message d'erreur |
| Donnée inexistante | « L'encaissement demandé n'existe pas » | Bouton « Retour » |
| Donnée archivée | « Cette donnée est archivée » | Lecture seule |
| Donnée verrouillée | « Cette donnée est verrouillée par un autre utilisateur » | Lecture seule |
| Validation invalide | Message d'erreur en rouge sous le champ | Corriger le champ |
| Doublon | « Cet encaissement existe déjà » | Corriger les données |
| Conflit de modification | « Cette donnée a été modifiée par un autre utilisateur » | Recharger la page |
| Traitement en cours | Spinner de chargement | Aucune action possible pendant le traitement |
| Succès | Message vert « Encaissement enregistré » | Bouton « OK » pour fermer |
| Échec partiel | « Certains encaissements n'ont pas pu être enregistrés » | Liste des échecs |
| Indisponibilité temporaire | « Service temporairement indisponible » | Bouton « Réessayer plus tard » |

#### J — Données, sécurité et permissions

| Attribut | Valeur |
|----------|--------|
| Entités manipulées | `school_payments`, `school_invoices`, `students` |
| Relations | school_payments.student_id → students.id, school_payments.invoice_id → school_invoices.id |
| Données visibles | Tous les encaissements de l'école, avec nom de l'élève et code de la facture |
| Données modifiables | Montant, mode de paiement, date, référence, observation (uniquement pour les encaissements créés par l'utilisateur ou si rôle owner/director) |
| Périmètre établissement | Uniquement les encaissements de l'école connectée (school_id) |
| Périmètre groupe | Non applicable (niveau établissement) |
| Périmètre utilisateur | Tous les encaissements de l'école pour owner/director/finance/school_admin |
| Permissions de lecture | `finance.read` |
| Permissions de création | `finance.create` |
| Permissions de modification | `finance.update` (uniquement sur ses propres créations pour les rôles non-owner/director) |
| Permissions de validation | `finance.validate` (uniquement owner/director) |
| Permissions d'annulation | `finance.delete` (uniquement owner/director) |
| Permissions d'archivage | Non applicable |
| Permissions d'export | `finance.export` |
| Permissions par champ sensible | Montant : modification réservée à owner/director ; Date : modification réservée à owner/director |
| Conditions liées aux responsabilités supplémentaires | Aucune responsabilité supplémentaire requise |
| Règles de confidentialité | Les données de paiement sont confidentielles, accessibles uniquement au personnel autorisé de l'école |
| Contrôles serveur attendus | Vérification de l'authentification, vérification du périmètre école (school_id), vérification des permissions, validation des données d'entrée, idempotence |
| Traçabilité | Écriture dans `audit_logs` avec domaine 'finance', action_code 'PAYMENT_CREATED'/'PAYMENT_UPDATED'/'PAYMENT_DELETED', entité 'payment' |

#### K — Tests d'acceptation

| ID | Scénario | Given | When | Then | Résultat attendu | Preuve attendue | Critère PASS | Critère FAIL |
|------|----------|-------|------|------|------------------|-----------------|--------------|--------------|
| K1 | Affichage normal | Utilisateur connecté avec rôle finance, école active, module M05 activé | Accès à `/school/finance/payments` | Le tableau de bord des encaissements s'affiche avec les données de l'école | Tableau affiché avec les encaissements de l'école, cartes KPI affichées, filtres disponibles | Capture d'écran du tableau | PASS si le tableau s'affiche correctement avec les données de l'école connectée | FAIL si erreur 403/404 ou données d'une autre école |
| K2 | Création d'encaissement | Utilisateur avec permission finance.create, élève avec facture non soldée | Clic sur « Nouvel encaissement », sélection élève/facture, saisie montant, clic « Enregistrer » | L'encaissement est enregistré, le tableau est mis à jour, message de succès affiché | Nouvelle ligne dans le tableau, message « Encaissement enregistré » | Capture d'écran de la modale et du tableau mis à jour | PASS si l'encaissement apparaît dans le tableau avec le bon montant | FAIL si erreur de validation ou pas de mise à jour |
| K3 | Montant dépassant le reste à payer | Utilisateur avec permission finance.create | Saisie d'un montant reçu > reste à payer | Message d'erreur affiché, bouton Enregistreur désactivé | Bouton Enregistreur grisé, message « Montant invalide » | Capture d'écran du message d'erreur | PASS si le bouton est désactivé et le message affiché | FAIL si l'enregistrement est possible |
| K4 | Accès interdit (pédagogie) | Utilisateur avec rôle pédagogique (pas de permission finance.read) | Accès direct à `/school/finance/payments` | Redirection avec message d'erreur | Page d'erreur « Permissions insuffisantes » | Capture d'écran de l'erreur | PASS si redirection avec erreur | FAIL si accès autorisé |
| K5 | Export CSV | Utilisateur avec permission finance.export | Clic sur « Exporter » avec filtres appliqués | Téléchargement d'un fichier CSV contenant les données filtrées | Fichier CSV téléchargé avec les bonnes colonnes et données | Fichier CSV téléchargé | PASS si le fichier contient les données filtrées | FAIL si fichier vide ou mauvaises données |
| K6 | Accès non authentifié | Aucun utilisateur connecté | Accès direct à `/school/finance/payments` | Redirection vers `/auth/login` | Page de connexion affichée | Capture d'écran de la page de connexion | PASS si redirection vers login | FAIL si accès direct sans authentification |

---

---

## 11 — Les neuf pôles et les 56 modules

### 11.1 Présentation générale

Le catalogue canonique de MadrassaOS SMS PRO comporte 9 pôles, 56 modules et 244 sous-modules. Chaque pôle est un domaine fonctionnel majeur. Chaque module est un sous-ensemble d'un pôle. Chaque sous-module est une fonctionnalité atomique.

Les 9 pôles sont :
- GOV — Gouvernance et administration (6 modules, 26 sous-modules)
- PED — Pédagogie et vie scolaire (13 modules, 60 sous-modules)
- FIN — Finance scolaire et comptabilité (7 modules, 31 sous-modules)
- COM — Communication et portails (7 modules, 29 sous-modules)
- LOG — Logistique et services (7 modules, 30 sous-modules)
- HR — Ressources humaines (4 modules, 16 sous-modules)
- PIL — Direction et pilotage (4 modules, 17 sous-modules)
- DOC — Documents et intégrations (4 modules, 17 sous-modules)
- SEC — Sécurité et traçabilité (4 modules, 18 sous-modules)

Total : 56 modules, 244 sous-modules.

### 11.2 Pôle GOV — Gouvernance et administration

| Module | Code | Libellé | Sous-modules | Plateforme (M01-M14) |
|--------|------|---------|--------------|---------------------|
| Organigramme et fonctions | GOV-ORG | 4 | — |
| Nominations et délégations | GOV-NOM | 4 | — |
| Autorisations et validations | GOV-APR | 5 | — |
| Structure établissement | GOV-EST | 5 | — |
| Gouvernance de groupe | GOV-GRP | 4 | — |
| Tâches et processus | GOV-TSK | 4 | — |

**Détail des sous-modules GOV :**

| ID | Libellé | Route | Statut | LOTS métier |
|----|---------|-------|--------|-------------|
| GOV-ORG-01 | Postes et services | /school/governance/org | implemented | 03, 06 |
| GOV-ORG-02 | Cumul de fonctions | /school/governance/org | implemented | 03, 06 |
| GOV-ORG-03 | Affectations et rattachements | /school/governance/org | implemented | 03, 06 |
| GOV-ORG-04 | Historique organisationnel | /school/governance/audit | implemented | 03, 06 |
| GOV-NOM-01 | Nomination des responsables | /school/governance/delegations | implemented | 03, 06 |
| GOV-NOM-02 | Délégations temporaires | /school/governance/delegations | implemented | 03, 06 |
| GOV-NOM-03 | Révocation et expiration | /school/governance/delegations | implemented | 03, 06 |
| GOV-NOM-04 | Suppléances | /school/governance/delegations | partial | 03, 06 |
| GOV-APR-01 | Catalogue des permissions | /school/governance/permissions | implemented | 03, 06 |
| GOV-APR-02 | Politiques d'approbation | /school/governance/approvals | implemented | 03, 06 |
| GOV-APR-03 | Séparation des tâches | /school/governance/approvals | implemented | 03, 06 |
| GOV-APR-04 | Seuils et exceptions | /school/governance/approvals | partial | 03, 06 |
| GOV-APR-05 | Demandes en attente | /school/governance/approvals | implemented | 03, 06 |
| GOV-EST-01 | Fiche école et identité visuelle | /school/settings/branding | implemented | 06, 14 |
| GOV-EST-02 | Sites et bâtiments | /school/logistics/facilities | partial | 06, 14 |
| GOV-EST-03 | Cycles et niveaux | /school/academics/years | implemented | 06, 14 |
| GOV-EST-04 | Calendrier et années scolaires | /school/academics/years | implemented | 06, 14 |
| GOV-EST-05 | Assistant de rentrée | /school/academics/rollover | implemented | 06, 14 |
| GOV-GRP-01 | Établissements du groupe | /group | implemented | 04, 05 |
| GOV-GRP-02 | Politiques communes | /group/policies | partial | 04, 05 |
| GOV-GRP-03 | Autonomie locale | /group/policies | partial | 04, 05 |
| GOV-GRP-04 | Validations inter-établissements | — | planned | 04, 05 |
| GOV-TSK-01 | Tâches manuelles et automatiques | /school/tasks | implemented | 03, 06 |
| GOV-TSK-02 | Échéances et escalades | /school/tasks | partial | 03, 06 |
| GOV-TSK-03 | Workflows configurables | — | planned | 03, 06 |
| GOV-TSK-04 | Notifications de responsabilité | /school/communication | partial | 03, 06 |

### 11.3 Pôle PED — Pédagogie et vie scolaire

| Module | Code | Libellé | Sous-modules | Plateforme (M01-M14) |
|--------|------|---------|--------------|---------------------|
| Admissions et inscriptions | PED-ADM | 5 | M02 |
| Élèves et familles | PED-STU | 6 | M01 |
| Classes et scolarité | PED-CLS | 5 | M01, M02 |
| Programmes et matières | PED-CUR | 4 | M03 |
| Emplois du temps | PED-TIM | 5 | M03 |
| Présences et retards | PED-ATT | 4 | M04 |
| Cahier de texte et devoirs | PED-HOM | 4 | M03 |
| Notes et bulletins | PED-GRD | 5 | M03 |
| Compétences | PED-CMP | 4 | M03 |
| Examens | PED-EXM | 5 | M03 |
| Apprentissage numérique | PED-LMS | 5 | M03 |
| Discipline et valorisation | PED-DIS | 4 | M04 |
| Orientation et accompagnement | PED-ORI | 4 | M04 |

**Détail des sous-modules PED :**

| ID | Libellé | Route | Statut | LOTS métier |
|----|---------|-------|--------|-------------|
| PED-ADM-01 | Formulaires de candidature | /school/admissions | implemented | 06, 07 |
| PED-ADM-02 | Pièces et dossiers | /school/admissions | implemented | 06, 07 |
| PED-ADM-03 | Listes d'attente | /school/admissions | partial | 06, 07 |
| PED-ADM-04 | Décisions d'admission | /school/admissions | implemented | 06, 07 |
| PED-ADM-05 | Réinscriptions | /school/academics/rollover | implemented | 06, 07 |
| PED-STU-01 | Dossier élève | /school/students | implemented | 06, 07 |
| PED-STU-02 | Responsables légaux | /school/students | implemented | 06, 07 |
| PED-STU-03 | Contacts et autorisations de sortie | /school/students | implemented | 06, 07 |
| PED-STU-04 | Relations fratrie | /school/students | implemented | 06, 07 |
| PED-STU-05 | Transferts sécurisés | — | planned | 06, 07 |
| PED-STU-06 | Consentements | /school/students | implemented | 06, 07 |
| PED-CLS-01 | Niveaux et filières | /school/academics/classes | implemented | 06, 07 |
| PED-CLS-02 | Classes et groupes | /school/academics/classes | implemented | 06, 07 |
| PED-CLS-03 | Affectation des élèves | /school/academics/classes | implemented | 06, 07 |
| PED-CLS-04 | Passage et redoublement | /school/academics/rollover | implemented | 06, 07 |
| PED-CLS-05 | Changement de classe | /school/academics/classes | implemented | 06, 07 |
| PED-CUR-01 | Référentiels par pays | — | planned | 06, 07 |
| PED-CUR-02 | Matières et coefficients | /school/academics/subjects | implemented | 06, 07 |
| PED-CUR-03 | Progressions pédagogiques | /school/academics/programs | partial | 06, 07 |
| PED-CUR-04 | Objectifs d'apprentissage | /school/academics/programs | partial | 06, 07 |
| PED-TIM-01 | Créneaux et calendriers | /school/academics/timetable | implemented | 06, 07 |
| PED-TIM-02 | Salles et ressources | /school/academics/timetable | implemented | 06, 07 |
| PED-TIM-03 | Disponibilités enseignants | /school/academics/timetable | partial | 06, 07 |
| PED-TIM-04 | Génération sans conflits | /school/academics/timetable | implemented | 06, 07 |
| PED-TIM-05 | Remplacements ponctuels | — | planned | 06, 07 |
| PED-ATT-01 | Appel enseignant | /school/attendance | implemented | 06, 07 |
| PED-ATT-02 | Absences et retards | /school/attendance | implemented | 06, 07 |
| PED-ATT-03 | Justificatifs parents | /school/attendance | implemented | 06, 07 |
| PED-ATT-04 | Alertes et suivi | /school/attendance | partial | 06, 07 |
| PED-HOM-01 | Leçons du jour | /school/homework | implemented | 06, 07 |
| PED-HOM-02 | Devoirs et échéances | /school/homework | implemented | 06, 07 |
| PED-HOM-03 | Pièces jointes | /school/homework | partial | 06, 07 |
| PED-HOM-04 | Suivi des rendus | /school/homework | implemented | 06, 07 |
| PED-GRD-01 | Évaluations chiffrées | /school/grades | implemented | 06, 07 |
| PED-GRD-02 | Coefficients et moyennes | /school/grades | implemented | 06, 07 |
| PED-GRD-03 | Appréciations | /school/grades | implemented | 06, 07 |
| PED-GRD-04 | Validation des résultats | /school/grades/bulletins | implemented | 06, 07 |
| PED-GRD-05 | Publication et PDF | /school/grades/bulletins | implemented | 06, 07 |
| PED-CMP-01 | Référentiel de compétences | /school/academics/competencies | partial | 06, 07 |
| PED-CMP-02 | Grilles d'évaluation | /school/academics/competencies | partial | 06, 07 |
| PED-CMP-03 | Progression individuelle | /school/academics/competencies | partial | 06, 07 |
| PED-CMP-04 | Bilans sans notes | /school/academics/competencies | partial | 06, 07 |
| PED-EXM-01 | Calendrier des épreuves | /school/academics/exams | partial | 06, 07 |
| PED-EXM-02 | Convocations | — | planned | 06, 07 |
| PED-EXM-03 | Placement en salle | — | planned | 06, 07 |
| PED-EXM-04 | Anonymat des copies | — | planned | 06, 07 |
| PED-EXM-05 | Résultats et procès-verbaux | — | planned | 06, 07 |
| PED-LMS-01 | Ressources et vidéos | — | planned | 06, 07 |
| PED-LMS-02 | Quiz et exercices | /school/homework | partial | 06, 07 |
| PED-LMS-03 | Dépôt de travaux | /school/homework | implemented | 06, 07 |
| PED-LMS-04 | Correction et feedback | /school/homework | implemented | 06, 07 |
| PED-LMS-05 | Suivi d'apprentissage | /school/homework | partial | 06, 07 |
| PED-DIS-01 | Incidents et avertissements | /school/attendance | partial | 06, 07 |
| PED-DIS-02 | Sanctions et recours | — | planned | 06, 07 |
| PED-DIS-03 | Récompenses et distinctions | — | planned | 06, 07 |
| PED-DIS-04 | Suivi éducatif | — | planned | 06, 07 |
| PED-ORI-01 | Entretiens et conseils | — | planned | 06, 07 |
| PED-ORI-02 | Parcours d'orientation | — | planned | 06, 07 |
| PED-ORI-03 | Accompagnement individualisé | — | planned | 06, 07 |
| PED-ORI-04 | Suivi des décisions | — | planned | 06, 07 |

---

### 11.4 Pôle FIN — Finance scolaire et comptabilité

| Module | Code | Libellé | Sous-modules | Plateforme (M01-M14) |
|--------|------|---------|--------------|---------------------|
| Tarifs et frais | FIN-FEE | 5 | M05 |
| Facturation scolaire | FIN-INV | 4 | M05 |
| Encaissements | FIN-PAY | 5 | M05 |
| Impayés et relances | FIN-DUN | 4 | M05 |
| Caisse et trésorerie | FIN-CSH | 4 | M05 |
| Comptabilité générale | FIN-ACC | 5 | M05 |
| Budgets et achats | FIN-BUD | 4 | M05 |

**Détail des sous-modules FIN :**

| ID | Libellé | Route | Statut | LOTS métier |
|----|---------|-------|--------|-------------|
| FIN-FEE-01 | Grilles tarifaires | /school/finance/fees | implemented | 08 |
| FIN-FEE-02 | Frais d'inscription | /school/finance/fees | implemented | 08 |
| FIN-FEE-03 | Mensualités et échéanciers | /school/finance/fees | implemented | 08 |
| FIN-FEE-04 | Bourses et remises | /school/finance/fees | partial | 08 |
| FIN-FEE-05 | Règles de fratrie | — | planned | 08 |
| FIN-INV-01 | Factures par élève | /school/finance/invoices | implemented | 08 |
| FIN-INV-02 | Avoirs et corrections | /school/finance/invoices | partial | 08 |
| FIN-INV-03 | Échéanciers | /school/finance/invoices | partial | 08 |
| FIN-INV-04 | Documents et reçus | /school/finance/invoices | implemented | 08 |
| FIN-PAY-01 | Espèces et chèques | /school/finance/payments | implemented | 08 |
| FIN-PAY-02 | Virements | /school/finance/payments | partial | 08 |
| FIN-PAY-03 | Paiement en ligne | — | planned | 08 |
| FIN-PAY-04 | Affectation des règlements | /school/finance/payments | implemented | 08 |
| FIN-PAY-05 | Annulations et remboursements | /school/finance/payments | implemented | 08 |
| FIN-DUN-01 | Suivi des soldes | /school/finance | implemented | 08 |
| FIN-DUN-02 | Relances configurables | /school/finance | partial | 08 |
| FIN-DUN-03 | Plans d'apurement | — | planned | 08 |
| FIN-DUN-04 | Litiges et régularisations | — | planned | 08 |
| FIN-CSH-01 | Ouverture et clôture de caisse | /school/finance/cash | implemented | 08 |
| FIN-CSH-02 | Petites dépenses | /school/finance/cash | partial | 08 |
| FIN-CSH-03 | Rapprochements | — | planned | 08 |
| FIN-CSH-04 | Justificatifs | — | planned | 08 |
| FIN-ACC-01 | Plan comptable localisé | — | planned | 08 |
| FIN-ACC-02 | Journaux comptables | /school/finance/accounting | implemented | 08 |
| FIN-ACC-03 | Écritures et clôtures | /school/finance/accounting | implemented | 08 |
| FIN-ACC-04 | Bilans et états | — | planned | 08 |
| FIN-ACC-05 | Exports expert-comptable | /school/finance/accounting | implemented | 08 |
| FIN-BUD-01 | Budgets et enveloppes | /school/finance/budgets | implemented | 08 |
| FIN-BUD-02 | Demandes d'achat | /school/finance/budgets | implemented | 08 |
| FIN-BUD-03 | Fournisseurs et commandes | /school/finance/budgets | implemented | 08 |
| FIN-BUD-04 | Validation des dépenses | /school/finance/budgets | implemented | 08 |

---

### 11.5 Pôle COM — Communication et portails

| Module | Code | Libellé | Sous-modules | Plateforme (M01-M14) |
|--------|------|---------|--------------|---------------------|
| Portail parents | COM-PRT | 4 | M14 |
| Portail élèves | COM-SPO | 4 | M14 |
| Portail enseignants | COM-TPO | 4 | M03, M06 |
| Messagerie | COM-MSG | 4 | M06 |
| Notifications multicanales | COM-NTF | 5 | M06 |
| Agenda et événements | COM-CAL | 4 | M06 |
| Enquêtes et sondages | COM-SRV | 4 | M06 |

**Détail des sous-modules COM :**

| ID | Libellé | Route | Statut | LOTS métier |
|----|---------|-------|--------|-------------|
| COM-PRT-01 | Tableau de bord enfants | /portal/parent | implemented | 09, 15 |
| COM-PRT-02 | Suivi scolaire | /portal/parent | implemented | 09, 15 |
| COM-PRT-03 | Factures et paiements | /portal/parent | implemented | 09, 15 |
| COM-PRT-04 | Autorisations parentales | /portal/parent | implemented | 09, 15 |
| COM-SPO-01 | Emploi du temps | /portal/student | implemented | 10, 15 |
| COM-SPO-02 | Devoirs et ressources | /portal/student | implemented | 10, 15 |
| COM-SPO-03 | Résultats publiés | /portal/student | implemented | 10, 15 |
| COM-SPO-04 | Demandes autorisées | /portal/student | partial | 10, 15 |
| COM-TPO-01 | Classes attribuées | /portal/teacher | implemented | 10, 15 |
| COM-TPO-02 | Appel et notes | /portal/teacher | implemented | 10, 15 |
| COM-TPO-03 | Devoirs et contenus | /portal/teacher | implemented | 10, 15 |
| COM-TPO-04 | Communication autorisée | /portal/teacher | implemented | 10, 15 |
| COM-MSG-01 | Conversations internes | /school/communication | implemented | 09, 10, 11 |
| COM-MSG-02 | Échanges parents-école | /school/communication | implemented | 09, 10, 11 |
| COM-MSG-03 | Modération et signalement | — | planned | 09, 10, 11 |
| COM-MSG-04 | Pièces jointes | — | planned | 09, 10, 11 |
| COM-NTF-01 | E-mails transactionnels | — | planned | 09, 10, 11 |
| COM-NTF-02 | SMS | — | planned | 09, 10, 11 |
| COM-NTF-03 | Notifications push | /school/communication | implemented | 09, 10, 11 |
| COM-NTF-04 | Préférences et consentements | /school/communication | implemented | 09, 10, 11 |
| COM-NTF-05 | Journal d'envoi | /school/communication | implemented | 09, 10, 11 |
| COM-CAL-01 | Calendrier scolaire | /school/communication | implemented | 09, 10, 11 |
| COM-CAL-02 | Réunions parents-enseignants | /school/communication | implemented | 09, 10, 11 |
| COM-CAL-03 | Sorties et événements | /school/logistics/activities | implemented | 09, 10, 11 |
| COM-CAL-04 | Inscriptions aux événements | /school/logistics/activities | implemented | 09, 10, 11 |
| COM-SRV-01 | Questionnaires | /school/communication | implemented | 09, 10, 11 |
| COM-SRV-02 | Campagnes et ciblage | — | planned | 09, 10, 11 |
| COM-SRV-03 | Résultats agrégés | /school/communication | implemented | 09, 10, 11 |
| COM-SRV-04 | Anonymisation | — | planned | 09, 10, 11 |

---

### 11.6 Pôle LOG — Logistique et services

| Module | Code | Libellé | Sous-modules | Plateforme (M01-M14) |
|--------|------|---------|--------------|---------------------|
| Cantine | LOG-CAN | 4 | M08 |
| Transport scolaire | LOG-TRN | 5 | M07 |
| Bibliothèque et CDI | LOG-LIB | 4 | M09 |
| Infirmerie et santé | LOG-HLT | 5 | M04 |
| Activités et garderie | LOG-ACT | 4 | M10 |
| Inventaire et équipements | LOG-AST | 4 | — |
| Locaux et sécurité physique | LOG-FAC | 4 | — |

**Détail des sous-modules LOG :**

| ID | Libellé | Route | Statut | LOTS métier |
|----|---------|-------|--------|-------------|
| LOG-CAN-01 | Menus et régimes | /school/logistics/canteen | implemented | 12 |
| LOG-CAN-02 | Réservations de repas | /school/logistics/canteen | implemented | 12 |
| LOG-CAN-03 | Pointage de consommation | /school/logistics/canteen | implemented | 12 |
| LOG-CAN-04 | Facturation cantine | /school/logistics/canteen | partial | 12 |
| LOG-TRN-01 | Lignes et arrêts | /school/logistics/transport | implemented | 12 |
| LOG-TRN-02 | Affectation élèves | /school/logistics/transport | implemented | 12 |
| LOG-TRN-03 | Chauffeurs et véhicules | /school/logistics/transport | implemented | 12 |
| LOG-TRN-04 | Pointage montée-descente | /school/logistics/transport | implemented | 12 |
| LOG-TRN-05 | Incidents de trajet | — | planned | 12 |
| LOG-LIB-01 | Catalogue et exemplaires | /school/logistics/library | implemented | 12 |
| LOG-LIB-02 | Prêts et retours | /school/logistics/library | implemented | 12 |
| LOG-LIB-03 | Codes-barres | — | planned | 12 |
| LOG-LIB-04 | Réservations et relances | /school/logistics/library | partial | 12 |
| LOG-HLT-01 | Contacts d'urgence | — | planned | 12 |
| LOG-HLT-02 | Passages et soins | — | planned | 12 |
| LOG-HLT-03 | Plans d'accueil individualisés | — | planned | 12 |
| LOG-HLT-04 | Stock de médicaments | — | planned | 12 |
| LOG-HLT-05 | Habilitations sanitaires | — | planned | 12 |
| LOG-ACT-01 | Clubs et ateliers | /school/logistics/activities | implemented | 12 |
| LOG-ACT-02 | Garderie et étude surveillée | /school/logistics/activities | implemented | 12 |
| LOG-ACT-03 | Inscriptions et présences | /school/logistics/activities | implemented | 12 |
| LOG-ACT-04 | Tarifs des activités | /school/logistics/activities | partial | 12 |
| LOG-AST-01 | Matériel et mobilier | /school/logistics/facilities | partial | 12 |
| LOG-AST-02 | Affectation des actifs | /school/logistics/facilities | partial | 12 |
| LOG-AST-03 | Maintenance et réparations | /school/logistics/facilities | partial | 12 |
| LOG-AST-04 | Amortissements et sorties | — | planned | 12 |
| LOG-FAC-01 | Salles et réservations | /school/logistics/facilities | implemented | 12 |
| LOG-FAC-02 | Maintenance bâtiments | /school/logistics/facilities | partial | 12 |
| LOG-FAC-03 | Incidents de sécurité | — | planned | 12 |
| LOG-FAC-04 | Visiteurs et accès physiques | /school/logistics/facilities | partial | 12 |

---

### 11.7 Pôle HR — Ressources humaines

| Module | Code | Libellé | Sous-modules | Plateforme (M01-M14) |
|--------|------|---------|--------------|---------------------|
| Dossiers du personnel | HR-EMP | 4 | M12 |
| Temps et absences | HR-WRK | 4 | M12 |
| Paie | HR-PAYR | 4 | M12 |
| Développement RH | HR-HRD | 4 | M12 |

**Détail des sous-modules HR :**

| ID | Libellé | Route | Statut | LOTS métier |
|----|---------|-------|--------|-------------|
| HR-EMP-01 | Identité et pièces RH | /school/hr | implemented | 12 |
| HR-EMP-02 | Contrats et avenants | /school/hr | partial | 12 |
| HR-EMP-03 | Qualifications | — | planned | 12 |
| HR-EMP-04 | Historique professionnel | — | planned | 12 |
| HR-WRK-01 | Plannings et heures | /school/hr | partial | 12 |
| HR-WRK-02 | Congés et absences | /school/hr | partial | 12 |
| HR-WRK-03 | Remplacements | — | planned | 12 |
| HR-WRK-04 | Heures supplémentaires | /school/hr | partial | 12 |
| HR-PAYR-01 | Éléments variables | /school/hr | partial | 12 |
| HR-PAYR-02 | Calcul de paie localisé | — | planned | 12 |
| HR-PAYR-03 | Bulletins de salaire | — | planned | 12 |
| HR-PAYR-04 | Exports déclaratifs | — | planned | 12 |
| HR-HRD-01 | Recrutement | /school/hr | partial | 12 |
| HR-HRD-02 | Entretiens et évaluations | — | planned | 12 |
| HR-HRD-03 | Formation continue | /school/hr | partial | 12 |
| HR-HRD-04 | Suivi des habilitations | — | planned | 12 |

---

### 11.8 Pôle PIL — Direction et pilotage

| Module | Code | Libellé | Sous-modules | Plateforme (M01-M14) |
|--------|------|---------|--------------|---------------------|
| Tableaux de bord | PIL-DAS | 5 | — |
| Rapports et exports | PIL-REP | 4 | M13 |
| Objectifs et qualité | PIL-OBJ | 4 | — |
| Risques et conformité | PIL-RSK | 4 | — |

**Détail des sous-modules PIL :**

| ID | Libellé | Route | Statut | LOTS métier |
|----|---------|-------|--------|-------------|
| PIL-DAS-01 | Effectifs et admissions | /school/dashboard | implemented | 06 |
| PIL-DAS-02 | Réussite et résultats | /school/dashboard | implemented | 06 |
| PIL-DAS-03 | Absentéisme | /school/dashboard | implemented | 06 |
| PIL-DAS-04 | Indicateurs financiers | /school/dashboard | implemented | 06 |
| PIL-DAS-05 | Indicateurs RH | /school/dashboard | partial | 06 |
| PIL-REP-01 | Rapports personnalisés | /school/reports | partial | 06 |
| PIL-REP-02 | Exports CSV et Excel | /school/massar | implemented | 06 |
| PIL-REP-03 | Rapports PDF | /school/reports | partial | 06 |
| PIL-REP-04 | Planification de diffusion | — | planned | 06 |
| PIL-OBJ-01 | Objectifs par service | /school/reports | partial | 06 |
| PIL-OBJ-02 | Plans d'action | /school/tasks | implemented | 06 |
| PIL-OBJ-03 | Contrôles qualité | /school/reports | partial | 06 |
| PIL-OBJ-04 | Enquêtes de satisfaction | /school/communication | implemented | 06 |
| PIL-RSK-01 | Registre des risques | /school/reports | partial | 06 |
| PIL-RSK-02 | Incidents et signalements | /school/reports | partial | 06 |
| PIL-RSK-03 | Actions correctives | /school/tasks | implemented | 06 |
| PIL-RSK-04 | Suivi réglementaire par pays | — | planned | 06 |

---

### 11.9 Pôle DOC — Documents et intégrations

| Module | Code | Libellé | Sous-modules | Plateforme (M01-M14) |
|--------|------|---------|--------------|---------------------|
| Gestion documentaire | DOC-DMS | 4 | M13 |
| Échanges Massar | DOC-MSS | 4 | M11 |
| Connecteurs et API | DOC-API | 5 | — |
| Import et migration | DOC-MIG | 4 | M11 |

**Détail des sous-modules DOC :**

| ID | Libellé | Route | Statut | LOTS métier |
|----|---------|-------|--------|-------------|
| DOC-DMS-01 | Modèles et attestations | /school/documents | implemented | 13 |
| DOC-DMS-02 | Génération PDF | /school/documents | partial | 13 |
| DOC-DMS-03 | Archivage et versionnage | /school/documents | implemented | 13 |
| DOC-DMS-04 | Signatures et validations | — | planned | 13 |
| DOC-MSS-01 | Import élèves Excel | /school/massar | implemented | 13 |
| DOC-MSS-02 | Export notes Excel | /school/massar | implemented | 13 |
| DOC-MSS-03 | Contrôle et rapprochement | /school/massar | implemented | 13 |
| DOC-MSS-04 | Historique des imports | /school/massar | implemented | 13 |
| DOC-API-01 | API autorisées | — | planned | 13 |
| DOC-API-02 | Webhooks | — | planned | 13 |
| DOC-API-03 | Connecteurs paiement | — | planned | 13 |
| DOC-API-04 | Connecteurs SMS et e-mail | — | planned | 13 |
| DOC-API-05 | Journal d'intégration | — | planned | 13 |
| DOC-MIG-01 | Modèles d'import | /school/massar | implemented | 13 |
| DOC-MIG-02 | Prévisualisation et validation | /school/massar | implemented | 13 |
| DOC-MIG-03 | Déduplication | /school/massar | implemented | 13 |
| DOC-MIG-04 | Rejets et corrections | /school/massar | implemented | 13 |

---

### 11.10 Pôle SEC — Sécurité et traçabilité

| Module | Code | Libellé | Sous-modules | Plateforme (M01-M14) |
|--------|------|---------|--------------|---------------------|
| Identités et accès | SEC-IAM | 5 | — |
| Audit et preuves | SEC-AUD | 4 | — |
| Confidentialité | SEC-PRV | 5 | — |
| Continuité et sauvegardes | SEC-BCP | 4 | — |

**Détail des sous-modules SEC :**

| ID | Libellé | Route | Statut | LOTS métier |
|----|---------|-------|--------|-------------|
| SEC-IAM-01 | Authentification | /auth/login | implemented | 02, 03, 16 |
| SEC-IAM-02 | Rôles par établissement | /school/governance/org | implemented | 02, 03, 16 |
| SEC-IAM-03 | Permissions granulaires | /school/governance/permissions | implemented | 02, 03, 16 |
| SEC-IAM-04 | Accès multi-écoles | /select-context | partial | 02, 03, 16 |
| SEC-IAM-05 | Sessions et révocation | /school/governance/audit | implemented | 02, 03, 16 |
| SEC-AUD-01 | Journal des actions | /school/governance/audit | implemented | 02, 03, 16 |
| SEC-AUD-02 | Historique des validations | /school/governance/audit | implemented | 02, 03, 16 |
| SEC-AUD-03 | Exports d'audit | /school/governance/audit | partial | 02, 03, 16 |
| SEC-AUD-04 | Alertes de sécurité | — | planned | 02, 03, 16 |
| SEC-PRV-01 | Classification des données | — | partial | 02, 03, 16 |
| SEC-PRV-02 | Consentements et finalités | /school/students | implemented | 02, 03, 16 |
| SEC-PRV-03 | Rétention et suppression | — | planned | 02, 03, 16 |
| SEC-PRV-04 | Droits des personnes | — | planned | 02, 03, 16 |
| SEC-PRV-05 | Accès aux données sensibles | /school/governance/permissions | implemented | 02, 03, 16 |
| SEC-BCP-01 | Sauvegardes | /school/settings/backup | partial | 02, 03, 16 |
| SEC-BCP-02 | Restauration testée | /school/settings/backup | partial | 02, 03, 16 |
| SEC-BCP-03 | Disponibilité et incidents | — | planned | 02, 03, 16 |
| SEC-BCP-04 | Plan de continuité | — | planned | 02, 03, 16 |

---

### 11.11 Récapitulatif par pôle

| Pôle | Modules | Sous-modules | Pourcentage du total |
|------|---------|--------------|---------------------|
| GOV | 6 | 26 | 10.66% |
| PED | 13 | 60 | 24.59% |
| FIN | 7 | 31 | 12.70% |
| COM | 7 | 29 | 11.89% |
| LOG | 7 | 30 | 12.30% |
| HR | 4 | 16 | 6.56% |
| PIL | 4 | 17 | 6.97% |
| DOC | 4 | 17 | 6.97% |
| SEC | 4 | 18 | 7.38% |
| **Total** | **56** | **244** | **100.00%** |

---

### 11.12 Statuts d'implémentation (catalogue TypeScript)

| Statut | Nombre | Pourcentage |
|--------|--------|-------------|
| implemented | 108 | 44.26% |
| partial | 75 | 30.74% |
| planned | 61 | 25.00% |
| **Total** | **244** | **100.00%** |

**Note :** Le statut `implemented` signifie que la route existe dans le code, pas nécessairement que la fonctionnalité est complète et testée. Le statut `partial` signifie que l'interface existe mais que la couverture métier est incomplète. Le statut `planned` signifie que le sous-module n'a pas encore d'implémentation (pas de route).

---

## 12 — Les 244 sous-modules (détail par sous-module)

### 12.1 Présentation

Cette section détaille chacun des 244 sous-modules avec :
- Identifiant canonique (stable)
- Nom
- Pôle et module parent
- Objectif et description fonctionnelle
- Rôles initiateur, lecteurs, modificateurs, validateurs
- Écran principal et sous-écrans
- Actions précises
- Permissions requises
- Données manipulées
- Dépendances
- Circuit éventuel
- Critères d'acceptation
- État actuel du code (extrait du catalogue TypeScript)
- État cible
- Écart éventuel

### 12.2 Sous-modules GOV (26)

#### GOV-ORG — Organigramme et fonctions (4 sous-modules)

**GOV-ORG-01 — Postes et services**
- Objectif : Gérer les postes et services de l'établissement
- Rôle initiateur : owner, director, school_admin
- Rôles lecteurs : owner, director, school_admin, secretary
- Rôles modificateurs : owner, director, school_admin
- Rôles validateurs : owner, director
- Écran principal : `/school/governance/org`
- Actions : Créer un poste, modifier un poste, supprimer un poste, assigner un service
- Permissions : `governance.org.read`, `governance.org.create`, `governance.org.update`, `governance.org.delete`
- Données : `school_posts`, `school_services`
- Dépendances : Aucun
- Circuit : Aucun
- Critères d'acceptation : Un poste peut être créé avec un nom et un code ; un poste peut être affecté à un service ; un poste ne peut pas être supprimé s'il a des affectations actives
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet avec CRUD et validation métier
- Écart : Validation métier E2E non prouvée

**GOV-ORG-02 — Cumul de fonctions**
- Objectif : Gérer le cumul de fonctions d'un utilisateur
- Rôle initiateur : owner, director, school_admin
- Rôles lecteurs : owner, director, school_admin
- Rôles modificateurs : owner, director
- Rôles validateurs : owner
- Écran principal : `/school/governance/org`
- Actions : Ajouter une fonction, retirer une fonction, consulter les fonctions actuelles
- Permissions : `governance.org.read`, `governance.org.update`
- Données : `school_posts`, `memberships`
- Dépendances : GOV-ORG-01
- Circuit : Aucun
- Critères d'acceptation : Un utilisateur peut avoir plusieurs fonctions ; un utilisateur ne peut pas avoir deux fois la même fonction
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

**GOV-ORG-03 — Affectations et rattachements**
- Objectif : Gérer les affectations des utilisateurs aux postes/services
- Rôle initiateur : owner, director, school_admin
- Rôles lecteurs : owner, director, school_admin
- Rôles modificateurs : owner, director
- Rôles validateurs : owner
- Écran principal : `/school/governance/org`
- Actions : Affecter un utilisateur à un poste, retirer une affectation, consulter les affectations
- Permissions : `governance.org.read`, `governance.org.update`
- Données : `memberships`, `school_posts`
- Dépendances : GOV-ORG-01, GOV-ORG-02
- Circuit : Aucun
- Critères d'acceptation : Un utilisateur peut être affecté à plusieurs postes ; une affectation a une date de début et éventuellement une date de fin
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

**GOV-ORG-04 — Historique organisationnel**
- Objectif : Consulter l'historique des changements organisationnels
- Rôle initiateur : owner, director, school_admin
- Rôles lecteurs : owner, director, school_admin
- Rôles modificateurs : Aucun (lecture seule)
- Rôles validateurs : Aucun
- Écran principal : `/school/governance/audit`
- Actions : Consulter l'historique, filtrer par date, filtrer par utilisateur
- Permissions : `governance.audit.read`
- Données : `audit_logs`
- Dépendances : GOV-ORG-01, GOV-ORG-02, GOV-ORG-03
- Circuit : Aucun
- Critères d'acceptation : L'historique affiche la date, l'acteur, l'action, l'entité et le résultat ; l'historique peut être filtré
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

---

### 12.3 Sous-modules PED (60)

#### PED-ADM — Admissions et inscriptions (5 sous-modules)

**PED-ADM-01 — Formulaires de candidature**
- Objectif : Créer et gérer les formulaires de candidature pour l'admission
- Rôle initiateur : admissions, secretary, owner, director
- Rôles lecteurs : admissions, secretary, owner, director
- Rôles modificateurs : admissions, secretary, owner
- Rôles validateurs : owner, director
- Écran principal : `/school/admissions`
- Actions : Créer un formulaire, modifier un formulaire, publier un formulaire, consulter les candidatures
- Permissions : `admissions.read`, `admissions.create`, `admissions.update`
- Données : `admissions`, `admission_forms`
- Dépendances : Aucun
- Circuit : Admission (circuit 2)
- Critères d'acceptation : Un formulaire peut être créé avec des champs personnalisés ; un formulaire publié est accessible aux candidats
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet avec validation métier
- Écart : Validation métier E2E non prouvée

**PED-ADM-02 — Pièces et dossiers**
- Objectif : Gérer les pièces et dossiers de candidature
- Rôle initiateur : admissions, secretary
- Rôles lecteurs : admissions, secretary, owner, director
- Rôles modificateurs : admissions, secretary
- Rôles validateurs : owner
- Écran principal : `/school/admissions`
- Actions : Télécharger une pièce, valider une pièce, rejeter une pièce
- Permissions : `admissions.read`, `admissions.create`, `admissions.update`
- Données : `admission_documents`
- Dépendances : PED-ADM-01
- Circuit : Admission (circuit 2)
- Critères d'acceptation : Une pièce peut être téléchargée par le candidat ; une pièce peut être validée ou rejetée par l'admission
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

**PED-ADM-03 — Listes d'attente**
- Objectif : Gérer les listes d'attente pour les admissions
- Rôle initiateur : admissions, secretary
- Rôles lecteurs : admissions, secretary, owner, director
- Rôles modificateurs : admissions, secretary
- Rôles validateurs : owner
- Écran principal : `/school/admissions`
- Actions : Ajouter à la liste d'attente, retirer de la liste d'attente, consulter la liste
- Permissions : `admissions.read`, `admissions.create`, `admissions.update`
- Données : `admissions`, `waiting_lists`
- Dépendances : PED-ADM-01
- Circuit : Admission (circuit 2)
- Critères d'acceptation : Un candidat peut être placé sur liste d'attente ; un candidat sur liste d'attente peut être admis si une place se libère
- État actuel : partiel (route présente)
- État cible : Fonctionnement complet
- Écart : Fonctionnalité partielle ou interface sans couverture complète

**PED-ADM-04 — Décisions d'admission**
- Objectif : Prendre et enregistrer les décisions d'admission
- Rôle initiateur : owner, director, admissions
- Rôles lecteurs : owner, director, admissions, secretary
- Rôles modificateurs : owner, director
- Rôles validateurs : owner, director
- Écran principal : `/school/admissions`
- Actions : Accepter une candidature, refuser une candidature, mettre en attente
- Permissions : `admissions.read`, `admissions.update`
- Données : `admissions`
- Dépendances : PED-ADM-01, PED-ADM-02
- Circuit : Admission (circuit 2)
- Critères d'acceptation : Une décision d'admission modifie le statut de la candidature ; une décision acceptée crée une inscription
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

**PED-ADM-05 — Réinscriptions**
- Objectif : Gérer les réinscriptions pour l'année suivante
- Rôle initiateur : admissions, secretary, owner
- Rôles lecteurs : admissions, secretary, owner, director
- Rôles modificateurs : admissions, secretary
- Rôles validateurs : owner
- Écran principal : `/school/academics/rollover`
- Actions : Lancer une campagne de réinscription, consulter les réinscriptions, valider une réinscription
- Permissions : `admissions.read`, `admissions.create`, `admissions.update`
- Données : `re-enrollments`, `academic_years`
- Dépendances : PED-ADM-01, GOV-EST-03
- Circuit : Rentrée (N+1)
- Critères d'acceptation : Une réinscription lie un élève existant à une classe de l'année suivante ; une réinscription peut être validée par le propriétaire
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

---

### 12.4 Sous-modules FIN (31)

#### FIN-FEE — Tarifs et frais (5 sous-modules)

**FIN-FEE-01 — Grilles tarifaires**
- Objectif : Gérer les grilles tarifaires de l'établissement
- Rôle initiateur : owner, director, finance
- Rôles lecteurs : owner, director, finance, school_admin
- Rôles modificateurs : owner, director, finance
- Rôles validateurs : owner, director
- Écran principal : `/school/finance/fees`
- Actions : Créer une grille, modifier une grille, supprimer une grille, activer une grille
- Permissions : `finance.read`, `finance.create`, `finance.update`
- Données : `school_fee_schedules`
- Dépendances : Aucun
- Circuit : Facturation (circuit 11)
- Critères d'acceptation : Une grille tarifaire a un nom, une période de validité et des montants par type de frais
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

**FIN-FEE-02 — Frais d'inscription**
- Objectif : Gérer les frais d'inscription
- Rôle initiateur : owner, director, finance
- Rôles lecteurs : owner, director, finance, school_admin
- Rôles modificateurs : owner, director, finance
- Rôles validateurs : owner
- Écran principal : `/school/finance/fees`
- Actions : Définir les frais d'inscription, modifier les frais, consulter l'historique
- Permissions : `finance.read`, `finance.update`
- Données : `school_fee_schedules`, `school_invoices`
- Dépendances : FIN-FEE-01
- Circuit : Facturation (circuit 11)
- Critères d'acceptation : Les frais d'inscription sont associés à une grille tarifaire ; un élève paie les frais d'inscription lors de son inscription
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

**FIN-FEE-03 — Mensualités et échéanciers**
- Objectif : Gérer les mensualités et échéanciers de paiement
- Rôle initiateur : owner, director, finance
- Rôles lecteurs : owner, director, finance, school_admin
- Rôles modificateurs : owner, director, finance
- Rôles validateurs : owner
- Écran principal : `/school/finance/fees`
- Actions : Créer un échéancier, modifier un échéancier, consulter les échéances
- Permissions : `finance.read`, `finance.update`
- Données : `school_fee_schedules`, `school_invoices`
- Dépendances : FIN-FEE-01, FIN-FEE-02
- Circuit : Facturation (circuit 11)
- Critères d'acceptation : Un échéancier définit les dates et montants des paiements ; un échéancier est associé à un élève ou à une classe
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

**FIN-FEE-04 — Bourses et remises**
- Objectif : Gérer les bourses et remises appliquées aux frais scolaires
- Rôle initiateur : owner, director, finance
- Rôles lecteurs : owner, director, finance, school_admin
- Rôles modificateurs : owner, director
- Rôles validateurs : owner
- Écran principal : `/school/finance/fees`
- Actions : Créer une bourse, appliquer une remise, consulter les bourses actives
- Permissions : `finance.read`, `finance.update`
- Données : `school_scholarships`, `school_discounts`
- Dépendances : FIN-FEE-01
- Circuit : Facturation (circuit 11)
- Critères d'acceptation : Une bourse a un montant et une période de validité ; une remise s'applique sur un frais spécifique
- État actuel : partiel (route présente)
- État cible : Fonctionnement complet
- Écart : Fonctionnalité partielle ou interface sans couverture complète

**FIN-FEE-05 — Règles de fratrie**
- Objectif : Gérer les règles de réduction pour les fratries
- Rôle initiateur : owner, director, finance
- Rôles lecteurs : owner, director, finance, school_admin
- Rôles modificateurs : owner, director
- Rôles validateurs : owner
- Écran principal : — (non implémenté)
- Actions : Définir une règle de fratrie, appliquer la règle aux factures
- Permissions : `finance.read`, `finance.create`, `finance.update`
- Données : `school_sibling_rules`, `school_invoices`
- Dépendances : FIN-FEE-01, FIN-FEE-02
- Circuit : Facturation (circuit 11)
- Critères d'acceptation : Une règle de fratrie définit le pourcentage de réduction pour le deuxième enfant et plus ; la règle s'applique automatiquement sur les factures
- État actuel : non implémenté (pas de route)
- État cible : Fonctionnement complet avec calcul automatique
- Écart : Sous-module sans implémentation vérifiée

---

### 12.5 Sous-modules COM (29)

#### COM-PRT — Portail parents (4 sous-modules)

**COM-PRT-01 — Tableau de bord enfants**
- Objectif : Permettre aux parents de consulter le tableau de bord de leurs enfants
- Rôle initiateur : parent
- Rôles lecteurs : parent
- Rôles modificateurs : Aucun
- Rôles validateurs : Aucun
- Écran principal : `/portal/parent`
- Actions : Consulter les informations de l'enfant, naviguer vers les sous-pages
- Permissions : `parent.read`
- Données : `students`, `guardian_relationships`
- Dépendances : Aucun
- Circuit : Aucun
- Critères d'acceptation : Un parent voit uniquement ses enfants liés ; un parent voit les informations de base de chaque enfant
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

**COM-PRT-02 — Suivi scolaire**
- Objectif : Permettre aux parents de suivre la scolarité de leurs enfants
- Rôle initiateur : parent
- Rôles lecteurs : parent
- Rôles modificateurs : Aucun
- Rôles validateurs : Aucun
- Écran principal : `/portal/parent`
- Actions : Consulter les notes, les présences, les devoirs
- Permissions : `parent.read`
- Données : `students`, `grade_entries`, `attendance_records`, `homework_assignments`
- Dépendances : COM-PRT-01
- Circuit : Aucun
- Critères d'acceptation : Un parent voit uniquement les données de ses enfants ; un parent peut filtrer par enfant
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

**COM-PRT-03 — Factures et paiements**
- Objectif : Permettre aux parents de consulter les factures et effectuer les paiements
- Rôle initiateur : parent
- Rôles lecteurs : parent
- Rôles modificateurs : Aucun (paiement via module externe)
- Rôles validateurs : Aucun
- Écran principal : `/portal/parent`
- Actions : Consulter les factures, télécharger un reçu, initier un paiement
- Permissions : `parent.read`
- Données : `school_invoices`, `school_payments`
- Dépendances : COM-PRT-01, FIN-INV-01
- Circuit : Facturation (circuit 11)
- Critères d'acceptation : Un parent voit uniquement les factures de ses enfants ; un parent peut télécharger le reçu d'un paiement effectué
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

**COM-PRT-04 — Autorisations parentales**
- Objectif : Permettre aux parents de gérer les autorisations pour leurs enfants
- Rôle initiateur : parent
- Rôles lecteurs : parent
- Rôles modificateurs : parent
- Rôles validateurs : Aucun
- Écran principal : `/portal/parent`
- Actions : Consulter les autorisations, accorder une autorisation, refuser une autorisation
- Permissions : `parent.read`, `parent.update`
- Données : `parent_authorizations`
- Dépendances : COM-PRT-01
- Circuit : Autorisations parentales (circuit 14)
- Critères d'acceptation : Un parent voit uniquement les autorisations de ses enfants ; un parent peut accorder ou refuser une autorisation
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

---

### 12.6 Sous-modules LOG (30)

#### LOG-CAN — Cantine (4 sous-modules)

**LOG-CAN-01 — Menus et régimes**
- Objectif : Gérer les menus de la cantine et les régimes alimentaires
- Rôle initiateur : canteen_manager, owner, director
- Rôles lecteurs : canteen_manager, owner, director, parent (pour ses enfants)
- Rôles modificateurs : canteen_manager, owner
- Rôles validateurs : owner, director
- Écran principal : `/school/logistics/canteen`
- Actions : Créer un menu, modifier un menu, définir un régime, consulter le menu de la semaine
- Permissions : `logistics.canteen.read`, `logistics.canteen.create`, `logistics.canteen.update`
- Données : `canteen_menus`, `canteen_diets`
- Dépendances : Aucun
- Circuit : Cantine (circuit 17)
- Critères d'acceptation : Un menu a une date et des plats ; un régime est associé à un élève
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

**LOG-CAN-02 — Réservations de repas**
- Objectif : Gérer les réservations de repas
- Rôle initiateur : canteen_manager, parent
- Rôles lecteurs : canteen_manager, owner, director, parent
- Rôles modificateurs : canteen_manager, parent
- Rôles validateurs : canteen_manager
- Écran principal : `/school/logistics/canteen`
- Actions : Réserver un repas, annuler une réservation, consulter les réservations
- Permissions : `logistics.canteen.read`, `logistics.canteen.create`, `logistics.canteen.update`
- Données : `canteen_reservations`, `canteen_menus`
- Dépendances : LOG-CAN-01
- Circuit : Cantine (circuit 17)
- Critères d'acceptation : Un parent réserve un repas pour son enfant ; un repas réservé peut être annulé avant la date limite
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

**LOG-CAN-03 — Pointage de consommation**
- Objectif : Pointer la consommation des repas
- Rôle initiateur : canteen_manager
- Rôles lecteurs : canteen_manager, owner, director
- Rôles modificateurs : canteen_manager
- Rôles validateurs : canteen_manager
- Écran principal : `/school/logistics/canteen`
- Actions : Pointer un repas, consulter l'historique des pointages
- Permissions : `logistics.canteen.read`, `logistics.canteen.update`
- Données : `canteen_reservations`, `canteen_consumption`
- Dépendances : LOG-CAN-02
- Circuit : Cantine (circuit 17)
- Critères d'acceptation : Un repas réservé peut être pointé comme consommé ; un pointage génère une facturation
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

**LOG-CAN-04 — Facturation cantine**
- Objectif : Facturer les repas consommés
- Rôle initiateur : canteen_manager, finance, owner
- Rôles lecteurs : canteen_manager, finance, owner, director
- Rôles modificateurs : canteen_manager, finance
- Rôles validateurs : owner, finance
- Écran principal : `/school/logistics/canteen`
- Actions : Générer une facture, consulter les factures, marquer comme payée
- Permissions : `logistics.canteen.read`, `finance.read`, `finance.create`
- Données : `canteen_consumption`, `school_invoices`
- Dépendances : LOG-CAN-03, FIN-INV-01
- Circuit : Cantine (circuit 17), Facturation (circuit 11)
- Critères d'acceptation : Un repas consommé génère une ligne de facture ; une facture cantine peut être payée
- État actuel : partiel (route présente)
- État cible : Fonctionnement complet
- Écart : Fonctionnalité partielle ou interface sans couverture complète

---

### 12.7 Sous-modules HR (16)

#### HR-EMP — Dossiers du personnel (4 sous-modules)

**HR-EMP-01 — Identité et pièces RH**
- Objectif : Gérer l'identité et les pièces du personnel
- Rôle initiateur : hr, owner, director, school_admin
- Rôles lecteurs : hr, owner, director, school_admin
- Rôles modificateurs : hr, owner, director
- Rôles validateurs : owner
- Écran principal : `/school/hr`
- Actions : Créer un dossier, modifier un dossier, consulter un dossier
- Permissions : `hr.read`, `hr.create`, `hr.update`
- Données : `hr_employees`
- Dépendances : Aucun
- Circuit : RH (circuit 15)
- Critères d'acceptation : Un dossier du personnel contient l'identité, les pièces d'identité, les contrats
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

**HR-EMP-02 — Contrats et avenants**
- Objectif : Gérer les contrats et avenants du personnel
- Rôle initiateur : hr, owner, director
- Rôles lecteurs : hr, owner, director, school_admin
- Rôles modificateurs : hr, owner, director
- Rôles validateurs : owner
- Écran principal : `/school/hr`
- Actions : Créer un contrat, modifier un contrat, renouveler un contrat
- Permissions : `hr.read`, `hr.update`
- Données : `hr_contracts`
- Dépendances : HR-EMP-01
- Circuit : RH (circuit 15)
- Critères d'acceptation : Un contrat a une date de début et de fin ; un contrat est associé à un employé
- État actuel : partiel (route présente)
- État cible : Fonctionnement complet
- Écart : Fonctionnalité partielle ou interface sans couverture complète

**HR-EMP-03 — Qualifications**
- Objectif : Gérer les qualifications du personnel
- Rôle initiateur : hr, owner, director
- Rôles lecteurs : hr, owner, director, school_admin
- Rôles modificateurs : hr, owner
- Rôles validateurs : owner
- Écran principal : — (non implémenté)
- Actions : Ajouter une qualification, consulter les qualifications
- Permissions : `hr.read`, `hr.create`
- Données : `hr_qualifications`
- Dépendances : HR-EMP-01
- Circuit : RH (circuit 15)
- Critères d'acceptation : Une qualification a un nom et un niveau ; un employé peut avoir plusieurs qualifications
- État actuel : non implémenté (pas de route)
- État cible : Fonctionnement complet
- Écart : Sous-module sans implémentation vérifiée

**HR-EMP-04 — Historique professionnel**
- Objectif : Gérer l'historique professionnel du personnel
- Rôle initiateur : hr, owner, director
- Rôles lecteurs : hr, owner, director, school_admin
- Rôles modificateurs : hr, owner
- Rôles validateurs : owner
- Écran principal : — (non implémenté)
- Actions : Ajouter une expérience, consulter l'historique
- Permissions : `hr.read`, `hr.create`
- Données : `hr_employment_history`
- Dépendances : HR-EMP-01
- Circuit : RH (circuit 15)
- Critères d'acceptation : Une expérience a un employeur, une fonction, une période
- État actuel : non implémenté (pas de route)
- État cible : Fonctionnement complet
- Écart : Sous-module sans implémentation vérifiée

---

### 12.8 Sous-modules PIL (17)

#### PIL-DAS — Tableaux de bord (5 sous-modules)

**PIL-DAS-01 — Effectifs et admissions**
- Objectif : Afficher les indicateurs d'effectifs et d'admissions
- Rôle initiateur : owner, director, school_admin
- Rôles lecteurs : owner, director, school_admin, secretary, admissions
- Rôles modificateurs : Aucun
- Rôles validateurs : Aucun
- Écran principal : `/school/dashboard`
- Actions : Consulter les indicateurs, filtrer par période
- Permissions : `dashboard.read`
- Données : `students`, `admissions`, `enrollments`
- Dépendances : Aucun
- Circuit : Aucun
- Critères d'acceptation : Le tableau de bord affiche le nombre d'élèves, le nombre d'admissions, le taux de remplissage
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

**PIL-DAS-02 — Réussite et résultats**
- Objectif : Afficher les indicateurs de réussite et de résultats
- Rôle initiateur : owner, director, pedagogic_director
- Rôles lecteurs : owner, director, pedagogic_director, school_admin
- Rôles modificateurs : Aucun
- Rôles validateurs : Aucun
- Écran principal : `/school/dashboard`
- Actions : Consulter les indicateurs, filtrer par classe, par matière
- Permissions : `dashboard.read`
- Données : `grade_entries`, `evaluations`, `students`
- Dépendances : PED-GRD-01
- Circuit : Aucun
- Critères d'acceptation : Le tableau de bord affiche la moyenne générale, le taux de réussite, les résultats par matière
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

**PIL-DAS-03 — Absentéisme**
- Objectif : Afficher les indicateurs d'absentéisme
- Rôle initiateur : owner, director, surveillant_general
- Rôles lecteurs : owner, director, surveillant_general, surveillant, school_admin
- Rôles modificateurs : Aucun
- Rôles validateurs : Aucun
- Écran principal : `/school/dashboard`
- Actions : Consulter les indicateurs, filtrer par classe, par période
- Permissions : `dashboard.read`
- Données : `attendance_records`
- Dépendances : PED-ATT-01
- Circuit : Absences (circuit 9)
- Critères d'acceptation : Le tableau de bord affiche le taux d'absentéisme, les absences non justifiées
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

**PIL-DAS-04 — Indicateurs financiers**
- Objectif : Afficher les indicateurs financiers de l'établissement
- Rôle initiateur : owner, director, finance, school_admin
- Rôles lecteurs : owner, director, finance, school_admin
- Rôles modificateurs : Aucun
- Rôles validateurs : Aucun
- Écran principal : `/school/dashboard`
- Actions : Consulter les indicateurs, filtrer par période
- Permissions : `finance.read`, `dashboard.read`
- Données : `school_invoices`, `school_payments`
- Dépendances : FIN-INV-01, FIN-PAY-01
- Circuit : Facturation (circuit 11)
- Critères d'acceptation : Le tableau de bord affiche le facturé, l'encaissé, l'impayé, le taux de recouvrement
- État actuel : implémenté (route présente)
- État cible : Fonctionnement complet
- Écart : Validation métier E2E non prouvée

**PIL-DAS-05 — Indicateurs RH**
- Objectif : Afficher les indicateurs RH
- Rôle initiateur : owner, director, hr, school_admin
- Rôles lecteurs : owner, director, hr, school_admin
- Rôles modificateurs : Aucun
- Rôles validateurs : Aucun
- Écran principal : `/school/dashboard`
- Actions : Consulter les indicateurs, filtrer par fonction
- Permissions : `hr.read`, `dashboard.read`
- Données : `hr_employees`, `hr_contracts`, `hr_leaves`
- Dépendances : HR-EMP-01, HR-WRK-02
- Circuit : RH (circuit 15)
- Critères d'acceptation : Le tableau de bord affiche le nombre d'employés, les contrats actifs, les congés en cours
- État actuel : partiel (route présente)
- État cible : Fonctionnement complet
- Écart : Fonctionnalité partielle ou interface sans couverture complète

---

## 13 — Les 14 modules activables

### 13.1 Présentation

Les 14 modules activables (M01-M14) sont des interrupteurs commerciaux qui contrôlent l'accès aux fonctionnalités d'un établissement. Chaque établissement a son propre abonnement avec les modules activés. La désactivation d'un module masque les pages et actions correspondantes, et les accès directs aux routes du module sont bloqués par le garde serveur (`module-guard`).

### 13.2 Tableau des 14 modules activables

| Code | Libellé | Dépendances | Rôles principalement concernés | Pages principales |
|------|---------|-------------|-------------------------------|---------------------|
| M01 | Élèves & familles | — | Tous | `/school/students`, `/school/academics/classes` |
| M02 | Admissions & inscriptions | M01 | admissions, secretary, owner, director | `/school/admissions` |
| M03 | Pédagogie & notes | M01, M02 | pedagogic_director, teacher, director, owner | `/school/academics/subjects`, `/school/grades` |
| M04 | Présences & vie scolaire | M01 | surveillant_general, surveillant, director, owner | `/school/attendance` |
| M05 | Paiement | M01, M02 | finance, owner, director, school_admin | `/school/finance/payments`, `/school/finance/invoices` |
| M06 | Communication | M01 | communication, director, owner, teacher | `/school/communication` |
| M07 | Transport | M01 | transport_manager, director, owner | `/school/logistics/transport` |
| M08 | Cantine | M01 | canteen_manager, director, owner | `/school/logistics/canteen` |
| M09 | Bibliothèque | M01 | librarian, director, owner | `/school/logistics/library` |
| M10 | Activités | M01 | director, owner | `/school/logistics/activities` |
| M11 | Import/Export Massar | M01, M02 | owner, director, school_admin | `/school/massar` |
| M12 | Ressources humaines | — | hr, owner, director, school_admin | `/school/hr` |
| M13 | Documents & attestations | M01 | owner, director, school_admin, secretary | `/school/documents` |
| M14 | Portails parents / élèves | M01, M06 | parent, student | `/portal/parent`, `/portal/student` |

### 13.3 Détails par module

#### M01 — Élèves & familles

**Objectif :** Gérer les élèves, les familles et les inscriptions de base.

**Sous-modules (6) :**
- PED-STU-01 : Dossier élève
- PED-STU-02 : Responsables légaux
- PED-STU-03 : Contacts et autorisations de sortie
- PED-STU-04 : Relations fratrie
- PED-STU-06 : Consentements

**Pages concernées :**
- `/school/students`

**Rôles concernés :** owner, director, pedagogic_director, school_admin, secretary, admissions, teacher

**Règles d'activation :**
- Aucun prérequis
- Module fondamental : tous les autres modules dépendent de M01

#### M02 — Admissions & inscriptions

**Objectif :** Gérer le processus d'admission et les inscriptions des élèves.

**Sous-modules (5) :**
- PED-ADM-01 : Formulaires de candidature
- PED-ADM-02 : Pièces et dossiers
- PED-ADM-03 : Listes d'attente
- PED-ADM-04 : Décisions d'admission
- PED-ADM-05 : Réinscriptions

**Pages concernées :**
- `/school/admissions`
- `/school/admissions/enrollments`

**Rôles concernés :** admissions, secretary, owner, director

**Règles d'activation :**
- Dépend de M01 (Élèves & familles)

#### M03 — Pédagogie & notes

**Objectif :** Gérer la pédagogie, les matières, les évaluations et les notes.

**Sous-modules (5) :**
- PED-CUR-02 : Matières et coefficients
- PED-TIM-01 : Créneaux et calendriers
- PED-ATT-01 : Appel enseignant
- PED-HOM-01 : Leçons du jour
- PED-GRD-01 : Évaluations chiffrées

**Pages concernées :**
- `/school/academics/subjects`
- `/school/academics/timetable`
- `/school/attendance`
- `/school/homework`
- `/school/grades`

**Rôles concernés :** pedagogic_director, teacher, director, owner

**Règles d'activation :**
- Dépend de M01 et M02

#### M04 — Présences & vie scolaire

**Objectif :** Gérer les présences, absences, retards et la discipline.

**Sous-modules (4) :**
- PED-ATT-02 : Absences et retards
- PED-ATT-03 : Justificatifs parents
- PED-DIS-01 : Incidents et avertissements

**Pages concernées :**
- `/school/attendance`
- `/school/discipline`

**Rôles concernés :** surveillant_general, surveillant, director, owner

**Règles d'activation :**
- Dépend de M01

#### M05 — Paiement

**Objectif :** Gérer la facturation scolaire, les encaissements et la trésorerie.

**Sous-modules (5) :**
- FIN-FEE-01 : Grilles tarifaires
- FIN-INV-01 : Factures par élève
- FIN-PAY-01 : Espèces et chèques
- FIN-CSH-01 : Ouverture et clôture de caisse

**Pages concernées :**
- `/school/finance/fees`
- `/school/finance/invoices`
- `/school/finance/payments`
- `/school/finance/cash`

**Rôles concernés :** finance, owner, director, school_admin

**Règles d'activation :**
- Dépend de M01 et M02

#### M06 — Communication

**Objectif :** Gérer la communication interne et avec les familles.

**Sous-modules (4) :**
- COM-MSG-01 : Conversations internes
- COM-NTF-03 : Notifications push
- COM-CAL-01 : Calendrier scolaire

**Pages concernées :**
- `/school/communication`
- `/school/communication/messages`
- `/school/communication/notifications`

**Rôles concernés :** communication, director, owner, teacher

**Règles d'activation :**
- Dépend de M01

#### M07 — Transport

**Objectif :** Gérer le transport scolaire (lignes, arrêts, chauffeurs, véhicules).

**Sous-modules (4) :**
- LOG-TRN-01 : Lignes et arrêts
- LOG-TRN-02 : Affectation élèves
- LOG-TRN-03 : Chauffeurs et véhicules
- LOG-TRN-04 : Pointage montée-descente

**Pages concernées :**
- `/school/logistics/transport`

**Rôles concernés :** transport_manager, director, owner

**Règles d'activation :**
- Dépend de M01

#### M08 — Cantine

**Objectif :** Gérer la cantine scolaire (menus, réservations, consommation).

**Sous-modules (4) :**
- LOG-CAN-01 : Menus et régimes
- LOG-CAN-02 : Réservations de repas
- LOG-CAN-03 : Pointage de consommation

**Pages concernées :**
- `/school/logistics/canteen`

**Rôles concernés :** canteen_manager, director, owner

**Règles d'activation :**
- Dépend de M01

#### M09 — Bibliothèque

**Objectif :** Gérer la bibliothèque scolaire (catalogue, prêts, retours).

**Sous-modules (4) :**
- LOG-LIB-01 : Catalogue et exemplaires
- LOG-LIB-02 : Prêts et retours

**Pages concernées :**
- `/school/logistics/library`

**Rôles concernés :** librarian, director, owner

**Règles d'activation :**
- Dépend de M01

#### M10 — Activités

**Objectif :** Gérer les activités périscolaires (clubs, garderie, étude surveillée).

**Sous-modules (4) :**
- LOG-ACT-01 : Clubs et ateliers
- LOG-ACT-02 : Garderie et étude surveillée

**Pages concernées :**
- `/school/logistics/activities`

**Rôles concernés :** director, owner

**Règles d'activation :**
- Dépend de M01

#### M11 — Import/Export Massar

**Objectif :** Gérer les échanges avec le système Massar (import/export de données scolaires).

**Sous-modules (4) :**
- DOC-MSS-01 : Import élèves Excel
- DOC-MSS-02 : Export notes Excel
- DOC-MSS-03 : Contrôle et rapprochement
- DOC-MSS-04 : Historique des imports

**Pages concernées :**
- `/school/massar`

**Rôles concernés :** owner, director, school_admin

**Règles d'activation :**
- Dépend de M01 et M02

#### M12 — Ressources humaines

**Objectif :** Gérer le personnel, les contrats, les congés et la paie.

**Sous-modules (4) :**
- HR-EMP-01 : Identité et pièces RH
- HR-EMP-02 : Contrats et avenants
- HR-WRK-01 : Plannings et heures
- HR-WRK-02 : Congés et absences

**Pages concernées :**
- `/school/hr`

**Rôles concernés :** hr, owner, director, school_admin

**Règles d'activation :**
- Aucun prérequis

#### M13 — Documents & attestations

**Objectif :** Gérer les documents, modèles, attestations et archives.

**Sous-modules (4) :**
- DOC-DMS-01 : Modèles et attestations
- DOC-DMS-02 : Génération PDF
- DOC-DMS-03 : Archivage et versionnage

**Pages concernées :**
- `/school/documents`

**Rôles concernés :** owner, director, school_admin, secretary

**Règles d'activation :**
- Dépend de M01

#### M14 — Portails parents / élèves

**Objectif :** Gérer l'accès des parents et des élèves aux portails.

**Sous-modules (4) :**
- COM-PRT-01 : Tableau de bord enfants
- COM-SPO-01 : Emploi du temps

**Pages concernées :**
- `/portal/parent`
- `/portal/student`

**Rôles concernés :** parent, student

**Règles d'activation :**
- Dépend de M01 et M06

### 13.4 Règles d'activation et désactivation

| Règle | Description |
|-------|-------------|
| Dépendances | Un module ne peut être activé que si ses dépendances sont activées (ex: M02 dépend de M01) |
| Masquage des pages | Quand un module est désactivé, les pages correspondantes sont masquées du menu |
| Blocage des accès directs | Les accès directs aux routes d'un module désactivé sont bloqués par le garde serveur |
| Conservation des données | Les données d'un module désactivé sont conservées selon les règles canoniques |
| Effet immédiat | La désactivation prend effet immédiatement sur les sessions existantes |
| Liens directs | Les liens directs vers une page d'un module désactivé renvoient une erreur |
| Réactivation | La réactivation restaure l'accès aux pages et actions |
| Audit | Toute activation/désactivation est journalisée dans l'audit |

### 13.5 Mapping des routes vers les modules

| Préfixe de route | Module | Sous-modules concernés |
|------------------|--------|----------------------|
| `/school/academics`, `/school/homework`, `/school/year-transition`, `/school/grades` | M03 | PED-CUR, PED-TIM, PED-HOM, PED-GRD |
| `/school/admissions` | M02 | PED-ADM |
| `/school/attendance`, `/school/discipline` | M04 | PED-ATT, PED-DIS |
| `/school/finance` | M05 | FIN-FEE, FIN-INV, FIN-PAY, FIN-DUN, FIN-CSH, FIN-ACC, FIN-BUD |
| `/school/communication` | M06 | COM-MSG, COM-NTF, COM-CAL, COM-SRV |
| `/school/logistics/transport` | M07 | LOG-TRN |
| `/school/logistics/canteen` | M08 | LOG-CAN |
| `/school/logistics/library` | M09 | LOG-LIB |
| `/school/logistics/activities` | M10 | LOG-ACT |
| `/school/logistics` | M07 | LOG-TRN (partiel) |
| `/school/massar` | M11 | DOC-MSS |
| `/school/hr` | M12 | HR-EMP, HR-WRK, HR-PAYR, HR-HRD |
| `/school/documents` | M13 | DOC-DMS |

---

## 14 — Gouvernance et responsabilités configurables

### 14.1 Présentation

Le propriétaire d'un établissement doit pouvoir organiser son organisation selon ses besoins réels. Le logiciel ne doit pas imposer une organisation administrative identique à toutes les écoles. Le propriétaire configure les responsabilités de base et supplémentaires, les affectations, les délégations et les circuits de validation.

### 14.2 Mécanisme de responsabilités

Le mécanisme repose sur trois tables principales :
- `v4_school_responsibilities` : responsabilités configurables par établissement (responsability_code, role_code)
- `role_permissions` : permissions fines par rôle (role_id, permission_code, effect)
- `memberships` : affectations utilisateur avec permissions individuelles (individual_permissions, denied_permissions)

### 14.3 Responsabilités de base et supplémentaires par rôle

| Rôle | Responsabilités de base | Responsabilités supplémentaires disponibles | Responsabilités interdites |
|------|------------------------|-------------------------------------------|---------------------------|
| owner | Gestion complète de l'établissement | Toutes les responsabilités configurables | Aucune (sauf élévation à Super Admin) |
| director | Pilotage opérationnel | Validations, délégations, rapports | Gestion des mandats groupe, politiques SaaS |
| pedagogic_director | Pédagogie, classes, matières | Validations pédagogiques, emplois du temps | Finance, RH, admissions |
| finance | Facturation, encaissements | Validations financières, rapprochements | Pédagogie, RH, admissions |
| school_admin | Administration, utilisateurs, rôles | Gestion des modules, paramétrage | Finance, pédagogie |
| secretary | Admissions, documents, communication | Gestion des dossiers, attestations | Finance, RH, gouvernance |
| admissions | Candidatures, dossiers, décisions | Listes d'attente, réinscriptions | Finance, RH, gouvernance |
| hr | Contrats, congés, personnel | Recrutement, formation | Finance, pédagogie |
| communication | Annonces, messages, notifications | Campagnes, ciblage | Finance, RH, gouvernance |
| surveillant_general | Présences, discipline, appels | Escalades, signalements | Finance, pédagogie |
| surveillant | Appels, signalements | Aucun | Finance, pédagogie, gouvernance |
| teacher | Classes, devoirs, notes, présences | Cahier de texte, ressources | Finance, RH, gouvernance |
| staff | Tâches assignées | Aucun | Finance, RH, gouvernance, admissions |
| transport_manager | Lignes, arrêts, chauffeurs | Affectations élèves, incidents | Finance, RH, pédagogie |
| canteen_manager | Menus, réservations, consommations | Facturation cantine | Finance, RH, pédagogie |
| librarian | Catalogue, prêts, retours | Réservations, relances | Finance, RH, pédagogie |
| nurse | Contacts d'urgence, passages, soins | Plans d'accueil, stock médicaments | Finance, RH, pédagogie |
| parent | Consultation enfants | Autorisations, paiements | Finance, RH, pédagogie, gouvernance |
| student | Mes cours, mes devoirs, mes notes | Aucun | Finance, RH, pédagogie, gouvernance |
| group_owner | Gouvernance complète du groupe | Toutes les responsabilités groupe | Accès établissements hors groupe, Super Admin |
| group_director | Pilotage opérationnel groupe | Dérogations locales, annonces | Mandats groupe, politiques communes |
| group_pedagogy | Pédagogie groupe | Politiques pédagogiques groupe | Finance, RH, admissions, mandats |
| group_finance | Finance groupe | Validations financières groupe | Pédagogie, RH, admissions, mandats |
| group_administration | Admissions RH groupe | Communication groupe | Finance, pédagogie, mandats |
| group_auditor | Audit groupe, lecture seule | Aucun | Toute écriture |
| group_secretary | Communication groupe, admissions | Brouillons d'annonces | Finance, RH, pédagogie, mandats, politiques |

### 14.3 Page de configuration des responsabilités

**URL :** `/school/governance/responsibilities`

**Objectif :** Permettre au propriétaire de configurer les responsabilités de chaque utilisateur.

**Éléments de l'écran :**

| Élément | Description |
|---------|-------------|
| Sélecteur d'utilisateur | Liste des utilisateurs de l'établissement avec leur rôle actuel |
| Responsabilités de base | Liste des responsabilités automatiques selon le rôle (non modifiables) |
| Responsabilités supplémentaires | Liste des responsabilités configurables avec cases à cocher |
| Bouton "Enregistrer" | Enregistre les responsabilités configurées |
| Bouton "Réinitialiser" | Annule les modifications non enregistrées |

**Workflow de configuration :**

1. Le propriétaire sélectionne un utilisateur dans la liste
2. Le système affiche le rôle actuel de l'utilisateur
3. Le système affiche les responsabilités de base (non modifiables)
4. Le système affiche les responsabilités supplémentaires disponibles (cases à cocher)
5. Le propriétaire sélectionne les responsabilités souhaitées
6. Le propriétaire clique sur "Enregistrer"
7. Le système valide que le propriétaire a les droits pour attribuer ces responsabilités
8. Le système enregistre les responsabilités dans `v4_school_responsibilities`
9. Le système notifie l'utilisateur concerné
10. Le système journalise l'action dans l'audit

**Règles de validation :**
- Le propriétaire ne peut pas attribuer des responsabilités qu'il ne possède pas
- Une responsabilité supplémentaire ne peut pas être en conflit avec une responsabilité interdite
- Une responsabilité supplémentaire ne peut pas élever les privilèges au-delà du rôle de base
- Les changements prennent effet immédiatement sur les sessions actives

### 14.4 Effets des responsabilités sur les permissions

Une responsabilité supplémentaire modifie les droits effectifs de l'utilisateur :

| Type d'effet | Description | Exemple |
|--------------|-------------|---------|
| Ajout de permission | Accorde une permission supplémentaire | Responsabilité "validation_justificatifs" ajoute la permission `attendance.justifications.validate` |
| Retrait de permission | Retire une permission (refus explicite) | Responsabilité "pas_de_finances" ajoute un refus `finance.payments.create` |
| Accès à une page | Rend visible une page du menu | Responsabilité "gestion_delegations" affiche l'entrée "Délégations" dans le menu |
| Accès à un bouton | Rend visible un bouton d'action | Responsabilité "validation_encaissements" affiche le bouton "Valider" sur les encaissements |
| Accès à un circuit | Autorise à initier ou valider un circuit | Responsabilité "approbation_depenses" permet d'approuver les demandes de dépenses |

### 14.5 Délégations

**Objectif :** Permettre au propriétaire de déléguer temporairement certaines de ses responsabilités à un autre utilisateur.

**Écran :** `/school/governance/delegations`

**Champs de création de délégation :**
- Délégataire (utilisateur de l'établissement)
- Permissions déléguées (liste des permissions du délégant)
- Date de début
- Date de fin
- Motif

**Règles :**
- Le délégant ne peut pas déléguer des permissions qu'il ne possède pas
- Une délégation a une date de début et éventuellement une date de fin
- Une délégation peut être révoquée à tout moment par le délégant
- Un délégataire ne peut pas sous-déléguer
- Les délégations actives sont affichées dans le tableau de bord du délégataire

### 14.6 Circuits de validation configurables

**Objectif :** Permettre au propriétaire de configurer les circuits de validation pour chaque type d'action.

**Circuits configurables :**
1. Création école
2. Admission
3. Pédagogie
4. Planning
5. Ressources
6. Devoir
7. Notes
8. Bulletins
9. Absences
10. Discipline
11. Facturation
12. Dépenses
13. Documents
14. Autorisations parentales
15. RH (congés)
16. Transport
17. Cantine
18. Bibliothèque
19. Santé
20. Groupe (consolidation)

**Pour chaque circuit, le propriétaire configure :**
- Les étapes ordonnées
- Les destinataires de chaque étape
- Les validateurs de chaque étape
- Les suppléants
- Les conditions de transition
- Les notifications
- Les délais
- Les escalades

---
---

## 15 — Matrice exhaustive des permissions

### 15.1 Principe général

Une permission ne doit pas être définie uniquement au niveau d'un rôle ou d'un module. Elle doit être reliée à :

**Rôle → Responsabilité → Module → Page → Action → Donnée → Périmètre**

Une permission possède les attributs suivants :
- Identifiant fonctionnel (ex: `school.invoices.create`)
- Code technique (ex: `school_invoices_create`)
- Rôle concerné
- Responsabilité associée (si applicable)
- Module concerné (M01-M14)
- Page concernée
- Bouton/action concerné
- Ressource manipulée
- Périmètre (établissement, groupe, utilisateur, enfant lié)
- Conditions d'application
- Autorisation ou refus
- Possibilité de délégation
- Date d'expiration éventuelle
- Audit requis
- Test positif
- Test négatif

### 15.2 Règles de résolution des permissions

Les droits effectifs d'un utilisateur se résolvent selon l'ordre de priorité suivant (du plus faible au plus fort) :

1. **Permissions de base du rôle** : permissions définies dans `role_permissions` avec `effect='allow'`
2. **Permissions individuelles** : `memberships.individual_permissions` (ajout)
3. **Refus individuels** : `memberships.denied_permissions` (refus explicite, priorité absolue)
4. **Délégations actives** : permissions ajoutées par une délégation active
5. **Responsabilités supplémentaires** : permissions ajoutées par une responsabilité configurée

**Règle de priorité :** Un refus explicite (`denied_permissions` ou `effect='deny'`) l'emporte sur toute autorisation.

**Règle de périmètre :** Une permission ne permet pas de franchir les limites de tenant (établissement), de groupe, de famille, de classe ou de données médicales.

### 15.3 Matrice des permissions par rôle (École Démonstration)

| Rôle | Nombre de permissions | Permissions principales |
|------|----------------------|------------------------|
| owner | 1 (`*`) | Toutes les permissions établissement |
| director | 34 | Gestion complète établissement (hors Super Admin) |
| school_admin | 18 | Administration, utilisateurs, rôles, modules |
| pedagogic_director | 16 | Pédagogie, classes, matières, évaluations |
| teacher | 11 | Classes affectées, devoirs, notes, présences |
| secretary | 10 | Admissions, documents, communication |
| admissions | 7 | Candidatures, dossiers, décisions |
| surveillant_general | 7 | Présences, discipline, appels |
| parent | 6 | Enfants liés uniquement |
| finance | 5 | Facturation, encaissements (couverture fine faible) |
| staff | 5 | Tâches assignées |
| student | 5 | Propres données uniquement |
| hr | 2 | Contrats, congés (couverture fine faible) |
| communication | 2 | Annonces, messages (couverture fine faible) |
| transport_manager | 2 | Lignes, affectations (couverture fine faible) |
| canteen_manager | 2 | Menus, réservations (couverture fine faible) |
| librarian | 2 | Catalogue, prêts (couverture fine faible) |
| nurse | 2 | Contacts d'urgence, passages (couverture fine faible) |
| surveillant | 2 | Appels, signalements |
| group_owner | Toutes (groupe) | Mandats, politiques, dérogations, rattachements |
| group_director | 20 | Dashboard, admissions, finance, pédagogie, RH, communication, policies (lecture/écriture partielle) |
| group_pedagogy | 13 | Dashboard, pédagogie, communication, policies (lecture) |
| group_finance | 8 | Dashboard, finance, policies (lecture) |
| group_administration | 11 | Dashboard, admissions, RH, communication, policies (lecture) |
| group_auditor | 13 | Dashboard, toutes les pages (lecture seule), audit |
| group_secretary | 9 | Dashboard, admissions, communication, policies (lecture) |

### 15.4 Matrice détaillée des permissions par domaine

#### Domaine : Admissions (M02)

| Permission | Code technique | Rôles autorisés | Page | Action | Donnée | Périmètre |
|------------|---------------|-----------------|------|--------|--------|-----------|
| admissions.read | `school_admissions_read` | owner, director, school_admin, secretary, admissions | `/school/admissions` | Lire | `admissions` | Établissement |
| admissions.create | `school_admissions_create` | owner, director, admissions | `/school/admissions` | Créer | `admissions` | Établissement |
| admissions.update | `school_admissions_update` | owner, director, admissions | `/school/admissions` | Modifier | `admissions` | Établissement |
| admissions.delete | `school_admissions_delete` | owner, director | `/school/admissions` | Supprimer | `admissions` | Établissement |
| admissions.validate | `school_admissions_validate` | owner, director | `/school/admissions` | Valider | `admissions` | Établissement |

#### Domaine : Finance (M05)

| Permission | Code technique | Rôles autorisés | Page | Action | Donnée | Périmètre |
|------------|---------------|-----------------|------|--------|--------|-----------|
| finance.read | `school_finance_read` | owner, director, finance, school_admin | `/school/finance/*` | Lire | `school_invoices`, `school_payments` | Établissement |
| finance.create | `school_finance_create` | owner, director, finance | `/school/finance/payments`, `/school/finance/invoices` | Créer | `school_payments`, `school_invoices` | Établissement |
| finance.update | `school_finance_update` | owner, director, finance | `/school/finance/payments` | Modifier | `school_payments` | Établissement (uniquement ses créations pour finance) |
| finance.delete | `school_finance_delete` | owner, director | `/school/finance/payments` | Supprimer | `school_payments` | Établissement |
| finance.validate | `school_finance_validate` | owner, director | `/school/finance/payments` | Valider | `school_payments` | Établissement |
| finance.export | `school_finance_export` | owner, director, finance | `/school/finance/*` | Exporter | `school_invoices`, `school_payments` | Établissement |

#### Domaine : Pédagogie (M03)

| Permission | Code technique | Rôles autorisés | Page | Action | Donnée | Périmètre |
|------------|---------------|-----------------|------|--------|--------|-----------|
| academics.read | `school_academics_read` | owner, director, pedagogic_director, school_admin, teacher | `/school/academics/*` | Lire | `classes`, `subjects`, `evaluations` | Établissement |
| academics.create | `school_academics_create` | owner, director, pedagogic_director, teacher | `/school/academics/*` | Créer | `evaluations`, `homework_assignments` | Établissement (classes affectées pour teacher) |
| academics.update | `school_academics_update` | owner, director, pedagogic_director, teacher | `/school/academics/*` | Modifier | `evaluations`, `grade_entries` | Établissement (classes affectées pour teacher) |
| academics.delete | `school_academics_delete` | owner, director, pedagogic_director | `/school/academics/*` | Supprimer | `evaluations`, `homework_assignments` | Établissement |
| grades.write | `school_grades_write` | owner, director, pedagogic_director, teacher, secretary | `/school/grades` | Créer/Modifier | `grade_entries` | Établissement (classes affectées pour teacher) |
| grades.publish | `school_grades_publish` | owner, director, pedagogic_director | `/school/grades` | Publier | `grade_entries`, `report_card_snapshots` | Établissement |

#### Domaine : Présences (M04)

| Permission | Code technique | Rôles autorisés | Page | Action | Donnée | Périmètre |
|------------|---------------|-----------------|------|--------|--------|-----------|
| attendance.read | `school_attendance_read` | owner, director, pedagogic_director, school_admin, secretary, teacher, surveillant_general, surveillant | `/school/attendance` | Lire | `attendance_records` | Établissement (classes affectées pour teacher) |
| attendance.create | `school_attendance_create` | owner, director, school_admin, teacher, surveillant_general, surveillant | `/school/attendance` | Créer | `attendance_records` | Établissement (classes affectées pour teacher) |
| attendance.update | `school_attendance_update` | owner, director, school_admin, teacher, surveillant_general | `/school/attendance` | Modifier | `attendance_records` | Établissement (classes affectées pour teacher) |

#### Domaine : Communication (M06)

| Permission | Code technique | Rôles autorisés | Page | Action | Donnée | Périmètre |
|------------|---------------|-----------------|------|--------|--------|-----------|
| communication.read | `school_communication_read` | owner, director, school_admin, secretary, admissions, hr, communication, teacher | `/school/communication` | Lire | `messages` | Établissement (enfants liés pour parent) |
| communication.create | `school_communication_create` | owner, director, school_admin, secretary, admissions, hr, communication, teacher | `/school/communication` | Créer | `messages` | Établissement |
| communication.publish | `school_communication_publish` | owner, director, school_admin, communication | `/school/communication` | Publier | `messages` | Établissement |

#### Domaine : Groupe

| Permission | Code technique | Rôles autorisés | Page | Action | Donnée | Périmètre |
|------------|---------------|-----------------|------|--------|--------|-----------|
| group.dashboard.read | `group_dashboard_read` | Tous les rôles groupe | `/group` | Lire | `school_groups`, `group_memberships` | Groupe |
| group.admissions.read | `group_admissions_read` | group_owner, group_director, group_pedagogy, group_administration, group_secretary, group_auditor | `/group/admissions` | Lire | `schools` (group_id) | Groupe |
| group.admissions.export | `group_admissions_export` | group_owner, group_director, group_pedagogy, group_administration, group_secretary | `/group/admissions` | Exporter | `schools`, `students` | Groupe |
| group.finance.read | `group_finance_read` | group_owner, group_director, group_finance, group_auditor | `/group/finance` | Lire | `school_invoices`, `school_payments` | Groupe |
| group.finance.export | `group_finance_export` | group_owner, group_director, group_finance | `/group/finance` | Exporter | `school_invoices`, `school_payments` | Groupe |
| group.finance.validate | `group_finance_validate` | group_owner, group_finance | `/group/finance` | Valider | `school_payments` | Groupe |
| group.pedagogy.read | `group_pedagogy_read` | group_owner, group_director, group_pedagogy, group_auditor | `/group/pedagogy` | Lire | `students`, `attendance_records`, `evaluations` | Groupe |
| group.pedagogy.export | `group_pedagogy_export` | group_owner, group_director, group_pedagogy | `/group/pedagogy` | Exporter | `students`, `attendance_records` | Groupe |
| group.members.read | `group_members_read` | Tous les rôles groupe | `/group` | Lire | `group_memberships` | Groupe |
| group.members.manage | `group_members_manage` | group_owner | `/group` | Créer/Modifier/Supprimer | `group_memberships` | Groupe |
| group.links.read | `group_links_read` | Tous les rôles groupe | `/group` | Lire | `group_school_links` | Groupe |
| group.links.request | `group_links_request` | group_owner | `/group` | Créer | `group_school_links` | Groupe |
| group.links.decide | `group_links_decide` | group_owner | `/group` | Accepter/Rejeter/Revoquer | `group_school_links` | Groupe |
| group.policies.read | `group_policies_read` | Tous les rôles groupe | `/group/policies` | Lire | `school_groups.shared_policies`, `group_policy_overrides` | Groupe |
| group.policies.manage | `group_policies_manage` | group_owner | `/group/policies` | Créer/Modifier/Supprimer | `school_groups.shared_policies` | Groupe |
| group.policies.override | `group_policies_override` | group_owner | `/group/policies` | Créer/Modifier/Supprimer | `group_policy_overrides` | Groupe |
| group.audit.read | `group_audit_read` | Tous les rôles groupe | `/group` | Lire | `audit_logs` | Groupe |
| group.audit.export | `group_audit_export` | group_owner, group_auditor | `/group` | Exporter | `audit_logs` | Groupe |
| group.delegations.read | `group_delegations_read` | Tous les rôles groupe | `/group` | Lire | `delegations` (groupe) | Groupe |
| group.delegations.manage | `group_delegations_manage` | group_owner | `/group` | Créer/Modifier/Supprimer | `delegations` (groupe) | Groupe |

### 15.5 Matrice des refus explicites

| Refus | Code technique | Rôles concernés | Permission refusée | Raison |
|-------|---------------|-----------------|--------------------|--------|
| finance.no_create | `school_finance_no_create` | teacher, secretary, surveillant, parent, student | `school_finance_create` | Pas de création de paiements |
| pedagogy.no_finance | `school_pedagogy_no_finance` | pedagogic_director, teacher | `school_finance_create`, `school_finance_update` | Pas d'accès finance |
| hr.no_finance | `school_hr_no_finance` | hr | `school_finance_create`, `school_finance_update` | Pas d'accès finance |
| group.no_cross_group | `group_no_cross_group` | Tous les rôles groupe | `schools.read` (autre groupe) | Pas d'accès hors groupe |
| parent.no_other_children | `parent_no_other_children` | parent | `students.read` (autres enfants) | Pas d'accès aux enfants d'autres familles |
| student.no_other_students | `student_no_other_students` | student | `students.read` (autres élèves) | Pas d'accès aux autres élèves |

---
---

## 16 — Les 20 circuits inter-rôles

### 16.1 Présentation

Les 20 circuits métier sont configurables par le propriétaire de l'établissement. Chaque circuit définit :
- Un événement déclencheur
- Une page déclencheuse et un bouton déclencheur
- Un initiateur et des acteurs possibles
- Des étapes ordonnées avec statuts, actions, destinataires et notifications
- Des conditions de transition (approbation, refus, demande de complément)
- Une clôture et une traçabilité

Les acteurs sont des modèles par défaut, jamais des rôles imposés. Le propriétaire choisit chaque exécutant, approbateur, destinataire et suppléant parmi les personnes habilitées.

### 16.2 Circuit 1 — Création école

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-01 |
| Nom | Création école |
| Événement déclencheur | Super Admin décide de créer une école |
| Page déclencheuse | `/platform/schools/create` |
| Bouton déclencheur | "Créer l'établissement" |
| Initiateur | Super Admin |
| Acteurs possibles | Super Admin, propriétaire désigné |
| Étapes | 1. Saisie identité → 2. Sélection modules → 3. Désignation propriétaire → 4. Invitation propriétaire → 5. Approbation → 6. Activation |
| Statuts | brouillon, soumis, approuvé, actif, suspendu, fermé |
| Notifications | Invitation envoyée, approbation accordée, établissement activé |
| Audit | Toutes les étapes journalisées |

### 16.3 Circuit 2 — Admission

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-02 |
| Nom | Admission |
| Événement déclencheur | Candidature soumise par un parent |
| Page déclencheuse | `/school/admissions` |
| Bouton déclencheur | "Soumettre la candidature" |
| Initiateur | Parent (via portail) ou admissions (en interne) |
| Acteurs possibles | admissions, secretary, owner, director |
| Étapes | 1. Candidature → 2. Vérification dossier → 3. Décision (accepté/refusé/attente) → 4. Inscription si accepté → 5. Facturation frais d'inscription → 6. Création comptes parent/élève |
| Statuts | brouillon, en_review, accepté, refusé, liste_attente, inscrit |
| Notifications | Candidature reçue, décision d'admission, facture d'inscription, création comptes |
| Audit | Toutes les étapes journalisées |

### 16.4 Circuit 3 — Pédagogie

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-03 |
| Nom | Pédagogie |
| Événement déclencheur | Création d'année scolaire |
| Page déclencheuse | `/school/academics/years` |
| Bouton déclencheur | "Créer l'année scolaire" |
| Initiateur | owner, director, pedagogic_director |
| Acteurs possibles | pedagogic_director, owner, director |
| Étapes | 1. Créer année → 2. Créer niveaux → 3. Créer classes → 4. Créer matières → 5. Affecter enseignants → 6. Publier l'année |
| Statuts | brouillon, active, cloturee |
| Notifications | Année créée, année publiée, enseignants affectés |
| Audit | Toutes les étapes journalisées |

### 16.5 Circuit 4 — Planning

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-04 |
| Nom | Planning |
| Événement déclencheur | Création d'un créneau |
| Page déclencheuse | `/school/academics/timetable` |
| Bouton déclencheur | "Créer un créneau" |
| Initiateur | pedagogic_director, owner |
| Acteurs possibles | pedagogic_director, owner, teacher |
| Étapes | 1. Créer créneau → 2. Vérifier conflits (salle, classe, enseignant) → 3. Valider le créneau → 4. Publier l'emploi du temps |
| Statuts | brouillon, valide, publie, conflit |
| Notifications | Créneau créé, conflit détecté, emploi du temps publié |
| Audit | Toutes les étapes journalisées |

### 16.6 Circuit 5 — Ressources

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-05 |
| Nom | Ressources |
| Événement déclencheur | Publication d'une ressource |
| Page déclencheuse | `/school/documents` |
| Bouton déclencheur | "Publier la ressource" |
| Initiateur | teacher, secretary, owner |
| Acteurs possibles | teacher, secretary, owner |
| Étapes | 1. Télécharger ressource → 2. Valider la ressource → 3. Publier la ressource → 4. Notifier les destinataires |
| Statuts | brouillon, en_attente, publie, refuse |
| Notifications | Ressource en attente, ressource publiée, ressource refusée |
| Audit | Toutes les étapes journalisées |

### 16.6 Circuit 6 — Devoir

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-06 |
| Nom | Devoir |
| Événement déclencheur | Publication d'un devoir |
| Page déclencheuse | `/school/homework` |
| Bouton déclencheur | "Publier le devoir" |
| Initiateur | teacher |
| Acteurs possibles | teacher, parent, student |
| Étapes | 1. Créer devoir → 2. Publier le devoir → 3. Élève rend le devoir → 4. Enseignant corrige → 5. Enseignant publie la correction |
| Statuts | brouillon, publie, rendu, corrige, termine |
| Notifications | Devoir publié, devoir rendu, correction publiée |
| Audit | Toutes les étapes journalisées |

### 16.7 Circuit 7 — Notes

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-07 |
| Nom | Notes |
| Événement déclencheur | Saisie d'une note |
| Page déclencheuse | `/school/grades` |
| Bouton déclencheur | "Saisir la note" |
| Initiateur | teacher |
| Acteurs possibles | teacher, pedagogic_director, owner |
| Étapes | 1. Saisir note → 2. Contrôle éventuel (pedagogic_director) → 3. Publier la note → 4. Générer bulletin |
| Statuts | brouillon, en_controle, publie, sur_bulletin |
| Notifications | Note saisie, note en contrôle, note publiée, bulletin généré |
| Audit | Toutes les étapes journalisées |

### 16.8 Circuit 8 — Bulletins

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-08 |
| Nom | Bulletins |
| Événement déclencheur | Fin de période d'évaluation |
| Page déclencheuse | `/school/grades/bulletins` |
| Bouton déclencheur | "Générer les bulletins" |
| Initiateur | owner, director, pedagogic_director, secretary |
| Acteurs possibles | pedagogic_director, owner, director, secretary |
| Étapes | 1. Collecter les notes → 2. Calculer les moyennes → 3. Générer les bulletins → 4. Valider les bulletins → 5. Publier les bulletins |
| Statuts | brouillon, en_cours, valide, publie |
| Notifications | Bulletins générés, bulletins validés, bulletins publiés |
| Audit | Toutes les étapes journalisées |

### 16.9 Circuit 9 — Absences

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-09 |
| Nom | Absences |
| Événement déclencheur | Saisie d'une absence |
| Page déclencheuse | `/school/attendance` |
| Bouton déclencheur | "Appeler l'appel" |
| Initiateur | teacher, surveillant_general, surveillant |
| Acteurs possibles | teacher, surveillant_general, surveillant, secretary, owner |
| Étapes | 1. Saisir absence → 2. Contrôle (surveillant) → 3. Alerte parent → 4. Justificatif parent → 5. Décision (justifié/non justifié) |
| Statuts | saisie, en_controle, alerte_envoyee, justifie, non_justifie |
| Notifications | Absence saisie, alerte parent, justificatif reçu, décision |
| Audit | Toutes les étapes journalisées |

### 16.10 Circuit 10 — Discipline

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-10 |
| Nom | Discipline |
| Événement déclencheur | Signalement d'incident |
| Page déclencheuse | `/school/discipline` |
| Bouton déclencheur | "Signaler un incident" |
| Initiateur | teacher, surveillant_general, surveillant |
| Acteurs possibles | surveillant_general, owner, director |
| Étapes | 1. Signaler incident → 2. Traiter l'incident → 3. Escalade si nécessaire → 4. Communication autorisée aux parents |
| Statuts | signe, en_traitement, escalade, communique, cloture |
| Notifications | Incident signalé, incident traité, escalade, communication parents |
| Audit | Toutes les étapes journalisées |

### 16.11 Circuit 11 — Facturation

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-11 |
| Nom | Facturation |
| Événement déclencheur | Création d'une facture |
| Page déclencheuse | `/school/finance/invoices` |
| Bouton déclencheur | "Créer une facture" |
| Initiateur | owner, director, finance, secretary |
| Acteurs possibles | finance, owner, director, secretary |
| Étapes | 1. Créer facture → 2. Envoyer facture → 3. Encaissement → 4. Émettre reçu → 5. Clôturer facture |
| Statuts | brouillon, envoyee, payee, partielle, annulee |
| Notifications | Facture émise, paiement reçu, reçu émis, facture clôturée |
| Audit | Toutes les étapes journalisées |

### 16.12 Circuit 12 — Dépenses

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-12 |
| Nom | Dépenses |
| Événement déclencheur | Demande d'achat |
| Page déclencheuse | `/school/finance/budgets` |
| Bouton déclencheur | "Demander un achat" |
| Initiateur | owner, director, school_admin |
| Acteurs possibles | owner, director, finance |
| Étapes | 1. Demander achat → 2. Approbation indépendante → 3. Exécuter l'achat → 4. Rapport de dépense |
| Statuts | demande, approuve, refuse, execute, rendue |
| Notifications | Demande d'achat, achat approuvé, achat refusé, achat exécuté |
| Audit | Toutes les étapes journalisées |

### 16.13 Circuit 13 — Documents

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-13 |
| Nom | Documents |
| Événement déclencheur | Demande de document |
| Page déclencheuse | `/school/documents` |
| Bouton déclencheur | "Demander un document" |
| Initiateur | owner, director, school_admin, secretary |
| Acteurs possibles | secretary, owner, director |
| Étapes | 1. Demander document → 2. Préparer le document → 3. Valider le document → 4. Télécharger le document |
| Statuts | demande, en_preparation, valide, telecharge |
| Notifications | Document demandé, document prêt, document téléchargé |
| Audit | Toutes les étapes journalisées |

### 16.14 Circuit 14 — Autorisations parentales

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-14 |
| Nom | Autorisations parentales |
| Événement déclencheur | Demande d'autorisation |
| Page déclencheuse | `/portal/parent` ou `/school/admissions` |
| Bouton déclencheur | "Demander autorisation" |
| Initiateur | owner, director, secretary |
| Acteurs possibles | parent, owner, director |
| Étapes | 1. Demander autorisation → 2. Décision parent (accord/refus) → 3. Notification de la décision |
| Statuts | demande, accordee, refusee |
| Notifications | Autorisation demandée, autorisation accordée, autorisation refusée |
| Audit | Toutes les étapes journalisées |

### 16.15 Circuit 15 — RH (congés)

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-15 |
| Nom | RH — Congés |
| Événement déclencheur | Demande de congé |
| Page déclencheuse | `/school/hr/leaves` |
| Bouton déclencheur | "Demander un congé" |
| Initiateur | Personnel (enseignant, staff, etc.) |
| Acteurs possibles | hr, owner, director |
| Étapes | 1. Demander congé → 2. Traitement (RH) → 3. Validation (owner/director) → 4. Notification au demandeur |
| Statuts | demande, en_traitement, approuve, refuse, cloture |
| Notifications | Congé demandé, congé approuvé, congé refusé |
| Audit | Toutes les étapes journalisées |

### 16.16 Circuit 16 — Transport

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-16 |
| Nom | Transport |
| Événement déclencheur | Inscription au transport |
| Page déclencheuse | `/school/logistics/transport` |
| Bouton déclencheur | "S'inscrire au transport" |
| Initiateur | owner, director, transport_manager, parent |
| Acteurs possibles | transport_manager, owner, director |
| Étapes | 1. Créer ligne → 2. Affecter élève → 3. Affecter chauffeur/véhicule → 4. Valider l'inscription |
| Statuts | demande, valide, refusee, active |
| Notifications | Inscription demandée, inscription approuvée, inscription refusée |
| Audit | Toutes les étapes journalisées |

### 16.17 Circuit 17 — Cantine

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-17 |
| Nom | Cantine |
| Événement déclencheur | Réservation de repas |
| Page déclencheuse | `/school/logistics/canteen` |
| Bouton déclencheur | "Réserver un repas" |
| Initiateur | parent, canteen_manager |
| Acteurs possibles | canteen_manager, owner, director |
| Étapes | 1. Créer menu → 2. Réserver repas → 3. Pointer consommation → 4. Facturer |
| Statuts | reserve, consomme, facturee |
| Notifications | Réservation créée, repas consommé, facture émise |
| Audit | Toutes les étapes journalisées |

### 16.18 Circuit 18 — Bibliothèque

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-18 |
| Nom | Bibliothèque |
| Événement déclencheur | Emprunt de livre |
| Page déclencheuse | `/school/logistics/library` |
| Bouton déclencheur | "Emprunter un livre" |
| Initiateur | librarian, owner, director, student, parent |
| Acteurs possibles | librarian, owner, director |
| Étapes | 1. Créer catalogue → 2. Emprunter livre → 3. Retour livre → 4. Gérer retard |
| Statuts | disponible, emprunte, retour, en_retard |
| Notifications | Livre emprunté, livre retourné, retard de retour |
| Audit | Toutes les étapes journalisées |

### 16.19 Circuit 19 — Santé

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-19 |
| Nom | Santé |
| Événement déclencheur | Passage à l'infirmerie |
| Page déclencheuse | `/school/logistics/infirmary` |
| Bouton déclencheur | "Enregistrer une visite" |
| Initiateur | nurse, owner, director |
| Acteurs possibles | nurse, owner, director, parent |
| Étapes | 1. Enregistrer visite → 2. Soins prodigués → 3. Communication parent si nécessaire → 4. Suivi |
| Statuts | enregistre, soigne, communique, suivis |
| Notifications | Visite enregistrée, soins prodigués, communication parent |
| Audit | Toutes les étapes journalisées |

### 16.20 Circuit 20 — Groupe — Consolidation

| Attribut | Valeur |
|----------|--------|
| Identifiant | CIRC-20 |
| Nom | Groupe — Consolidation |
| Événement déclencheur | Rattachement d'une école au groupe |
| Page déclencheuse | `/group` |
| Bouton déclencheur | "Demander rattachement" |
| Initiateur | group_owner |
| Acteurs possibles | group_owner, propriétaire de l'école |
| Étapes | 1. Demander rattachement → 2. Consentement propriétaire école → 3. Rattachement effectif → 4. Consolidation des données |
| Statuts | pending, active, revoke |
| Notifications | Demande de rattachement, rattachement accepté, rattachement révoqué |
| Audit | Toutes les étapes journalisées |

### 16.21 Règles de configuration des circuits

| Règle | Description |
|-------|-------------|
| Acteurs configurables | Le propriétaire choisit chaque exécutant, approbateur, destinataire et suppléant parmi les personnes habilitées |
| Pas de rôle imposé | Aucun rôle n'est codé comme responsable exclusif d'une tâche configurable |
| Suppléants | Chaque étape peut avoir un suppléant en cas d'absence de l'acteur principal |
| Notifications | Chaque étape peut générer une notification (Web, Push, Email, SMS) |
| WhatsApp | Option future officielle avec consentement |
| Déduplication | Une saisie unique, pas de duplication par portail |
| Reprise | Possibilité de reprendre un circuit après interruption |
| Suivi de livraison | Suivi du statut de chaque notification |
| Protection des données | Les données médicales et familiales sont protégées |

---
---

## 17 — Contrats fonctionnels des données

### 17.1 Présentation

Le contrat fonctionnel des données définit chaque entité du système avec ses attributs, types, obligations, valeurs autorisées, relations, règles d'intégrité, cycle de vie, confidentialité et traçabilité. Aucun secret ni donnée personnelle réelle n'est inclus dans ce document.

### 17.2 Entités du système

#### 17.2.1 school_groups

| Attribut | Type | Obligatoire | Valeurs autorisées | Description |
|----------|------|-------------|-------------------|-------------|
| id | UUID | Oui | — | Identifiant unique du groupe |
| code | text | Oui | — | Code unique du groupe |
| name | text | Oui | — | Nom du groupe |
| owner_user_id | UUID | Oui | Référence profiles.id | Utilisateur propriétaire du groupe |
| shared_policies | jsonb | Non | — | Politiques communes du groupe |
| created_at | timestamptz | Oui | default now() | Date de création |
| updated_at | timestamptz | Oui | default now() | Date de dernière modification |

**Règles d'intégrité :** Un groupe a un seul propriétaire. Un établissement ne peut être rattaché qu'à un seul groupe à la fois (statut actif).

**Cycle de vie :** création → actif → suspendu → fermé

**Permissions :** lecture par les membres du groupe, écriture réservée au propriétaire du groupe et au Super Admin

#### 17.2.2 schools

| Attribut | Type | Obligatoire | Valeurs autorisées | Description |
|----------|------|-------------|-------------------|-------------|
| id | UUID | Oui | — | Identifiant unique de l'établissement |
| name | text | Oui | — | Nom officiel |
| commercial_name | text | Non | — | Nom commercial |
| slug | text | Oui | — | Identifiant URL unique |
| code | text | Oui | — | Code unique |
| city | text | Non | — | Ville |
| address | text | Non | — | Adresse |
| country_code | text | Non | ISO 2 | Code pays |
| email | text | Non | format email | Email de contact |
| phone | text | Non | — | Téléphone |
| status | text | Oui | draft, active, suspended, closed | Statut de l'établissement |
| is_active | boolean | Oui | true, false | Actif ou non |
| enabled_modules | text[] | Oui | M01-M14 | Modules activés |
| group_id | UUID | Non | Référence school_groups.id | Groupe rattachement |
| owner_user_id | UUID | Oui | Référence profiles.id | Propriétaire de l'établissement |
| created_at | timestamptz | Oui | default now() | Date de création |
| updated_at | timestamptz | Oui | default now() | Date de modification |

**Règles d'intégrité :** Un établissement appartient à un seul propriétaire. Un établissement appartient à au plus un groupe. Le code et le slug doivent être uniques.

**Cycle de vie :** draft → active → suspended → closed

**Permissions :** lecture par les membres de l'établissement, écriture réservée au propriétaire et au Super Admin

#### 17.2.3 profiles

| Attribut | Type | Obligatoire | Valeurs autorisées | Description |
|----------|------|-------------|-------------------|-------------|
| id | UUID | Oui | — | Identifiant unique (lié à auth.users.id) |
| full_name | text | Non | — | Nom complet |
| email | text | Non | format email | Adresse email |
| role | text | Non | — | Rôle historique (déprécié au profit des memberships) |
| preferred_locale | text | Non | fr, ar, en | Langue préférée |
| created_at | timestamptz | Oui | default now() | Date de création |

**Règles d'intégrité :** Un profil correspond à un utilisateur authentifié.

**Permissions :** lecture par l'utilisateur concerné et les administrateurs de son établissement

#### 17.2.4 memberships

| Attribut | Type | Obligatoire | Valeurs autorisées | Description |
|----------|------|-------------|-------------------|-------------|
| id | UUID | Oui | — | Identifiant unique |
| school_id | UUID | Oui | Référence schools.id | Établissement |
| user_id | UUID | Oui | Référence profiles.id | Utilisateur |
| role_id | UUID | Oui | Référence school_roles.id | Rôle dans l'établissement |
| status | text | Oui | active, suspended, revoked | Statut du mandat |
| individual_permissions | text[] | Non | — | Permissions individuelles ajoutées |
| denied_permissions | text[] | Non | — | Permissions individuelles refusées |
| created_at | timestamptz | Oui | default now() | Date de création |
| updated_at | timestamptz | Oui | default now() | Date de modification |

**Règles d'intégrité :** Un utilisateur a un seul rôle par établissement (contrainte d'unicité sur school_id + user_id).

**Permissions :** lecture par les administrateurs de l'établissement, écriture réservée au propriétaire et au Super Admin

#### 17.2.5 school_roles

| Attribut | Type | Obligatoire | Valeurs autorisées | Description |
|----------|------|-------------|-------------------|-------------|
| id | UUID | Oui | — | Identifiant unique |
| school_id | UUID | Oui | Référence schools.id | Établissement |
| code | text | Oui | — | Code du rôle (owner, director, etc.) |
| label | text | Oui | — | Libellé affiché |
| origin | text | Non | — | Origine du rôle (canonique, personnalisé) |
| route | text | Non | — | Route d'atterrissage |
| is_sensitive | boolean | Oui | true, false | Rôle sensible |
| created_at | timestamptz | Oui | default now() | Date de création |

**Règles d'intégrité :** Un rôle appartient à un seul établissement. Le code doit être unique par établissement.

**Permissions :** lecture par les membres de l'établissement, écriture réservée au propriétaire et au Super Admin

#### 17.2.6 role_permissions

| Attribut | Type | Obligatoire | Valeurs autorisées | Description |
|----------|------|-------------|-------------------|-------------|
| id | UUID | Oui | — | Identifiant unique |
| role_id | UUID | Oui | Référence school_roles.id | Rôle |
| permission_code | text | Oui | — | Code de permission |
| effect | text | Oui | allow, deny | Effet de la permission |
| created_at | timestamptz | Oui | default now() | Date de création |

**Règles d'intégrité :** Une permission est associée à un seul rôle. L'effet doit être 'allow' ou 'deny'.

**Permissions :** lecture par les administrateurs de l'établissement, écriture réservée au propriétaire et au Super Admin

#### 17.2.7 students

| Attribut | Type | Obligatoire | Valeurs autorisées | Description |
|----------|------|-------------|-------------------|-------------|
| id | UUID | Oui | — | Identifiant unique |
| school_id | UUID | Oui | Référence schools.id | Établissement |
| class_id | UUID | Non | Référence classes.id | Classe actuelle |
| first_name | text | Oui | — | Prénom |
| last_name | text | Oui | — | Nom de famille |
| birth_date | date | Non | — | Date de naissance |
| gender | text | Non | M, F, other | Genre |
| created_at | timestamptz | Oui | default now() | Date de création |

**Règles d'intégrité :** Un élève appartient à un seul établissement. Un élève peut appartenir à une classe.

**Permissions :** lecture par les membres de l'établissement et les parents de l'élève, écriture réservée au propriétaire, directeur, secrétaire et admissions

#### 17.2.8 enrollments

| Attribut | Type | Obligatoire | Valeurs autorisées | Description |
|----------|------|-------------|-------------------|-------------|
| id | UUID | Oui | — | Identifiant unique |
| student_id | UUID | Oui | Référence students.id | Élève |
| school_id | UUID | Oui | Référence schools.id | Établissement |
| class_id | UUID | Oui | Référence classes.id | Classe |
| status | text | Oui | active, suspended, graduated, withdrawn | Statut de l'inscription |
| academic_year_id | UUID | Oui | Référence academic_years.id | Année scolaire |
| created_at | timestamptz | Oui | default now() | Date de création |

**Règles d'intégrité :** Une inscription lie un élève à une classe dans une année scolaire donnée.

**Permissions :** lecture par les membres de l'établissement et les parents de l'élève, écriture réservée au propriétaire, directeur, secrétaire et admissions

#### 17.2.9 school_invoices

| Attribut | Type | Obligatoire | Valeurs autorisées | Description |
|----------|------|-------------|-------------------|-------------|
| id | UUID | Oui | — | Identifiant unique |
| school_id | UUID | Oui | Référence schools.id | Établissement |
| student_id | UUID | Oui | Référence students.id | Élève |
| amount_cents | bigint | Oui | >= 0 | Montant en centimes |
| paid_cents | bigint | Oui | >= 0 | Montant payé en centimes |
| status | text | Oui | draft, sent, paid, partial, cancelled, overdue | Statut de la facture |
| due_date | date | Non | — | Date d'échéance |
| created_at | timestamptz | Oui | default now() | Date de création |

**Règles d'intégrité :** Une facture appartient à un élève et à un établissement. Le montant payé ne peut pas dépasser le montant facturé.

**Permissions :** lecture par les membres de l'établissement et les parents de l'élève, écriture réservée au propriétaire, directeur et finance

#### 17.2.10 school_payments

| Attribut | Type | Obligatoire | Valeurs autorisées | Description |
|----------|------|-------------|-------------------|-------------|
| id | UUID | Oui | — | Identifiant unique |
| school_id | UUID | Oui | Référence schools.id | Établissement |
| invoice_id | UUID | Oui | Référence school_invoices.id | Facture concernée |
| amount_cents | bigint | Oui | >= 0 | Montant payé en centimes |
| payment_mode | text | Oui | cash, check, transfer | Mode de paiement |
| payment_date | date | Oui | — | Date de paiement |
| reference | text | Non | — | Référence de paiement |
| created_at | timestamptz | Oui | default now() | Date de création |

**Règles d'intégrité :** Un paiement est associé à une facture et à un établissement. Le montant payé ne peut pas dépasser le reste à payer.

**Permissions :** lecture par les membres de l'établissement et les parents de l'élève, écriture réservée au propriétaire, directeur et finance

#### 17.2.11 audit_logs

| Attribut | Type | Obligatoire | Valeurs autorisées | Description |
|----------|------|-------------|-------------------|-------------|
| id | UUID | Oui | — | Identifiant unique |
| domain | text | Oui | — | Domaine métier (saas, school, finance, group, etc.) |
| school_id | UUID | Non | Référence schools.id | Établissement concerné |
| actor_user_id | UUID | Oui | Référence profiles.id | Acteur de l'action |
| action_code | text | Oui | — | Code de l'action |
| entity_type | text | Oui | — | Type d'entité |
| entity_id | text | Oui | — | Identifiant de l'entité |
| metadata | jsonb | Non | — | Métadonnées supplémentaires |
| created_at | timestamptz | Oui | default now() | Date de l'action |

**Règles d'intégrité :** Un audit log est immuable après création.

**Permissions :** lecture par les administrateurs de l'établissement et le Super Admin, écriture réservée au système (RPC SECURITY DEFINER)

#### 17.2.12 group_memberships

| Attribut | Type | Obligatoire | Valeurs autorisées | Description |
|----------|------|-------------|-------------------|-------------|
| id | UUID | Oui | — | Identifiant unique |
| group_id | UUID | Oui | Référence school_groups.id | Groupe |
| user_id | UUID | Oui | Référence profiles.id | Utilisateur |
| role_code | text | Oui | group_owner, group_director, group_pedagogy, group_finance, group_administration, group_auditor, group_secretary | Rôle dans le groupe |
| status | text | Oui | active, suspended, revoked | Statut du mandat |
| created_at | timestamptz | Oui | default now() | Date de création |
| updated_at | timestamptz | Oui | default now() | Date de modification |

**Règles d'intégrité :** Un utilisateur a un seul rôle par groupe (contrainte d'unicité sur group_id + user_id).

**Permissions :** lecture par les membres du groupe, écriture réservée au propriétaire du groupe et au Super Admin

#### 17.2.13 group_school_links

| Attribut | Type | Obligatoire | Valeurs autorisées | Description |
|----------|------|-------------|-------------------|-------------|
| id | UUID | Oui | — | Identifiant unique |
| group_id | UUID | Oui | Référence school_groups.id | Groupe |
| school_id | UUID | Oui | Référence schools.id | Établissement |
| status | text | Oui | pending, active, rejected, revoked | Statut du rattachement |
| requested_by | UUID | Oui | Référence profiles.id | Utilisateur demandeur |
| consented_by | UUID | Non | Référence profiles.id | Utilisateur consentant |
| consented_at | timestamptz | Non | — | Date de consentement |
| revoked_at | timestamptz | Non | — | Date de révocation |
| created_at | timestamptz | Oui | default now() | Date de création |

**Règles d'intégrité :** Un établissement ne peut être actif que dans un seul groupe à la fois (index unique sur school_id WHERE status = 'active').

**Permissions :** lecture par les membres du groupe et le propriétaire de l'établissement, écriture réservée au propriétaire du groupe et au propriétaire de l'école

#### 17.2.14 group_policy_overrides

| Attribut | Type | Obligatoire | Valeurs autorisées | Description |
|----------|------|-------------|-------------------|-------------|
| id | UUID | Oui | — | Identifiant unique |
| group_id | UUID | Oui | Référence school_groups.id | Groupe |
| school_id | UUID | Oui | Référence schools.id | Établissement |
| policy_key | text | Oui | — | Clé de politique |
| status | text | Oui | inherited, overridden, exempted | Statut de la politique |
| custom_value | text | Non | — | Valeur personnalisée |
| reason | text | Non | — | Motif de la dérogation |
| effective_from | date | Non | — | Date de début d'application |
| effective_to | date | Non | — | Date de fin d'application |
| decided_by | UUID | Non | Référence profiles.id | Utilisateur décideur |
| created_at | timestamptz | Oui | default now() | Date de création |
| updated_at | timestamptz | Oui | default now() | Date de modification |

**Règles d'intégrité :** Une dérogation est unique par groupe, école et clé de politique.

**Permissions :** lecture par les membres du groupe et le propriétaire de l'établissement, écriture réservée au propriétaire du groupe

#### 17.2.15 v4_school_responsibilities

| Attribut | Type | Obligatoire | Valeurs autorisées | Description |
|----------|------|-------------|-------------------|-------------|
| id | UUID | Oui | — | Identifiant unique |
| school_id | UUID | Oui | Référence schools.id | Établissement |
| responsibility_code | text | Oui | — | Code de responsabilité |
| role_code | text | Oui | — | Code de rôle |
| created_by | UUID | Non | Référence profiles.id | Utilisateur créateur |
| created_at | timestamptz | Oui | default now() | Date de création |

**Règles d'intégrité :** Une responsabilité est unique par établissement, code de responsabilité et code de rôle.

**Permissions :** lecture par les membres de l'établissement, écriture réservée au propriétaire et au directeur

#### 17.2.16 delegations

| Attribut | Type | Obligatoire | Valeurs autorisées | Description |
|----------|------|-------------|-------------------|-------------|
| id | UUID | Oui | — | Identifiant unique |
| school_id | UUID | Oui | Référence schools.id | Établissement |
| delegator_user_id | UUID | Oui | Référence profiles.id | Utilisateur délégant |
| delegate_user_id | UUID | Oui | Référence profiles.id | Utilisateur délégataire |
| granted_permissions | text[] | Oui | — | Permissions déléguées |
| starts_at | timestamptz | Oui | — | Date de début |
| ends_at | timestamptz | Non | — | Date de fin |
| status | text | Oui | active, pending, revoked | Statut de la délégation |
| reason | text | Non | — | Motif de la délégation |
| created_at | timestamptz | Oui | default now() | Date de création |

**Règles d'intégrité :** Une délégation lie un délégant à un délégataire dans un établissement. Une délégation active doit avoir une date de début et peut avoir une date de fin.

**Permissions :** lecture par les membres de l'établissement, écriture réservée au propriétaire et au directeur

---
---

## 18 — Règles métier transversales

### 18.1 Année scolaire

| Règle | Description |
|-------|-------------|
| Une seule année active | Une seule année scolaire peut être active à la fois dans un établissement |
| Transition N → N+1 | La préparation de l'année N+1 est isolée de l'année N en cours |
| Élève permanent | L'élève est permanent distinct de l'inscription annuelle annuelle |
| Clôture | Une année clôturée ne peut plus recevoir de nouvelles inscriptions ni de notes |
| Réouverture | Une année clôturée peut être rouverte uniquement par le propriétaire ou le Super Admin |

### 18.2 Inscriptions et réinscriptions

| Règle | Description |
|-------|-------------|
| Inscription annuelle | Un élève est inscrit pour une année scolaire donnée |
| Réinscription | Un élève existant peut être réinscrit pour l'année suivante |
| Transfert | Un élève peut être transféré d'un établissement à un autre (transfert sécurisé) |
| Changement de classe | Un élève peut changer de classe au cours d'une année |
| Redoublement | Un élève peut redoubler (rester dans la même classe l'année suivante) |

### 18.3 Présences et absences

| Règle | Description |
|-------|-------------|
| Appel enseignant | L'enseignant appelle ses classes affectées uniquement |
| Justificatif parent | Un parent peut soumettre un justificatif pour l'absence de son enfant |
| Justificatif élève | Un élève peut soumettre un justificatif pour sa propre absence |
| Alerte | Des alertes sont générées pour les absences répétées |
| Suivi | Le surveillant général suit les absences et retards |

### 18.4 Calcul des notes et moyennes

| Règle | Description |
|-------|-------------|
| Quart de point | Les notes sont arrondies au quart de point (0, 0.25, 0.5, 0.75, 1) |
| 0 vs absent/dispensé | 0 est une note, absent et dispensé ne sont pas des notes |
| Évaluations formatives exclues | Les évaluations formatives sont exclues du calcul de la moyenne |
| Classement 1224 | Le classement utilise le système 1224 |
| Cliché versionné avec visa | Les bulletins sont versionnés avec un visa de validation |

### 18.5 Rentrée scolaire

| Règle | Description |
|-------|-------------|
| Préparation N+1 isolée | La préparation de l'année N+1 est isolée de l'année N en cours |
| Élève permanent | L'élève permanent est distinct de l'inscription annuelle |
| Activation progressive | L'ouverture des accès se fait progressivement selon les configurations |

### 18.6 Massar (export/import marocain)

| Règle | Description |
|-------|-------------|
| Export minimisé | L'export Massar contient exactement 7 colonnes |
| Neutralisation | Les caractères =+-@ sont neutralisés dans les exports CSV |
| Aucune API supposée | Aucune API Massar externe n'est supposée |
| Colonnes minimisées | 7 colonnes uniquement pour l'export |

### 18.7 Finance scolaire

| Règle | Description |
|-------|-------------|
| Séparation SaaS/école | La finance SaaS (saas_*) est strictement séparée de la finance scolaire (school_*) |
| Writes école | Les écritures de finance scolaire sont réservées au propriétaire, DG, finance et administration de l'école |
| Plateforme staff | Le staff de la plateforme ne peut pas écrire dans les livres comptables des écoles |
| Annulations | Les annulations et remboursements sont possibles sur les paiements |
| Avoirs | Les avoirs et corrections sont possibles sur les factures |

### 18.8 Protection des données

| Règle | Description |
|-------|-------------|
| Aucune donnée fictive en PROD | Aucune donnée de test n'est utilisée en production |
| Aucun secret commité | Aucun secret n'est commité dans le dépôt |
| RLS obligatoire | Toute nouvelle table exposée dans supabase/migrations/ doit avoir la RLS activée |
| MFA AAL2 | L'authentification multi-facteurs (AAL2) est requise pour les rôles sensibles (Super Admin, Propriétaire, Direction Finance) |
| Isolation inter-écoles | Un établissement ne peut pas accéder aux données d'un autre établissement |
| Isolation inter-groupes | Un groupe ne peut pas accéder aux établissements hors de son périmètre |
| Isolation parent/élève | Un parent ne voit que ses enfants liés, un élève ne voit que ses propres données |

### 18.9 Calculs financiers

| Règle | Description |
|-------|-------------|
| Pas de double comptage | Les totaux consolidés ne comptent pas deux fois le même établissement |
| Zéro dénominateur | Les taux sont null quand le dénominateur est zéro |
| Montants positifs | Les montants sont arrondis à l'entier supérieur (cents) |
| Récupération | Le taux de recouvrement = payé / facturé |

### 18.10 Calculs pédagogiques

| Règle | Description |
|-------|-------------|
| Taux d'assiduité | Présents / Total × 100 |
| Taux de collection | Payé / Facturé × 100 |
| Moyenne pondérée | Les moyennes utilisent les coefficients des matières |
| Classement | Le classement utilise le système 1224 |

---

### 18.11 Règles de cycle de vie des établissements

| Règle | Description |
|-------|-------------|
| Création brouillon | Un établissement est créé en statut brouillon |
| Activation | Un établissement passe en statut actif après approbation |
| Suspension | Un établissement peut être suspendu temporairement |
| Réactivation | Un établissement suspendu peut être réactivé |
| Fermeture | Un établissement peut être fermé définitivement (pas de suppression destructive) |

### 18.12 Règles de cycle de vie des abonnements

| Règle | Description |
|-------|-------------|
| Activation | Un abonnement est activé lors de la souscription |
| Expiration | Un abonnement expire à la date de fin |
| Suspension | Un abonnement peut être suspendu par l'administrateur |
| Réactivation | Un abonnement suspendu peut être réactivé |
| Annulation | Un abonnement peut être annulé |

---
---

## 19 — Parcours métier de bout en bout

### 19.1 Parcours 1 : Ouverture d'établissement

| Étape | Acteur | Page | Action | Donnée | Résultat |
|-------|--------|------|--------|--------|----------|
| 1 | Super Admin | `/platform/schools/create` | Créer établissement | Identité, modules, propriétaire | Brouillon créé |
| 2 | Super Admin | `/platform/schools/[id]` | Désigner propriétaire | Compte propriétaire | Propriétaire désigné |
| 3 | Super Admin | `/platform/schools/[id]/invite` | Inviter propriétaire | Email, mot de passe initial | Invitation envoyée |
| 4 | Propriétaire | `/auth/set-password` | Activer compte | Mot de passe | Compte activé |
| 5 | Propriétaire | `/school/academics/years` | Créer année scolaire | Nom, dates | Année créée |
| 6 | Propriétaire | `/school/academics/classes` | Créer classes | Niveaux, capacité | Classes créées |
| 7 | Propriétaire | `/school/academics/subjects` | Créer matières | Nom, coefficient | Matières créées |
| 8 | Propriétaire | `/school/finance/fees` | Définir tarifs | Grilles tarifaires | Tarifs définis |
| 9 | Super Admin | `/platform/schools/[id]` | Approuver ouverture | Statut actif | Établissement opérationnel |
| 10 | Propriétaire | `/school/dashboard` | Accéder au dashboard | Données consolidées | Tableau de bord affiché |

**Exceptions :** Code déjà existant → erreur SCHOOL_CODE_ALREADY_EXISTS. Groupe inexistant → erreur SCHOOL_GROUP_NOT_FOUND. Email invalide → erreur SCHOOL_EMAIL_INVALID.

---

### 19.2 Parcours 2 : Admission d'un élève

| Étape | Acteur | Page | Action | Donnée | Résultat |
|-------|--------|------|--------|--------|----------|
| 1 | Parent | `/portal/parent` | Soumettre candidature | Dossier élève, pièces | Candidature créée |
| 2 | Admissions | `/school/admissions` | Vérifier dossier | Pièces, dossiers | Dossier vérifié |
| 3 | Admissions/Director | `/school/admissions` | Décision | Accepté/Refusé/Attente | Statut mis à jour |
| 4 | Admissions | `/school/academics/classes` | Affecter classe | Classe, élève | Élève affecté |
| 5 | Finance | `/school/finance/fees` | Facturer inscription | Montant, échéancier | Facture créée |
| 6 | Parent | `/portal/parent/finance` | Payer inscription | Montant, mode | Paiement enregistré |
| 7 | Owner/Director | `/school/students` | Créer compte parent/élève | Email, mot de passe | Comptes créés |

**Exceptions :** Candidature incomplète → refus. Place disponible insuffisante → liste d'attente. Frais non payés → inscription non validée.

---

### 19.3 Parcours 3 : Pédagogie (Année → Classe → Matière → Enseignant → Devoir → Note → Validation → Publication)

| Étape | Acteur | Page | Action | Donnée | Résultat |
|-------|--------|------|--------|--------|----------|
| 1 | Owner/Director | `/school/academics/years` | Créer année | Nom, dates | Année créée |
| 2 | Owner/Director | `/school/academics/classes` | Créer classe | Niveau, capacité | Classe créée |
| 3 | Owner/Director | `/school/academics/subjects` | Créer matière | Nom, coeff, niveau | Matière créée |
| 4 | Owner/Director | `/school/academics/classes` | Affecter enseignant | Classe, enseignant | Affectation créée |
| 5 | Teacher | `/school/homework` | Créer devoir | Titre, date, classe | Devoir publié |
| 6 | Student | `/portal/student/homework` | Rendre devoir | Fichier, texte | Devoir rendu |
| 7 | Teacher | `/school/homework` | Corriger devoir | Note, commentaire | Devoir corrigé |
| 8 | Teacher | `/school/grades` | Saisir note | Élève, évaluation, note | Note saisie |
| 9 | Pedagogic Director | `/school/grades` | Valider résultats | Notes, classe | Notes validées |
| 10 | Owner/Director | `/school/grades/bulletins` | Publier bulletins | Notes, classe | Bulletins publiés |
| 11 | Parent/Student | `/portal/parent/bulletins` ou `/portal/student/grades` | Consulter bulletin | Notes, moyennes | Bulletin affiché |

**Exceptions :** Note hors intervalle → rejet. Élève non affecté à la classe → refus. Période clôturée → modification impossible.

---

### 19.4 Parcours 5 : Présences et absences

| Étape | Acteur | Page | Action | Donnée | Résultat |
|-------|--------|------|--------|--------|----------|
| 1 | Teacher | `/school/attendance` | Appeler l'appel | Classe, date, présences | Présences enregistrées |
| 2 | Parent | `/portal/parent` | Soumettre justificatif | Absence, document | Justificatif soumis |
| 3 | Surveillant | `/school/attendance` | Traiter justificatif | Absence, décision | Justificatif accepté/refusé |
| 4 | Owner/Director | `/school/attendance` | Générer alerte | Élève, absences répétées | Alerte créée |

**Exceptions :** Absence déjà justifiée → refus. Élève non dans la classe → refus.

---

### 19.5 Parcours 6 : Finance scolaire

| Étape | Acteur | Page | Action | Donnée | Résultat |
|-------|--------|------|--------|--------|----------|
| 1 | Owner/Finance | `/school/finance/fees` | Créer grille tarifaire | Nom, montants | Grille créée |
| 2 | Owner/Finance | `/school/finance/invoices` | Créer facture | Élève, montant, échéance | Facture créée |
| 3 | Parent | `/portal/parent/finance` | Consulter facture | Facture | Facture affichée |
| 4 | Parent | `/portal/parent/finance` | Initier paiement | Montant, mode | Paiement initié |
| 5 | Finance/Owner | `/school/finance/payments` | Enregistrer encaissement | Montant, mode, date | Encaissement enregistré |
| 6 | Finance/Owner | `/school/finance/invoices` | Émettre reçu | Facture, paiement | Reçu généré |
| 7 | Owner/Director | `/school/finance` | Consulter tableau de bord | Totaux, encaissements | Tableau de bord affiché |

**Exceptions :** Montant dépassant le reste à payer → refus. Facture déjà payée → refus. Élève non trouvé → erreur.

---

### 19.6 Parcours 7 : Ressources humaines

| Étape | Acteur | Page | Action | Donnée | Résultat |
|-------|--------|------|--------|--------|----------|
| 1 | Owner/Director | `/school/hr/recruitment` | Créer recrutement | Poste, profil | Recrutement créé |
| 2 | Owner/Director | `/school/hr/employees` | Créer contrat | Employé, contrat, dates | Contrat créé |
| 3 | HR | `/school/hr/leaves` | Demander congé | Employé, dates, motif | Demande créée |
| 4 | Owner/Director | `/school/hr/leaves` | Valider congé | Demande, décision | Congé validé/refusé |
| 5 | Owner/Director | `/school/hr/payroll` | Calculer paie | Employé, période | Paie calculée |
| 6 | Owner/Director | `/school/hr/payroll` | Générer bulletin | Employé, période | Bulletin généré |

**Exceptions :** Employé non trouvé → erreur. Congé chevauchant → refus. Solde insuffisant → refus.

---

### 19.7 Parcours 8 : Communication

| Étape | Acteur | Page | Action | Donnée | Résultat |
|-------|--------|------|--------|--------|----------|
| 1 | Owner/Director/Teacher | `/school/communication` | Créer annonce | Titre, corps, audience | Annonce créée (brouillon) |
| 2 | Owner/Director | `/school/communication` | Publier annonce | Annonce, statut publié | Annonce publiée |
| 3 | Parent/Teacher/Student | `/portal/parent/messages` ou `/portal/teacher/messages` | Consulter annonce | Annonce | Annonce affichée |
| 4 | Parent | `/portal/parent/messages` | Répondre | Message, destinataire | Message envoyé |

**Exceptions :** Audience non trouvée → refus. Message trop long → erreur de validation.

---

### 19.8 Parcours 9 : Transport

| Étape | Acteur | Page | Action | Donnée | Résultat |
|-------|--------|------|--------|--------|----------|
| 1 | Owner/Director | `/school/logistics/transport` | Créer ligne | Nom, arrêts | Ligne créée |
| 2 | Owner/Director | `/school/logistics/transport` | Affecter chauffeur | Ligne, chauffeur | Affectation créée |
| 3 | Owner/Director | `/school/logistics/transport` | Affecter véhicule | Ligne, véhicule | Affectation créée |
| 4 | Owner/Director | `/school/logistics/transport` | Affecter élève | Élève, ligne | Élève affecté |
| 5 | Owner/Director | `/school/logistics/transport` | Pointage montée-descente | Élève, ligne, heure | Pointage enregistré |

**Exceptions :** Ligne pleine → refus. Élève déjà affecté à une ligne → refus.

---

### 19.9 Parcours 10 : Cantine

| Étape | Acteur | Page | Action | Donnée | Résultat |
|-------|--------|------|--------|--------|----------|
| 1 | Owner/Director | `/school/logistics/canteen` | Créer menu | Date, plats, régimes | Menu créé |
| 2 | Parent | `/portal/parent/canteen` | Réserver repas | Enfant, menu, date | Réservation créée |
| 3 | Canteen Manager | `/school/logistics/canteen` | Pointer consommation | Enfant, menu, date | Consommation pointée |
| 4 | Canteen Manager | `/school/logistics/canteen` | Facturer | Consommation, montants | Facture générée |

**Exceptions :** Menu non disponible pour la date → refus. Régime non respecté → alerte.

---

### 19.10 Parcours 11 : Bibliothèque

| Étape | Acteur | Page | Action | Donnée | Résultat |
|-------|--------|------|--------|--------|----------|
| 1 | Owner/Director | `/school/logistics/library` | Créer livre | Titre, auteur, catégorie | Livre créé |
| 2 | Student/Parent | `/portal/student/library` ou `/portal/parent/library` | Consulter catalogue | Livre | Livre affiché |
| 3 | Librarian | `/school/logistics/library` | Enregistrer prêt | Livre, élève, date | Prêt enregistré |
| 4 | Librarian | `/school/logistics/library` | Enregistrer retour | Livre, élève, date | Retour enregistré |
| 5 | Librarian | `/school/logistics/library` | Gérer retard | Livre, élève | Alerte retard |

**Exceptions :** Livre déjà emprunté → refus. Livre non trouvé → erreur.

---

### 19.11 Parcours 12 : Infirmerie

| Étape | Acteur | Page | Action | Donnée | Résultat |
|-------|--------|------|--------|--------|----------|
| 1 | Nurse | `/school/logistics/infirmary` | Enregistrer visite | Élève, motif, date | Visite enregistrée |
| 2 | Nurse | `/school/logistics/infirmary` | Prodiguer soins | Élève, soin, date | Soins enregistrés |
| 3 | Nurse | `/school/logistics/infirmary` | Communiquer parent | Élève, motif | Notification envoyée |
| 4 | Nurse | `/school/logistics/infirmary` | Créer PAI | Élève, plan | PAI créé |

**Exceptions :** Élève non trouvé → erreur. PAI déjà existant → mise à jour.

---

### 19.12 Parcours 13 : Groupe scolaire

| Étape | Acteur | Page | Action | Donnée | Résultat |
|-------|--------|------|--------|--------|----------|
| 1 | Owner Groupe | `/group` | Demander rattachement | Groupe, école | Demande créée |
| 2 | Owner École | `/group` | Accepter rattachement | Demande, école | École rattachée |
| 3 | Owner Groupe | `/group/members` | Attribuer mandat | Utilisateur, rôle | Mandat créé |
| 4 | Owner Groupe | `/group/policies` | Publier politique | Clé, valeur | Politique publiée |
| 5 | Owner Groupe | `/group/policies` | Créer dérogation | École, clé, statut | Dérogation créée |
| 6 | Owner Groupe | `/group` | Consulter consolidation | Group, écoles | Indicateurs consolidés |

**Exceptions :** École déjà rattachée à un autre groupe → refus. Groupe inexistant → erreur. École extérieure au groupe → refus d'accès.

---

### 19.13 Règles de transition entre parcours

| Transition | Condition | Action |
|------------|-----------|--------|
| Admission → Inscription | Candidature acceptée | Créer inscription |
| Inscription → Classe | Classe disponible | Affecter élève à classe |
| Classe → Matière | Matière affectée à classe | Afficher matière dans classe |
| Devoir → Note | Devoir rendu | Saisir note |
| Note → Bulletin | Période clôturée | Générer bulletin |
| Facture → Paiement | Facture émise | Enregistrer paiement |
| Paiement → Reçu | Paiement confirmé | Générer reçu |
| Année → Rentrée N+1 | Année clôturée | Préparer année suivante |
| Élève → Sortie | Élève quitte l'établissement | Archiver dossier élève |

---
---

## 20 — Exigences spécifiques par famille de rôles

### 20.1 Groupe scolaire

Le groupe scolaire permet à un propriétaire de piloter plusieurs établissements depuis un espace centralisé.

**Fonctionnalités canoniques :**
- Tableau de bord stratégique avec consolidation multi-établissements
- Liste des établissements rattachés avec indicateurs individuels
- Comparaison des établissements (effectifs, assiduité, finance)
- Membres et affectations (7 rôles groupe)
- Responsabilités configurables par rôle groupe
- Mandats (attribution, révocation, réactivation)
- Délégations (attribution, révocation, expiration)
- Politiques communes (création, révocation, dérogations locales)
- Décisions et validations (rattachements écoles, politiques)
- Historique et journal d'audit
- Alertes importantes (isolation, rattachements, mandats)

**Rôles du groupe :**
1. **group_owner** : Gouvernance complète (hors Super Admin SaaS). Tous les droits du groupe.
2. **group_director** : Pilotage opérationnel. Dérogations locales, annonces, exports. Pas de gestion mandats.
3. **group_pedagogy** : Consolidation pédagogique (effectifs, assiduité, résultats). Pas finance/RH.
4. **group_finance** : Consolidation financière (facturé, encaissé, impayés, dépenses). Pas pédagogie/RH.
5. **group_administration** : Admissions, RH, communication. Pas finance/pédagogie.
6. **group_auditor** : Lecture seule sur toutes les pages groupe. Audit et journalisation. Aucune écriture.
7. **group_secretary** : Communication, admissions (brouillons). Pas finance/RH/pédagogie.

**Périmètre :** Uniquement les établissements rattachés et consentis au groupe. Aucun accès aux établissements hors périmètre.

---

### 20.2 Propriétaire d'établissement (`owner`)

**Mission principale :** Piloter l'établissement de manière autonome, sans dépendre du Super Admin SaaS pour la gestion quotidienne.

**Responsabilités de base :**
- Configuration de l'établissement (années, classes, matières, enseignants, élèves, tarifs)
- Gestion des collaborateurs (invitations, rôles, affectations, suspensions)
- Attribution des responsabilités supplémentaires
- Gestion des délégations
- Configuration des politiques et règles internes
- Gestion des modules activés (dans le cadre de l'abonnement)
- Décisions et validations (circuits de validation)
- Historique et audit de l'établissement

**Responsabilités interdites :**
- Accès aux établissements hors de son périmètre
- Obtention automatique des droits Super Admin SaaS
- Modification des données d'autres établissements

**Pages autorisées :** Toutes les pages `/school/*` de l'établissement

**Pages interdites :** `/platform/*` (Super Admin), `/group/*` (sauf si aussi membre d'un groupe avec rôle approprié)

---

### 20.3 Directeur d'établissement (`director`)

**Mission principale :** Pilotage opérationnel de l'établissement.

**Responsabilités de base :**
- Pilotage opérationnel (indicateurs, alertes)
- Suivi des effectifs et admissions
- Suivi du personnel et des présences
- Suivi de la discipline et des communications
- Validation administrative (dans le cadre des délégations)
- Suivi financier selon délégation
- Rapports et alertes opérationnelles

**Responsabilités interdites :**
- Actions réservées au propriétaire sans délégation valide (gestion des modules, changement de propriétaire)
- Accès aux établissements hors de son périmètre

**Limites entre direction de groupe et direction d'établissement :**
- Le directeur de groupe pilote plusieurs établissements (consolidation)
- Le directeur d'établissement pilote un seul établissement (opérationnel)
- Le directeur de groupe ne peut pas gérer la pédagogie quotidienne d'un établissement spécifique
- Le directeur d'établissement ne peut pas consulter les données d'autres établissements du groupe (sauf s'il est aussi membre de ce groupe avec rôle approprié)

---

### 20.4 Directeur pédagogique (`pedagogic_director`)

**Mission principale :** Pilotage pédagogique de l'établissement.

**Responsabilités de base :**
- Gestion des années scolaires, niveaux, classes et groupes
- Gestion des matières et coefficients
- Affectations pédagogiques (enseignants, classes, matières, périodes)
- Emplois du temps (créneaux, salles, enseignants, détection de conflits)
- Compétences et cahier de texte
- Évaluations, notes et bulletins
- Progression pédagogique et suivi des élèves
- Validation pédagogique

**Restrictions :**
- Pas d'accès aux données financières non autorisées (finance scolaire, SaaS)
- Pas d'accès aux données RH confidentielles sans autorisation
- Pas d'accès aux admissions (sauf délégation)

---

### 20.5 Responsable financier (`finance`)

**Mission principale :** Gestion de la finance scolaire de l'établissement.

**Responsabilités de base :**
- Facturation scolaire (grilles, frais d'inscription, mensualités, échéanciers)
- Encaissements (espèces, chèques, virements)
- Impayés et relances
- Dépenses (petites dépenses, caisse)
- Indicateurs consolidés (facturé, encaissé, impayé, taux de recouvrement)
- Comparaison des établissements (si groupe)
- Filtres par période
- Exports (CSV, PDF)
- Validations financières autorisées

**Règles de calcul :**
- Totaux sans double comptage
- Arrondis au centime près
- Statuts des factures (draft, sent, paid, partial, cancelled, overdue) respectés
- Règles de fratrie (si configurées)
- Bourses et remises appliquées

**Restrictions :**
- Pas de mélange entre facturation scolaire et abonnements SaaS
- Pas d'accès aux données pédagogiques individuelles non autorisées
- Pas d'accès aux données RH confidentielles sans autorisation

---

### 20.6 Responsable administratif (`school_admin`)

**Mission principale :** Gestion administrative de l'établissement.

**Responsabilités de base :**
- Admissions (candidatures, dossiers, décisions)
- Dossiers administratifs (élèves, familles)
- Effectifs et suivi administratif
- Documents (génération, archivage)
- Coordination des établissements (si groupe)
- Personnel et RH autorisés (selon délégation)
- Demandes administratives (attestations, certificats)

**Restrictions :**
- Confidentialité des dossiers respectée
- Pas de privilèges financiers automatiques (sauf délégation)
- Pas de privilèges de gouvernance automatiques (sauf délégation)

---

### 20.7 Secrétaire (`secretary`)

**Mission principale :** Communication administrative et gestion des documents.

**Responsabilités de base :**
- Communication administrative (annonces, messages aux familles)
- Documents (génération, transmission)
- Demandes (attestations, certificats)
- Tâches administratives (saisie, préparation de dossiers)
- Transmission des dossiers
- Historique des échanges

**Restrictions :**
- Pas de privilèges de validation et de gouvernance automatiques (sauf délégation)
- Pas de privilèges financiers automatiques (sauf délégation)
- Pas d'accès aux données RH confidentielles sans autorisation

---

### 20.8 Responsable admissions (`admissions`)

**Mission principale :** Gestion du processus d'admission.

**Responsabilités de base :**
- Formulaires de candidature (création, gestion)
- Pièces et dossiers (réception, validation)
- Listes d'attente (gestion, priorisation)
- Décisions d'admission (acceptation, refus, liste d'attente)
- Réinscriptions (campagnes, campagnes de réinscription)

**Restrictions :**
- Pas d'accès aux données financières au-delà des frais d'inscription
- Pas d'accès aux données pédagogiques (notes, présences) sauf délégation

---

### 20.9 Responsable RH (`hr`)

**Mission principale :** Gestion des ressources humaines de l'établissement.

**Responsabilités de base :**
- Dossiers du personnel (identité, contrats, qualifications)
- Plannings et heures
- Congés et absences (demandes, validations)
- Heures supplémentaires
- Recrutement (candidatures, entretiens, embauches)
- Formation continue
- Éléments variables de paie

**Restrictions :**
- Confidentialité des données RH respectées
- Pas d'accès aux données financières automatiques (sauf délégation)
- Pas d'accès aux données pédagogiques automatiques (sauf délégation)

---

### 20.10 Responsable communication (`communication`)

**Mission principale :** Communication administrative et messagerie.

**Responsabilités de base :**
- Annonces (création, publication, ciblage)
- Messages (envoi, réception, historique)
- Destinataires (sélection par rôle, classe, école)
- Établissements ciblés (si groupe)
- Notifications (push, email, SMS)
- Modération et signalement (si configuré)
- Pièces jointes (si configuré)

**Restrictions :**
- Pas de privilèges de validation financière (sauf délégation)
- Pas d'accès aux données RH confidentielles sans autorisation
- Pas d'envoi aux destinataires extérieurs à l'établissement (ou au groupe)

---

### 20.11 Surveillant général (`surveillant_general`)

**Mission principale :** Gestion de la vie scolaire (présences, discipline).

**Responsabilités de base :**
- Appel et présences (classes assignées)
- Absences et retards (saisie, suivi)
- Discipline (incidents, avertissements, sanctions)
- Justificatifs parents (examen, décision)
- Alertes et suivi (absences répétées, incidents récurrents)

**Restrictions :**
- Pas d'accès aux données financières
- Pas d'accès aux données pédagogiques (notes) sauf délégation
- Pas d'accès aux données RH

---

### 20.12 Surveillant (`surveillant`)

**Mission principale :** Appel et signalement des présences/discipline.

**Responsabilités de base :**
- Appel des présences (classes assignées)
- Signalement des incidents (discipline, retards)
- Consultation des absences de ses classes

**Restrictions :**
- Pas de privilèges de validation (sauf délégation)
- Pas d'accès aux données financières
- Pas d'accès aux données pédagogiques complètes (notes)
- Pas d'accès aux données RH

---

### 20.13 Enseignant (`teacher`)

**Mission principale :** Gestion pédagogique des classes affectées.

**Responsabilités de base :**
- Classes attribuées (emploi du temps, élèves)
- Appel et notes (saisie, validation)
- Devoirs et contenus (création, publication, correction)
- Cahier de texte (séances, contenus, progression)
- Communication autorisée (messages aux parents/élèves de ses classes)
- Agenda (événements de ses classes)

**Restrictions :**
- Accès limité aux classes et matières affectées
- Pas d'accès aux données financières
- Pas d'accès aux données RH
- Pas d'accès aux données d'autres classes non affectées

---

### 20.14 Personnel (`staff`)

**Mission principale :** Exécution des tâches administratives et logistiques.

**Responsabilités de base :**
- Tâches assignées (création, exécution, clôture)
- Plannings et heures
- Informations personnelles (consultation, mise à jour limitée)
- Demandes administratives (congés, matériel, etc.)

**Restrictions :**
- Pas d'accès aux données financières
- Pas d'accès aux données pédagogiques (notes) sauf délégation
- Pas d'accès aux données RH confidentielles

---

### 20.15 Responsable transport (`transport_manager`)

**Mission principale :** Gestion du transport scolaire.

**Responsabilités de base :**
- Lignes et arrêts (création, modification)
- Affectation des élèves aux lignes
- Chauffeurs et véhicules (affectation, disponibilité)
- Pointage montée-descente
- Incidents de trajet (signalement, suivi)

**Restrictions :**
- Pas d'accès aux données financières
- Pas d'accès aux données pédagogiques (notes)
- Pas d'accès aux données RH confidentielles

---

### 20.16 Responsable cantine (`canteen_manager`)

**Mission principale :** Gestion de la cantine scolaire.

**Responsabilités de base :**
- Menus et régimes (création, modification)
- Réservations de repas (élèves, dates)
- Pointage de consommation
- Facturation cantine (si module activé)

**Restrictions :**
- Pas d'accès aux données financières générales (sauf facturation cantine)
- Pas d'accès aux données pédagogiques
- Pas d'accès aux données RH

---

### 20.17 Bibliothécaire (`librarian`)

**Mission principale :** Gestion de la bibliothèque scolaire.

**Responsabilités de base :**
- Catalogue et exemplaires (création, gestion)
- Prêts et retours (enregistrement, suivi)
- Réservations et relances
- Codes-barres (si configuré)

**Restrictions :**
- Pas d'accès aux données financières
- Pas d'accès aux données pédagogiques (notes)
- Pas d'accès aux données RH

---

### 20.18 Infirmier (`nurse`)

**Mission principale :** Gestion des soins et de la santé scolaire.

**Responsabilités de base :**
- Contacts d'urgence (élèves, personnel)
- Passages et soins (enregistrement, suivi)
- Plans d'accueil individualisés (PAI)
- Stock de médicaments (gestion, alertes)
- Habilitations sanitaires (vérification, renouvellement)

**Restrictions :**
- Confidentialité des données médicales respectées (accès limité)
- Pas d'accès aux données financières
- Pas d'accès aux données pédagogiques (notes)
- Pas d'accès aux données RH confidentielles

---

### 20.19 Parent (`parent`)

**Mission principale :** Suivi scolaire de ses enfants.

**Responsabilités de base :**
- Tableau de bord des enfants (effectifs, présences, notes)
- Emploi du temps des enfants
- Cours et ressources (consultation)
- Devoirs (consultation, suivi des rendus)
- Notes et résultats (consultation des bulletins)
- Absences et retards (consultation, justificatifs)
- Discipline (consultation des incidents)
- Finance (consultation des factures, paiements)
- Autorisations parentales (accord, refus)
- Transport scolaire (consultation des lignes)
- Cantine (consultation des menus, réservations)
- Santé scolaire (consultation des visites, soins)
- Documents (consultation, téléchargement)
- Messagerie (envoi, réception avec l'école)
- Agenda et événements (consultation)
- Notifications (consultation, préférences)
- Mon profil (informations, mot de passe)

**Restrictions :**
- Accès uniquement aux enfants liés au compte
- Pas d'accès aux données d'autres familles
- Pas d'accès aux données des autres élèves
- Pas d'accès aux données financières générales (sauf factures de ses enfants)
- Pas d'accès aux données RH
- Pas d'accès aux données de gouvernance

---

### 20.20 Élève (`student`)

**Mission principale :** Suivi de sa propre scolarité.

**Responsabilités de base :**
- Tableau de bord (effectifs, notes, présences)
- Mes matières (cours, ressources)
- Emploi du temps (consultation)
- Cahier de texte (séances, contenus, devoirs)
- Devoirs (rendu, suivi)
- Évaluations (consultation des résultats)
- Notes et résultats (consultation des bulletins)
- Assiduité (consultation des présences/absences)
- Discipline (consultation des incidents)
- Bibliothèque (catalogue, réservations)
- Transport (consultation des lignes)
- Cantine (consultation des menus)
- Mes demandes (suivi des demandes administratives)
- Messagerie (envoi, réception avec l'école)
- Agenda (consultation des événements)
- Notifications (consultation)
- Mon profil (informations, mot de passe)

**Restrictions :**
- Accès uniquement aux propres données
- Pas d'accès aux données des autres élèves
- Pas d'accès aux données financières (sauf factures de sa famille)
- Pas d'accès aux données RH
- Pas d'accès aux données de gouvernance

---

### 20.21 Règles transversales applicables à tous les rôles

| Règle | Description |
|-------|-------------|
| Aucun accès aux établissements hors périmètre | Un utilisateur ne peut accéder qu'aux établissements de son groupe ou de son établissement unique |
| Aucun accès aux données d'autres familles | Un parent ne voit que ses enfants liés |
| Aucun accès aux données d'autres élèves | Un élève ne voit que ses propres données |
| RLS obligatoire | Toutes les tables métier ont la RLS activée |
| MFA AAL2 | Requis pour les rôles sensibles (Super Admin, Propriétaire, Direction Finance) |
| Refus par défaut | Toute action non explicitement autorisée est refusée |
| Les refus explicites priment | Un refus explicite l'emporte sur toute autorisation |
| Pas d'auto-élévation | Un utilisateur ne peut pas s'attribuer des privilèges supérieurs |
| Pas de Super Admin automatiquement | Un propriétaire de groupe n'obtient pas automatiquement les droits Super Admin |

---
---

## 21 — Authentification et gestion des sessions

### 21.1 Écrans et comportements

| Écran | URL | Objectif | Rôles autorisés |
|-------|-----|----------|-----------------|
| Connexion | `/auth/login` | Authentification utilisateur | Tous (non authentifiés) |
| Invitation | `/auth/owner-invitation` | Activation compte propriétaire | Invités |
| Acceptation invitation | `/auth/accept-invitation` | Acceptation invitation établissement | Invités |
| Set password | `/auth/set-password` | Définition mot de passe initial | Utilisateurs invités |
| Mot de passe oublié | `/auth/forgot-password` | Demande réinitialisation | Tous |
| Réinitialisation | `/auth/reset-password` | Réinitialisation mot de passe | Utilisateurs avec jeton |
| MFA | `/auth/mfa` | Vérification jeton TOTP | Utilisateurs avec MFA activé |
| Vérification session | `/auth/session` | Vérification validité session | Tous |
| Session expirée | `/auth/session-expired` | Information session expirée | Tous |
| Choix d'affectation | `/auth/select-context` | Choix établissement/rôle | Utilisateurs multi-affectations |
| Changement de rôle | `/auth/change-role` | Changement rôle actif | Utilisateurs multi-rôles |
| Changement d'établissement | `/auth/change-school` | Changement établissement actif | Utilisateurs multi-établissements |
| Compte suspendu | `/auth/account-suspended` | Information compte suspendu | Utilisateurs suspendus |
| Accès interdit | `/auth/access-denied` | Information accès interdit | Tous |
| Déconnexion | `/auth/logout` | Fermeture de session | Tous authentifiés |

### 21.2 Flux de connexion

| Étape | Acteur | Action | Résultat |
|-------|--------|--------|----------|
| 1 | Utilisateur | Saisit email et mot de passe | Tentative d'authentification |
| 2 | Système | Vérifie credentials | Jeton d'accès ou erreur |
| 3 | Système | Vérifie MFA (si activé) | Redirection vers MFA ou session |
| 4 | Système | Vérifie affectations | Liste des établissements/rôles |
| 5 | Système | Détermine rôle d'atterrissage | Route d'atterrissage |
| 6 | Utilisateur | Redirigé vers tableau de bord | Session active |

### 21.3 Règles de redirection

| Situation | Redirection |
|-----------|-------------|
| Utilisateur non authentifié sur page protégée | `/auth/login` avec message |
| Session expirée | `/auth/session-expired` |
| Compte suspendu | `/auth/account-suspended` |
| Accès interdit (permission insuffisante) | `/auth/access-denied` avec message |
| Utilisateur multi-affectations sans rôle sélectionné | `/auth/select-context` |
| Utilisateur multi-établissements sans établissement sélectionné | `/auth/change-school` |
| Connexion réussie | Route d'atterrissage du rôle (ex: `/school/dashboard` pour owner) |
| Déconnexion | `/auth/login` |

### 21.4 Règles de session

| Règle | Description |
|-------|-------------|
| Jeton d'accès | JWT avec expiration configurable |
| Jeton de refresh | Permet renouvellement du jeton d'accès |
| MFA (AAL2) | Requis pour les rôles sensibles (Super Admin, Propriétaire, Direction Finance) |
| Session expirée | Redirection automatique vers login |
| Compte suspendu | Blocage de toutes les actions |
| Changement de rôle | Recalcul des permissions effectives |
| Changement d'établissement | Recalcul du périmètre de données |
| Déconnexion | Invalidation du jeton et suppression des cookies |

### 21.5 Sécurité de session

| Exigence | Description |
|----------|-------------|
| Aucun secret commité | Les secrets (clés de chiffrement, clés de signature JWT) ne sont jamais dans le dépôt |
| Variables d'environnement | Les secrets sont stockés dans les variables d'environnement du serveur |
| HTTPS obligatoire | Toutes les communications d'authentification utilisent HTTPS |
| Durée de session | Configurable (défaut : 24h pour le jeton d'accès, 7j pour le refresh) |
| Révocation | Possibilité de révoquer toutes les sessions d'un utilisateur |
| Connexions simultanées | Limite configurable par utilisateur |
| Journalisation | Toutes les connexions, déconnexions et échecs sont journalisés |

---
---

## 22 — Design system Horizon

### 22.1 Présentation

Le design system Horizon est l'identité visuelle de MadrassaOS SMS PRO. Il doit être préservé strictement. Aucune nouvelle palette couleur ne doit être créée.

### 22.2 Palette de couleurs

Les couleurs réelles doivent être vérifiées dans les sources du projet (`apps/web/src/app/globals.css` et fichiers de configuration Tailwind).

| Rôle | Couleur | Utilisation |
|------|---------|-------------|
| Primary | À vérifier dans globals.css | Boutons principaux, liens actifs, en-têtes |
| Secondary | À vérifier dans globals.css | Boutons secondaires, éléments discrets |
| Accent | À vérifier dans globals.css | Éléments d'accentuation, badges |
| Success | À vérifier dans globals.css | Messages de succès, états validés |
| Warning | À vérifier dans globals.css | Messages d'avertissement, états en attente |
| Error | À vérifier dans globals.css | Messages d'erreur, états refusés |
| Info | À vérifier dans globals.css | Messages d'information, états neutres |
| Background | À vérifier dans globals.css | Fond de page |
| Surface | À vérifier dans globals.css | Cartes, composants |
| Text | À vérifier dans globals.css | Texte principal |
| Text Secondary | À vérifier dans globals.css | Texte secondaire |

### 22.3 Typographie

| Élément | Police | Taille | Poids | Utilisation |
|---------|--------|--------|-------|-------------|
| Titre principal | À vérifier | 2rem | Bold | H1 des pages |
| Titre de section | À vérifier | 1.5rem | Bold | H2 des sections |
| Titre de carte | À vérifier | 1.25rem | Bold | Titres de composants |
| Texte principal | À vérifier | 1rem | Regular | Corps de texte |
| Texte secondaire | À vérifier | 0.875rem | Regular | Texte de support |
| Texte petit | À vérifier | 0.75rem | Regular | Mentions légales, aide |
| Monospace | À vérifier | 0.875rem | Regular | Codes, identifiants |

### 22.4 Espacements

| Élément | Valeur | Utilisation |
|---------|--------|-------------|
| XS | 0.25rem (4px) | Espacement interne petit |
| SM | 0.5rem (8px) | Espacement interne moyen |
| MD | 1rem (16px) | Espacement standard |
| LG | 1.5rem (24px) | Espacement large |
| XL | 2rem (32px) | Espacement très large |
| XXL | 3rem (48px) | Espacement section |

### 22.5 Composants

| Composant | Propriétés | États |
|-----------|------------|-------|
| Bouton | Taille (sm, md, lg), Variante (primary, secondary, outline, ghost), État (default, hover, active, disabled, loading) | Normal, survol, actif, désactivé, chargement |
| Champ | Type (text, email, number, date, select, textarea), Label, Aide, Erreur | Normal, focus, erreur, validé, désactivé |
| Carte | Ombre, Bordure, Padding | Normal, survol |
| Tableau | Lignes, Colonnes, Tri, Filtres, Pagination | Normal, survol, sélectionné |
| Badge | Couleur (primary, secondary, success, warning, error, info), Taille | Normal |
| Modal | Taille (sm, md, lg, xl), Position (centré) | Ouvert, fermé |
| Panneau latéral | Taille (sm, md, lg), Position (gauche, droite) | Ouvert, fermé |
| Navigation | Élément, Icône, Libellé, Badge | Normal, actif, survol, désactivé |
| Barre supérieure | Logo, Nom, Recherche, Notifications, Profil | Normal, scrolled |
| Pied de page | Copyright, Liens, Version | Normal |

### 22.6 États et interactions

| État | Propriété CSS | Utilisation |
|------|---------------|-------------|
| Normal | Couleur de base | État par défaut |
| Survol | Opacité ou couleur modifiée | Curseur sur l'élément |
| Actif | Couleur d'accentuation | Élément sélectionné |
| Désactivé | Opacité réduite, curseur interdit | Élément non disponible |
| Chargement | Spinner ou skeleton | Chargement de données |
| Erreur | Bordure rouge, texte rouge | Champ en erreur |
| Validé | Bordure verte, texte vert | Champ validé |
| Focus | Anneau de focus | Élément au clavier |

### 22.7 Responsive

| Breakpoint | Valeur | Utilisation |
|------------|--------|-------------|
| Mobile | < 640px | Téléphones |
| Tablette | 640px - 1023px | Tablettes |
| Ordinateur | ≥ 1024px | Ordinateurs portables et de bureau |

**Règles d'adaptation :**
- Menu latéral → Menu en hamburger sur mobile et tablette
- Cartes → Empilement vertical sur mobile
- Tableaux → Cartes empilées ou défilement horizontal sur mobile
- Formulaires → Colonnes empilées sur mobile
- Modales → Plein écran sur mobile
- Barre supérieure → Réduction ou masquage de certains éléments sur mobile

---
---

## 23 — Responsive et mobile

### 23.1 Présentation

Toutes les pages doivent être adaptées aux différentes tailles d'écran : grand écran, ordinateur portable, tablette et téléphone. Aucune fonctionnalité essentielle ne doit disparaître sur mobile sans solution alternative.

### 23.2 Breakpoints

| Breakpoint | Valeur | Appareils cibles |
|------------|--------|------------------|
| Mobile | < 640px | Téléphones |
| Tablette | 640px - 1023px | Tablettes |
| Ordinateur portable | 1024px - 1439px | Ordinateurs portables |
| Ordinateur de bureau | ≥ 1440px | Moniteurs de bureau |

### 23.3 Adaptation des composants

| Composant | Grand écran | Ordinateur portable | Tablette | Téléphone |
|-----------|-------------|---------------------|----------|-----------|
| Menu latéral | Visible, étendu | Visible, étendu | Réduit (icônes uniquement) ou hamburger | Hamburguer, plein écran |
| Barre supérieure | Complète | Complète | Simplifiée | Simplifiée, actions principales uniquement |
| Cartes KPI | Grille 4 colonnes | Grille 3 colonnes | Grille 2 colonnes | Grille 1 colonne |
| Graphiques | Pleine largeur | Pleine largeur | Demi-largeur | Pleine largeur empilée |
| Tableaux | Lignes complètes | Lignes complètes | Lignes empilées | Cartes empilées |
| Formulaires | Colonnes multiples | Colonnes multiples | Colonnes simples | Colonnes empilées |
| Modales | Largeur fixe (600-800px) | Largeur fixe | Largeur réduite | Plein écran |
| Panneaux latéraux | Largeur fixe | Largeur fixe | Largeur réduite | Plein écran ou tiroir |
| Filtres | Ligne horizontale | Ligne horizontale | Ligne verticale ou accordéon | Accordéon ou écran dédié |
| Pagination | Ligne complète | Ligne complète | Ligne simplifiée | Boutons précédent/suivant |
| Boutons | Libellé complet | Libellé complet | Libellé abrégé ou icône | Icône uniquement |

### 23.4 Navigation mobile

| Élément | Comportement mobile |
|---------|---------------------|
| Menu latéral | Hamburger menu, glissement depuis la gauche, plein écran |
| Barre supérieure | Réduction du logo, masquage des libellés, conservation des actions principales (recherche, notifications, profil) |
| Fil d'Ariane | Truncation avec points de suspension, défilement horizontal si nécessaire |
| Tableaux | Empilement en cartes, chaque ligne devient une carte avec les champs empilés verticalement |
| Formulaires | Champs empilés verticalement, plein largeur |
| Modales | Plein écran, fermeture par glissement vers le bas ou bouton [X] |
| Panneaux latéraux | Tiroir depuis la droite ou la gauche, plein hauteur |
| Boutons | Taille tactile minimale 44x44px, espacement suffisant |
| Champs | Pleine largeur, texte adaptatif, clavier numérique pour les champs numériques |

### 23.5 Actions tactiles

| Élément | Taille minimale | Espacement |
|---------|-----------------|------------|
| Bouton | 44x44px | 8px minimum entre les éléments tactiles |
| Champ de saisie | 44x44px | 8px minimum |
| Icône de menu | 44x44px | 8px minimum |
| Lien | 44x44px | 8px minimum |
| Case à cocher | 44x44px | 8px minimum |
| Bouton radio | 44x44px | 8px minimum |
| Select | 44x44px | 8px minimum |

### 23.6 Clavier mobile

| Champ | Type de clavier |
|-------|-----------------|
| Texte | Clavier texte |
| Email | Clavier email (@, .com) |
| Numérique | Clavier numérique |
| Téléphone | Clavier téléphonique |
| Date | Sélecteur de date natif |
| Heure | Sélecteur d'heure natif |
| Mot de passe | Clavier texte avec masquage |

### 23.7 États de chargement et erreurs mobile

| État | Affichage mobile |
|------|------------------|
| Chargement | Spinner centré, squelette de contenu |
| Erreur | Message d'erreur centré, bouton « Réessayer » |
| Aucune donnée | Illustration vide, texte explicite, bouton d'action principale |
| Succès | Message de confirmation temporaire, retour automatique ou bouton de fermeture |

### 23.8 Navigation mobile spécifique

| Action | Comportement |
|--------|--------------|
| Retour | Bouton « Retour » dans la barre supérieure ou geste de glissement |
| Rafraîchissement | Glissement vers le bas (pull-to-refresh) |
| Navigation entre sections | Barre de navigation inférieure ou menu hamburger |
| Ouverture d'un sous-menu | Glissement latéral ou expansion verticale |
| Fermeture d'une modale | Glissement vers le bas, bouton [X], ou appui en dehors |

### 23.9 Accessibilité mobile

| Exigence | Description |
|----------|-------------|
| Zones tactiles | Minimale 44x44px pour tous les éléments interactifs |
| Contraste | Respect des normes WCAG 2.1 AA (4.5:1 pour le texte normal, 3:1 pour le texte large) |
| Lecteur d'écran | Libellés accessibles pour tous les éléments interactifs |
| Focus visible | Anneau de focus visible sur tous les éléments interactifs au clavier |
| Texte adaptatif | Redimensionnement du texte jusqu'à 200% sans perte de contenu |
| Orientation | Support du mode portrait et paysage |

---
---

## 24 — Accessibilité et internationalisation

### 24.1 Accessibilité (WCAG 2.1 AA)

| Exigence | Description | Niveau |
|----------|-------------|--------|
| Navigation clavier | Tous les éléments interactifs doivent être accessibles au clavier (Tab, Entrée, Espace, Flèches) | A |
| Focus visible | Un anneau de focus doit être visible sur tous les éléments interactifs au clavier | A |
| Libellés accessibles | Tous les éléments interactifs doivent avoir un libellé accessible (aria-label, aria-labelledby, ou texte visible) | A |
| Contrastes | Contraste minimum de 4.5:1 pour le texte normal, 3:1 pour le texte large | AA |
| Messages d'erreur | Les messages d'erreur doivent être associés aux champs concernés (aria-describedby) | A |
| Formulaires | Tous les champs doivent avoir un label associé | A |
| Modales | Gestion du focus (focus piégé dans la modale, retour au déclencheur à la fermeture) | AA |
| Navigation | Titre de page descriptif, titres de section hiérarchiques (h1 > h2 > h3) | A |
| Images | Texte alternatif pour toutes les images porteuses d'information | A |
| Tableaux | En-têtes de tableau associés aux cellules (scope) | A |
| Redimensionnement | Le contenu doit rester utilisable avec un redimensionnement du texte jusqu'à 200% | AA |

### 24.2 Internationalisation

| Élément | Langue française (fr) | Langue arabe (ar) | Langue anglaise (en) |
|---------|----------------------|-------------------|---------------------|
| Direction de lecture | De gauche à droite (LTR) | De droite à gauche (RTL) | De gauche à droite (LTR) |
| Format de date | JJ/MM/AAAA | JJ/MM/AAAA | MM/JJ/AAAA |
| Format numérique | Espace comme séparateur de milliers | Espace comme séparateur de milliers | Virgule comme séparateur de milliers |
| Devise | MAD (Dirham marocain) | MAD (Dirham marocain) | MAD (Dirham marocain) |
| Fuseau horaire | Europe/Paris | Europe/Paris | Europe/Paris |

**Langues prévues :** Français (fr), Arabe (ar), Anglais (en).

**Direction RTL :** L'arabe est une langue de droite à gauche. L'interface doit être miroirée pour l'arabe (menu à droite, texte aligné à droite, icônes miroirées).

**Traduction :** Tous les textes de l'interface doivent être externalisés dans des fichiers de traduction (fichiers JSON ou similaire).

### 24.3 Formats de date et d'heure

| Élément | Format français | Format arabe | Format anglais |
|---------|-----------------|--------------|----------------|
| Date courte | 15/12/2026 | 15/12/2026 | 12/15/2026 |
| Date longue | 15 décembre 2026 | 15 ديسمبر 2026 | December 15, 2026 |
| Heure courte | 14:30 | 14:30 | 2:30 PM |
| Heure longue | 14:30:45 | 14:30:45 | 2:30:45 PM |

### 24.4 Formats numériques

| Élément | Format français | Format arabe | Format anglais |
|---------|-----------------|--------------|----------------|
| Séparateur décimal | Virgule (,) | Virgule (,) | Point (.) |
| Séparateur de milliers | Espace ( ) | Espace ( ) | Virgule (,) |
| Pourcentage | 75,5% | 75,5% | 75.5% |
| Devise | 1 250,00 MAD | 1 250,00 MAD | 1,250.00 MAD |

---
---

## 25 — Documents, impressions et exports

### 25.1 Présentation

Chaque document généré doit être spécifié avec son nom, objectif, déclencheur, rôles autorisés, source des données, format, contenu et conditions d'accès.

### 25.2 Matrice des documents

| Document | Objectif | Déclencheur | Rôles autorisés | Format | Source des données |
|----------|----------|-------------|-----------------|--------|-------------------|
| Bulletin scolaire | Relevé des notes de l'élève | Fin de période | owner, director, pedagogic_director, teacher, parent, student | PDF | grade_entries, students, classes, academic_years |
| Reçu de paiement | Preuve de paiement scolaire | Après encaissement | owner, director, finance, school_admin, parent | PDF | school_payments, school_invoices, students |
| Facture scolaire | Demande de paiement | Génération de facture | owner, director, finance, school_admin, parent | PDF | school_invoices, students |
| Attestation de scolarité | Preuve d'inscription | Demande parent/élève | owner, director, secretary, school_admin | PDF | students, enrollments, schools |
| Relevé de notes | Détail des notes par matière | Demande parent/élève | owner, director, pedagogic_director, teacher, parent, student | PDF | grade_entries, students, subjects, classes |
| Emploi du temps | Planning des cours | Demande parent/élève/enseignant | owner, director, pedagogic_director, teacher, parent, student | PDF | timetable_slots, classes, subjects, teachers |
| Liste d'élèves | Annuaire des élèves de l'école | Demande administrative | owner, director, school_admin, secretary, teacher | CSV, PDF | students, enrollments, classes |
| Journal d'audit | Traçabilité des actions | Demande administrative | owner, director, school_admin, group_auditor | CSV, PDF | audit_logs |
| Rapport de consolidation | Indicateurs du groupe | Demande groupe | group_owner, group_director, group_pedagogy, group_finance | CSV, PDF | schools, students, school_invoices, attendance_records |

### 25.3 Règles d'export CSV

| Règle | Description |
|-------|-------------|
| Séparateur | Point-virgule (;) pour le format français, Virgule (,) pour le format anglais |
| Encodage | UTF-8 |
| Neutralisation des formules | Les cellules commençant par =, +, -, @, tab, retour chariot sont préfixées par une apostrophe (') |
| Colonnes | Uniquement les colonnes autorisées (pas de données personnelles sensibles) |
| Filtres | Application des filtres sélectionnés à l'export |
| Limites | Nombre de lignes maximum configurable (défaut : 10 000) |

### 25.4 Règles d'impression

| Élément | Spécification |
|---------|---------------|
| Format | A4 portrait ou paysage selon le contenu |
| En-tête | Logo de l'établissement, nom de l'établissement, titre du document, date |
| Pied de page | Numéro de page, date d'impression, mention de confidentialité |
| Confidentialité | Mentions de confidentialité pour les documents sensibles (notes, informations médicales) |
| Pagination | Numérotation des pages (Page X sur Y) |
| Marges | 2 cm minimum de chaque côté |

### 25.5 Documents par rôle

| Rôle | Documents autorisés |
|------|---------------------|
| owner | Tous les documents de l'établissement |
| director | Tous les documents de l'établissement |
| pedagogic_director | Bulletins, relevés de notes, emplois du temps |
| finance | Factures, reçus, relevés de comptes |
| school_admin | Attestations de scolarité, listes d'élèves |
| secretary | Attestations, documents administratifs |
| admissions | Attestations d'inscription, dossiers de candidature |
| hr | Contrats, bulletins de paie, attestations d'emploi |
| communication | Annonces, newsletters, communications |
| surveillant_general | Listes de présences, rapports d'incidents |
| surveillant | Listes de présences |
| teacher | Relevés de notes de ses classes, carnets de notes |
| staff | Documents liés à ses tâches |
| transport_manager | Listes d'élèves par ligne de transport |
| canteen_manager | Listes de réservations, menus |
| librarian | Catalogues, listes de prêts |
| nurse | Billets d'infirmerie, plans d'accueil individualisés (accès limité) |
| parent | Bulletins de ses enfants, factures de ses enfants, attestations de scolarité |
| student | Ses propres bulletins, relevés de notes, attestations de scolarité |
| group_owner | Rapports de consolidation du groupe |
| group_director | Rapports de consolidation du groupe |
| group_pedagogy | Rapports pédagogiques du groupe |
| group_finance | Rapports financiers du groupe |
| group_administration | Rapports administratifs du groupe |
| group_auditor | Journal d'audit du groupe |
| group_secretary | Rapports de communication du groupe |

---
---

## 26 — Notifications et messagerie

### 26.1 Présentation

Le système de notifications et de messagerie permet la communication entre les différents acteurs de l'établissement (propriétaire, directeur, enseignants, parents, élèves, personnel) et avec le groupe scolaire.

### 26.2 Canaux de notification

| Canal | Description | Utilisation |
|-------|-------------|-------------|
| Web | Notifications affichées dans l'interface web | Alertes, informations, rappels |
| Push | Notifications push sur mobile | Alertes urgentes, rappels |
| Email | Notifications par courriel | Factures, bulletins, communications importantes |
| SMS | Notifications par SMS | Alertes urgentes, absences, rappels importants |
| WhatsApp | Notifications par WhatsApp (option future) | Communications avec les parents (avec consentement) |

### 26.3 Matrice des événements de notification

| Événement | Déclencheur | Émetteur | Destinataires | Canal | Priorité | Moment |
|-----------|-------------|----------|---------------|-------|----------|--------|
| Absence non justifiée | Saisie d'absence par l'enseignant | Système | Parents de l'élève concerné | Push, SMS, Email | Haute | Immédiat |
| Note publiée | Validation d'une note par le directeur pédagogique | Système | Parents de l'élève, Élève | Push, Email | Moyenne | Immédiat |
| Bulletin publié | Publication du bulletin | Système | Parents de l'élève, Élève | Push, Email | Haute | Immédiat |
| Facture émise | Création d'une facture | Système | Parent de l'élève | Push, Email | Haute | Immédiat |
| Paiement reçu | Enregistrement d'un encaissement | Système | Parent de l'élève | Push, Email | Moyenne | Immédiat |
| Devoir publié | Publication d'un devoir | Enseignant | Parents de la classe, Élèves de la classe | Push, Email | Moyenne | Immédiat |
| Annonce groupe | Publication d'une annonce groupe | Directeur de groupe | Tous les membres du groupe | Push, Email | Haute | Immédiat |
| Annonce établissement | Publication d'une annonce établissement | Directeur, Secrétaire | Parents, Élèves, Enseignants de l'établissement | Push, Email | Moyenne | Immédiat |
| Congé approuvé | Validation d'une demande de congé | RH, Directeur | Employé concerné | Push, Email | Moyenne | Immédiat |
| Rappel échéance | Date d'approche d'une échéance (facture, inscription, etc.) | Système | Parent, Propriétaire | Push, SMS, Email | Haute | 7 jours avant, 1 jour avant |
| Rappel absentéisme | Absences répétées | Surveillant général | Parent, Directeur | Push, Email | Haute | Hebdomadaire |

### 26.4 Règles de notification

| Règle | Description |
|-------|-------------|
| Pas de notifications en double | Un même événement ne génère qu'une seule notification par canal et par destinataire |
| Préférences utilisateur | Chaque utilisateur peut configurer ses préférences de notification (canaux activés, types d'événements) |
| Heures d'envoi | Les notifications ne sont pas envoyées en dehors des heures ouvrables (sauf alertes urgentes) |
| Relance | Une relance est envoyée si la notification n'est pas lue après un délai configurable |
| Échec d'envoi | En cas d'échec d'envoi (email rejeté, SMS non délivré), une tentative de nouvelle envoi est programmée |
| Confidentialité | Les notifications ne contiennent pas de données sensibles (notes détaillées, informations médicales) sans consentement |
| Audit | Toutes les notifications envoyées sont journalisées (destinataire, canal, événement, statut) |

### 26.5 Messagerie interne

| Fonctionnalité | Description |
|----------------|-------------|
| Conversations internes | Messagerie entre membres d'un même établissement (enseignants, direction, secrétaire, etc.) |
| Échanges parents-école | Messagerie entre parents et l'établissement (directeur, secrétaire, enseignants de leurs enfants) |
| Pièces jointes | Possibilité de joindre des documents aux messages (selon configuration) |
| Historique | Conservation de l'historique des conversations |
| Lecture accusée | Indication de lecture des messages |
| Notifications de nouveau message | Notification push ou email à la réception d'un nouveau message |

### 26.6 Règles de messagerie

| Règle | Description |
|-------|-------------|
| Un seul fil de conversation | Une saisie unique, pas de duplication par portail |
| Destinataires autorisés | Un enseignant ne peut messager que les parents de ses élèves. Un parent ne peut messager que les enseignants de ses enfants. |
| Pas de messagerie inter-groupes | Un parent d'un établissement A ne peut pas messager un parent d'un établissement B (même dans le même groupe) |
| Archivage | Les messages sont archivés après une période configurable |
| Modération | Possibilité de signaler un message inapproprié |

---
---

## 27 — Sécurité et isolation

### 27.1 Présentation

La sécurité et l'isolation des données sont des exigences fondamentales de MadrassaOS. Chaque établissement ne doit accéder qu'à ses propres données. Chaque groupe ne doit accéder qu'aux établissements de son périmètre. Aucun établissement ne doit accéder aux données d'un autre établissement.

### 27.2 Règles d'isolation

| Règle | Description |
|-------|-------------|
| Isolation inter-établissements | Un établissement ne peut pas accéder aux données d'un autre établissement |
| Isolation inter-groupes | Un groupe ne peut pas accéder aux établissements hors de son périmètre |
| Isolation parent/élève | Un parent ne voit que ses enfants liés. Un élève ne voit que ses propres données. |
| RLS obligatoire | Toute nouvelle table exposée dans supabase/migrations/ doit avoir la Row Level Security (RLS) activée |
| Contrôles serveur | Les protections doivent être côté serveur (RLS, RPC SECURITY DEFINER, Server Actions), pas seulement dans le menu |
| Pas d'accès anonyme aux données métier | L'accès anonyme aux tables métier (profiles, schools, students, invoices, etc.) est refusé |
| MFA AAL2 | Requis pour les rôles sensibles (Super Admin, Propriétaire, Direction Finance) |
| Pas de secrets commités | Aucun secret (clés API, mots de passe, clés de chiffrement) n'est commité dans le dépôt |
| Variables d'environnement | Les secrets sont stockés dans les variables d'environnement du serveur ou de Vercel |

### 27.2 Permissions par action

| Action | Vérification requise | Couche de protection |
|--------|---------------------|---------------------|
| Lecture de données | Identité authentifiée + Affectation active + Groupe autorisé + Établissement autorisé + Permission métier + Module actif (si applicable) | RLS + Server Actions |
| Création de données | Identité authentifiée + Affectation active + Groupe autorisé + Établissement autorisé + Permission métier + Module actif + MFA si requis | RLS + Server Actions + RPC SECURITY DEFINER |
| Modification de données | Identité authentifiée + Affectation active + Groupe autorisé + Établissement autorisé + Permission métier + Module actif + MFA si requis | RLS + Server Actions + RPC SECURITY DEFINER |
| Suppression de données | Identité authentifiée + Affectation active + Groupe autorisé + Établissement autorisé + Permission métier + Module actif + MFA si requis | RLS + Server Actions + RPC SECURITY DEFINER |
| Export de données | Identité authentifiée + Affectation active + Groupe autorisé + Établissement autorisé + Permission métier + Module actif | RLS + Server Actions |
| Appel API direct | Identité authentifiée + Token valide + Permission métier + Périmètre autorisé | Middleware + RLS |
| Appel RPC direct | Identité authentifiée + Token valide + Permission métier + Périmètre autorisé | RPC SECURITY DEFINER + search_path = '' |

### 27.3 Protections serveur

| Protection | Description | Mise en œuvre |
|------------|-------------|-----------------|
| RLS (Row Level Security) | Filtrage des lignes au niveau de la base de données | ALTER TABLE ... ENABLE ROW LEVEL SECURITY + CREATE POLICY |
| SECURITY DEFINER | Exécution des fonctions avec les privilèges du propriétaire | CREATE FUNCTION ... SECURITY DEFINER SET search_path = '' |
| Grants restreints | Révocation des accès publics, grants limités aux rôles authentifiés | REVOKE ALL ... FROM PUBLIC, anon; GRANT ... TO authenticated |
| search_path vide | Prévention des attaques par injection de chemin de recherche | SET search_path = '' dans les fonctions SECURITY DEFINER |
| Middleware | Interception des requêtes avant le cache | Middleware Next.js avec vérification d'authentification et de permissions |
| Server Actions | Exécution côté serveur avec vérification des permissions | Next.js Server Actions avec vérification des droits |

### 27.4 Cas de test de sécurité

| Cas | Scénario | Résultat attendu |
|-----|----------|------------------|
| Accès anonyme | Accès aux tables métier sans authentification | Refusé (401/42501) |
| Accès hors groupe | Utilisateur du groupe A tente d'accéder aux données du groupe B | Refusé (FORBIDDEN_GROUP_ACCESS) |
| Accès hors établissement | Utilisateur de l'école A tente d'accéder aux données de l'école B | Refusé (RLS) |
| Accès parent hors périmètre | Parent tente d'accéder aux données d'un enfant non lié | Refusé (RLS) |
| Accès élève hors périmètre | Élève tente d'accéder aux données d'un autre élève | Refusé (RLS) |
| Écriture par auditeur | Auditeur tente de modifier des données qu'il ne fait que lire | Refusé (RLS + Server Actions) |
| Élévation de privilèges | Utilisateur tente de s'attribuer un rôle supérieur | Refusé (has_group_access / is_group_owner) |
| Accès direct API | Appel d'API sans authentification | Refusé (401) |
| Appel RPC direct | Appel d'RPC sans authentification ou sans permission | Refusé (401/403) |
| Cas négatifs multiples | Accès autre groupe, école extérieure, finance non autorisée, etc. | Tous refusés |

---
---

## 28 — Exigences techniques pour le codage

### 28.1 Architecture technique

| Couche | Technologie | Rôle |
|--------|-------------|------|
| Frontend Web | Next.js 15.5.29, React, TypeScript | Interface utilisateur, pages, composants |
| Frontend Mobile | Expo, React Native, TypeScript | Application mobile iOS/Android |
| Backend | Supabase (PostgreSQL, Auth, Storage, Edge Functions) | Base de données, authentification, stockage, fonctions serveur |
| Serveur | Next.js Server Actions, Supabase RPC (SECURITY DEFINER) | Logique métier côté serveur |
| Base de données | PostgreSQL (via Supabase) | Stockage des données, RLS, fonctions |
| Authentification | Supabase Auth | Gestion des utilisateurs, sessions, MFA |
| Déploiement | Vercel | Hébergement web, CI/CD, prévisualisations |
| Stockage | Supabase Storage | Stockage des documents et fichiers |
| Cache | Next.js Cache, Vercel Edge Cache | Mise en page des pages et données |

### 28.2 Structure du dépôt

```
madrassaos/
├── apps/
│   ├── web/                 # Application web Next.js
│   │   ├── src/
│   │   │   ├── app/         # Routes Next.js (App Router)
│   │   │   ├── lib/         # Bibliothèques utilitaires (supabase, rbac, session-view)
│   │   │   └── components/  # Composants réutilisables
│   │   └── tests/           # Tests unitaires et d'intégration
│   └── mobile/              # Application mobile Expo
│       └── src/
│           └── ...
├── packages/
│   ├── types/               # Catalogue canonique (9 pôles, 56 modules, 244 sous-modules)
│   ├── domain/              # Logique métier métier (group, finance, rbac, etc.)
│   ├── ui/                  # Composants UI partagés
│   └── i18n/                # Internationalisation
├── supabase/
│   └── migrations/          # Migrations SQL (versionnées)
├── scripts/                 # Scripts de test et de validation
├── docs/                    # Documentation
│   ├── macv/                # Registre de progression, rapports
│   ├── arch-027/            # Référentiel canonique
│   ├── sms-fonctionnel-003/ | Référentiel maître
│   └── sms-blueprint-001/   | Ce document (cahier des charges)
├── package.json             # Configuration pnpm workspace
└── pnpm-workspace.yaml      # Configuration workspace
```

### 28.3 Contrats d'opération métier

Pour chaque opération métier, le contrat suivant doit être respecté :

| Élément | Description |
|---------|-------------|
| Entrées | Données d'entrée (champs, types, validations) |
| Types | Types TypeScript des entrées et sorties |
| Préconditions | Conditions qui doivent être remplies avant l'exécution |
| Permission | Permission requise pour exécuter l'opération |
| Traitement | Logique métier effectuée |
| Résultat | Données de sortie |
| Erreurs | Erreurs possibles et leurs codes |
| Transaction | Opération atomique (rollback en cas d'erreur) |
| Idempotence | L'opération est-elle idempotente ? |
| Audit | Écriture dans audit_logs (domaine, action_code, entité, métadonnées) |

### 28.4 Exemple de contrat : Création d'encaissement

| Élément | Valeur |
|---------|--------|
| Entrées | student_id (uuid), invoice_id (uuid), amount_cents (bigint), payment_mode (enum), payment_date (date), reference (text), observation (text) |
| Types | Voir schema TypeScript des Server Actions |
| Préconditions | Utilisateur authentifié, rôle finance/owner/director/school_admin, module M05 activé, facture existe et n'est pas soldée, montant <= reste à payer |
| Permission | finance.create |
| Traitement | 1. Valider les données d'entrée. 2. Vérifier que le montant ne dépasse pas le reste à payer. 3. Insérer le paiement dans school_payments. 4. Mettre à jour le montant payé de la facture. 5. Mettre à jour le statut de la facture si soldée. 6. Écrire dans audit_logs. |
| Résultat | ID du paiement créé, statut de la facture mis à jour |
| Erreurs | INVALID_AMOUNT (montant > reste à payer), INVALID_INVOICE (facture inexistante ou déjà soldée), FORBIDDEN (pas de permission), DATABASE_ERROR (erreur de base de données) |
| Transaction | Atomique (rollback si erreur) |
| Idempotence | Non (chaque appel crée un nouveau paiement) |
| Audit | domain='finance', action_code='PAYMENT_CREATED', entity_type='payment', entity_id=id du paiement, metadata={invoice_id, amount_cents, payment_mode} |

### 28.5 Règles de codage

| Règle | Description |
|-------|-------------|
| Pas de secrets commités | Aucun secret n'est commité dans le dépôt |
| Variables d'environnement | Les secrets sont stockés dans les variables d'environnement |
| RLS obligatoire | Toute nouvelle table exposée dans supabase/migrations/ doit avoir la RLS activée |
| SECURITY DEFINER | Les fonctions RPC qui modifient des données doivent utiliser SECURITY DEFINER avec search_path = '' |
| Pas de @ts-ignore | Les erreurs TypeScript ne doivent pas être masquées |
| Pas de suppression de tests | Les tests ne doivent pas être supprimés pour masquer des erreurs |
| Tests obligatoires | Chaque nouvelle fonctionnalité doit avoir des tests unitaires |
| Build vert | Le build web doit passer sans erreur |
| Typecheck vert | Le typecheck doit passer sans erreur |
| Lint vert | Le lint doit passer sans erreur |
| Pas de refonte inutile | Ne pas réécrire un moteur existant s'il suffit de le compléter |
| Corrections chirurgicales | Corriger uniquement les lignes concernées par l'anomalie |

### 28.6 Environnements

| Environnement | Utilisation | Données | Accès |
|---------------|-------------|---------|-------|
| DEV | Développement et tests | Données synthétiques, pas de données réelles | Accès restreint aux développeurs autorisés |
| STAGING | Recette et validation | Données de test, proches de la production | Accès restreint aux testeurs |
| PROD | Production | Données réelles | Accès restreint aux administrateurs |

**Règle :** Aucune modification de Supabase SOURCE sans autorisation explicite. Aucune migration SQL distante sans autorisation. Aucure déploiement en production sans autorisation.

---
---

## 29 — Plan de développement futur

### 29.1 Présentation

Le plan de développement futur est exécutable par un agent qui découvre le projet. Il est organisé en lots (LOTS) avec des micro-tâches clairement définies.

### 29.2 Ordre des lots

| LOT | Objectif | Dépendances | Critères de clôture |
|-----|----------|-------------|---------------------|
| LOT 00 | Réconciliation des sources et inventaire cible | — | Inventaire complet, identifiants stables |
| LOT 01 | Composants communs et design Horizon | LOT 00 | Design system documenté, composants créés |
| LOT 02 | Authentification et sessions | LOT 01 | Connexion, déconnexion, MFA, gestion des sessions |
| LOT 03 | Super Admin Interface 1 | LOT 02 | Tableau de bord SaaS, prospects, abonnements |
| LOT 04 | Super Admin Interface 2 | LOT 03 | Gestion établissements, création, ouverture |
| LOT 05 | Les sept rôles du groupe scolaire | LOT 04 | 7 rôles groupe fonctionnels, isolation |
| LOT 06 | Propriétaire et gouvernance | LOT 05 | Dashboard propriétaire, membres, rôles, responsabilités |
| LOT 07 | Directeur | LOT 06 | Dashboard directeur, admissions, pédagogie |
| LOT 08 | Directeur pédagogique | LOT 07 | Classes, matières, évaluations, notes |
| LOT 09 | Finance | LOT 08 | Tarifs, factures, encaissements, caisse |
| LOT 10 | Administrateur établissement | LOT 09 | Gouvernance, membres, rôles, permissions |
| LOT 11 | Secrétaire | LOT 10 | Admissions, documents, communication |
| LOT 12 | Admissions | LOT 11 | Candidatures, dossiers, décisions |
| LOT 13 | Ressources humaines | LOT 12 | Personnel, contrats, congés |
| LOT 14 | Communication | LOT 13 | Annonces, messages, notifications |
| LOT 15 | Surveillant général | LOT 14 | Présences, discipline, signalements |
| LOT 16 | Surveillant | LOT 15 | Appel, signalements |
| LOT 17 | Personnel | LOT 16 | Tâches, plannings, informations personnelles |
| LOT 18 | Enseignant | LOT 17 | Classes, devoirs, notes, communications |
| LOT 19 | Transport | LOT 18 | Lignes, arrêts, chauffeurs, véhicules |
| LOT 20 | Cantine | LOT 19 | Menus, réservations, consommations |
| LOT 21 | Bibliothèque | LOT 20 | Catalogue, prêts, retours |
| LOT 22 | Infirmerie | LOT 21 | Visites, soins, PAI |
| LOT 23 | Parent | LOT 22 | Dashboard parent, enfants, notes, présences |
| LOT 24 | Élève | LOT 23 | Dashboard élève, cours, devoirs, notes |
| LOT 25 | Modules et sous-modules non couverts | LOT 24 | Tous les 244 sous-modules couverts |
| LOT 26 | Modules activables | LOT 25 | 14 modules configurables et contrôlés |
| LOT 27 | Responsabilités et permissions | LOT 26 | Matrice des permissions complète |
| LOT 28 | Circuits inter-rôles | LOT 27 | 20 circuits validés bout-en-bout |
| LOT 29 | Contrats fonctionnels des données | LOT 28 | Tous les contrats de données définis |
| LOT 30 | Plan de recette | LOT 29 | Tous les tests de recette définis |
| LOT 31 | Matrice de traçabilité | LOT 30 | Traçabilité complète exigence → test |
| LOT 32 | Contre-audit indépendant | LOT 31 | Contre-audit terminé, écarts corrigés |
| LOT 33 | Consolidation et livraison finale | LOT 32 | Rapport final, PR, merge autorisé |

### 29.3 Micro-tâches par lot

Chaque micro-tâche doit comporter :
- Identifiant stable (ex: LOT-05-T01)
- Exigence source (lien vers le paragraphe du cahier des charges)
- Travail exact à effectuer
- Résultat attendu
- Vérification (comment prouver que c'est fait)
- Critère PASS (condition de succès)
- Critère FAIL (condition d'échec)

**Exemple de micro-tâche :**

| Champ | Valeur |
|-------|--------|
| Identifiant | LOT-05-T01 |
| Exigence source | Section 04, rôle group_owner |
| Travail | Créer la page /group avec tableau de bord consolidé |
| Résultat | Page /group accessible, affiche les indicateurs du groupe |
| Vérification | Se connecter avec un compte group_owner, vérifier l'affichage des KPI |
| Critère PASS | Page affiche les bons totaux (écoles, élèves, assiduité, finance) |
| Critère FAIL | Page affiche des données erronées ou refuse l'accès |

### 29.4 Ordre d'exécution des lots

Les lots doivent être exécutés dans l'ordre suivant :

1. LOT 00 à LOT 04 (fondations et Super Admin)
2. LOT 05 à LOT 09 (Groupe et propriétaire)
3. LOT 10 à LOT 14 (Rôles d'établissement et communication)
4. LOT 15 à LOT 24 (Rôles spécialisés et portails)
5. LOT 25 à LOT 33 (Couverture complète, tests, recette, consolidation)

---
---

## 30 — Plan de recette futur

### 30.1 Présentation

Le plan de recette définit les tests à exécuter pour valider chaque rôle, chaque page et chaque fonctionnalité. Les tests sont spécifiés maintenant, pas exécutés. Un test non exécuté n'est pas PASS.

### 30.2 Structure d'un test

| Champ | Description |
|-------|-------------|
| Identifiant | Identifiant stable du test (ex: M02-T01) |
| Exigence source | Lien vers le paragraphe du cahier des charges |
| Préconditions | État du système avant le test |
| Données de test | Données utilisées pour le test |
| Rôle | Rôle de l'utilisateur qui exécute le test |
| Étapes exactes | Étapes détaillées à exécuter |
| Résultat attendu | Résultat attendu après chaque étape |
| Preuve attendue | Capture d'écran, capture d'écran, log, requête SQL |
| Critère PASS | Condition de succès |
| Critère FAIL | Condition d'échec |

### 30.3 Tests par rôle

#### 30.3.1 Tests groupe (7 rôles)

Pour chacun des 7 rôles groupe, les tests suivants doivent être exécutés :

| Test | Description | Rôle | Critère PASS |
|------|-------------|------|--------------|
| T-GRP-01 | Connexion au groupe | group_owner | Page /group accessible, rôle affiché |
| T-GRP-02 | Navigation dans le menu groupe | group_owner | Toutes les pages du menu accessibles |
| T-GRP-03 | Dashboard groupe | group_owner | Indicateurs consolidés affichés |
| T-GRP-04 | Rattachement d'école | group_owner | Demande créée, école rattachée après consentement |
| T-GRP-05 | Gestion des mandats | group_owner | Mandat créé, révoqué, réactivé |
| T-GRP-06 | Politiques communes | group_owner | Politique créée, publiée, révoquée |
| T-GRP-07 | Dérogations locales | group_owner | Dérogation créée, appliquée à une école |
| T-GRP-08 | Export CSV | group_owner | Fichier CSV téléchargé, données correctes |
| T-GRP-09 | Accès refusé (autre groupe) | group_owner | Accès refusé aux données d'un autre groupe |
| T-GRP-10 | Cas négatifs | group_owner | Accès autre groupe, école extérieure, finance non autorisée : refusés |

(Similaire pour les 6 autres rôles groupe, avec les permissions spécifiques de chaque rôle)

#### 30.3.2 Tests établissement (19 rôles)

Pour chacun des 19 rôles d'établissement, les tests suivants doivent être exécutés :

| Test | Description | Rôle | Critère PASS |
|------|-------------|------|--------------|
| T-SCH-01 | Connexion | owner | Dashboard établissement accessible |
| T-SCH-02 | Navigation | owner | Toutes les pages du menu accessibles |
| T-SCH-03 | Accès refusé | teacher | Accès refusé aux pages finance/RH (sauf délégation) |
| T-SCH-04 | Cas négatifs | parent | Accès refusé aux données d'autres enfants |

(Similaire pour les 18 autres rôles, avec les permissions spécifiques de chaque rôle)

### 30.4 Tests de circuits inter-rôles

| Test | Description | Rôle | Critère PASS |
|------|-------------|------|--------------|
| T-CIRC-01 | Création école | Super Admin | École créée, propriétaire invité |
| T-CIRC-02 | Admission | Admissions | Élève inscrit, facture émise, comptes créés |
| T-CIRC-03 | Pédagogie | Pedagogic Director | Année créée, classes créées, matières affectées |
| T-CIRC-04 | Planning | Pedagogic Director | Créneau créé, conflit détecté, emploi du temps publié |
| T-CIRC-05 | Ressources | Secretary | Ressource publiée, accessible aux destinataires |
| T-CIRC-06 | Devoir | Teacher | Devoir publié, rendu par élève, corrigé |
| T-CIRC-07 | Notes | Teacher | Note saisie, validée, publiée |
| T-CIRC-08 | Bulletins | Pedagogic Director | Bulletins générés, validés, publiés |
| T-CIRC-09 | Absences | Teacher | Absence saisie, justificatif parent, décision |
| T-CIRC-10 | Discipline | Surveillant général | Incident signalé, traité, escalade |
| T-CIRC-11 | Facturation | Finance | Facture créée, payée, reçu émis |
| T-CIRC-12 | Dépenses | Owner | Demande d'achat, approuvée, exécutée |
| T-CIRC-13 | Documents | Secretary | Demande, préparation, validation, téléchargement |
| T-CIRC-14 | Autorisations parentales | Secretary | Demande, accord parental, notification |
| T-CIRC-15 | RH congés | HR | Demande de congé, validée, notifiée |
| T-CIRC-16 | Transport | Transport Manager | Ligne créée, élève affecté, chauffeur affecté |
| T-CIRC-17 | Cantine | Canteen Manager | Menu créé, réservation, pointage, facturation |
| T-CIRC-18 | Bibliothèque | Librarian | Livre créé, emprunté, retourné |
| T-CIRC-19 | Santé | Nurse | Visite enregistrée, soins prodigués, parent notifié |
| T-CIRC-20 | Groupe consolidation | Group Owner | Rattachement d'école, consolidation des données |

### 30.5 Tests de sécurité

| Test | Description | Rôle | Critère PASS |
|------|-------------|------|--------------|
| T-SEC-01 | Accès anonyme | Aucun | Refusé (401/42501) |
| T-SEC-02 | Accès autre groupe | group_owner groupe A | Refusé (FORBIDDEN_GROUP_ACCESS) |
| T-SEC-03 | Accès hors établissement | owner école A | Refusé (RLS) |
| T-SEC-04 | Accès parent hors périmètre | parent | Refusé (RLS) |
| T-SEC-05 | Accès élève hors périmètre | student | Refusé (RLS) |
| T-SEC-06 | Écriture par auditeur | group_auditor | Refusé (RLS + Server Actions) |
| T-SEC-07 | Élévation de privilèges | Utilisateur quelconque | Refusé |
| T-SEC-08 | Accès direct API | Aucun | Refusé (401) |
| T-SEC-09 | Appel RPC direct | Aucun | Refusé (401/403) |
| T-SEC-10 | Accès groupe extérieur | Utilisateur quelconque | Refusé |
| T-SEC-11 | Accès école extérieure | Utilisateur quelconque | Refusé |
| T-SEC-12 | Accès finance non autorisé | group_pedagogy | Refusé |
| T-SEC-13 | Appel API direct interdit | Utilisateur quelconque | Refusé |
| T-SEC-14 | Appel RPC direct interdit | Utilisateur quelconque | Refusé |
| T-SEC-15 | Export hors périmètre | Utilisateur quelconque | Refusé |
| T-SEC-16 | Action sensible sans MFA | Utilisateur sensible sans MFA | Refusé (si MFA requis) |

### 30.6 Tests de non-régression

| Test | Description | Critère PASS |
|------|-------------|--------------|
| T-REG-01 | M01 Super Admin INT1 | Super Admin connecté, INT1 fonctionnel |
| T-REG-02 | M01 Super Admin INT2 | Super Admin connecté, INT2 fonctionnel |
| T-REG-03 | M01 Création école | École créée, propriétaire invité |
| T-REG-04 | M01 Ouverture établissement | Établissement activé, accessible |
| T-REG-05 | M01 Invitation propriétaire | Invitation envoyée, compte activé |
| T-REG-06 | M01 MFA | MFA activé pour rôle sensible, connexion avec MFA |
| T-REG-07 | M01 Tableau de bord propriétaire | Dashboard affiché, indicateurs corrects |
| T-REG-08 | M01 Direction établissement | Director connecté, dashboard accessible |
| T-REG-09 | M01 Parent | Parent connecté, données de ses enfants affichées |
| T-REG-10 | M01 Élève | Élève connecté, données propres affichées |

### 30.7 Tests de recette Chromium

| Test | Description | Rôle | Critère PASS |
|------|-------------|------|--------------|
| T-CHROM-01 | Connexion propriétaire groupe | group_owner | Connexion réussie, atterrissage /group, menu affiché |
| T-CHROM-02 | Connexion directeur groupe | group_director | Connexion réussie, atterrissage /group, menu affiché |
| T-CHROM-03 | Connexion pédagogie groupe | group_pedagogy | Connexion réussie, atterrissage /group, menu affiché |
| T-CHROM-04 | Connexion finance groupe | group_finance | Connexion réussie, atterrissage /group, menu affiché |
| T-CHROM-05 | Connexion admin groupe | group_administration | Connexion réussie, atterrissage /group, menu affiché |
| T-CHROM-06 | Connexion auditeur groupe | group_auditor | Connexion réussie, atterrissage /group, menu affiché |
| T-CHROM-07 | Connexion secrétaire groupe | group_secretary | Connexion réussie, atterrissage /group, menu affiché |
| T-CHROM-08 | Connexion propriétaire école | owner | Connexion réussie, atterrissage /school/dashboard |
| T-CHROM-09 | Connexion directeur école | director | Connexion réussie, atterrissage /school/dashboard |
| T-CHROM-10 | Connexion parent | parent | Connexion réussie, atterrissage /portal/parent, enfants affichés |
| T-CHROM-11 | Connexion élève | student | Connexion réussie, atterrissage /portal/student, données affichées |
| T-CHROM-12 | Connexion enseignant | teacher | Connexion réussie, atterrissage /portal/teacher, classes affichées |

---
---

## 31 — Matrice de traçabilité finale

### 31.1 Présentation

La matrice de traçabilité permet de suivre chaque exigence depuis son origine jusqu'à son implémentation et ses tests. Elle garantit qu'aucun rôle, module, sous-module, page, composant, action, permission, donnée, circuit ou test n'est orphelin.

### 31.2 Structure de la matrice

| Exigence | Pôle | Module | Sous-module | Rôle | Page | Composant | Action | Permission | Donnée | Circuit | Test |
|----------|------|--------|-------------|------|------|-----------|--------|------------|--------|---------|------|
| ID unique | Code pôle | Code module | Code sous-module | Code rôle | Route écran | ID composant | ID action | Code permission | ID entité | ID circuit | ID test |

### 31.3 Vérifications obligatoires

| Vérification | Description |
|--------------|-------------|
| Aucun rôle orphelin | Chaque rôle doit avoir au moins une page et une permission |
| Aucun module orphelin | Chaque module doit avoir au moins un sous-module et une page |
| Aucun sous-module orphelin | Chaque sous-module doit avoir au moins une page et une action |
| Aucune page sans objectif | Chaque page doit avoir un objectif métier défini |
| Aucun bouton sans action | Chaque bouton doit avoir une action définie |
| Aucun formulaire sans validation | Chaque formulaire doit avoir des règles de validation |
| Aucun tableau sans définition | Chaque tableau doit avoir des colonnes et des données définies |
| Aucune permission sans action | Chaque permission doit être liée à au moins une action |
| Aucun circuit sans acteur | Chaque circuit doit avoir au moins un initiateur et un destinataire |
| Aucun statut sans transition | Chaque statut doit avoir des transitions d'entrée et de sortie définies |
| Aucune exigence sans test | Chaque exigence doit avoir au moins un test d'acceptation |
| Aucune route cible sans justification | Chaque route doit être justifiée par un besoin métier |
| Aucune fonctionnalité sans périmètre de données | Chaque fonctionnalité doit avoir un périmètre de données défini |

### 31.4 Exemple de ligne de traçabilité

| Exigence | Pôle | Module | Sous-module | Rôle | Page | Composant | Action | Permission | Donnée | Circuit | Test |
|----------|------|--------|-------------|------|------|-----------|--------|------------|--------|---------|------|
| BP-FIN-ENC-001 | FIN | FIN-PAY | FIN-PAY-01 | finance | /school/finance/payments | BP-FIN-ENC-FORM-001 | Créer encaissement | school_finance_create | school_payments | CIRC-11 | T-FIN-01 |

### 31.5 Tableau de traçabilité complet

La matrice complète (244 sous-modules × 27 rôles × pages associées) est maintenue dans un fichier séparé : `docs/sms-blueprint-001/MATRICE-TRACABILITE.csv`.

**Colonnes du CSV :**
- exigence_id : Identifiant de l'exigence (ex: BP-FIN-ENC-001)
- pole_code : Code du pôle (ex: FIN)
- module_code : Code du module (ex: FIN-PAY)
- submodule_code : Code du sous-module (ex: FIN-PAY-01)
- role_code : Code du rôle (ex: finance)
- page_route : Route de la page (ex: /school/finance/payments)
- component_id : ID du composant (ex: BP-FIN-ENC-FORM-001)
- action_id : ID de l'action (ex: BP-FIN-ENC-ACTION-D1)
- permission_code : Code de permission (ex: school_finance_create)
- data_entity : Entité de donnée (ex: school_payments)
- circuit_id : ID du circuit (ex: CIRC-11)
- test_id : ID du test (ex: T-FIN-01)

### 31.6 Vérification de complétude

| Vérification | Compte attendu | Compte réel | Écart |
|--------------|----------------|-------------|-------|
| Rôles | 27 | À compter | À vérifier |
| Sous-modules | 244 | À compter | À vérifier |
| Pages | 145 | À compter | À vérifier |
| Boutons | À compter | À compter | À vérifier |
| Formulaires | À compter | À compter | À vérifier |
| Champs | À compter | À compter | À vérifier |
| Tableaux | À compter | À compter | À vérifier |
| Modales | À compter | À compter | À vérifier |
| Permissions | À compter | À compter | À vérifier |
| Responsabilités | À compter | À compter | À vérifier |
| Circuits | 20 | À compter | À vérifier |
| Tests | À compter | À compter | À vérifier |

---
---

## 32 — Ordre de travail obligatoire

### 32.1 Ordre des lots

LOT 00 — Réconciliation des sources et inventaire cible.
LOT 01 — Composants communs et design Horizon.
LOT 02 — Authentification et sessions.
LOT 03 — Super Admin Interface 1.
LOT 04 — Super Admin Interface 2.
LOT 05 — Les sept rôles du groupe scolaire.
LOT 06 — Propriétaire et gouvernance.
LOT 07 — Directeur.
LOT 08 — Directeur pédagogique.
LOT 09 — Finance.
LOT 10 — Administrateur établissement.
LOT 11 — Secrétaire.
LOT 12 — Admissions.
LOT 13 — Ressources humaines.
LOT 14 — Communication.
LOT 15 — Surveillant général.
LOT 16 — Surveillant.
LOT 17 — Personnel.
LOT 18 — Enseignant.
LOT 19 — Transport.
LOT 20 — Cantine.
LOT 21 — Bibliothèque.
LOT 22 — Infirmerie.
LOT 23 — Parent.
LOT 24 — Élève.
LOT 25 — Modules et sous-modules non couverts.
LOT 26 — Modules activables.
LOT 27 — Responsabilités et permissions.
LOT 28 — Circuits inter-rôles.
LOT 29 — Contrats fonctionnels des données.
LOT 30 — Règles métier et parcours complets.
LOT 31 — Documents, notifications et exports.
LOT 32 — Sécurité, responsive et accessibilité.
LOT 33 — Architecture technique et plan de codage.
LOT 34 — Plan de recette.
LOT 35 — Matrice de traçabilité.
LOT 36 — Contre-audit indépendant.
LOT 37 — Consolidation et livraison finale.

### 32.2 Dépendances entre lots

| LOT | Dépendances |
|-----|-------------|
| LOT 00 | Aucune |
| LOT 01 | LOT 00 |
| LOT 02 | LOT 01 |
| LOT 03 | LOT 02 |
| LOT 04 | LOT 03 |
| LOT 05 | LOT 04 |
| LOT 06 | LOT 05 |
| LOT 07 | LOT 06 |
| LOT 08 | LOT 07 |
| LOT 09 | LOT 08 |
| LOT 10 | LOT 09 |
| LOT 11 | LOT 10 |
| LOT 12 | LOT 11 |
| LOT 13 | LOT 12 |
| LOT 14 | LOT 13 |
| LOT 15 | LOT 14 |
| LOT 16 | LOT 15 |
| LOT 17 | LOT 16 |
| LOT 18 | LOT 17 |
| LOT 19 | LOT 18 |
| LOT 20 | LOT 19 |
| LOT 21 | LOT 20 |
| LOT 22 | LOT 21 |
| LOT 23 | LOT 22 |
| LOT 24 | LOT 23 |
| LOT 25 | LOT 24 |
| LOT 26 | LOT 25 |
| LOT 27 | LOT 26 |
| LOT 28 | LOT 27 |
| LOT 29 | LOT 28 |
| LOT 30 | LOT 29 |
| LOT 31 | LOT 30 |
| LOT 32 | LOT 31 |
| LOT 33 | LOT 32 |
| LOT 34 | LOT 33 |
| LOT 35 | LOT 34 |
| LOT 36 | LOT 35 |
| LOT 37 | LOT 36 |

### 32.3 Micro-tâches par lot

Chaque micro-tâche doit comporter :
- Identifiant stable (ex: LOT-05-T01)
- Exigence source (lien vers le paragraphe du cahier des charges)
- Travail exact à effectuer
- Résultat attendu
- Vérification (comment prouver que c'est fait)
- Critère PASS (condition de succès)
- Critère FAIL (condition d'échec)

---

## 33 — Règles anti-improvisation

### 33.1 Interdictions d'expression

Interdiction d'utiliser comme spécification finale des expressions telles que :

- « Selon les besoins »
- « Les boutons habituels »
- « Etc. »
- « À définir plus tard »
- « Comme les autres pages »
- « Gestion standard »
- « CRUD classique »
- « Permissions appropriées »
- « Afficher les informations nécessaires »
- « Formulaire adapté »
- « Dashboard pertinent »

### 33.2 Règle de précision

Chaque élément doit être défini précisément. Les règles communes peuvent être référencées par un identifiant stable, mais les différences propres à chaque écran doivent être explicites.

### 33.3 Arbitrages

Lorsqu'une décision métier réellement inconnue empêche de définir un comportement, documenter l'arbitrage avec :
- Question précise
- Options
- Conséquences
- Recommandation
- Sections affectées
- Caractère bloquant ou non

Poursuivre toutes les autres sections.

---

## 34 — Autonomie et continuité

### 34.1 Autorisation

L'agent dispose de l'autorisation de poursuivre la rédaction courante sans GO intermédiaire.

### 34.2 Interdictions

- Ne pas s'arrêter volontairement après chaque rôle ou chaque page.
- Ne pas demander au fondateur de répéter les informations déjà disponibles.
- Ne pas déléguer la mission à un autre assistant.
- Ne pas répondre uniquement avec un nouveau prompt.

### 34.3 Continuité de session

Si une limite technique de session survient :
- Sauvegarder le document réellement produit.
- Identifier le dernier écran terminé.
- Identifier le prochain écran.
- Maintenir le registre de couverture.
- Indiquer le blocage exact.
- Permettre une reprise sans duplication.

Ne pas prétendre poursuivre en arrière-plan si l'environnement ne le permet pas.

---

## 35 — Contre-audit final obligatoire

### 35.1 Méthode

Une fois la rédaction terminée, effectuer une seconde lecture indépendante de la première rédaction. Adopter le point de vue d'un développeur qui découvre MadrassaOS.

### 35.2 Vérifications

Pour chaque écran, vérifier qu'il pourrait le construire sans poser de question sur :
- Son contenu.
- Son emplacement.
- Son accès.
- Son apparence.
- Ses boutons.
- Ses champs.
- Ses validations.
- Ses tableaux.
- Ses modales.
- Ses interactions.
- Ses données.
- Ses permissions.
- Ses erreurs.
- Ses états.
- Ses résultats.
- Ses tests.

Détecter les contradictions. Corriger les incohérences. Détecter les identifiants dupliqués. Détecter les références internes invalides. Détecter les fonctionnalités oubliées.

Vérifier les 244 sous-modules individuellement. Vérifier les 27 rôles individuellement. Vérifier les 20 circuits individuellement. Vérifier chaque écran individuellement.

---

## 36 — Critères de clôture

### 36.1 Critères obligatoires

| Critère | Description | Statut |
|---------|-------------|--------|
| 4/4 espaces spécifiés | Super Admin 1, Super Admin 2, Groupe, Établissement, Portails | À vérifier |
| 27/27 rôles intégralement spécifiés | Chaque rôle a ses 40 sections | À vérifier |
| 27/27 menus détaillés | Chaque rôle a son menu latéral détaillé | À vérifier |
| 27/27 dashboards détaillés | Chaque rôle a son dashboard détaillé | À vérifier |
| 27/27 wireframes desktop de dashboards | Chaque dashboard a son wireframe desktop | À vérifier |
| 27/27 wireframes mobile de dashboards | Chaque dashboard a son wireframe mobile | À vérifier |
| 9/9 pôles détaillés | Chaque pôle a ses modules et sous-modules | À vérifier |
| 56/56 modules détaillés | Chaque module a ses sous-modules et pages | À vérifier |
| 244/244 sous-modules couverts | Chaque sous-module a un écran et des actions | À vérifier |
| 14/14 modules activables détaillés | Chaque module a ses règles d'activation | À vérifier |
| 20/20 circuits exhaustivement spécifiés | Chaque circuit a ses étapes, acteurs, notifications | À vérifier |
| 100 % des pages cibles détaillées A–K | Chaque page a ses 11 sections | À vérifier |
| 100 % des sous-écrans spécifiés | Chaque sous-écran a sa spécification | À vérifier |
| 100 % des boutons définis | Chaque bouton a son action, sa permission, son résultat | À vérifier |
| 100 % des formulaires définis | Chaque formulaire a ses champs, validations, résultats | À vérifier |
| 100 % des champs définis | Chaque champ a son type, sa validation, sa permission | À vérifier |
| 100 % des tableaux définis | Chaque tableau a ses colonnes, ses données, ses actions | À vérifier |
| 100 % des modales définies | Chaque modale a son déclencheur, ses boutons, son résultat | À vérifier |
| 100 % des permissions fonctionnelles définies | Chaque permission a son rôle, sa page, son action, sa donnée | À vérifier |
| 100 % des contrats de données nécessaires définis | Chaque entité a ses attributs, ses relations, son cycle de vie | À vérifier |
| 100 % des exigences reliées à des tests | Chaque exigence a au moins un test d'acceptation | À vérifier |
| Aucun arbitrage métier bloquant non résolu | Tous les arbitrages sont résolus ou documentés | À vérifier |
| Aucune contradiction bloquante | Toutes les contradictions sont résolues | À vérifier |
| Contre-audit final terminé | Le contre-audit a été effectué et les corrections apportées | À vérifier |

### 36.2 Verdict

| Verdict | Condition |
|---------|-----------|
| GO BLUEPRINT | Tous les critères de clôture sont satisfaits |
| NO GO BLUEPRINT | Un ou plusieurs critères restent incomplets |

Un élément simplement nommé ne doit jamais être compté comme entièrement spécifié.

---

## 37 — Rapport final et verdict final

### 37.1 Contenu du rapport

Le rapport final doit contenir :

| Élément | Description |
|---------|-------------|
| Nom du fichier | MADRASSAOS-MASTER-BLUEPRINT.md |
| Emplacement | docs/sms-blueprint-001/MADRASSAOS-MASTER-BLUEPRINT.md |
| Version | 1.0 |
| Taille | À déterminer en octets |
| Nombre de lignes | À déterminer |
| Nombre de rôles | 27 |
| Nombre de pages | 145 (à confirmer) |
| Nombre de sous-écrans | À déterminer |
| Nombre de wireframes | 54 (27 desktop + 27 mobile) |
| Nombre de boutons | À déterminer |
| Nombre de formulaires | À déterminer |
| Nombre de champs | À déterminer |
| Nombre de tableaux | À déterminer |
| Nombre de modales | À déterminer |
| Nombre de permissions | À déterminer |
| Nombre de responsabilités | À déterminer |
| Nombre de circuits | 20 |
| Nombre de contrats de données | 16 (entités principales) |
| Nombre de scénarios de recette | À déterminer |
| Résultat du contre-audit | À déterminer |
| Liste des éventuels arbitrages | À déterminer |
| SHA GitHub | À déterminer (après publication) |
| Lien du fichier | À déterminer (après publication) |

### 37.2 Verdict final

| Verdict | Condition |
|---------|-----------|
| GO BLUEPRINT | Tous les critères de la section 36 sont satisfaits |
| NO GO BLUEPRINT | Un ou plusieurs critères restent incomplets |

Ne jamais annoncer 100 % pour satisfaire artificiellement le fondateur.

---

## Annexe A — Registre des identifiants stables

### A.1 Identifiants de pôles

| ID | Libellé |
|----|---------|
| GOV | Gouvernance et administration |
| PED | Pédagogie et vie scolaire |
| FIN | Finance scolaire et comptabilité |
| COM | Communication et portails |
| LOG | Logistique et services |
| HR | Ressources humaines |
| PIL | Direction et pilotage |
| DOC | Documents et intégrations |
| SEC | Sécurité et traçabilité |

### A.2 Identifiants de modules

| ID | Libellé | Pôle |
|----|---------|------|
| GOV-ORG | Organigramme et fonctions | GOV |
| GOV-NOM | Nominations et délégations | GOV |
| GOV-APR | Autorisations et validations | GOV |
| GOV-EST | Structure établissement | GOV |
| GOV-GRP | Gouvernance de groupe | GOV |
| GOV-TSK | Tâches et processus | GOV |
| PED-ADM | Admissions et inscriptions | PED |
| PED-STU | Élèves et familles | PED |
| PED-CLS | Classes et scolarité | PED |
| PED-CUR | Programmes et matières | PED |
| PED-TIM | Emplois du temps | PED |
| PED-ATT | Présences et retards | PED |
| PED-HOM | Cahier de texte et devoirs | PED |
| PED-GRD | Notes et bulletins | PED |
| PED-CMP | Compétences | PED |
| PED-EXM | Examens | PED |
| PED-LMS | Apprentissage numérique | PED |
| PED-DIS | Discipline et valorisation | PED |
| PED-ORI | Orientation et accompagnement | PED |
| FIN-FEE | Tarifs et frais | FIN |
| FIN-INV | Facturation scolaire | FIN |
| FIN-PAY | Encaissements | FIN |
| FIN-DUN | Impayés et relances | FIN |
| FIN-CSH | Caisse et trésorerie | FIN |
| FIN-ACC | Comptabilité générale | FIN |
| FIN-BUD | Budgets et achats | FIN |
| COM-PRT | Portail parents | COM |
| COM-SPO | Portail élèves | COM |
| COM-TPO | Portail enseignants | COM |
| COM-MSG | Messagerie | COM |
| COM-NTF | Notifications multicanales | COM |
| COM-CAL | Agenda et événements | COM |
| COM-SRV | Enquêtes et sondages | COM |
| LOG-CAN | Cantine | LOG |
| LOG-TRN | Transport scolaire | LOG |
| LOG-LIB | Bibliothèque et CDI | LOG |
| LOG-HLT | Infirmerie et santé | LOG |
| LOG-ACT | Activités et garderie | LOG |
| LOG-AST | Inventaire et équipements | LOG |
| LOG-FAC | Locaux et sécurité physique | LOG |
| HR-EMP | Dossiers du personnel | HR |
| HR-WRK | Temps et absences | HR |
| HR-PAYR | Paie | HR |
| HR-HRD | Développement RH | HR |
| PIL-DAS | Tableaux de bord | PIL |
| PIL-REP | Rapports et exports | PIL |
| PIL-OBJ | Objectifs et qualité | PIL |
| PIL-RSK | Risques et conformité | PIL |
| DOC-DMS | Gestion documentaire | DOC |
| DOC-MSS | Échanges Massar | DOC |
| DOC-API | Connecteurs et API | DOC |
| DOC-MIG | Import et migration | DOC |
| SEC-IAM | Identités et accès | SEC |
| SEC-AUD | Audit et preuves | SEC |
| SEC-PRV | Confidentialité | SEC |
| SEC-BCP | Continuité et sauvegardes | SEC |

### A.3 Identifiants de rôles

| ID | Libellé | Espace |
|----|---------|--------|
| super_admin | Super Admin SaaS | Super Admin |
| group_owner | Propriétaire du groupe | Groupe |
| group_director | Directeur du groupe | Groupe |
| group_pedagogy | Responsable pédagogique du groupe | Groupe |
| group_finance | Responsable financier du groupe | Groupe |
| group_administration | Responsable administratif du groupe | Groupe |
| group_auditor | Auditeur du groupe | Groupe |
| group_secretary | Secrétaire du groupe | Groupe |
| owner | Propriétaire | Établissement |
| director | Directeur | Établissement |
| pedagogic_director | Directeur pédagogique | Établissement |
| finance | Responsable financier | Établissement |
| school_admin | Administrateur établissement | Établissement |
| secretary | Secrétaire | Établissement |
| admissions | Responsable admissions | Établissement |
| hr | Responsable RH | Établissement |
| communication | Responsable communication | Établissement |
| surveillant_general | Surveillant général | Établissement |
| surveillant | Surveillant | Établissement |
| teacher | Enseignant | Portail enseignant |
| staff | Personnel | Établissement |
| transport_manager | Responsable transport | Établissement |
| canteen_manager | Responsable cantine | Établissement |
| librarian | Bibliothécaire | Établissement |
| nurse | Infirmier | Établissement |
| parent | Parent | Portail parent |
| student | Élève | Portail élève |

### A.4 Identifiants de circuits

| ID | Libellé |
|----|---------|
| CIRC-01 | Création école |
| CIRC-02 | Admission |
| CIRC-03 | Pédagogie |
| CIRC-04 | Planning |
| CIRC-05 | Ressources |
| CIRC-06 | Devoir |
| CIRC-07 | Notes |
| CIRC-08 | Bulletins |
| CIRC-09 | Absences |
| CIRC-10 | Discipline |
| CIRC-11 | Facturation |
| CIRC-12 | Dépenses |
| CIRC-13 | Documents |
| CIRC-14 | Autorisations parentales |
| CIRC-15 | RH — Congés |
| CIRC-16 | Transport |
| CIRC-17 | Cantine |
| CIRC-18 | Bibliothèque |
| CIRC-19 | Santé |
| CIRC-20 | Groupe — Consolidation |

---

## Annexe B — Règles de réconciliation existant/cible

### B.1 Principe

Le code actuel n'est pas automatiquement la cible définitive. Il peut contenir des erreurs, des fonctionnalités manquantes et des incohérences. Chaque élément doit être classé dans l'une des catégories suivantes :

| Statut | Description | Action requise |
|--------|-------------|---------------|
| VALIDÉ | Décision confirmée par le fondateur ou par une preuve d'exécution réelle | Conserver tel quel |
| EXISTANT | Comportement observé dans le code actuel du dépôt | Vérifier si conforme à la cible, corriger si nécessaire |
| CIBLE | Comportement attendu dans la version finale | Implémenter si absent |
| PROPOSÉ | Décision de conception nouvelle, non encore validée | Valider avec le fondateur avant implémentation |
| ARBITRAGE | Décision métier nécessitant une confirmation explicite | Arbitrer avec le fondateur |
| ÉCART | Contradiction ou différence entre l'existant et la cible | Corriger pour atteindre la cible |

### B.2 Écart types

| Type d'écart | Description | Action corrective |
|--------------|-------------|-------------------|
| Page manquante | Une page cible n'existe pas dans le code | Créer la page |
| Page superflue | Une page existe dans le code mais n'est pas dans le cible | Supprimer ou archiver |
| Bouton manquant | Un bouton cible n'existe pas dans une page | Ajouter le bouton |
| Permission manquante | Une permission cible n'est pas implémentée | Implémenter la permission |
| Rôle manquant | Un rôle cible n'existe pas dans le code | Créer le rôle et ses permissions |
| Sous-module manquant | Un sous-module cible n'a pas d'implémentation | Implémenter le sous-module |
| Circuit incomplet | Un circuit a des étapes manquantes | Compléter les étapes du circuit |
| Donnée manquante | Une entité de données n'existe pas dans le schéma | Créer la table ou la colonne |
| Test manquant | Une exigence n'a pas de test associé | Créer le test |

---

**FIN DU DOCUMENT MADRASSAOS-MASTER-BLUEPRINT.md**

**Verdict final : À déterminer après contre-audit complet (section 35 et 36).**
