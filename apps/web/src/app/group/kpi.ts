import { createSupabaseServerClient } from '@/lib/supabase/server';
import { CANONICAL_GROUP_DOMAIN_LINKS } from '@sms-pro/domain';

export interface GroupKpiRow {
  schoolId: string;
  schoolCode: string | null;
  schoolName: string;
  schoolStatus: string;
  studentCount: number;
  activeEnrollmentCount: number;
  attendancePresentCount: number;
  attendanceTotalCount: number;
  schoolInvoicedCents: number;
  schoolPaidCents: number;
}

/** Indicateurs consolidés du groupe actif (RPC get_group_consolidated_kpis, RLS groupe). */
export async function getGroupKpis(
  requestedGroupId?: string
): Promise<{ groupId: string | null; groupName: string | null; rows: GroupKpiRow[]; error: boolean }> {
  const db = await createSupabaseServerClient();
  const query = db.from('school_groups').select('id,code,name').order('name');
  const { data: groups } = requestedGroupId ? await query.eq('id', requestedGroupId) : await query.limit(1);
  const group = groups?.[0];
  if (!group) return { groupId: null, groupName: null, rows: [], error: false };
  const { data, error } = await db.rpc('get_group_consolidated_kpis', { p_group_id: group.id });
  if (error || !Array.isArray(data)) return { groupId: group.id, groupName: group.name, rows: [], error: true };
  return {
    groupId: group.id,
    groupName: group.name,
    error: false,
    rows: data.map((r) => ({
      schoolId: String(r.school_id),
      schoolCode: r.school_code ? String(r.school_code) : null,
      schoolName: String(r.school_name ?? '—'),
      schoolStatus: String(r.school_status ?? '—'),
      studentCount: Number(r.student_count ?? 0),
      activeEnrollmentCount: Number(r.active_enrollment_count ?? 0),
      attendancePresentCount: Number(r.attendance_present_count ?? 0),
      attendanceTotalCount: Number(r.attendance_total_count ?? 0),
      schoolInvoicedCents: Number(r.school_invoiced_cents ?? 0),
      schoolPaidCents: Number(r.school_paid_cents ?? 0),
    })),
  };
}

export const GROUP_DOMAIN_LINKS = CANONICAL_GROUP_DOMAIN_LINKS.map(({ href, label }) => ({ href, label }));
