import { requireSchoolContext } from '@/lib/school-context';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

async function decideApproval(formData: FormData) {
  'use server';
  const schoolId = String(formData.get('school_id') ?? '');
  const id = String(formData.get('id') ?? '');
  const decision = String(formData.get('decision') ?? '');
  const { db, user } = await requireSchoolContext(schoolId);

  const { error } = await db
    .from('approval_requests')
    .update({
      status: decision === 'approve' ? 'approved' : 'rejected',
      approver_user_id: user.id,
      decided_at: new Date().toISOString(),
    })
    .eq('id', id)
    .eq('school_id', schoolId)
    .neq('requester_user_id', user.id);

  revalidatePath('/school/governance/approvals');
  redirect('/school/governance/approvals?school=' + encodeURIComponent(schoolId) + (error ? '&error=' + encodeURIComponent(error.message) : '&saved=1'));
}

export default async function ApprovalsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const { db, school, user } = await requireSchoolContext(q.school, undefined, 'read');
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  const { data: approvals } = await db
    .from('approval_requests')
    .select('id, action_type, target_table, status, requester_user_id, approver_user_id, requested_at, decided_at')
    .eq('school_id', school.id)
    .order('requested_at', { ascending: false });

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">Circuits de validation · {school.commercial_name ?? school.name}</h1>
        <p className="text-sm text-slate-500">Séparation des tâches : le demandeur ne peut jamais approuver sa propre demande.</p>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Décision enregistrée.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      <div className="space-y-3">
        {(approvals ?? []).map((a) => (
          <div key={a.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DCE4ED] bg-white p-4 text-sm">
            <div>
              <p className="font-semibold text-[#10243A]">{a.action_type} ({a.target_table})</p>
              <p className="text-xs text-slate-500">Statut : {a.status} · Demandé le {new Date(a.requested_at).toLocaleString('fr-FR')}</p>
            </div>
            {a.status === 'pending' && a.requester_user_id !== user.id && (
              <div className="flex gap-2">
                <form action={decideApproval}>
                  <input type="hidden" name="school_id" value={school.id} />
                  <input type="hidden" name="id" value={a.id} />
                  <input type="hidden" name="decision" value="approve" />
                  <button type="submit" className="rounded bg-[#087F78] px-3 py-1 text-xs font-semibold text-white">Approuver</button>
                </form>
                <form action={decideApproval}>
                  <input type="hidden" name="school_id" value={school.id} />
                  <input type="hidden" name="id" value={a.id} />
                  <input type="hidden" name="decision" value="reject" />
                  <button type="submit" className="rounded border border-red-300 px-3 py-1 text-xs font-semibold text-red-700">Rejeter</button>
                </form>
              </div>
            )}
          </div>
        ))}
        {(approvals ?? []).length === 0 && <p className="text-sm text-slate-400">Aucune demande de validation.</p>}
      </div>
    </div>
  );
}



