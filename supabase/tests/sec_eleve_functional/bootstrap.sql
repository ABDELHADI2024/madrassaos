-- ============================================================================
-- bootstrap.sql — LOT B : données synthétiques pour les tests fonctionnels
-- ============================================================================
-- À exécuter UNIQUEMENT sur une base locale jetable, APRÈS
-- `supabase db reset --local --no-seed` (+ stub baseline) et l'application
-- des migrations. Insère les acteurs/entités attendus par fixtures.sql puis
-- exporte les UUIDs dans `public.sec_bootstrap_ids` (table physique temporaire
-- de travail, supprimée en fin de session CI) pour alimenter les variables
-- psql des fixtures (\set school <uuid> ...).
--
-- Colonnes utilisées : uniquement celles prouvées dans les migrations
-- (cf. docs/LOT-A-BASELINE-DEPENDENCY-MAP.md). Les tables à génération ambiguë
-- (student_enrollments vs enrollments, school_memberships vs memberships)
-- sont remplies via SQL dynamique conditionnel : aucune invention de schéma.
-- ============================================================================

\set ON_ERROR_STOP on

DO $$
BEGIN
  IF inet_server_addr() IS NULL
     OR NOT (inet_server_addr() IN ('127.0.0.1'::inet, '::1'::inet)
          OR inet_server_addr() <<= '172.16.0.0/12'::inet
          OR inet_server_addr() <<= '10.0.0.0/8'::inet
          OR inet_server_addr() <<= '192.168.0.0/16'::inet)
  THEN
    RAISE EXCEPTION 'Local isolated database required';
  END IF;
END $$;

-- 1. Acteurs (auth.users + profiles) ----------------------------------------
CREATE TABLE IF NOT EXISTS sec_bootstrap_ids (key text PRIMARY KEY, id uuid NOT NULL);
DELETE FROM sec_bootstrap_ids;

INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at)
SELECT gen_random_uuid(), u.key || '@sec-test.local', 'x', now(), now(), now()
FROM (VALUES
  ('student_user'), ('withdrawn_user'), ('teacher'), ('other_teacher'),
  ('unassigned'), ('director'), ('finance'), ('parent')
) AS u(key);

INSERT INTO sec_bootstrap_ids (key, id)
SELECT u.key || '_user', au.id FROM (
  SELECT 'student_user' AS key UNION ALL SELECT 'withdrawn_user'
  UNION ALL SELECT 'teacher' UNION ALL SELECT 'other_teacher'
  UNION ALL SELECT 'unassigned' UNION ALL SELECT 'director'
  UNION ALL SELECT 'finance' UNION ALL SELECT 'parent'
) u
JOIN auth.users au ON au.email = u.key || '@sec-test.local';

-- Plain actor keys (teacher/other_teacher) are referenced by class_subjects
-- and memberships below.
INSERT INTO sec_bootstrap_ids (key, id)
SELECT u.key, au.id FROM (
  SELECT 'teacher' AS key UNION ALL SELECT 'other_teacher'
  UNION ALL SELECT 'director' UNION ALL SELECT 'finance' UNION ALL SELECT 'parent'
  UNION ALL SELECT 'student_user'
  UNION ALL SELECT 'withdrawn_user'
  UNION ALL SELECT 'unassigned'
) u
JOIN auth.users au ON au.email = u.key || '@sec-test.local'
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.profiles (id, first_name, last_name, full_name, email)
SELECT id, split_part(email, '@', 1), split_part(email, '@', 1), split_part(email, '@', 1), email FROM auth.users WHERE email LIKE '%@sec-test.local';

-- 2. Écoles, années, classes, matières --------------------------------------
-- Schools must be born inactive (cto04 activation guard), then activated as
-- trial through the guarded path: trial plan + subscription + zero invoice.
INSERT INTO public.schools (id, name, commercial_name, code, slug, status, is_active)
SELECT gen_random_uuid(), 'Synthetic School A', 'École Test A', 'SYNA', lower('SYNA'), 'draft'::school_status, FALSE
UNION ALL
SELECT gen_random_uuid(), 'Synthetic School B', 'École Test B', 'SYNB', lower('SYNB'), 'draft'::school_status, FALSE;

INSERT INTO public.saas_plans (id, code, name, price_cents, is_trial_plan)
VALUES ('00000000-0000-4000-8000-00000000a001', 'SEC_TEST_TRIAL', 'Trial test', 0, TRUE)
ON CONFLICT (code) DO NOTHING;

