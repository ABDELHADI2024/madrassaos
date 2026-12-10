-- SEC-H (P0): payroll and HR records must not be readable by every school member.
-- The lot12 policies granted SELECT to any school member via has_school_membership,
-- which let teachers/staff read all salaries (hr_payroll) and employment contracts
-- directly through the API. The application UI gate (hr.read / hr.manage) is not a
-- security boundary. Read scope is tightened to management + finance/HR roles;
-- write scope is unchanged (management roles only).

-- hr_payroll: management + finance + hr
DROP POLICY IF EXISTS "School members can read hr_payroll" ON public.hr_payroll;
CREATE POLICY "HR management can read hr_payroll"
  ON public.hr_payroll
  FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.is_strict_school_owner(school_id)
    OR public.has_school_role(school_id, ARRAY['director','pedagogic_director','school_admin','secretary','finance','hr'])
  );

-- hr_contracts: management + hr
DROP POLICY IF EXISTS "School members can read hr_contracts" ON public.hr_contracts;
CREATE POLICY "HR management can read hr_contracts"
  ON public.hr_contracts
  FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.is_strict_school_owner(school_id)
    OR public.has_school_role(school_id, ARRAY['director','pedagogic_director','school_admin','secretary','hr'])
  );

-- hr_qualifications: management + hr
DROP POLICY IF EXISTS "School members can read hr_qualifications" ON public.hr_qualifications;
CREATE POLICY "HR management can read hr_qualifications"
  ON public.hr_qualifications
  FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.is_strict_school_owner(school_id)
    OR public.has_school_role(school_id, ARRAY['director','pedagogic_director','school_admin','secretary','hr'])
  );

-- hr_recruitment: management + hr
DROP POLICY IF EXISTS "School members can read hr_recruitment" ON public.hr_recruitment;
CREATE POLICY "HR management can read hr_recruitment"
  ON public.hr_recruitment
  FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.is_strict_school_owner(school_id)
    OR public.has_school_role(school_id, ARRAY['director','pedagogic_director','school_admin','secretary','hr'])
  );
