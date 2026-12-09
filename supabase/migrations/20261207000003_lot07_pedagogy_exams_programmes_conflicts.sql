-- =============================================================================
-- LOT-07 : Pédagogie et vie scolaire
-- Examens, convocations, placement, programmes, objectifs d'apprentissage,
-- détection de conflits emplois du temps (enseignant/classe/salle).
-- Projet DEV officiel : jnqxiggbzpbrbuydvlwf
-- Migration additive, rétrocompatible.
-- =============================================================================

-- 1. Examens / sessions d'examen
CREATE TABLE IF NOT EXISTS public.exam_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  academic_year_id UUID NOT NULL REFERENCES public.academic_years(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('midterm', 'final', 'mock', 'standardized')),
  level TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'planned' CHECK (status IN ('planned', 'ongoing', 'completed', 'cancelled')),
  starts_on DATE NOT NULL,
  ends_on DATE NOT NULL,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_exam_sessions_school ON public.exam_sessions(school_id);
CREATE INDEX IF NOT EXISTS idx_exam_sessions_year ON public.exam_sessions(academic_year_id);

-- 2. Épreuves (liées à une session, une classe, une matière, un créneau)
CREATE TABLE IF NOT EXISTS public.exams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  exam_session_id UUID NOT NULL REFERENCES public.exam_sessions(id) ON DELETE CASCADE,
  class_id UUID NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
  subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  start_time TIME WITHOUT TIME ZONE NOT NULL,
  end_time TIME WITHOUT TIME ZONE NOT NULL,
  exam_date DATE NOT NULL,
  duration_minutes INTEGER NOT NULL CHECK (duration_minutes > 0),
  room_id UUID REFERENCES public.rooms(id) ON DELETE SET NULL,
  supervising_user_ids UUID[] NOT NULL DEFAULT ARRAY[]::UUID[],
  status TEXT NOT NULL DEFAULT 'planned' CHECK (status IN ('planned', 'ongoing', 'completed', 'cancelled')),
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (end_time > start_time)
);

CREATE INDEX IF NOT EXISTS idx_exams_school ON public.exams(school_id);
CREATE INDEX IF NOT EXISTS idx_exams_session ON public.exams(exam_session_id);
CREATE INDEX IF NOT EXISTS idx_exams_class ON public.exams(class_id);
CREATE INDEX IF NOT EXISTS idx_exams_date ON public.exams(exam_date);

-- 3. Convocations (summons) élèves
CREATE TABLE IF NOT EXISTS public.exam_summons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  exam_id UUID NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  room_id UUID REFERENCES public.rooms(id) ON DELETE SET NULL,
  seat_number TEXT,
  sent_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'sent' CHECK (status IN ('sent', 'delivered', 'failed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (exam_id, student_id)
);

CREATE INDEX IF NOT EXISTS idx_exam_summons_exam ON public.exam_summons(exam_id);
CREATE INDEX IF NOT EXISTS idx_exam_summons_student ON public.exam_summons(student_id);

-- 4. Placement / assises en salle
CREATE TABLE IF NOT EXISTS public.exam_seating (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  exam_id UUID NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
  room_id UUID NOT NULL REFERENCES public.rooms(id) ON DELETE CASCADE,
  capacity INTEGER NOT NULL DEFAULT 30 CHECK (capacity > 0),
  assigned INTEGER NOT NULL DEFAULT 0 CHECK (assigned >= 0),
  layout TEXT NOT NULL DEFAULT 'classic',
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  published_at TIMESTAMPTZ,
  UNIQUE (exam_id, room_id)
);

CREATE INDEX IF NOT EXISTS idx_exam_seating_exam ON public.exam_seating(exam_id);

-- 5. Programmes pédagogiques (référentiel de matières par niveau/trimestre)
CREATE TABLE IF NOT EXISTS public.programmes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  academic_year_id UUID NOT NULL REFERENCES public.academic_years(id) ON DELETE CASCADE,
  class_id UUID NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
  subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  term INTEGER NOT NULL CHECK (term IN (1, 2, 3)),
  title TEXT NOT NULL,
  description TEXT,
  hours_planned INTEGER NOT NULL DEFAULT 0 CHECK (hours_planned >= 0),
  hours_completed INTEGER NOT NULL DEFAULT 0 CHECK (hours_completed >= 0),
  status TEXT NOT NULL DEFAULT 'planned' CHECK (status IN ('planned', 'in_progress', 'completed')),
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (class_id, subject_id, term, academic_year_id)
);

CREATE INDEX IF NOT EXISTS idx_programmes_school ON public.programmes(school_id);
CREATE INDEX IF NOT EXISTS idx_programmes_class ON public.programmes(class_id);
CREATE INDEX IF NOT EXISTS idx_programmes_subject ON public.programmes(subject_id);

