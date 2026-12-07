-- Extend existing school_tasks without replacing historical columns or policies.
ALTER TABLE public.school_tasks
 ADD COLUMN IF NOT EXISTS description text,
 ADD COLUMN IF NOT EXISTS priority text NOT NULL DEFAULT 'normal' CHECK (priority IN ('low','normal','high','urgent')),
 ADD COLUMN IF NOT EXISTS due_at timestamptz,
 ADD COLUMN IF NOT EXISTS assignee_user_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
 ADD COLUMN IF NOT EXISTS escalated_at timestamptz,
 ADD COLUMN IF NOT EXISTS completed_at timestamptz,
 ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();
ALTER TABLE public.school_tasks DROP CONSTRAINT school_tasks_status_check;
ALTER TABLE public.school_tasks ADD CONSTRAINT school_tasks_status_check CHECK (status IN ('todo','open','in_progress','blocked','done','cancelled'));
ALTER TABLE public.school_tasks ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS school_tasks_write_member ON public.school_tasks;
DROP POLICY IF EXISTS school_tasks_select_member ON public.school_tasks;
-- Preserve existing manager authorization; do not grant writes to all members.
CREATE INDEX IF NOT EXISTS idx_school_tasks_school_status ON public.school_tasks(school_id,status);
CREATE INDEX IF NOT EXISTS idx_school_tasks_due ON public.school_tasks(school_id,due_at) WHERE due_at IS NOT NULL AND status NOT IN ('done','cancelled');
