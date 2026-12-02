-- SMS-FINAL-01: lock direct school finance writes and make invoice/cash RPCs atomic.

-- Internal per-school counter. It is deliberately not exposed through the Data API.
create table if not exists public.school_invoice_counters (
  school_id uuid primary key references public.schools(id) on delete cascade,
  last_number bigint not null default 0 check (last_number >= 0)
);
alter table public.school_invoice_counters enable row level security;
revoke all on table public.school_invoice_counters from public, anon, authenticated;

-- Seed the counter from the highest numeric suffix already used by each school.
insert into public.school_invoice_counters (school_id, last_number)
select i.school_id,
       coalesce(max(substring(i.invoice_number from '([0-9]+)$')::bigint), 0)
  from public.school_invoices i
 where i.invoice_number ~ '-[0-9]+$'
 group by i.school_id
on conflict (school_id) do update
  set last_number = greatest(public.school_invoice_counters.last_number, excluded.last_number);

-- Replace permissive ALL/write policies with narrowly scoped SELECT policies.
do $$
declare
  p record;
begin
  for p in
    select schemaname, tablename, policyname
      from pg_policies
     where schemaname = 'public'
       and tablename in ('school_invoices', 'school_payments', 'school_cash_registers')
  loop
    execute format('drop policy %I on %I.%I', p.policyname, p.schemaname, p.tablename);
  end loop;
end
$$;

create policy school_invoices_select_scoped
  on public.school_invoices for select to authenticated
  using (
    public.v4_module_enabled(school_id, 'M05')
    and (
      public.v4_has_role(school_id, array['owner','director','finance','school_admin'])
      or public.is_parent_of_student(student_id)
      or public.is_student_self(student_id)
    )
  );

create policy school_payments_select_scoped
  on public.school_payments for select to authenticated
  using (
    public.v4_module_enabled(school_id, 'M05')
    and (
      public.v4_has_role(school_id, array['owner','director','finance','school_admin'])
      or exists (
        select 1
          from public.school_invoices si
         where si.id = school_payments.invoice_id
           and si.school_id = school_payments.school_id
           and (
             public.is_parent_of_student(si.student_id)
             or public.is_student_self(si.student_id)
           )
      )
    )
  );

create policy school_cash_registers_select_scoped
  on public.school_cash_registers for select to authenticated
  using (
    public.v4_module_enabled(school_id, 'M05')
    and public.v4_has_role(school_id, array['owner','director','finance','school_admin'])
  );

-- Only an open register can be closed; a closed register is immutable thereafter.
create or replace function public.sms_prevent_closed_cash_register_mutation()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if old.status = 'closed' then
    raise exception 'Closed cash registers are immutable' using errcode = '55000';
  end if;
  return new;
end;
$$;

drop trigger if exists sms_prevent_closed_cash_register_mutation on public.school_cash_registers;
create trigger sms_prevent_closed_cash_register_mutation
before update on public.school_cash_registers
for each row execute function public.sms_prevent_closed_cash_register_mutation();
revoke all on function public.sms_prevent_closed_cash_register_mutation() from public, anon, authenticated;

-- Convert the existing atomic payment RPC to a tightly checked SECURITY DEFINER endpoint.
create or replace function public.sms_record_school_payment(
  p_school_id uuid,
  p_year_id uuid,
  p_invoice_id uuid,
  p_amount integer,
  p_method public.payment_method,
  p_reference text,
  p_key text
) returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  inv public.school_invoices%rowtype;
  existing public.school_payments%rowtype;
  payment_id uuid;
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
    (school_id, invoice_id, amount_cents, method, reference, idempotency_key, status, recorded_by)
  values
    (p_school_id, p_invoice_id, p_amount, p_method, p_reference, p_key, 'recorded', auth.uid())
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
revoke all on function public.sms_record_school_payment(uuid,uuid,uuid,integer,public.payment_method,text,text) from public, anon;
grant execute on function public.sms_record_school_payment(uuid,uuid,uuid,integer,public.payment_method,text,text) to authenticated, service_role;

-- Atomically allocate the next invoice number and insert its invoice in one transaction.
create or replace function public.sms_create_school_invoice(
  p_school_id uuid,
  p_student_id uuid,
  p_academic_year_id uuid,
  p_amount_cents integer,
  p_due_date date
) returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_existing_max bigint;
  v_next bigint;
  v_invoice_id uuid;
  v_invoice_number text;
