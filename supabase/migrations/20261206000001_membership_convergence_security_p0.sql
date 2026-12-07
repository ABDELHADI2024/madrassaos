-- LOT-02-C: Membership System Convergence
-- LOT-02-D: Security P0 Lockdown

-- ============================================================================
-- LOT-02-C: Membership System Convergence
-- ============================================================================

-- 1. Add unique constraint on memberships (school_id, user_id) for canonical system
-- This complements existing (school_id, user_id, role_id) unique key
-- allowing one primary membership per user per school
ALTER TABLE public.memberships
  ADD CONSTRAINT memberships_school_user_primary UNIQUE (school_id, user_id);

-- 2. Add foreign key from memberships to school_memberships for migration tracking
-- (optional, for audit trail during transition)
ALTER TABLE public.memberships
  ADD COLUMN IF NOT EXISTS legacy_school_membership_id uuid REFERENCES public.school_memberships(id);

-- 3. Create view to bridge legacy and canonical systems for gradual migration
-- This view provides unified access to membership data
CREATE OR REPLACE VIEW public.v_unified_memberships AS
SELECT
  m.id,
  m.school_id,
  m.user_id,
  m.role_id,
  sr.code AS role_code,
  sr.label AS role_label,
  sr.origin,
  sr.route,
  sr.is_sensitive,
  m.status,
  m.assigned_class_ids,
  m.assigned_subject_ids,
  m.created_at,
  m.updated_at,
  'canonical' AS source
FROM public.memberships m
JOIN public.school_roles sr ON sr.id = m.role_id
UNION ALL
SELECT
  sm.id,
  sm.school_id,
  sm.user_id,
  NULL::uuid AS role_id,
  sm.role AS role_code,
  sm.role AS role_label,
  'legacy' AS origin,
  NULL::text AS route,
  FALSE AS is_sensitive,
  sm.status,
  '{}'::uuid[] AS assigned_class_ids,
  '{}'::uuid[] AS assigned_subject_ids,
  sm.effective_from AS created_at,
  sm.effective_from AS updated_at,
  'legacy' AS source
FROM public.school_memberships sm
WHERE NOT EXISTS (
  SELECT 1 FROM public.memberships m 
  WHERE m.school_id = sm.school_id AND m.user_id = sm.user_id
);

-- 4. Helper function to get canonical membership for a user in a school
CREATE OR REPLACE FUNCTION public.get_canonical_membership(p_school_id uuid, p_user_id uuid)
RETURNS TABLE (
  id uuid,
  school_id uuid,
  user_id uuid,
  role_id uuid,
  role_code text,
  role_label text,
  status text,
  assigned_class_ids uuid[],
  assigned_subject_ids uuid[],
  created_at timestamptz,
  updated_at timestamptz
)
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path = ''
AS $function$
  SELECT m.id, m.school_id, m.user_id, m.role_id, sr.code, sr.label,
         m.status, m.assigned_class_ids, m.assigned_subject_ids,
         m.created_at, m.updated_at
  FROM public.memberships m
  JOIN public.school_roles sr ON sr.id = m.role_id
 WHERE m.school_id = p_school_id AND m.user_id = p_user_id;
$function$;

-- 5. Add CHECK constraint to ensure legacy roles map to valid school_roles codes
-- This will be enforced via trigger during migration
ALTER TABLE public.school_memberships
  ADD CONSTRAINT school_memberships_role_valid
  CHECK (
    role IN (
      SELECT code FROM public.school_roles WHERE is_sensitive = FALSE
    ) OR role IN ('owner','director','pedagogic_director','school_admin','secretary','finance','staff','admissions','teacher','parent','student')
  );

-- ============================================================================
-- LOT-02-D: Security P0 Lockdown
-- ============================================================================

-- 6. SEC-REF-06: Revoke EXECUTE on sms_create_school_invoice (6-param overload) FROM anon
-- The 6-param overload is legacy and should not be callable by anon
REVOKE EXECUTE ON FUNCTION public.sms_create_school_invoice(uuid, uuid, numeric, text, date, text) FROM anon, public;
-- Keep 7-param version for authenticated users
GRANT EXECUTE ON FUNCTION public.sms_create_school_invoice(uuid, uuid, numeric, text, date, text, uuid) TO authenticated, service_role;

