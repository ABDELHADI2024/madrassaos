-- 20261202233000_bug010_bug013_fix_v2
DROP POLICY IF EXISTS v4_tenant_boundary ON public.students;
CREATE POLICY v4_tenant_boundary
  ON public.students AS RESTRICTIVE FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_is_member(school_id)
    OR public.is_parent_of_student(id)
    OR public.is_student_self(id)
  );

ALTER POLICY sms_task_assignee_update ON public.school_tasks
  USING (assignee_user_id = auth.uid())
  WITH CHECK (assignee_user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.sms_guard_task_assignee_update()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF TG_OP = 'UPDATE'
     AND NEW.assignee_user_id IS NOT DISTINCT FROM OLD.assignee_user_id
     AND NEW.assignee_user_id = auth.uid()
     AND NOT (
       public.is_platform_admin()
       OR public.v4_has_role(OLD.school_id, ARRAY['owner','director','school_admin','finance','pedagogic_director'])
     ) THEN
    IF NEW.title IS DISTINCT FROM OLD.title
       OR NEW.description IS DISTINCT FROM OLD.description
       OR NEW.priority IS DISTINCT FROM OLD.priority
       OR NEW.due_date IS DISTINCT FROM OLD.due_date
       OR NEW.due_at IS DISTINCT FROM OLD.due_at
       OR NEW.school_id IS DISTINCT FROM OLD.school_id THEN
      RAISE EXCEPTION 'TASK_ASSIGNEE_LIMITED_FIELDS' USING ERRCODE = '42501';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS tg_sms_task_assignee_guard ON public.school_tasks;
CREATE TRIGGER tg_sms_task_assignee_guard
  BEFORE UPDATE ON public.school_tasks
  FOR EACH ROW EXECUTE FUNCTION public.sms_guard_task_assignee_update();

REVOKE ALL ON FUNCTION public.sms_guard_task_assignee_update() FROM PUBLIC, anon, authenticated;