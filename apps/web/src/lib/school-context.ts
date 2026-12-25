import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export interface SchoolSummary {
  id: string;
  name: string;
  commercial_name: string | null;
  official_name: string | null;
  code: string | null;
  slug: string | null;
  owner_user_id: string | null;
  status: string | null;
  opening_review_required?: boolean | null;
  enabled_modules: string[] | null;
  primary_color: string | null;
  secondary_color: string | null;
}

export interface AcademicYearSummary {
  id: string;
  school_id: string;
  name: string;
  label: string | null;
  starts_on: string;
  ends_on: string;
  status: string;
  is_current: boolean;
}

export async function requireSchoolContext(selectedSchoolId?: string, selectedYearId?: string, mode: 'read' | 'mutation' = 'mutation') {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  // DEV01 (DEV00 §écarts) : autorité plateforme unique = RPC is_platform_admin()
  // (même source que middleware/session-view/group-context). Un champ de profil
  // (profiles.role) ne confère jamais un privilège à lui seul.
  const [{ data: schools }, { data: isPlatformAdminRpc }, { data: profile }] = await Promise.all([
    db
      .from('schools')
      .select('id, name, commercial_name, official_name, code, slug, owner_user_id, status, enabled_modules, primary_color, secondary_color, opening_review_required')
      .order('name'),
    db.rpc('is_platform_admin'),
    db
      .from('profiles')
      .select('id, email, full_name, role, preferred_locale')
      .eq('id', user.id)
      .maybeSingle(),
  ]);

  const schoolList: SchoolSummary[] = (schools ?? []) as SchoolSummary[];
  const school = selectedSchoolId
    ? schoolList.find((s) => s.id === selectedSchoolId) ?? null
    : mode === 'read' ? schoolList[0] ?? null : null;
  if (selectedSchoolId && !school) throw new Error('School unavailable or unauthorized');
  if (mode === 'mutation' && !school) throw new Error('Explicit authorized school required');

  let years: AcademicYearSummary[] = [];
  if (school) {
    const { data: yData } = await db
      .from('academic_years')
      .select('id, school_id, name, label, starts_on, ends_on, status, is_current')
      .eq('school_id', school.id)
      .order('starts_on', { ascending: false });
    years = (yData ?? []) as AcademicYearSummary[];
  }

  if (selectedYearId && !years.some((y) => y.id === selectedYearId)) throw new Error('Academic year unavailable for selected school');

  const activeYear =
    years.find((y) => y.id === selectedYearId) ??
    years.find((y) => y.status === 'active') ??
    years[0] ??
    null;

  const isPlatformAdmin = isPlatformAdminRpc === true;
  const isOwner = Boolean(school && (school.owner_user_id === user.id || isPlatformAdmin));

  return {
    db,
    user,
    profile,
    isPlatformAdmin,
    isOwner,
    schools: schoolList,
    school,
    years,
    activeYear,
  };
}
