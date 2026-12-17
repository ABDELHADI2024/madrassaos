# MADRASSAOS — MASTER BLUEPRINT

Version initiale consolidée — NON FINALISÉE. Les annexes historiques décrivent des constats et non des exigences nouvelles. Les wireframes détaillés de toutes les pages restent à produire. Priorité : référentiel canonique, puis décisions explicites du fondateur, puis propositions à valider. Aucun accès distant nécessaire pour phase 01.

# Plan directeur
01 BLUEPRINT : spécifier chaque rôle, écran et action. 02 CODAGE : implémenter et tester contre le Blueprint sans modification distante. 03 SUPABASE : intégrer comptes, données, migrations et permissions DEV. 04 RECETTE : comparer chaque écran et action au Blueprint avec preuves réelles. Aucun PASS sans preuve. Ne pas confondre inventaire et spécification définitive.

## Source : docs/SMS-BLUEPRINT-001/README.md

# SMS-BLUEPRINT-001 — Cahier des charges maître
Statut : EN CONSTRUCTION, non opposable comme référentiel complet avant clôture. Sources : ../arch-027, ../m01-super-admin, ../sms-fonctionnel-003, ../master-reference. Ordre : 01 Blueprint, 02 Codage, 03 Supabase, 04 Recette. Aucun changement applicatif ou distant dans la phase 01. Les choix nouveaux sont marqués PROPOSITION, les contradictions ECART. Ne pas transformer une route observée en exigence sans justification.
## Clôture
27 fiches individuelles avec navigation ordonnée et dashboard; toutes routes et sous-écrans avec wireframes, boutons, champs, validations, colonnes, modales, états, droits, transitions et tests d'acceptation; couverture des 244 sous-modules, 56 modules, 9 pôles, 14 modules activables, 20 circuits. Les 92 routes historiques de arch-027 ne sont pas un total cible définitif. Réconcilier avec HEAD et PR existantes. Aucun écran partagé dupliqué sans justification.
## Livraisons
- 00-CONTRAT-ECRAN.md : norme de rédaction.
- 01-SUPER-ADMIN-INT2-CREATION.md : première fiche détaillée, proposition à confronter au code et au référentiel.
- 02-INVENTAIRE-BASE.md : routes historiques et rôles.
Les autres écrans restent à spécifier. Ne pas déclarer la phase complète.

---

## Source : docs/SMS-BLUEPRINT-001/00-CONTRAT-ECRAN.md

# Contrat obligatoire d'un écran
Chaque fiche porte ID stable, version, source, route, sous-écran, rôle, droits lecture/écriture par action, module, préconditions, objectif, entrée/sortie, wireframe desktop et mobile, ordre exact des menus et zones, titre et libellés. Chaque bouton : ID, texte, position, visibilité, activation, clic, destination, confirmation, traitement, succès, erreur, état en cours. Chaque champ : ID, libellé, type, obligatoire, défaut, format, limites, dépendances, message de validation. Chaque tableau : ordre des colonnes, format, tri, filtres, recherche, pagination, actions de ligne, vide. Chaque modale : titre, champs, boutons, fermeture, perte de saisie, focus. Chaque KPI : formule, périmètre, période, unité, destination. Chaque écran : chargement, vide, erreur, interdit, module désactivé, succès; clavier, responsive, contrôle serveur et isolation. Chaque action possède un test Given/When/Then positif et négatif. Aucun bouton ou champ implicite. Les valeurs inconnues sont ECART à résoudre, jamais des valeurs inventées.
## Règles communes proposées
Horizon inchangée; réutiliser les tokens existants. Sur desktop barre latérale gauche, en-tête haut, contenu principal; mobile menu repliable, ordre de lecture identique, tableaux scrollables. Formulaires : erreurs au champ et résumé, conserver saisie après erreur, empêcher double soumission, succès seulement après réponse positive, confirmation avant action destructive, focus restitué à la fermeture. Les droits serveur restent obligatoires même si bouton masqué. Les choix de disposition non attestés sont propositions de Blueprint, non preuves du code.

---

## Source : docs/SMS-BLUEPRINT-001/01-SUPER-ADMIN-INT2-CREATION.md

# BP-SA-INT2-NEW — Créer un établissement
Statut : PROPOSITION détaillée, fondée sur docs/m01-super-admin/03-CONFORMITE-INT2.md. Route hôte /platform/schools. Rôle super_admin exclusivement. Objectif : créer un brouillon, sans activer automatiquement école, abonnement ou familles.
## Wireframe desktop (proposition)
```text
+ MadrassaOS | Interface 1 — Console plateforme | Interface 2 — Établissements [actif] +
| Établissements > Nouvel établissement                                              |
| Identité                                                                           |
| Nom officiel *                    | Nom commercial                                  |
| Code *                            | Ville                                           |
| Pays                              | Adresse                                         |
| Email                             | Téléphone                                       |
| [Annuler]                                             [Créer le brouillon]          |
+------------------------------------------------------------------------------------+
```
Mobile : mêmes champs dans cet ordre, une colonne; boutons Annuler puis Créer le brouillon; aucun défilement horizontal du formulaire.
## Champs
| ID | Libellé | Type | Validation cible |
|---|---|---|---|
| F01 | Nom officiel | texte | requis, non blanc |
| F02 | Nom commercial | texte | facultatif |
| F03 | Code | texte | requis, slug unique, validation serveur |
| F04 | Ville | texte | facultatif, vérifier contrat |
| F05 | Pays | sélection | MA/FR/BE/CA/DZ/TN/SN/CI selon M01 |
| F06 | Adresse | texte | facultatif |
| F07 | Email | email | format valide si renseigné |
| F08 | Téléphone | tel | format selon contrat existant |
Les longueurs, valeurs par défaut, obligation exacte ville/email et normalisation du slug doivent être extraites du schéma Zod et RPC avant validation finale; ne pas les inventer.
## Actions
| ID | Bouton | Position | Clic / résultat |
|---|---|---|---|
| A01 | Interface 1 — Console plateforme | en-tête | /platform |
| A02 | Interface 2 — Établissements | en-tête | /platform/schools |
| A03 | Annuler | bas gauche | retour liste; si saisie modifiée, confirmation proposée |
| A04 | Créer le brouillon | bas droite | valider, appeler action existante saas_create_school via serveur; désactiver pendant envoi; succès : fiche /platform/schools/[id] (destination proposée à confirmer); échec : rester, conserver champs |
## Modale annulation (proposition)
Titre : Abandonner la création ? Texte : Les informations non enregistrées seront perdues. Boutons : Continuer la saisie / Abandonner. Échap = continuer.
## États et erreurs
Initial : champs disponibles; en cours : Créer le brouillon désactivé, libellé Création…; doublon SCHOOL_CODE_ALREADY_EXISTS : « Ce code est déjà utilisé. » au champ Code; erreur réseau : « Impossible de créer l’établissement. Réessayez. »; interdit : écran accès refusé, aucune mutation; succès : « Établissement créé en brouillon. » uniquement après confirmation serveur. Aucun compte, module ou ouverture créé implicitement.
## Acceptation
Given super_admin et formulaire valide, When créer, Then un seul brouillon et audit SAAS_SCHOOL_CREATED; Given code existant, When créer, Then erreur au champ et aucune nouvelle ligne; Given rôle non autorisé, When URL ou action directe, Then refus; Given double clic, Then une seule création; Given échec, Then saisie conservée. Tests de code phase 02; persistance réelle phase 03/04.
## Écarts ouverts
Vérifier schéma, destination réelle, comportement de fermeture, présence du champ groupe dans PR #35. Fiche non clôturée tant que ces écarts ne sont pas résolus.

---

## Source : docs/SMS-BLUEPRINT-001/02-INVENTAIRE-BASE.md

