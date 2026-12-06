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

## REF-005-C — Matrice maîtresse consolidée

Baseline source 5d7b64ca2335783ccb6a86538803104a47a1b38b. Neuf rapports relus, 244 IDs uniques correspondant exactement à A, 244 sommes vérifiées, 56 modules, 9 pôles. Aucun score individuel changé. Moyenne arithmétique à poids égal, non pondérée par effort ou criticité. Les agrégats recalculés prévalent sur les résumés historiques. Les 16 LOTS restent inchangés.

### Sources

| Rapport | Blob SHA |
|---|---|
| [01-Gouvernance](poles-metier/01-Gouvernance.md) | c7169e4d28f44937eec0791cc3bbba8dc7d7b781 |
| [02-Pedagogie](poles-metier/02-Pedagogie.md) | 99b0e12c46dff45011b17bb41dc638c5035fd8f0 |
| [03-Finance](poles-metier/03-Finance.md) | f6e887389b5ae67e91e440987de9f56613c82fbb |
| [04-Communication](poles-metier/04-Communication.md) | c1d41e71e7278cd358c5f95a4bc51d543d5c387b |
| [05-Logistique](poles-metier/05-Logistique.md) | e6609efadfe893e37de72c9952d6814409abe386 |
| [06-Ressources-humaines](poles-metier/06-Ressources-humaines.md) | 691e86a21c0f32197e7c516b9e6a7a3126c159c6 |
| [07-Pilotage](poles-metier/07-Pilotage.md) | 2939ad90c1e31678bea734a008ada5ef8dbba9ab |
| [08-Documents-Integrations](poles-metier/08-Documents-Integrations.md) | cc407ca9ee9106c282cb1a2cf25c3fb69f639cb7 |
| [09-Securite](poles-metier/09-Securite.md) | 80942d8822cc48ab9927fecfc641c993e970ec14 |

### Résultat global

**24.28 %** de maturité fonctionnelle estimée ; couverture documentaire 100 %. 141 partiel, 59 maquette, 44 absent, 0 implémenté non testé, 0 vérifié fonctionnel. Aucun PASS E2E attribué. Ne pas confondre avec maturité de toute la plateforme SaaS, infrastructure ou mobile, ni taux de réussite.

| Dimension | Points moyens | Maximum | Maturité relative (%) |
|---|---:|---:|---:|
| UI | 7.29 | 20 | 36.43 |
| Logique | 6.57 | 30 | 21.89 |
| Persistance | 7.05 | 25 | 28.18 |
| Autorisation | 3.38 | 15 | 22.54 |
| Recette | 0.00 | 10 | 0.00 |

### Pôles

| Pôle | Fiches | Score (%) | Partiels | Maquettes | Absents | Impl. non testés | Vérifiés |
|---|---:|---:|---:|---:|---:|---:|---:|
| 01-Gouvernance | 26 | 29.65 | 17 | 7 | 2 | 0 | 0 |
| 02-Pedagogie | 60 | 30.58 | 43 | 7 | 10 | 0 | 0 |
| 03-Finance | 31 | 29.23 | 20 | 9 | 2 | 0 | 0 |
| 04-Communication | 29 | 16.28 | 15 | 3 | 11 | 0 | 0 |
| 05-Logistique | 30 | 15.27 | 13 | 9 | 8 | 0 | 0 |
| 06-Ressources-humaines | 16 | 17.69 | 5 | 8 | 3 | 0 | 0 |
| 07-Pilotage | 17 | 23.94 | 11 | 1 | 5 | 0 | 0 |
| 08-Documents-Integrations | 17 | 17.94 | 8 | 7 | 2 | 0 | 0 |
| 09-Securite | 18 | 27.06 | 9 | 8 | 1 | 0 | 0 |

### Modules

| Module | Fiches | Score (%) | Partiels | Maquettes | Absents | Impl. non testés | Vérifiés |
|---|---:|---:|---:|---:|---:|---:|---:|
| GOV-ORG | 4 | 24.50 | 2 | 2 | 0 | 0 | 0 |
| GOV-NOM | 4 | 33.00 | 4 | 0 | 0 | 0 | 0 |
| GOV-APR | 5 | 36.60 | 4 | 1 | 0 | 0 | 0 |
| GOV-EST | 5 | 32.80 | 4 | 1 | 0 | 0 | 0 |
| GOV-GRP | 4 | 12.75 | 0 | 3 | 1 | 0 | 0 |
| GOV-TSK | 4 | 35.75 | 3 | 0 | 1 | 0 | 0 |
| PED-ADM | 5 | 52.60 | 5 | 0 | 0 | 0 | 0 |
| PED-STU | 6 | 22.00 | 4 | 0 | 2 | 0 | 0 |
| PED-CLS | 5 | 51.40 | 5 | 0 | 0 | 0 | 0 |
| PED-CUR | 4 | 25.50 | 1 | 2 | 1 | 0 | 0 |
| PED-TIM | 5 | 24.00 | 3 | 0 | 2 | 0 | 0 |
| PED-ATT | 4 | 57.25 | 4 | 0 | 0 | 0 | 0 |
| PED-HOM | 4 | 28.25 | 4 | 0 | 0 | 0 | 0 |
| PED-GRD | 5 | 37.60 | 5 | 0 | 0 | 0 | 0 |
| PED-CMP | 4 | 32.00 | 4 | 0 | 0 | 0 | 0 |
| PED-EXM | 5 | 13.40 | 0 | 5 | 0 | 0 | 0 |
| PED-LMS | 5 | 17.60 | 4 | 0 | 1 | 0 | 0 |
| PED-DIS | 4 | 37.00 | 4 | 0 | 0 | 0 | 0 |
| PED-ORI | 4 | 0.00 | 0 | 0 | 4 | 0 | 0 |
| FIN-FEE | 5 | 28.80 | 4 | 0 | 1 | 0 | 0 |
| FIN-INV | 4 | 44.25 | 4 | 0 | 0 | 0 | 0 |
| FIN-PAY | 5 | 53.20 | 4 | 1 | 0 | 0 | 0 |
| FIN-DUN | 4 | 21.25 | 3 | 0 | 1 | 0 | 0 |
| FIN-CSH | 4 | 30.25 | 4 | 0 | 0 | 0 | 0 |
| FIN-ACC | 5 | 9.00 | 0 | 5 | 0 | 0 | 0 |
| FIN-BUD | 4 | 17.00 | 1 | 3 | 0 | 0 | 0 |
| COM-PRT | 4 | 14.25 | 1 | 3 | 0 | 0 | 0 |
| COM-SPO | 4 | 36.50 | 3 | 0 | 1 | 0 | 0 |
| COM-TPO | 4 | 36.25 | 4 | 0 | 0 | 0 | 0 |
| COM-MSG | 4 | 15.75 | 3 | 0 | 1 | 0 | 0 |
| COM-NTF | 5 | 9.60 | 3 | 0 | 2 | 0 | 0 |
| COM-CAL | 4 | 0.00 | 0 | 0 | 4 | 0 | 0 |
| COM-SRV | 4 | 3.25 | 1 | 0 | 3 | 0 | 0 |
| LOG-CAN | 4 | 24.25 | 4 | 0 | 0 | 0 | 0 |
| LOG-TRN | 5 | 20.60 | 4 | 0 | 1 | 0 | 0 |
| LOG-LIB | 4 | 15.50 | 3 | 0 | 1 | 0 | 0 |
| LOG-HLT | 5 | 16.00 | 0 | 5 | 0 | 0 | 0 |
| LOG-ACT | 4 | 3.25 | 1 | 0 | 3 | 0 | 0 |
| LOG-AST | 4 | 11.00 | 0 | 3 | 1 | 0 | 0 |
| LOG-FAC | 4 | 14.75 | 1 | 1 | 2 | 0 | 0 |
| HR-EMP | 4 | 25.75 | 2 | 2 | 0 | 0 | 0 |
| HR-WRK | 4 | 19.50 | 2 | 0 | 2 | 0 | 0 |
| HR-PAYR | 4 | 15.75 | 0 | 4 | 0 | 0 | 0 |
| HR-HRD | 4 | 9.75 | 1 | 2 | 1 | 0 | 0 |
| PIL-DAS | 5 | 39.80 | 5 | 0 | 0 | 0 | 0 |
| PIL-REP | 4 | 10.50 | 1 | 0 | 3 | 0 | 0 |
| PIL-OBJ | 4 | 18.75 | 3 | 0 | 1 | 0 | 0 |
| PIL-RSK | 4 | 22.75 | 2 | 1 | 1 | 0 | 0 |
| DOC-DMS | 4 | 23.75 | 4 | 0 | 0 | 0 | 0 |
| DOC-MSS | 4 | 17.25 | 1 | 3 | 0 | 0 | 0 |
| DOC-API | 5 | 15.00 | 3 | 0 | 2 | 0 | 0 |
| DOC-MIG | 4 | 16.50 | 0 | 4 | 0 | 0 | 0 |
| SEC-IAM | 5 | 45.60 | 4 | 1 | 0 | 0 | 0 |
| SEC-AUD | 4 | 19.25 | 1 | 3 | 0 | 0 | 0 |
| SEC-PRV | 5 | 23.60 | 1 | 4 | 0 | 0 | 0 |
| SEC-BCP | 4 | 16.00 | 3 | 0 | 1 | 0 | 0 |

### Écart déclaration / audit

| Statut TS | Partiels | Maquettes | Absents | Impl. non testés | Vérifiés |
|---|---:|---:|---:|---:|---:|
| implemented | 87 | 17 | 4 | 0 | 0 |
| partial | 39 | 20 | 16 | 0 | 0 |
| planned | 15 | 22 | 24 | 0 | 0 |

### Matrice 244 — scores et traçabilité

