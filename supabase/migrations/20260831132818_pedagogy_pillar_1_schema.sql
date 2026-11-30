-- Remote migration 20260831132818 (pedagogy_pillar_1_schema)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

-- Pillier 1 Pédagogie : algèbre additions sur classes, subjects, students + table class_subjects

-- ── 1. CLASSES : colonnes manquantes ─────────────────────────────────────────
ALTER TABLE classes
  ADD COLUMN IF NOT EXISTS max_students INTEGER,
  ADD COLUMN IF NOT EXISTS main_teacher_id UUID;

-- ── 2. SUBJECTS : colonnes manquantes ────────────────────────────────────────
ALTER TABLE subjects
  ADD COLUMN IF NOT EXISTS coefficient NUMERIC DEFAULT 1.0,
  ADD COLUMN IF NOT EXISTS default_color VARCHAR DEFAULT '#4F46E5';

-- ── 3. STUDENTS : colonne statut ─────────────────────────────────────────────
ALTER TABLE students
  ADD COLUMN IF NOT EXISTS status VARCHAR DEFAULT 'active'
    CHECK (status IN ('active', 'suspended', 'inactive'));

-- Index de support
CREATE INDEX IF NOT EXISTS idx_classes_school ON classes(school_id);
CREATE INDEX IF NOT EXISTS idx_subjects_school ON subjects(school_id);
CREATE INDEX IF NOT EXISTS idx_students_school ON students(school_id);

-- ── 4. CLASS_SUBJECTS : table de liaison (matières par classe) ───────────────
CREATE TABLE IF NOT EXISTS class_subjects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  class_id UUID NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  subject_id UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  teacher_id UUID,
  coefficient NUMERIC DEFAULT 1.0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (class_id, subject_id)
);

CREATE INDEX IF NOT EXISTS idx_class_subjects_class ON class_subjects(class_id);
CREATE INDEX IF NOT EXISTS idx_class_subjects_subject ON class_subjects(subject_id);

-- ── 5. RLS sur class_subjects (cohérent avec les autres tables école) ───────
ALTER TABLE class_subjects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "School members can read class_subjects" ON class_subjects;
DROP POLICY IF EXISTS "School members can insert class_subjects" ON class_subjects;
DROP POLICY IF EXISTS "School members can update class_subjects" ON class_subjects;
DROP POLICY IF EXISTS "School members can delete class_subjects" ON class_subjects;

CREATE POLICY "School members can read class_subjects" ON class_subjects
  FOR SELECT
  USING (public.is_super_admin() OR public.is_school_member(
    (SELECT school_id FROM classes WHERE classes.id = class_subjects.class_id)
  ));

CREATE POLICY "School members can insert class_subjects" ON class_subjects
  FOR INSERT
  WITH CHECK (public.is_super_admin() OR public.is_school_member(
    (SELECT school_id FROM classes WHERE classes.id = class_subjects.class_id)
  ));

CREATE POLICY "School members can update class_subjects" ON class_subjects
  FOR UPDATE
  USING (public.is_super_admin() OR public.is_school_member(
    (SELECT school_id FROM classes WHERE classes.id = class_subjects.class_id)
  ))
  WITH CHECK (public.is_super_admin() OR public.is_school_member(
    (SELECT school_id FROM classes WHERE classes.id = class_subjects.class_id)
  ));

CREATE POLICY "School members can delete class_subjects" ON class_subjects
  FOR DELETE
  USING (public.is_super_admin() OR public.is_school_member(
    (SELECT school_id FROM classes WHERE classes.id = class_subjects.class_id)
  ));

-- ── 6. Contrainte UNIQUE composite sur students (déjà en place, garantie) ───
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'students_school_id_matricule_key' AND conrelid = 'students'::regclass
  ) THEN
    ALTER TABLE students ADD CONSTRAINT students_school_id_matricule_key UNIQUE (school_id, matricule);
  END IF;
END;
$$;
