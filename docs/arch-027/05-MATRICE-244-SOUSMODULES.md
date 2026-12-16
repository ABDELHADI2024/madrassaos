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
