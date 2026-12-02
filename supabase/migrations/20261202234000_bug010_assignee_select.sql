-- 20261202234000_bug010_assignee_select
-- L'assigne doit voir ses taches pour pouvoir les traiter.
CREATE POLICY sms_task_assignee_select
  ON public.school_tasks
  FOR SELECT TO authenticated
  USING (assignee_user_id = auth.uid());