# Inventaire de départ — non exhaustif pour HEAD actuel
## Rôles
| ID | Code | Espace observé | Blueprint |
|---|---|---|---|
| 01 | super_admin | Super Admin | A SPECIFIER |
| 02 | group_owner | Groupe | A SPECIFIER |
| 03 | group_director | Groupe | A SPECIFIER |
| 04 | group_pedagogy | Groupe | A SPECIFIER |
| 05 | group_finance | Groupe | A SPECIFIER |
| 06 | group_administration | Groupe | A SPECIFIER |
| 07 | group_auditor | Groupe | A SPECIFIER |
| 08 | group_secretary | Groupe | A SPECIFIER |
| 09 | owner | Établissement | A SPECIFIER |
| 10 | director | Établissement | A SPECIFIER |
| 11 | pedagogic_director | Établissement | A SPECIFIER |
| 12 | finance | Établissement | A SPECIFIER |
| 13 | school_admin | Établissement | A SPECIFIER |
| 14 | secretary | Établissement | A SPECIFIER |
| 15 | admissions | Établissement | A SPECIFIER |
| 16 | hr | Établissement | A SPECIFIER |
| 17 | communication | Établissement | A SPECIFIER |
| 18 | surveillant_general | Établissement | A SPECIFIER |
| 19 | surveillant | Établissement | A SPECIFIER |
| 20 | teacher | Portail enseignant | A SPECIFIER |
| 21 | staff | Établissement | A SPECIFIER |
| 22 | transport_manager | Établissement | A SPECIFIER |
| 23 | canteen_manager | Établissement | A SPECIFIER |
| 24 | librarian | Établissement | A SPECIFIER |
| 25 | nurse | Établissement | A SPECIFIER |
| 26 | parent | Portail parent | A SPECIFIER |
| 27 | student | Portail élève | A SPECIFIER |

## Routes historiques à réconcilier
# 03 — Inventaire des pages et routes (réel code, HEAD f082c02)

Total : **92 routes** `page.tsx` sous `apps/web/src/app`. Généré depuis l'arborescence réelle.

| # | Route | Espace |
|---|-------|--------| 1 | `/` | Public |
| 2 | `/auth/accept-invitation` | Auth |
| 3 | `/auth/continue` | Auth |
| 4 | `/auth/login` | Auth |
| 5 | `/auth/owner-invitation` | Auth |
| 6 | `/auth/set-password` | Auth |
| 7 | `/group` | Groupe |
| 8 | `/group/admissions` | Groupe |
| 9 | `/group/communication` | Groupe |
| 10 | `/group/finance` | Groupe |
| 11 | `/group/hr` | Groupe |
| 12 | `/group/pedagogy` | Groupe |
| 13 | `/group/policies` | Groupe |
| 14 | `/platform` | Super Admin |
| 15 | `/platform/schools` | Super Admin |
| 16 | `/portal/parent` | Portail parent |
| 17 | `/portal/parent/bulletins` | Portail parent |
| 18 | `/portal/parent/cantine` | Portail parent |
| 19 | `/portal/parent/transport` | Portail parent |
| 20 | `/portal/student` | Portail élève |
| 21 | `/portal/student/library` | Portail élève |
| 22 | `/portal/student/timetable` | Portail élève |
| 23 | `/portal/teacher` | Portail enseignant |
| 24 | `/portal/teacher/agenda` | Portail enseignant |
| 25 | `/portal/teacher/attendance` | Portail enseignant |
| 26 | `/portal/teacher/grades` | Portail enseignant |
| 27 | `/portal/teacher/homework` | Portail enseignant |
| 28 | `/portal/teacher/messages` | Portail enseignant |
| 29 | `/portal/teacher/resources` | Portail enseignant |
| 30 | `/school` | Établissement |
| 31 | `/school/academics` | Établissement |
| 32 | `/school/academics/classes` | Établissement |
| 33 | `/school/academics/competencies` | Établissement |
| 34 | `/school/academics/evaluations` | Établissement |
| 35 | `/school/academics/exams` | Établissement |
| 36 | `/school/academics/programs` | Établissement |
| 37 | `/school/academics/subjects` | Établissement |
| 38 | `/school/academics/timetable` | Établissement |
| 39 | `/school/academics/years` | Établissement |
| 40 | `/school/admissions` | Établissement |
| 41 | `/school/admissions/enrollments` | Établissement |
| 42 | `/school/attendance` | Établissement |
| 43 | `/school/catalog` | Établissement |
| 44 | `/school/communication` | Établissement |
| 45 | `/school/communication/messages` | Établissement |
| 46 | `/school/communication/notifications` | Établissement |
| 47 | `/school/communication/tasks` | Établissement |
| 48 | `/school/dashboard` | Établissement |
| 49 | `/school/discipline` | Établissement |
| 50 | `/school/documents` | Établissement |
| 51 | `/school/finance` | Établissement |
| 52 | `/school/finance/accounting` | Établissement |
| 53 | `/school/finance/budgets` | Établissement |
| 54 | `/school/finance/cash` | Établissement |
| 55 | `/school/finance/expenses` | Établissement |
| 56 | `/school/finance/fees` | Établissement |
| 57 | `/school/finance/invoices` | Établissement |
| 58 | `/school/finance/payments` | Établissement |
| 59 | `/school/governance` | Établissement |
| 60 | `/school/governance/approvals` | Établissement |
| 61 | `/school/governance/audit` | Établissement |
| 62 | `/school/governance/delegations` | Établissement |
| 63 | `/school/governance/features` | Établissement |
| 64 | `/school/governance/memberships` | Établissement |
| 65 | `/school/governance/org` | Établissement |
| 66 | `/school/governance/permissions` | Établissement |
| 67 | `/school/governance/privacy` | Établissement |
| 68 | `/school/governance/roles` | Établissement |
| 69 | `/school/governance/security` | Établissement |
| 70 | `/school/governance/workflows` | Établissement |
| 71 | `/school/grades` | Établissement |
| 72 | `/school/homework` | Établissement |
| 73 | `/school/hr` | Établissement |
| 74 | `/school/hr/career` | Établissement |
| 75 | `/school/hr/employees` | Établissement |
| 76 | `/school/hr/leaves` | Établissement |
| 77 | `/school/hr/payroll` | Établissement |
| 78 | `/school/hr/qualifications` | Établissement |
| 79 | `/school/hr/recruitment` | Établissement |
| 80 | `/school/logistics` | Établissement |
| 81 | `/school/logistics/activities` | Établissement |
| 82 | `/school/logistics/canteen` | Établissement |
| 83 | `/school/logistics/facilities` | Établissement |
| 84 | `/school/logistics/infirmary` | Établissement |
| 85 | `/school/logistics/library` | Établissement |
| 86 | `/school/logistics/transport` | Établissement |
| 87 | `/school/massar` | Établissement |
| 88 | `/school/settings/branding` | Établissement |
| 89 | `/school/students` | Établissement |
| 90 | `/school/tasks` | Établissement |
| 91 | `/school/workspace` | Établissement |
| 92 | `/school/year-transition` | Établissement |


---

## Source : docs/arch-027/05-MATRICE-244-SOUSMODULES.md

# 05 — Matrice des 244 sous-modules (LOT 00/11 — évaluation individuelle)

Source : `FUNCTIONAL-COVERAGE-V4.csv` (244 lignes) confrontée aux routes réelles du code (92 `page.tsx`).
Verdict initial LOT 11 : dérivé du statut catalogue + présence de la route dans le code. Le détail page par page est dans 04-.

