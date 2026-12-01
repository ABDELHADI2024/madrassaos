-- 45 application functions; extension members excluded. Review security before restore.
SET check_function_bodies = false;
CREATE OR REPLACE FUNCTION public.debug_rls_context()
 RETURNS json
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
 SET row_security TO 'off'
AS $function$
  SELECT json_build_object(
    'auth_uid', auth.uid(),
    'is_staff_or_admin', public.is_staff_or_admin(),
    'is_super_admin', public.is_super_admin(),
    'school_id', public.get_user_school_id()
  );
$function$;

CREATE OR REPLACE FUNCTION public.get_user_school_id()
 RETURNS uuid
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
 SET row_security TO 'off'
AS $function$
  SELECT up.school_id
  FROM public.user_profiles AS up
  WHERE up.user_id = auth.uid()
  LIMIT 1;
$function$;

CREATE OR REPLACE FUNCTION public.has_school_membership(p_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.memberships
    WHERE school_id = p_school_id AND user_id = auth.uid() AND status = 'active'
  ) OR EXISTS (
    SELECT 1 FROM public.school_memberships
    WHERE school_id = p_school_id
      AND user_id = auth.uid()
      AND status = 'active'
      AND effective_from <= NOW()
      AND (effective_to IS NULL OR effective_to > NOW())
  );
$function$;

CREATE OR REPLACE FUNCTION public.has_school_role(p_school_id uuid, p_roles text[])
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.memberships m
    JOIN public.school_roles sr ON sr.id = m.role_id
    WHERE m.school_id = p_school_id
      AND m.user_id = auth.uid()
      AND m.status = 'active'
      AND sr.code = ANY(p_roles)
  ) OR EXISTS (
    SELECT 1 FROM public.school_memberships sm
    WHERE sm.school_id = p_school_id
      AND sm.user_id = auth.uid()
      AND sm.status = 'active'
      AND sm.role = ANY(p_roles)
      AND sm.effective_from <= NOW()
      AND (sm.effective_to IS NULL OR sm.effective_to > NOW())
  );
$function$;

CREATE OR REPLACE FUNCTION public.invoice_status(p_amount_due numeric, p_amount_paid numeric, p_due_date date)
 RETURNS text
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$
  select case
    when p_amount_paid >= p_amount_due and p_amount_due > 0 then 'paid'
    when p_amount_paid > 0 then 'partial'
    when p_due_date is not null and p_due_date < current_date then 'overdue'
    else 'pending'
  end;
$function$;

CREATE OR REPLACE FUNCTION public.is_aal2_verified()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT COALESCE((auth.jwt() ->> 'aal') = 'aal2', FALSE);
$function$;

CREATE OR REPLACE FUNCTION public.is_parent_of_student(p_student_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.student_guardians sg
    JOIN public.guardians g ON g.id = sg.guardian_id
    WHERE sg.student_id = p_student_id AND g.user_id = auth.uid()
  ) OR EXISTS (
    SELECT 1 FROM public.guardian_relationships gr
    WHERE gr.student_id = p_student_id AND gr.guardian_user_id = auth.uid() AND gr.is_active = TRUE
  ) OR EXISTS (
    SELECT 1 FROM public.students s
    WHERE s.id = p_student_id AND s.parent_user_id = auth.uid()
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_platform_admin()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.platform_admins
    WHERE user_id = auth.uid() AND is_active = TRUE
  ) OR public.is_super_admin();
$function$;

