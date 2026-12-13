-- SF003 (PR #23 chantier 3) : le surveillant qui enregistre une absence doit pouvoir
-- notifier le parent ; la policy historique réservait l'insertion aux managers.
-- Policy additive uniquement (aucune policy existante n'est modifiée).

drop policy if exists sf003_notif_surveillance_insert on public.notifications_log;
create policy sf003_notif_surveillance_insert on public.notifications_log
  for insert to authenticated
  with check (
    public.is_platform_admin()
    or public.has_school_role(school_id, array['surveillant','surveillant_general'])
  );