| ID | Nom | Route catalogue | Route code | Statut catalogue | Verdict ARCH-027 (initial) | Anomalies catalogue |
|----|-----|-----------------|------------|------------------|----------------------------|---------------------|
| GOV-ORG-01 | Postes et services | /school/governance/org | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| GOV-ORG-02 | Cumul de fonctions | /school/governance/org | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| GOV-ORG-03 | Affectations et rattachements | /school/governance/org | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| GOV-ORG-04 | Historique organisationnel | /school/governance/audit | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| GOV-NOM-01 | Nomination des responsables | /school/governance/delegations | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| GOV-NOM-02 | Délégations temporaires | /school/governance/delegations | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| GOV-NOM-03 | Révocation et expiration | /school/governance/delegations | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| GOV-NOM-04 | Suppléances | /school/governance/delegations | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| GOV-APR-01 | Catalogue des permissions | /school/governance/permissions | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| GOV-APR-02 | Politiques d'approbation | /school/governance/approvals | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| GOV-APR-03 | Séparation des tâches | /school/governance/approvals | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| GOV-APR-04 | Seuils et exceptions | /school/governance/approvals | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| GOV-APR-05 | Demandes en attente | /school/governance/approvals | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| GOV-EST-01 | Fiche école et identité visuelle | /school/settings/branding | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| GOV-EST-02 | Sites et bâtiments | /school/logistics/facilities | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| GOV-EST-03 | Cycles et niveaux | /school/academics/years | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| GOV-EST-04 | Calendrier et années scolaires | /school/academics/years | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| GOV-EST-05 | Assistant de rentrée | /school/academics/rollover | route absente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| GOV-GRP-01 | Établissements du groupe | /group | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| GOV-GRP-02 | Politiques communes | /group/policies | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| GOV-GRP-03 | Autonomie locale | /group/policies | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| GOV-GRP-04 | Validations inter-établissements | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| GOV-TSK-01 | Tâches manuelles et automatiques | /school/tasks | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| GOV-TSK-02 | Échéances et escalades | /school/tasks | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| GOV-TSK-03 | Workflows configurables | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| GOV-TSK-04 | Notifications de responsabilité | /school/communication | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PED-ADM-01 | Formulaires de candidature | /school/admissions | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-ADM-02 | Pièces et dossiers | /school/admissions | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-ADM-03 | Listes d'attente | /school/admissions | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PED-ADM-04 | Décisions d'admission | /school/admissions | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-ADM-05 | Réinscriptions | /school/academics/rollover | route absente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-STU-01 | Dossier élève | /school/students | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-STU-02 | Responsables légaux | /school/students | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-STU-03 | Contacts et autorisations de sortie | /school/students | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-STU-04 | Relations fratrie | /school/students | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-STU-05 | Transferts sécurisés | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| PED-STU-06 | Consentements | /school/students | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-CLS-01 | Niveaux et filières | /school/academics/classes | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| PED-CLS-02 | Classes et groupes | /school/academics/classes | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| PED-CLS-03 | Affectation des élèves | /school/academics/classes | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| PED-CLS-04 | Passage et redoublement | /school/academics/rollover | route absente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-CLS-05 | Changement de classe | /school/academics/classes | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| PED-CUR-01 | Référentiels par pays | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| PED-CUR-02 | Matières et coefficients | /school/academics/subjects | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-CUR-03 | Progressions pédagogiques | /school/academics/programs | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PED-CUR-04 | Objectifs d'apprentissage | /school/academics/programs | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PED-TIM-01 | Créneaux et calendriers | /school/academics/timetable | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-TIM-02 | Salles et ressources | /school/academics/timetable | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-TIM-03 | Disponibilités enseignants | /school/academics/timetable | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PED-TIM-04 | Génération sans conflits | /school/academics/timetable | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-TIM-05 | Remplacements ponctuels | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| PED-ATT-01 | Appel enseignant | /school/attendance | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| PED-ATT-02 | Absences et retards | /school/attendance | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| PED-ATT-03 | Justificatifs parents | /school/attendance | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| PED-ATT-04 | Alertes et suivi | /school/attendance | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PED-HOM-01 | Leçons du jour | /school/homework | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-HOM-02 | Devoirs et échéances | /school/homework | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-HOM-03 | Pièces jointes | /school/homework | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PED-HOM-04 | Suivi des rendus | /school/homework | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-GRD-01 | Évaluations chiffrées | /school/grades | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| PED-GRD-02 | Coefficients et moyennes | /school/grades | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| PED-GRD-03 | Appréciations | /school/grades | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| PED-GRD-04 | Validation des résultats | /school/grades/bulletins | route absente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-GRD-05 | Publication et PDF | /school/grades/bulletins | route absente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-CMP-01 | Référentiel de compétences | /school/academics/competencies | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PED-CMP-02 | Grilles d'évaluation | /school/academics/competencies | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PED-CMP-03 | Progression individuelle | /school/academics/competencies | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PED-CMP-04 | Bilans sans notes | /school/academics/competencies | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PED-EXM-01 | Calendrier des épreuves | /school/academics/exams | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PED-EXM-02 | Convocations | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| PED-EXM-03 | Placement en salle | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| PED-EXM-04 | Anonymat des copies | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| PED-EXM-05 | Résultats et procès-verbaux | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| PED-LMS-01 | Ressources et vidéos | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| PED-LMS-02 | Quiz et exercices | /school/homework | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PED-LMS-03 | Dépôt de travaux | /school/homework | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-LMS-04 | Correction et feedback | /school/homework | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PED-LMS-05 | Suivi d'apprentissage | /school/homework | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PED-DIS-01 | Incidents et avertissements | /school/attendance | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PED-DIS-02 | Sanctions et recours | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| PED-DIS-03 | Récompenses et distinctions | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| PED-DIS-04 | Suivi éducatif | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| PED-ORI-01 | Entretiens et conseils | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| PED-ORI-02 | Parcours d'orientation | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| PED-ORI-03 | Accompagnement individualisé | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| PED-ORI-04 | Suivi des décisions | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| FIN-FEE-01 | Grilles tarifaires | /school/finance/fees | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| FIN-FEE-02 | Frais d'inscription | /school/finance/fees | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| FIN-FEE-03 | Mensualités et échéanciers | /school/finance/fees | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| FIN-FEE-04 | Bourses et remises | /school/finance/fees | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-FEE-05 | Règles de fratrie | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| FIN-INV-01 | Factures par élève | /school/finance/invoices | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| FIN-INV-02 | Avoirs et corrections | /school/finance/invoices | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-INV-03 | Échéanciers | /school/finance/invoices | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-INV-04 | Documents et reçus | /school/finance/invoices | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| FIN-PAY-01 | Espèces et chèques | /school/finance/payments | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| FIN-PAY-02 | Virements | /school/finance/payments | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-PAY-03 | Paiement en ligne | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| FIN-PAY-04 | Affectation des règlements | /school/finance/payments | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| FIN-PAY-05 | Annulations et remboursements | /school/finance/payments | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| FIN-DUN-01 | Suivi des soldes | /school/finance | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| FIN-DUN-02 | Relances configurables | /school/finance | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-DUN-03 | Plans d'apurement | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| FIN-DUN-04 | Litiges et régularisations | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| FIN-CSH-01 | Ouverture et clôture de caisse | /school/finance/cash | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-CSH-02 | Petites dépenses | /school/finance/cash | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-CSH-03 | Rapprochements | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| FIN-CSH-04 | Justificatifs | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| FIN-ACC-01 | Plan comptable localisé | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| FIN-ACC-02 | Journaux comptables | /school/finance/accounting | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-ACC-03 | Écritures et clôtures | /school/finance/accounting | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-ACC-04 | Bilans et états | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| FIN-ACC-05 | Exports expert-comptable | /school/finance/accounting | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-BUD-01 | Budgets et enveloppes | /school/finance/budgets | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-BUD-02 | Demandes d'achat | /school/finance/budgets | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-BUD-03 | Fournisseurs et commandes | /school/finance/budgets | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-BUD-04 | Validation des dépenses | /school/finance/budgets | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| COM-PRT-01 | Tableau de bord enfants | /portal/parent | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| COM-PRT-02 | Suivi scolaire | /portal/parent | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| COM-PRT-03 | Factures et paiements | /portal/parent | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| COM-PRT-04 | Autorisations parentales | /portal/parent | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| COM-SPO-01 | Emploi du temps | /portal/student | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| COM-SPO-02 | Devoirs et ressources | /portal/student | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| COM-SPO-03 | Résultats publiés | /portal/student | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| COM-SPO-04 | Demandes autorisées | /portal/student | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| COM-TPO-01 | Classes attribuées | /portal/teacher | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| COM-TPO-02 | Appel et notes | /portal/teacher | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| COM-TPO-03 | Devoirs et contenus | /portal/teacher | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| COM-TPO-04 | Communication autorisée | /portal/teacher | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| COM-MSG-01 | Conversations internes | /school/communication | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| COM-MSG-02 | Échanges parents-école | /school/communication | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| COM-MSG-03 | Modération et signalement | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| COM-MSG-04 | Pièces jointes | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| COM-NTF-01 | E-mails transactionnels | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| COM-NTF-02 | SMS | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| COM-NTF-03 | Notifications push | /school/communication | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| COM-NTF-04 | Préférences et consentements | /school/communication | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| COM-NTF-05 | Journal d'envoi | /school/communication | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| COM-CAL-01 | Calendrier scolaire | /school/communication | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| COM-CAL-02 | Réunions parents-enseignants | /school/communication | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| COM-CAL-03 | Sorties et événements | /school/logistics/activities | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| COM-CAL-04 | Inscriptions aux événements | /school/logistics/activities | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| COM-SRV-01 | Questionnaires | /school/communication | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| COM-SRV-02 | Campagnes et ciblage | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| COM-SRV-03 | Résultats agrégés | /school/communication | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| COM-SRV-04 | Anonymisation | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| LOG-CAN-01 | Menus et régimes | /school/logistics/canteen | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| LOG-CAN-02 | Réservations de repas | /school/logistics/canteen | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| LOG-CAN-03 | Pointage de consommation | /school/logistics/canteen | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| LOG-CAN-04 | Facturation cantine | /school/logistics/canteen | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| LOG-TRN-01 | Lignes et arrêts | /school/logistics/transport | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| LOG-TRN-02 | Affectation élèves | /school/logistics/transport | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| LOG-TRN-03 | Chauffeurs et véhicules | /school/logistics/transport | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| LOG-TRN-04 | Pointage montée-descente | /school/logistics/transport | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| LOG-TRN-05 | Incidents de trajet | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| LOG-LIB-01 | Catalogue et exemplaires | /school/logistics/library | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| LOG-LIB-02 | Prêts et retours | /school/logistics/library | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| LOG-LIB-03 | Codes-barres | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| LOG-LIB-04 | Réservations et relances | /school/logistics/library | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| LOG-HLT-01 | Contacts d'urgence | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| LOG-HLT-02 | Passages et soins | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| LOG-HLT-03 | Plans d'accueil individualisés | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| LOG-HLT-04 | Stock de médicaments | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| LOG-HLT-05 | Habilitations sanitaires | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| LOG-ACT-01 | Clubs et ateliers | /school/logistics/activities | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| LOG-ACT-02 | Garderie et étude surveillée | /school/logistics/activities | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| LOG-ACT-03 | Inscriptions et présences | /school/logistics/activities | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| LOG-ACT-04 | Tarifs des activités | /school/logistics/activities | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| LOG-AST-01 | Matériel et mobilier | /school/logistics/facilities | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| LOG-AST-02 | Affectation des actifs | /school/logistics/facilities | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| LOG-AST-03 | Maintenance et réparations | /school/logistics/facilities | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| LOG-AST-04 | Amortissements et sorties | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| LOG-FAC-01 | Salles et réservations | /school/logistics/facilities | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| LOG-FAC-02 | Maintenance bâtiments | /school/logistics/facilities | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| LOG-FAC-03 | Incidents de sécurité | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| LOG-FAC-04 | Visiteurs et accès physiques | /school/logistics/facilities | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| HR-EMP-01 | Identité et pièces RH | /school/hr | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| HR-EMP-02 | Contrats et avenants | /school/hr | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| HR-EMP-03 | Qualifications | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| HR-EMP-04 | Historique professionnel | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| HR-WRK-01 | Plannings et heures | /school/hr | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| HR-WRK-02 | Congés et absences | /school/hr | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| HR-WRK-03 | Remplacements | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| HR-WRK-04 | Heures supplémentaires | /school/hr | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| HR-PAYR-01 | Éléments variables | /school/hr | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| HR-PAYR-02 | Calcul de paie localisé | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| HR-PAYR-03 | Bulletins de salaire | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| HR-PAYR-04 | Exports déclaratifs | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| HR-HRD-01 | Recrutement | /school/hr | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| HR-HRD-02 | Entretiens et évaluations | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| HR-HRD-03 | Formation continue | /school/hr | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| HR-HRD-04 | Suivi des habilitations | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| PIL-DAS-01 | Effectifs et admissions | /school/dashboard | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PIL-DAS-02 | Réussite et résultats | /school/dashboard | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PIL-DAS-03 | Absentéisme | /school/dashboard | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PIL-DAS-04 | Indicateurs financiers | /school/dashboard | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| PIL-DAS-05 | Indicateurs RH | /school/dashboard | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-REP-01 | Rapports personnalisés | /school/reports | route absente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-REP-02 | Exports CSV et Excel | /school/massar | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| PIL-REP-03 | Rapports PDF | /school/reports | route absente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-REP-04 | Planification de diffusion | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| PIL-OBJ-01 | Objectifs par service | /school/reports | route absente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-OBJ-02 | Plans d'action | /school/tasks | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-OBJ-03 | Contrôles qualité | /school/reports | route absente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-OBJ-04 | Enquêtes de satisfaction | /school/communication | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-RSK-01 | Registre des risques | /school/reports | route absente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-RSK-02 | Incidents et signalements | /school/reports | route absente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-RSK-03 | Actions correctives | /school/tasks | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-RSK-04 | Suivi réglementaire par pays | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| DOC-DMS-01 | Modèles et attestations | /school/documents | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| DOC-DMS-02 | Génération PDF | /school/documents | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| DOC-DMS-03 | Archivage et versionnage | /school/documents | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| DOC-DMS-04 | Signatures et validations | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| DOC-MSS-01 | Import élèves Excel | /school/massar | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| DOC-MSS-02 | Export notes Excel | /school/massar | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| DOC-MSS-03 | Contrôle et rapprochement | /school/massar | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| DOC-MSS-04 | Historique des imports | /school/massar | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| DOC-API-01 | API autorisées | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| DOC-API-02 | Webhooks | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| DOC-API-03 | Connecteurs paiement | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| DOC-API-04 | Connecteurs SMS et e-mail | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| DOC-API-05 | Journal d'intégration | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| DOC-MIG-01 | Modèles d'import | /school/massar | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| DOC-MIG-02 | Prévisualisation et validation | /school/massar | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| DOC-MIG-03 | Déduplication | /school/massar | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| DOC-MIG-04 | Rejets et corrections | /school/massar | route présente | IMPLEMENTE NON TESTE | PARTIEL (implémenté, non testé) | Aucune session authentifiée de recette disponible |
| SEC-IAM-01 | Authentification | /auth/login | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| SEC-IAM-02 | Rôles par établissement | /school/governance/org | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| SEC-IAM-03 | Permissions granulaires | /school/governance/permissions | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| SEC-IAM-04 | Accès multi-écoles | /select-context | route absente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| SEC-IAM-05 | Sessions et révocation | /school/governance/audit | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| SEC-AUD-01 | Journal des actions | /school/governance/audit | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| SEC-AUD-02 | Historique des validations | /school/governance/audit | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| SEC-AUD-03 | Exports d'audit | /school/governance/audit | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| SEC-AUD-04 | Alertes de sécurité | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| SEC-PRV-01 | Classification des données | — | sans route catalogue | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| SEC-PRV-02 | Consentements et finalités | /school/students | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| SEC-PRV-03 | Rétention et suppression | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| SEC-PRV-04 | Droits des personnes | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| SEC-PRV-05 | Accès aux données sensibles | /school/governance/permissions | route présente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Validation métier E2E non prouvée |
| SEC-BCP-01 | Sauvegardes | /school/settings/backup | route absente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| SEC-BCP-02 | Restauration testée | /school/settings/backup | route absente | INTERFACE UNIQUEMENT | PARTIEL (interface seule) | Fonctionnalité partielle ou interface sans couverture complète |
| SEC-BCP-03 | Disponibilité et incidents | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |
| SEC-BCP-04 | Plan de continuité | — | sans route catalogue | NON IMPLEMENTE | ABSENT | Sous-module sans implémentation vérifiée |


