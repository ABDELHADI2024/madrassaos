-- seed.local.sql — BASE LOCALE JETABLE UNIQUEMENT
-- Données fictives pour élèves, classes, admissions.
-- Aucun compte Auth, aucun mot de passe, aucune école réelle.
-- Ne pas exécuter sur DEV distant, STAGING, PRODUCTION, ni sur le projet HTML.

BEGIN;

INSERT INTO public.schools (
  id, name, slug, code, official_name, commercial_name, city, status, enabled_modules
) VALUES
  (
    '00000000-0000-4000-8000-0000000000a1',
    'École locale A',
    'ecole-locale-a',
    'LOCAL-DEMO-A',
    'École locale A',
    'École locale A',
    'Casablanca',
    'active',
    ARRAY['M01','M02','M03','M04','M05','M06','M07','M08','M09','M10','M11','M12','M13','M14']
  ),
  (
    '00000000-0000-4000-8000-0000000000b1',
    'École locale B',
    'ecole-locale-b',
    'LOCAL-DEMO-B',
    'École locale B',
    'École locale B',
    'Rabat',
    'active',
    ARRAY['M01','M02','M03','M04','M05','M06','M14']
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.academic_years (
  id, school_id, name, label, code, starts_on, ends_on, status, is_current
) VALUES
  (
    '00000000-0000-4000-8000-0000000000a2',
    '00000000-0000-4000-8000-0000000000a1',
    '2026-2027',
    '2026-2027',
    '2026-2027',
    '2026-09-01',
    '2027-07-15',
    'active',
    TRUE
  ),
  (
    '00000000-0000-4000-8000-0000000000b2',
    '00000000-0000-4000-8000-0000000000b1',
    '2026-2027',
    '2026-2027',
    '2026-2027',
    '2026-09-01',
    '2027-07-15',
    'active',
    TRUE
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.classes (
  id, school_id, academic_year_id, name, level, level_name, capacity, max_students
) VALUES
  (
    '00000000-0000-4000-8000-0000000000a3',
    '00000000-0000-4000-8000-0000000000a1',
    '00000000-0000-4000-8000-0000000000a2',
    '6A',
    'primaire',
    '6ème année primaire',
    30,
    30
  ),
  (
    '00000000-0000-4000-8000-0000000000a4',
    '00000000-0000-4000-8000-0000000000a1',
    '00000000-0000-4000-8000-0000000000a2',
    '6B',
    'primaire',
    '6ème année primaire',
    28,
    28
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.students (
  id, school_id, class_id, matricule, student_number, first_name, last_name, gender, birth_date, status
) VALUES
  (
    '00000000-0000-4000-8000-0000000000a5',
    '00000000-0000-4000-8000-0000000000a1',
    '00000000-0000-4000-8000-0000000000a3',
    'LOC-A-001',
    'LOC-A-001',
    'Amine',
    'Benali',
    'M',
    '2014-03-12',
    'active'
  ),
  (
    '00000000-0000-4000-8000-0000000000a6',
    '00000000-0000-4000-8000-0000000000a1',
    '00000000-0000-4000-8000-0000000000a3',
    'LOC-A-002',
    'LOC-A-002',
    'Sara',
    'El Idrissi',
    'F',
    '2014-07-08',
    'active'
  ),
  (
    '00000000-0000-4000-8000-0000000000b5',
    '00000000-0000-4000-8000-0000000000b1',
    NULL,
    'LOC-B-001',
    'LOC-B-001',
    'Yassine',
    'Kadiri',
    'M',
    '2013-11-02',
    'active'
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.guardians (
  id, school_id, full_name, phone, email
) VALUES
  (
    '00000000-0000-4000-8000-0000000000a7',
    '00000000-0000-4000-8000-0000000000a1',
    'Nadia Benali',
    '0600000001',
    'nadia.benali@example.test'
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.student_guardians (
  id, school_id, student_id, guardian_id, relationship, is_primary
) VALUES
  (
    '00000000-0000-4000-8000-0000000000a8',
    '00000000-0000-4000-8000-0000000000a1',
    '00000000-0000-4000-8000-0000000000a5',
    '00000000-0000-4000-8000-0000000000a7',
    'mother',
    TRUE
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.enrollments (
  id, school_id, student_id, academic_year_id, class_id, status
) VALUES
  (
    '00000000-0000-4000-8000-0000000000a9',
    '00000000-0000-4000-8000-0000000000a1',
    '00000000-0000-4000-8000-0000000000a5',
    '00000000-0000-4000-8000-0000000000a2',
    '00000000-0000-4000-8000-0000000000a3',
    'enrolled'
  ),
  (
    '00000000-0000-4000-8000-0000000000aa',
    '00000000-0000-4000-8000-0000000000a1',
    '00000000-0000-4000-8000-0000000000a6',
    '00000000-0000-4000-8000-0000000000a2',
    '00000000-0000-4000-8000-0000000000a3',
    'enrolled'
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.admissions (
  id, school_id, target_academic_year_id, candidate_first_name, candidate_last_name,
  desired_level, guardian_name, guardian_phone, stage
) VALUES
  (
    '00000000-0000-4000-8000-0000000000ab',
    '00000000-0000-4000-8000-0000000000a1',
    '00000000-0000-4000-8000-0000000000a2',
    'Lina',
    'Mansouri',
    '6ème année primaire',
    'Karim Mansouri',
    '0600000002',
    'submitted'
  ),
  (
    '00000000-0000-4000-8000-0000000000ac',
    '00000000-0000-4000-8000-0000000000a1',
    '00000000-0000-4000-8000-0000000000a2',
    'Omar',
    'Tazi',
    '6ème année primaire',
    'Salma Tazi',
    '0600000003',
    'accepted'
  )
ON CONFLICT (id) DO NOTHING;

COMMIT;
