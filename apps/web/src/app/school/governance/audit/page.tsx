import { requireSchoolContext } from '@/lib/school-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export const dynamic = 'force-dynamic';

// Raccordée aux données réelles (MOCK-001) : journal `audit_logs` et
// circuits `approval_requests` de l'établissement courant. Aucune donnée
// simulée n'est affichée ; les listes vides sont celles de la base.
export default async function GovernanceAuditPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; q?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, undefined, 'read');
  if (!ctx.school) return <p className="p-6">Aucun établissement accessible.</p>;

  const needle = (q.q ?? '').trim().toLowerCase();
  const [{ data: logs }, { data: approvals }] = await Promise.all([
    ctx.db
      .from('audit_logs')
      .select('id, domain, action_code, entity_type, entity_id, metadata, actor_user_id, created_at')
      .eq('school_id', ctx.school.id)
      .order('created_at', { ascending: false })
      .limit(100),
    ctx.db
      .from('approval_requests')
      .select('id, action_type, target_table, status, requester_user_id, approver_user_id, requested_at, decided_at')
      .eq('school_id', ctx.school.id)
      .order('requested_at', { ascending: false })
      .limit(100),
  ]);

  const actorIds = [
    ...new Set([
      ...(logs ?? []).map((l) => l.actor_user_id).filter(Boolean),
      ...(approvals ?? []).flatMap((a) => [a.requester_user_id, a.approver_user_id]).filter(Boolean),
    ]),
  ] as string[];
  const { data: actors } = actorIds.length
    ? await ctx.db.from('profiles').select('id, full_name, email').in('id', actorIds)
    : { data: [] };
  const actorName = new Map((actors ?? []).map((a) => [a.id, a.full_name ?? a.email ?? a.id]));

  const filteredLogs = (logs ?? []).filter(
    (l) =>
      !needle ||
      `${l.action_code} ${l.entity_type} ${l.entity_id ?? ''} ${actorName.get(l.actor_user_id ?? '') ?? ''}`
        .toLowerCase()
        .includes(needle),
  );
  const filteredApprovals = (approvals ?? []).filter(
    (a) =>
      !needle ||
      `${a.action_type} ${a.target_table} ${actorName.get(a.requester_user_id ?? '') ?? ''}`
        .toLowerCase()
        .includes(needle),
  );

  const fmt = (iso: string | null) =>
    iso ? new Date(iso).toLocaleString('fr-FR') : '—';

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Historique organisationnel & Validations</h1>
        <p className="text-sm text-slate-500">
          Journal d’audit et circuits de validation réels de {ctx.school.commercial_name ?? ctx.school.name}.
        </p>
      </div>

      <form method="get" className="flex gap-2">
        <input type="hidden" name="school" value={ctx.school.id} />
        <input
          name="q"
          defaultValue={q.q ?? ''}
          placeholder="Rechercher action, entité, acteur..."
          className="w-full max-w-xs rounded-md border px-3 py-2 text-sm"
        />
        <button className="rounded bg-slate-800 px-3 py-2 text-sm text-white">Filtrer</button>
      </form>

      <Card>
        <CardHeader>
          <CardTitle>Journal des actions (RLS protégé)</CardTitle>
          <CardDescription>{filteredLogs.length} entrée(s) — table `audit_logs`</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Entité</TableHead>
                  <TableHead>Acteur</TableHead>
                  <TableHead>Détails</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.length === 0 && (
                  <TableRow><TableCell colSpan={5}>Aucune entrée d’audit pour cet établissement.</TableCell></TableRow>
                )}
                {filteredLogs.map((l) => (
                  <TableRow key={l.id}>
                    <TableCell className="font-mono text-xs">{fmt(l.created_at)}</TableCell>
                    <TableCell><Badge>{l.action_code}</Badge></TableCell>
                    <TableCell>{l.entity_type}{l.entity_id ? ` #${String(l.entity_id).slice(0, 8)}` : ''}</TableCell>
                    <TableCell>{l.actor_user_id ? (actorName.get(l.actor_user_id) ?? '—') : '—'}</TableCell>
                    <TableCell className="max-w-xs truncate">
                      {l.metadata && typeof l.metadata === 'object' ? JSON.stringify(l.metadata) : '—'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Historique des validations (séparation des tâches)</CardTitle>
          <CardDescription>Demandeur ≠ Approbateur — table `approval_requests`</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Demandée le</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Demandeur</TableHead>
                  <TableHead>Approbateur</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Décidée le</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredApprovals.length === 0 && (
                  <TableRow><TableCell colSpan={6}>Aucune demande de validation.</TableCell></TableRow>
                )}
                {filteredApprovals.map((a) => (
                  <TableRow key={a.id}>
                    <TableCell className="font-mono text-xs">{fmt(a.requested_at)}</TableCell>
                    <TableCell>{a.action_type} ({a.target_table})</TableCell>
                    <TableCell>{actorName.get(a.requester_user_id ?? '') ?? '—'}</TableCell>
                    <TableCell>{a.approver_user_id ? (actorName.get(a.approver_user_id) ?? '—') : '—'}</TableCell>
                    <TableCell>
                      <Badge variant={a.status === 'approved' ? 'success' : a.status === 'rejected' ? 'destructive' : 'secondary'}>
                        {a.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{fmt(a.decided_at)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}