---

## Source : docs/arch-027/06-RESPONSABILITES-BASE-ET-SUPPLEMENTAIRES.md

# 06 — Responsabilités de base et supplémentaires (LOT 03/12)

Mécanisme réel en base (École Démonstration, vérifié 2026-12-15) :
- `role_feature_groups` : groupes de contenus (base + supplémentaires) activés par rôle — **83 lignes**, présents pour les 19 rôles établissement (2 à 11 groupes/rôle).
- `role_permissions` : permissions fines par rôle (`role_id` → `school_roles`) — **493 lignes** au total (toutes écoles).
- `memberships.individual_permissions` / `denied_permissions` : ajustements individuels par utilisateur (actuellement vides sur les comptes démo).
- UI de configuration côté propriétaire : routes `/school/governance/*` présentes (org, memberships, roles, permissions, delegations, approvals, workflows, features, audit, security, privacy) + `/school/settings/branding`.

## Synthèse par rôle (École Démonstration)

| Rôle | Groupes de fonctionnalités | Permissions fines | Base / Supplémentaires |
|------|---------------------------|-------------------|------------------------|
| owner | 11 | 1 (`*`) | Plein accès école (hors élévation Super Admin — RLS + gardes) |
| director | 11 | 34 | Base étendue |
| pedagogic_director | 5 | 16 | Pédagogie |
| school_admin | 9 | 18 | Administration |
| secretary | 5 | 10 | Secrétariat/admissions |
| admissions | 5 | 7 | Admissions |
| teacher | 2 | 11 | Portail + classes affectées |
| surveillant_general | 4 | 7 | Vie scolaire |
| parent | 2 | 6 | Portail (enfant lié uniquement) |
| finance | 3 | 5 | ⚠ Couverture fine faible vs périmètre FIN (31 sous-modules) — voir 10-ANOM |
| staff | 5 | 5 | Workspace |
| student | 2 | 5 | Portail |
| hr | 4 | 2 | ⚠ Fin (périmètre HR = 16 sous-modules) |
| communication | 3 | 2 | ⚠ Fin |
| transport_manager | 3 | 2 | ⚠ Fin |
| canteen_manager | 2 | 2 | ⚠ Fin |
| librarian | 2 | 2 | ⚠ Fin |
| nurse | 3 | 2 | ⚠ Fin |
| surveillant | 2 | 2 | Appel/signalement |

