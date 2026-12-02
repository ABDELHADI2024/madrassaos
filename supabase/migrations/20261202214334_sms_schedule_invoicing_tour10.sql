-- Migration: SMS automatic schedule invoicing (echeanciers) - tour 10
-- Applied to DEV on 2026-12-02 (supabase migration 20261202214334 sms_schedule_invoicing_tour10)
-- Generates school invoices per installment from school_fee_schedules, idempotent.

alter table public.school_invoices
  add column if not exists fee_schedule_id uuid references public.school_fee_schedules(id),
  add column if not exists installment_no integer;

create unique index if not exists school_invoices_schedule_installment_uq
  on public.school_invoices (fee_schedule_id, installment_no)
  where fee_schedule_id is not null;

create or replace function public.sms_generate_schedule_invoices(
  p_school_id uuid,
  p_year_id uuid,
  p_student_id uuid,
  p_first_due_date date,
  p_interval_days integer default 30
) returns integer
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_level text;
  v_next bigint;
  v_created integer := 0;
  v_total integer;
  v_n integer;
  v_base integer;
  v_amount integer;
  v_due date;
  v_label text;
  v_invoice_number text;
  sched record;
  i integer;
begin
  if auth.uid() is null
     or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     or not public.v4_module_enabled(p_school_id, 'M05') then
    raise exception 'Schedule invoicing access denied' using errcode = '42501';
  end if;
  if p_first_due_date is null then
    raise exception 'First due date required' using errcode = '22023';
  end if;
  if p_interval_days is null or p_interval_days <= 0 then
    p_interval_days := 30;
  end if;

  if not exists (
    select 1 from public.students s
     where s.id = p_student_id and s.school_id = p_school_id
  ) then
    raise exception 'Student does not belong to the school' using errcode = '22023';
  end if;
  if not exists (
    select 1 from public.academic_years ay
     where ay.id = p_year_id and ay.school_id = p_school_id
  ) then
    raise exception 'Academic year does not belong to the school' using errcode = '22023';
  end if;

  select coalesce(c.level_name, c.level) into v_level
    from public.students s
    join public.classes c on c.id = s.class_id
   where s.id = p_student_id and s.school_id = p_school_id and c.academic_year_id = p_year_id
   limit 1;
  if v_level is null then
    raise exception 'STUDENT_CLASS_OR_LEVEL_NOT_FOUND' using errcode = 'P0002';
  end if;

  for sched in
    select * from public.school_fee_schedules
     where school_id = p_school_id
       and academic_year_id = p_year_id
       and level_name = v_level
     order by created_at
  loop
    v_total := sched.amount_cents;
    v_n := greatest(coalesce(sched.installments_count, 1), 1);
    v_base := v_total / v_n;

    for i in 1..v_n loop
      if exists (
        select 1 from public.school_invoices si
         where si.fee_schedule_id = sched.id
           and si.installment_no = i
      ) then
        continue;
      end if;

      v_amount := case when i = v_n then v_total - v_base * (v_n - 1) else v_base end;
      if v_amount <= 0 then
        continue;
      end if;
      v_due := p_first_due_date + (i - 1) * p_interval_days;
      v_label := sched.label || case when v_n > 1 then ' - echeance ' || i || '/' || v_n else '' end;

      insert into public.school_invoice_counters as c (school_id, last_number)
      values (p_school_id, 1)
      on conflict (school_id) do update
        set last_number = c.last_number + 1
      returning last_number into v_next;

      v_invoice_number :=
        'INV-' || pg_catalog.upper(pg_catalog.substr(p_school_id::text, 1, 8))
        || '-' || pg_catalog.lpad(v_next::text, 6, '0');

      insert into public.school_invoices
        (school_id, academic_year_id, student_id, invoice_number, due_date,
         total_cents, paid_cents, status, fee_schedule_id, installment_no, reason)
      values
        (p_school_id, p_year_id, p_student_id, v_invoice_number, v_due,
         v_amount, 0, 'issued', sched.id, i, v_label);

      v_created := v_created + 1;
    end loop;
  end loop;

  insert into public.audit_logs (actor_user_id, school_id, action_code, entity_type, entity_id, metadata)
  values (auth.uid(), p_school_id, 'SCHEDULE_INVOICES_GENERATED', 'students', p_student_id,
          jsonb_build_object('level', v_level, 'invoices_created', v_created,
                             'first_due_date', p_first_due_date, 'interval_days', p_interval_days));

  return v_created;
end;
$function$;

revoke all on function public.sms_generate_schedule_invoices(uuid, uuid, uuid, date, integer) from anon, public;
grant execute on function public.sms_generate_schedule_invoices(uuid, uuid, uuid, date, integer) to authenticated, service_role, postgres;
