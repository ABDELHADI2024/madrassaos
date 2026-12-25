import { requireGroupContext } from '@/lib/group-context';
import { hasGroupPermission } from '@sms-pro/domain';
import { Badge } from '@/components/ui/badge';
import { GroupAccessDeniedCard, GroupShellHeader } from '../_components/group-shell-header';
import { publishGroupAnnouncement } from '../actions';

export const dynamic = 'force-dynamic';

/** M02-F019 / M02-F022 : Communication groupe raccordée au moteur canonique messages. */
export default async function GroupCommunicationPage({
  searchParams,
}: {
  searchParams: Promise<{ group?: string; school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireGroupContext({
    requestedGroupId: q.group,
    requestedSchoolId: q.school,
    requiredPermission: 'group.communication.read',
  });

  const { db, activeGroup, permissions, aggregates, aggregateError, groupSchools, selectedSchoolId, accessDenied, roleLabel } = ctx;
  const canCreate = hasGroupPermission(permissions, 'group.communication.create');
  const canPublish = hasGroupPermission(permissions, 'group.communication.publish');

  const scopedSchoolIds = aggregates.map((a) => a.schoolId);
  let messages: Array<{
    id: string;
    school_id: string;
    subject: string;
    body: string;
    audience_scope: string | null;
    status: string | null;
    created_at: string;
  }> = [];

  if (!accessDenied && activeGroup && scopedSchoolIds.length > 0) {
    const { data } = await db
      .from('messages')
      .select('id, school_id, subject, body, audience_scope, status, created_at')
      .in('school_id', scopedSchoolIds)
      .eq('is_announcement', true)
      .order('created_at', { ascending: false })
      .limit(30);
    messages = (data ?? []) as typeof messages;
  }

  const schoolNameMap = new Map(groupSchools.map((s) => [s.id, s.commercial_name ?? s.name]));

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <GroupShellHeader
        ctx={ctx}
        title="Communication — vue consolidée groupe"
        subtitle="Diffusion et suivi des annonces vers les établissements rattachés au groupe (moteur canonique messages)."
        activePath="/group/communication"
      />

      {q.saved && (
        <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">
          Communication enregistrée ({q.saved}).
        </p>
      )}
      {q.error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          Erreur : {q.error}
        </p>
      )}

      {accessDenied ? (
        <GroupAccessDeniedCard roleLabel={roleLabel} groupId={activeGroup?.id} domainLabel="Communication groupe" />
      ) : (
        <>
          {aggregateError && (
            <p role="alert" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
              Consolidation indisponible : les indicateurs ne sont pas certifiés.
            </p>
          )}

          {canCreate && activeGroup && groupSchools.length > 0 && (
            <form
              action={publishGroupAnnouncement}
              className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5 text-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-[#10243A]">
                  Nouvelle annonce vers un établissement du groupe
                </h2>
                <Badge variant="outline">
                  {canPublish ? 'Publication directe autorisée' : 'Création en brouillon (soumission)'}
                </Badge>
              </div>
              <input type="hidden" name="group_id" value={activeGroup.id} />
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-1">
                  <span className="font-medium text-slate-600">Établissement destinataire</span>
                  <select
                    required
                    name="school_id"
                    defaultValue={selectedSchoolId ?? groupSchools[0]?.id}
                    className="w-full rounded border border-[#DCE4ED] px-2.5 py-1.5"
                  >
                    {groupSchools.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.commercial_name ?? s.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="font-medium text-slate-600">Audience</span>
                  <select name="audience" className="w-full rounded border border-[#DCE4ED] px-2.5 py-1.5">
                    <option value="staff">Personnel</option>
                    <option value="all">Tout l’établissement</option>
                    <option value="parents">Parents</option>
                    <option value="students">Élèves</option>
                  </select>
                </label>
              </div>
              <input
                required
                name="title"
                minLength={3}
                placeholder="Objet de l’annonce groupe..."
                className="w-full rounded border border-[#DCE4ED] px-2.5 py-1.5"
              />
              <textarea
                required
                name="body"
                minLength={3}
                rows={3}
                placeholder="Contenu de la communication..."
                className="w-full rounded border border-[#DCE4ED] px-2.5 py-1.5"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#087F78] px-4 py-2 font-semibold text-white hover:opacity-90"
              >
                {canPublish ? 'Publier l’annonce' : 'Enregistrer le brouillon'}
              </button>
            </form>
          )}

          <section className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
            <h2 className="text-base font-semibold text-[#10243A]">
              Historique des annonces du groupe ({messages.length})
            </h2>
            <div className="space-y-2 text-xs">
              {messages.map((m) => (
                <div key={m.id} className="rounded-lg border border-[#DCE4ED] p-3 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[#10243A]">{m.subject}</span>
                    <div className="flex items-center gap-1.5">
                      <Badge variant="outline">{schoolNameMap.get(m.school_id) ?? m.school_id}</Badge>
                      <Badge variant={m.status === 'published' ? 'success' : 'secondary'}>
                        {m.status ?? 'draft'}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-slate-600">{m.body}</p>
                  <p className="text-[11px] text-slate-400">
                    Audience : {m.audience_scope ?? 'staff'} · {new Date(m.created_at).toLocaleString('fr-FR')}
                  </p>
                </div>
              ))}
              {messages.length === 0 && (
                <p className="py-4 text-center text-slate-400">
                  Aucune annonce enregistrée sur les établissements de ce périmètre.
                </p>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  );
}