| ID | Libellé | TS | Historique | État audité | UI/20 | Logique/30 | DB/25 | Autor./15 | Tests/10 | Total/100 | LOTS indicatifs A | Fiche |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|---|
| GOV-ORG-01 | Postes et services | implemented | PARTIAL | maquette | 15 | 3 | 0 | 0 | 0 | 18 | 03,06 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-ORG-02 | Cumul de fonctions | implemented | PARTIAL | partiel | 8 | 10 | 10 | 5 | 0 | 33 | 03,06 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-ORG-03 | Affectations et rattachements | implemented | PARTIAL | partiel | 10 | 10 | 10 | 5 | 0 | 35 | 03,06 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-ORG-04 | Historique organisationnel | implemented | PARTIAL | maquette | 12 | 0 | 0 | 0 | 0 | 12 | 03,06 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-NOM-01 | Nomination des responsables | implemented | CODE_VERIFIED | partiel | 10 | 10 | 10 | 5 | 0 | 35 | 03,06 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-NOM-02 | Délégations temporaires | implemented | CODE_VERIFIED | partiel | 15 | 10 | 8 | 5 | 0 | 38 | 03,06 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-NOM-03 | Révocation et expiration | implemented | CODE_VERIFIED | partiel | 12 | 12 | 12 | 5 | 0 | 41 | 03,06 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-NOM-04 | Suppléances | partial | PARTIAL | partiel | 5 | 5 | 5 | 3 | 0 | 18 | 03,06 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-APR-01 | Catalogue des permissions | implemented | PARTIAL | maquette | 15 | 3 | 0 | 0 | 0 | 18 | 03,06 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-APR-02 | Politiques d'approbation | implemented | CODE_VERIFIED | partiel | 12 | 12 | 15 | 5 | 0 | 44 | 03,06 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-APR-03 | Séparation des tâches | implemented | CODE_VERIFIED | partiel | 15 | 15 | 15 | 5 | 0 | 50 | 03,06 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-APR-04 | Seuils et exceptions | partial | PARTIAL | partiel | 5 | 5 | 5 | 0 | 0 | 15 | 03,06 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-APR-05 | Demandes en attente | implemented | CODE_VERIFIED | partiel | 18 | 15 | 18 | 5 | 0 | 56 | 03,06 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-EST-01 | Fiche école et identité visuelle | implemented | CODE_VERIFIED | partiel | 15 | 8 | 8 | 3 | 0 | 34 | 06,14 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-EST-02 | Sites et bâtiments | partial | PARTIAL | maquette | 15 | 3 | 0 | 0 | 0 | 18 | 06,14 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-EST-03 | Cycles et niveaux | implemented | CODE_VERIFIED | partiel | 5 | 8 | 10 | 3 | 0 | 26 | 06,14 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-EST-04 | Calendrier et années scolaires | implemented | CODE_VERIFIED | partiel | 15 | 12 | 10 | 5 | 0 | 42 | 06,14 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-EST-05 | Assistant de rentrée | implemented | PARTIAL | partiel | 12 | 12 | 15 | 5 | 0 | 44 | 06,14 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-GRP-01 | Établissements du groupe | implemented | CODE_VERIFIED | maquette | 15 | 0 | 0 | 0 | 0 | 15 | 04,05 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-GRP-02 | Politiques communes | partial | PARTIAL | maquette | 15 | 3 | 0 | 0 | 0 | 18 | 04,05 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-GRP-03 | Autonomie locale | partial | PARTIAL | maquette | 15 | 3 | 0 | 0 | 0 | 18 | 04,05 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-GRP-04 | Validations inter-établissements | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 04,05 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-TSK-01 | Tâches manuelles et automatiques | implemented | PARTIAL | partiel | 18 | 18 | 20 | 5 | 0 | 61 | 03,06 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-TSK-02 | Échéances et escalades | partial | PARTIAL | partiel | 15 | 15 | 18 | 5 | 0 | 53 | 03,06 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-TSK-03 | Workflows configurables | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 03,06 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| GOV-TSK-04 | Notifications de responsabilité | partial | PARTIAL | partiel | 8 | 8 | 10 | 3 | 0 | 29 | 03,06 | [01-Gouvernance](poles-metier/01-Gouvernance.md) |
| PED-ADM-01 | Formulaires de candidature | implemented | CODE_VERIFIED | partiel | 18 | 23 | 22 | 10 | 0 | 73 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-ADM-02 | Pièces et dossiers | implemented | CODE_VERIFIED | partiel | 4 | 7 | 10 | 3 | 0 | 24 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-ADM-03 | Listes d'attente | partial | PARTIAL | partiel | 13 | 12 | 20 | 7 | 0 | 52 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-ADM-04 | Décisions d'admission | implemented | CODE_VERIFIED | partiel | 18 | 25 | 23 | 12 | 0 | 78 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-ADM-05 | Réinscriptions | implemented | PARTIAL | partiel | 8 | 10 | 12 | 6 | 0 | 36 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-STU-01 | Dossier élève | implemented | PARTIAL | partiel | 18 | 20 | 22 | 9 | 0 | 69 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-STU-02 | Responsables légaux | implemented | PARTIAL | partiel | 6 | 12 | 15 | 7 | 0 | 40 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-STU-03 | Contacts et autorisations de sortie | implemented | PARTIAL | partiel | 0 | 3 | 5 | 2 | 0 | 10 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-STU-04 | Relations fratrie | implemented | PARTIAL | partiel | 0 | 3 | 8 | 2 | 0 | 13 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-STU-05 | Transferts sécurisés | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-STU-06 | Consentements | implemented | PARTIAL | absent | 0 | 0 | 0 | 0 | 0 | 0 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-CLS-01 | Niveaux et filières | implemented | CODE_VERIFIED | partiel | 8 | 8 | 12 | 5 | 0 | 33 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-CLS-02 | Classes et groupes | implemented | CODE_VERIFIED | partiel | 17 | 18 | 22 | 9 | 0 | 66 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-CLS-03 | Affectation des élèves | implemented | CODE_VERIFIED | partiel | 16 | 20 | 20 | 10 | 0 | 66 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-CLS-04 | Passage et redoublement | implemented | PARTIAL | partiel | 5 | 8 | 10 | 5 | 0 | 28 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-CLS-05 | Changement de classe | implemented | CODE_VERIFIED | partiel | 16 | 18 | 20 | 10 | 0 | 64 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-CUR-01 | Référentiels par pays | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-CUR-02 | Matières et coefficients | implemented | CODE_VERIFIED | partiel | 17 | 18 | 22 | 9 | 0 | 66 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-CUR-03 | Progressions pédagogiques | partial | PARTIAL | maquette | 15 | 3 | 0 | 0 | 0 | 18 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-CUR-04 | Objectifs d'apprentissage | partial | PARTIAL | maquette | 15 | 3 | 0 | 0 | 0 | 18 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-TIM-01 | Créneaux et calendriers | implemented | CODE_VERIFIED | partiel | 16 | 17 | 20 | 8 | 0 | 61 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-TIM-02 | Salles et ressources | implemented | CODE_VERIFIED | partiel | 10 | 8 | 15 | 6 | 0 | 39 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-TIM-03 | Disponibilités enseignants | partial | PARTIAL | absent | 0 | 0 | 0 | 0 | 0 | 0 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-TIM-04 | Génération sans conflits | implemented | CODE_VERIFIED | partiel | 3 | 5 | 8 | 4 | 0 | 20 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-TIM-05 | Remplacements ponctuels | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-ATT-01 | Appel enseignant | implemented | CODE_VERIFIED | partiel | 17 | 20 | 22 | 10 | 0 | 69 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-ATT-02 | Absences et retards | implemented | CODE_VERIFIED | partiel | 18 | 22 | 22 | 10 | 0 | 72 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-ATT-03 | Justificatifs parents | implemented | CODE_VERIFIED | partiel | 10 | 20 | 20 | 10 | 0 | 60 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-ATT-04 | Alertes et suivi | partial | PARTIAL | partiel | 5 | 8 | 10 | 5 | 0 | 28 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-HOM-01 | Leçons du jour | implemented | CODE_VERIFIED | partiel | 5 | 5 | 8 | 4 | 0 | 22 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-HOM-02 | Devoirs et échéances | implemented | CODE_VERIFIED | partiel | 17 | 18 | 20 | 8 | 0 | 63 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-HOM-03 | Pièces jointes | partial | PARTIAL | partiel | 0 | 2 | 5 | 2 | 0 | 9 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-HOM-04 | Suivi des rendus | implemented | CODE_VERIFIED | partiel | 0 | 3 | 12 | 4 | 0 | 19 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-GRD-01 | Évaluations chiffrées | implemented | CODE_VERIFIED | partiel | 15 | 15 | 17 | 8 | 0 | 55 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-GRD-02 | Coefficients et moyennes | implemented | CODE_VERIFIED | partiel | 8 | 13 | 12 | 5 | 0 | 38 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-GRD-03 | Appréciations | implemented | CODE_VERIFIED | partiel | 12 | 12 | 18 | 7 | 0 | 49 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-GRD-04 | Validation des résultats | implemented | PARTIAL | partiel | 8 | 8 | 5 | 5 | 0 | 26 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-GRD-05 | Publication et PDF | implemented | PARTIAL | partiel | 8 | 5 | 3 | 4 | 0 | 20 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-CMP-01 | Référentiel de compétences | partial | PARTIAL | partiel | 5 | 5 | 8 | 4 | 0 | 22 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-CMP-02 | Grilles d'évaluation | partial | PARTIAL | partiel | 14 | 12 | 17 | 7 | 0 | 50 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-CMP-03 | Progression individuelle | partial | PARTIAL | partiel | 9 | 7 | 15 | 5 | 0 | 36 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-CMP-04 | Bilans sans notes | partial | PARTIAL | partiel | 5 | 3 | 8 | 4 | 0 | 20 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-EXM-01 | Calendrier des épreuves | partial | PARTIAL | maquette | 16 | 0 | 0 | 0 | 0 | 16 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-EXM-02 | Convocations | planned | NOT_IMPLEMENTED | maquette | 14 | 0 | 0 | 0 | 0 | 14 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-EXM-03 | Placement en salle | planned | NOT_IMPLEMENTED | maquette | 15 | 0 | 0 | 0 | 0 | 15 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-EXM-04 | Anonymat des copies | planned | NOT_IMPLEMENTED | maquette | 10 | 0 | 0 | 0 | 0 | 10 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-EXM-05 | Résultats et procès-verbaux | planned | NOT_IMPLEMENTED | maquette | 12 | 0 | 0 | 0 | 0 | 12 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-LMS-01 | Ressources et vidéos | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-LMS-02 | Quiz et exercices | partial | PARTIAL | partiel | 7 | 5 | 8 | 4 | 0 | 24 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-LMS-03 | Dépôt de travaux | implemented | CODE_VERIFIED | partiel | 10 | 10 | 5 | 5 | 0 | 30 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-LMS-04 | Correction et feedback | implemented | CODE_VERIFIED | partiel | 0 | 8 | 5 | 4 | 0 | 17 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-LMS-05 | Suivi d'apprentissage | partial | PARTIAL | partiel | 4 | 3 | 7 | 3 | 0 | 17 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-DIS-01 | Incidents et avertissements | partial | PARTIAL | partiel | 16 | 17 | 19 | 7 | 0 | 59 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-DIS-02 | Sanctions et recours | planned | NOT_IMPLEMENTED | partiel | 9 | 7 | 12 | 5 | 0 | 33 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-DIS-03 | Récompenses et distinctions | planned | NOT_IMPLEMENTED | partiel | 10 | 8 | 13 | 5 | 0 | 36 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-DIS-04 | Suivi éducatif | planned | NOT_IMPLEMENTED | partiel | 5 | 3 | 8 | 4 | 0 | 20 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-ORI-01 | Entretiens et conseils | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-ORI-02 | Parcours d'orientation | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-ORI-03 | Accompagnement individualisé | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| PED-ORI-04 | Suivi des décisions | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 06,07 | [02-Pedagogie](poles-metier/02-Pedagogie.md) |
| FIN-FEE-01 | Grilles tarifaires | implemented | CODE_VERIFIED | partiel | 12 | 10 | 5 | 5 | 0 | 32 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-FEE-02 | Frais d'inscription | implemented | CODE_VERIFIED | partiel | 12 | 10 | 5 | 5 | 0 | 32 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-FEE-03 | Mensualités et échéanciers | implemented | CODE_VERIFIED | partiel | 12 | 15 | 8 | 7 | 0 | 42 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-FEE-04 | Bourses et remises | partial | PARTIAL | partiel | 5 | 12 | 15 | 6 | 0 | 38 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-FEE-05 | Règles de fratrie | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-INV-01 | Factures par élève | implemented | CODE_VERIFIED | partiel | 17 | 24 | 22 | 12 | 0 | 75 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-INV-02 | Avoirs et corrections | partial | PARTIAL | partiel | 0 | 23 | 20 | 12 | 0 | 55 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-INV-03 | Échéanciers | partial | PARTIAL | partiel | 0 | 15 | 8 | 8 | 0 | 31 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-INV-04 | Documents et reçus | implemented | CODE_VERIFIED | partiel | 5 | 3 | 5 | 3 | 0 | 16 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-PAY-01 | Espèces et chèques | implemented | CODE_VERIFIED | partiel | 17 | 25 | 22 | 12 | 0 | 76 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-PAY-02 | Virements | partial | PARTIAL | partiel | 14 | 15 | 20 | 10 | 0 | 59 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-PAY-03 | Paiement en ligne | planned | NOT_IMPLEMENTED | maquette | 4 | 0 | 0 | 0 | 0 | 4 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-PAY-04 | Affectation des règlements | implemented | CODE_VERIFIED | partiel | 16 | 24 | 22 | 12 | 0 | 74 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-PAY-05 | Annulations et remboursements | implemented | CODE_VERIFIED | partiel | 0 | 22 | 19 | 12 | 0 | 53 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-DUN-01 | Suivi des soldes | implemented | CODE_VERIFIED | partiel | 8 | 8 | 15 | 6 | 0 | 37 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-DUN-02 | Relances configurables | partial | PARTIAL | partiel | 0 | 15 | 12 | 8 | 0 | 35 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-DUN-03 | Plans d'apurement | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-DUN-04 | Litiges et régularisations | planned | NOT_IMPLEMENTED | partiel | 0 | 5 | 5 | 3 | 0 | 13 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-CSH-01 | Ouverture et clôture de caisse | partial | PARTIAL | partiel | 12 | 22 | 15 | 12 | 0 | 61 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-CSH-02 | Petites dépenses | partial | PARTIAL | partiel | 0 | 8 | 10 | 4 | 0 | 22 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-CSH-03 | Rapprochements | planned | NOT_IMPLEMENTED | partiel | 0 | 16 | 8 | 8 | 0 | 32 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-CSH-04 | Justificatifs | planned | NOT_IMPLEMENTED | partiel | 0 | 0 | 4 | 2 | 0 | 6 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-ACC-01 | Plan comptable localisé | planned | NOT_IMPLEMENTED | maquette | 10 | 0 | 0 | 0 | 0 | 10 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-ACC-02 | Journaux comptables | partial | PARTIAL | maquette | 10 | 0 | 0 | 0 | 0 | 10 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-ACC-03 | Écritures et clôtures | partial | PARTIAL | maquette | 9 | 0 | 0 | 0 | 0 | 9 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-ACC-04 | Bilans et états | planned | NOT_IMPLEMENTED | maquette | 8 | 0 | 0 | 0 | 0 | 8 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-ACC-05 | Exports expert-comptable | partial | PARTIAL | maquette | 8 | 0 | 0 | 0 | 0 | 8 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-BUD-01 | Budgets et enveloppes | partial | PARTIAL | maquette | 11 | 2 | 0 | 0 | 0 | 13 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-BUD-02 | Demandes d'achat | partial | PARTIAL | maquette | 10 | 0 | 3 | 0 | 0 | 13 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-BUD-03 | Fournisseurs et commandes | partial | PARTIAL | maquette | 10 | 0 | 0 | 0 | 0 | 10 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| FIN-BUD-04 | Validation des dépenses | partial | PARTIAL | partiel | 10 | 8 | 10 | 4 | 0 | 32 | 08 | [03-Finance](poles-metier/03-Finance.md) |
| COM-PRT-01 | Tableau de bord enfants | implemented | CODE_VERIFIED | maquette | 12 | 0 | 0 | 0 | 0 | 12 | 09,15 | [04-Communication](poles-metier/04-Communication.md) |
| COM-PRT-02 | Suivi scolaire | implemented | CODE_VERIFIED | maquette | 8 | 4 | 5 | 3 | 0 | 20 | 09,15 | [04-Communication](poles-metier/04-Communication.md) |
| COM-PRT-03 | Factures et paiements | implemented | CODE_VERIFIED | maquette | 8 | 0 | 0 | 0 | 0 | 8 | 09,15 | [04-Communication](poles-metier/04-Communication.md) |
| COM-PRT-04 | Autorisations parentales | implemented | CODE_VERIFIED | partiel | 0 | 8 | 3 | 6 | 0 | 17 | 09,15 | [04-Communication](poles-metier/04-Communication.md) |
| COM-SPO-01 | Emploi du temps | implemented | CODE_VERIFIED | partiel | 12 | 16 | 20 | 8 | 0 | 56 | 10,15 | [04-Communication](poles-metier/04-Communication.md) |
| COM-SPO-02 | Devoirs et ressources | implemented | CODE_VERIFIED | partiel | 13 | 10 | 10 | 6 | 0 | 39 | 10,15 | [04-Communication](poles-metier/04-Communication.md) |
| COM-SPO-03 | Résultats publiés | implemented | CODE_VERIFIED | partiel | 12 | 12 | 20 | 7 | 0 | 51 | 10,15 | [04-Communication](poles-metier/04-Communication.md) |
| COM-SPO-04 | Demandes autorisées | partial | PARTIAL | absent | 0 | 0 | 0 | 0 | 0 | 0 | 10,15 | [04-Communication](poles-metier/04-Communication.md) |
| COM-TPO-01 | Classes attribuées | implemented | CODE_VERIFIED | partiel | 12 | 15 | 20 | 8 | 0 | 55 | 10,15 | [04-Communication](poles-metier/04-Communication.md) |
| COM-TPO-02 | Appel et notes | implemented | CODE_VERIFIED | partiel | 8 | 12 | 12 | 7 | 0 | 39 | 10,15 | [04-Communication](poles-metier/04-Communication.md) |
| COM-TPO-03 | Devoirs et contenus | implemented | CODE_VERIFIED | partiel | 10 | 10 | 10 | 7 | 0 | 37 | 10,15 | [04-Communication](poles-metier/04-Communication.md) |
| COM-TPO-04 | Communication autorisée | implemented | CODE_VERIFIED | partiel | 0 | 6 | 5 | 3 | 0 | 14 | 10,15 | [04-Communication](poles-metier/04-Communication.md) |
| COM-MSG-01 | Conversations internes | implemented | CODE_VERIFIED | partiel | 12 | 8 | 10 | 5 | 0 | 35 | 09,10,11 | [04-Communication](poles-metier/04-Communication.md) |
| COM-MSG-02 | Échanges parents-école | implemented | CODE_VERIFIED | partiel | 0 | 6 | 5 | 4 | 0 | 15 | 09,10,11 | [04-Communication](poles-metier/04-Communication.md) |
| COM-MSG-03 | Modération et signalement | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 09,10,11 | [04-Communication](poles-metier/04-Communication.md) |
| COM-MSG-04 | Pièces jointes | planned | NOT_IMPLEMENTED | partiel | 0 | 4 | 6 | 3 | 0 | 13 | 09,10,11 | [04-Communication](poles-metier/04-Communication.md) |
| COM-NTF-01 | E-mails transactionnels | planned | NOT_IMPLEMENTED | partiel | 0 | 5 | 0 | 2 | 0 | 7 | 09,10,11 | [04-Communication](poles-metier/04-Communication.md) |
| COM-NTF-02 | SMS | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 09,10,11 | [04-Communication](poles-metier/04-Communication.md) |
| COM-NTF-03 | Notifications push | partial | PARTIAL | partiel | 0 | 5 | 5 | 2 | 0 | 12 | 09,10,11 | [04-Communication](poles-metier/04-Communication.md) |
| COM-NTF-04 | Préférences et consentements | partial | PARTIAL | absent | 0 | 0 | 0 | 0 | 0 | 0 | 09,10,11 | [04-Communication](poles-metier/04-Communication.md) |
| COM-NTF-05 | Journal d'envoi | partial | PARTIAL | partiel | 0 | 10 | 14 | 5 | 0 | 29 | 09,10,11 | [04-Communication](poles-metier/04-Communication.md) |
| COM-CAL-01 | Calendrier scolaire | partial | PARTIAL | absent | 0 | 0 | 0 | 0 | 0 | 0 | 09,10,11 | [04-Communication](poles-metier/04-Communication.md) |
| COM-CAL-02 | Réunions parents-enseignants | partial | PARTIAL | absent | 0 | 0 | 0 | 0 | 0 | 0 | 09,10,11 | [04-Communication](poles-metier/04-Communication.md) |
| COM-CAL-03 | Sorties et événements | partial | PARTIAL | absent | 0 | 0 | 0 | 0 | 0 | 0 | 09,10,11 | [04-Communication](poles-metier/04-Communication.md) |
| COM-CAL-04 | Inscriptions aux événements | partial | PARTIAL | absent | 0 | 0 | 0 | 0 | 0 | 0 | 09,10,11 | [04-Communication](poles-metier/04-Communication.md) |
| COM-SRV-01 | Questionnaires | partial | PARTIAL | absent | 0 | 0 | 0 | 0 | 0 | 0 | 09,10,11 | [04-Communication](poles-metier/04-Communication.md) |
| COM-SRV-02 | Campagnes et ciblage | planned | NOT_IMPLEMENTED | partiel | 0 | 4 | 6 | 3 | 0 | 13 | 09,10,11 | [04-Communication](poles-metier/04-Communication.md) |
| COM-SRV-03 | Résultats agrégés | partial | PARTIAL | absent | 0 | 0 | 0 | 0 | 0 | 0 | 09,10,11 | [04-Communication](poles-metier/04-Communication.md) |
| COM-SRV-04 | Anonymisation | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 09,10,11 | [04-Communication](poles-metier/04-Communication.md) |
| LOG-CAN-01 | Menus et régimes | implemented | CODE_VERIFIED | partiel | 0 | 10 | 12 | 6 | 0 | 28 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-CAN-02 | Réservations de repas | implemented | CODE_VERIFIED | partiel | 0 | 10 | 12 | 6 | 0 | 28 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-CAN-03 | Pointage de consommation | implemented | CODE_VERIFIED | partiel | 0 | 8 | 10 | 6 | 0 | 24 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-CAN-04 | Facturation cantine | partial | PARTIAL | partiel | 0 | 3 | 10 | 4 | 0 | 17 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-TRN-01 | Lignes et arrêts | implemented | CODE_VERIFIED | partiel | 0 | 10 | 14 | 6 | 0 | 30 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-TRN-02 | Affectation élèves | implemented | CODE_VERIFIED | partiel | 0 | 17 | 19 | 6 | 0 | 42 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-TRN-03 | Chauffeurs et véhicules | implemented | CODE_VERIFIED | partiel | 0 | 6 | 10 | 5 | 0 | 21 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-TRN-04 | Pointage montée-descente | implemented | CODE_VERIFIED | partiel | 0 | 5 | 2 | 3 | 0 | 10 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-TRN-05 | Incidents de trajet | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-LIB-01 | Catalogue et exemplaires | implemented | CODE_VERIFIED | partiel | 0 | 10 | 12 | 6 | 0 | 28 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-LIB-02 | Prêts et retours | implemented | CODE_VERIFIED | partiel | 0 | 8 | 10 | 5 | 0 | 23 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-LIB-03 | Codes-barres | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-LIB-04 | Réservations et relances | partial | PARTIAL | partiel | 0 | 3 | 5 | 3 | 0 | 11 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-HLT-01 | Contacts d'urgence | planned | NOT_IMPLEMENTED | maquette | 16 | 0 | 0 | 0 | 0 | 16 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-HLT-02 | Passages et soins | planned | NOT_IMPLEMENTED | maquette | 16 | 0 | 0 | 0 | 0 | 16 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-HLT-03 | Plans d'accueil individualisés | planned | NOT_IMPLEMENTED | maquette | 16 | 0 | 0 | 0 | 0 | 16 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-HLT-04 | Stock de médicaments | planned | NOT_IMPLEMENTED | maquette | 16 | 2 | 0 | 0 | 0 | 18 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-HLT-05 | Habilitations sanitaires | planned | NOT_IMPLEMENTED | maquette | 14 | 0 | 0 | 0 | 0 | 14 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-ACT-01 | Clubs et ateliers | implemented | CODE_VERIFIED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-ACT-02 | Garderie et étude surveillée | implemented | CODE_VERIFIED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-ACT-03 | Inscriptions et présences | implemented | CODE_VERIFIED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-ACT-04 | Tarifs des activités | partial | PARTIAL | partiel | 0 | 3 | 7 | 3 | 0 | 13 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-AST-01 | Matériel et mobilier | partial | PARTIAL | maquette | 16 | 0 | 0 | 0 | 0 | 16 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-AST-02 | Affectation des actifs | partial | PARTIAL | maquette | 12 | 0 | 0 | 0 | 0 | 12 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-AST-03 | Maintenance et réparations | partial | PARTIAL | maquette | 16 | 0 | 0 | 0 | 0 | 16 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-AST-04 | Amortissements et sorties | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-FAC-01 | Salles et réservations | implemented | PARTIAL | partiel | 16 | 10 | 12 | 9 | 0 | 47 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-FAC-02 | Maintenance bâtiments | partial | PARTIAL | maquette | 12 | 0 | 0 | 0 | 0 | 12 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-FAC-03 | Incidents de sécurité | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| LOG-FAC-04 | Visiteurs et accès physiques | partial | PARTIAL | absent | 0 | 0 | 0 | 0 | 0 | 0 | 12 | [05-Logistique](poles-metier/05-Logistique.md) |
| HR-EMP-01 | Identité et pièces RH | implemented | CODE_VERIFIED | partiel | 15 | 12 | 14 | 6 | 0 | 47 | 12 | [06-Ressources-humaines](poles-metier/06-Ressources-humaines.md) |
| HR-EMP-02 | Contrats et avenants | partial | PARTIAL | partiel | 8 | 5 | 7 | 4 | 0 | 24 | 12 | [06-Ressources-humaines](poles-metier/06-Ressources-humaines.md) |
| HR-EMP-03 | Qualifications | planned | NOT_IMPLEMENTED | maquette | 16 | 0 | 0 | 0 | 0 | 16 | 12 | [06-Ressources-humaines](poles-metier/06-Ressources-humaines.md) |
| HR-EMP-04 | Historique professionnel | planned | NOT_IMPLEMENTED | maquette | 16 | 0 | 0 | 0 | 0 | 16 | 12 | [06-Ressources-humaines](poles-metier/06-Ressources-humaines.md) |
| HR-WRK-01 | Plannings et heures | partial | PARTIAL | partiel | 4 | 7 | 12 | 5 | 0 | 28 | 12 | [06-Ressources-humaines](poles-metier/06-Ressources-humaines.md) |
| HR-WRK-02 | Congés et absences | partial | PARTIAL | partiel | 16 | 13 | 15 | 6 | 0 | 50 | 12 | [06-Ressources-humaines](poles-metier/06-Ressources-humaines.md) |
| HR-WRK-03 | Remplacements | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 12 | [06-Ressources-humaines](poles-metier/06-Ressources-humaines.md) |
| HR-WRK-04 | Heures supplémentaires | partial | PARTIAL | absent | 0 | 0 | 0 | 0 | 0 | 0 | 12 | [06-Ressources-humaines](poles-metier/06-Ressources-humaines.md) |
| HR-PAYR-01 | Éléments variables | partial | PARTIAL | maquette | 16 | 0 | 0 | 0 | 0 | 16 | 12 | [06-Ressources-humaines](poles-metier/06-Ressources-humaines.md) |
| HR-PAYR-02 | Calcul de paie localisé | planned | NOT_IMPLEMENTED | maquette | 15 | 0 | 0 | 0 | 0 | 15 | 12 | [06-Ressources-humaines](poles-metier/06-Ressources-humaines.md) |
| HR-PAYR-03 | Bulletins de salaire | planned | NOT_IMPLEMENTED | maquette | 17 | 0 | 0 | 0 | 0 | 17 | 12 | [06-Ressources-humaines](poles-metier/06-Ressources-humaines.md) |
| HR-PAYR-04 | Exports déclaratifs | planned | NOT_IMPLEMENTED | maquette | 15 | 0 | 0 | 0 | 0 | 15 | 12 | [06-Ressources-humaines](poles-metier/06-Ressources-humaines.md) |
| HR-HRD-01 | Recrutement | partial | PARTIAL | maquette | 18 | 0 | 0 | 0 | 0 | 18 | 12 | [06-Ressources-humaines](poles-metier/06-Ressources-humaines.md) |
| HR-HRD-02 | Entretiens et évaluations | planned | NOT_IMPLEMENTED | maquette | 9 | 0 | 0 | 0 | 0 | 9 | 12 | [06-Ressources-humaines](poles-metier/06-Ressources-humaines.md) |
| HR-HRD-03 | Formation continue | partial | PARTIAL | absent | 0 | 0 | 0 | 0 | 0 | 0 | 12 | [06-Ressources-humaines](poles-metier/06-Ressources-humaines.md) |
| HR-HRD-04 | Suivi des habilitations | planned | NOT_IMPLEMENTED | partiel | 3 | 2 | 4 | 3 | 0 | 12 | 12 | [06-Ressources-humaines](poles-metier/06-Ressources-humaines.md) |
| PIL-DAS-01 | Effectifs et admissions | implemented | CODE_VERIFIED | partiel | 16 | 13 | 18 | 7 | 0 | 54 | 06 | [07-Pilotage](poles-metier/07-Pilotage.md) |
| PIL-DAS-02 | Réussite et résultats | implemented | CODE_VERIFIED | partiel | 10 | 5 | 13 | 6 | 0 | 34 | 06 | [07-Pilotage](poles-metier/07-Pilotage.md) |
| PIL-DAS-03 | Absentéisme | implemented | CODE_VERIFIED | partiel | 12 | 7 | 15 | 6 | 0 | 40 | 06 | [07-Pilotage](poles-metier/07-Pilotage.md) |
| PIL-DAS-04 | Indicateurs financiers | implemented | CODE_VERIFIED | partiel | 16 | 16 | 17 | 7 | 0 | 56 | 06 | [07-Pilotage](poles-metier/07-Pilotage.md) |
| PIL-DAS-05 | Indicateurs RH | partial | PARTIAL | partiel | 0 | 3 | 8 | 4 | 0 | 15 | 06 | [07-Pilotage](poles-metier/07-Pilotage.md) |
| PIL-REP-01 | Rapports personnalisés | partial | PARTIAL | absent | 0 | 0 | 0 | 0 | 0 | 0 | 06 | [07-Pilotage](poles-metier/07-Pilotage.md) |
| PIL-REP-02 | Exports CSV et Excel | implemented | CODE_VERIFIED | partiel | 15 | 19 | 3 | 5 | 0 | 42 | 06 | [07-Pilotage](poles-metier/07-Pilotage.md) |
| PIL-REP-03 | Rapports PDF | partial | PARTIAL | absent | 0 | 0 | 0 | 0 | 0 | 0 | 06 | [07-Pilotage](poles-metier/07-Pilotage.md) |
| PIL-REP-04 | Planification de diffusion | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 06 | [07-Pilotage](poles-metier/07-Pilotage.md) |
| PIL-OBJ-01 | Objectifs par service | partial | PARTIAL | partiel | 0 | 3 | 5 | 3 | 0 | 11 | 06 | [07-Pilotage](poles-metier/07-Pilotage.md) |
| PIL-OBJ-02 | Plans d'action | partial | PARTIAL | partiel | 15 | 15 | 17 | 6 | 0 | 53 | 06 | [07-Pilotage](poles-metier/07-Pilotage.md) |
| PIL-OBJ-03 | Contrôles qualité | partial | PARTIAL | partiel | 0 | 3 | 5 | 3 | 0 | 11 | 06 | [07-Pilotage](poles-metier/07-Pilotage.md) |
| PIL-OBJ-04 | Enquêtes de satisfaction | partial | PARTIAL | absent | 0 | 0 | 0 | 0 | 0 | 0 | 06 | [07-Pilotage](poles-metier/07-Pilotage.md) |
| PIL-RSK-01 | Registre des risques | partial | PARTIAL | absent | 0 | 0 | 0 | 0 | 0 | 0 | 06 | [07-Pilotage](poles-metier/07-Pilotage.md) |
| PIL-RSK-02 | Incidents et signalements | partial | PARTIAL | partiel | 12 | 10 | 12 | 5 | 0 | 39 | 06 | [07-Pilotage](poles-metier/07-Pilotage.md) |
| PIL-RSK-03 | Actions correctives | partial | PARTIAL | partiel | 12 | 10 | 15 | 5 | 0 | 42 | 06 | [07-Pilotage](poles-metier/07-Pilotage.md) |
| PIL-RSK-04 | Suivi réglementaire par pays | planned | NOT_IMPLEMENTED | maquette | 8 | 2 | 0 | 0 | 0 | 10 | 06 | [07-Pilotage](poles-metier/07-Pilotage.md) |
| DOC-DMS-01 | Modèles et attestations | implemented | CODE_VERIFIED | partiel | 5 | 4 | 7 | 4 | 0 | 20 | 13 | [08-Documents-Integrations](poles-metier/08-Documents-Integrations.md) |
| DOC-DMS-02 | Génération PDF | partial | PARTIAL | partiel | 0 | 0 | 5 | 2 | 0 | 7 | 13 | [08-Documents-Integrations](poles-metier/08-Documents-Integrations.md) |
| DOC-DMS-03 | Archivage et versionnage | implemented | CODE_VERIFIED | partiel | 14 | 15 | 18 | 6 | 0 | 53 | 13 | [08-Documents-Integrations](poles-metier/08-Documents-Integrations.md) |
| DOC-DMS-04 | Signatures et validations | planned | NOT_IMPLEMENTED | partiel | 0 | 4 | 8 | 3 | 0 | 15 | 13 | [08-Documents-Integrations](poles-metier/08-Documents-Integrations.md) |
| DOC-MSS-01 | Import élèves Excel | implemented | CODE_VERIFIED | maquette | 6 | 9 | 3 | 2 | 0 | 20 | 13 | [08-Documents-Integrations](poles-metier/08-Documents-Integrations.md) |
| DOC-MSS-02 | Export notes Excel | implemented | CODE_VERIFIED | maquette | 5 | 3 | 0 | 0 | 0 | 8 | 13 | [08-Documents-Integrations](poles-metier/08-Documents-Integrations.md) |
| DOC-MSS-03 | Contrôle et rapprochement | implemented | CODE_VERIFIED | maquette | 6 | 10 | 0 | 3 | 0 | 19 | 13 | [08-Documents-Integrations](poles-metier/08-Documents-Integrations.md) |
| DOC-MSS-04 | Historique des imports | implemented | CODE_VERIFIED | partiel | 0 | 0 | 17 | 5 | 0 | 22 | 13 | [08-Documents-Integrations](poles-metier/08-Documents-Integrations.md) |
| DOC-API-01 | API autorisées | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 13 | [08-Documents-Integrations](poles-metier/08-Documents-Integrations.md) |
| DOC-API-02 | Webhooks | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 13 | [08-Documents-Integrations](poles-metier/08-Documents-Integrations.md) |
| DOC-API-03 | Connecteurs paiement | planned | NOT_IMPLEMENTED | partiel | 4 | 10 | 12 | 5 | 0 | 31 | 13 | [08-Documents-Integrations](poles-metier/08-Documents-Integrations.md) |
| DOC-API-04 | Connecteurs SMS et e-mail | planned | NOT_IMPLEMENTED | partiel | 4 | 10 | 8 | 5 | 0 | 27 | 13 | [08-Documents-Integrations](poles-metier/08-Documents-Integrations.md) |
| DOC-API-05 | Journal d'intégration | planned | NOT_IMPLEMENTED | partiel | 0 | 4 | 10 | 3 | 0 | 17 | 13 | [08-Documents-Integrations](poles-metier/08-Documents-Integrations.md) |
| DOC-MIG-01 | Modèles d'import | implemented | CODE_VERIFIED | maquette | 4 | 5 | 0 | 0 | 0 | 9 | 13 | [08-Documents-Integrations](poles-metier/08-Documents-Integrations.md) |
| DOC-MIG-02 | Prévisualisation et validation | implemented | CODE_VERIFIED | maquette | 7 | 10 | 0 | 3 | 0 | 20 | 13 | [08-Documents-Integrations](poles-metier/08-Documents-Integrations.md) |
| DOC-MIG-03 | Déduplication | implemented | CODE_VERIFIED | maquette | 3 | 10 | 3 | 3 | 0 | 19 | 13 | [08-Documents-Integrations](poles-metier/08-Documents-Integrations.md) |
| DOC-MIG-04 | Rejets et corrections | implemented | CODE_VERIFIED | maquette | 5 | 8 | 3 | 2 | 0 | 18 | 13 | [08-Documents-Integrations](poles-metier/08-Documents-Integrations.md) |
| SEC-IAM-01 | Authentification | implemented | CODE_VERIFIED | partiel | 17 | 24 | 20 | 9 | 0 | 70 | 02,03,16 | [09-Securite](poles-metier/09-Securite.md) |
| SEC-IAM-02 | Rôles par établissement | implemented | PARTIAL | partiel | 12 | 14 | 12 | 7 | 0 | 45 | 02,03,16 | [09-Securite](poles-metier/09-Securite.md) |
| SEC-IAM-03 | Permissions granulaires | implemented | PARTIAL | maquette | 7 | 5 | 5 | 3 | 0 | 20 | 02,03,16 | [09-Securite](poles-metier/09-Securite.md) |
| SEC-IAM-04 | Accès multi-écoles | implemented | PARTIAL | partiel | 11 | 17 | 15 | 7 | 0 | 50 | 02,03,16 | [09-Securite](poles-metier/09-Securite.md) |
| SEC-IAM-05 | Sessions et révocation | implemented | PARTIAL | partiel | 8 | 15 | 14 | 6 | 0 | 43 | 02,03,16 | [09-Securite](poles-metier/09-Securite.md) |
| SEC-AUD-01 | Journal des actions | implemented | PARTIAL | maquette | 6 | 6 | 5 | 3 | 0 | 20 | 02,03,16 | [09-Securite](poles-metier/09-Securite.md) |
| SEC-AUD-02 | Historique des validations | implemented | PARTIAL | partiel | 9 | 12 | 12 | 6 | 0 | 39 | 02,03,16 | [09-Securite](poles-metier/09-Securite.md) |
| SEC-AUD-03 | Exports d'audit | partial | PARTIAL | maquette | 5 | 0 | 0 | 0 | 0 | 5 | 02,03,16 | [09-Securite](poles-metier/09-Securite.md) |
| SEC-AUD-04 | Alertes de sécurité | planned | NOT_IMPLEMENTED | maquette | 10 | 3 | 0 | 0 | 0 | 13 | 02,03,16 | [09-Securite](poles-metier/09-Securite.md) |
| SEC-PRV-01 | Classification des données | partial | PARTIAL | maquette | 12 | 4 | 0 | 3 | 0 | 19 | 02,03,16 | [09-Securite](poles-metier/09-Securite.md) |
| SEC-PRV-02 | Consentements et finalités | implemented | PARTIAL | maquette | 11 | 4 | 0 | 3 | 0 | 18 | 02,03,16 | [09-Securite](poles-metier/09-Securite.md) |
| SEC-PRV-03 | Rétention et suppression | planned | NOT_IMPLEMENTED | maquette | 12 | 3 | 0 | 0 | 0 | 15 | 02,03,16 | [09-Securite](poles-metier/09-Securite.md) |
| SEC-PRV-04 | Droits des personnes | planned | NOT_IMPLEMENTED | maquette | 12 | 3 | 0 | 0 | 0 | 15 | 02,03,16 | [09-Securite](poles-metier/09-Securite.md) |
| SEC-PRV-05 | Accès aux données sensibles | implemented | PARTIAL | partiel | 10 | 15 | 17 | 9 | 0 | 51 | 02,03,16 | [09-Securite](poles-metier/09-Securite.md) |
| SEC-BCP-01 | Sauvegardes | partial | PARTIAL | partiel | 0 | 8 | 10 | 3 | 0 | 21 | 02,03,16 | [09-Securite](poles-metier/09-Securite.md) |
| SEC-BCP-02 | Restauration testée | partial | PARTIAL | partiel | 0 | 13 | 12 | 4 | 0 | 29 | 02,03,16 | [09-Securite](poles-metier/09-Securite.md) |
| SEC-BCP-03 | Disponibilité et incidents | planned | NOT_IMPLEMENTED | partiel | 5 | 7 | 0 | 2 | 0 | 14 | 02,03,16 | [09-Securite](poles-metier/09-Securite.md) |
| SEC-BCP-04 | Plan de continuité | planned | NOT_IMPLEMENTED | absent | 0 | 0 | 0 | 0 | 0 | 0 | 02,03,16 | [09-Securite](poles-metier/09-Securite.md) |

