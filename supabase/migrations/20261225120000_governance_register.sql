-- Append-only school register. Evidence references are recorded by a manager.
BEGIN;
CREATE TABLE public.school_governance_register (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 school_id uuid NOT NULL REFERENCES public.schools(id),
 created_by uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id),
 created_at timestamptz NOT NULL DEFAULT now(),
 kind text NOT NULL CHECK(kind IN ('classification','consent','withdrawal','retention','erasure','rights','alert','access','incident','backup','restore','continuity','objective','quality','risk','report')),
 title text NOT NULL CHECK(length(btrim(title)) BETWEEN 1 AND 140),
 evidence text NOT NULL CHECK(length(btrim(evidence)) BETWEEN 1 AND 300),
 request_id uuid NOT NULL,
 UNIQUE(school_id,request_id)
);
CREATE INDEX governance_register_scope ON public.school_governance_register(school_id,kind,created_at DESC);
ALTER TABLE public.school_governance_register ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.school_governance_register FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT(school_id,kind,title,evidence,request_id) ON public.school_governance_register TO authenticated;
CREATE POLICY read_register ON public.school_governance_register FOR SELECT TO authenticated USING
 (public.is_school_owner(school_id) OR public.has_school_role(school_id,ARRAY['owner','director','school_admin']) OR public.is_platform_admin());
CREATE POLICY write_register ON public.school_governance_register FOR INSERT TO authenticated WITH CHECK
 (created_by=auth.uid() AND (public.is_school_owner(school_id) OR public.has_school_role(school_id,ARRAY['owner','director','school_admin']) OR public.is_platform_admin()));
COMMIT;
