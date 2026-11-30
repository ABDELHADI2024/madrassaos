# Documentation Supabase — MadrassaOS / SMS-PRO V3

## Projet connecté
- **Projet** : `schools`
- **Project ID** : `zgdjnaycsydohikejskk`
- **URL** : `https://zgdjnaycsydohikejskk.supabase.co`
- **Région** : `eu-west-1`

## Sauvegarde préalable
Une sauvegarde JSON complète des données historiques avant migration V3 a été enregistrée dans :
- `supabase/backups/pre_v3_backup_20261129.json`

## Migrations V3 appliquées (non destructives)
1. `v3_01_enums_and_schema_compat` : 15 enums métier, évolution non destructive de `profiles` et `schools`, tables `platform_admins`, `school_groups` et tables SaaS strictement isolées (`saas_*`).
2. `v3_02_governance_academics_admissions` : gouvernance RBAC (`school_roles`, `role_permissions`, `memberships`, `delegations`, `approval_requests`, `audit_logs`), évolution non destructive de `academic_years`, `classes`, `subjects`, `students`, `timetable_slots`, `evaluations`, et nouvelles tables pédagogiques (`class_subject_coefficients`, `guardians`, `student_guardians`, `enrollments`, `admissions`, `grade_entries`, `report_card_snapshots`).
3. `v3_03_attendance_finance_logistics_docs` : présences et justificatifs par créneau, devoirs, compétences, discipline, finance scolaire (`school_*` strictement séparée de `saas_*`), transport, cantine, bibliothèque, RH, messagerie, tâches, documents, import Massar.
4. `v3_04_security_rls_and_functions` : verrouillage `search_path = public` sur les 9 fonctions historiques, fonctions helper `SECURITY DEFINER` V3, politiques RLS granulaires sur les 6 tables sans politique, garde `RESTRICTIVE` sur `attendance`, et RLS complet par rôle/périmètre sur toutes les tables V3.
5. `v3_05_storage_and_seed_plans` : buckets privés `school-documents` et `massar-imports`, politiques Storage scopées par `<school_id>/`, garde `RESTRICTIVE` sur les buckets historiques `logos` et `school-assets`, et seed des offres SaaS (`STARTER`, `PRO`, `ENTERPRISE`).
6. `v3_06_harden_anon_privileges` : révocation des privilèges `anon` sur les tables sensibles et fonctions internes `SECURITY DEFINER`.
7. `v3_07_public_prospect_rpc` : fonction RPC sécurisée `v3_submit_saas_prospect` pour le formulaire commercial public.
8. `v3_08_saas_plans_public_read` : politique `SELECT` publique sur `saas_plans` actifs uniquement.
