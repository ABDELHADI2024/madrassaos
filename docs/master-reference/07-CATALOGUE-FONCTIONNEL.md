# MADRASSAOS — Catalogue fonctionnel maître (REF-005-A)

Source code figée : 5d7b64ca2335783ccb6a86538803104a47a1b38b. Publication documentaire uniquement. Catalogue canonique : packages/types/src/catalog.ts ; documentation : docs/CATALOGUE_FONCTIONNEL.md ; historique : reports/MISSION-GLOBALE-SMS-PRO/14-MATRICE-244-SOUSMODULES.md.

## Réconciliation

| Pôle | Modules réels | Sous-modules TS | Historique | Documentation |
|---|---:|---:|---:|---:|
| GOV | 6 | 26 | 26 | 26 |
| PED | 13 | 60 | 60 | 58 |
| FIN | 7 | 31 | 31 | 31 |
| COM | 7 | 29 | 29 | 29 |
| LOG | 7 | 30 | 30 | 30 |
| HR | 4 | 16 | 16 | 16 |
| PIL | 4 | 17 | 17 | 17 |
| DOC | 4 | 17 | 17 | 17 |
| SEC | 4 | 18 | 18 | 18 |

Décision : PED 60 et total 244 ; documentation et commentaire MODULES PED 58 obsolètes (somme documentation 242). Aucun identifiant ajouté ou supprimé. 0 écarts entre compteurs module et lignes réelles. Statuts TS : {"implemented":108,"partial":75,"planned":61} ; historique : {"PARTIAL":100,"CODE_VERIFIED":83,"NOT_IMPLEMENTED":61}. Les statuts historiques CODE_VERIFIED dérivent de présence de route, pas d'une recette ; ne pas assimiler à PASS.

## Interrupteurs et LOTS

- M01 : Élèves & familles ; dépendances aucune
- M02 : Admissions & inscriptions ; dépendances 'M01'
- M03 : Pédagogie & notes ; dépendances 'M01', 'M02'
- M04 : Présences & vie scolaire ; dépendances 'M01'
- M05 : Paiement ; dépendances 'M01', 'M02'
- M06 : Communication ; dépendances 'M01'
- M07 : Transport ; dépendances 'M01'
- M08 : Cantine ; dépendances 'M01'
- M09 : Bibliothèque ; dépendances 'M01'
- M10 : Activités ; dépendances 'M01'
- M11 : Import/Export Massar ; dépendances 'M01', 'M02'
- M12 : Ressources humaines ; dépendances aucune
- M13 : Documents & attestations ; dépendances 'M01'
- M14 : Portails parents / élèves ; dépendances 'M01', 'M06'

