-- 20261202231000_bug009_bug010_admissions_tasks
-- BUG-009: empecher les admissions dupliquees (meme candidat, meme ecole/annee, meme tuteur).
CREATE UNIQUE INDEX IF NOT EXISTS admissions_school_year_candidate_guardian_unique
  ON public.admissions (school_id, target_academic_year_id, lower(candidate_first_name), lower(candidate_last_name), coalesce(guardian_phone,''))
  WHERE stage <> 'converted';

-- BUG-010: l'assigne peut mettre a jour SES taches dans son etablissement.
CREATE POLICY sms_task_assignee_update
  ON public.school_tasks
  FOR UPDATE TO authenticated
  USING (assignee_user_id = auth.uid() AND public.v4_is_member(school_id))
  WITH CHECK (assignee_user_id = auth.uid() AND public.v4_is_member(school_id));