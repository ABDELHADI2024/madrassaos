-- Seed LOCAL de démonstration HTML SMS PRO.
-- Hors production. Aucun mot de passe. Les comptes Auth doivent déjà exister
-- (créés par scripts/seed-demo-local.mjs contre http://127.0.0.1:54321).
-- Refuse de s'exécuter si la confirmation de démo locale n'est pas posée.

SET sms_html.demo_local = 'LOCAL_DEMO_ONLY';

DO $$
DECLARE
  confirmation text := current_setting('sms_html.demo_local', true);
BEGIN
  IF confirmation IS DISTINCT FROM 'LOCAL_DEMO_ONLY' THEN
    RAISE EXCEPTION 'Seed démo refusé : poser sms_html.demo_local=LOCAL_DEMO_ONLY sur la session locale.';
  END IF;
  -- Dans Docker, inet_server_addr() est l'adresse du bridge, pas 127.0.0.1.
  -- Le script n'appelle ce fichier qu'avec un DSN 127.0.0.1 / localhost.
  IF current_database() IS DISTINCT FROM 'postgres' THEN
    RAISE EXCEPTION 'Seed démo refusé : base locale postgres attendue.';
  END IF;
END $$;

-- Identifiants Auth déjà créés localement.
CREATE TEMP TABLE demo_users AS
SELECT u.id, lower(u.email) AS email
FROM auth.users u
WHERE lower(u.email) IN (
  'demo.platform@sms-html.local',
  'demo.group.owner@sms-html.local',
  'demo.ecole-a.direction@sms-html.local',
  'demo.ecole-a.secretaire@sms-html.local',
  'demo.ecole-a.cumul@sms-html.local',
  'demo.ecole-a.parent@sms-html.local',
  'demo.ecole-a.eleve@sms-html.local',
  'demo.ecole-a.enseignant@sms-html.local',
  'demo.ecole-a.owner@sms-html.local',
  'demo.ecole-a.pedago@sms-html.local',
  'demo.ecole-a.admin@sms-html.local',
  'demo.ecole-a.finance@sms-html.local',
  'demo.ecole-a.admissions@sms-html.local',
  'demo.ecole-a.staff@sms-html.local',
  'demo.ecole-a.rh@sms-html.local',
  'demo.ecole-a.communication@sms-html.local',
  'demo.ecole-a.surveillant.general@sms-html.local',
  'demo.ecole-a.surveillant@sms-html.local',
  'demo.ecole-a.transport@sms-html.local',
  'demo.ecole-a.cantine@sms-html.local',
  'demo.ecole-a.bibliotheque@sms-html.local',
  'demo.ecole-a.infirmerie@sms-html.local',
  'demo.group.director@sms-html.local',
  'demo.group.pedagogy@sms-html.local',
  'demo.group.finance@sms-html.local',
  'demo.group.admin@sms-html.local',
  'demo.group.auditor@sms-html.local',
  'demo.group.secretary@sms-html.local',
  'demo.ecole-b.direction@sms-html.local',
  'demo.ecole-b.parent@sms-html.local',
  'demo.ecole-b.eleve@sms-html.local',
  'demo.ecole-b.enseignant@sms-html.local',
  'demo.sans-appartenance@sms-html.local'
);

DO $$
DECLARE
  missing text;
BEGIN
  SELECT string_agg(expected, ', ' ORDER BY expected)
    INTO missing
  FROM (VALUES
    ('demo.platform@sms-html.local'),
    ('demo.group.owner@sms-html.local'),
    ('demo.ecole-a.direction@sms-html.local'),
    ('demo.ecole-a.secretaire@sms-html.local'),
    ('demo.ecole-a.cumul@sms-html.local'),
    ('demo.ecole-a.parent@sms-html.local'),
    ('demo.ecole-a.eleve@sms-html.local'),
    ('demo.ecole-a.enseignant@sms-html.local'),
    ('demo.ecole-a.owner@sms-html.local'),
    ('demo.ecole-a.pedago@sms-html.local'),
    ('demo.ecole-a.admin@sms-html.local'),
    ('demo.ecole-a.finance@sms-html.local'),
    ('demo.ecole-a.admissions@sms-html.local'),
    ('demo.ecole-a.staff@sms-html.local'),
    ('demo.ecole-a.rh@sms-html.local'),
    ('demo.ecole-a.communication@sms-html.local'),
    ('demo.ecole-a.surveillant.general@sms-html.local'),
    ('demo.ecole-a.surveillant@sms-html.local'),
    ('demo.ecole-a.transport@sms-html.local'),
    ('demo.ecole-a.cantine@sms-html.local'),
    ('demo.ecole-a.bibliotheque@sms-html.local'),
    ('demo.ecole-a.infirmerie@sms-html.local'),
    ('demo.group.director@sms-html.local'),
    ('demo.group.pedagogy@sms-html.local'),
    ('demo.group.finance@sms-html.local'),
    ('demo.group.admin@sms-html.local'),
    ('demo.group.auditor@sms-html.local'),
    ('demo.group.secretary@sms-html.local'),
    ('demo.ecole-b.direction@sms-html.local'),
    ('demo.ecole-b.parent@sms-html.local'),
    ('demo.ecole-b.eleve@sms-html.local'),
    ('demo.ecole-b.enseignant@sms-html.local'),
    ('demo.sans-appartenance@sms-html.local')
  ) AS wanted(expected)
  WHERE NOT EXISTS (SELECT 1 FROM demo_users d WHERE d.email = wanted.expected);

  IF missing IS NOT NULL THEN
    RAISE EXCEPTION 'Comptes Auth démo manquants : %', missing;
  END IF;
END $$;

INSERT INTO public.profiles (id, role, first_name, last_name, email, full_name)
SELECT d.id,
       CASE d.email
         WHEN 'demo.platform@sms-html.local' THEN 'super_admin'::public.user_role
         WHEN 'demo.ecole-a.enseignant@sms-html.local' THEN 'teacher'::public.user_role
         WHEN 'demo.ecole-b.enseignant@sms-html.local' THEN 'teacher'::public.user_role
         WHEN 'demo.ecole-a.cumul@sms-html.local' THEN 'teacher'::public.user_role
         WHEN 'demo.ecole-a.parent@sms-html.local' THEN 'parent'::public.user_role
         WHEN 'demo.ecole-b.parent@sms-html.local' THEN 'parent'::public.user_role
         WHEN 'demo.ecole-a.eleve@sms-html.local' THEN 'student'::public.user_role
         WHEN 'demo.ecole-b.eleve@sms-html.local' THEN 'student'::public.user_role
         ELSE 'school_admin'::public.user_role
       END,
       split_part(d.email, '@', 1),
       'DemoHtml',
       d.email,
       'Démo HTML ' || split_part(d.email, '@', 1)
FROM demo_users d
ON CONFLICT (id) DO UPDATE
SET email = EXCLUDED.email,
    full_name = COALESCE(public.profiles.full_name, EXCLUDED.full_name);

INSERT INTO public.platform_admins (user_id, role_code, is_active)
SELECT d.id, 'super_admin'::public.platform_role_code, true
FROM demo_users d
WHERE d.email = 'demo.platform@sms-html.local'
ON CONFLICT (user_id, role_code) DO UPDATE SET is_active = true;

INSERT INTO public.school_groups (code, name, owner_user_id)
SELECT 'DEMO-HTML-GRP', 'Groupe démo HTML local', d.id
FROM demo_users d
WHERE d.email = 'demo.group.owner@sms-html.local'
ON CONFLICT (code) DO UPDATE
SET name = EXCLUDED.name,
    owner_user_id = EXCLUDED.owner_user_id;

INSERT INTO public.group_memberships (group_id, user_id, role_code, status)
SELECT g.id, d.id, 'group_owner', 'active'
FROM public.school_groups g
JOIN demo_users d ON d.email = 'demo.group.owner@sms-html.local'
WHERE g.code = 'DEMO-HTML-GRP'
ON CONFLICT (group_id, user_id) DO UPDATE
SET role_code = EXCLUDED.role_code,
    status = 'active';

INSERT INTO public.group_memberships (group_id, user_id, role_code, status)
SELECT g.id, d.id, v.role_code, 'active'
FROM public.school_groups g
JOIN (VALUES
  ('demo.group.director@sms-html.local', 'group_director'),
  ('demo.group.pedagogy@sms-html.local', 'group_pedagogy'),
  ('demo.group.finance@sms-html.local', 'group_finance'),
  ('demo.group.admin@sms-html.local', 'group_administration'),
  ('demo.group.auditor@sms-html.local', 'group_auditor'),
  ('demo.group.secretary@sms-html.local', 'group_secretary')
) AS v(email, role_code) ON true
JOIN demo_users d ON d.email = v.email
WHERE g.code = 'DEMO-HTML-GRP'
ON CONFLICT (group_id, user_id) DO UPDATE
SET role_code = EXCLUDED.role_code,
    status = 'active';

INSERT INTO public.saas_plans (code, name, price_cents, billing_cycle_months, included_modules, max_students, is_trial_plan, is_active)
VALUES (
  'DEMO-HTML-TRIAL',
  'Plan essai démo HTML local',
  0,
  12,
  ARRAY['M01','M02','M03','M04','M05','M06','M07','M08','M09','M10','M11','M12','M13','M14'],
  500,
  true,
  true
)
ON CONFLICT (code) DO UPDATE
SET is_trial_plan = true,
    is_active = true,
    max_students = 500;

-- Écoles créées inactives (garde SCHOOL_MUST_BE_CREATED_INACTIVE).
INSERT INTO public.schools (name, slug, code, commercial_name, status, is_active)
SELECT v.name, v.slug, v.code, v.name, 'draft'::public.school_status, false
FROM (VALUES
  ('École démo HTML A', 'demo-html-a', 'DEMO-HTML-A'),
  ('École démo HTML B', 'demo-html-b', 'DEMO-HTML-B'),
  ('École démo HTML C hors groupe', 'demo-html-c', 'DEMO-HTML-C')
) AS v(name, slug, code)
WHERE NOT EXISTS (SELECT 1 FROM public.schools s WHERE s.code = v.code);

INSERT INTO public.school_opening_requests (school_id, version, status, families_open)
SELECT s.id, 1, 'approved', true
FROM public.schools s
WHERE s.code IN ('DEMO-HTML-A', 'DEMO-HTML-B', 'DEMO-HTML-C')
ON CONFLICT (school_id) DO UPDATE
SET status = 'approved',
    families_open = true;

INSERT INTO public.saas_subscriptions (school_id, plan_id, status, starts_on, ends_on, auto_renew)
SELECT s.id, p.id, 'trial'::public.subscription_status, CURRENT_DATE - 1, CURRENT_DATE + 365, false
FROM public.schools s
JOIN public.saas_plans p ON p.code = 'DEMO-HTML-TRIAL'
WHERE s.code IN ('DEMO-HTML-A', 'DEMO-HTML-B', 'DEMO-HTML-C')
  AND NOT EXISTS (
    SELECT 1 FROM public.saas_subscriptions sub
    WHERE sub.school_id = s.id AND sub.status <> 'cancelled'
  );

INSERT INTO public.saas_invoices (school_id, subscription_id, invoice_number, period_start, period_end, amount_cents, paid_cents, status)
SELECT s.id, sub.id, 'DEMO-HTML-' || s.code || '-TRIAL', sub.starts_on, sub.ends_on, 0, 0, 'issued'::public.invoice_status
FROM public.schools s
JOIN public.saas_subscriptions sub ON sub.school_id = s.id AND sub.status = 'trial'
WHERE s.code IN ('DEMO-HTML-A', 'DEMO-HTML-B', 'DEMO-HTML-C')
  AND NOT EXISTS (
    SELECT 1 FROM public.saas_invoices inv WHERE inv.invoice_number = 'DEMO-HTML-' || s.code || '-TRIAL'
  );

UPDATE public.schools s
SET status = 'trial'::public.school_status,
    group_id = g.id,
    owner_user_id = CASE s.code
      WHEN 'DEMO-HTML-A' THEN (SELECT id FROM demo_users WHERE email = 'demo.ecole-a.direction@sms-html.local')
      WHEN 'DEMO-HTML-B' THEN (SELECT id FROM demo_users WHERE email = 'demo.ecole-b.direction@sms-html.local')
    END
FROM public.school_groups g
WHERE g.code = 'DEMO-HTML-GRP'
  AND s.code IN ('DEMO-HTML-A', 'DEMO-HTML-B');

UPDATE public.schools s
SET status = 'trial'::public.school_status,
    group_id = NULL
WHERE s.code = 'DEMO-HTML-C';

INSERT INTO public.group_school_links (group_id, school_id, status, requested_by, consented_by, consented_at)
SELECT g.id, s.id, 'active', d.id, d.id, now()
FROM public.school_groups g
JOIN public.schools s ON s.code IN ('DEMO-HTML-A', 'DEMO-HTML-B')
JOIN demo_users d ON d.email = 'demo.group.owner@sms-html.local'
WHERE g.code = 'DEMO-HTML-GRP'
ON CONFLICT (group_id, school_id) DO UPDATE
SET status = 'active',
    revoked_at = NULL,
    consented_by = EXCLUDED.consented_by,
    consented_at = COALESCE(public.group_school_links.consented_at, EXCLUDED.consented_at);

-- Rôles établissement complémentaires : le trigger actuel n'en pose que 8.
-- school_roles.code n'a pas de CHECK fermé ; seuls les codes documentaires sont ajoutés.
INSERT INTO public.school_roles (school_id, code, origin, route, label, is_sensitive)
SELECT s.id, v.code, 'system', v.route, v.label, false
FROM public.schools s
CROSS JOIN (VALUES
  ('secretary', '/school/admissions', 'Secrétariat'),
  ('admissions', '/school/admissions', 'Admissions & Inscriptions'),
  ('staff', '/school/workspace', 'Personnel administratif'),
  ('hr', '/school/hr', 'Ressources humaines'),
  ('communication', '/school/communication', 'Communication'),
  ('surveillant_general', '/school/attendance', 'Surveillant général'),
  ('surveillant', '/school/attendance', 'Surveillant'),
  ('transport_manager', '/school/logistics/transport', 'Transport'),
  ('canteen_manager', '/school/logistics/canteen', 'Cantine'),
  ('librarian', '/school/logistics/library', 'Bibliothèque'),
  ('nurse', '/school/logistics/infirmary', 'Infirmerie')
) AS v(code, route, label)
WHERE s.code IN ('DEMO-HTML-A', 'DEMO-HTML-B', 'DEMO-HTML-C')
ON CONFLICT (school_id, code) DO NOTHING;

UPDATE public.profiles p
SET school_id = s.id
FROM demo_users d
JOIN public.schools s ON s.code = CASE
  WHEN d.email LIKE 'demo.ecole-b.%' THEN 'DEMO-HTML-B'
  WHEN d.email LIKE 'demo.ecole-a.%' THEN 'DEMO-HTML-A'
  ELSE NULL
END
WHERE p.id = d.id
  AND s.id IS NOT NULL;

INSERT INTO public.user_profiles (user_id, full_name, role, school_id)
SELECT d.id,
       'Démo HTML ' || split_part(d.email, '@', 1),
       CASE d.email
         WHEN 'demo.platform@sms-html.local' THEN 'super_admin'
         WHEN 'demo.ecole-a.enseignant@sms-html.local' THEN 'teacher'
         WHEN 'demo.ecole-b.enseignant@sms-html.local' THEN 'teacher'
         WHEN 'demo.ecole-a.cumul@sms-html.local' THEN 'teacher'
         WHEN 'demo.ecole-a.parent@sms-html.local' THEN 'parent'
         WHEN 'demo.ecole-b.parent@sms-html.local' THEN 'parent'
         WHEN 'demo.ecole-a.eleve@sms-html.local' THEN 'student'
         WHEN 'demo.ecole-b.eleve@sms-html.local' THEN 'student'
         WHEN 'demo.ecole-a.direction@sms-html.local' THEN 'director'
         WHEN 'demo.ecole-b.direction@sms-html.local' THEN 'director'
         WHEN 'demo.ecole-a.owner@sms-html.local' THEN 'director'
         WHEN 'demo.ecole-a.pedago@sms-html.local' THEN 'director'
         WHEN 'demo.ecole-a.admin@sms-html.local' THEN 'school_admin'
         WHEN 'demo.ecole-a.finance@sms-html.local' THEN 'staff'
         WHEN 'demo.ecole-a.admissions@sms-html.local' THEN 'secretariat'
         WHEN 'demo.ecole-a.staff@sms-html.local' THEN 'staff'
         ELSE 'staff'
       END,
       CASE
         WHEN d.email LIKE 'demo.ecole-b.%' THEN (SELECT id FROM public.schools WHERE code = 'DEMO-HTML-B')
         WHEN d.email LIKE 'demo.ecole-a.%' THEN (SELECT id FROM public.schools WHERE code = 'DEMO-HTML-A')
         ELSE NULL
       END
FROM demo_users d
WHERE d.email <> 'demo.sans-appartenance@sms-html.local'
  AND d.email NOT LIKE 'demo.group.%'
ON CONFLICT (user_id) DO UPDATE
SET role = EXCLUDED.role,
    school_id = EXCLUDED.school_id,
    full_name = EXCLUDED.full_name;

-- Memberships école. Cumul : la même personne reçoit teacher ET parent.
INSERT INTO public.memberships (school_id, user_id, role_id, status)
SELECT s.id, d.id, r.id, 'active'::public.membership_status
FROM (VALUES
  ('DEMO-HTML-A', 'demo.ecole-a.direction@sms-html.local', 'director'),
  ('DEMO-HTML-A', 'demo.ecole-a.secretaire@sms-html.local', 'secretary'),
  ('DEMO-HTML-A', 'demo.ecole-a.cumul@sms-html.local', 'teacher'),
  ('DEMO-HTML-A', 'demo.ecole-a.cumul@sms-html.local', 'parent'),
  ('DEMO-HTML-A', 'demo.ecole-a.parent@sms-html.local', 'parent'),
  ('DEMO-HTML-A', 'demo.ecole-a.eleve@sms-html.local', 'student'),
  ('DEMO-HTML-A', 'demo.ecole-a.enseignant@sms-html.local', 'teacher'),
  ('DEMO-HTML-A', 'demo.ecole-a.owner@sms-html.local', 'owner'),
  ('DEMO-HTML-A', 'demo.ecole-a.pedago@sms-html.local', 'pedagogic_director'),
  ('DEMO-HTML-A', 'demo.ecole-a.admin@sms-html.local', 'school_admin'),
  ('DEMO-HTML-A', 'demo.ecole-a.finance@sms-html.local', 'finance'),
  ('DEMO-HTML-A', 'demo.ecole-a.admissions@sms-html.local', 'admissions'),
  ('DEMO-HTML-A', 'demo.ecole-a.staff@sms-html.local', 'staff'),
  ('DEMO-HTML-A', 'demo.ecole-a.rh@sms-html.local', 'hr'),
  ('DEMO-HTML-A', 'demo.ecole-a.communication@sms-html.local', 'communication'),
  ('DEMO-HTML-A', 'demo.ecole-a.surveillant.general@sms-html.local', 'surveillant_general'),
  ('DEMO-HTML-A', 'demo.ecole-a.surveillant@sms-html.local', 'surveillant'),
  ('DEMO-HTML-A', 'demo.ecole-a.transport@sms-html.local', 'transport_manager'),
  ('DEMO-HTML-A', 'demo.ecole-a.cantine@sms-html.local', 'canteen_manager'),
  ('DEMO-HTML-A', 'demo.ecole-a.bibliotheque@sms-html.local', 'librarian'),
  ('DEMO-HTML-A', 'demo.ecole-a.infirmerie@sms-html.local', 'nurse'),
  ('DEMO-HTML-B', 'demo.ecole-b.direction@sms-html.local', 'director'),
  ('DEMO-HTML-B', 'demo.ecole-b.parent@sms-html.local', 'parent'),
  ('DEMO-HTML-B', 'demo.ecole-b.eleve@sms-html.local', 'student'),
  ('DEMO-HTML-B', 'demo.ecole-b.enseignant@sms-html.local', 'teacher')
) AS v(school_code, email, role_code)
JOIN public.schools s ON s.code = v.school_code
JOIN demo_users d ON d.email = v.email
JOIN public.school_roles r ON r.school_id = s.id AND r.code = v.role_code
ON CONFLICT (school_id, user_id, role_id) DO UPDATE
SET status = 'active'::public.membership_status;

INSERT INTO public.students (school_id, matricule, student_number, first_name, last_name, status, is_active, parent_user_id, user_id)
SELECT s.id, v.matricule, v.matricule, v.first_name, v.last_name, 'active', true,
       CASE
         WHEN v.parent_email IS NULL THEN NULL
         ELSE (SELECT id FROM demo_users WHERE email = v.parent_email)
       END,
       CASE
         WHEN v.student_email IS NULL THEN NULL
         ELSE (SELECT id FROM demo_users WHERE email = v.student_email)
       END
FROM public.schools s
JOIN (VALUES
  ('DEMO-HTML-A', 'DEMO-A-001', 'Amina', 'DemoA', 'demo.ecole-a.parent@sms-html.local', 'demo.ecole-a.eleve@sms-html.local'),
  ('DEMO-HTML-A', 'DEMO-A-002', 'Yanis', 'DemoA', 'demo.ecole-a.parent@sms-html.local', NULL),
  ('DEMO-HTML-B', 'DEMO-B-001', 'Lina', 'DemoB', 'demo.ecole-b.parent@sms-html.local', 'demo.ecole-b.eleve@sms-html.local')
) AS v(school_code, matricule, first_name, last_name, parent_email, student_email)
  ON s.code = v.school_code
WHERE NOT EXISTS (
  SELECT 1 FROM public.students st WHERE st.school_id = s.id AND st.matricule = v.matricule
);

UPDATE public.students st
SET parent_user_id = CASE
      WHEN st.matricule IN ('DEMO-A-001', 'DEMO-A-002') THEN (SELECT id FROM demo_users WHERE email = 'demo.ecole-a.parent@sms-html.local')
      WHEN st.matricule = 'DEMO-B-001' THEN (SELECT id FROM demo_users WHERE email = 'demo.ecole-b.parent@sms-html.local')
      ELSE st.parent_user_id
    END,
    user_id = CASE
      WHEN st.matricule = 'DEMO-A-001' THEN (SELECT id FROM demo_users WHERE email = 'demo.ecole-a.eleve@sms-html.local')
      WHEN st.matricule = 'DEMO-B-001' THEN (SELECT id FROM demo_users WHERE email = 'demo.ecole-b.eleve@sms-html.local')
      ELSE st.user_id
    END
WHERE st.matricule IN ('DEMO-A-001', 'DEMO-A-002', 'DEMO-B-001');

INSERT INTO public.academic_years (school_id, name, label, code, starts_on, ends_on, status, is_current)
SELECT s.id, '2026-2027', '2026-2027', '2026-2027', DATE '2026-09-01', DATE '2027-07-15', 'active', true
FROM public.schools s
WHERE s.code IN ('DEMO-HTML-A', 'DEMO-HTML-B')
ON CONFLICT (school_id, name) DO UPDATE
SET status = 'active',
    is_current = true,
    code = COALESCE(public.academic_years.code, EXCLUDED.code);

INSERT INTO public.classes (school_id, name, level, level_name, academic_year, academic_year_id, capacity, homeroom_teacher_id)
SELECT s.id, v.name, 'college', v.level_name, y.name, y.id, 30,
       CASE
         WHEN v.homeroom_email IS NULL THEN NULL
         ELSE (SELECT id FROM demo_users WHERE email = v.homeroom_email)
       END
FROM public.schools s
JOIN public.academic_years y ON y.school_id = s.id AND y.name = '2026-2027'
JOIN (VALUES
  ('DEMO-HTML-A', 'DEMO-A-6A', '6A', 'demo.ecole-a.enseignant@sms-html.local'),
  ('DEMO-HTML-A', 'DEMO-A-6B', '6B', NULL),
  ('DEMO-HTML-B', 'DEMO-B-6A', '6A', 'demo.ecole-b.enseignant@sms-html.local')
) AS v(school_code, name, level_name, homeroom_email)
  ON s.code = v.school_code
WHERE NOT EXISTS (
  SELECT 1 FROM public.classes c WHERE c.school_id = s.id AND c.name = v.name
);

UPDATE public.classes c
SET academic_year_id = y.id,
    academic_year = y.name,
    homeroom_teacher_id = CASE
      WHEN c.name = 'DEMO-A-6A' THEN (SELECT id FROM demo_users WHERE email = 'demo.ecole-a.enseignant@sms-html.local')
      WHEN c.name = 'DEMO-B-6A' THEN (SELECT id FROM demo_users WHERE email = 'demo.ecole-b.enseignant@sms-html.local')
      ELSE c.homeroom_teacher_id
    END
FROM public.academic_years y
WHERE y.school_id = c.school_id
  AND y.name = '2026-2027'
  AND c.name IN ('DEMO-A-6A', 'DEMO-A-6B', 'DEMO-B-6A');

UPDATE public.students st
SET class_id = c.id
FROM public.classes c
JOIN public.schools s ON s.id = c.school_id
WHERE st.school_id = s.id
  AND (
    (st.matricule = 'DEMO-A-001' AND c.name = 'DEMO-A-6A')
    OR (st.matricule = 'DEMO-A-002' AND c.name = 'DEMO-A-6B')
    OR (st.matricule = 'DEMO-B-001' AND c.name = 'DEMO-B-6A')
  );

INSERT INTO public.enrollments (school_id, student_id, academic_year_id, class_id, status)
SELECT st.school_id, st.id, c.academic_year_id, c.id, 'enrolled'::public.enrollment_status
FROM public.students st
JOIN public.classes c ON c.id = st.class_id
WHERE st.matricule IN ('DEMO-A-001', 'DEMO-A-002', 'DEMO-B-001')
ON CONFLICT (student_id, academic_year_id) DO UPDATE
SET class_id = EXCLUDED.class_id,
    status = 'enrolled'::public.enrollment_status;

UPDATE public.memberships m
SET assigned_class_ids = ARRAY[c.id]
FROM public.school_roles r, public.classes c, demo_users d
WHERE m.role_id = r.id
  AND d.id = m.user_id
  AND c.school_id = r.school_id
  AND r.code = 'teacher'
  AND (
    (d.email = 'demo.ecole-a.enseignant@sms-html.local' AND c.name = 'DEMO-A-6A')
    OR (d.email = 'demo.ecole-a.cumul@sms-html.local' AND c.name = 'DEMO-A-6A')
    OR (d.email = 'demo.ecole-b.enseignant@sms-html.local' AND c.name = 'DEMO-B-6A')
  );

INSERT INTO public.guardian_relationships (school_id, student_id, guardian_user_id, relationship, is_primary, is_active)
SELECT st.school_id, st.id, d.id, 'legal_guardian', false, true
FROM public.students st
JOIN demo_users d ON d.email = 'demo.ecole-a.cumul@sms-html.local'
WHERE st.matricule = 'DEMO-A-001'
ON CONFLICT (school_id, student_id, guardian_user_id) DO UPDATE
SET is_active = true,
    relationship = 'legal_guardian';

-- Matière et créneau DEMO-A-6A, mardi (ISODOW 2), pour un insert attendance_records
-- si le garde local exige timetable_slot_id. Aucune absence n'est pré-écrite.
INSERT INTO public.subjects (school_id, name, code, is_active)
SELECT s.id, 'Mathématiques démo HTML', 'DEMO-MATH', true
FROM public.schools s
WHERE s.code = 'DEMO-HTML-A'
  AND NOT EXISTS (
    SELECT 1 FROM public.subjects sub
    WHERE sub.school_id = s.id AND sub.code = 'DEMO-MATH'
  );

INSERT INTO public.timetable_slots (
  school_id, class_id, subject_id, teacher_user_id, academic_year_id, day_of_week, start_time, end_time
)
SELECT c.school_id, c.id, sub.id, d.id, c.academic_year_id, 2, TIME '08:00', TIME '09:00'
FROM public.classes c
JOIN public.schools s ON s.id = c.school_id
JOIN public.subjects sub ON sub.school_id = s.id AND sub.code = 'DEMO-MATH'
JOIN demo_users d ON d.email = 'demo.ecole-a.enseignant@sms-html.local'
WHERE s.code = 'DEMO-HTML-A'
  AND c.name = 'DEMO-A-6A'
  AND NOT EXISTS (
    SELECT 1 FROM public.timetable_slots ts
    WHERE ts.school_id = c.school_id
      AND ts.class_id = c.id
      AND ts.day_of_week = 2
      AND ts.start_time = TIME '08:00'
  );

-- Évaluation seedée pour la saisie de notes. Aucune note n'est pré-écrite.
INSERT INTO public.evaluations (school_id, class_id, academic_year_id, title, type, evaluation_date, max_score, coefficient, is_formative, weight, status)
SELECT c.school_id, c.id, c.academic_year_id, v.title, 'devoir', DATE '2026-12-29', 20, 1, false, 1, 'draft'
FROM public.classes c
JOIN public.schools s ON s.id = c.school_id
JOIN (VALUES
  ('DEMO-A-6A', 'DEMO-EVAL-SEED-A'),
  ('DEMO-A-6A', 'DEMO-EVAL-SEED-A-ABS'),
  ('DEMO-A-6B', 'DEMO-EVAL-SEED-A-6B')
) AS v(class_name, title) ON v.class_name = c.name
WHERE s.code = 'DEMO-HTML-A'
  AND NOT EXISTS (
    SELECT 1 FROM public.evaluations e
    WHERE e.school_id = c.school_id AND e.title = v.title
  );

-- Tarif scolaire minimal si school_fee_schedules est vide pour l'école.
-- Aucune facture ni aucun paiement n'est pré-écrit : la recette les crée sous RLS.
INSERT INTO public.school_fee_schedules (school_id, academic_year_id, level_name, fee_type, label, amount_cents, installments_count)
SELECT s.id, y.id, v.level_name, 'tuition', v.label, 150000, 1
FROM public.schools s
JOIN public.academic_years y ON y.school_id = s.id AND y.name = '2026-2027'
JOIN (VALUES
  ('DEMO-HTML-A', '6A', 'DEMO-FEE-SEED-A'),
  ('DEMO-HTML-B', '6A', 'DEMO-FEE-SEED-B')
) AS v(school_code, level_name, label) ON v.school_code = s.code
WHERE NOT EXISTS (
  SELECT 1 FROM public.school_fee_schedules f
  WHERE f.school_id = s.id AND f.label = v.label
);

-- Contrôle : aucun mot de passe n'est lu.
SELECT s.code, count(*) AS roles
FROM public.schools s
JOIN public.school_roles r ON r.school_id = s.id
WHERE s.code IN ('DEMO-HTML-A', 'DEMO-HTML-B', 'DEMO-HTML-C')
GROUP BY s.code
ORDER BY s.code;

SELECT s.code, s.group_id IS NULL AS hors_groupe
FROM public.schools s
WHERE s.code IN ('DEMO-HTML-A', 'DEMO-HTML-B', 'DEMO-HTML-C')
ORDER BY s.code;

SELECT u.email, count(m.id) AS memberships
FROM demo_users u
LEFT JOIN public.memberships m ON m.user_id = u.id AND m.status = 'active'
GROUP BY u.email
ORDER BY u.email;