| Module | Libellé | Sous-modules | Switches directs | LOTS métier proposés |
|---|---|---:|---|---|
| GOV-ORG | Organigramme et fonctions | 4 | aucun | 03,06 |
| GOV-NOM | Nominations et délégations | 4 | aucun | 03,06 |
| GOV-APR | Autorisations et validations | 5 | aucun | 03,06 |
| GOV-EST | Structure établissement | 5 | aucun | 06,14 |
| GOV-GRP | Gouvernance de groupe | 4 | aucun | 04,05 |
| GOV-TSK | Tâches et processus | 4 | aucun | 03,06 |
| PED-ADM | Admissions et inscriptions | 5 | M02 | 06,07 |
| PED-STU | Élèves et familles | 6 | M01 | 06,07 |
| PED-CLS | Classes et scolarité | 5 | M01, M02 | 06,07 |
| PED-CUR | Programmes et matières | 4 | M03 | 06,07 |
| PED-TIM | Emplois du temps | 5 | M03 | 06,07 |
| PED-ATT | Présences et retards | 4 | M04 | 06,07 |
| PED-HOM | Cahier de texte et devoirs | 4 | M03 | 06,07 |
| PED-GRD | Notes et bulletins | 5 | M03 | 06,07 |
| PED-CMP | Compétences | 4 | M03 | 06,07 |
| PED-EXM | Examens | 5 | M03 | 06,07 |
| PED-LMS | Apprentissage numérique | 5 | M03 | 06,07 |
| PED-DIS | Discipline et valorisation | 4 | M04 | 06,07 |
| PED-ORI | Orientation et accompagnement | 4 | M04 | 06,07 |
| FIN-FEE | Tarifs et frais | 5 | M05 | 08 |
| FIN-INV | Facturation scolaire | 4 | M05 | 08 |
| FIN-PAY | Encaissements | 5 | M05 | 08 |
| FIN-DUN | Impayés et relances | 4 | M05 | 08 |
| FIN-CSH | Caisse et trésorerie | 4 | M05 | 08 |
| FIN-ACC | Comptabilité générale | 5 | M05 | 08 |
| FIN-BUD | Budgets et achats | 4 | M05 | 08 |
| COM-PRT | Portail parents | 4 | M14 | 09,15 |
| COM-SPO | Portail élèves | 4 | M14 | 10,15 |
| COM-TPO | Portail enseignants | 4 | M03, M06 | 10,15 |
| COM-MSG | Messagerie | 4 | M06 | 09,10,11 |
| COM-NTF | Notifications multicanales | 5 | M06 | 09,10,11 |
| COM-CAL | Agenda et événements | 4 | M06 | 09,10,11 |
| COM-SRV | Enquêtes et sondages | 4 | M06 | 09,10,11 |
| LOG-CAN | Cantine | 4 | M08 | 12 |
| LOG-TRN | Transport scolaire | 5 | M07 | 12 |
| LOG-LIB | Bibliothèque et CDI | 4 | M09 | 12 |
| LOG-HLT | Infirmerie et santé | 5 | M04 | 12 |
| LOG-ACT | Activités et garderie | 4 | M10 | 12 |
| LOG-AST | Inventaire et équipements | 4 | aucun | 12 |
| LOG-FAC | Locaux et sécurité physique | 4 | aucun | 12 |
| HR-EMP | Dossiers du personnel | 4 | M12 | 12 |
| HR-WRK | Temps et absences | 4 | M12 | 12 |
| HR-PAYR | Paie | 4 | M12 | 12 |
| HR-HRD | Développement RH | 4 | M12 | 12 |
| PIL-DAS | Tableaux de bord | 5 | aucun | 06 |
| PIL-REP | Rapports et exports | 4 | M13 | 06 |
| PIL-OBJ | Objectifs et qualité | 4 | aucun | 06 |
| PIL-RSK | Risques et conformité | 4 | aucun | 06 |
| DOC-DMS | Gestion documentaire | 4 | M13 | 13 |
| DOC-MSS | Échanges Massar | 4 | M11 | 13 |
| DOC-API | Connecteurs et API | 5 | aucun | 13 |
| DOC-MIG | Import et migration | 4 | M11 | 13 |
| SEC-IAM | Identités et accès | 5 | aucun | 02,03,16 |
| SEC-AUD | Audit et preuves | 4 | aucun | 02,03,16 |
| SEC-PRV | Confidentialité | 5 | aucun | 02,03,16 |
| SEC-BCP | Continuité et sauvegardes | 4 | aucun | 02,03,16 |

LOT01 référentiel et LOT16 recette transversaux à tous ; LOT02 sécurité, LOT03 permissions, LOT14 design et LOT15 mobile transversaux selon exposition ; LOT04 plateforme SaaS, LOT05 groupe, LOT06 administration, LOT07 pédagogie, LOT08 finance, LOT09 parent, LOT10 enseignant/élève, LOT11 communication, LOT12 RH/logistique, LOT13 documents/intégrations. Aucun switch direct ne signifie pas accès libre ; vérifier abonnement, dépendances et permissions séparément. Correspondance LOT proposée, non issue du TS.

## Inventaire réconcilié (244)