### Couverture Web / Android / iOS et dépendances par fiche

Libellés repris des fiches, sans extrapoler une fonctionnalité mobile depuis une route Web. Aucun parcours appareil certifié ici. Pour 25 fiches, les dépendances ne figurent pas sous un libellé dédié et renvoient à la fiche complète.

| ID | Web / mobile — constat de fiche | Dépendances explicites |
|---|---|---|
| GOV-ORG-01 | Web : interface fictive ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-ORG-02 | Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-ORG-03 | Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-ORG-04 | Web : interface fictive ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-NOM-01 | Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-NOM-02 | Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-NOM-03 | Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-NOM-04 | Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-APR-01 | Web : interface fictive ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-APR-02 | Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-APR-03 | Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-APR-04 | Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-APR-05 | Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-EST-01 | Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-EST-02 | Web : interface fictive ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-EST-03 | Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-EST-04 | Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-EST-05 | Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-GRP-01 | Web : interface fictive ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; rattachement groupe et consentement. |
| GOV-GRP-02 | Web : interface fictive ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; rattachement groupe et consentement. |
| GOV-GRP-03 | Web : interface fictive ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; rattachement groupe et consentement. |
| GOV-GRP-04 | Web : non démontré ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; rattachement groupe et consentement. |
| GOV-TSK-01 | Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-TSK-02 | Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-TSK-03 | Web : non démontré ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| GOV-TSK-04 | Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié. | Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions. |
| PED-ADM-01 | Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; dossier élève et classes. |
| PED-ADM-02 | Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; dossier élève et classes. |
| PED-ADM-03 | Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; dossier élève et classes. |
| PED-ADM-04 | Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; dossier élève et classes. |
| PED-ADM-05 | Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; dossier élève et classes. |
| PED-STU-01 | Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; liens responsables et inscription. |
| PED-STU-02 | Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; liens responsables et inscription. |
| PED-STU-03 | Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; liens responsables et inscription. |
| PED-STU-04 | Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; liens responsables et inscription. |
| PED-STU-05 | Web : parcours non démontré ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; liens responsables et inscription. |
| PED-STU-06 | Web : parcours non démontré ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; liens responsables et inscription. |
| PED-CLS-01 | Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; élèves, années et matières. |
| PED-CLS-02 | Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; élèves, années et matières. |
| PED-CLS-03 | Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; élèves, années et matières. |
| PED-CLS-04 | Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; élèves, années et matières. |
| PED-CLS-05 | Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; élèves, années et matières. |
| PED-CUR-01 | Web : parcours non démontré ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; classes, matières et évaluations. |
| PED-CUR-02 | Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; classes, matières et évaluations. |
| PED-CUR-03 | Web : données fictives ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; classes, matières et évaluations. |
| PED-CUR-04 | Web : données fictives ; Android/iOS : aucun parcours dédié de gestion vérifié. | Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; classes, matières et évaluations. |
| PED-TIM-01 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; enseignants et salles. |
| PED-TIM-02 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; enseignants et salles. |
| PED-TIM-03 | Web : parcours non démontré ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; enseignants et salles. |
| PED-TIM-04 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; enseignants et salles. |
| PED-TIM-05 | Web : parcours non démontré ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; enseignants et salles. |
| PED-ATT-01 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; créneaux et liens familiaux. |
| PED-ATT-02 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; créneaux et liens familiaux. |
| PED-ATT-03 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; créneaux et liens familiaux. |
| PED-ATT-04 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; créneaux et liens familiaux. |
| PED-HOM-01 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; affectations enseignant et portail. |
| PED-HOM-02 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; affectations enseignant et portail. |
| PED-HOM-03 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; affectations enseignant et portail. |
| PED-HOM-04 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; affectations enseignant et portail. |
| PED-GRD-01 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; évaluations verrouillées et coefficients. |
| PED-GRD-02 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; évaluations verrouillées et coefficients. |
| PED-GRD-03 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; évaluations verrouillées et coefficients. |
| PED-GRD-04 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; évaluations verrouillées et coefficients. |
| PED-GRD-05 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; évaluations verrouillées et coefficients. |
| PED-CMP-01 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; référentiel pédagogique. |
| PED-CMP-02 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; référentiel pédagogique. |
| PED-CMP-03 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; référentiel compétences et évaluations. |
| PED-CMP-04 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; référentiel compétences et évaluations. |
| PED-EXM-01 | Web : maquette à données fictives ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; salles, planning, évaluations et documents. |
| PED-EXM-02 | Web : maquette à données fictives ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; salles, planning, évaluations et documents. |
| PED-EXM-03 | Web : maquette à données fictives ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; salles, planning, évaluations et documents. |
| PED-EXM-04 | Web : maquette à données fictives ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; salles, planning, évaluations et documents. |
| PED-EXM-05 | Web : maquette à données fictives ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; salles, planning, évaluations et documents. |
| PED-LMS-01 | Web : parcours non identifié ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; classes, devoirs, rendus, documents. |
| PED-LMS-02 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; classes, devoirs, rendus, documents. |
| PED-LMS-03 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; classes, devoirs, rendus, documents. |
| PED-LMS-04 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; classes, devoirs, rendus, documents. |
| PED-LMS-05 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; classes, devoirs, rendus, documents. |
| PED-DIS-01 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; dossier élève, responsables habilités et confidentialité. |
| PED-DIS-02 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; dossier élève, responsables habilités et confidentialité. |
| PED-DIS-03 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; dossier élève, responsables habilités et confidentialité. |
| PED-DIS-04 | Web : partiel ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; dossier élève, responsables habilités et confidentialité. |
| PED-ORI-01 | Web : parcours non identifié ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; dossier élève, responsables habilités et confidentialité. |
| PED-ORI-02 | Web : parcours non identifié ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; dossier élève, responsables habilités et confidentialité. |
| PED-ORI-03 | Web : parcours non identifié ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; dossier élève, responsables habilités et confidentialité. |
| PED-ORI-04 | Web : parcours non identifié ; Android/iOS : parcours dédié non vérifié. | Dépendances : identité, tenant, année, inscriptions, permissions et audit ; dossier élève, responsables habilités et confidentialité. |
| FIN-FEE-01 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc. | Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; tarifs et liens familiaux. |
| FIN-FEE-02 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc. | Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; tarifs et liens familiaux. |
| FIN-FEE-03 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc. | Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; tarifs et liens familiaux. |
| FIN-FEE-04 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc. | Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; tarifs et liens familiaux. |
| FIN-FEE-05 | Web : Absent ; Android/iOS : aucun parcours dédié vérifié dans ce bloc. | Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; tarifs et liens familiaux. |
| FIN-INV-01 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc. | Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; tarifs, élèves et compteur. |
| FIN-INV-02 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc. | Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; tarifs, élèves et compteur. |
| FIN-INV-03 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc. | Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; tarifs, élèves et compteur. |
| FIN-INV-04 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc. | Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; tarifs, élèves et compteur. |
| FIN-PAY-01 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc. | Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; facture, solde, caisse et rapprochement. |
| FIN-PAY-02 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc. | Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; facture, solde, caisse et rapprochement. |
| FIN-PAY-03 | Web : Maquette ; Android/iOS : aucun parcours dédié vérifié dans ce bloc. | Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; facture, solde, caisse et rapprochement. |
| FIN-PAY-04 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc. | Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; facture, solde, caisse et rapprochement. |
| FIN-PAY-05 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc. | Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; facture, solde, caisse et rapprochement. |
| FIN-DUN-01 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc. | Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; factures, paiements et notifications. |
| FIN-DUN-02 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc. | Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; factures, paiements et notifications. |
| FIN-DUN-03 | Web : Absent ; Android/iOS : aucun parcours dédié vérifié. | Dépendances : école explicite, période, permissions, audit, centimes, factures et paiements. |
| FIN-DUN-04 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié. | Dépendances : école explicite, période, permissions, audit, centimes, factures et paiements. |
| FIN-CSH-01 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié. | Dépendances : école explicite, période, permissions, audit, centimes, registre, paiements et dépenses. |
| FIN-CSH-02 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié. | Dépendances : école explicite, période, permissions, audit, centimes, registre, paiements et dépenses. |
| FIN-CSH-03 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié. | Dépendances : école explicite, période, permissions, audit, centimes, registre, paiements et dépenses. |
| FIN-CSH-04 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié. | Dépendances : école explicite, période, permissions, audit, centimes, registre, paiements et dépenses. |
| FIN-ACC-01 | Web : Maquette ; Android/iOS : aucun parcours dédié vérifié. | Dépendances : école explicite, période, permissions, audit, centimes, sources financières, périodes et pièces. |
| FIN-ACC-02 | Web : Maquette ; Android/iOS : aucun parcours dédié vérifié. | Dépendances : école explicite, période, permissions, audit, centimes, sources financières, périodes et pièces. |
| FIN-ACC-03 | Web : Maquette ; Android/iOS : aucun parcours dédié vérifié. | Dépendances : école explicite, période, permissions, audit, centimes, sources financières, périodes et pièces. |
| FIN-ACC-04 | Web : Maquette ; Android/iOS : aucun parcours dédié vérifié. | Dépendances : école explicite, période, permissions, audit, centimes, sources financières, périodes et pièces. |
| FIN-ACC-05 | Web : Maquette ; Android/iOS : aucun parcours dédié vérifié. | Dépendances : école explicite, période, permissions, audit, centimes, sources financières, périodes et pièces. |
| FIN-BUD-01 | Web : Maquette ; Android/iOS : aucun parcours dédié vérifié. | Dépendances : école explicite, période, permissions, audit, centimes, enveloppes, achats, fournisseurs et approbations. |
| FIN-BUD-02 | Web : Maquette ; Android/iOS : aucun parcours dédié vérifié. | Dépendances : école explicite, période, permissions, audit, centimes, enveloppes, achats, fournisseurs et approbations. |
| FIN-BUD-03 | Web : Maquette ; Android/iOS : aucun parcours dédié vérifié. | Dépendances : école explicite, période, permissions, audit, centimes, enveloppes, achats, fournisseurs et approbations. |
| FIN-BUD-04 | Web : Partiel ; Android/iOS : aucun parcours dédié vérifié. | Dépendances : école explicite, période, permissions, audit, centimes, enveloppes, achats, fournisseurs et approbations. |
| COM-PRT-01 | Web : Maquette. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation. | Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, liens famille actifs. |
| COM-PRT-02 | Web : Maquette. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation. | Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, liens famille actifs. |
| COM-PRT-03 | Web : Maquette. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation. | Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, liens famille actifs. |
| COM-PRT-04 | Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation. | Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, liens famille actifs. |
| COM-SPO-01 | Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation. | Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, inscription active. |
| COM-SPO-02 | Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation. | Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, inscription active. |
| COM-SPO-03 | Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation. | Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, inscription active. |
| COM-SPO-04 | Web : Absent. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation. | Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, inscription active. |
| COM-TPO-01 | Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation. | Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, affectations actives. |
| COM-TPO-02 | Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation. | Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, affectations actives. |
| COM-TPO-03 | Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation. | Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, affectations actives. |
| COM-TPO-04 | Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation. | Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, affectations actives. |
| COM-MSG-01 | Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation. | Dépendances : M01, M06 communication, droits tenant, identité, année, audience et participants. |
| COM-MSG-02 | Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation. | Dépendances : M01, M06 communication, droits tenant, identité, année, audience et participants. |
| COM-MSG-03 | Web : Absent. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation. | Dépendances : M01, M06 communication, droits tenant, identité, année, audience et participants. |
| COM-MSG-04 | Web : Partiel. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté. | Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable. |
| COM-NTF-01 | Web : Partiel. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté. | Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable. |
| COM-NTF-02 | Web : Absent. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté. | Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable. |
| COM-NTF-03 | Web : Partiel. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté. | Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable. |
| COM-NTF-04 | Web : Absent. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté. | Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable. |
| COM-NTF-05 | Web : Partiel. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté. | Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable. |
| COM-CAL-01 | Web : Absent. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté. | Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable. |
| COM-CAL-02 | Web : Absent. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté. | Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable. |
| COM-CAL-03 | Web : Absent. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté. | Dépendances : M01/M06, M14 pour portails, M10 activités, identité, tenant, audience, droits et activation ; M13 pour documents si applicable. |
| COM-CAL-04 | Web : Absent. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté. | Dépendances : M01/M06, M14 pour portails, M10 activités, identité, tenant, audience, droits et activation ; M13 pour documents si applicable. |
| COM-SRV-01 | Web : Absent. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté. | Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable. |
| COM-SRV-02 | Web : Partiel. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté. | Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable. |
| COM-SRV-03 | Web : Absent. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté. | Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable. |
| COM-SRV-04 | Web : Absent. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté. | Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable. |
| LOG-CAN-01 | Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant. | Dépendances : M01, M08, M05 si facturation, identité, tenant, droits, année si applicable. |
| LOG-CAN-02 | Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant. | Dépendances : M01, M08, M05 si facturation, identité, tenant, droits, année si applicable. |
| LOG-CAN-03 | Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant. | Dépendances : M01, M08, M05 si facturation, identité, tenant, droits, année si applicable. |
| LOG-CAN-04 | Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant. | Dépendances : M01, M08, M05 si facturation, identité, tenant, droits, année si applicable. |
| LOG-TRN-01 | Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant. | Dépendances : M01, M07, identité, tenant, droits, année si applicable. |
| LOG-TRN-02 | Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant. | Dépendances : M01, M07, identité, tenant, droits, année si applicable. |
| LOG-TRN-03 | Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant. | Dépendances : M01, M07, identité, tenant, droits, année si applicable. |
| LOG-TRN-04 | Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant. | Dépendances : M01, M07, identité, tenant, droits, année si applicable. |
| LOG-TRN-05 | Web : Absent. Android/iOS : parcours dédié non démontré, shell mobile non suffisant. | Dépendances : M01, M07, identité, tenant, droits, année si applicable. |
| LOG-LIB-01 | Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant. | Dépendances : M01, M09, identité, tenant, droits, année si applicable. |
| LOG-LIB-02 | Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant. | Dépendances : M01, M09, identité, tenant, droits, année si applicable. |
| LOG-LIB-03 | Web : Absent. Android/iOS : parcours dédié non démontré, shell mobile non suffisant. | Dépendances : M01, M09, identité, tenant, droits, année si applicable. |
| LOG-LIB-04 | Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant. | Dépendances : M01, M09, identité, tenant, droits, année si applicable. |
| LOG-HLT-01 | Web : Maquette. Android/iOS : parcours dédié non démontré, shell mobile non suffisant. | Dépendances : M01, activation santé à arbitrer (aucun switch dédié parmi les 14), identité, tenant, droits, année si applicable. |
| LOG-HLT-02 | Web : Maquette. Android/iOS : parcours dédié non démontré, shell mobile non suffisant. | Dépendances : M01, activation santé à arbitrer (aucun switch dédié parmi les 14), identité, tenant, droits, année si applicable. |
| LOG-HLT-03 | Web : Maquette. Android/iOS : parcours dédié non démontré. | Dépendances : M01 si élèves, activation santé à arbitrer, tenant, droits, année/période si applicable. |
| LOG-HLT-04 | Web : Maquette. Android/iOS : parcours dédié non démontré. | Dépendances : M01 si élèves, activation santé à arbitrer, tenant, droits, année/période si applicable. |
| LOG-HLT-05 | Web : Maquette. Android/iOS : parcours dédié non démontré. | Dépendances : M01 si élèves, activation santé à arbitrer, tenant, droits, année/période si applicable. |
| LOG-ACT-01 | Web : Absent. Android/iOS : parcours dédié non démontré. | Dépendances : M01 si élèves, M10, M05 si facturation, tenant, droits, année/période si applicable. |
| LOG-ACT-02 | Web : Absent. Android/iOS : parcours dédié non démontré. | Dépendances : M01 si élèves, M10, M05 si facturation, tenant, droits, année/période si applicable. |
| LOG-ACT-03 | Web : Absent. Android/iOS : parcours dédié non démontré. | Dépendances : M01 si élèves, M10, M05 si facturation, tenant, droits, année/période si applicable. |
| LOG-ACT-04 | Web : Partiel. Android/iOS : parcours dédié non démontré. | Dépendances : M01 si élèves, M10, M05 si facturation, tenant, droits, année/période si applicable. |
| LOG-AST-01 | Web : Maquette. Android/iOS : parcours dédié non démontré. | Dépendances : M01 si élèves, activation patrimoine/infrastructures à arbitrer, tenant, droits, année/période si applicable. |
| LOG-AST-02 | Web : Maquette. Android/iOS : parcours dédié non démontré. | Dépendances : M01 si élèves, activation patrimoine/infrastructures à arbitrer, tenant, droits, année/période si applicable. |
| LOG-AST-03 | Web : Maquette. Android/iOS : parcours dédié non démontré. | Dépendances : M01 si élèves, activation patrimoine/infrastructures à arbitrer, tenant, droits, année/période si applicable. |
| LOG-AST-04 | Web : Absent. Android/iOS : parcours dédié non démontré. | Dépendances : M01 si élèves, activation patrimoine/infrastructures à arbitrer, tenant, droits, année/période si applicable. |
| LOG-FAC-01 | Web : Partiel. Android/iOS : parcours dédié non démontré. | Dépendances : M01 si élèves, activation patrimoine/infrastructures à arbitrer, tenant, droits, année/période si applicable. |
| LOG-FAC-02 | Web : Maquette. Android/iOS : parcours dédié non démontré. | Dépendances : M01 si élèves, activation patrimoine/infrastructures à arbitrer, tenant, droits, année/période si applicable. |
| LOG-FAC-03 | Web : Absent. Android/iOS : parcours dédié non démontré. | Dépendances : M01 si élèves, activation patrimoine/infrastructures à arbitrer, tenant, droits, année/période si applicable. |
| LOG-FAC-04 | Web : Absent. Android/iOS : parcours dédié non démontré. | Dépendances : M01 si élèves, activation patrimoine/infrastructures à arbitrer, tenant, droits, année/période si applicable. |
| HR-EMP-01 | Web : Partiel. Android/iOS : parcours dédié non démontré. | Voir données, règles et dépendances de la fiche |
| HR-EMP-02 | Web : Partiel. Android/iOS : parcours dédié non démontré. | Voir données, règles et dépendances de la fiche |
| HR-EMP-03 | Web : Maquette. Android/iOS : parcours dédié non démontré. | Voir données, règles et dépendances de la fiche |
| HR-EMP-04 | Web : Maquette. Android/iOS : parcours dédié non démontré. | Voir données, règles et dépendances de la fiche |
| HR-WRK-01 | Web : Partiel. Android/iOS : parcours dédié non démontré. | Voir données, règles et dépendances de la fiche |
| HR-WRK-02 | Web : Partiel. Android/iOS : parcours dédié non démontré. | Voir données, règles et dépendances de la fiche |
| HR-WRK-03 | Web : Absent. Android/iOS : parcours dédié non démontré. | Voir données, règles et dépendances de la fiche |
| HR-WRK-04 | Web : Absent. Android/iOS : parcours dédié non démontré. | Voir données, règles et dépendances de la fiche |
| HR-PAYR-01 | Web : Maquette. Android/iOS : aucun parcours dédié démontré ; privilégier consultation propre et notifications sécurisées. | Voir données, règles et dépendances de la fiche |
| HR-PAYR-02 | Web : Maquette. Android/iOS : aucun parcours dédié démontré ; privilégier consultation propre et notifications sécurisées. | Voir données, règles et dépendances de la fiche |
| HR-PAYR-03 | Web : Maquette. Android/iOS : aucun parcours dédié démontré ; privilégier consultation propre et notifications sécurisées. | Voir données, règles et dépendances de la fiche |
| HR-PAYR-04 | Web : Maquette. Android/iOS : aucun parcours dédié démontré ; privilégier consultation propre et notifications sécurisées. | Voir données, règles et dépendances de la fiche |
| HR-HRD-01 | Web : Maquette. Android/iOS : aucun parcours dédié démontré ; privilégier consultation propre et notifications sécurisées. | Voir données, règles et dépendances de la fiche |
| HR-HRD-02 | Web : Maquette. Android/iOS : aucun parcours dédié démontré ; privilégier consultation propre et notifications sécurisées. | Voir données, règles et dépendances de la fiche |
| HR-HRD-03 | Web : Absent. Android/iOS : aucun parcours dédié démontré ; privilégier consultation propre et notifications sécurisées. | Voir données, règles et dépendances de la fiche |
| HR-HRD-04 | Web : Partiel. Android/iOS : aucun parcours dédié démontré ; privilégier consultation propre et notifications sécurisées. | Voir données, règles et dépendances de la fiche |
| PIL-DAS-01 | Web : Partiel. Android/iOS : aucun parcours pilotage complet démontré ; App.tsx compteurs élèves/présences/factures adjacents selon REF002. | Données et dépendances : students, classes, admissions, enrollments et student_enrollments ; deux modèles inscription à réconcilier (REF003/B2). |
| PIL-DAS-02 | Web : Partiel. Android/iOS : aucun parcours pilotage complet démontré ; App.tsx compteurs élèves/présences/factures adjacents selon REF002. | Données et dépendances : evaluations, grade_entries, grades, report_card_snapshots ; cohérence modèle notes et bulletins à corriger. |
| PIL-DAS-03 | Web : Partiel. Android/iOS : aucun parcours pilotage complet démontré ; App.tsx compteurs élèves/présences/factures adjacents selon REF002. | Données et dépendances : attendance_records, attendance_justifications, timetable_slots, enrollments ; attendance historique à réconcilier. |
| PIL-DAS-04 | Web : Partiel. Android/iOS : aucun parcours pilotage complet démontré ; App.tsx compteurs élèves/présences/factures adjacents selon REF002. | Données et dépendances : school_invoices, school_payments, invoices/payments historiques, saas_invoices/saas_payments ; REF005-B3 et REF003/004. |
| PIL-DAS-05 | Web : Partiel. Android/iOS : aucun parcours pilotage complet démontré ; App.tsx compteurs élèves/présences/factures adjacents selon REF002. | Données et dépendances : hr_employees, hr_leaves ; contrat/temps/paie dédiés absents du snapshot. |
| PIL-REP-01 | Web : Absent. Android/iOS : aucun parcours pilotage complet démontré ; App.tsx compteurs élèves/présences/factures adjacents selon REF002. | Données et dépendances : Aucune table dédiée de définition rapport dans inventaire REF003. |
| PIL-REP-02 | Web : Partiel. Android/iOS : aucun parcours pilotage complet démontré ; App.tsx compteurs élèves/présences/factures adjacents selon REF002. | Données et dépendances : students, enrollments ; aucune lecture Supabase dans page export ; helper map enrollment par studentId filtré année, pas école ni statut, dernière inscription gagne, tous students exportés même unassigned. |
| PIL-REP-03 | Web : Absent. Android/iOS : aucun parcours pilotage complet démontré ; App.tsx compteurs élèves/présences/factures adjacents selon REF002. | Données et dépendances : school_documents, school_document_grants et audit_logs fondations adjacentes. |
| PIL-REP-04 | Web : Absent. Android/iOS : aucun parcours pilotage complet démontré ; App.tsx compteurs élèves/présences/factures adjacents selon REF002. | Données et dépendances : notifications_log, school_documents, audit_logs ; aucune table schedule/run dédiée dans inventaire. |
| PIL-OBJ-01 | Web : Partiel. Android/iOS : aucun parcours dédié démontré ; prévoir saisie/consultation adaptée au rôle, sans données sensibles dans push. | Données et dépendances : school_tasks, school_roles, audit_logs ; pas de table dédiée objectifs dans REF003. |
| PIL-OBJ-02 | Web : Partiel. Android/iOS : aucun parcours dédié démontré ; prévoir saisie/consultation adaptée au rôle, sans données sensibles dans push. | Données et dépendances : school_tasks : due_date et due_at, assigned_to et assignee_user_id coexistent ; migration 20261202093000_school_tasks_workflows.sql ajoute champs et index, préserve autorisation historique ; communication/actions.ts crée todo, autre parcours open. |
| PIL-OBJ-03 | Web : Partiel. Android/iOS : aucun parcours dédié démontré ; prévoir saisie/consultation adaptée au rôle, sans données sensibles dans push. | Données et dépendances : audit_logs, approval_requests, school_tasks, school_documents ; audit technique distinct du contrôle qualité. |
| PIL-OBJ-04 | Web : Absent. Android/iOS : aucun parcours dédié démontré ; prévoir saisie/consultation adaptée au rôle, sans données sensibles dans push. | Données et dépendances : messages et notifications_log adjacents, aucune table dédiée enquête dans REF003. |
| PIL-RSK-01 | Web : Absent. Android/iOS : aucun parcours dédié démontré ; prévoir saisie/consultation adaptée au rôle, sans données sensibles dans push. | Données et dépendances : audit_logs, school_tasks, school_documents adjacents. |
| PIL-RSK-02 | Web : Partiel. Android/iOS : aucun parcours dédié démontré ; prévoir saisie/consultation adaptée au rôle, sans données sensibles dans push. | Données et dépendances : discipline_events, saas_support_tickets, audit_logs ; distinguer incident élève, sécurité, santé, technique, réclamation. |
| PIL-RSK-03 | Web : Partiel. Android/iOS : aucun parcours dédié démontré ; prévoir saisie/consultation adaptée au rôle, sans données sensibles dans push. | Données et dépendances : school_tasks, audit_logs, school_documents ; même moteur que plans d'action. |
| PIL-RSK-04 | Web : Maquette. Android/iOS : aucun parcours dédié démontré ; prévoir saisie/consultation adaptée au rôle, sans données sensibles dans push. | Données et dépendances : school_documents et audit_logs adjacents ; aucune table dédiée obligations pays identifiée. |
| DOC-DMS-01 | Web : Partiel. Android/iOS : parcours dédié non démontré ; consultation et téléchargement autorisés, imports massifs web prioritaire proposé. | Voir données, règles et dépendances de la fiche |
| DOC-DMS-02 | Web : Partiel. Android/iOS : parcours dédié non démontré ; consultation et téléchargement autorisés, imports massifs web prioritaire proposé. | Voir données, règles et dépendances de la fiche |
| DOC-DMS-03 | Web : Partiel. Android/iOS : parcours dédié non démontré ; consultation et téléchargement autorisés, imports massifs web prioritaire proposé. | Voir données, règles et dépendances de la fiche |
| DOC-DMS-04 | Web : Partiel. Android/iOS : parcours dédié non démontré ; consultation et téléchargement autorisés, imports massifs web prioritaire proposé. | Voir données, règles et dépendances de la fiche |
| DOC-MSS-01 | Web : Maquette. Android/iOS : parcours dédié non démontré ; consultation et téléchargement autorisés, imports massifs web prioritaire proposé. | Voir données, règles et dépendances de la fiche |
| DOC-MSS-02 | Web : Maquette. Android/iOS : parcours dédié non démontré ; consultation et téléchargement autorisés, imports massifs web prioritaire proposé. | Voir données, règles et dépendances de la fiche |
| DOC-MSS-03 | Web : Maquette. Android/iOS : parcours dédié non démontré ; consultation et téléchargement autorisés, imports massifs web prioritaire proposé. | Voir données, règles et dépendances de la fiche |
| DOC-MSS-04 | Web : Partiel. Android/iOS : parcours dédié non démontré ; consultation et téléchargement autorisés, imports massifs web prioritaire proposé. | Voir données, règles et dépendances de la fiche |
| DOC-API-01 | Web : Absent. Android/iOS : parcours dédié non démontré ; consultation et téléchargement autorisés, imports massifs web prioritaire proposé. | Voir données, règles et dépendances de la fiche |
| DOC-API-02 | Web : Absent. Android/iOS : parcours dédié non démontré ; administration web prioritaire, consultation mobile selon droits. | Données et dépendances : Aucune table webhook dédiée dans inventaire REF003 ; audit_logs générique ne suffit pas. |
| DOC-API-03 | Web : Partiel. Android/iOS : parcours dédié non démontré ; checkout hébergé et retour contrôlé proposés. | Données et dépendances : school_payments : unique école/idempotency_key, invoice_id, amount_cents, status, reference ; saas_payments : unique idempotency_key, currency_code, request_fingerprint. Deux domaines financiers distincts. |
| DOC-API-04 | Web : Partiel. Android/iOS : parcours dédié non démontré ; consultation et préférences proposées. | Données et dépendances : messages, notifications_log, RPC saas_reserve_invitation_send/saas_release_invitation_send/saas_complete_invitation_send ; invitation Auth distincte du connecteur métier. |
| DOC-API-05 | Web : Partiel. Android/iOS : parcours dédié non démontré ; administration web prioritaire, consultation mobile selon droits. | Données et dépendances : audit_logs, notifications_log, massar_import_batches et références paiement ; pas de table dédiée identifiée. |
| DOC-MIG-01 | Web : Maquette. Android/iOS : parcours dédié non démontré ; administration web prioritaire, consultation mobile selon droits. | Données et dépendances : Type TS et bucket massar-imports ; pas de registre de modèles identifié. |
| DOC-MIG-02 | Web : Maquette. Android/iOS : parcours dédié non démontré ; administration web prioritaire, consultation mobile selon droits. | Données et dépendances : massar_import_batches fournit compteurs et errors_summary ; aucun raccordement page. |
| DOC-MIG-03 | Web : Maquette. Android/iOS : parcours dédié non démontré ; administration web prioritaire, consultation mobile selon droits. | Données et dépendances : students, student_enrollments, enrollments, guardians, student_guardians ; modèle identités externes à arbitrer, aucune preuve de doublons réels. |
| DOC-MIG-04 | Web : Maquette. Android/iOS : parcours dédié non démontré ; administration web prioritaire, consultation mobile selon droits. | Données et dépendances : massar_import_batches.errors_summary JSONB ; aucune persistance par ligne démontrée. |
| SEC-IAM-01 | Web : Partiel. Android/iOS : login réel dans source, recette appareil non exécutée. | Données et dépendances : Supabase Auth, profiles, invitations, cookies SSR, SecureStore mobile (REF002). Advisor REF004 : protection mots de passe compromis désactivée ; paramètres MFA/rate limit non vérifiés. |
| SEC-IAM-02 | Web : Partiel. Android/iOS : parcours dédié non démontré ; administration web prioritaire, mobile selon droits. | Données et dépendances : school_roles : label,origin,route,is_sensitive ; memberships : FK composite role_id/school_id, assigned_class_ids/assigned_subject_ids ; school_memberships historique ; REF004 20 rôles, 0 memberships et 0 school_memberships au snapshot. |
| SEC-IAM-03 | Web : Maquette. Android/iOS : parcours dédié non démontré ; administration web prioritaire, mobile selon droits. | Données et dépendances : role_permissions : role_id,permission_code,scope_rule NOT NULL ; 0 lignes snapshot REF004 ; défaut scope_rule non vérifié. Helpers historiques/v4 divergents ; politiques sensibles à requalifier. |
| SEC-IAM-04 | Web : Partiel. Android/iOS : sélecteur école présent, isolation non certifiée. | Données et dépendances : schools, memberships, school_memberships, school_groups ; REF004 0 groupes et affectations au snapshot ; RLS et helpers existants, isolation non testée. |
| SEC-IAM-05 | Web : Partiel. Android/iOS : session/logout présents, révocation distante non démontrée. | Données et dépendances : Supabase Auth sessions, memberships/status, delegations/status/ends_at/revoked_by. REF004 paramètres durée JWT et Auth non vérifiés. |
| SEC-AUD-01 | Web : Maquette. Android/iOS : parcours dédié non démontré ; administration web prioritaire, mobile selon droits. | Données et dépendances : audit_logs : domain,school_id,actor_user_id,action_code,entity_type,entity_id,metadata,created_at ; index école/date. school_membership_audit et v1/v2 platform audit existent. |
| SEC-AUD-02 | Web : Partiel. Android/iOS : parcours dédié non démontré ; administration web prioritaire, mobile selon droits. | Données et dépendances : approval_requests : requester/approver/executor, status, payload, dates. REF004 v3_approval_requests_access ALL large membership, efficacité avec autres politiques/grants à vérifier. |
| SEC-AUD-03 | Web : Maquette. Android/iOS : parcours dédié non démontré ; administration web prioritaire, mobile selon droits. | Données et dépendances : audit_logs et autres journaux réels non reliés à export. |
| SEC-AUD-04 | Web : Maquette. Android/iOS : parcours dédié non démontré ; administration web prioritaire, mobile selon droits. | Données et dépendances : audit_logs et journaux Auth comme sources potentielles ; aucune table dédiée alertes identifiée dans REF003. Advisor sécurité n'est pas centre incidents applicatif. |
| SEC-PRV-01 | Web : Maquette. Android/iOS : aucun parcours dédié certifié ; respect des droits, minimisation et purge cache à vérifier. | Données et dépendances : REF003 : 95 tables ; REF004 : RLS, buckets publics/privés ; aucune table dédiée classification identifiée. |
| SEC-PRV-02 | Web : Maquette. Android/iOS : aucun parcours dédié certifié ; respect des droits, minimisation et purge cache à vérifier. | Données et dépendances : students, guardians, student_guardians, guardian_relationships ; aucune table dédiée consentements identifiée dans REF003. |
| SEC-PRV-03 | Web : Maquette. Android/iOS : aucun parcours dédié certifié ; respect des droits, minimisation et purge cache à vérifier. | Données et dépendances : FK et cascades REF003 ; Storage REF004 ; aucun moteur de rétention dédié identifié. Suppression des données de recette historique ne constitue pas politique de conservation. |
| SEC-PRV-04 | Web : Maquette. Android/iOS : aucun parcours dédié certifié ; respect des droits, minimisation et purge cache à vérifier. | Données et dépendances : profiles, students, guardians, school_documents, audit_logs ; aucune table dédiée demandes de droits identifiée dans REF003. |
| SEC-PRV-05 | Web : Partiel. Android/iOS : aucun parcours dédié certifié ; respect des droits, minimisation et purge cache à vérifier. | Données et dépendances : 359 politiques publiques, 77 SECDEF dans snapshot REF004 ; cinq buckets dont school-documents privé ; trois chemins historiques de rattachement parent ; grants financiers limités. |
| SEC-BCP-01 | Web : Partiel. Android/iOS : aucun parcours dédié certifié ; résilience et communication incident à vérifier, administration technique web prioritaire. | Données et dépendances : Supabase DB, Auth, Storage, configuration et secrets à traiter séparément ; plan fournisseur, fréquence, PITR et rétention non vérifiés. |
| SEC-BCP-02 | Web : Partiel. Android/iOS : aucun parcours dédié certifié ; résilience et communication incident à vérifier, administration technique web prioritaire. | Données et dépendances : Historique reconstruction DEV, extensions, enums, tables, fonctions, contraintes, index, triggers, RLS, ACL et Storage ; données/Auth/secrets/cron exclus du plan historique. |
| SEC-BCP-03 | Web : Partiel. Android/iOS : aucun parcours dédié certifié ; résilience et communication incident à vérifier, administration technique web prioritaire. | Données et dépendances : CI et audit_logs fondations ; pas de registre incidents dédié identifié REF003 ; pas de preuve SLA/SLO, astreinte ou alertes uptime. |
| SEC-BCP-04 | Web : Absent. Android/iOS : aucun parcours dédié certifié ; résilience et communication incident à vérifier, administration technique web prioritaire. | Données et dépendances : Dépendances Web, mobile, Supabase Auth/DB/Storage, hébergement, DNS, fournisseurs SMS/email/paiement et Massar ; disponibilité contractuelle non vérifiée. |

### Dépendances transversales et ordre cible

Identité, tenant, année et permissions (02/03) avant mutations ; inscriptions canoniques (06) avant pédagogie (07), finance (08), portails (09/10), logistique/RH (12) et pilotage ; groupe (05) et plateforme SaaS (04) séparés des données école ; documents privés et intégrations (13), événements et notifications (11), Horizon FR/AR/EN RTL et DH (14), mobile (15), recette et restauration (16) transversaux. M01 socle selon graphe canonique A ; M12 indépendant au catalogue ; activation ne remplace pas permission. Réconcilier modèles historiques, contrats actions/SQL, liens famille, audit, fichiers et événements avant automatisation. LOTS indicatifs A ne remplacent pas consolidation D. Arbitrages de modèle, priorités et dépendances détaillées relèvent de D et REF006.

### Verdict et limites

REF005-C terminé documentairement ; D et E restent ouverts. Aucun code, migration ou Supabase modifié. Scores statiques estimés, aucune validation juridique ou production, aucun nouveau test ni accès DEV ; NO GO production. Les résumés historiques divergents sont conservés pour traçabilité.