-- 6. Objectifs d'apprentissage (taxonomie de Bloom)
CREATE TABLE IF NOT EXISTS public.learning_objectives (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  programme_id UUID NOT NULL REFERENCES public.programmes(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  description TEXT NOT NULL,
  domain TEXT NOT NULL,
  bloom_level TEXT NOT NULL CHECK (bloom_level IN ('remember', 'understand', 'apply', 'analyze', 'evaluate', 'create')),
  level TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (programme_id, code)
);

CREATE INDEX IF NOT EXISTS idx_learning_objectives_programme ON public.learning_objectives(programme_id);

-- 7. Progression des objectifs par élève
CREATE TABLE IF NOT EXISTS public.student_objective_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  learning_objective_id UUID NOT NULL REFERENCES public.learning_objectives(id) ON DELETE CASCADE,
  term INTEGER NOT NULL CHECK (term IN (1, 2, 3)),
  status TEXT NOT NULL DEFAULT 'not_started' CHECK (status IN ('not_started', 'in_progress', 'completed')),
  assessed_by UUID REFERENCES public.profiles(id),
  assessed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (student_id, learning_objective_id, term)
);

CREATE INDEX IF NOT EXISTS idx_student_objective_progress_student ON public.student_objective_progress(student_id);

-- 8. RLS sur les nouvelles tables
ALTER TABLE public.exam_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_summons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_seating ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.programmes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_objectives ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_objective_progress ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'exam_sessions' AND policyname = 'School members can read exam_sessions') THEN
    CREATE POLICY "School members can read exam_sessions" ON public.exam_sessions
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'exam_sessions' AND policyname = 'School staff can manage exam_sessions') THEN
    CREATE POLICY "School staff can manage exam_sessions" ON public.exam_sessions
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'teacher']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'teacher']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'exams' AND policyname = 'School members can read exams') THEN
    CREATE POLICY "School members can read exams" ON public.exams
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'exams' AND policyname = 'School staff can manage exams') THEN
    CREATE POLICY "School staff can manage exams" ON public.exams
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'teacher']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'teacher']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'exam_summons' AND policyname = 'School members can read exam_summons') THEN
    CREATE POLICY "School members can read exam_summons" ON public.exam_summons
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'exam_summons' AND policyname = 'School staff can manage exam_summons') THEN
    CREATE POLICY "School staff can manage exam_summons" ON public.exam_summons
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'teacher']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'teacher']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'exam_seating' AND policyname = 'School members can read exam_seating') THEN
    CREATE POLICY "School members can read exam_seating" ON public.exam_seating
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'exam_seating' AND policyname = 'School staff can manage exam_seating') THEN
    CREATE POLICY "School staff can manage exam_seating" ON public.exam_seating
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'teacher']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'teacher']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'programmes' AND policyname = 'School members can read programmes') THEN
    CREATE POLICY "School members can read programmes" ON public.programmes
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'programmes' AND policyname = 'School staff can manage programmes') THEN
    CREATE POLICY "School staff can manage programmes" ON public.programmes
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'teacher']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'teacher']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'learning_objectives' AND policyname = 'School members can read learning_objectives') THEN
    CREATE POLICY "School members can read learning_objectives" ON public.learning_objectives
      FOR SELECT TO authenticated
      USING (
        EXISTS (
          SELECT 1 FROM public.programmes p
           WHERE p.id = learning_objectives.programme_id
             AND (public.is_platform_admin()
                  OR public.is_strict_school_owner(p.school_id)
                  OR public.has_school_membership(p.school_id))
        )
      );
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'learning_objectives' AND policyname = 'School staff can manage learning_objectives') THEN
    CREATE POLICY "School staff can manage learning_objectives" ON public.learning_objectives
      FOR ALL TO authenticated
      USING (
        EXISTS (
          SELECT 1 FROM public.programmes p
           WHERE p.id = learning_objectives.programme_id
             AND (public.is_platform_admin()
                  OR public.is_strict_school_owner(p.school_id)
                  OR public.has_school_role(p.school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'teacher']))
        )
      )
      WITH CHECK (
        EXISTS (
          SELECT 1 FROM public.programmes p
           WHERE p.id = learning_objectives.programme_id
             AND (public.is_platform_admin()
                  OR public.is_strict_school_owner(p.school_id)
                  OR public.has_school_role(p.school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'teacher']))
        )
      );
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'student_objective_progress' AND policyname = 'School members can read student_objective_progress') THEN
    CREATE POLICY "School members can read student_objective_progress" ON public.student_objective_progress
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'student_objective_progress' AND policyname = 'School staff can manage student_objective_progress') THEN
    CREATE POLICY "School staff can manage student_objective_progress" ON public.student_objective_progress
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'teacher']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'teacher']));
  END IF;
END $$;

