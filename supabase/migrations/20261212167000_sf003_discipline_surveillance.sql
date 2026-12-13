-- SF003 (PR #23 chantier 3) : les policies historiques de discipline_events ne
-- connaissent pas les rôles surveillance ajoutés au référentiel.
-- Policy additive uniquement (aucune policy existante n'est modifiée) :
-- enregistrement réservé au surveillant général, lecture étendue aux deux rôles.

drop policy if exists sf003_discipline_surveillance_write on public.discipline_events;
create policy sf003_discipline_surveillance_write on public.discipline_events
  for all to authenticated
  using (public.is_platform_admin() or public.has_school_role(school_id, array['surveillant_general']))
  with check (public.is_platform_admin() or public.has_school_role(school_id, array['surveillant_general']));

drop policy if exists sf003_discipline_surveillance_read on public.discipline_events;
create policy sf003_discipline_surveillance_read on public.discipline_events
  for select to authenticated
  using (public.is_platform_admin() or public.has_school_role(school_id, array['surveillant','surveillant_general']));
