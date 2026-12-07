import { requireSchoolContext } from '@/lib/school-context';
import { GroupPoliciesClient, type GroupPolicyRow } from './group-policies-client';

export const dynamic = 'force-dynamic';

export default async function GroupPoliciesPage() {
  const { db, user, isPlatformAdmin } = await requireSchoolContext(undefined, undefined, 'read');

  const groupQuery = db
    .from('school_groups')
    .select('id, code, name, owner_user_id, shared_policies')
    .order('name');
  const { data: groups } = isPlatformAdmin
    ? await groupQuery
    : await groupQuery.eq('owner_user_id', user.id);

  const groupIds = (groups ?? []).map((g) => g.id);
  const { data: schools } =
    groupIds.length > 0
      ? await db.from('schools').select('id, group_id').in('group_id', groupIds)
      : { data: [] as Array<{ id: string; group_id: string | null }> };

  const policies: GroupPolicyRow[] = [];
  for (const g of groups ?? []) {
    const count = (schools ?? []).filter((s) => s.group_id === g.id).length;
    const raw = g.shared_policies;
    if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
      for (const [key, val] of Object.entries(raw as Record<string, unknown>)) {
        policies.push({
          groupCode: g.code,
          groupName: g.name,
          key,
          value: typeof val === 'string' ? val : JSON.stringify(val),
          schoolCount: count,
        });
      }
    }
  }

  return <GroupPoliciesClient policies={policies} schoolCount={(schools ?? []).length} />;
}
