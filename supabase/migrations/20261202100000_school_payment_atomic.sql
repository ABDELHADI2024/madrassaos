-- Atomic school payment; preserves existing RLS through SECURITY INVOKER.
create or replace function public.sms_record_school_payment(
 p_school_id uuid, p_year_id uuid, p_invoice_id uuid, p_amount integer,
 p_method public.payment_method, p_reference text, p_key text
) returns uuid language plpgsql security invoker set search_path = '' as $$
declare
 inv public.school_invoices%rowtype;
 existing public.school_payments%rowtype;
 payment_id uuid;
begin
 if auth.uid() is null or not public.v4_has_role(p_school_id,array['owner','director','finance','school_admin']) then
 raise exception 'Payment access denied' using errcode='42501';
 end if;
 if p_amount is null or p_amount <= 0 or p_method is null or p_key is null or length(trim(p_key)) = 0 or length(p_key)>200 then
 raise exception 'Invalid payment' using errcode='22023';
 end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_school_id::text || ':' || p_key,0));
 select * into inv from public.school_invoices where id=p_invoice_id and school_id=p_school_id and academic_year_id=p_year_id for update;
 if not found then raise exception 'Invoice unavailable'; end if;
 select * into existing from public.school_payments where school_id=p_school_id and idempotency_key=p_key;
 if found then
 if existing.invoice_id is distinct from p_invoice_id or existing.amount_cents is distinct from p_amount or existing.method is distinct from p_method or existing.reference is distinct from p_reference or existing.status <> 'recorded' then
 raise exception 'Idempotency conflict' using errcode='23505';
 end if;
 return existing.id;
 end if;
 if inv.status not in ('issued','partial') or p_amount > inv.total_cents-inv.paid_cents then raise exception 'Invalid invoice balance or status'; end if;
 insert into public.school_payments(school_id,invoice_id,amount_cents,method,reference,idempotency_key,status,recorded_by)
 values(p_school_id,p_invoice_id,p_amount,p_method,p_reference,p_key,'recorded',auth.uid()) returning id into payment_id;
 update public.school_invoices set paid_cents=inv.paid_cents+p_amount,
 status=case when inv.paid_cents+p_amount=inv.total_cents then 'paid'::public.invoice_status else 'partial'::public.invoice_status end
 where id=inv.id and school_id=p_school_id;
 if not found then raise exception 'Invoice update denied'; end if;
 return payment_id;
end;
$$;
revoke all on function public.sms_record_school_payment(uuid,uuid,uuid,integer,public.payment_method,text,text) from public,anon;
grant execute on function public.sms_record_school_payment(uuid,uuid,uuid,integer,public.payment_method,text,text) to authenticated;
