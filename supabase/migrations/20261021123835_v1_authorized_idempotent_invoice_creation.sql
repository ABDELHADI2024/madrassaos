-- Remote migration 20261021123835 (v1_authorized_idempotent_invoice_creation)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create unique index if not exists invoices_school_reference_unique
 on public.invoices(school_id,reference) where reference is not null;
create or replace function public.v1_create_invoice(
 p_school_id uuid,
 p_student_id uuid,
 p_title text,
 p_amount_due numeric,
 p_reference text,
 p_due_date date default null,
 p_fee_type_id uuid default null,
 p_note text default null
) returns public.invoices
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid := auth.uid(); existing public.invoices; output public.invoices;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor and m.school_id=p_school_id
  and m.role in ('finance','school_admin','director') and m.status='active'
  and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Invoice access denied' using errcode='42501'; end if;
 if p_title is null or btrim(p_title)='' or p_reference is null or btrim(p_reference)=''
    or p_amount_due is null or p_amount_due<=0 or p_amount_due>999999999
 then raise exception 'Invalid invoice data' using errcode='22023'; end if;
 if not exists(select 1 from public.students s where s.id=p_student_id and s.school_id=p_school_id)
 then raise exception 'Student does not belong to the school' using errcode='22023'; end if;
 if p_fee_type_id is not null and not exists (
  select 1 from public.fee_types f where f.id=p_fee_type_id and f.school_id=p_school_id)
 then raise exception 'Fee type does not belong to the school' using errcode='22023'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_school_id::text||':'||p_reference,0));
 select * into existing from public.invoices where school_id=p_school_id and reference=p_reference;
 if found then
   if existing.student_id <> p_student_id or existing.title <> p_title or existing.amount_due <> p_amount_due
    or existing.due_date is distinct from p_due_date
    or existing.fee_type_id is distinct from p_fee_type_id
   then raise exception 'Invoice reference reused with different data' using errcode='23505'; end if;
   return existing;
 end if;
 insert into public.invoices(school_id,student_id,fee_type_id,title,amount_due,amount_paid,due_date,status,note,reference)
 values(p_school_id,p_student_id,p_fee_type_id,p_title,p_amount_due,0,p_due_date,
   case when p_due_date is not null and p_due_date<current_date then 'overdue' else 'pending' end,p_note,p_reference)
 returning * into output;
 return output;
end
$fn$;
revoke all on function public.v1_create_invoice(uuid,uuid,text,numeric,text,date,uuid,text) from public,anon;
grant execute on function public.v1_create_invoice(uuid,uuid,text,numeric,text,date,uuid,text) to authenticated;
