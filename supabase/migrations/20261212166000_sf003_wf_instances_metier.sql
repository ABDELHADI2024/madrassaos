-- SF003-L06 suite : les déclenchements automatiques partent des rôles métier
-- (finance pour facturation, teacher pour devoirs/notes, parent pour autorisations).
-- La policy de gestion des instances est récréée avec ces rôles en plus des précédents.

drop policy if exists sf003_wf_instances_manage on public.workflow_instances;
create policy sf003_wf_instances_manage on public.workflow_instances
  for all to authenticated
  using (public.is_platform_admin() or public.is_school_owner(school_id) or public.has_school_role(school_id, array['owner','director','school_admin','secretary','admissions','surveillant','surveillant_general','finance','teacher','parent','pedagogic_director']))
  with check (public.is_platform_admin() or public.is_school_owner(school_id) or public.has_school_role(school_id, array['owner','director','school_admin','secretary','admissions','surveillant','surveillant_general','finance','teacher','parent','pedagogic_director']));