CREATE OR REPLACE FUNCTION public.is_school_admin(target_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM user_profiles up
    WHERE up.user_id = auth.uid()
      AND up.role = 'school_admin'
      AND up.school_id = target_school_id
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_school_manager(target_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_profiles
    WHERE user_id = auth.uid()
      AND school_id = target_school_id
      AND role IN (
        'school_admin',
        'director'
      )
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_school_member(target_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM user_profiles up
    WHERE up.user_id = auth.uid() AND up.school_id = target_school_id
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_school_owner(p_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.schools
    WHERE id = p_school_id AND owner_user_id = auth.uid()
  ) OR EXISTS (
    SELECT 1 FROM public.memberships m
    JOIN public.school_roles sr ON sr.id = m.role_id
    WHERE m.school_id = p_school_id
      AND m.user_id = auth.uid()
      AND m.status = 'active'
      AND sr.code IN ('owner', 'director', 'school_admin')
  ) OR EXISTS (
    SELECT 1 FROM public.school_memberships sm
    WHERE sm.school_id = p_school_id
      AND sm.user_id = auth.uid()
      AND sm.status = 'active'
      AND sm.role IN ('owner', 'director', 'school_admin')
      AND sm.effective_from <= NOW()
      AND (sm.effective_to IS NULL OR sm.effective_to > NOW())
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_school_staff(target_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_profiles
    WHERE user_id = auth.uid()
      AND school_id = target_school_id
      AND role IN (
        'school_admin',
        'director',
        'staff',
        'teacher'
      )
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_staff_member()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM user_profiles up
    WHERE up.user_id = auth.uid()
      AND up.role IN ('school_admin', 'director', 'staff', 'teacher')
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_staff_or_admin()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
 SET row_security TO 'off'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_profiles AS up
    WHERE up.user_id = auth.uid()
      AND up.role IN (
        'super_admin',
        'school_admin',
        'owner',
        'director',
        'teacher',
        'staff'
      )
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_student_self(p_student_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.students s
    WHERE s.id = p_student_id AND s.user_id = auth.uid()
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_super_admin()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
 SET row_security TO 'off'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_profiles AS up
    WHERE up.user_id = auth.uid()
      AND up.role = 'super_admin'
  );
$function$;

CREATE OR REPLACE FUNCTION public.mark_overdue_invoices()
 RETURNS void
 LANGUAGE sql
 SET search_path TO 'public'
AS $function$
  UPDATE invoices
  SET status = 'overdue'
  WHERE status = 'pending'
    AND due_date < CURRENT_DATE;
$function$;

CREATE OR REPLACE FUNCTION public.record_payment(p_school_id uuid, p_invoice_id uuid, p_amount_paid numeric, p_payment_method text DEFAULT 'cash'::text, p_payment_date date DEFAULT CURRENT_DATE, p_reference text DEFAULT NULL::text, p_note text DEFAULT NULL::text, p_recorded_by uuid DEFAULT NULL::uuid)
 RETURNS payments
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  target_invoice public.invoices;
  new_payment public.payments;
  new_amount_paid NUMERIC;
BEGIN

  IF p_amount_paid IS NULL OR p_amount_paid <= 0 THEN
    RAISE EXCEPTION
      'Le montant du paiement doit être positif';
  END IF;


  SELECT *
  INTO target_invoice
  FROM public.invoices
  WHERE id = p_invoice_id
    AND school_id = p_school_id
  FOR UPDATE;


  IF NOT FOUND THEN
    RAISE EXCEPTION
      'Facture introuvable pour cette école';
  END IF;


  IF p_amount_paid >
     target_invoice.amount_due - target_invoice.amount_paid
  THEN
    RAISE EXCEPTION
      'Le paiement dépasse le solde de la facture';
  END IF;


  INSERT INTO public.payments (
    school_id,
    invoice_id,
    amount_paid,
    payment_method,
    payment_date,
    reference,
    note,
    recorded_by
  )
  VALUES (
    p_school_id,
    p_invoice_id,
    p_amount_paid,
    p_payment_method,
    p_payment_date,
    p_reference,
    p_note,
    p_recorded_by
  )
  RETURNING *
  INTO new_payment;


  SELECT COALESCE(
    SUM(amount_paid),
    0
  )
  INTO new_amount_paid
  FROM public.payments
  WHERE invoice_id = p_invoice_id;


  UPDATE public.invoices
  SET
    amount_paid = new_amount_paid,
    status =
      CASE
        WHEN new_amount_paid >= amount_due
          THEN 'paid'

        WHEN new_amount_paid > 0
          THEN 'partial'

        WHEN due_date IS NOT NULL
             AND due_date < CURRENT_DATE
          THEN 'overdue'

        ELSE 'pending'
      END
  WHERE id = p_invoice_id
    AND school_id = p_school_id;


  RETURN new_payment;

END;
$function$;

CREATE OR REPLACE FUNCTION public.search_articles(query_embedding vector, match_threshold double precision DEFAULT 0.65, match_count integer DEFAULT 8)
 RETURNS TABLE(id uuid, article_number character varying, content text, code_name character varying, book character varying, chapter character varying, page_number integer, similarity double precision)
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  SELECT 
    id, 
    article_number, 
    content, 
    code_name,
    book,
    chapter,
    page_number,
    1 - (embedding <=> query_embedding) AS similarity
  FROM legal_articles
  WHERE 1 - (embedding <=> query_embedding) > match_threshold
  ORDER BY embedding <=> query_embedding
  LIMIT match_count;
$function$;

CREATE OR REPLACE FUNCTION public.sync_student_active_status()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
BEGIN
  IF TG_OP = 'INSERT' THEN

    IF NEW.status = 'inactive' THEN
      NEW.is_active := false;
    ELSE
      NEW.status := 'active';
      NEW.is_active := true;
    END IF;

  ELSE

    IF NEW.is_active IS DISTINCT FROM OLD.is_active THEN
      NEW.status :=
        CASE
          WHEN NEW.is_active THEN 'active'
          ELSE 'inactive'
        END;

    ELSIF NEW.status IS DISTINCT FROM OLD.status THEN
      NEW.is_active := (NEW.status = 'active');

    END IF;

  END IF;

  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.update_invoice_status()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
BEGIN
  UPDATE invoices
  SET amount_paid = (
    SELECT COALESCE(SUM(amount_paid), 0)
    FROM payments
    WHERE invoice_id = NEW.invoice_id
  ),
  status = CASE
    WHEN (SELECT COALESCE(SUM(amount_paid), 0) FROM payments WHERE invoice_id = NEW.invoice_id) >=
         (SELECT amount_due FROM invoices WHERE id = NEW.invoice_id) THEN 'paid'
    WHEN (SELECT COALESCE(SUM(amount_paid), 0) FROM payments WHERE invoice_id = NEW.invoice_id) > 0 THEN 'partial'
    WHEN (SELECT due_date FROM invoices WHERE id = NEW.invoice_id) < CURRENT_DATE THEN 'overdue'
    ELSE 'pending'
  END
  WHERE id = NEW.invoice_id;
  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.update_invoice_status_on_invoice()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
DECLARE
  paid NUMERIC(12,2);
BEGIN
  SELECT COALESCE(SUM(payments.amount_paid), 0) INTO paid FROM payments WHERE invoice_id = NEW.id;

  NEW.amount_paid := paid;

  IF paid >= NEW.amount_due THEN
    NEW.status := 'paid';
  ELSIF paid > 0 THEN
    NEW.status := 'partial';
  ELSIF NEW.due_date IS NOT NULL AND NEW.due_date < CURRENT_DATE THEN
    NEW.status := 'overdue';
  ELSE
    NEW.status := 'pending';
  END IF;

  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.v1_assign_teacher(p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_teacher_id uuid, p_coefficient numeric DEFAULT 1)
 RETURNS class_subjects
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid:=auth.uid(); output public.class_subjects;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor
  and m.school_id=p_school_id and m.role in ('director','school_admin')
  and m.status='active' and m.effective_from<=now()
  and (m.effective_to is null or m.effective_to>now())) then
   raise exception 'Teacher assignment forbidden' using errcode='42501';
 end if;
 if p_coefficient is null or p_coefficient<=0 or p_coefficient>100 then
   raise exception 'Invalid coefficient' using errcode='22023';
 end if;
 if not exists(select 1 from public.classes c where c.id=p_class_id and c.school_id=p_school_id)
 or not exists(select 1 from public.subjects s where s.id=p_subject_id and s.school_id=p_school_id)
 or not exists(select 1 from public.teachers t where t.id=p_teacher_id and t.school_id=p_school_id
    and t.user_id is not null and exists(
     select 1 from public.school_memberships m where m.school_id=p_school_id
      and m.user_id=t.user_id and m.role='teacher' and m.status='active'
      and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now())))
 then raise exception 'Class, subject or active teacher unavailable in school' using errcode='22023'; end if;
 insert into public.class_subjects(school_id,class_id,subject_id,teacher_id,coefficient)
 values(p_school_id,p_class_id,p_subject_id,p_teacher_id,p_coefficient)
 on conflict(class_id,subject_id) do update set
  teacher_id=excluded.teacher_id,coefficient=excluded.coefficient
 returning * into output;
 return output;
end
$function$;

CREATE OR REPLACE FUNCTION public.v1_create_class(p_school_id uuid, p_name text, p_level text, p_year_id uuid, p_capacity integer DEFAULT NULL::integer)
 RETURNS classes
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid := auth.uid(); v_year public.academic_years; result public.classes;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor
 and m.school_id=p_school_id and m.role in ('school_admin','director')
 and m.status='active' and m.effective_from<=now()
 and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Class management denied' using errcode='42501'; end if;
 if p_name is null or btrim(p_name)='' or p_level is null or btrim(p_level)=''
 or p_capacity is not null and (p_capacity<1 or p_capacity>500)
 then raise exception 'Invalid class attributes' using errcode='22023'; end if;
 select * into v_year from public.academic_years
 where id=p_year_id and school_id=p_school_id and status in ('draft','active');
 if not found then raise exception 'Unknown or closed academic year' using errcode='22023'; end if;
 if exists(select 1 from public.classes c
 where c.school_id=p_school_id and c.name=p_name and c.academic_year=v_year.name)
 then raise exception 'Class already exists for this school year' using errcode='23505'; end if;
 insert into public.classes(school_id,name,level,academic_year,max_students)
 values(p_school_id,p_name,p_level,v_year.name,p_capacity) returning * into result;
 return result;
end
$function$;

CREATE OR REPLACE FUNCTION public.v1_create_evaluation(p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_title text, p_max_score numeric, p_type text, p_date date DEFAULT CURRENT_DATE, p_coefficient numeric DEFAULT 1)
 RETURNS evaluations
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid:=auth.uid(); output public.evaluations;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if p_title is null or btrim(p_title)='' or p_max_score is null or p_max_score<=0
 or p_max_score>1000 or p_coefficient is null or p_coefficient<=0
 or p_type not in ('devoir','interro','examen')
 then raise exception 'Invalid evaluation' using errcode='22023'; end if;
 if not exists(select 1 from public.class_subjects cs where cs.school_id=p_school_id
 and cs.class_id=p_class_id and cs.subject_id=p_subject_id and (
   exists(select 1 from public.school_memberships m where m.user_id=actor
    and m.school_id=p_school_id and m.role in ('director','school_admin')
    and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
   or exists(select 1 from public.teachers t join public.school_memberships m
     on m.user_id=t.user_id and m.school_id=t.school_id where t.id=cs.teacher_id
     and t.school_id=p_school_id and t.user_id=actor and m.role='teacher'
     and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 )) then raise exception 'Not assigned to this class and subject' using errcode='42501'; end if;
 insert into public.evaluations(school_id,class_id,subject_id,title,max_score,coefficient,type,evaluation_date)
 values(p_school_id,p_class_id,p_subject_id,p_title,p_max_score,p_coefficient,p_type,p_date)
 returning * into output;
 return output;
end
$function$;

CREATE OR REPLACE FUNCTION public.v1_create_invoice(p_school_id uuid, p_student_id uuid, p_title text, p_amount_due numeric, p_reference text, p_due_date date DEFAULT NULL::date, p_fee_type_id uuid DEFAULT NULL::uuid, p_note text DEFAULT NULL::text)
 RETURNS invoices
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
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
$function$;

CREATE OR REPLACE FUNCTION public.v1_create_student(p_school_id uuid, p_matricule text, p_first_name text, p_last_name text, p_birth_date date DEFAULT NULL::date, p_gender text DEFAULT NULL::text)
 RETURNS students
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid:=auth.uid(); result public.students;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor
 and m.school_id=p_school_id and m.role in ('school_admin','director','staff')
 and m.status='active' and m.effective_from<=now()
 and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Student creation denied' using errcode='42501'; end if;
 if p_matricule is null or btrim(p_matricule)='' or p_first_name is null or btrim(p_first_name)=''
 or p_last_name is null or btrim(p_last_name)='' or length(p_matricule)>70
 then raise exception 'Invalid student identity' using errcode='22023'; end if;
 if p_birth_date is not null and p_birth_date>current_date
 then raise exception 'Invalid birth date' using errcode='22023'; end if;
 insert into public.students(school_id,matricule,first_name,last_name,birth_date,gender)
 values(p_school_id,btrim(p_matricule),btrim(p_first_name),btrim(p_last_name),p_birth_date,p_gender)
 returning * into result;
 return result;
end
$function$;

CREATE OR REPLACE FUNCTION public.v1_create_subject(p_school_id uuid, p_name text, p_code text DEFAULT NULL::text, p_coefficient numeric DEFAULT 1)
 RETURNS subjects
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid:=auth.uid(); result public.subjects;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor
  and m.school_id=p_school_id and m.role in ('school_admin','director')
  and m.status='active' and m.effective_from<=now()
  and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Subject management denied' using errcode='42501'; end if;
 if p_name is null or btrim(p_name)='' or p_coefficient is null or p_coefficient<=0
 then raise exception 'Invalid subject attributes' using errcode='22023'; end if;
 if p_code is not null and exists(select 1 from public.subjects s where s.school_id=p_school_id
  and s.code=p_code) then raise exception 'Subject code already used' using errcode='23505'; end if;
 insert into public.subjects(school_id,name,code,coefficient)
 values (p_school_id,btrim(p_name),nullif(btrim(p_code),''),p_coefficient)
 returning * into result;
 return result;
end
$function$;

CREATE OR REPLACE FUNCTION public.v1_enroll_student(p_school_id uuid, p_student_id uuid, p_year_id uuid, p_class_id uuid, p_enrolled_on date DEFAULT CURRENT_DATE)
 RETURNS student_enrollments
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid := auth.uid(); output public.student_enrollments;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m
  where m.user_id=actor and m.school_id=p_school_id and m.role in ('school_admin','director','staff')
   and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Enrollment access denied' using errcode='42501'; end if;
 if not exists(select 1 from public.academic_years y where y.id=p_year_id and y.school_id=p_school_id and y.status in ('draft','active')
    and p_enrolled_on between y.starts_on and y.ends_on)
 then raise exception 'Academic year does not allow enrollment on that date' using errcode='22023'; end if;
 if not exists(select 1 from public.students s where s.id=p_student_id and s.school_id=p_school_id)
    or not exists(select 1 from public.classes c where c.id=p_class_id and c.school_id=p_school_id)
 then raise exception 'Student and class must belong to this school' using errcode='22023'; end if;
 insert into public.student_enrollments(school_id,student_id,academic_year_id,class_id,enrolled_on)
 values(p_school_id,p_student_id,p_year_id,p_class_id,p_enrolled_on)
 on conflict (student_id,academic_year_id) do update set
   class_id=excluded.class_id,status='active',enrolled_on=excluded.enrolled_on
 returning * into output;
 return output;
end
$function$;

CREATE OR REPLACE FUNCTION public.v1_link_guardian(p_school_id uuid, p_student_id uuid, p_guardian_user_id uuid, p_relationship text, p_is_primary boolean DEFAULT false)
 RETURNS guardian_relationships
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid:=auth.uid(); result public.guardian_relationships;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor
 and m.school_id=p_school_id and m.role in ('school_admin','director','staff')
 and m.status='active' and m.effective_from<=now()
 and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Guardian linking denied' using errcode='42501'; end if;
 if p_relationship is null or p_relationship not in ('mother','father','legal_guardian','other')
 then raise exception 'Invalid guardian relationship' using errcode='22023'; end if;
 if not exists(select 1 from public.students s where s.id=p_student_id and s.school_id=p_school_id)
 then raise exception 'Student does not belong to school' using errcode='22023'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=p_guardian_user_id
 and m.school_id=p_school_id and m.role='parent' and m.status='active'
 and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Guardian must have active parent membership' using errcode='22023'; end if;
 insert into public.guardian_relationships(school_id,student_id,guardian_user_id,relationship,is_primary,is_active)
 values(p_school_id,p_student_id,p_guardian_user_id,p_relationship,coalesce(p_is_primary,false),true)
 on conflict (school_id,student_id,guardian_user_id) do update
 set relationship=excluded.relationship,is_primary=excluded.is_primary,is_active=true
 returning * into result;
 return result;
end
$function$;

CREATE OR REPLACE FUNCTION public.v1_manage_academic_year(p_school_id uuid, p_name text, p_starts_on date, p_ends_on date, p_status text DEFAULT 'draft'::text)
 RETURNS academic_years
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid := auth.uid(); output public.academic_years;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists (select 1 from public.school_memberships m
  where m.user_id=actor and m.school_id=p_school_id and m.role in ('school_admin','director')
   and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Academic year access denied' using errcode='42501'; end if;
 if p_name is null or btrim(p_name)='' or p_starts_on is null or p_ends_on is null or p_starts_on>=p_ends_on
  or p_status is null or p_status not in ('draft','active','closed')
 then raise exception 'Invalid academic year data' using errcode='22023'; end if;
 if p_status='active' and exists(select 1 from public.academic_years y
    where y.school_id=p_school_id and y.status='active' and y.name<>p_name)
 then raise exception 'Another academic year is already active' using errcode='23505'; end if;
 insert into public.academic_years(school_id,name,starts_on,ends_on,status)
 values (p_school_id,p_name,p_starts_on,p_ends_on,p_status)
 on conflict (school_id,name) do update set
   starts_on=excluded.starts_on,ends_on=excluded.ends_on,status=excluded.status
 returning * into output;
 return output;
end
$function$;

CREATE OR REPLACE FUNCTION public.v1_manage_school_membership(p_school_id uuid, p_user_id uuid, p_role text, p_status text DEFAULT 'active'::text, p_effective_from timestamp with time zone DEFAULT now(), p_effective_to timestamp with time zone DEFAULT NULL::timestamp with time zone)
 RETURNS school_memberships
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
 actor uuid := auth.uid();
 global_admin boolean := false;
 school_admin boolean := false;
 old_row public.school_memberships;
 result_row public.school_memberships;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if p_role is null or p_role not in ('school_admin','director','staff','teacher','parent','student','finance') then
   raise exception 'Invalid school role' using errcode='22023';
 end if;
 if p_status is null or p_status not in ('active','suspended','revoked') then
   raise exception 'Invalid membership status' using errcode='22023';
 end if;
 if p_effective_from is null or (p_effective_to is not null and p_effective_to <= p_effective_from) then
   raise exception 'Invalid membership dates' using errcode='22023';
 end if;
 if not exists (select 1 from public.schools s where s.id=p_school_id and s.is_active is true) then
   raise exception 'School missing or inactive' using errcode='22023';
 end if;
 if not exists (select 1 from auth.users u where u.id=p_user_id) then
   raise exception 'User must exist in Supabase Auth' using errcode='22023';
 end if;
 select exists(select 1 from public.user_profiles up where up.user_id=actor and up.role='super_admin')
 into global_admin;
 select exists(select 1 from public.school_memberships m
   where m.user_id=actor and m.school_id=p_school_id and m.role='school_admin'
     and m.status='active' and m.effective_from <= now()
     and (m.effective_to is null or m.effective_to > now()))
 into school_admin;
 if not global_admin and not school_admin then
   raise exception 'School membership management denied' using errcode='42501';
 end if;
 if not global_admin and p_role in ('school_admin','director','finance') then
   raise exception 'Only platform admin can grant privileged roles' using errcode='42501';
 end if;
 select * into old_row from public.school_memberships
 where school_id=p_school_id and user_id=p_user_id for update;
 if found and not global_admin and old_row.role in ('school_admin','director','finance') then
   raise exception 'Cannot change privileged school membership' using errcode='42501';
 end if;
 insert into public.school_memberships
   (user_id,school_id,role,status,effective_from,effective_to)
 values (p_user_id,p_school_id,p_role,p_status,p_effective_from,p_effective_to)
 on conflict (user_id,school_id) do update set
  role=excluded.role,status=excluded.status,
  effective_from=excluded.effective_from,effective_to=excluded.effective_to
 returning * into result_row;
 insert into public.school_membership_audit
 (school_id,target_user_id,changed_by,old_role,old_status,new_role,new_status)
 values (p_school_id,p_user_id,actor,old_row.role,old_row.status,p_role,p_status);
 return result_row;
end;
$function$;

CREATE OR REPLACE FUNCTION public.v1_platform_manage_school(p_action text, p_school_id uuid DEFAULT NULL::uuid, p_name text DEFAULT NULL::text, p_slug text DEFAULT NULL::text, p_city text DEFAULT NULL::text, p_email text DEFAULT NULL::text, p_phone text DEFAULT NULL::text, p_address text DEFAULT NULL::text, p_is_active boolean DEFAULT NULL::boolean)
 RETURNS schools
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_actor uuid;v_before public.schools;v_after public.schools;v_slug text;
begin
 v_actor:=auth.uid();
 if v_actor is null or not public.is_super_admin() then raise exception 'Accès Super Admin requis' using errcode='42501'; end if;
 if p_action not in ('create','update','set_status') then raise exception 'Action invalide';end if;
 if p_action='create' then
  if p_name is null or length(btrim(p_name))<3 or length(btrim(p_name))>150 then raise exception 'Nom invalide (3 à 150 caractères)';end if;
  v_slug:=lower(btrim(coalesce(p_slug,'')));
  if v_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or length(v_slug)>80 then raise exception 'Slug invalide';end if;
  if p_email is not null and p_email<>'' and p_email !~* '^[^@ ]+@[^@ ]+[.][^@ ]+$' then raise exception 'Email invalide';end if;
  insert into public.schools(name,slug,city,email,phone,address,is_active)
  values(btrim(p_name),v_slug,nullif(btrim(p_city),''),nullif(btrim(p_email),''),nullif(btrim(p_phone),''),nullif(btrim(p_address),''),true)
  returning * into v_after;
 else
  if p_school_id is null then raise exception 'Identifiant école requis';end if;
  select * into v_before from public.schools where id=p_school_id for update;
  if not found then raise exception 'École introuvable';end if;
  if p_action='set_status' then
   if p_is_active is null then raise exception 'Statut requis';end if;
   update public.schools set is_active=p_is_active,updated_at=now() where id=p_school_id returning * into v_after;
  else
   if p_name is null or length(btrim(p_name))<3 or length(btrim(p_name))>150 then raise exception 'Nom invalide';end if;
   v_slug:=lower(btrim(coalesce(p_slug,'')));
   if v_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or length(v_slug)>80 then raise exception 'Slug invalide';end if;
   if p_email is not null and p_email<>'' and p_email !~* '^[^@ ]+@[^@ ]+[.][^@ ]+$' then raise exception 'Email invalide';end if;
   update public.schools set name=btrim(p_name),slug=v_slug,city=nullif(btrim(p_city),''),email=nullif(btrim(p_email),''),
   phone=nullif(btrim(p_phone),''),address=nullif(btrim(p_address),''),updated_at=now()
   where id=p_school_id returning * into v_after;
  end if;
 end if;
 insert into public.v1_platform_school_audit(school_id,actor_id,action,before_data,after_data)
 values(v_after.id,v_actor,p_action,to_jsonb(v_before),to_jsonb(v_after));
 return v_after;
end $function$;

CREATE OR REPLACE FUNCTION public.v1_record_payment(p_school_id uuid, p_invoice_id uuid, p_amount numeric, p_method text, p_idempotency_key uuid, p_reference text DEFAULT NULL::text, p_note text DEFAULT NULL::text)
 RETURNS payments
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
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
$function$;

CREATE OR REPLACE FUNCTION public.v1_register_teacher(p_school_id uuid, p_user_id uuid, p_first_name text, p_last_name text, p_specialty text DEFAULT NULL::text)
 RETURNS teachers
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid:=auth.uid(); result public.teachers;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor and m.school_id=p_school_id
  and m.role in ('school_admin','director') and m.status='active'
  and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Teacher registration denied' using errcode='42501'; end if;
 if p_first_name is null or btrim(p_first_name)='' or p_last_name is null or btrim(p_last_name)=''
 then raise exception 'Invalid teacher name' using errcode='22023'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=p_user_id
  and m.school_id=p_school_id and m.role='teacher' and m.status='active'
  and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Teacher requires active school membership' using errcode='22023'; end if;
 insert into public.teachers(school_id,user_id,first_name,last_name,specialty)
 values (p_school_id,p_user_id,btrim(p_first_name),btrim(p_last_name),p_specialty)
 on conflict(school_id,user_id) where user_id is not null
 do update set first_name=excluded.first_name,last_name=excluded.last_name,specialty=excluded.specialty
 returning * into result;
 return result;
end
$function$;

CREATE OR REPLACE FUNCTION public.v1_save_grade(p_school_id uuid, p_evaluation_id uuid, p_student_id uuid, p_score numeric, p_comment text DEFAULT NULL::text)
 RETURNS grades
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid:=auth.uid(); ev public.evaluations; old_grade public.grades;
 output public.grades;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 select * into ev from public.evaluations
 where id=p_evaluation_id and school_id=p_school_id for share;
 if not found or ev.class_id is null or ev.subject_id is null then
  raise exception 'Invalid evaluation' using errcode='22023'; end if;
 if p_score is null or p_score<0 or ev.max_score is null or p_score>ev.max_score
 then raise exception 'Score outside evaluation bounds' using errcode='22023'; end if;
 if not exists(select 1 from public.class_subjects cs where cs.school_id=p_school_id
  and cs.class_id=ev.class_id and cs.subject_id=ev.subject_id and (
   exists(select 1 from public.school_memberships m where m.user_id=actor
    and m.school_id=p_school_id and m.role in ('director','school_admin')
    and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
   or exists(select 1 from public.teachers t join public.school_memberships m
     on m.user_id=t.user_id and m.school_id=t.school_id where t.id=cs.teacher_id
     and t.school_id=p_school_id and t.user_id=actor and m.role='teacher'
     and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
  )) then raise exception 'Grade write not authorized' using errcode='42501'; end if;
 if not exists(select 1 from public.student_enrollments se
  where se.school_id=p_school_id and se.student_id=p_student_id
   and se.class_id=ev.class_id and se.status='active'
   and (ev.evaluation_date is null or
    exists(select 1 from public.academic_years y
    where y.id=se.academic_year_id and ev.evaluation_date between y.starts_on and y.ends_on)))
 then raise exception 'Student not enrolled for evaluation' using errcode='22023'; end if;
 select * into old_grade from public.grades where evaluation_id=p_evaluation_id
  and student_id=p_student_id for update;
 insert into public.grades(school_id,evaluation_id,student_id,score,comment)
 values(p_school_id,p_evaluation_id,p_student_id,p_score,p_comment)
 on conflict(evaluation_id,student_id) do update set
  score=excluded.score,comment=excluded.comment
 returning * into output;
 if old_grade.id is not null and
   (old_grade.score is distinct from output.score or old_grade.comment is distinct from output.comment) then
  insert into public.v1_grade_revisions(school_id,grade_id,changed_by,
   previous_score,updated_score,previous_comment,updated_comment)
  values(p_school_id,output.id,actor,old_grade.score,output.score,old_grade.comment,output.comment);
 end if;
 return output;
end
$function$;

CREATE OR REPLACE FUNCTION public.v2_class_open_year()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
BEGIN
  IF NEW.academic_year_id IS NOT NULL THEN
    IF NOT EXISTS (
      SELECT 1 FROM public.academic_years
      WHERE id = NEW.academic_year_id
        AND school_id = NEW.school_id
        AND status IN ('draft', 'preparation', 'active')
    ) THEN
      RAISE EXCEPTION 'Invalid or closed academic year';
    END IF;
  END IF;
  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.v2_platform_execute(p_action text, p_payload jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
 v_actor uuid:=auth.uid(); v_id uuid;v_school uuid;v_module text;v_plan text;v_status text;
 v_result jsonb;v_target text;v_before jsonb;v_name text;v_amount numeric;v_user uuid;
begin
 if v_actor is null or not public.is_super_admin() then raise exception 'Super Admin required' using errcode='42501';end if;
 if p_payload is null or jsonb_typeof(p_payload)<>'object' then raise exception 'Invalid payload' using errcode='22023';end if;
 if p_action='module_set' then
   v_school:=(p_payload->>'school_id')::uuid;v_module:=p_payload->>'module_id';
   if not exists(select 1 from public.schools where id=v_school) then raise exception 'School not found';end if;
   if not exists(select 1 from public.modules where id=v_module) then raise exception 'Module not found';end if;
   if jsonb_typeof(p_payload->'enabled')<>'boolean' then raise exception 'Enabled must be boolean';end if;
   if (p_payload->>'enabled')::boolean=false and exists(select 1 from public.modules where id=v_module and is_core=true) then
     raise exception 'Core module cannot be disabled';
   end if;
   insert into public.school_modules(school_id,module_id,is_enabled,activated_at)
   values(v_school,v_module,(p_payload->>'enabled')::boolean,case when (p_payload->>'enabled')::boolean then now() else null end)
   on conflict(school_id,module_id) do update set is_enabled=excluded.is_enabled,
     activated_at=case when excluded.is_enabled then coalesce(public.school_modules.activated_at,now()) else null end
   returning to_jsonb(public.school_modules.*) into v_result;
   v_target:=v_school::text||':'||v_module;
 elsif p_action='module_save' then
   v_module:=lower(btrim(p_payload->>'id'));v_name:=btrim(p_payload->>'name');
   if v_module !~ '^[a-z][a-z0-9_]{1,49}$' or length(v_name)<3 or length(v_name)>100 then raise exception 'Invalid module ID or name';end if;
   select to_jsonb(x) into v_before from public.modules x where x.id=v_module;
   if v_before is not null and (v_before->>'is_core')::boolean <> coalesce((p_payload->>'is_core')::boolean,false) then raise exception 'Core classification cannot be changed';end if;
   insert into public.modules(id,name,description,is_core,pillar)
   values(v_module,v_name,nullif(btrim(p_payload->>'description'),''),coalesce((p_payload->>'is_core')::boolean,false),nullif(btrim(p_payload->>'pillar'),''))
   on conflict(id) do update set name=excluded.name,description=excluded.description,pillar=excluded.pillar
   returning to_jsonb(public.modules.*) into v_result;
   v_target:=v_module;
 elsif p_action='plan_save' then
   v_plan:=lower(btrim(p_payload->>'id'));v_name:=btrim(p_payload->>'display_name');
   if v_plan !~ '^[a-z][a-z0-9_-]{1,49}$' or length(v_name)<3 or length(v_name)>100 then raise exception 'Invalid plan ID or name';end if;
   v_amount:=(p_payload->>'monthly_price_mad')::numeric;
   if v_amount<0 or v_amount>10000000 or scale(v_amount)>2 then raise exception 'Invalid price';end if;
   select to_jsonb(x) into v_before from public.platform_plans x where x.id=v_plan;
   insert into public.platform_plans(id,display_name,monthly_price_mad,currency,is_active)
   values(v_plan,v_name,v_amount,'MAD',coalesce((p_payload->>'is_active')::boolean,true))
   on conflict(id) do update set display_name=excluded.display_name,monthly_price_mad=excluded.monthly_price_mad,is_active=excluded.is_active
   returning to_jsonb(public.platform_plans.*) into v_result;
   v_target:=v_plan;
 elsif p_action='subscription_save' then
   v_school:=(p_payload->>'school_id')::uuid;v_plan:=p_payload->>'plan_id';
   v_status:=p_payload->>'status';
   if v_status not in ('trial','active','past_due','suspended','cancelled') then raise exception 'Invalid subscription status';end if;
   if not exists(select 1 from public.schools where id=v_school) then raise exception 'School not found';end if;
   if not exists(select 1 from public.platform_plans where id=v_plan) then raise exception 'Plan not found';end if;
   if nullif(p_payload->>'id','') is not null then
     v_id:=(p_payload->>'id')::uuid;
     select to_jsonb(x) into v_before from public.platform_subscriptions x where x.id=v_id and x.school_id=v_school for update;
     if v_before is null then raise exception 'Subscription not found for school';end if;
     update public.platform_subscriptions set plan_id=v_plan,status=v_status,
       starts_at=coalesce((p_payload->>'starts_at')::timestamptz,starts_at),
       ends_at=(p_payload->>'ends_at')::timestamptz
     where id=v_id returning to_jsonb(public.platform_subscriptions.*) into v_result;
   else
     insert into public.platform_subscriptions(school_id,plan_id,status,starts_at,ends_at)
     values(v_school,v_plan,v_status,coalesce((p_payload->>'starts_at')::timestamptz,now()),(p_payload->>'ends_at')::timestamptz)
     returning to_jsonb(public.platform_subscriptions.*) into v_result;
   end if;
   v_target:=v_result->>'id';
 elsif p_action='membership_save' then
   v_school:=(p_payload->>'school_id')::uuid;v_user:=(p_payload->>'user_id')::uuid;
   v_result:=to_jsonb(public.v1_manage_school_membership(v_school,v_user,p_payload->>'role',coalesce(p_payload->>'status','active'),now(),null));
   v_target:=v_user::text||':'||v_school::text;
 elsif p_action='billing_create' then
   v_school:=(p_payload->>'school_id')::uuid;
   v_amount:=(p_payload->>'amount_due_mad')::numeric;
   if v_amount<0 or v_amount>10000000 or scale(v_amount)>2 then raise exception 'Invalid billing amount';end if;
   v_name:=btrim(p_payload->>'reference');
   if length(v_name)<3 or length(v_name)>100 then raise exception 'Invalid reference';end if;
   v_id:=(p_payload->>'subscription_id')::uuid;
   if not exists(select 1 from public.platform_subscriptions where id=v_id and school_id=v_school) then raise exception 'Subscription does not belong to school';end if;
   insert into public.platform_billing_documents(school_id,subscription_id,reference,amount_due_mad,status,issued_on)
   values(v_school,v_id,v_name,v_amount,'issued',coalesce((p_payload->>'issued_on')::date,current_date))
   returning to_jsonb(public.platform_billing_documents.*) into v_result;
   v_target:=v_result->>'id';
 else
   raise exception 'Unsupported platform action' using errcode='22023';
 end if;
 insert into public.v2_platform_audit(actor_id,action,target_type,target_id,details)
 values(v_actor,p_action,split_part(p_action,'_',1),v_target,jsonb_build_object('before',v_before,'after',v_result));
 return v_result;
end $function$;

CREATE OR REPLACE FUNCTION public.v2_platform_snapshot()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
 if auth.uid() is null or not public.is_super_admin() then raise exception 'Super Admin required' using errcode='42501';end if;
 return jsonb_build_object(
  'schools',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.schools x),'[]'::jsonb),
  'modules',coalesce((select jsonb_agg(to_jsonb(x) order by x.pillar,x.name) from public.modules x),'[]'::jsonb),
  'links',coalesce((select jsonb_agg(to_jsonb(x)) from public.school_modules x),'[]'::jsonb),
  'plans',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.platform_plans x),'[]'::jsonb),
  'subscriptions',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.platform_subscriptions x),'[]'::jsonb),
  'billing',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.platform_billing_documents x),'[]'::jsonb),
  'users',coalesce((select jsonb_agg(jsonb_build_object('user_id',u.id,'email',u.email,'created_at',u.created_at,'last_sign_in_at',u.last_sign_in_at,'full_name',p.full_name,'global_role',p.role) order by u.created_at desc)
    from auth.users u left join public.user_profiles p on p.user_id=u.id),'[]'::jsonb),
  'memberships',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.school_memberships x),'[]'::jsonb),
  'activity',coalesce((select jsonb_agg(to_jsonb(a) order by a.created_at desc) from (select * from public.v2_platform_audit order by created_at desc limit 150) a),'[]'::jsonb),
  'school_audit',coalesce((select jsonb_agg(jsonb_build_object('school_id',a.school_id,'action',a.action,'actor_id',a.actor_id,'created_at',a.created_at) order by a.created_at desc) from (select * from public.v1_platform_school_audit order by created_at desc limit 100) a),'[]'::jsonb)
 );
