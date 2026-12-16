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
