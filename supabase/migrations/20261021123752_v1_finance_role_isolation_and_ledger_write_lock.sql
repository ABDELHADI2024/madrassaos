-- Remote migration 20261021123752 (v1_finance_role_isolation_and_ledger_write_lock)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


do $$
declare t text;
begin
 foreach t in array array['invoices','payments','fee_types','fee_class_prices'] loop
   execute format('drop policy if exists v1_finance_role_boundary on public.%I',t);
   execute format($policy$
     create policy v1_finance_role_boundary on public.%1$I as restrictive for all
     to authenticated
     using (exists (
       select 1 from public.school_memberships m
       where m.school_id=%1$I.school_id and m.user_id=(select auth.uid())
       and m.role in ('finance','school_admin','director')
       and m.status='active' and m.effective_from<=now()
       and (m.effective_to is null or m.effective_to>now())))
     with check (exists (
       select 1 from public.school_memberships m
       where m.school_id=%1$I.school_id and m.user_id=(select auth.uid())
       and m.role in ('finance','school_admin','director')
       and m.status='active' and m.effective_from<=now()
       and (m.effective_to is null or m.effective_to>now())))
   $policy$,t);
   execute format('drop policy if exists v1_finance_staff_select on public.%I',t);
   execute format($policy$
     create policy v1_finance_staff_select on public.%1$I for select
     to authenticated using (exists (
       select 1 from public.school_memberships m
       where m.school_id=%1$I.school_id and m.user_id=(select auth.uid())
       and m.role in ('finance','school_admin','director')
       and m.status='active' and m.effective_from<=now()
       and (m.effective_to is null or m.effective_to>now())))
   $policy$,t);
 end loop;
end$$;
-- Existing invoice deletion is not a valid financial workflow.
revoke delete on public.invoices,public.payments from authenticated;
-- No unrestricted insert/update of financial documents from browsers.
revoke insert,update on public.invoices from authenticated;
