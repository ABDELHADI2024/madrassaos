import Link from 'next/link';
import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export const dynamic = 'force-dynamic';

const SENSITIVE_HINTS = ['login', 'mfa', 'password', 'invite', 'membership', 'role', 'permission', 'revoke', 'suspend', 'session'];

function looksSensitive(actionCode: string, entityType: string) {
  const haystack = `${actionCode} ${entityType}`.toLowerCase();
  return SENSITIVE_HINTS.some((hint) => haystack.includes(hint));
}

export default async function GovernanceSecurityPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, undefined, 'read');
  if (!ctx.school) return <p className="p-6">Aucun établissement accessible.</p>;

  const effective = await getEffectivePermissionsForUser(
    ctx.db,
    ctx.school.id,
    ctx.user.id,
    ctx.isPlatformAdmin,
    ctx.isOwner
  );
  const canReadGovernance =
    hasEffectivePermission(effective, 'governance.read') || hasEffectivePermission(effective, 'audit.read');

  if (!canReadGovernance) {
    return (
      <main className="mx-auto max-w-5xl p-6">
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900" role="alert">
          Accès refusé : permission governance.read ou audit.read requise.
        </p>
      </main>
    );
  }

  const schoolName = ctx.school.commercial_name ?? ctx.school.name;
  const [{ data: logs, error: logsError }, { data: roles, error: rolesError }, { data: memberships, error: membershipsError }, { count: pendingApprovals }] =
    await Promise.all([
      ctx.db
        .from('audit_logs')
        .select('id, action_code, entity_type, entity_id, actor_user_id, created_at')
        .eq('school_id', ctx.school.id)
        .order('created_at', { ascending: false })
        .limit(100),
      ctx.db
        .from('school_roles')
        .select('id, code, label, is_sensitive')
        .eq('school_id', ctx.school.id)
        .order('label'),
      ctx.db
        .from('memberships')
        .select('id, user_id, role_id, status')
        .eq('school_id', ctx.school.id),
      ctx.db
        .from('approval_requests')
        .select('id', { count: 'exact', head: true })
        .eq('school_id', ctx.school.id)
        .eq('status', 'pending'),
    ]);

  const sensitiveRoles = (roles ?? []).filter((role) => role.is_sensitive);
  const sensitiveRoleIds = new Set(sensitiveRoles.map((role) => role.id));
  const activeSensitiveMemberships = (memberships ?? []).filter(
    (row) => row.status === 'active' && sensitiveRoleIds.has(row.role_id)
  );
  const sensitiveLogs = (logs ?? []).filter((log) => looksSensitive(log.action_code, log.entity_type));
  const fmt = (iso: string | null) => (iso ? new Date(iso).toLocaleString('fr-FR') : '—');
  const schoolQuery = `school=${encodeURIComponent(ctx.school.id)}`;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Sécurité de l’établissement</h1>
        <p className="text-sm text-slate-500">
          Lectures réelles pour {schoolName}. Cette page n’invente aucune alerte, aucun score et aucune garantie.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Alertes de sécurité — en construction</CardTitle>
          <CardDescription>
            Le sous-module SEC-AUD-04 n’a pas de table d’alertes dans le schéma des migrations. Aucune alerte fictive
            n’est affichée.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-slate-600">
          Les sessions, les tentatives de connexion et le SIEM ne sont pas exposés par l’application. Le journal
          d’audit reste la source consultable :{' '}
          <Link className="text-teal-700 underline" href={`/school/governance/audit?${schoolQuery}`}>
            /school/governance/audit
          </Link>
          .
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Rôles marqués sensibles</CardTitle>
            <CardDescription>Colonne `school_roles.is_sensitive`</CardDescription>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            {rolesError ? 'Lecture impossible' : sensitiveRoles.length}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Affectations actives sensibles</CardTitle>
            <CardDescription>Memberships actives sur un rôle sensible</CardDescription>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            {membershipsError || rolesError ? 'Lecture impossible' : activeSensitiveMemberships.length}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Validations en attente</CardTitle>
            <CardDescription>Table `approval_requests`</CardDescription>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">{pendingApprovals ?? '—'}</CardContent>
        </Card>
      </div>

      {rolesError ? (
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900" role="alert">
          Impossible de lire les rôles : {rolesError.message}
        </p>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Rôles sensibles de l’établissement</CardTitle>
            <CardDescription>Liste lue dans `school_roles`. Le drapeau sensible déclenche la garde MFA côté application.</CardDescription>
          </CardHeader>
          <CardContent>
            {sensitiveRoles.length === 0 ? (
              <p className="text-sm text-slate-500">Aucun rôle sensible enregistré pour cet établissement.</p>
            ) : (
              <ul className="space-y-2 text-sm">
                {sensitiveRoles.map((role) => (
                  <li key={role.id} className="flex items-center justify-between rounded border px-3 py-2">
                    <span>
                      {role.label} <span className="font-mono text-xs text-slate-500">({role.code})</span>
                    </span>
                    <Badge>sensible</Badge>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Événements d’audit à caractère d’accès</CardTitle>
          <CardDescription>
            Filtre local sur `audit_logs` (connexion, MFA, rôles, invitations). La lecture dépend des politiques RLS.
            Une liste vide peut signifier l’absence de lignes ou un refus de lecture.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {logsError ? (
            <p className="text-sm text-amber-900" role="alert">
              Impossible de lire le journal : {logsError.message}
            </p>
          ) : sensitiveLogs.length === 0 ? (
            <p className="text-sm text-slate-500">Aucun événement d’accès visible pour cet établissement.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Entité</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sensitiveLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell>{fmt(log.created_at)}</TableCell>
                    <TableCell className="font-mono text-xs">{log.action_code}</TableCell>
                    <TableCell>
                      {log.entity_type}
                      {log.entity_id ? ` · ${log.entity_id}` : ''}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
