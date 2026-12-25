-- Users who submit a request need access to their own tracking row only.
-- Managing definitions and managing instances share the same school boundary.
BEGIN;
DROP POLICY IF EXISTS sf003_wf_instances_select ON public.workflow_instances;
DROP POLICY IF EXISTS sf003_wf_instances_manage ON public.workflow_instances;
CREATE POLICY wf_admin ON public.workflow_instances FOR ALL TO authenticated
 USING (public.is_platform_admin() OR public.is_school_owner(school_id)
   OR public.has_school_role(school_id,ARRAY['owner','director','school_admin']))
 WITH CHECK ((public.is_platform_admin() OR public.is_school_owner(school_id)
   OR public.has_school_role(school_id,ARRAY['owner','director','school_admin']))
   AND EXISTS (SELECT 1 FROM public.workflow_definitions d
     WHERE d.id=workflow_instances.definition_id AND d.school_id=workflow_instances.school_id
       AND d.version=workflow_instances.definition_version));
CREATE POLICY wf_own_read ON public.workflow_instances FOR SELECT TO authenticated
 USING (started_by=auth.uid() AND public.has_school_membership(school_id));
CREATE POLICY wf_own_start ON public.workflow_instances FOR INSERT TO authenticated
 WITH CHECK (started_by=auth.uid() AND current_step_order=1
   AND public.has_school_membership(school_id)
   AND EXISTS (SELECT 1 FROM public.workflow_definitions d
      WHERE d.id=workflow_instances.definition_id AND d.school_id=workflow_instances.school_id
        AND d.version=workflow_instances.definition_version AND d.is_active
        AND ( (status='running' AND completed_at IS NULL)
          OR (d.code='facturation' AND status='completed' AND completed_at IS NOT NULL))
        AND public.has_school_role(d.school_id, CASE
          WHEN d.code='autorisations_parentales' THEN ARRAY['parent']
          WHEN d.code IN ('notes','devoir','bulletins','planning') THEN ARRAY['teacher','pedagogic_director']
          WHEN d.code IN ('absences','discipline') THEN ARRAY['teacher','pedagogic_director','surveillant','surveillant_general','surveillant.general']
          WHEN d.code IN ('facturation','depenses') THEN ARRAY['finance']
          WHEN d.code='admission' THEN ARRAY['secretary','admissions']
          WHEN d.code='rh_conges' THEN ARRAY['hr']
          WHEN d.code='sante' THEN ARRAY['nurse']
          WHEN d.code='bibliotheque' THEN ARRAY['librarian']
          WHEN d.code='transport' THEN ARRAY['transport','transport_manager']
          WHEN d.code='cantine' THEN ARRAY['canteen','canteen_manager']
          WHEN d.code='documents' THEN ARRAY['secretary','admissions','finance','hr','pedagogic_director']
          ELSE ARRAY[]::text[] END)));
COMMIT;
