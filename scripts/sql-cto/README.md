# Scripts SQL pour Revue CTO — Phase C

## Vue d'ensemble

Ces scripts créent les tables, fonctions, vues et données de référence pour les nouveaux modules fonctionnels implémentés en Phase C.

## Ordre d'exécution

1. **`01-create-tables-phase-c.sql`** — Structure complète (tables, indexes, RLS, fonctions, vues)
2. **`02-seed-data-phase-c.sql`** — Données de référence (seed data)

## Prérequis

- Instance PostgreSQL 15+ isolée (DEV)
- Extensions requises : `pgcrypto` (pour `gen_random_uuid`), `uuid-ossp` (optionnel)
- Variables de session : `app.current_school_id` doit être défini pour RLS

## Tables créées par module

### Gouvernance (GOV)
- `governance_positions` — Postes et services (GOV-ORG-01)
- `governance_position_holders` — Cumul de fonctions (GOV-ORG-02)
- `governance_reporting_lines` — Affectations et rattachements (GOV-ORG-03)
- `governance_audit_log` — Historique organisationnel (GOV-ORG-04)
- `governance_approval_requests` + `governance_approval_steps` — Autorisations/Validations (GOV-APR)
- `group_policies` + `group_policy_overrides` — Politiques groupe & autonomie (GOV-GRP)

### Pédagogie (PED)
- `academics_subjects` — Matières et coefficients (PED-CUR-02)
- `academics_progressions` — Progressions pédagogiques (PED-CUR-03)
- `academics_learning_objectives` — Objectifs d'apprentissage (PED-CUR-04)
- `academics_exams` + `academics_exam_summons` + `academics_exam_seating` — Examens (PED-EXM)

### Finance (FIN)
- `finance_chart_of_accounts` — Plan comptable (FIN-ACC-01)
- `finance_journal_entries` — Journaux comptables (FIN-ACC-02)
- `finance_fiscal_years` — Exercices (FIN-ACC-03)
- `finance_budgets` — Budgets et enveloppes (FIN-BUD-01)
- `finance_purchase_requests` — Demandes d'achat (FIN-BUD-02)
- `finance_suppliers` — Fournisseurs (FIN-BUD-03)
- `finance_purchase_orders` — Commandes (FIN-BUD-04)

### RH (HR)
- `hr_qualifications` + `hr_employee_qualifications` — Qualifications (HR-EMP-03)
- `hr_career_history` — Historique professionnel (HR-EMP-04)
- `hr_payroll_elements` + `hr_payslips` + `hr_payroll_runs` — Paie (HR-PAYR)
- `hr_job_postings` + `hr_applications` + `hr_interviews` — Recrutement (HR-HRD-01)

### Logistique (LOG)
- `logistics_sites` + `logistics_buildings` + `logistics_rooms` — Sites, bâtiments, salles (GOV-EST-02, LOG-FAC)
- `logistics_assets` + `logistics_maintenance` — Inventaire & maintenance (LOG-AST)
- `logistics_emergency_contacts` + `logistics_infirmary_visits` + `logistics_health_plans` + `logistics_medication_stock` — Infirmerie (LOG-HLT)

### Sécurité & Confidentialité (SEC)
- `security_alerts` — Alertes sécurité (SEC-AUD-04)
- `privacy_data_classifications` — Classification données (SEC-PRV-01)
- `privacy_consents` — Consentements (SEC-PRV-02)
- `privacy_retention_schedules` + `privacy_deletion_logs` — Rétention & suppression (SEC-PRV-03, SEC-PRV-04)
- `privacy_data_subject_rights` — Droits personnes (SEC-PRV-04)

## Fonctions utilitaires

- `finance_budget_execution_rate(UUID)` — Taux d'exécution budgétaire
- `hr_get_expiring_qualifications(UUID, INTEGER)` — Qualifications expirantes
- `privacy_generate_deletion_hash(TEXT, INTEGER, TIMESTAMPTZ)` — Hash vérification suppressions

## Vues utiles

- `finance_budgets_with_rate` — Budgets avec taux d'exécution
- `hr_expiring_qualifications` — Qualifications expirantes (30j)
- `security_open_alerts` — Alertes non résolues priorisées
- `privacy_upcoming_retention` — Prochaines exécutions rétention

## RLS (Row Level Security)

Toutes les tables ont RLS activé avec politiques basées sur :
- `school_id = current_setting('app.current_school_id')::UUID`
- Permissions via `has_permission('module.action')` (à implémenter côté application)

## Exécution

```bash
# Sur instance DEV isolée
psql -h <host> -U <user> -d <database> -f 01-create-tables-phase-c.sql
psql -h <host> -U <user> -d <database> -f 02-seed-data-phase-c.sql
```

**Note** : Remplacer `SCHOOL_ID_PLACEHOLDER` par le vrai `school_id` UUID dans le seed data.

## Validation post-exécution

```sql
-- Vérifier tables créées
SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename;

-- Vérifier RLS activé
SELECT tablename, rowsecurity FROM pg_tables WHERE schemaname = 'public' AND rowsecurity = true;

-- Vérifier seed data
SELECT count(*) FROM governance_positions WHERE school_id = 'SCHOOL_ID_PLACEHOLDER';
SELECT count(*) FROM academics_subjects WHERE school_id = 'SCHOOL_ID_PLACEHOLDER';
SELECT count(*) FROM finance_chart_of_accounts WHERE school_id = 'SCHOOL_ID_PLACEHOLDER';
```

## Rollback

En cas de problème, supprimer les tables dans l'ordre inverse des dépendances (enfants avant parents).

## Contact

Pour questions : équipe technique SMS-PRO / CTO