| ID | Libellé | Statut TS | Route déclarée | Historique | LOTS métier |
|---|---|---|---|---|---|
| GOV-ORG-01 | Postes et services | implemented | /school/governance/org | PARTIAL | 03,06 |
| GOV-ORG-02 | Cumul de fonctions | implemented | /school/governance/org | PARTIAL | 03,06 |
| GOV-ORG-03 | Affectations et rattachements | implemented | /school/governance/org | PARTIAL | 03,06 |
| GOV-ORG-04 | Historique organisationnel | implemented | /school/governance/audit | PARTIAL | 03,06 |
| GOV-NOM-01 | Nomination des responsables | implemented | /school/governance/delegations | CODE_VERIFIED | 03,06 |
| GOV-NOM-02 | Délégations temporaires | implemented | /school/governance/delegations | CODE_VERIFIED | 03,06 |
| GOV-NOM-03 | Révocation et expiration | implemented | /school/governance/delegations | CODE_VERIFIED | 03,06 |
| GOV-NOM-04 | Suppléances | partial | /school/governance/delegations | PARTIAL | 03,06 |
| GOV-APR-01 | Catalogue des permissions | implemented | /school/governance/permissions | PARTIAL | 03,06 |
| GOV-APR-02 | Politiques d'approbation | implemented | /school/governance/approvals | CODE_VERIFIED | 03,06 |
| GOV-APR-03 | Séparation des tâches | implemented | /school/governance/approvals | CODE_VERIFIED | 03,06 |
| GOV-APR-04 | Seuils et exceptions | partial | /school/governance/approvals | PARTIAL | 03,06 |
| GOV-APR-05 | Demandes en attente | implemented | /school/governance/approvals | CODE_VERIFIED | 03,06 |
| GOV-EST-01 | Fiche école et identité visuelle | implemented | /school/settings/branding | CODE_VERIFIED | 06,14 |
| GOV-EST-02 | Sites et bâtiments | partial | /school/logistics/facilities | PARTIAL | 06,14 |
| GOV-EST-03 | Cycles et niveaux | implemented | /school/academics/years | CODE_VERIFIED | 06,14 |
| GOV-EST-04 | Calendrier et années scolaires | implemented | /school/academics/years | CODE_VERIFIED | 06,14 |
| GOV-EST-05 | Assistant de rentrée | implemented | /school/academics/rollover | PARTIAL | 06,14 |
| GOV-GRP-01 | Établissements du groupe | implemented | /group | CODE_VERIFIED | 04,05 |
| GOV-GRP-02 | Politiques communes | partial | /group/policies | PARTIAL | 04,05 |
| GOV-GRP-03 | Autonomie locale | partial | /group/policies | PARTIAL | 04,05 |
| GOV-GRP-04 | Validations inter-établissements | planned | — | NOT_IMPLEMENTED | 04,05 |
| GOV-TSK-01 | Tâches manuelles et automatiques | implemented | /school/tasks | PARTIAL | 03,06 |
| GOV-TSK-02 | Échéances et escalades | partial | /school/tasks | PARTIAL | 03,06 |
| GOV-TSK-03 | Workflows configurables | planned | — | NOT_IMPLEMENTED | 03,06 |
| GOV-TSK-04 | Notifications de responsabilité | partial | /school/communication | PARTIAL | 03,06 |
| PED-ADM-01 | Formulaires de candidature | implemented | /school/admissions | CODE_VERIFIED | 06,07 |
| PED-ADM-02 | Pièces et dossiers | implemented | /school/admissions | CODE_VERIFIED | 06,07 |
| PED-ADM-03 | Listes d'attente | partial | /school/admissions | PARTIAL | 06,07 |
| PED-ADM-04 | Décisions d'admission | implemented | /school/admissions | CODE_VERIFIED | 06,07 |
| PED-ADM-05 | Réinscriptions | implemented | /school/academics/rollover | PARTIAL | 06,07 |
| PED-STU-01 | Dossier élève | implemented | /school/students | PARTIAL | 06,07 |
| PED-STU-02 | Responsables légaux | implemented | /school/students | PARTIAL | 06,07 |
| PED-STU-03 | Contacts et autorisations de sortie | implemented | /school/students | PARTIAL | 06,07 |
| PED-STU-04 | Relations fratrie | implemented | /school/students | PARTIAL | 06,07 |
| PED-STU-05 | Transferts sécurisés | planned | — | NOT_IMPLEMENTED | 06,07 |
| PED-STU-06 | Consentements | implemented | /school/students | PARTIAL | 06,07 |
| PED-CLS-01 | Niveaux et filières | implemented | /school/academics/classes | CODE_VERIFIED | 06,07 |
| PED-CLS-02 | Classes et groupes | implemented | /school/academics/classes | CODE_VERIFIED | 06,07 |
| PED-CLS-03 | Affectation des élèves | implemented | /school/academics/classes | CODE_VERIFIED | 06,07 |
| PED-CLS-04 | Passage et redoublement | implemented | /school/academics/rollover | PARTIAL | 06,07 |
| PED-CLS-05 | Changement de classe | implemented | /school/academics/classes | CODE_VERIFIED | 06,07 |
| PED-CUR-01 | Référentiels par pays | planned | — | NOT_IMPLEMENTED | 06,07 |
| PED-CUR-02 | Matières et coefficients | implemented | /school/academics/subjects | CODE_VERIFIED | 06,07 |
| PED-CUR-03 | Progressions pédagogiques | partial | /school/academics/programs | PARTIAL | 06,07 |
| PED-CUR-04 | Objectifs d'apprentissage | partial | /school/academics/programs | PARTIAL | 06,07 |
| PED-TIM-01 | Créneaux et calendriers | implemented | /school/academics/timetable | CODE_VERIFIED | 06,07 |
| PED-TIM-02 | Salles et ressources | implemented | /school/academics/timetable | CODE_VERIFIED | 06,07 |
| PED-TIM-03 | Disponibilités enseignants | partial | /school/academics/timetable | PARTIAL | 06,07 |
| PED-TIM-04 | Génération sans conflits | implemented | /school/academics/timetable | CODE_VERIFIED | 06,07 |
| PED-TIM-05 | Remplacements ponctuels | planned | — | NOT_IMPLEMENTED | 06,07 |
| PED-ATT-01 | Appel enseignant | implemented | /school/attendance | CODE_VERIFIED | 06,07 |
| PED-ATT-02 | Absences et retards | implemented | /school/attendance | CODE_VERIFIED | 06,07 |
| PED-ATT-03 | Justificatifs parents | implemented | /school/attendance | CODE_VERIFIED | 06,07 |
| PED-ATT-04 | Alertes et suivi | partial | /school/attendance | PARTIAL | 06,07 |
| PED-HOM-01 | Leçons du jour | implemented | /school/homework | CODE_VERIFIED | 06,07 |
| PED-HOM-02 | Devoirs et échéances | implemented | /school/homework | CODE_VERIFIED | 06,07 |
| PED-HOM-03 | Pièces jointes | partial | /school/homework | PARTIAL | 06,07 |
| PED-HOM-04 | Suivi des rendus | implemented | /school/homework | CODE_VERIFIED | 06,07 |
| PED-GRD-01 | Évaluations chiffrées | implemented | /school/grades | CODE_VERIFIED | 06,07 |
| PED-GRD-02 | Coefficients et moyennes | implemented | /school/grades | CODE_VERIFIED | 06,07 |
| PED-GRD-03 | Appréciations | implemented | /school/grades | CODE_VERIFIED | 06,07 |
| PED-GRD-04 | Validation des résultats | implemented | /school/grades/bulletins | PARTIAL | 06,07 |
| PED-GRD-05 | Publication et PDF | implemented | /school/grades/bulletins | PARTIAL | 06,07 |
| PED-CMP-01 | Référentiel de compétences | partial | /school/academics/competencies | PARTIAL | 06,07 |
| PED-CMP-02 | Grilles d'évaluation | partial | /school/academics/competencies | PARTIAL | 06,07 |
| PED-CMP-03 | Progression individuelle | partial | /school/academics/competencies | PARTIAL | 06,07 |
| PED-CMP-04 | Bilans sans notes | partial | /school/academics/competencies | PARTIAL | 06,07 |
| PED-EXM-01 | Calendrier des épreuves | partial | /school/academics/exams | PARTIAL | 06,07 |
| PED-EXM-02 | Convocations | planned | — | NOT_IMPLEMENTED | 06,07 |
| PED-EXM-03 | Placement en salle | planned | — | NOT_IMPLEMENTED | 06,07 |
| PED-EXM-04 | Anonymat des copies | planned | — | NOT_IMPLEMENTED | 06,07 |
| PED-EXM-05 | Résultats et procès-verbaux | planned | — | NOT_IMPLEMENTED | 06,07 |
| PED-LMS-01 | Ressources et vidéos | planned | — | NOT_IMPLEMENTED | 06,07 |
| PED-LMS-02 | Quiz et exercices | partial | /school/homework | PARTIAL | 06,07 |
| PED-LMS-03 | Dépôt de travaux | implemented | /school/homework | CODE_VERIFIED | 06,07 |
| PED-LMS-04 | Correction et feedback | implemented | /school/homework | CODE_VERIFIED | 06,07 |
| PED-LMS-05 | Suivi d'apprentissage | partial | /school/homework | PARTIAL | 06,07 |
| PED-DIS-01 | Incidents et avertissements | partial | /school/attendance | PARTIAL | 06,07 |
| PED-DIS-02 | Sanctions et recours | planned | — | NOT_IMPLEMENTED | 06,07 |
| PED-DIS-03 | Récompenses et distinctions | planned | — | NOT_IMPLEMENTED | 06,07 |
| PED-DIS-04 | Suivi éducatif | planned | — | NOT_IMPLEMENTED | 06,07 |
| PED-ORI-01 | Entretiens et conseils | planned | — | NOT_IMPLEMENTED | 06,07 |
| PED-ORI-02 | Parcours d'orientation | planned | — | NOT_IMPLEMENTED | 06,07 |
| PED-ORI-03 | Accompagnement individualisé | planned | — | NOT_IMPLEMENTED | 06,07 |
| PED-ORI-04 | Suivi des décisions | planned | — | NOT_IMPLEMENTED | 06,07 |
| FIN-FEE-01 | Grilles tarifaires | implemented | /school/finance/fees | CODE_VERIFIED | 08 |
| FIN-FEE-02 | Frais d'inscription | implemented | /school/finance/fees | CODE_VERIFIED | 08 |
| FIN-FEE-03 | Mensualités et échéanciers | implemented | /school/finance/fees | CODE_VERIFIED | 08 |
| FIN-FEE-04 | Bourses et remises | partial | /school/finance/fees | PARTIAL | 08 |
| FIN-FEE-05 | Règles de fratrie | planned | — | NOT_IMPLEMENTED | 08 |
| FIN-INV-01 | Factures par élève | implemented | /school/finance/invoices | CODE_VERIFIED | 08 |
| FIN-INV-02 | Avoirs et corrections | partial | /school/finance/invoices | PARTIAL | 08 |
| FIN-INV-03 | Échéanciers | partial | /school/finance/invoices | PARTIAL | 08 |
| FIN-INV-04 | Documents et reçus | implemented | /school/finance/invoices | CODE_VERIFIED | 08 |
| FIN-PAY-01 | Espèces et chèques | implemented | /school/finance/payments | CODE_VERIFIED | 08 |
| FIN-PAY-02 | Virements | partial | /school/finance/payments | PARTIAL | 08 |
| FIN-PAY-03 | Paiement en ligne | planned | — | NOT_IMPLEMENTED | 08 |
| FIN-PAY-04 | Affectation des règlements | implemented | /school/finance/payments | CODE_VERIFIED | 08 |
| FIN-PAY-05 | Annulations et remboursements | implemented | /school/finance/payments | CODE_VERIFIED | 08 |
| FIN-DUN-01 | Suivi des soldes | implemented | /school/finance | CODE_VERIFIED | 08 |
| FIN-DUN-02 | Relances configurables | partial | /school/finance | PARTIAL | 08 |
| FIN-DUN-03 | Plans d'apurement | planned | — | NOT_IMPLEMENTED | 08 |
| FIN-DUN-04 | Litiges et régularisations | planned | — | NOT_IMPLEMENTED | 08 |
| FIN-CSH-01 | Ouverture et clôture de caisse | partial | /school/finance/cash | PARTIAL | 08 |
| FIN-CSH-02 | Petites dépenses | partial | /school/finance/cash | PARTIAL | 08 |
| FIN-CSH-03 | Rapprochements | planned | — | NOT_IMPLEMENTED | 08 |
| FIN-CSH-04 | Justificatifs | planned | — | NOT_IMPLEMENTED | 08 |
| FIN-ACC-01 | Plan comptable localisé | planned | — | NOT_IMPLEMENTED | 08 |
| FIN-ACC-02 | Journaux comptables | partial | /school/finance/accounting | PARTIAL | 08 |
| FIN-ACC-03 | Écritures et clôtures | partial | /school/finance/accounting | PARTIAL | 08 |
| FIN-ACC-04 | Bilans et états | planned | — | NOT_IMPLEMENTED | 08 |
| FIN-ACC-05 | Exports expert-comptable | partial | /school/finance/accounting | PARTIAL | 08 |
| FIN-BUD-01 | Budgets et enveloppes | partial | /school/finance/budgets | PARTIAL | 08 |
| FIN-BUD-02 | Demandes d'achat | partial | /school/finance/budgets | PARTIAL | 08 |
| FIN-BUD-03 | Fournisseurs et commandes | partial | /school/finance/budgets | PARTIAL | 08 |
| FIN-BUD-04 | Validation des dépenses | partial | /school/finance/budgets | PARTIAL | 08 |
| COM-PRT-01 | Tableau de bord enfants | implemented | /portal/parent | CODE_VERIFIED | 09,15 |
| COM-PRT-02 | Suivi scolaire | implemented | /portal/parent | CODE_VERIFIED | 09,15 |
| COM-PRT-03 | Factures et paiements | implemented | /portal/parent | CODE_VERIFIED | 09,15 |
| COM-PRT-04 | Autorisations parentales | implemented | /portal/parent | CODE_VERIFIED | 09,15 |
| COM-SPO-01 | Emploi du temps | implemented | /portal/student | CODE_VERIFIED | 10,15 |
| COM-SPO-02 | Devoirs et ressources | implemented | /portal/student | CODE_VERIFIED | 10,15 |
| COM-SPO-03 | Résultats publiés | implemented | /portal/student | CODE_VERIFIED | 10,15 |
| COM-SPO-04 | Demandes autorisées | partial | /portal/student | PARTIAL | 10,15 |
| COM-TPO-01 | Classes attribuées | implemented | /portal/teacher | CODE_VERIFIED | 10,15 |
| COM-TPO-02 | Appel et notes | implemented | /portal/teacher | CODE_VERIFIED | 10,15 |
| COM-TPO-03 | Devoirs et contenus | implemented | /portal/teacher | CODE_VERIFIED | 10,15 |
| COM-TPO-04 | Communication autorisée | implemented | /portal/teacher | CODE_VERIFIED | 10,15 |
| COM-MSG-01 | Conversations internes | implemented | /school/communication | CODE_VERIFIED | 09,10,11 |
| COM-MSG-02 | Échanges parents-école | implemented | /school/communication | CODE_VERIFIED | 09,10,11 |
| COM-MSG-03 | Modération et signalement | planned | — | NOT_IMPLEMENTED | 09,10,11 |
| COM-MSG-04 | Pièces jointes | planned | — | NOT_IMPLEMENTED | 09,10,11 |
| COM-NTF-01 | E-mails transactionnels | planned | — | NOT_IMPLEMENTED | 09,10,11 |
| COM-NTF-02 | SMS | planned | — | NOT_IMPLEMENTED | 09,10,11 |
| COM-NTF-03 | Notifications push | partial | /school/communication | PARTIAL | 09,10,11 |
| COM-NTF-04 | Préférences et consentements | partial | /school/communication | PARTIAL | 09,10,11 |
| COM-NTF-05 | Journal d'envoi | partial | /school/communication | PARTIAL | 09,10,11 |
| COM-CAL-01 | Calendrier scolaire | partial | /school/communication | PARTIAL | 09,10,11 |
| COM-CAL-02 | Réunions parents-enseignants | partial | /school/communication | PARTIAL | 09,10,11 |
| COM-CAL-03 | Sorties et événements | partial | /school/logistics/activities | PARTIAL | 09,10,11 |
| COM-CAL-04 | Inscriptions aux événements | partial | /school/logistics/activities | PARTIAL | 09,10,11 |
| COM-SRV-01 | Questionnaires | partial | /school/communication | PARTIAL | 09,10,11 |
| COM-SRV-02 | Campagnes et ciblage | planned | — | NOT_IMPLEMENTED | 09,10,11 |
| COM-SRV-03 | Résultats agrégés | partial | /school/communication | PARTIAL | 09,10,11 |
| COM-SRV-04 | Anonymisation | planned | — | NOT_IMPLEMENTED | 09,10,11 |
| LOG-CAN-01 | Menus et régimes | implemented | /school/logistics/canteen | CODE_VERIFIED | 12 |
| LOG-CAN-02 | Réservations de repas | implemented | /school/logistics/canteen | CODE_VERIFIED | 12 |
| LOG-CAN-03 | Pointage de consommation | implemented | /school/logistics/canteen | CODE_VERIFIED | 12 |
| LOG-CAN-04 | Facturation cantine | partial | /school/logistics/canteen | PARTIAL | 12 |
| LOG-TRN-01 | Lignes et arrêts | implemented | /school/logistics/transport | CODE_VERIFIED | 12 |
| LOG-TRN-02 | Affectation élèves | implemented | /school/logistics/transport | CODE_VERIFIED | 12 |
| LOG-TRN-03 | Chauffeurs et véhicules | implemented | /school/logistics/transport | CODE_VERIFIED | 12 |
| LOG-TRN-04 | Pointage montée-descente | implemented | /school/logistics/transport | CODE_VERIFIED | 12 |
| LOG-TRN-05 | Incidents de trajet | planned | — | NOT_IMPLEMENTED | 12 |
| LOG-LIB-01 | Catalogue et exemplaires | implemented | /school/logistics/library | CODE_VERIFIED | 12 |
| LOG-LIB-02 | Prêts et retours | implemented | /school/logistics/library | CODE_VERIFIED | 12 |
| LOG-LIB-03 | Codes-barres | planned | — | NOT_IMPLEMENTED | 12 |
| LOG-LIB-04 | Réservations et relances | partial | /school/logistics/library | PARTIAL | 12 |
| LOG-HLT-01 | Contacts d'urgence | planned | — | NOT_IMPLEMENTED | 12 |
| LOG-HLT-02 | Passages et soins | planned | — | NOT_IMPLEMENTED | 12 |
| LOG-HLT-03 | Plans d'accueil individualisés | planned | — | NOT_IMPLEMENTED | 12 |
| LOG-HLT-04 | Stock de médicaments | planned | — | NOT_IMPLEMENTED | 12 |
| LOG-HLT-05 | Habilitations sanitaires | planned | — | NOT_IMPLEMENTED | 12 |
| LOG-ACT-01 | Clubs et ateliers | implemented | /school/logistics/activities | CODE_VERIFIED | 12 |
| LOG-ACT-02 | Garderie et étude surveillée | implemented | /school/logistics/activities | CODE_VERIFIED | 12 |
| LOG-ACT-03 | Inscriptions et présences | implemented | /school/logistics/activities | CODE_VERIFIED | 12 |
| LOG-ACT-04 | Tarifs des activités | partial | /school/logistics/activities | PARTIAL | 12 |
| LOG-AST-01 | Matériel et mobilier | partial | /school/logistics/facilities | PARTIAL | 12 |
| LOG-AST-02 | Affectation des actifs | partial | /school/logistics/facilities | PARTIAL | 12 |
| LOG-AST-03 | Maintenance et réparations | partial | /school/logistics/facilities | PARTIAL | 12 |
| LOG-AST-04 | Amortissements et sorties | planned | — | NOT_IMPLEMENTED | 12 |
| LOG-FAC-01 | Salles et réservations | implemented | /school/logistics/facilities | PARTIAL | 12 |
| LOG-FAC-02 | Maintenance bâtiments | partial | /school/logistics/facilities | PARTIAL | 12 |
| LOG-FAC-03 | Incidents de sécurité | planned | — | NOT_IMPLEMENTED | 12 |
| LOG-FAC-04 | Visiteurs et accès physiques | partial | /school/logistics/facilities | PARTIAL | 12 |
| HR-EMP-01 | Identité et pièces RH | implemented | /school/hr | CODE_VERIFIED | 12 |
| HR-EMP-02 | Contrats et avenants | partial | /school/hr | PARTIAL | 12 |
| HR-EMP-03 | Qualifications | planned | — | NOT_IMPLEMENTED | 12 |
| HR-EMP-04 | Historique professionnel | planned | — | NOT_IMPLEMENTED | 12 |
| HR-WRK-01 | Plannings et heures | partial | /school/hr | PARTIAL | 12 |
| HR-WRK-02 | Congés et absences | partial | /school/hr | PARTIAL | 12 |
| HR-WRK-03 | Remplacements | planned | — | NOT_IMPLEMENTED | 12 |
| HR-WRK-04 | Heures supplémentaires | partial | /school/hr | PARTIAL | 12 |
| HR-PAYR-01 | Éléments variables | partial | /school/hr | PARTIAL | 12 |
| HR-PAYR-02 | Calcul de paie localisé | planned | — | NOT_IMPLEMENTED | 12 |
| HR-PAYR-03 | Bulletins de salaire | planned | — | NOT_IMPLEMENTED | 12 |
| HR-PAYR-04 | Exports déclaratifs | planned | — | NOT_IMPLEMENTED | 12 |
| HR-HRD-01 | Recrutement | partial | /school/hr | PARTIAL | 12 |
| HR-HRD-02 | Entretiens et évaluations | planned | — | NOT_IMPLEMENTED | 12 |
| HR-HRD-03 | Formation continue | partial | /school/hr | PARTIAL | 12 |
| HR-HRD-04 | Suivi des habilitations | planned | — | NOT_IMPLEMENTED | 12 |
| PIL-DAS-01 | Effectifs et admissions | implemented | /school/dashboard | CODE_VERIFIED | 06 |
| PIL-DAS-02 | Réussite et résultats | implemented | /school/dashboard | CODE_VERIFIED | 06 |
| PIL-DAS-03 | Absentéisme | implemented | /school/dashboard | CODE_VERIFIED | 06 |
| PIL-DAS-04 | Indicateurs financiers | implemented | /school/dashboard | CODE_VERIFIED | 06 |
| PIL-DAS-05 | Indicateurs RH | partial | /school/dashboard | PARTIAL | 06 |
| PIL-REP-01 | Rapports personnalisés | partial | /school/reports | PARTIAL | 06 |
| PIL-REP-02 | Exports CSV et Excel | implemented | /school/massar | CODE_VERIFIED | 06 |
| PIL-REP-03 | Rapports PDF | partial | /school/reports | PARTIAL | 06 |
| PIL-REP-04 | Planification de diffusion | planned | — | NOT_IMPLEMENTED | 06 |
| PIL-OBJ-01 | Objectifs par service | partial | /school/reports | PARTIAL | 06 |
| PIL-OBJ-02 | Plans d'action | partial | /school/tasks | PARTIAL | 06 |
| PIL-OBJ-03 | Contrôles qualité | partial | /school/reports | PARTIAL | 06 |
| PIL-OBJ-04 | Enquêtes de satisfaction | partial | /school/communication | PARTIAL | 06 |
| PIL-RSK-01 | Registre des risques | partial | /school/reports | PARTIAL | 06 |
| PIL-RSK-02 | Incidents et signalements | partial | /school/reports | PARTIAL | 06 |
| PIL-RSK-03 | Actions correctives | partial | /school/tasks | PARTIAL | 06 |
| PIL-RSK-04 | Suivi réglementaire par pays | planned | — | NOT_IMPLEMENTED | 06 |
| DOC-DMS-01 | Modèles et attestations | implemented | /school/documents | CODE_VERIFIED | 13 |
| DOC-DMS-02 | Génération PDF | partial | /school/documents | PARTIAL | 13 |
| DOC-DMS-03 | Archivage et versionnage | implemented | /school/documents | CODE_VERIFIED | 13 |
| DOC-DMS-04 | Signatures et validations | planned | — | NOT_IMPLEMENTED | 13 |
| DOC-MSS-01 | Import élèves Excel | implemented | /school/massar | CODE_VERIFIED | 13 |
| DOC-MSS-02 | Export notes Excel | implemented | /school/massar | CODE_VERIFIED | 13 |
| DOC-MSS-03 | Contrôle et rapprochement | implemented | /school/massar | CODE_VERIFIED | 13 |
| DOC-MSS-04 | Historique des imports | implemented | /school/massar | CODE_VERIFIED | 13 |
| DOC-API-01 | API autorisées | planned | — | NOT_IMPLEMENTED | 13 |
| DOC-API-02 | Webhooks | planned | — | NOT_IMPLEMENTED | 13 |
| DOC-API-03 | Connecteurs paiement | planned | — | NOT_IMPLEMENTED | 13 |
| DOC-API-04 | Connecteurs SMS et e-mail | planned | — | NOT_IMPLEMENTED | 13 |
| DOC-API-05 | Journal d'intégration | planned | — | NOT_IMPLEMENTED | 13 |
| DOC-MIG-01 | Modèles d'import | implemented | /school/massar | CODE_VERIFIED | 13 |
| DOC-MIG-02 | Prévisualisation et validation | implemented | /school/massar | CODE_VERIFIED | 13 |
| DOC-MIG-03 | Déduplication | implemented | /school/massar | CODE_VERIFIED | 13 |
| DOC-MIG-04 | Rejets et corrections | implemented | /school/massar | CODE_VERIFIED | 13 |
| SEC-IAM-01 | Authentification | implemented | /auth/login | CODE_VERIFIED | 02,03,16 |
| SEC-IAM-02 | Rôles par établissement | implemented | /school/governance/org | PARTIAL | 02,03,16 |
| SEC-IAM-03 | Permissions granulaires | implemented | /school/governance/permissions | PARTIAL | 02,03,16 |
| SEC-IAM-04 | Accès multi-écoles | implemented | /select-context | PARTIAL | 02,03,16 |
| SEC-IAM-05 | Sessions et révocation | implemented | /school/governance/audit | PARTIAL | 02,03,16 |
| SEC-AUD-01 | Journal des actions | implemented | /school/governance/audit | PARTIAL | 02,03,16 |
| SEC-AUD-02 | Historique des validations | implemented | /school/governance/audit | PARTIAL | 02,03,16 |
| SEC-AUD-03 | Exports d'audit | partial | /school/governance/audit | PARTIAL | 02,03,16 |
| SEC-AUD-04 | Alertes de sécurité | planned | — | NOT_IMPLEMENTED | 02,03,16 |
| SEC-PRV-01 | Classification des données | partial | — | PARTIAL | 02,03,16 |
| SEC-PRV-02 | Consentements et finalités | implemented | /school/students | PARTIAL | 02,03,16 |
| SEC-PRV-03 | Rétention et suppression | planned | — | NOT_IMPLEMENTED | 02,03,16 |
| SEC-PRV-04 | Droits des personnes | planned | — | NOT_IMPLEMENTED | 02,03,16 |
| SEC-PRV-05 | Accès aux données sensibles | implemented | /school/governance/permissions | PARTIAL | 02,03,16 |
| SEC-BCP-01 | Sauvegardes | partial | /school/settings/backup | PARTIAL | 02,03,16 |
| SEC-BCP-02 | Restauration testée | partial | /school/settings/backup | PARTIAL | 02,03,16 |
| SEC-BCP-03 | Disponibilité et incidents | planned | — | NOT_IMPLEMENTED | 02,03,16 |
| SEC-BCP-04 | Plan de continuité | planned | — | NOT_IMPLEMENTED | 02,03,16 |

## Méthode d'évaluation B1–B9

Scores indicatifs par preuves : UI 20, logique métier 30, persistance compatible 25, autorisation 15, recette démontrée 10. Chaque dimension peut être partielle ; zéro recette sans preuve. Maquette locale plafonnée à 20, absence à 0 sauf fondation explicitée. Aucun score ne vaut certification. Examiner code, actions, tables/RPC REF003, politiques REF004, rôles, dépendances, uploads, notifications, Web/mobile et tests. Les fiches détaillées sont publiées dans poles-metier/01-Gouvernance.md à 09-Securite.md ; B1 premier, autres en attente. C interconnexions, D écarts, E consolidation.
