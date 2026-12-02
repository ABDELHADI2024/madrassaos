-- =============================================================================
-- SMS PRO — GOV-TSK : Tâches manuelles/automatiques, échéances, workflows légers
-- Migration additive. À valider par CTO avant application DEV.
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.school_tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  status text NOT NULL DEFAULT 'open'
    CHECK (status IN ('open', 'in_progress', 'blocked', 'done', 'cancelled')),
  priority text NOT NULL DEFAULT 'normal'
    CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
  due_at timestamptz,
  assignee_user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  related_entity_type text,
  related_entity_id uuid,
  escalated_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_school_tasks_school_status
  ON public.school_tasks (school_id, status);
CREATE INDEX IF NOT EXISTS idx_school_tasks_assignee
  ON public.school_tasks (assignee_user_id)
  WHERE assignee_user_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_school_tasks_due
  ON public.school_tasks (school_id, due_at)
  WHERE due_at IS NOT NULL AND status NOT IN ('done', 'cancelled');

ALTER TABLE public.school_tasks ENABLE ROW LEVEL SECURITY;

-- Politiques basiques (membership school)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'school_tasks' AND policyname = 'school_tasks_select_member'
  ) THEN
    CREATE POLICY school_tasks_select_member ON public.school_tasks
      FOR SELECT TO authenticated
      USING (
        public.is_platform_admin()
        OR EXISTS (
          SELECT 1 FROM public.memberships m
          WHERE m.school_id = school_tasks.school_id
            AND m.user_id = auth.uid()
            AND m.status = 'active'
        )
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'school_tasks' AND policyname = 'school_tasks_write_member'
  ) THEN
    CREATE POLICY school_tasks_write_member ON public.school_tasks
      FOR ALL TO authenticated
      USING (
        public.is_platform_admin()
        OR EXISTS (
          SELECT 1 FROM public.memberships m
          WHERE m.school_id = school_tasks.school_id
            AND m.user_id = auth.uid()
            AND m.status = 'active'
        )
      )
      WITH CHECK (
        public.is_platform_admin()
        OR EXISTS (
          SELECT 1 FROM public.memberships m
          WHERE m.school_id = school_tasks.school_id
            AND m.user_id = auth.uid()
            AND m.status = 'active'
        )
      );
  END IF;
EXCEPTION WHEN others THEN
  RAISE NOTICE 'RLS school_tasks: %', SQLERRM;
END $$;

COMMENT ON TABLE public.school_tasks IS 'GOV-TSK — Tâches manuelles et automatiques, échéances et escalades';
