-- Run on the isolated sec_eleve_functional fixtures only.
BEGIN;
DO $test$
DECLARE s uuid; y uuid; t uuid; d uuid; f uuid; l uuid; a uuid; b uuid; c uuid; m uuid; other_employee uuid; other_school uuid;
BEGIN
 IF current_setting('madrassaos.isolated_test',true) IS DISTINCT FROM 'on' THEN RAISE EXCEPTION 'isolated only'; END IF;
 SELECT id INTO STRICT s FROM public.sec_bootstrap_ids WHERE key='school';
 SELECT id INTO STRICT y FROM public.sec_bootstrap_ids WHERE key='year';
 SELECT id INTO STRICT t FROM public.sec_bootstrap_ids WHERE key='unassigned';
 SELECT id INTO STRICT d FROM public.sec_bootstrap_ids WHERE key='director';
 SELECT id INTO STRICT f FROM public.sec_bootstrap_ids WHERE key='finance';
 INSERT INTO public.school_roles(school_id,code,origin,route,label) VALUES(s,'staff','system','/','Personnel') ON CONFLICT DO NOTHING;
 INSERT INTO public.memberships(school_id,user_id,role_id,status)
 SELECT s,t,id,'active' FROM public.school_roles WHERE school_id=s AND code='staff';
 INSERT INTO public.hr_employees(school_id,user_id,employee_code,full_name,job_title) VALUES(s,t,'test01','Test','Test');
 SELECT id INTO STRICT other_school FROM public.sec_bootstrap_ids WHERE key='other_school';
 INSERT INTO public.hr_employees(school_id,user_id,employee_code,full_name,job_title)
 VALUES(s,d,'test02','Direction test','Direction') RETURNING id INTO other_employee;
 INSERT INTO public.delegations(school_id,delegator_user_id,delegate_user_id,granted_permissions,starts_at,ends_at,status,reason,max_amount_cents)
 VALUES(s,f,d,ARRAY['finance.approve'],now()-interval '1 hour',now()+interval '1 hour','active','Test Ahmed',1000000) RETURNING id INTO m;
 PERFORM set_config('request.jwt.claim.sub',t::text,true);
 SET LOCAL ROLE authenticated;
 BEGIN PERFORM public.sms_create_personal_school_expense(s,pg_catalog.gen_random_uuid(),'Test','Année invalide',500);
 RAISE EXCEPTION 'wrong year'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 -- A05: a staff member cannot submit a leave for another employee.
 BEGIN
   INSERT INTO public.hr_leaves(school_id,employee_id,starts_on,ends_on,reason,status)
   VALUES(s,other_employee,'2027-02-01','2027-02-02','Substitution','pending');
   RAISE EXCEPTION 'substitution accepted';
 EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 BEGIN PERFORM public.sms_request_leave(other_school,'2027-02-01','2027-02-02','Autre école');
 RAISE EXCEPTION 'other school accepted'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 l:=public.sms_request_leave(s,'2027-01-01','2027-01-05','Congé');
 IF NOT EXISTS(SELECT FROM public.sms_my_leaves(s) WHERE id=l) THEN RAISE EXCEPTION 'leave invisible'; END IF;
 BEGIN
  PERFORM public.sms_request_leave(s,'2027-01-04','2027-01-07','Congé');
  RAISE EXCEPTION 'overlap accepted';
 EXCEPTION WHEN exclusion_violation THEN NULL; END;
 a:=public.sms_create_personal_school_expense(s,y,'Test','Seuil A',999900);
 b:=public.sms_create_personal_school_expense(s,y,'Test','Seuil B',1000000);
 c:=public.sms_create_personal_school_expense(s,y,'Test','Seuil C',1000100);
 IF (SELECT count(*) FROM public.school_expenses WHERE id IN (a,b,c))<>3 THEN RAISE EXCEPTION 'expenses invisible'; END IF;
 PERFORM set_config('request.jwt.claim.sub',d::text,true);
 UPDATE public.hr_leaves SET status='approved',approved_by=d WHERE id=l;
 IF NOT FOUND THEN RAISE EXCEPTION 'leave not approved'; END IF;
 BEGIN UPDATE public.hr_leaves SET status='rejected',approved_by=d WHERE id=l;
 RAISE EXCEPTION 'second decision'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 PERFORM public.sms_approve_school_expense(s,a);
 BEGIN PERFORM public.sms_approve_school_expense(s,a); RAISE EXCEPTION 'duplicate'; EXCEPTION WHEN invalid_parameter_value THEN NULL; END;
 BEGIN PERFORM public.sms_approve_school_expense(s,b); RAISE EXCEPTION 'limit'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 BEGIN PERFORM public.sms_approve_school_expense(s,c); RAISE EXCEPTION 'above'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 RESET ROLE;
 UPDATE public.delegations SET status='revoked',revoked_by=f WHERE id=m;
 PERFORM set_config('request.jwt.claim.sub',t::text,true);
 SET LOCAL ROLE authenticated;
 a:=public.sms_create_personal_school_expense(s,y,'Test','Après retrait',500);
 PERFORM set_config('request.jwt.claim.sub',d::text,true);
 BEGIN PERFORM public.sms_approve_school_expense(s,a); RAISE EXCEPTION 'revoked'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 PERFORM set_config('request.jwt.claim.sub',f::text,true);
 PERFORM public.sms_approve_school_expense(s,b);
 a:=public.sms_create_personal_school_expense(s,y,'Test','Dossier propre',1000);
 BEGIN PERFORM public.sms_approve_school_expense(s,a); RAISE EXCEPTION 'self approval'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 -- A04: personal status must be visible, never another employee's expense.
 PERFORM set_config('request.jwt.claim.sub',t::text,true);
 IF EXISTS(SELECT FROM public.school_expenses WHERE id=a) THEN RAISE EXCEPTION 'staff read finance expense'; END IF;
 IF NOT EXISTS(SELECT FROM public.school_expenses WHERE id=b AND status='approved') THEN RAISE EXCEPTION 'missing expense status'; END IF;
 IF NOT EXISTS(SELECT FROM public.sms_my_leaves(s) WHERE id=l AND status='approved') THEN RAISE EXCEPTION 'missing leave status'; END IF;
 PERFORM set_config('request.jwt.claim.sub',d::text,true);
 l:=public.sms_request_leave(s,'2027-02-01','2027-02-02','Direction');
 BEGIN UPDATE public.hr_leaves SET status='approved',approved_by=d WHERE id=l;
 RAISE EXCEPTION 'self leave decision'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 PERFORM set_config('request.jwt.claim.sub',t::text,true);
 IF EXISTS(SELECT FROM public.sms_my_leaves(s) WHERE id=l) THEN RAISE EXCEPTION 'leave leak'; END IF;
 PERFORM set_config('request.jwt.claim.sub',f::text,true);
 IF EXISTS(SELECT FROM public.hr_leaves WHERE id=l) THEN RAISE EXCEPTION 'finance sees leave'; END IF;
 RESET ROLE;
 IF NOT EXISTS(SELECT FROM public.school_expenses WHERE id=c AND status='pending') THEN RAISE EXCEPTION 'status'; END IF;
END $test$;
ROLLBACK;
