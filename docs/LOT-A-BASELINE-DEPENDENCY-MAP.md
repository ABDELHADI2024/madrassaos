# LOT A — Carte des dépendances de baseline (replay des migrations)

## Verdict : BLOCKED → contournement par stub fourni

`supabase db reset --local --no-seed` échoue sur un replay propre car des tables
fondamentales sont **référencées avant d'être créées** dans l'historique des
migrations. Le script `scripts/analyze-migration-dependencies.mjs` a identifié
4 tables concernées : `classes`, `students`, `schools`, `profiles`.

> Note d'exécution : la sortie complète du script sur le runner CI n'est pas
> publiée dans le dépôt (aucun artifact). La carte ci-dessous est établie par
> lecture statique des migrations sur la branche. L'exécution du script reste à
> rejouer en CI pour confirmation chiffrée (liste exacte des 10 migrations).

## Cause racine, prouvée fichier par fichier

Les migrations marquées « extracted verbatim » (projet source
`zgdjnaycsydohikejskk`) supposaient un baseline préexistant :

| Migration | Première référence sans CREATE préalable |
| --- | --- |
| `20260831132818_pedagogy_pillar_1_schema.sql` | `ALTER TABLE classes` ligne 8 — **première erreur du replay** ; index immédiats sur `classes(school_id)`, `subjects(school_id)`, `students(school_id)` ; `class_subjects` FK vers `classes(id)`, `subjects(id)` |
| `20260831134851_student_profile_fields.sql` | `ALTER TABLE students` |
| `20261021122940_v1_academic_year_enrollment_guardian_foundations.sql` | `CREATE TABLE academic_years ... REFERENCES public.schools(id)` ; `student_enrollments ... REFERENCES public.students(id)`, `public.classes(id)` |
| `20261021123005_v1_cross_school_foreign_key_integrity.sql` | FK croisées écoles/élèves |
| `20261021145659_v1_tenant_integrity_students_grades_finance.sql` | `students`, notes, finance |
| `20261021150605_v1_teacher_assignments_evaluations_audited_grades.sql` | affectations enseignants |
| `20261021122603_v1_tenant_policy_explicit_outer_school_reference.sql` | politiques RLS lisant `schools` |
| `20261021122549_v1_tenant_rls_boundary_and_client_write_guards.sql` | politiques RLS `school_memberships` |

Les tables ne sont créées que bien plus tard : `enrollments` (nouvelle
génération) dans `20261129171034_v3_02`, `school_roles`/`memberships` dans le
même fichier, etc. Deux générations de schéma coexistent
(`student_enrollments` v1 vs `enrollments` v3 ; `school_memberships` v1 vs
`memberships` v3+v4).

## Colonnes minimales exigées par le replay (preuves)

- `schools(id)` — référencée par FK dès la première migration v1.
- `profiles(id)` — référencée par FK (`memberships.user_id`, `students.user_id`).
- `classes(id, school_id)` — ALTER immédiat + index `classes(school_id)` + FK.
- `subjects(id, school_id)` — index `subjects(school_id)` + FK `class_subjects`.
- `students(id, school_id, matricule)` — index `students(school_id)` ; `UPDATE
  students SET student_number = COALESCE(student_number, matricule)` dans
  `v3_02` exige l'existence de `matricule` dès ce point.

## Contournement livré

`supabase/baseline/00_missing_tables_stub.sql` déclare uniquement ces 5 tables
avec cette structure minimale (PK + colonnes ci-dessus, sans données, sans
RLS), avec en-tête rappelant que c'est un **stub de baseline, pas une
migration**. Le workflow CI l'applique en préambule du `db reset` (LOTE J).

## Reste à exécuter en CI (non exécutable depuis l'environnement de production du code)

1. `node scripts/analyze-migration-dependencies.mjs` — sortie à archiver en artifact.
2. `supabase start` + `supabase db reset --local --no-seed` avec le stub en préambule.
3. Application des 7 migrations candidates P0 après le reset.
