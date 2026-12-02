-- Tour 13 - correctif détecté par la recette (T8) :
-- le propriétaire de l'école ne pouvait pas lire les factures de son école,
-- la policy permissive de lecture n'incluant pas le rôle 'owner'
-- (résolu depuis schools.owner_user_id par v4_direct_roles).
-- La frontière restrictive v4_tenant_boundary reste inchangée.
-- Appliquée en DEV : version 20261202220653.

drop policy if exists "v1_finance_staff_select" on public.invoices;
create policy "v1_finance_staff_select" on public.invoices
  for select to authenticated
  using (public.v4_has_role(school_id, array['owner','finance','school_admin','director']));