INSERT INTO public.saas_subscriptions (school_id, plan_id, status, starts_on, ends_on)
SELECT s.id, (SELECT id FROM public.saas_plans WHERE code = 'SEC_TEST_TRIAL'),
       'trial', CURRENT_DATE - 1, CURRENT_DATE + 365
FROM public.schools s WHERE s.code IN ('SYNA', 'SYNB');

INSERT INTO public.saas_invoices (school_id, subscription_id, invoice_number, period_start, period_end, amount_cents, paid_cents, status)
SELECT s.id, sub.id, 'SEC-TEST-' || s.code, CURRENT_DATE - 1, CURRENT_DATE + 365, 0, 0, 'paid'
FROM public.schools s
JOIN public.saas_subscriptions sub ON sub.school_id = s.id
WHERE s.code IN ('SYNA', 'SYNB');

-- These synthetic schools represent already-approved schools so the
-- student/parent security suite can exercise family RLS after the opening
-- lifecycle migration has installed its gate.
INSERT INTO public.school_opening_requests (school_id, version, status, families_open)
SELECT id, 1, 'approved', TRUE
FROM public.schools
WHERE code IN ('SYNA', 'SYNB');

UPDATE public.schools
SET status = 'trial',
    is_active = TRUE,
    enabled_modules = ARRAY['M01', 'M06', 'M14']
WHERE code IN ('SYNA', 'SYNB');

INSERT INTO sec_bootstrap_ids (key, id)
SELECT 'school', id FROM public.schools WHERE code = 'SYNA';
INSERT INTO sec_bootstrap_ids (key, id)
SELECT 'other_school', id FROM public.schools WHERE code = 'SYNB';

INSERT INTO public.academic_years (id, school_id, name, starts_on, ends_on, status)
SELECT gen_random_uuid(), (SELECT id FROM sec_bootstrap_ids WHERE key = 'school'),
       '2026-2027', DATE '2026-09-01', DATE '2027-06-30', 'active'
UNION ALL
SELECT gen_random_uuid(), (SELECT id FROM sec_bootstrap_ids WHERE key = 'other_school'),
       '2026-2027', DATE '2026-09-01', DATE '2027-06-30', 'active';

INSERT INTO sec_bootstrap_ids (key, id)
SELECT 'year', ay.id FROM public.academic_years ay
JOIN sec_bootstrap_ids s ON s.key = 'school' AND ay.school_id = s.id;
INSERT INTO sec_bootstrap_ids (key, id)
SELECT 'other_year', ay.id FROM public.academic_years ay
JOIN sec_bootstrap_ids s ON s.key = 'other_school' AND ay.school_id = s.id;

INSERT INTO public.classes (id, school_id, name, level_name)
SELECT gen_random_uuid(), (SELECT id FROM sec_bootstrap_ids WHERE key = 'school'), 'CE6-A', 'CE6'
UNION ALL
SELECT gen_random_uuid(), (SELECT id FROM sec_bootstrap_ids WHERE key = 'school'), 'CE5-B', 'CE5'
UNION ALL
SELECT gen_random_uuid(), (SELECT id FROM sec_bootstrap_ids WHERE key = 'other_school'), 'CE6-X', 'CE6';

INSERT INTO sec_bootstrap_ids (key, id)
SELECT 'class', c.id FROM public.classes c
JOIN sec_bootstrap_ids s ON s.key = 'school' AND c.school_id = s.id AND c.name = 'CE6-A';
INSERT INTO sec_bootstrap_ids (key, id)
SELECT 'other_class', c.id FROM public.classes c
JOIN sec_bootstrap_ids s ON s.key = 'school' AND c.school_id = s.id AND c.name = 'CE5-B';
INSERT INTO sec_bootstrap_ids (key, id)
SELECT 'other_school_class', c.id FROM public.classes c
JOIN sec_bootstrap_ids s ON s.key = 'other_school' AND c.school_id = s.id;

INSERT INTO public.subjects (id, school_id, code, name)
SELECT gen_random_uuid(), (SELECT id FROM sec_bootstrap_ids WHERE key = 'school'), 'MATH', 'Mathématiques'
UNION ALL
SELECT gen_random_uuid(), (SELECT id FROM sec_bootstrap_ids WHERE key = 'other_school'), 'MATH', 'Mathématiques';

