-- Remote migration 20261021122811 (v1_guarded_idempotent_school_payment_rpc)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


alter table public.payments add column if not exists idempotency_key uuid;
create unique index if not exists payments_school_idempotency_key_unique
  on public.payments (school_id,idempotency_key) where idempotency_key is not null;
revoke delete,update on public.invoices,public.payments from authenticated;
revoke insert on public.payments from authenticated;
create or replace function public.v1_record_payment(
 p_school_id uuid,p_invoice_id uuid,p_amount numeric,p_method text,
 p_idempotency_key uuid,p_reference text default null,p_note text default null
) returns public.payments
language plpgsql security definer set search_path = ''
as $func$
declare
 caller uuid := auth.uid();
 existing public.payments;
 created public.payments;
begin
 if caller is null then
   raise exception 'Authentication required' using errcode='28000';
 end if;
 if p_school_id is null or p_invoice_id is null or p_idempotency_key is null then
   raise exception 'Missing payment identifiers' using errcode='22023';
 end if;
 if p_amount is null or p_amount <= 0 or p_method is null or btrim(p_method)='' then
   raise exception 'Invalid payment data' using errcode='22023';
 end if;
 if not exists (
   select 1 from public.school_memberships m
   where m.user_id=caller and m.school_id=p_school_id
     and m.role in ('finance','school_admin','director')
     and m.status='active' and m.effective_from<=now()
     and (m.effective_to is null or m.effective_to>now())
 ) then
   raise exception 'Payment access denied' using errcode='42501';
 end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_idempotency_key::text,0));
 select * into existing from public.payments
 where school_id=p_school_id and idempotency_key=p_idempotency_key;
 if found then
   if existing.invoice_id <> p_invoice_id or existing.amount_paid <> p_amount
      or existing.payment_method <> p_method then
       raise exception 'Idempotency key reused for a different payment' using errcode='23505';
   end if;
   return existing;
 end if;
 created := public.record_payment(p_school_id,p_invoice_id,p_amount,p_method,
                  current_date,p_reference,p_note,caller);
 update public.payments set idempotency_key=p_idempotency_key where id=created.id;
 select * into created from public.payments where id=created.id;
 return created;
end;
$func$;
revoke all on function public.v1_record_payment(uuid,uuid,numeric,text,uuid,text,text)
  from public,anon;
grant execute on function public.v1_record_payment(uuid,uuid,numeric,text,uuid,text,text)
  to authenticated;
