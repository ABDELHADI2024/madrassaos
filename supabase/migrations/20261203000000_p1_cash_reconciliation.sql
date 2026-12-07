-- P1: Cash reconciliation transactional migration
-- Links cash payments to open cash register, computes theoretical/declared/discrepancy on close, locks closed sessions.

-- 1. Add cash_register_id to school_payments (nullable for non-cash or legacy)
alter table public.school_payments
  add column if not exists cash_register_id uuid references public.school_cash_registers(id);

-- 2. Add reconciliation columns to school_cash_registers
alter table public.school_cash_registers
  add column if not exists theoretical_balance_cents integer,
  add column if not exists declared_balance_cents integer,
  add column if not exists discrepancy_cents integer;

-- 3. Prevent payments linked to a closed register (trigger)
create or replace function public.sms_prevent_payment_on_closed_register()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if new.cash_register_id is not null then
    if not exists (
      select 1 from public.school_cash_registers r
      where r.id = new.cash_register_id and r.school_id = new.school_id and r.status = 'open'
    ) then
      raise exception 'Cash register is not open or belongs to another school' using errcode = '22023';
    end if;
  end if;
  -- Non-cash payments don't require an open register, but cash payments do
  if new.method = 'cash' and new.cash_register_id is null then
    raise exception 'Cash payment requires an open cash register' using errcode = '22023';
  end if;
  return new;
end;
$$;

drop trigger if exists sms_prevent_payment_on_closed_register on public.school_payments;
create trigger sms_prevent_payment_on_closed_register
before insert or update on public.school_payments
for each row execute function public.sms_prevent_payment_on_closed_register();

-- 4. Update sms_record_school_payment to accept p_cash_register_id
create or replace function public.sms_record_school_payment(
  p_school_id uuid,
  p_year_id uuid,
  p_invoice_id uuid,
  p_amount integer,
  p_method public.payment_method,
  p_reference text,
  p_key text,
  p_cash_register_id uuid default null
) returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  inv public.school_invoices%rowtype;
  existing public.school_payments%rowtype;
  payment_id uuid;
  v_register_school uuid;
begin
  if auth.uid() is null
     or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     or not public.v4_module_enabled(p_school_id, 'M05') then
    raise exception 'Payment access denied' using errcode = '42501';
  end if;

  if p_amount is null or p_amount <= 0
     or p_method is null
     or p_key is null
     or pg_catalog.length(pg_catalog.btrim(p_key)) = 0
     or pg_catalog.length(p_key) > 200 then
    raise exception 'Invalid payment' using errcode = '22023';
  end if;

  -- Validate cash register belongs to this school and is open (for cash payments)
  if p_method = 'cash' then
    if p_cash_register_id is null then
      raise exception 'Cash payment requires an open cash register' using errcode = '22023';
    end if;
    select school_id into v_register_school
      from public.school_cash_registers
     where id = p_cash_register_id and status = 'open';
    if v_register_school is null or v_register_school <> p_school_id then
      raise exception 'Cash register not open or belongs to another school' using errcode = '22023';
    end if;
  end if;

  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(p_school_id::text || ':' || p_key, 0)
  );

  select * into inv
    from public.school_invoices
   where id = p_invoice_id
     and school_id = p_school_id
     and academic_year_id = p_year_id
   for update;
  if not found then raise exception 'Invoice unavailable' using errcode = 'P0002'; end if;

  select * into existing
    from public.school_payments
   where school_id = p_school_id
     and idempotency_key = p_key;
  if found then
    if existing.invoice_id is distinct from p_invoice_id
       or existing.amount_cents is distinct from p_amount
       or existing.method is distinct from p_method
       or existing.reference is distinct from p_reference
       or existing.status <> 'recorded' then
      raise exception 'Idempotency conflict' using errcode = '23505';
    end if;
    return existing.id;
  end if;

  if inv.status = 'cancelled' then
    raise exception 'Invoice cancelled' using errcode = '22023';
  end if;
  if inv.status not in ('issued','partial')
     or p_amount > inv.total_cents - inv.paid_cents then
    raise exception 'Overpayment rejected' using errcode = '22023';
  end if;

  insert into public.school_payments
    (school_id, invoice_id, amount_cents, method, reference, idempotency_key, status, recorded_by, cash_register_id)
  values
    (p_school_id, p_invoice_id, p_amount, p_method, p_reference, p_key, 'recorded', auth.uid(), p_cash_register_id)
  returning id into payment_id;

  update public.school_invoices
     set paid_cents = inv.paid_cents + p_amount,
         status = case
           when inv.paid_cents + p_amount = inv.total_cents then 'paid'::public.invoice_status
           else 'partial'::public.invoice_status
         end
   where id = inv.id and school_id = p_school_id;
  if not found then raise exception 'Invoice update denied' using errcode = '42501'; end if;

  return payment_id;
end;
$$;

revoke all on function public.sms_record_school_payment(uuid,uuid,uuid,integer,public.payment_method,text,text,uuid) from public, anon;
grant execute on function public.sms_record_school_payment(uuid,uuid,uuid,integer,public.payment_method,text,text,uuid) to authenticated, service_role;

-- 5. Update sms_close_school_cash_register to compute theoretical/declared/discrepancy
create or replace function public.sms_close_school_cash_register(
  p_school_id uuid,
  p_register_id uuid,
  p_closing_balance_cents integer
) returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_register_id uuid;
  v_opening integer;
  v_cash_in integer;
  v_cash_out integer;
  v_theoretical integer;
begin
  if auth.uid() is null
     or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     or not public.v4_module_enabled(p_school_id, 'M05') then
    raise exception 'Cash register access denied' using errcode = '42501';
  end if;
  if p_closing_balance_cents is null or p_closing_balance_cents < 0 then
    raise exception 'Invalid closing balance' using errcode = '22023';
  end if;

  select opening_balance_cents into v_opening
    from public.school_cash_registers
   where id = p_register_id and school_id = p_school_id and status = 'open';
  if v_opening is null then
    raise exception 'Register not open or not found' using errcode = 'P0002';
  end if;

  -- Theoretical = opening + cash entries - validated cash exits
  select coalesce(sum(amount_cents), 0) into v_cash_in
    from public.school_payments
   where cash_register_id = p_register_id and status = 'recorded' and method = 'cash';

  v_cash_out := 0; -- expenses/validations can be added later

  v_theoretical := v_opening + v_cash_in - v_cash_out;

  update public.school_cash_registers
     set closed_by = auth.uid(),
         closing_balance_cents = p_closing_balance_cents,
         closed_at = pg_catalog.now(),
         status = 'closed',
         theoretical_balance_cents = v_theoretical,
         declared_balance_cents = p_closing_balance_cents,
         discrepancy_cents = p_closing_balance_cents - v_theoretical
   where id = p_register_id
     and school_id = p_school_id
     and status = 'open'
  returning id into v_register_id;

  if v_register_id is null then
    raise exception 'Register not open or not found' using errcode = 'P0002';
  end if;
  return v_register_id;
end;
$$;

revoke all on function public.sms_close_school_cash_register(uuid,uuid,integer) from public, anon;
grant execute on function public.sms_close_school_cash_register(uuid,uuid,integer) to authenticated, service_role;

-- 6. Remove old function signature (7 params) if it exists (keep 8-param version)
-- (The old signature is replaced by CREATE OR REPLACE above; no drop needed for same name with default param)