begin
  if auth.uid() is null
     or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     or not public.v4_module_enabled(p_school_id, 'M05') then
    raise exception 'Invoice access denied' using errcode = '42501';
  end if;
  if p_school_id is null or p_student_id is null or p_academic_year_id is null
     or p_amount_cents is null or p_amount_cents <= 0 or p_due_date is null then
    raise exception 'Invalid invoice data' using errcode = '22023';
  end if;
  if not exists (
    select 1 from public.students s
     where s.id = p_student_id and s.school_id = p_school_id
  ) then
    raise exception 'Student does not belong to the school' using errcode = '22023';
  end if;
  if not exists (
    select 1 from public.academic_years ay
     where ay.id = p_academic_year_id and ay.school_id = p_school_id
  ) then
    raise exception 'Academic year does not belong to the school' using errcode = '22023';
  end if;

  select coalesce(max(substring(i.invoice_number from '([0-9]+)$')::bigint), 0)
    into v_existing_max
    from public.school_invoices i
   where i.school_id = p_school_id
     and i.invoice_number ~ '-[0-9]+$';

  insert into public.school_invoice_counters as c (school_id, last_number)
  values (p_school_id, v_existing_max + 1)
  on conflict (school_id) do update
     set last_number = greatest(c.last_number, v_existing_max) + 1
  returning last_number into v_next;

  v_invoice_number :=
    'INV-' || pg_catalog.upper(pg_catalog.substr(p_school_id::text, 1, 8))
    || '-' || pg_catalog.lpad(v_next::text, 6, '0');

  insert into public.school_invoices
    (school_id, academic_year_id, student_id, invoice_number, due_date, total_cents, paid_cents, status)
  values
    (p_school_id, p_academic_year_id, p_student_id, v_invoice_number, p_due_date, p_amount_cents, 0, 'issued')
  returning id into v_invoice_id;

  return v_invoice_id;
end;
$$;
revoke all on function public.sms_create_school_invoice(uuid,uuid,uuid,integer,date) from public, anon;
grant execute on function public.sms_create_school_invoice(uuid,uuid,uuid,integer,date) to authenticated, service_role;

create or replace function public.sms_open_school_cash_register(
  p_school_id uuid,
  p_opening_balance_cents integer
) returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_register_id uuid;
begin
  if auth.uid() is null
     or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     or not public.v4_module_enabled(p_school_id, 'M05') then
    raise exception 'Cash register access denied' using errcode = '42501';
  end if;
  if p_opening_balance_cents is null or p_opening_balance_cents < 0 then
    raise exception 'Invalid opening balance' using errcode = '22023';
  end if;
  if exists (
    select 1 from public.school_cash_registers
     where school_id = p_school_id and status = 'open'
  ) then
    raise exception 'Register already open' using errcode = '23505';
  end if;
  insert into public.school_cash_registers (school_id, opened_by, opening_balance_cents, status)
  values (p_school_id, auth.uid(), p_opening_balance_cents, 'open')
  returning id into v_register_id;
  return v_register_id;
end;
$$;
revoke all on function public.sms_open_school_cash_register(uuid,integer) from public, anon;
grant execute on function public.sms_open_school_cash_register(uuid,integer) to authenticated, service_role;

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
begin
  if auth.uid() is null
     or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     or not public.v4_module_enabled(p_school_id, 'M05') then
    raise exception 'Cash register access denied' using errcode = '42501';
  end if;
  if p_closing_balance_cents is null or p_closing_balance_cents < 0 then
    raise exception 'Invalid closing balance' using errcode = '22023';
  end if;

  update public.school_cash_registers
     set closed_by = auth.uid(),
         closing_balance_cents = p_closing_balance_cents,
         closed_at = pg_catalog.now(),
         status = 'closed'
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

-- Remove anonymous/PUBLIC execution from all privileged financial SECURITY DEFINER RPCs.
do $$
declare
  f record;
begin
  for f in
    select p.oid::regprocedure as signature
      from pg_proc p
      join pg_namespace n on n.oid = p.pronamespace
     where n.nspname = 'public'
       and p.prosecdef
       and p.proname ~* '(invoice|payment|cash|register|expense)'
  loop
    execute format('revoke execute on function %s from public, anon', f.signature);
  end loop;
end
$$;

-- Assert no write policy survived on the protected tables and RPC ACLs are private.
do $$
begin
  if exists (
    select 1 from pg_policies
     where schemaname = 'public'
       and tablename in ('school_invoices','school_payments','school_cash_registers')
       and cmd in ('ALL','INSERT','UPDATE','DELETE')
  ) then
    raise exception 'Direct financial write policies remain';
  end if;
  if exists (
    select 1
      from pg_proc p
      join pg_namespace n on n.oid = p.pronamespace
      cross join lateral pg_catalog.aclexplode(
        coalesce(p.proacl, pg_catalog.acldefault('f', p.proowner))
      ) acl
     where n.nspname = 'public'
       and p.prosecdef
       and p.proname ~* '(invoice|payment|cash|register|expense)'
       and acl.privilege_type = 'EXECUTE'
       and acl.grantee in (0, 'anon'::regrole::oid)
  ) then
    raise exception 'Anonymous or PUBLIC financial RPC execution remains';
  end if;
end
$$;