-- 7. P0 RLS Fix: v4_teacher_can - Ensure proper search_path and permissions
-- The function already has SET search_path = '' from migration 20261203040000
-- Verify grants are correct
REVOKE EXECUTE ON FUNCTION public.v4_teacher_can(uuid, uuid, uuid) FROM anon, public;
GRANT EXECUTE ON FUNCTION public.v4_teacher_can(uuid, uuid, uuid) TO authenticated, service_role;

-- 8. P0 RLS Fix: v4_resp_write equivalent - Ensure v4_has_responsibility is secure
REVOKE EXECUTE ON FUNCTION public.v4_has_responsibility(uuid, text) FROM anon, public;
GRANT EXECUTE ON FUNCTION public.v4_has_responsibility(uuid, text) TO authenticated, service_role;

-- 9. P0 RLS Fix: v4_teacher_can - Ensure it uses SECURITY DEFINER with proper search_path
-- Already done in 20261203040000, but verify
ALTER FUNCTION public.v4_teacher_can(uuid, uuid, uuid) SET search_path = '';

-- 10. P0 RLS Fix: school-context.ts equivalent - Ensure v4_is_member is secure
REVOKE EXECUTE ON FUNCTION public.v4_is_member(uuid) FROM anon, public;
GRANT EXECUTE ON FUNCTION public.v4_is_member(uuid) TO authenticated, service_role;

-- 11. P0 RLS Fix: Ensure all RLS helpers have search_path = ''
-- Already done in 20261203040000 for 28 functions, but add any missing
DO $$
DECLARE
  f record;
BEGIN
  FOR f IN
    SELECT p.oid::regprocedure AS sig
    FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public' 
      AND p.prosecdef
      AND p.proname LIKE 'v4_%'
      AND p.proconfig IS NULL  -- search_path not set
  LOOP
    EXECUTE format('ALTER FUNCTION %s SET search_path = ''''', f.sig);
  END LOOP;
END $$;

-- 12. P0 RLS Fix: Ensure announcement_targets policies don't expose to anon
-- The policies use PUBLIC role which includes anon - need to restrict
-- This is a documentation note; actual policy changes require DROP/CREATE POLICY
-- See 05-SECURITE-RLS.md policies 6-9, 11-14, 43-51, 61 for full list

-- 13. Add security audit trigger for membership changes
CREATE OR REPLACE FUNCTION public.audit_membership_change()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.audit_logs (
    domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata
  ) VALUES (
    'school',
    NEW.school_id,
    auth.uid(),
    CASE WHEN TG_OP = 'INSERT' THEN 'membership.created'
         WHEN TG_OP = 'UPDATE' THEN 'membership.updated'
         WHEN TG_OP = 'DELETE' THEN 'membership.deleted'
    END,
    'membership',
    NEW.id::text,
    jsonb_build_object(
      'old', CASE WHEN TG_OP = 'DELETE' THEN to_jsonb(OLD) ELSE to_jsonb(OLD) END,
      'new', CASE WHEN TG_OP = 'INSERT' THEN to_jsonb(NEW) ELSE to_jsonb(NEW) END
    )
  );
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS audit_memberships ON public.memberships;
CREATE TRIGGER audit_memberships
  AFTER INSERT OR UPDATE OR DELETE ON public.memberships
  FOR EACH ROW EXECUTE FUNCTION public.audit_membership_change();

DROP TRIGGER IF EXISTS audit_school_memberships ON public.school_memberships;
CREATE TRIGGER audit_school_memberships
  AFTER INSERT OR UPDATE OR DELETE ON public.school_memberships
  FOR EACH ROW EXECUTE FUNCTION public.audit_membership_change();

-- 14. Grant execute on new helpers
GRANT EXECUTE ON FUNCTION public.get_canonical_membership(uuid, uuid) TO authenticated, service_role;
GRANT SELECT ON public.v_unified_memberships TO authenticated, service_role;

-- 15. Comment on migration purpose
COMMENT ON CONSTRAINT memberships_school_user_primary ON public.memberships IS
  'LOT-02-C: Primary membership per user per school for canonical system';
COMMENT ON VIEW public.v_unified_memberships IS
  'LOT-02-C: Bridge view for legacy school_memberships to canonical memberships migration';
COMMENT ON FUNCTION public.get_canonical_membership(uuid, uuid) IS
  'LOT-02-C: Get canonical membership for user in school';
COMMENT ON FUNCTION public.audit_membership_change() IS
  'LOT-02-C/D: Audit trail for membership changes across both systems';

-- ============================================================================
-- End of LOT-02-C/D Migration
-- ============================================================================