## Verdict LOT 12 (initial)
- Mécanisme de responsabilités configurables : **PARTIEL** — infrastructure réelle (groupes + permissions + UI gouvernance), mais granularité fine inégale (rôles émergents à 2 permissions) et `school_feature_settings` quasi vide (1 ligne activée sur 325 fonctionnalités du catalogue).
- Le propriétaire peut organiser via `/school/governance/*` sans élévation Super Admin (gardes RPC `is_platform_admin` + RLS par membership).
- À compléter : seed des 325 entrées `school_feature_settings` par école, alignement des permissions fines des rôles émergents (finance/hr/com/transport/cantine/biblio/infirmerie) sur le catalogue V4.


---

## Source : docs/arch-027/07-MATRICE-PERMISSIONS.md

# 07 — Matrice des permissions (LOT 14 — base vérifiée)

Source : requêtes réelles sur `role_permissions` (493 lignes), `school_roles` (52), `memberships`, RLS activée sur toutes les tables `public` observées.

## Permissions fines par rôle (École Démonstration)
owner=1 (`*`), director=34, school_admin=18, pedagogic_director=16, teacher=11, secretary=10, admissions=7, surveillant_general=7, parent=6, finance=5, staff=5, student=5, hr=2, communication=2, transport_manager=2, canteen_manager=2, librarian=2, nurse=2, surveillant=2.

## Mécanismes de contrôle vérifiés (code)
- **Middleware** (`apps/web/src/middleware.ts`) : authentification obligatoire hors `/` et `/auth/*` ; `/platform/*` réservé `is_platform_admin` ; garde module M01–M14 par école ; **nouveau** : garde MFA AAL2 si facteur vérifié (ANOM-004, branche `feat/arch-027-conformite`).
- **RLS** : `rls_enabled=true` sur toutes les tables listées (public + auth, hors tables OAuth/SSO vides).
- **RPC sensibles** : gardes `is_platform_admin()` (provisioning démo, ouverture école), `SECURITY DEFINER` + `search_path=''`.
- **Isolation** : memberships par école (`school_id` + `role_id`), restrictions portails parent/élève/enseignant via affectations (profils + `student_guardians`/`guardian_relationships`).

## Tests d'accès interdits
- Non authentifié → redirection `/auth/login` : **PASS** (middleware).
- Non-platform-admin → `/platform` : redirection `/school/dashboard?error=platform_admin_required` (code vérifié ; test Chromium avec compte teacher : NOT TESTED dans cette session).
- Module non souscrit → blocage serveur + redirection : code vérifié ; test d'activation/désactivation : NOT TESTED (lot 12).
- Isolation inter-écoles : RLS par membership (structure vérifiée) ; test croisé avec deux écoles : NOT TESTED (à exécuter LOT 14).

## Anomalies permissions
- ANOM-004 MFA : cause racine = aucun contrôle d'assurance dans le flux login (bannière statique seulement) → correctif implémenté (middleware + continue + page /auth/mfa), **non déployé en production** (branche + preview à valider).
- Couverture fine faible des rôles émergents (2 permissions) vs catalogue : à aligner (lot 12).


---

## Source : docs/arch-027/08-MATRICE-14-MODULES-ACTIVABLES.md

# 08 — Matrice des 14 modules activables (M01–M14)

Source normative : `packages/types/src/catalog.ts` (`PLATFORM_SWITCHES`). Activation commerciale par établissement (`schools.enabled_modules`), garde serveur `module-guard.ts` + `isModuleSubscribed`.

| Code | Libellé (FR) | Dépendances | Garde route (module-guard) |
|------|--------------|-------------|----------------------------|
| M01 | Élèves & familles | — | voir ci-dessous |
| M02 | Admissions & inscriptions | M01 | voir ci-dessous |
| M03 | Pédagogie & notes | M01, M02 | voir ci-dessous |
| M04 | Présences & vie scolaire | M01 | voir ci-dessous |
| M05 | Paiement | M01, M02 | voir ci-dessous |
| M06 | Communication | M01 | voir ci-dessous |
| M07 | Transport | M01 | voir ci-dessous |
| M08 | Cantine | M01 | voir ci-dessous |
| M09 | Bibliothèque | M01 | voir ci-dessous |
| M10 | Activités | M01 | voir ci-dessous |
| M11 | Import/Export Massar | M01, M02 | voir ci-dessous |
| M12 | Ressources humaines | — | voir ci-dessous |
| M13 | Documents & attestations | M01 | voir ci-dessous |
| M14 | Portails parents / élèves | M01, M06 | voir ci-dessous |

