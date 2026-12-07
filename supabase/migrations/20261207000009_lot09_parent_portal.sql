-- LOT-09: Portail Parent (autorisations parentales, justificatifs, isolation familiale)

CREATE TABLE IF NOT EXISTS public.parent_authorizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  academic_year_id UUID REFERENCES public.academic_years(id) ON DELETE SET NULL,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  guardian_user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  authorization_type TEXT NOT NULL CHECK (authorization_type IN ('exit', 'pickup', 'trip', 'medical', 'other')),
  title TEXT NOT NULL,
  details TEXT NOT NULL,
  valid_from DATE,
  valid_until DATE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  reviewed_by UUID REFERENCES public.profiles(id),
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (valid_until IS NULL OR valid_from IS NULL OR valid_until >= valid_from)
);

CREATE INDEX IF NOT EXISTS idx_parent_authorizations_school_student
  ON public.parent_authorizations (school_id, student_id, created_at DESC);

ALTER TABLE public.parent_authorizations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS parent_authorizations_select_scoped ON public.parent_authorizations;
CREATE POLICY parent_authorizations_select_scoped
  ON public.parent_authorizations FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_is_office_staff(school_id)
    OR public.is_parent_of_student(student_id)
  );

DROP POLICY IF EXISTS parent_authorizations_insert_scoped ON public.parent_authorizations;
CREATE POLICY parent_authorizations_insert_scoped
  ON public.parent_authorizations FOR INSERT TO authenticated
  WITH CHECK (
    guardian_user_id = auth.uid()
    AND public.is_parent_of_student(student_id)
    AND EXISTS (
      SELECT 1 FROM public.students s
       WHERE s.id = student_id AND s.school_id = parent_authorizations.school_id
    )
  );

DROP POLICY IF EXISTS parent_authorizations_update_staff ON public.parent_authorizations;
CREATE POLICY parent_authorizations_update_staff
  ON public.parent_authorizations FOR UPDATE TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_office_staff(school_id))
  WITH CHECK (public.is_platform_admin() OR public.v4_is_office_staff(school_id));
