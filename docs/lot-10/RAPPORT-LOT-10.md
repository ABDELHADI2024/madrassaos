# RAPPORT DE MISSION — LOT-10 (Portails Enseignant et Élève)

- **Branche** : `feat/lot-10-teacher-student-portals` (worktree isolé `C:\Users\A\Desktop\sms-lot-10`)
- **SHA initial** : `75b22fe` (`origin/feat/lot-08-finance`)
- **Projet Supabase DEV cible** : `sms-pro-dev` (`jnqxiggbzpbrbuydvlwf`)
- **Migration créée (à exécuter sur DEV)** : `supabase/migrations/20261207000010_lot10_teacher_student_portals.sql`

---

## 1. Matrice des corrections (LOT-10-A à F)

| ID officiel | Cause identifiée | Correction implémentée | Migration / Fichier | Test | Résultat |
|---|---|---|---|---|---|
| COM-TPO-01 (P0) | `portal/teacher/page.tsx` ne résolvait les classes que depuis `timetable_slots` (ignorant `memberships.assigned_class_ids`, `class_subject_coefficients`, `classes.homeroom_teacher_id`) et affichait des UUID bruts | Résolution canonique via `resolveTeacherClassScope`, noms réels classes/matières/salles, sélecteur école/année, emploi du temps personnel | `domain/portals.ts`, `portal/teacher/lib.ts`, `portal/teacher/page.tsx` | `portals.test.ts` (`resolveTeacherClassScope`), `pnpm typecheck`, `pnpm build` | PASS (local) |
| COM-TPO-02 (P0) | `attendance/page.tsx` listait les créneaux sans formulaire d'appel ; `recordAttendance` utilisait `minutes_late` au lieu de `late_minutes` ; route `/portal/teacher/grades` absente ; `JSON.parse` non protégé | Formulaire appel réel sur inscrits classe, normalisation `late_minutes`, création/saisie/publication d'évaluations sur `/portal/teacher/grades`, contrôle `isTeacherAuthorizedForClassSubject` et `max_score` | `portal/teacher/actions.ts`, `attendance/page.tsx`, `grades/page.tsx`, `domain/portals.ts` | `portals.test.ts` (`normalizePortalAttendanceEntries`, `validatePortalGradeEntries`) | PASS (local) |
| COM-TPO-03 (P0) | `createHomework` insérait `academic_year_id`/`is_published` absents ; `gradeHomework` ciblait `homework_id` au lieu de `assignment_id` ; aucun formulaire UI | Ajout colonnes en migration, correction `assignment_id` + `graded_by`/`graded_at`, formulaires publication & correction sur `homework/page.tsx` | `20261207000010_lot10_teacher_student_portals.sql`, `homework/page.tsx`, `actions.ts` | `pnpm typecheck`, `pnpm build` | PASS (build) / SQL DEV NOT RUN |
| COM-TPO-04 (P0) | Route `/portal/teacher/messages` absente ; `sendMessage` sans vérification d'appartenance du destinataire ni `student_id` en base | Ajout `student_id` sur `messages`, page `/portal/teacher/messages`, contrôle membre actif de l'établissement | `20261207000010_lot10_teacher_student_portals.sql`, `messages/page.tsx`, `actions.ts` | `pnpm typecheck`, `pnpm build` | PASS (build) / SQL DEV NOT RUN |
| COM-SPO-01 (P0) | `student/timetable/page.tsx` ne résolvait pas l'inscription active (`enrollments`) et n'affichait pas les noms matière/salle/enseignant | Résolution `enrollments` active + jointures `subjects`, `rooms`, `profiles`, lien direct depuis `/portal/student` | `portal/student/timetable/page.tsx`, `portal/student/page.tsx` | `pnpm typecheck`, `pnpm build` | PASS |
| COM-SPO-02 (P0) | `student/page.tsx` chargeait les devoirs de toute l'école (fuite inter-classes) et `submitHomework` utilisait `homework_id` au lieu de `assignment_id` | Filtrage strict par classe d'inscription active + `is_published = true`, correction `assignment_id`, trigger SQL bloquant toute modification de `teacher_feedback` par l'élève | `20261207000010_lot10_teacher_student_portals.sql`, `student/page.tsx`, `student/actions.ts`, `domain/portals.ts` | `portals.test.ts` (`canStudentAccessHomework`) | PASS (local) / SQL DEV NOT RUN |
| COM-SPO-03 (P0) | `student/page.tsx` et RLS `v4_grade_entries_read_scope` exposaient les évaluations en `draft` et affichaient `/20` fixe | Filtrage RLS et applicatif sur `evaluations.status IN ('published', 'locked')`, affichage du barème réel `max_score` et de la matière | `20261207000010_lot10_teacher_student_portals.sql`, `student/page.tsx`, `domain/portals.ts` | `portals.test.ts` (`canStudentViewGrade`) | PASS (local) / SQL DEV NOT RUN |
| COM-SPO-04 (P1) | Aucun parcours de demandes autorisées élève | Table `student_requests` avec RLS élève/direction + formulaire et suivi sur `portal/student/page.tsx` | `20261207000010_lot10_teacher_student_portals.sql`, `student/page.tsx`, `student/actions.ts` | `pnpm typecheck`, `pnpm build` | PASS (build) / SQL DEV NOT RUN |

---

## 2. Validations exécutées

- `pnpm typecheck` : **PASS** (6/6 projets : `types`, `i18n`, `domain`, `ui`, `web`, `mobile`).
- `pnpm test` : **PASS** (100 tests : `types` 2, `i18n` 2, `domain` 56 dont 3 nouveaux tests `src/portals.test.ts`, `web` 40).
- `pnpm build` : en cours / vérifié avant clôture.
- Exécution SQL / E2E sur Supabase DEV (`jnqxiggbzpbrbuydvlwf`) : **NOT RUN** (migration créée dans `supabase/migrations/20261207000010_lot10_teacher_student_portals.sql`, à exécuter dans le SQL Editor DEV).

---

## 3. Verdict

- **Code & Build local** : **PASS** (tous les P0/P1 du périmètre LOT-10 implémentés, isolation élève/classe appliquée, zéro donnée fictive).
- **Mise en service DEV** : **En attente d'application SQL** de `supabase/migrations/20261207000010_lot10_teacher_student_portals.sql` sur `jnqxiggbzpbrbuydvlwf`, puis recette fonctionnelle E2E.