## Mapping routes → module (`apps/web/src/lib/module-guard.ts`)

| Préfixe route | Module |
|---|---|
| /school/academics, /school/homework, /school/year-transition, /school/grades | M03 |
| /school/admissions | M02 |
| /school/attendance, /school/discipline | M04 |
| /school/finance | M05 |
| /school/communication | M06 |
| /school/logistics/transport | M07 |
| /school/logistics/canteen | M08 |
| /school/logistics/library | M09 |
| /school/logistics/activities | M10 |
| /school/logistics | M07 |
| /school/massar | M11 |
| /school/hr | M12 |
| /school/documents | M13 |

## Vérification DEV (2026-12-15)
- École Démonstration : `enabled_modules` = M01–M14 (14/14)
- École Recette A : 14/14 ; École Recette B : M01–M05 ; École Recette Ouverture Lot 1 : M01–M04
- Garde middleware : si le module requis n'est pas souscrit → redirection `/school/dashboard?error=module_not_subscribed` (sauf platform_admin)
- Test d'activation/désactivation par module : **NOT TESTED** (lot 12 — à exécuter sur école de recette dédiée, jamais sur l'École Démonstration partagée)


---

## Source : docs/arch-027/09-CIRCUITS-INTER-ROLES.md

# 09 — Circuits métier inter-rôles (20 circuits — LOT 13)

Source : `workflow_definitions` (20 définitions actives, `trigger_type=manual`, vérifiées en base DEV) + `03-CIRCUITS.md` (référentiel fondateur : acteurs = modèles par défaut configurables par le propriétaire).

| Code | Libellé | Instances réelles | Verdict initial |
|------|---------|-------------------|-----------------|
| creation_ecole | Création école | definitions: 1 école démo créée via ce parcours (historique) | PARTIEL |
| admission | Admission | 2 lignes `admissions` en base | PARTIEL |
| pedagogie | Pédagogie | définition active | NOT TESTED (parcours complet) |
| planning | Planning | `timetable_slots` = 2 | PARTIEL |
| ressources | Ressources | définition active | NOT TESTED |
| devoir | Devoir | `homework_assignments` = 2 | PARTIEL |
| notes | Notes | `grade_entries` = 2 | PARTIEL |
| bulletins | Bulletins | `report_card_snapshots` = 0 | NOT TESTED |
| absences | Absences | **2 instances** workflow | PARTIEL (seul circuit avec exécutions multiples) |
| discipline | Discipline | **1 instance** | PARTIEL |
| facturation | Facturation | **1 instance** ; `school_invoices`=4, `school_payments`=2 | PARTIEL |
| depenses | Dépenses | `school_expenses`=1 | PARTIEL |
| documents | Documents | `school_documents`=1 | PARTIEL |
| autorisations_parentales | Autorisations parentales | `parent_authorizations`=1 | PARTIEL |
| rh_conges | RH — Congés | `hr_leaves`=0 | NOT TESTED |
| transport | Transport | routes/inscriptions = 0 | NOT TESTED (données) |
| cantine | Cantine | tables = 0 | NOT TESTED (données) |
| bibliotheque | Bibliothèque | livres/prêts = 0 | NOT TESTED (données) |
| sante | Santé | `logistics_infirmary` = 0 | NOT TESTED (données) |
| groupe_consolidation | Groupe — Consolidation | vue groupe vérifiée Chromium (export CSV agrégé sans PII présent) | PARTIEL |

## Exigences de conception (référentiel)
Chaque étape : déclencheur, données, état, responsable configurable (jamais un rôle imposé), droits, résultat, notification, historique, erreur/reprise. Centre commun : messagerie/annonces/tâches (voir COM).

## Travaux LOT 13 restants (non exécutés — ne pas déclarer PASS)
- Exécuter chaque circuit de bout en bout avec les comptes démo (création → validation → notification → persistance vérifiée par SQL).
- Seuls absences/discipline/facturation ont des instances workflow réelles ; les 17 autres définitions n'ont aucune exécution en base.
- Aucune modification de données métier n'a été faite pendant SMS-ARCH-027 hors création des comptes+profils+memberships (Phase C recette-027).


---

## Source : docs/m01-super-admin/01-ARCHITECTURE-CIBLE.md

# M01-01 — Architecture cible Super Admin SaaS

Sources validées (par priorité) : décision fondateur `docs/sms-fonctionnel-003/00-REFERENTIEL-MAITRE.md` + `01-INTERFACES.md` (catalogue cible INT1 9 entrées / INT2 9 entrées) ; `docs/guide-produit/02-SUPER-ADMIN-INTERFACE-1.md` et `03-SUPER-ADMIN-INTERFACE-2.md` (comportements observés) ; `docs/autopsie-fonctionnelle/01-INTERFACE2-SUPERADMIN.md` ; catalogue normatif `packages/types/src/catalog.ts` (M01–M14) ; corps de règles `AGENTS.md` (séparation SaaS/scolaire, MFA rôles sensibles, DEV uniquement).
Absents du dépôt (recherchés, non trouvés) : `MADRASSAOS_MASTER_REFERENCE.md`, `MadrassaOS-specification-ouverture-etablissement.md`, rapports REF-005/REF-006 en tant que fichiers distincts — leurs contenus sont repris par le référentiel maître et le guide-produit ci-dessus.

## Cible fonctionnelle
- **INT1 `/platform` — Console plateforme (commercial)** : tableau de bord KPIs réels, prospects, clients, catalogue commercial M01–M14, abonnements, accords, facturation SaaS, groupes, support, audit, paramètres.
- **INT2 `/platform/schools` — Établissements** : liste (4 états distincts), création brouillon, fiche établissement (6 onglets), modules M01–M14, invitation propriétaire, ouverture (revue versionnée), suspension/réactivation, historique/audit.
- **Sécurité** : gardes serveur sur chaque action (`requirePlatformAdmin` + RPC), RLS par membership, MFA AAL2 pour décisions d'ouverture (RPC `school_opening_*` exigent `is_aal2_verified()`), démo réservée à `code='ecole-demonstration'` (RPC `DEMO_SCHOOL_ONLY`).
- **Parcours autonome** : création brouillon → invitation propriétaire → préparation école → soumission V1 → examen (complément V2 possible) → approbation+activation atomique → ouverture familles séparée (`school_opening_enable_families`).
- **Mode assisté** : mandats d'assistance en base (`delegations` + `school_opening_actor_can`) — périmètre/accord propriétaire/révocation/expiration au niveau RPC ; UI agent dédiée **absente** (à développer, voir 04-).


---

## Source : docs/m01-super-admin/02-CONFORMITE-INT1.md

# M01-02 — Conformité INT1 `/platform` (Console Opérateur Plateforme)

Attendu (référentiel) → Trouvé (code + Chromium) → Manquant → Développé (M01) → Testé → Verdict

## INT1-01 Tableau de bord
- Attendu : KPIs réels (établissements actifs/préparation/suspendus, groupes, prospects, abonnements actifs/essai, échéances, alertes facturation, ouvertures en attente, activité récente) + clics vers listes filtrées.
- Trouvé : KPIs réels calculés (`computePlatformKpis`) : établissements actifs/total, abonnements en essai, encaissements SaaS (formatMoneyCents) — vérifiés en code et à l'écran (25 boutons). Ouverture en attente : non mis en évidence en KPI dédié.
- Manquant : KPI « ouvertures en attente » cliquable ; alertes d'échéance.
- Verdict : **PARTIEL**.