end $function$;

CREATE OR REPLACE FUNCTION public.v3_branding_can_manage(p_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
select auth.uid() is not null and (
 public.is_super_admin()
 or exists(select 1 from public.school_memberships m join public.schools s on s.id=m.school_id
  where m.school_id=p_school_id and m.user_id=auth.uid() and m.role='school_admin'
  and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()) and s.is_active)
 or (
  not exists(select 1 from public.school_memberships m where m.user_id=auth.uid() and m.school_id=p_school_id)
  and exists(select 1 from public.user_profiles u join public.schools s on s.id=u.school_id
   where u.user_id=auth.uid() and u.school_id=p_school_id and u.role='school_admin' and s.is_active)
 )
) $function$;

CREATE OR REPLACE FUNCTION public.v3_branding_manage(p_school_id uuid, p_action text, p_brand jsonb DEFAULT NULL::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_row public.school_branding;v_brand jsonb;v_logo text;v_primary text;v_secondary text;v_before jsonb;
begin
 if not public.v3_branding_can_manage(p_school_id) then raise exception 'Accès refusé' using errcode='42501';end if;
 if not exists(select 1 from public.schools where id=p_school_id) then raise exception 'École introuvable';end if;
 insert into public.school_branding(school_id) values(p_school_id) on conflict do nothing;
 select * into v_row from public.school_branding where school_id=p_school_id for update;
 if p_action='get' then
   return jsonb_build_object('school_id',p_school_id,'draft',v_row.draft,'published',v_row.published,'version',v_row.version,'published_at',v_row.published_at);
 elsif p_action='save_draft' then
   if jsonb_typeof(p_brand)<>'object' then raise exception 'Configuration invalide';end if;
   if (select count(*) from jsonb_object_keys(p_brand))<>3 or not (p_brand ?& array['primary_color','secondary_color','logo_path']) then raise exception 'Champs inattendus';end if;
   v_primary:=p_brand->>'primary_color';v_secondary:=p_brand->>'secondary_color';v_logo:=p_brand->>'logo_path';
   if v_primary !~ '^#[0-9A-Fa-f]{6}$' or v_secondary !~ '^#[0-9A-Fa-f]{6}$' then raise exception 'Couleurs invalides';end if;
   if v_logo is not null and v_logo<>'' and v_logo !~ ('^'||p_school_id::text||'/[a-f0-9-]{36}[.](png|jpg|jpeg|webp)$') then raise exception 'Logo non autorisé';end if;
   v_brand:=jsonb_build_object('primary_color',upper(v_primary),'secondary_color',upper(v_secondary),'logo_path',coalesce(v_logo,''));
   update public.school_branding set draft=v_brand,updated_at=now(),updated_by=auth.uid() where school_id=p_school_id returning * into v_row;
 elsif p_action='publish' then
   if not (v_row.draft ?& array['primary_color','secondary_color','logo_path']) then raise exception 'Enregistrez le brouillon avant publication';end if;
   v_before:=v_row.published;
   update public.school_branding set published=draft,version=version+1,published_at=now(),updated_at=now(),updated_by=auth.uid() where school_id=p_school_id returning * into v_row;
   update public.schools set primary_color=v_row.published->>'primary_color',secondary_color=v_row.published->>'secondary_color',
     logo_url=case when nullif(v_row.published->>'logo_path','') is null then null else 'https://zgdjnaycsydohikejskk.supabase.co/storage/v1/object/public/madrassaos-branding/'||(v_row.published->>'logo_path') end,updated_at=now()
   where id=p_school_id;
   insert into public.v2_platform_audit(actor_id,action,target_type,target_id,details)
   values(auth.uid(),'branding_publish','school',p_school_id::text,jsonb_build_object('previous',v_before,'published',v_row.published,'version',v_row.version));
 elsif p_action='reset_draft' then
   update public.school_branding set draft=published,updated_at=now(),updated_by=auth.uid() where school_id=p_school_id returning * into v_row;
 else raise exception 'Action inconnue';end if;
 return jsonb_build_object('school_id',p_school_id,'draft',v_row.draft,'published',v_row.published,'version',v_row.version,'published_at',v_row.published_at);
end $function$;

CREATE OR REPLACE FUNCTION public.v3_branding_public(p_school_slug text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_school public.schools;v_brand jsonb;v_version integer;
begin
 if p_school_slug is null or length(p_school_slug)>80 then return null;end if;
 select * into v_school from public.schools where slug=p_school_slug and is_active=true;
 if not found then return null;end if;
 select published,version into v_brand,v_version from public.school_branding where school_id=v_school.id;
 return jsonb_build_object('school_id',v_school.id,'school_name',v_school.name,'slug',v_school.slug,
   'primary_color',coalesce(v_brand->>'primary_color',v_school.primary_color,'#4165E8'),
   'secondary_color',coalesce(v_brand->>'secondary_color',v_school.secondary_color,'#17A98B'),
   'logo_url',case when nullif(v_brand->>'logo_path','') is not null then 'https://zgdjnaycsydohikejskk.supabase.co/storage/v1/object/public/madrassaos-branding/'||(v_brand->>'logo_path') else v_school.logo_url end,
   'version',coalesce(v_version,0));
end $function$;

CREATE OR REPLACE FUNCTION public.v3_branding_validate_logo()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_path text;
begin
 v_path:=new.draft->>'logo_path';
 if v_path is not null and v_path<>'' then
  if v_path !~ ('^'||new.school_id::text||'/[a-f0-9-]{36}[.](png|jpg|jpeg|webp)$') then raise exception 'Chemin de logo invalide';end if;
  if not exists(select 1 from storage.objects o where o.bucket_id='madrassaos-branding' and o.name=v_path) then raise exception 'Le fichier du logo est introuvable';end if;
 end if;
 return new;
end $function$;

CREATE OR REPLACE FUNCTION public.v3_submit_saas_prospect(p_school_name text, p_contact_name text, p_contact_email text, p_contact_phone text DEFAULT NULL::text, p_city text DEFAULT NULL::text, p_notes text DEFAULT NULL::text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE v_id UUID;
BEGIN
  IF length(trim(coalesce(p_school_name, ''))) < 2 OR length(trim(coalesce(p_contact_email, ''))) < 5 THEN
    RAISE EXCEPTION 'Invalid prospect payload';
  END IF;
  INSERT INTO public.saas_prospects (school_name, contact_name, contact_email, contact_phone, city, notes, stage)
  VALUES (trim(p_school_name), trim(p_contact_name), trim(p_contact_email), nullif(trim(p_contact_phone), ''), nullif(trim(p_city), ''), nullif(trim(p_notes), ''), 'lead')
  RETURNING id INTO v_id;
  RETURN v_id;
END;
$function$;
RESET check_function_bodies;
