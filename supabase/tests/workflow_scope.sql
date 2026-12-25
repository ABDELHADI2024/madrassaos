BEGIN;
DO $test$
DECLARE s uuid; p uuid; d uuid; own_def uuid; private_def uuid; i uuid; n int;
BEGIN
 IF current_setting('madrassaos.isolated_test',true) IS DISTINCT FROM 'on' THEN RAISE EXCEPTION 'isolated only'; END IF;
 SELECT id INTO STRICT s FROM public.sec_bootstrap_ids WHERE key='school';
 SELECT id INTO STRICT p FROM public.sec_bootstrap_ids WHERE key='parent';
 SELECT id INTO STRICT d FROM public.sec_bootstrap_ids WHERE key='director';
 INSERT INTO public.workflow_definitions(school_id,code,label,version) VALUES(s,'autorisations_parentales','Test parent',1001) RETURNING id INTO own_def;
 INSERT INTO public.workflow_definitions(school_id,code,label,version) VALUES(s,'sante','Test santé',1001) RETURNING id INTO private_def;
 INSERT INTO public.workflow_instances(school_id,definition_id,definition_version,started_by) VALUES(s,private_def,1001,d);
 PERFORM set_config('request.jwt.claim.sub',p::text,true);
 SET LOCAL ROLE authenticated;
 IF EXISTS (SELECT 1 FROM public.workflow_instances WHERE definition_id=private_def) THEN RAISE EXCEPTION 'private workflow visible'; END IF;
 INSERT INTO public.workflow_instances(school_id,definition_id,definition_version,started_by) VALUES(s,own_def,1001,p) RETURNING id INTO i;
 IF i IS NULL THEN RAISE EXCEPTION 'missing personal workflow'; END IF;
 UPDATE public.workflow_instances SET status='completed' WHERE id=i;
 GET DIAGNOSTICS n=ROW_COUNT;
 IF n<>0 THEN RAISE EXCEPTION 'self validation'; END IF;
 DELETE FROM public.workflow_instances WHERE id=i;
 IF FOUND THEN RAISE EXCEPTION 'self deletion'; END IF;
 BEGIN
   INSERT INTO public.workflow_instances(school_id,definition_id,definition_version,started_by) VALUES(s,private_def,1001,p);
   RAISE EXCEPTION 'wrong circuit';
 EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 BEGIN
   INSERT INTO public.workflow_instances(school_id,definition_id,definition_version,started_by) VALUES(s,own_def,1001,d);
   RAISE EXCEPTION 'wrong actor';
 EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 PERFORM set_config('request.jwt.claim.sub',d::text,true);
 UPDATE public.workflow_instances SET status='completed' WHERE id=i;
 IF NOT FOUND THEN RAISE EXCEPTION 'director blocked'; END IF;
 RESET ROLE;
 RAISE NOTICE 'PASS workflow scope: confidentiality, submission, role, actor, no self approval or deletion, director decision';
END $test$;
ROLLBACK;
