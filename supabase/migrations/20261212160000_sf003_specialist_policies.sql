-- SF003 (PR #23 chantier 2) : politiques additives pour les profils spécialistes.
-- Aucune politique existante n'est modifiée ni supprimée : ces policies permissives
-- ajoutent uniquement le rôle spécialiste de chaque domaine.

drop policy if exists sf003_library_specialist_write on public.library_books;
create policy sf003_library_specialist_write on public.library_books
  for all to authenticated
  using (public.is_platform_admin() or public.has_school_role(school_id, array['librarian']))
  with check (public.is_platform_admin() or public.has_school_role(school_id, array['librarian']));

drop policy if exists sf003_library_loans_specialist_write on public.library_loans;
create policy sf003_library_loans_specialist_write on public.library_loans
  for all to authenticated
  using (public.is_platform_admin() or public.has_school_role(school_id, array['librarian']))
  with check (public.is_platform_admin() or public.has_school_role(school_id, array['librarian']));

drop policy if exists sf003_transport_specialist_write on public.transport_routes;
create policy sf003_transport_specialist_write on public.transport_routes
  for all to authenticated
  using (public.is_platform_admin() or public.has_school_role(school_id, array['transport_manager']))
  with check (public.is_platform_admin() or public.has_school_role(school_id, array['transport_manager']));

drop policy if exists sf003_transport_enroll_specialist_write on public.transport_enrollments;
create policy sf003_transport_enroll_specialist_write on public.transport_enrollments
  for all to authenticated
  using (public.is_platform_admin() or public.has_school_role(school_id, array['transport_manager']))
  with check (public.is_platform_admin() or public.has_school_role(school_id, array['transport_manager']));

drop policy if exists sf003_canteen_specialist_write on public.canteen_menus;
create policy sf003_canteen_specialist_write on public.canteen_menus
  for all to authenticated
  using (public.is_platform_admin() or public.has_school_role(school_id, array['canteen_manager']))
  with check (public.is_platform_admin() or public.has_school_role(school_id, array['canteen_manager']));

drop policy if exists sf003_canteen_reserv_specialist_write on public.canteen_reservations;
create policy sf003_canteen_reserv_specialist_write on public.canteen_reservations
  for all to authenticated
  using (public.is_platform_admin() or public.has_school_role(school_id, array['canteen_manager']))
  with check (public.is_platform_admin() or public.has_school_role(school_id, array['canteen_manager']));

drop policy if exists sf003_infirmary_specialist_write on public.logistics_infirmary;
create policy sf003_infirmary_specialist_write on public.logistics_infirmary
  for all to authenticated
  using (public.is_platform_admin() or public.has_school_role(school_id, array['nurse','medical']))
  with check (public.is_platform_admin() or public.has_school_role(school_id, array['nurse','medical']));

-- Surveillance : enregistrement (surveillant + général) séparé du traitement des justificatifs (général uniquement)
drop policy if exists sf003_attendance_surveillance_write on public.attendance_records;
create policy sf003_attendance_surveillance_write on public.attendance_records
  for all to authenticated
  using (public.is_platform_admin() or public.has_school_role(school_id, array['surveillant','surveillant_general']))
  with check (public.is_platform_admin() or public.has_school_role(school_id, array['surveillant','surveillant_general']));

drop policy if exists sf003_justifications_review_write on public.attendance_justifications;
create policy sf003_justifications_review_write on public.attendance_justifications
  for all to authenticated
  using (public.is_platform_admin() or public.has_school_role(school_id, array['surveillant_general']))
  with check (public.is_platform_admin() or public.has_school_role(school_id, array['surveillant_general']));
