# 06 — Matrice des 244 sous-modules (LOT 05)

Source : `FUNCTIONAL-COVERAGE-V4.csv` confrontée aux routes réelles de main et aux menus observés en Chromium production (27 landings).

| ID | Nom | Pôle | Route catalogue | Code (main) | UI observée | Statut catalogue V4 | Verdict audit | Anomalies catalogue |
|----|-----|------|-----------------|-------------|-------------|--------------------|---------------|---------------------|
| GOV-ORG-01 | Postes et services | GOV | /school/governance/org | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| GOV-ORG-02 | Cumul de fonctions | GOV | /school/governance/org | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| GOV-ORG-03 | Affectations et rattachements | GOV | /school/governance/org | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| GOV-ORG-04 | Historique organisationnel | GOV | /school/governance/audit | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| GOV-NOM-01 | Nomination des responsables | GOV | /school/governance/delegations | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| GOV-NOM-02 | Délégations temporaires | GOV | /school/governance/delegations | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| GOV-NOM-03 | Révocation et expiration | GOV | /school/governance/delegations | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| GOV-NOM-04 | Suppléances | GOV | /school/governance/delegations | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| GOV-APR-01 | Catalogue des permissions | GOV | /school/governance/permissions | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| GOV-APR-02 | Politiques d'approbation | GOV | /school/governance/approvals | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| GOV-APR-03 | Séparation des tâches | GOV | /school/governance/approvals | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| GOV-APR-04 | Seuils et exceptions | GOV | /school/governance/approvals | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| GOV-APR-05 | Demandes en attente | GOV | /school/governance/approvals | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| GOV-EST-01 | Fiche école et identité visuelle | GOV | /school/settings/branding | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| GOV-EST-02 | Sites et bâtiments | GOV | /school/logistics/facilities | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| GOV-EST-03 | Cycles et niveaux | GOV | /school/academics/years | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| GOV-EST-04 | Calendrier et années scolaires | GOV | /school/academics/years | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| GOV-EST-05 | Assistant de rentrée | GOV | /school/academics/rollover | route absente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| GOV-GRP-01 | Établissements du groupe | GOV | /group | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| GOV-GRP-02 | Politiques communes | GOV | /group/policies | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| GOV-GRP-03 | Autonomie locale | GOV | /group/policies | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| GOV-GRP-04 | Validations inter-établissements | GOV | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| GOV-TSK-01 | Tâches manuelles et automatiques | GOV | /school/tasks | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| GOV-TSK-02 | Échéances et escalades | GOV | /school/tasks | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| GOV-TSK-03 | Workflows configurables | GOV | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| GOV-TSK-04 | Notifications de responsabilité | GOV | /school/communication | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PED-ADM-01 | Formulaires de candidature | PED | /school/admissions | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-ADM-02 | Pièces et dossiers | PED | /school/admissions | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-ADM-03 | Listes d'attente | PED | /school/admissions | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PED-ADM-04 | Décisions d'admission | PED | /school/admissions | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-ADM-05 | Réinscriptions | PED | /school/academics/rollover | route absente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-STU-01 | Dossier élève | PED | /school/students | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-STU-02 | Responsables légaux | PED | /school/students | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-STU-03 | Contacts et autorisations de sortie | PED | /school/students | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-STU-04 | Relations fratrie | PED | /school/students | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-STU-05 | Transferts sécurisés | PED | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| PED-STU-06 | Consentements | PED | /school/students | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-CLS-01 | Niveaux et filières | PED | /school/academics/classes | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| PED-CLS-02 | Classes et groupes | PED | /school/academics/classes | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| PED-CLS-03 | Affectation des élèves | PED | /school/academics/classes | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| PED-CLS-04 | Passage et redoublement | PED | /school/academics/rollover | route absente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-CLS-05 | Changement de classe | PED | /school/academics/classes | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| PED-CUR-01 | Référentiels par pays | PED | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| PED-CUR-02 | Matières et coefficients | PED | /school/academics/subjects | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-CUR-03 | Progressions pédagogiques | PED | /school/academics/programs | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PED-CUR-04 | Objectifs d'apprentissage | PED | /school/academics/programs | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PED-TIM-01 | Créneaux et calendriers | PED | /school/academics/timetable | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-TIM-02 | Salles et ressources | PED | /school/academics/timetable | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-TIM-03 | Disponibilités enseignants | PED | /school/academics/timetable | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PED-TIM-04 | Génération sans conflits | PED | /school/academics/timetable | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-TIM-05 | Remplacements ponctuels | PED | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| PED-ATT-01 | Appel enseignant | PED | /school/attendance | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| PED-ATT-02 | Absences et retards | PED | /school/attendance | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| PED-ATT-03 | Justificatifs parents | PED | /school/attendance | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| PED-ATT-04 | Alertes et suivi | PED | /school/attendance | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PED-HOM-01 | Leçons du jour | PED | /school/homework | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-HOM-02 | Devoirs et échéances | PED | /school/homework | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-HOM-03 | Pièces jointes | PED | /school/homework | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PED-HOM-04 | Suivi des rendus | PED | /school/homework | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-GRD-01 | Évaluations chiffrées | PED | /school/grades | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| PED-GRD-02 | Coefficients et moyennes | PED | /school/grades | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| PED-GRD-03 | Appréciations | PED | /school/grades | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| PED-GRD-04 | Validation des résultats | PED | /school/grades/bulletins | route absente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-GRD-05 | Publication et PDF | PED | /school/grades/bulletins | route absente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-CMP-01 | Référentiel de compétences | PED | /school/academics/competencies | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PED-CMP-02 | Grilles d'évaluation | PED | /school/academics/competencies | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PED-CMP-03 | Progression individuelle | PED | /school/academics/competencies | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PED-CMP-04 | Bilans sans notes | PED | /school/academics/competencies | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PED-EXM-01 | Calendrier des épreuves | PED | /school/academics/exams | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PED-EXM-02 | Convocations | PED | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| PED-EXM-03 | Placement en salle | PED | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| PED-EXM-04 | Anonymat des copies | PED | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| PED-EXM-05 | Résultats et procès-verbaux | PED | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| PED-LMS-01 | Ressources et vidéos | PED | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| PED-LMS-02 | Quiz et exercices | PED | /school/homework | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PED-LMS-03 | Dépôt de travaux | PED | /school/homework | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-LMS-04 | Correction et feedback | PED | /school/homework | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PED-LMS-05 | Suivi d'apprentissage | PED | /school/homework | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PED-DIS-01 | Incidents et avertissements | PED | /school/attendance | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PED-DIS-02 | Sanctions et recours | PED | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| PED-DIS-03 | Récompenses et distinctions | PED | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| PED-DIS-04 | Suivi éducatif | PED | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| PED-ORI-01 | Entretiens et conseils | PED | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| PED-ORI-02 | Parcours d'orientation | PED | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| PED-ORI-03 | Accompagnement individualisé | PED | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| PED-ORI-04 | Suivi des décisions | PED | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| FIN-FEE-01 | Grilles tarifaires | FIN | /school/finance/fees | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| FIN-FEE-02 | Frais d'inscription | FIN | /school/finance/fees | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| FIN-FEE-03 | Mensualités et échéanciers | FIN | /school/finance/fees | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| FIN-FEE-04 | Bourses et remises | FIN | /school/finance/fees | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-FEE-05 | Règles de fratrie | FIN | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| FIN-INV-01 | Factures par élève | FIN | /school/finance/invoices | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| FIN-INV-02 | Avoirs et corrections | FIN | /school/finance/invoices | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-INV-03 | Échéanciers | FIN | /school/finance/invoices | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-INV-04 | Documents et reçus | FIN | /school/finance/invoices | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| FIN-PAY-01 | Espèces et chèques | FIN | /school/finance/payments | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| FIN-PAY-02 | Virements | FIN | /school/finance/payments | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-PAY-03 | Paiement en ligne | FIN | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| FIN-PAY-04 | Affectation des règlements | FIN | /school/finance/payments | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| FIN-PAY-05 | Annulations et remboursements | FIN | /school/finance/payments | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| FIN-DUN-01 | Suivi des soldes | FIN | /school/finance | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| FIN-DUN-02 | Relances configurables | FIN | /school/finance | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-DUN-03 | Plans d'apurement | FIN | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| FIN-DUN-04 | Litiges et régularisations | FIN | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| FIN-CSH-01 | Ouverture et clôture de caisse | FIN | /school/finance/cash | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-CSH-02 | Petites dépenses | FIN | /school/finance/cash | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-CSH-03 | Rapprochements | FIN | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| FIN-CSH-04 | Justificatifs | FIN | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| FIN-ACC-01 | Plan comptable localisé | FIN | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| FIN-ACC-02 | Journaux comptables | FIN | /school/finance/accounting | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-ACC-03 | Écritures et clôtures | FIN | /school/finance/accounting | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-ACC-04 | Bilans et états | FIN | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| FIN-ACC-05 | Exports expert-comptable | FIN | /school/finance/accounting | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-BUD-01 | Budgets et enveloppes | FIN | /school/finance/budgets | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-BUD-02 | Demandes d'achat | FIN | /school/finance/budgets | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-BUD-03 | Fournisseurs et commandes | FIN | /school/finance/budgets | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| FIN-BUD-04 | Validation des dépenses | FIN | /school/finance/budgets | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| COM-PRT-01 | Tableau de bord enfants | COM | /portal/parent | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| COM-PRT-02 | Suivi scolaire | COM | /portal/parent | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| COM-PRT-03 | Factures et paiements | COM | /portal/parent | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| COM-PRT-04 | Autorisations parentales | COM | /portal/parent | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| COM-SPO-01 | Emploi du temps | COM | /portal/student | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| COM-SPO-02 | Devoirs et ressources | COM | /portal/student | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| COM-SPO-03 | Résultats publiés | COM | /portal/student | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| COM-SPO-04 | Demandes autorisées | COM | /portal/student | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| COM-TPO-01 | Classes attribuées | COM | /portal/teacher | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| COM-TPO-02 | Appel et notes | COM | /portal/teacher | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| COM-TPO-03 | Devoirs et contenus | COM | /portal/teacher | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| COM-TPO-04 | Communication autorisée | COM | /portal/teacher | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| COM-MSG-01 | Conversations internes | COM | /school/communication | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| COM-MSG-02 | Échanges parents-école | COM | /school/communication | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| COM-MSG-03 | Modération et signalement | COM | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| COM-MSG-04 | Pièces jointes | COM | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| COM-NTF-01 | E-mails transactionnels | COM | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| COM-NTF-02 | SMS | COM | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| COM-NTF-03 | Notifications push | COM | /school/communication | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| COM-NTF-04 | Préférences et consentements | COM | /school/communication | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| COM-NTF-05 | Journal d'envoi | COM | /school/communication | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| COM-CAL-01 | Calendrier scolaire | COM | /school/communication | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| COM-CAL-02 | Réunions parents-enseignants | COM | /school/communication | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| COM-CAL-03 | Sorties et événements | COM | /school/logistics/activities | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| COM-CAL-04 | Inscriptions aux événements | COM | /school/logistics/activities | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| COM-SRV-01 | Questionnaires | COM | /school/communication | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| COM-SRV-02 | Campagnes et ciblage | COM | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| COM-SRV-03 | Résultats agrégés | COM | /school/communication | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| COM-SRV-04 | Anonymisation | COM | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| LOG-CAN-01 | Menus et régimes | LOG | /school/logistics/canteen | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| LOG-CAN-02 | Réservations de repas | LOG | /school/logistics/canteen | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| LOG-CAN-03 | Pointage de consommation | LOG | /school/logistics/canteen | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| LOG-CAN-04 | Facturation cantine | LOG | /school/logistics/canteen | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| LOG-TRN-01 | Lignes et arrêts | LOG | /school/logistics/transport | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| LOG-TRN-02 | Affectation élèves | LOG | /school/logistics/transport | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| LOG-TRN-03 | Chauffeurs et véhicules | LOG | /school/logistics/transport | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| LOG-TRN-04 | Pointage montée-descente | LOG | /school/logistics/transport | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| LOG-TRN-05 | Incidents de trajet | LOG | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| LOG-LIB-01 | Catalogue et exemplaires | LOG | /school/logistics/library | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| LOG-LIB-02 | Prêts et retours | LOG | /school/logistics/library | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| LOG-LIB-03 | Codes-barres | LOG | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| LOG-LIB-04 | Réservations et relances | LOG | /school/logistics/library | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| LOG-HLT-01 | Contacts d'urgence | LOG | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| LOG-HLT-02 | Passages et soins | LOG | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| LOG-HLT-03 | Plans d'accueil individualisés | LOG | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| LOG-HLT-04 | Stock de médicaments | LOG | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| LOG-HLT-05 | Habilitations sanitaires | LOG | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| LOG-ACT-01 | Clubs et ateliers | LOG | /school/logistics/activities | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| LOG-ACT-02 | Garderie et étude surveillée | LOG | /school/logistics/activities | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| LOG-ACT-03 | Inscriptions et présences | LOG | /school/logistics/activities | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| LOG-ACT-04 | Tarifs des activités | LOG | /school/logistics/activities | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| LOG-AST-01 | Matériel et mobilier | LOG | /school/logistics/facilities | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| LOG-AST-02 | Affectation des actifs | LOG | /school/logistics/facilities | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| LOG-AST-03 | Maintenance et réparations | LOG | /school/logistics/facilities | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| LOG-AST-04 | Amortissements et sorties | LOG | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| LOG-FAC-01 | Salles et réservations | LOG | /school/logistics/facilities | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| LOG-FAC-02 | Maintenance bâtiments | LOG | /school/logistics/facilities | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| LOG-FAC-03 | Incidents de sécurité | LOG | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| LOG-FAC-04 | Visiteurs et accès physiques | LOG | /school/logistics/facilities | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| HR-EMP-01 | Identité et pièces RH | HR | /school/hr | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| HR-EMP-02 | Contrats et avenants | HR | /school/hr | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| HR-EMP-03 | Qualifications | HR | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| HR-EMP-04 | Historique professionnel | HR | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| HR-WRK-01 | Plannings et heures | HR | /school/hr | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| HR-WRK-02 | Congés et absences | HR | /school/hr | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| HR-WRK-03 | Remplacements | HR | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| HR-WRK-04 | Heures supplémentaires | HR | /school/hr | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| HR-PAYR-01 | Éléments variables | HR | /school/hr | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| HR-PAYR-02 | Calcul de paie localisé | HR | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| HR-PAYR-03 | Bulletins de salaire | HR | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| HR-PAYR-04 | Exports déclaratifs | HR | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| HR-HRD-01 | Recrutement | HR | /school/hr | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| HR-HRD-02 | Entretiens et évaluations | HR | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| HR-HRD-03 | Formation continue | HR | /school/hr | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| HR-HRD-04 | Suivi des habilitations | HR | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| PIL-DAS-01 | Effectifs et admissions | PIL | /school/dashboard | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PIL-DAS-02 | Réussite et résultats | PIL | /school/dashboard | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PIL-DAS-03 | Absentéisme | PIL | /school/dashboard | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PIL-DAS-04 | Indicateurs financiers | PIL | /school/dashboard | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| PIL-DAS-05 | Indicateurs RH | PIL | /school/dashboard | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-REP-01 | Rapports personnalisés | PIL | /school/reports | route absente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-REP-02 | Exports CSV et Excel | PIL | /school/massar | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| PIL-REP-03 | Rapports PDF | PIL | /school/reports | route absente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-REP-04 | Planification de diffusion | PIL | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| PIL-OBJ-01 | Objectifs par service | PIL | /school/reports | route absente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-OBJ-02 | Plans d'action | PIL | /school/tasks | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-OBJ-03 | Contrôles qualité | PIL | /school/reports | route absente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-OBJ-04 | Enquêtes de satisfaction | PIL | /school/communication | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-RSK-01 | Registre des risques | PIL | /school/reports | route absente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-RSK-02 | Incidents et signalements | PIL | /school/reports | route absente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-RSK-03 | Actions correctives | PIL | /school/tasks | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| PIL-RSK-04 | Suivi réglementaire par pays | PIL | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| DOC-DMS-01 | Modèles et attestations | DOC | /school/documents | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| DOC-DMS-02 | Génération PDF | DOC | /school/documents | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| DOC-DMS-03 | Archivage et versionnage | DOC | /school/documents | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| DOC-DMS-04 | Signatures et validations | DOC | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| DOC-MSS-01 | Import élèves Excel | DOC | /school/massar | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| DOC-MSS-02 | Export notes Excel | DOC | /school/massar | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| DOC-MSS-03 | Contrôle et rapprochement | DOC | /school/massar | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| DOC-MSS-04 | Historique des imports | DOC | /school/massar | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| DOC-API-01 | API autorisées | DOC | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| DOC-API-02 | Webhooks | DOC | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| DOC-API-03 | Connecteurs paiement | DOC | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| DOC-API-04 | Connecteurs SMS et e-mail | DOC | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| DOC-API-05 | Journal d'intégration | DOC | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| DOC-MIG-01 | Modèles d'import | DOC | /school/massar | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| DOC-MIG-02 | Prévisualisation et validation | DOC | /school/massar | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| DOC-MIG-03 | Déduplication | DOC | /school/massar | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| DOC-MIG-04 | Rejets et corrections | DOC | /school/massar | route présente | visible (menu landing) | IMPLEMENTE NON TESTE | PARTIAL | Aucune session authentifiée de recette disponible |
| SEC-IAM-01 | Authentification | SEC | /auth/login | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| SEC-IAM-02 | Rôles par établissement | SEC | /school/governance/org | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| SEC-IAM-03 | Permissions granulaires | SEC | /school/governance/permissions | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| SEC-IAM-04 | Accès multi-écoles | SEC | /select-context | route absente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| SEC-IAM-05 | Sessions et révocation | SEC | /school/governance/audit | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| SEC-AUD-01 | Journal des actions | SEC | /school/governance/audit | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| SEC-AUD-02 | Historique des validations | SEC | /school/governance/audit | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| SEC-AUD-03 | Exports d'audit | SEC | /school/governance/audit | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| SEC-AUD-04 | Alertes de sécurité | SEC | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| SEC-PRV-01 | Classification des données | SEC | — | sans route | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| SEC-PRV-02 | Consentements et finalités | SEC | /school/students | route présente | visible (menu landing) | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| SEC-PRV-03 | Rétention et suppression | SEC | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| SEC-PRV-04 | Droits des personnes | SEC | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| SEC-PRV-05 | Accès aux données sensibles | SEC | /school/governance/permissions | route présente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Validation métier E2E non prouvée |
| SEC-BCP-01 | Sauvegardes | SEC | /school/settings/backup | route absente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| SEC-BCP-02 | Restauration testée | SEC | /school/settings/backup | route absente | non observée en landing | INTERFACE UNIQUEMENT | PARTIAL | Fonctionnalité partielle ou interface sans couverture complète |
| SEC-BCP-03 | Disponibilité et incidents | SEC | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
| SEC-BCP-04 | Plan de continuité | SEC | — | sans route | non observée en landing | NON IMPLEMENTE | MISSING | Sous-module sans implémentation vérifiée |