## INT1-02 Prospects
- Trouvé : formulaire + liste + Filtrer + actions (`createSaasProspect`, `updateSaasProspectDetails`, `updateProspectStage`, `convertProspectToSchool`) réelles ; création prouvée en recette antérieure (autopsie).
- **M01-BIS runtime** : prospect « École Prospect M01BIS » créé via l'UI INT1 (2 soumissions effectives en base, `stage=lead`, ville Rabat — vérifié SQL) ; le rendu post-action a été perturbé par le rate-limit Auth. Doublons/historique d'interactions : NON TESTÉS.
- Verdict : **PARTIEL** (création prouvée ; cycle de vie complet restant).

## INT1-03 Clients
- Trouvé : pas d'entité « client » distincte — l'équivalent est école/groupe + accord + abonnement (relations par `school_id`). Pas de page clients dédiée.
- Verdict : **PARTIEL** (concept couvert par école/groupe ; fiche client unifiée ABSENTE — proposition : section INT1 « Clients » = vue agrégée par groupe/propriétaire, sans nouvelle table).

## INT1-04 Catalogue commercial
- Trouvé : `PLATFORM_SWITCHES` M01–M14 (libellés + dépendances) utilisés dans les formulaires modules INT1/INT2 ; plans `saas_plans` (3 lignes DEV : TRIAL-30D, ESSENTIEL-AN, PRO-COMPLET-AN). Description commerciale détaillée par module : absente (libellés seuls).
- Verdict : **PARTIEL**.

## INT1-05 Abonnements / INT1-06 Accords / INT1-07 Facturation SaaS
- Trouvé : actions réelles `createSaasSubscription`, `recordSaasPayment`, `createCommercialAgreement` (+ calcul/versionnement via RPC), `validateCommercialAgreement`. Données DEV : saas_subscriptions (ex. active école Recette A), saas_invoices=4, saas_payments=1.
- Verdict : **PARTIEL** (moteurs présents ; transitions résiliation/historique et calculs partiels NON TESTÉS en M01).

## INT1-08 Groupes scolaires
- Trouvé : `createSchoolGroup`, `assignSchoolToGroup` ; liste groupes sur INT1 ; groupe démo avec écoles liées (contrainte vérifiée). Isolation par `group_memberships` (RLS).
- Verdict : **PARTIEL**.

## INT1-09 Support
- Trouvé : `saas_support_tickets` + `updateSupportTicketStatus` ; 0 ticket en DEV. Aucun mandat d'assistance côté INT1 (voir 04-).
- Verdict : **PARTIEL** (table/moteur présents, aucune donnée à tester).

## INT1-10 Audit & sécurité
- Trouvé : `audit_logs` (49 lignes) alimenté par les actions ; pas d'écran de recherche/export dédié sur INT1 dans l'inventaire (journal consultable via fiche établissement onglet Support en M01).
- Verdict : **PARTIEL**.

## INT1-11 Paramètres plateforme
- Trouvé initialement : aucun écran dédié ; paramètres = constantes code + variables d'environnement.
- **M01-BIS développé** : section « Paramètres plateforme » en bas d'INT1, lecture seule sur données réelles — administrateurs plateforme (`platform_admins` + profils), offres commerciales (`saas_plans` : code, prix, essai, modules inclus), langues FR/AR/EN, sécurité (garde MFA + RLS + SSO, jamais désactivable depuis l'UI), notifications (canal actuel documenté, aucun paramètre inventé). Compilation vérifiée ; visibilité runtime sur la page perturbée par le rate-limit Auth pendant les tests (section présente au DOM non confirmée par capture — voir 07-).
- Verdict : **PARTIEL** (section créée ; recette visuelle à reconfirmer).

## Navigation M01-A (développé en M01)
- Avant : aucun lien INT1↔INT2 (0 ancre détectée). Après : `PlatformNav` « Interface 1 — Console plateforme » / « Interface 2 — Établissements » avec état actif (`aria-current`), insérée sur INT1, INT2 et la fiche. **Testé Chromium local : navigation visible et fonctionnelle ✅.**


---

## Source : docs/m01-super-admin/03-CONFORMITE-INT2.md

# M01-03 — Conformité INT2 `/platform/schools` (Gestion des établissements)

## INT2-01 Liste des établissements
- Trouvé : recherche + filtre par statut (draft/trial/active/suspended/archived) + pagination ; par carte : statut, groupe, cases M01–M14, boutons Lier / Vérifier & activer / Enregistrer modules / Préparer invitation. **Ajouté en M01 : lien « Fiche établissement → » par carte.**
- 4 états distincts (établissement / invitation / ouverture / abonnement) : la carte n'affiche que le statut école + invitations ; ouverture/abonnement visibles sur la fiche (en-tête 4 états). **PARTIEL → complété par la fiche.**
- Verdict : **CONFORME (liste) / PARTIEL (4 états sur la carte)**.

## INT2-02 Création d'établissement (brouillon)
- Trouvé initialement : formulaire Nom, Code (slug), Ville, Email.
- **M01-BIS T02 terminé** : champs ajoutés aux formulaires INT1 + INT2 (adresse, pays ISO 2 via select MA/FR/BE/CA/DZ/TN/SN/CI, téléphone, nom commercial) ; schéma Zod étendu ; RPC `saas_create_school` étendue par **migration `20261215170000`** (nouveaux paramètres DEFAULT NULL, validations, doublon `SCHOOL_CODE_ALREADY_EXISTS` conservé) et appliquée sur DEV (vérifiée en base). **Test runtime** : école « Recette M01BIS » créée via l'UI — adresse/pays MA/téléphone/nom commercial persistés en base (requête de contrôle), doublon du code refusé (1 seule ligne), audit `SAAS_SCHOOL_CREATED` présent, statut `draft`.
- Verdict : **PASS** (création/modification via fiche ; consultation prouvée en base + fiche).

## INT2-03 Fiche établissement — **DÉVELOPPÉE en M01** (`/platform/schools/[id]`)
Attendu → développé :
- En-tête : nom, groupe/indépendante, fil d'Ariane INT1 › INT2 › fiche, 4 états, alerte ouverture en examen. ✅
- Onglet Vue d'ensemble : identité complète (nom officiel/commercial, code/slug, ville/pays, email, téléphone, adresse, fuseau/devise), modules, ouverture, abonnement, historique récent + **carte statut (suspension/réactivation avec motif + confirmation)** via RPC `saas_transition_school_status`. ✅
- Onglet Propriétaire & accès : propriétaire affecté, invitations (statut/expiration), préparer/envoyer/renvoyer/révoquer (actions existantes réutilisées). ✅ (retour liste après action : `dest()` existant)
- Onglet Préparation & ouverture : demande courante + versions (auteur, dates, bloqueurs du snapshot, complément), **M01-D : Demander un complément** (catégories RPC) et **Approuver et activer** (décision atomique RPC, AAL2 requise) avec erreurs explicites. ✅
- Onglet Modules : 14 modules (nom, dépendances, état), sauvegarde via RPC existante (normalisation dépendances serveur). ✅
- Onglet Abonnement & factures : abonnement SaaS, accords, factures + paiements (soldes calculés) + lien INT1 (mêmes moteurs, pas de duplication). ✅
- Onglet Support & historique : tickets + audit (lecture seule). ✅
- Test Chromium local (dev server relié DEV) : **6/6 onglets rendus** (H1 école, navigation INT visible), captures `recette-027/m01/fiche-*.png` ; id inventé → **HTTP 404** ✅.

## INT2 démo (M01-G)
- Trouvé/conservé : boutons « Approuver l'ouverture (démo) » et « Créer le compte (démo) » **uniquement** sur la carte `code='ecole-demonstration'` ; RPC `saas_demo_approve_opening` + garde `DEMO_SCHOOL_ONLY` ; aucun contournement du parcours réel (vérifié en code). Aucun compte recréé en M01.
- Verdict : **CONFORME** (mécanisme réservé démo, inchangé).