INSERT INTO sec_bootstrap_ids (key, id)
SELECT 'subject', su.id FROM public.subjects su
JOIN sec_bootstrap_ids s ON s.key = 'school' AND su.school_id = s.id;
INSERT INTO sec_bootstrap_ids (key, id)
SELECT 'other_subject', su.id FROM public.subjects su
JOIN sec_bootstrap_ids s ON s.key = 'other_school' AND su.school_id = s.id;

-- Teacher records (class_subjects.teacher_id references teachers.id, so the
-- row id must equal the actor user id used by class_subjects below).
INSERT INTO public.teachers (id, school_id, user_id, first_name, last_name)
SELECT (SELECT id FROM sec_bootstrap_ids WHERE key = 'teacher'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'school'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'teacher'),
       'Synthetic', 'TeacherA'
UNION ALL
SELECT (SELECT id FROM sec_bootstrap_ids WHERE key = 'other_teacher'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'other_school'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'other_teacher'),
       'Synthetic', 'TeacherB';

INSERT INTO public.class_subjects (class_id, subject_id, teacher_id, school_id)
SELECT (SELECT id FROM sec_bootstrap_ids WHERE key = 'class'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'subject'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'teacher'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'school')
UNION ALL
SELECT (SELECT id FROM sec_bootstrap_ids WHERE key = 'other_school_class'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'other_subject'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'other_teacher'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'other_school');

-- 3. Élèves + inscriptions ----------------------------------------------------
INSERT INTO public.students (id, school_id, user_id, first_name, last_name, matricule, status)
SELECT gen_random_uuid(), (SELECT id FROM sec_bootstrap_ids WHERE key = 'school'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'student_user'),
       'Synthetic', 'Student', 'MAT-SYN-001', 'active'
UNION ALL
SELECT gen_random_uuid(), (SELECT id FROM sec_bootstrap_ids WHERE key = 'school'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'withdrawn_user'),
       'Synthetic', 'Withdrawn', 'MAT-SYN-002', 'inactive';

INSERT INTO sec_bootstrap_ids (key, id)
SELECT 'student', st.id FROM public.students st WHERE st.matricule = 'MAT-SYN-001';
INSERT INTO sec_bootstrap_ids (key, id)
SELECT 'withdrawn', st.id FROM public.students st WHERE st.matricule = 'MAT-SYN-002';

-- Génération v3 (enrollments) — table principale testée par fixtures.sql
INSERT INTO public.enrollments (school_id, student_id, academic_year_id, class_id, status)
SELECT (SELECT id FROM sec_bootstrap_ids WHERE key = 'school'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'student'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'year'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'class'),
       'enrolled';
INSERT INTO public.enrollments (school_id, student_id, academic_year_id, class_id, status)
SELECT (SELECT id FROM sec_bootstrap_ids WHERE key = 'school'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'withdrawn'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'year'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'class'),
       'withdrawn';

-- Génération v1 (student_enrollments) — remplie seulement si la table existe
DO $$
BEGIN
  IF to_regclass('public.student_enrollments') IS NOT NULL THEN
    EXECUTE $sql$
      INSERT INTO public.student_enrollments (school_id, student_id, academic_year_id, class_id, status)
      SELECT (SELECT id FROM sec_bootstrap_ids WHERE key = 'school'),
             (SELECT id FROM sec_bootstrap_ids WHERE key = 'student'),
             (SELECT id FROM sec_bootstrap_ids WHERE key = 'year'),
             (SELECT id FROM sec_bootstrap_ids WHERE key = 'class'),
             'active'
      UNION ALL
      SELECT (SELECT id FROM sec_bootstrap_ids WHERE key = 'school'),
             (SELECT id FROM sec_bootstrap_ids WHERE key = 'withdrawn'),
             (SELECT id FROM sec_bootstrap_ids WHERE key = 'year'),
             (SELECT id FROM sec_bootstrap_ids WHERE key = 'class'),
             'withdrawn'
      ON CONFLICT DO NOTHING;
    $sql$;
  END IF;
END $$;

-- 4. Rôles école + memberships -------------------------------------------------
INSERT INTO public.school_roles (school_id, code, origin, route, label)
SELECT s.id, r.code, 'system', '/', r.label
FROM public.schools s
CROSS JOIN (VALUES
  ('director', 'Directeur'), ('finance', 'Comptable'),
  ('teacher', 'Enseignant'), ('parent', 'Parent'), ('student', 'Élève')
) AS r(code, label)
ON CONFLICT (school_id, code) DO NOTHING;