-- 9. Fonction de détection de conflits emplois du temps (enseignant / classe / salle)
CREATE OR REPLACE FUNCTION public.detect_timetable_conflicts(
  p_school_id UUID,
  p_class_id UUID,
  p_teacher_user_id UUID,
  p_room_id UUID,
  p_day_of_week INTEGER,
  p_start_time TIME WITHOUT TIME ZONE,
  p_end_time TIME WITHOUT TIME ZONE,
  p_exclude_slot_id UUID DEFAULT NULL
)
RETURNS TABLE (
  conflict_type TEXT,
  conflicting_slot_id UUID,
  conflicting_class_id UUID,
  conflicting_teacher_id UUID,
  conflicting_room_id UUID,
  message TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  RETURN QUERY
  SELECT
    'teacher' AS conflict_type,
    ts.id AS conflicting_slot_id,
    ts.class_id AS conflicting_class_id,
    ts.teacher_user_id AS conflicting_teacher_id,
    ts.room_id AS conflicting_room_id,
    'Conflit enseignant : déjà affecté sur ce créneau' AS message
  FROM public.timetable_slots ts
  WHERE ts.school_id = p_school_id
    AND ts.teacher_user_id = p_teacher_user_id
    AND ts.day_of_week = p_day_of_week
    AND ts.start_time < p_end_time
    AND ts.end_time > p_start_time
    AND (p_exclude_slot_id IS NULL OR ts.id <> p_exclude_slot_id);

  RETURN QUERY
  SELECT
    'class' AS conflict_type,
    ts.id AS conflicting_slot_id,
    ts.class_id AS conflicting_class_id,
    ts.teacher_user_id AS conflicting_teacher_id,
    ts.room_id AS conflicting_room_id,
    'Conflit classe : déjà occupée sur ce créneau' AS message
  FROM public.timetable_slots ts
  WHERE ts.school_id = p_school_id
    AND ts.class_id = p_class_id
    AND ts.day_of_week = p_day_of_week
    AND ts.start_time < p_end_time
    AND ts.end_time > p_start_time
    AND (p_exclude_slot_id IS NULL OR ts.id <> p_exclude_slot_id);

  RETURN QUERY
  SELECT
    'room' AS conflict_type,
    ts.id AS conflicting_slot_id,
    ts.class_id AS conflicting_class_id,
    ts.teacher_user_id AS conflicting_teacher_id,
    ts.room_id AS conflicting_room_id,
    'Conflit salle : déjà occupée sur ce créneau' AS message
  FROM public.timetable_slots ts
  WHERE ts.school_id = p_school_id
    AND ts.room_id = p_room_id
    AND ts.day_of_week = p_day_of_week
    AND ts.start_time < p_end_time
    AND ts.end_time > p_start_time
    AND (p_exclude_slot_id IS NULL OR ts.id <> p_exclude_slot_id);
END;
$$;

REVOKE ALL ON FUNCTION public.detect_timetable_conflicts(UUID, UUID, UUID, UUID, INTEGER, TIME WITHOUT TIME ZONE, TIME WITHOUT TIME ZONE, UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.detect_timetable_conflicts(UUID, UUID, UUID, UUID, INTEGER, TIME WITHOUT TIME ZONE, TIME WITHOUT TIME ZONE, UUID) TO authenticated, service_role;

-- 10. Trigger de prévention des conflits sur insertion/mise à jour des créneaux
CREATE OR REPLACE FUNCTION public.tg_prevent_timetable_conflicts()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_conflict_count INTEGER;
BEGIN
  SELECT COUNT(*) INTO v_conflict_count
  FROM public.detect_timetable_conflicts(
    NEW.school_id,
    NEW.class_id,
    NEW.teacher_user_id,
    NEW.room_id,
    NEW.day_of_week,
    NEW.start_time,
    NEW.end_time,
    NEW.id
  );

  IF v_conflict_count > 0 THEN
    RAISE EXCEPTION 'TIMETABLE_CONFLICT: Un enseignant, une classe ou une salle est déjà affecté sur ce créneau' USING ERRCODE = '23514';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS tg_prevent_timetable_conflicts ON public.timetable_slots;
CREATE TRIGGER tg_prevent_timetable_conflicts
  BEFORE INSERT OR UPDATE ON public.timetable_slots
  FOR EACH ROW EXECUTE FUNCTION public.tg_prevent_timetable_conflicts();

-- 11. Grants
GRANT SELECT, INSERT, UPDATE, DELETE ON public.exam_sessions TO authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.exams TO authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.exam_summons TO authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.exam_seating TO authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.programmes TO authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.learning_objectives TO authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.student_objective_progress TO authenticated, service_role;

COMMENT ON TABLE public.exam_sessions IS 'Sessions d\'examen (trimestrielles, finales, blanc, standardisées)';
COMMENT ON TABLE public.exams IS 'Épreuves individuelles liées à une session, classe, matière, créneau';
COMMENT ON TABLE public.exam_summons IS 'Convocations élèves aux examens';
COMMENT ON TABLE public.exam_seating IS 'Placement / assises des élèves en salle d\'examen';
COMMENT ON TABLE public.programmes IS 'Programmes pédagogiques par classe, matière, trimestre';
COMMENT ON TABLE public.learning_objectives IS 'Objectifs d\'apprentissage (taxonomie de Bloom) liés aux programmes';
COMMENT ON TABLE public.student_objective_progress IS 'Progression des objectifs par élève';
COMMENT ON FUNCTION public.detect_timetable_conflicts IS 'Détecte les conflits enseignant/classe/salle sur un créneau horaire';
COMMENT ON TRIGGER tg_prevent_timetable_conflicts ON public.timetable_slots IS 'Empêche la création/modification de créneaux en conflit';