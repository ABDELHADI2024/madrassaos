import { createSupabaseServerClient } from '@/lib/supabase/server';

export interface GroupKpiRow {
  schoolId: string; schoolCode: string | null; schoolName: string; schoolStatus: string;
  studentCount: number; activeEnrollmentCount: number; attendancePresentCount: number;
  attendanceTotalCount: number; schoolInvoicedCents: number; schoolPaidCents: number;
}

/** Indicateurs consolidés du groupe actif (RPC get_group_consolidated_kpis, RLS groupe). */
export async function getGroupKpis(): Promise<{ groupName: string | null; rows: GroupKpiRow[]; error: boolean }> {
  const db = await createSupabaseServerClient();
  const { data: groups } = await db.from('school_groups').select('id,code,name').order('name').limit(1);
  const group = groups?.[0];
  if (!group) return { groupName: null, rows: [], error: false };
  const { data, error } = await db.rpc('get_group_consolidated_kpis', { p_group_id: group.id });
  if (error || !Array.isArray(data)) return { groupName: group.name, rows: [], error: true };
  return {
    groupName: group.name,
    error: false,
    rows: data.map((r) => ({
      schoolId: String(r.school_id), schoolCode: r.school_code ? String(r.school_code) : null,
      schoolName: String(r.school_name ?? '—'), schoolStatus: String(r.school_status ?? '—'),
      studentCount: Number(r.student_count ?? 0), activeEnrollmentCount: Number(r.active_enrollment_count ?? 0),
      attendancePresentCount: Number(r.attendance_present_count ?? 0), attendanceTotalCount: Number(r.attendance_total_count ?? 0),
      schoolInvoicedCents: Number(r.school_invoiced_cents ?? 0), schoolPaidCents: Number(r.school_paid_cents ?? 0),
    })),
  };
}

export const GROUP_DOMAIN_LINKS = [
  { href: '/group/admissions', label: 'Admissions' },
  { href: '/group/finance', label: 'Finance' },
  { href: '/group/pedagogy', label: 'Pédagogie' },
  { href: '/group/hr', label: 'Ressources humaines' },
  { href: '/group/communication', label: 'Communication' },
  { href: '/group/policies', label: 'Politiques communes' },
];
