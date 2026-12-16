# 10 — Matrice des 20 circuits (LOT 07)

Définitions vérifiées en base : 20 'workflow_definitions' actives (déclencheurs manuels). Instances réelles : absences=2, discipline=1, facturation=1 ; les 17 autres définitions n'ont **aucune instance**.

| Code | Libellé | État constaté | Verdict |
|------|---------|---------------|---------|
| creation_ecole | Création école | processus INT2 prouvé partiellement (création brouillon M01-BIS sur branche) | PARTIAL |
| admission | Admission | données présentes (2 admissions) ; parcours complet NOT TESTED | PARTIAL |
| pedagogie | Pédagogie | définition seule | PARTIAL |
| planning | Planning | timetable_slots=2 ; génération NOT TESTED | PARTIAL |
| ressources | Ressources | définition seule | PARTIAL |
| devoir | Devoir | homework_assignments=2 ; cycle NOT TESTED | PARTIAL |
| notes | Notes | grade_entries=2 ; publication NOT TESTED | PARTIAL |
| bulletins | Bulletins | snapshots=0 ; NOT TESTED | PARTIAL |
| absences | Absences | 2 instances workflow — seul circuit avec exécutions multiples | PARTIAL |
| discipline | Discipline | 1 instance workflow | PARTIAL |
| facturation | Facturation | 1 instance ; invoices/payments présents | PARTIAL |
| depenses | Dépenses | school_expenses=1 ; circuit NOT TESTED | PARTIAL |
| documents | Documents | school_documents=1 ; NOT TESTED | PARTIAL |
| autorisations_parentales | Autorisations parentales | parent_authorizations=1 ; NOT TESTED | PARTIAL |
| rh_conges | RH — Congés | hr_leaves=0 ; NOT TESTED | PARTIAL |
| transport | Transport | tables vides ; NOT TESTED | PARTIAL |
| cantine | Cantine | tables vides ; NOT TESTED | PARTIAL |
| bibliotheque | Bibliothèque | tables vides ; NOT TESTED | PARTIAL |
| sante | Santé | tables vides ; NOT TESTED | PARTIAL |
| groupe_consolidation | Groupe — Consolidation | vue groupe + export CSV présents ; consolidation complète NOT TESTED | PARTIAL |

Distinction (LOT 07) : défini (20/20) ≠ implémenté dans les actions (partiel) ≠ connecté bout-en-bout ≠ testé (0 circuit validé de bout en bout pendant cet audit lecture seule). Le moteur d'exécution existe (PRs SF003 #18/#25/#26 mergées sur main) mais la preuve d'exécution par circuit reste à produire mission M13.