INSERT INTO public.memberships (school_id, user_id, role_id, status, assigned_class_ids, assigned_subject_ids)
SELECT b.id, sb.id, sr.id, 'active',
       CASE WHEN a.key = 'teacher' THEN ARRAY[(SELECT id FROM sec_bootstrap_ids WHERE key = 'class')] ELSE ARRAY[]::uuid[] END,
       CASE WHEN a.key = 'teacher' THEN ARRAY[(SELECT id FROM sec_bootstrap_ids WHERE key = 'subject')] ELSE ARRAY[]::uuid[] END
FROM (VALUES
  ('director', 'director'), ('finance', 'finance'), ('teacher', 'teacher'),
  ('parent', 'parent'), ('student_user', 'student')
) AS a(key, role_code)
CROSS JOIN (SELECT id FROM sec_bootstrap_ids WHERE key = 'school') b(id)
JOIN public.school_roles sr ON sr.school_id = b.id AND sr.code = a.role_code
JOIN sec_bootstrap_ids sb ON sb.key = a.key;

-- Génération v1 (school_memberships) — conditionnelle
DO $$
BEGIN
  IF to_regclass('public.school_memberships') IS NOT NULL THEN
    EXECUTE $sql$
      INSERT INTO public.school_memberships (school_id, user_id, role, status, effective_from)
      SELECT (SELECT id FROM sec_bootstrap_ids WHERE key = 'school'),
             (SELECT id FROM sec_bootstrap_ids WHERE key = a.key),
             a.role, 'active', now()
      FROM (VALUES
        ('director', 'director'), ('finance', 'finance'), ('teacher', 'teacher'),
        ('parent', 'parent'), ('student_user', 'student')
      ) AS a(key, role)
      ON CONFLICT DO NOTHING;
    $sql$;
  END IF;
END $$;

-- 5. Lien parent ↔ élève -------------------------------------------------------
INSERT INTO public.guardian_relationships (school_id, student_id, guardian_user_id, relationship, is_primary, is_active)
SELECT (SELECT id FROM sec_bootstrap_ids WHERE key = 'school'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'student'),
       (SELECT id FROM sec_bootstrap_ids WHERE key = 'parent'),
       'father', true, true;

-- Ensure the opening gate fixture is effective for the synthetic student.
DO $
DECLARE
  v_school uuid;
  v_student uuid;
  v_user uuid;
  v_open boolean;
BEGIN
  SELECT id INTO v_school FROM public.schools WHERE code='SYNA';
  SELECT id INTO v_student FROM public.students WHERE matricule='MAT-SYN-001';
  SELECT id INTO v_user FROM auth.users WHERE email LIKE 'student_user@sec-test.local' LIMIT 1;
  SELECT public.school_families_available(v_school) INTO v_open;
  IF v_school IS NULL OR v_student IS NULL OR v_user IS NULL OR v_open IS DISTINCT FROM TRUE THEN
    RAISE EXCEPTION 'opened family fixture invalid (school %, student %, user %, families_open %)',
      v_school, v_student, v_user, v_open;
  END IF;
  PERFORM set_config('request.jwt.claim.sub', v_user::text, true);
  PERFORM set_config('request.jwt.claims', jsonb_build_object('sub',v_user,'role','authenticated')::text, true);
  IF NOT public.is_student_self(v_student) THEN
    RAISE EXCEPTION 'synthetic student not recognized after family opening';
  END IF;
END $;

-- 6. Contrôle de cohérence -----------------------------------------------------
DO $$
DECLARE missing int;
BEGIN
  SELECT count(*) INTO missing FROM (
    SELECT key FROM (VALUES ('school'),('other_school'),('year'),('other_year'),
      ('class'),('other_class'),('other_school_class'),('subject'),('other_subject'),
      ('student'),('student_user'),('withdrawn'),('withdrawn_user'),('teacher'),
      ('other_teacher'),('unassigned'),('director'),('finance'),('parent')
    ) AS req(key)
    EXCEPT SELECT key FROM sec_bootstrap_ids
  ) d;
  IF missing > 0 THEN RAISE EXCEPTION 'bootstrap incomplet : % clés manquantes', missing; END IF;
END $$;
