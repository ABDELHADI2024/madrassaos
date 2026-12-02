-- Migration: SMS credit notes (avoirs) - tour 10
-- Applied to DEV on 2026-12-02 (supabase migration 20261202214329 sms_credit_notes_tour10)
-- Decision (user-validated): dedicated status 'credit_note' + numbering CR-YYYY-####
-- via a dedicated counter, linked to the originating invoice.

alter type public.invoice_status add value if not exists 'credit_note';

alter table public.school_invoices
  add column if not exists origin_invoice_id uuid references public.school_invoices(id),
  add column if not exists credit_note_number text,
  add column if not exists reason text;

create unique index if not exists school_invoices_credit_note_number_uq
  on public.school_invoices (credit_note_number)
  where credit_note_number is not null;

create table if not exists public.school_credit_counters (
  school_id uuid primary key references public.schools(id) on delete cascade,
  last_number bigint not null default 0,
  created_at timestamptz not null default now()
);

alter table public.school_credit_counters enable row level security;

grant select on public.school_credit_counters to service_role;

revoke insert, update, delete on public.school_credit_counters from anon, authenticated;

create or replace function public.sms_create_school_credit_note(
  p_school_id uuid,
  p_year_id uuid,
  p_origin_invoice_id uuid,
  p_amount_cents integer,
  p_reason text
) returns uuid
language plpgsql
security definer
set search_path to ''
as $function$
declare
  inv public.school_invoices%rowtype;
  v_year_starts_on date;
  v_next bigint;
  v_cn_number text;
  v_credit_id uuid;
  v_new_total integer;
  v_new_status public.invoice_status;
begin
  if auth.uid() is null
     or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     or not public.v4_module_enabled(p_school_id, 'M05') then
    raise exception 'Credit note access denied' using errcode = '42501';
  end if;
  if p_amount_cents is null or p_amount_cents <= 0 then
    raise exception 'Invalid credit note amount' using errcode = '22023';
  end if;
  if p_reason is null or length(btrim(p_reason)) = 0 then
    raise exception 'Credit note reason required' using errcode = '22023';
  end if;

  select * into inv from public.school_invoices
   where id = p_origin_invoice_id and school_id = p_school_id and academic_year_id = p_year_id
   for update;
  if not found then raise exception 'Invoice unavailable' using errcode = 'P0002'; end if;
  if inv.status = 'cancelled' then
    raise exception 'CANNOT_CREDIT_CANCELLED_INVOICE' using errcode = '22023';
  end if;
  if inv.status = 'credit_note' then
    raise exception 'CANNOT_CREDIT_A_CREDIT_NOTE' using errcode = '22023';
  end if;

  select ay.starts_on into v_year_starts_on
    from public.academic_years ay
   where ay.id = p_year_id and ay.school_id = p_school_id;
  if v_year_starts_on is null then
    raise exception 'Academic year unavailable' using errcode = 'P0002';
  end if;

  if inv.total_cents - inv.paid_cents < p_amount_cents then
    raise exception 'CREDIT_EXCEEDS_OUTSTANDING' using errcode = '22023';
  end if;

  insert into public.school_credit_counters as c (school_id, last_number)
  values (p_school_id, 1)
  on conflict (school_id) do update
    set last_number = c.last_number + 1
  returning last_number into v_next;

  v_cn_number := 'CR-' || pg_catalog.to_char(v_year_starts_on, 'YYYY') || '-' || pg_catalog.lpad(v_next::text, 4, '0');

  v_new_total := inv.total_cents - p_amount_cents;
  v_new_status := case
    when inv.paid_cents >= v_new_total then 'paid'::public.invoice_status
    when inv.paid_cents > 0 then 'partial'::public.invoice_status
    else 'issued'::public.invoice_status
  end;

  update public.school_invoices
     set total_cents = v_new_total,
         status = v_new_status
   where id = inv.id;

  insert into public.school_invoices
    (school_id, academic_year_id, student_id, invoice_number, due_date,
     total_cents, paid_cents, status, origin_invoice_id, credit_note_number, reason)
  values
    (p_school_id, p_year_id, inv.student_id, v_cn_number, inv.due_date,
     p_amount_cents, 0, 'credit_note', inv.id, v_cn_number, btrim(p_reason))
  returning id into v_credit_id;

  insert into public.audit_logs (actor_user_id, school_id, action_code, entity_type, entity_id, metadata)
  values (auth.uid(), p_school_id, 'SCHOOL_CREDIT_NOTE_CREATED', 'school_invoices', v_credit_id,
          jsonb_build_object('credit_note_number', v_cn_number, 'origin_invoice', inv.invoice_number,
                             'amount_cents', p_amount_cents, 'reason', btrim(p_reason)));

  return v_credit_id;
end;
$function$;

revoke all on function public.sms_create_school_credit_note(uuid, uuid, uuid, integer, text) from anon, public;
grant execute on function public.sms_create_school_credit_note(uuid, uuid, uuid, integer, text) to authenticated, service_role, postgres;
