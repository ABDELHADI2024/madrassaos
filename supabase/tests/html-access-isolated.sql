-- Disposable HTML contract only. Never apply as an application migration.
BEGIN;
DO $$ BEGIN
  IF current_setting('sms.html_test',true) IS DISTINCT FROM 'on'
    OR to_regclass('public.schools') IS NOT NULL THEN
    RAISE EXCEPTION 'Expected empty HTML test database';
  END IF;
END $$;
CREATE TABLE public.organizations(id int PRIMARY KEY, name text, code text, status text, created_at timestamptz default now());
CREATE TABLE public.schools(LIKE public.organizations INCLUDING ALL);
INSERT INTO public.organizations VALUES(1,'Groupe test','G1','active');
INSERT INTO public.schools VALUES(1,'École test','E1','active');
CREATE TABLE public.platform_memberships(id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid REFERENCES auth.users NOT NULL, role_code text NOT NULL, status text NOT NULL);
CREATE TABLE public.school_memberships(LIKE public.platform_memberships INCLUDING ALL, school_id int REFERENCES public.schools DEFAULT 1);
CREATE TABLE public.group_memberships(LIKE public.platform_memberships INCLUDING ALL, organization_id int REFERENCES public.organizations DEFAULT 1);
CREATE TABLE public.support_sessions(id uuid PRIMARY KEY, created_at timestamptz);
CREATE TABLE public.audit_logs(LIKE public.support_sessions INCLUDING ALL);
DO $$ DECLARE t text; BEGIN
  FOREACH t IN ARRAY ARRAY['schools','organizations','platform_memberships','school_memberships','group_memberships','support_sessions','audit_logs'] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY',t);
    EXECUTE format('GRANT SELECT ON public.%I TO authenticated',t);
    EXECUTE format('GRANT ALL ON public.%I TO service_role',t);
    IF t LIKE '%memberships' THEN
      EXECUTE format('CREATE POLICY own ON public.%I FOR SELECT TO authenticated USING (user_id=auth.uid())',t);
    END IF;
  END LOOP;
END $$;
CREATE FUNCTION public.is_super_admin() RETURNS boolean LANGUAGE sql STABLE AS $$
 SELECT EXISTS(SELECT 1 FROM public.platform_memberships WHERE user_id=auth.uid() AND status='active' AND role_code='super_admin')
$$;
CREATE POLICY visible ON public.schools FOR SELECT TO authenticated USING
(public.is_super_admin() OR EXISTS(SELECT 1 FROM public.school_memberships WHERE school_id=schools.id AND status='active'));
CREATE POLICY visible ON public.organizations FOR SELECT TO authenticated USING
(public.is_super_admin() OR EXISTS(SELECT 1 FROM public.group_memberships WHERE organization_id=organizations.id AND status='active'));
NOTIFY pgrst, 'reload schema';
COMMIT;
