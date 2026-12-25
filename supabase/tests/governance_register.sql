BEGIN;
DO $test$
DECLARE s uuid; p uuid; d uuid; token uuid:=gen_random_uuid();
BEGIN
 IF current_setting('madrassaos.isolated_test',true) IS DISTINCT FROM 'on' THEN RAISE EXCEPTION 'isolated only'; END IF;
 SELECT id INTO STRICT s FROM public.sec_bootstrap_ids WHERE key='school';
 SELECT id INTO STRICT p FROM public.sec_bootstrap_ids WHERE key='parent';
 SELECT id INTO STRICT d FROM public.sec_bootstrap_ids WHERE key='director';
 PERFORM set_config('request.jwt.claim.sub',d::text,true);
 SET LOCAL ROLE authenticated;
 INSERT INTO public.school_governance_register(school_id,kind,title,evidence,request_id) VALUES(s,'quality','Contrôle','TEST-001',token);
 IF NOT EXISTS (SELECT 1 FROM public.school_governance_register WHERE request_id=token AND created_by=d) THEN RAISE EXCEPTION 'director read'; END IF;
 BEGIN
  INSERT INTO public.school_governance_register(school_id,kind,title,evidence,request_id) VALUES(s,'quality','Contrôle','TEST-001',token);
  RAISE EXCEPTION 'duplicate allowed';
 EXCEPTION WHEN unique_violation THEN NULL; END;
 BEGIN
  DELETE FROM public.school_governance_register WHERE request_id=token;
  RAISE EXCEPTION 'delete allowed';
 EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 PERFORM set_config('request.jwt.claim.sub',p::text,true);
 IF EXISTS (SELECT 1 FROM public.school_governance_register WHERE request_id=token) THEN RAISE EXCEPTION 'parent read'; END IF;
 BEGIN
  INSERT INTO public.school_governance_register(school_id,kind,title,evidence,request_id) VALUES(s,'rights','Test','REF',gen_random_uuid());
  RAISE EXCEPTION 'parent write';
 EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 RESET ROLE;
 RAISE NOTICE 'PASS school register access, attribution, immutable records and duplicate rejection';
END $test$;
ROLLBACK;