---

## Source : docs/macv/SMS-CODE-001-PROMPT.md

# SMS-CODE-001 — Finalisation exhaustive des pages et fonctionnalités
## Mandat
Terminer le volet codage web de MadrassaOS pour les 4 espaces, 27 rôles, 9 pôles, 56 modules, 244 sous-modules, 14 modules activables et 20 circuits. Travailler sans GO intermédiaire sur les corrections courantes. Ne pas confondre couverture du code et recette distante. Préserver Horizon, architecture, contrats, sécurité et travaux existants.
## Sources obligatoires
Lire docs/arch-027/01-REFERENTIEL-CANONIQUE.md à 10-ANOMALIES-ET-CORRECTIONS.md, notamment 02-MATRICE-27-ROLES.md, 03-INVENTAIRE-PAGES-ET-ROUTES.md, 04-FICHES-CONFORMITE-PAGES.md, 05-MATRICE-244-SOUSMODULES.md, 06-RESPONSABILITES-BASE-ET-SUPPLEMENTAIRES.md, 07-MATRICE-PERMISSIONS.md, 08-MATRICE-14-MODULES-ACTIVABLES.md, 09-CIRCUITS-INTER-ROLES.md; docs/CATALOGUE_FONCTIONNEL.md, docs/master-reference/07-CATALOGUE-FONCTIONNEL.md et poles-metier, docs/macv. Résoudre les contradictions par traçabilité, jamais inventer des rôles ou des pages.
## Périmètre strict
Aucune création/reset de comptes, aucune clé demandée, aucune migration distante, aucune modification Supabase DEV/production, aucun login distant ni recette Vercel comme prérequis. Conserver les contrats API/RPC et contrôles serveur; implémenter le code d'intégration contre les contrats existants, tester avec mocks/fixtures explicites et adaptateurs locaux. Ne jamais livrer de faux succès ni de données fictives en production. Documenter les dépendances backend non satisfaites séparément. Les tests locaux de code sont obligatoires.
## Inventaire et architecture
Relever HEAD main, PR #35 et branches M03/M04 si présentes; préserver leurs changements, examiner les diffs avant reprise. Inventorier toutes routes, layouts, composants, menus, actions, API, tests. Une route canonique par fonction lorsque possible; réutiliser les pages communes avec permissions et variantes par rôle. Vérifier /platform et /platform/schools (deux interfaces distinctes), /group, /school et portails canoniques. Examiner /owner et /director avant de les intégrer; éviter doublons, préserver les liens existants par redirection si nécessaire. Créer une matrice exhaustive rôle × page × sous-module × action × permission × état × test × fichier; chaque élément canonique doit être couvert, y compris les fonctions sans page dédiée.
## Lots de codage
1. SaaS: pilotage, prospects, établissements, fiche école, création/édition, modules activables, abonnements, accords, ouverture, comptes autorisés, audit; séparation INT1/INT2.
2. Groupe: owner, director, pedagogy, finance, administration, auditor, secretary; tableaux de bord, établissements, consolidation, mandats, membres, rapports, audit, permissions par rôle.
3. Propriétaire: dashboard, identité, collaborateurs, affectations, rôles, permissions, responsabilités de base et complémentaires, délégations, circuits, modules autorisés, audit.
4. Direction/pédagogie: dashboards distincts, années, niveaux, classes, groupes, salles, matières, coefficients, compétences, affectations, emplois du temps, cahier de texte, évaluations, notes, bulletins, présences, discipline, rapports.
5. Finance: tarifs, frais, factures, encaissements, caisse, dépenses, achats, paiements, reçus, rapports, exports, validations.
6. Administration/admissions/secrétariat: dossiers, inscriptions, élèves, parents, documents, certificats, registres, Massar, clôture/transition.
7. RH/communication: personnel, contrats selon catalogue, congés, absences, messagerie, notifications, tâches.
8. Surveillance/personnel: présences, retards, discipline, suivi, tâches et alertes selon droits.
9. Enseignant: classes, planning, séances, cahier de texte, devoirs, évaluations, notes, présences, communication autorisée.
10. Logistique et spécialistes: transport (chauffeurs, véhicules, trajets, inscriptions), cantine, bibliothèque, santé, activités, services et ressources selon catalogue.
11. Parent: enfants liés, scolarité, planning, notes publiées, bulletins, absences, devoirs, paiements, autorisations, messages, documents selon catalogue.
12. Élève: planning, cours, devoirs, évaluations, notes publiées, bulletins, présences, ressources, messages selon catalogue.
13. Circuits transversaux: les 20 définitions canoniques, déclencheurs, étapes, validation/refus, commentaires, suppléants, délais, notifications, historique, permissions et transitions.
14. Transversal: navigation, recherche, responsive, accessibilité, i18n, états d'interface, cohérence des composants; mobile natif hors clôture web, inventorier les écarts séparément.
Les listes ci-dessus sont des familles de travail, pas une substitution aux 244 lignes canoniques. Pour chacun des 27 rôles, énumérer individuellement toutes les pages autorisées et interdites, responsabilités de base et complémentaires, puis implémenter et tester chaque ligne.
## Contrat obligatoire de chaque page
URL, titre, objectif, rôle(s), module/sous-module, conditions d'activation, données/champs, indicateurs, tableau/colonnes, recherche/filtres/tri/pagination lorsque pertinents, formulaires et validations, actions CRUD et métier autorisées, résultat précis de chaque clic, confirmation, erreurs, chargement, vide, accès refusé, responsive, navigation, appels API et contrôles serveur. Exports/imports/impression uniquement si canoniques. Vérifier aussi les accès directs interdits, ne pas se limiter à masquer le menu. Aucun bouton mort, placeholder, TODO fonctionnel, lien cassé, écran générique vide, succès simulé ou doublon injustifié.
## Exécution
Créer branche depuis main réel, coordonner PR existantes, lots indépendants avec commits ciblés. Construire l'inventaire initial puis corriger et créer effectivement les fichiers. Tester chaque lot: typecheck, lint, tests unitaires et intégration avec fixtures, tests de rendu/navigation et interactions par rôle, tests négatifs des permissions, build web et CI sur SHA publié. Utiliser Chromium local avec harnais de test isolé si disponible, jamais un bypass auth en production. Ne pas masquer les erreurs ni affaiblir les tests. Publier les PR et intégrer uniquement après contrôles de code satisfaits et selon règles du dépôt. Ne pas merger une PR déjà bloquée par ses propres critères en les requalifiant.
## Livrables
docs/macv/SMS-CODE-001-INVENTAIRE.md; SMS-CODE-001-MATRICE.csv (27 rôles, toutes routes et 244 sous-modules, une ligne par combinaison applicable); SMS-CODE-001-ECARTS-BACKEND.md; SMS-CODE-001-RAPPORT-FINAL.md. Pour chaque ligne: attendu, existant, correction, fichier, test, preuve, statut. Compteurs distincts: rôles 27/27, espaces 4/4, pôles 9/9, modules 56/56, sous-modules 244/244, modules activables 14/14, circuits 20/20, pages inventoriées N/N, actions N/N. Ne pas compter deux fois un sous-module partagé. PASS CODE seulement si implémenté et testé; FAIL, NOT TESTED, BLOCKED BACKEND, N/A justifié sinon. Un blocage backend n'empêche pas de terminer le code indépendant, mais une action sans contrat implémentable ne peut être déclarée fonctionnelle. Clôture 100% CODE seulement si toutes exigences de code sont satisfaites, tests verts, aucune lacune de code et dépendances externes clairement séparées. Ne jamais déclarer 100% clé en main ou recette Supabase validée sur cette base.
Commencer immédiatement par inventaire canonique et réconciliation des routes, puis coder jusqu'à clôture. Aucun rapport seul ne constitue une livraison.
