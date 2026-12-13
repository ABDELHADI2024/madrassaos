-- SF003 (PR #23 chantier 3) : lecture des inscriptions/élèves pour les profils spécialistes.
-- Additif uniquement : aucune politique existante n'est modifiée.
-- Sans cela, les écrans présence/bibliothèque/transport/cantine/santé s'affichent vides
-- pour les spécialistes (leurs rôles n'apparaissent pas dans les policies historiques).

drop policy if exists sf003_enrollments_specialist_read on public.enrollments;
create policy sf003_enrollments_specialist_read on public.enrollments
  for select to authenticated
  using (public.is_platform_admin() or public.has_school_role(school_id, array['surveillant','surveillant_general','hr','communication','librarian','transport_manager','canteen_manager','nurse']));

drop policy if exists sf003_students_specialist_read on public.students;
create policy sf003_students_specialist_read on public.students
  for select to authenticated
  using (public.is_platform_admin() or public.has_school_role(school_id, array['surveillant','surveillant_general','hr','communication','librarian','transport_manager','canteen_manager','nurse']));
