import Link from 'next/link';
import { requireSchoolContext } from '@/lib/school-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const dynamic = 'force-dynamic';

export default async function GroupPage() {
  const { db, user, isPlatformAdmin } = await requireSchoolContext(undefined, undefined, 'read');

  const groupQuery = db
    .from('school_groups')
    .select('id, code, name, owner_user_id, created_at')
    .order('name');
  const { data: groups } = isPlatformAdmin
    ? await groupQuery
    : await groupQuery.eq('owner_user_id', user.id);

  const groupIds = (groups ?? []).map((g) => g.id);
  const { data: schools } =
    groupIds.length > 0
      ? await db
          .from('schools')
          .select('id, code, name, commercial_name, status, group_id')
          .in('group_id', groupIds)
          .order('name')
      : { data: [] as Array<{ id: string; code: string | null; name: string; commercial_name: string | null; status: string; group_id: string | null }> };

  const studentCounts = new Map<string, number>();
  await Promise.all(
    (schools ?? []).map(async (s) => {
      const { count } = await db
        .from('students')
        .select('id', { count: 'exact', head: true })
        .eq('school_id', s.id);
      studentCounts.set(s.id, count ?? 0);
    })
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gouvernance de Groupe Scolaire</h1>
          <p className="text-sm text-slate-500">
            Consolidation des indicateurs et politiques communes. Les dossiers élèves restent strictement cloisonnés par établissement.
          </p>
        </div>
        <Link
          href="/group/policies"
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
        >
          Politiques communes
        </Link>
      </div>

      {(groups ?? []).length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-sm text-slate-500">
            Aucun groupe scolaire rattaché à ce compte.
          </CardContent>
        </Card>
      ) : (
        (groups ?? []).map((g) => {
          const groupSchools = (schools ?? []).filter((s) => s.group_id === g.id);
          return (
            <section key={g.id} className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge variant="outline">{g.code}</Badge>
                <h2 className="text-lg font-semibold text-slate-900">{g.name}</h2>
              </div>
              {groupSchools.length === 0 ? (
                <p className="text-sm text-slate-400">Aucun établissement rattaché à ce groupe.</p>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {groupSchools.map((s) => (
                    <Card key={s.id}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <Badge variant="outline">{s.code ?? '—'}</Badge>
                          <Badge variant={s.status === 'active' ? 'success' : 'secondary'}>{s.status}</Badge>
                        </div>
                        <CardTitle className="mt-2">{s.commercial_name ?? s.name}</CardTitle>
                        <CardDescription>Autonomie locale &amp; organigramme indépendant</CardDescription>
                      </CardHeader>
                      <CardContent className="flex items-center justify-between text-sm">
                        <span>
                          Effectif : <strong>{studentCounts.get(s.id) ?? 0} élève(s)</strong>
                        </span>
                        <Link
                          href={`/school/dashboard?school=${encodeURIComponent(s.id)}`}
                          className="text-xs font-semibold text-[#087F78] hover:underline"
                        >
                          Ouvrir établissement
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </section>
          );
        })
      )}
    </div>
  );
}
