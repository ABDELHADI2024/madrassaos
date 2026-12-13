-- SF003-L06 suite : les surveillants déclenchent le circuit Absences via leurs actions
-- métier ; la policy de gestion des instances doit les inclure (création/lecture).

drop policy if exists sf003_wf_instances_manage on public.workflow_instances;
create policy sf003_wf_instances_manage on public.workflow_instances
  for all to authenticated
  using (public.is_platform_admin() or public.is_school_owner(school_id) or public.has_school_role(school_id, array['owner','director','school_admin','secretary','admissions','surveillant','surveillant_general']))
  with check (public.is_platform_admin() or public.is_school_owner(school_id) or public.has_school_role(school_id, array['owner','director','school_admin','secretary','admissions','surveillant','surveillant_general']));
