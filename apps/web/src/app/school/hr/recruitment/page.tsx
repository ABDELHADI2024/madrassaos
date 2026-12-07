import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import Link from 'next/link';
import { createRecruitment } from '../actions';

export const dynamic = 'force-dynamic';

export default async function HrRecruitmentPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, undefined, 'read');
  if (!ctx.school) return <main className="p-6">Aucun établissement accessible.</main>;

  const effective = await getEffectivePermissionsForUser(ctx.db, ctx.school.id, ctx.user.id, ctx.isPlatformAdmin, ctx.isOwner);
  if (!hasEffectivePermission(effective, 'hr.read') && !hasEffectivePermission(effective, 'hr.manage')) {
    return <main className="p-6 text-sm text-amber-800">Accès refusé.</main>;
  }
  if (!(ctx.school.enabled_modules ?? []).includes('M12')) {
    return <main className="p-6 text-sm text-slate-500">Module RH (M12) désactivé.</main>;
  }

  const canManage = hasEffectivePermission(effective, 'hr.manage');
  const schoolId = ctx.school.id;

  const { data: offers } = await ctx.db
    .from('hr_recruitment')
    .select('id, position_title, contract_type, status, description, created_at')
    .eq('school_id', schoolId)
    .order('created_at', { ascending: false });

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-4 md:p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Recrutement</h1>
        <Link href={`/school/hr?school=${schoolId}`} className="text-sm text-teal-700 underline">← RH</Link>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Offre enregistrée.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{q.error}</p>}

      {canManage && (
        <form action={createRecruitment} className="grid gap-3 rounded-xl border bg-white p-5 sm:grid-cols-4">
          <input type="hidden" name="school_id" value={schoolId} />
          <input name="position_title" required placeholder="Intitulé du poste" className="rounded border px-3 py-2 text-sm" />
          <select name="contract_type" className="rounded border px-3 py-2 text-sm">
            <option value="CDI">CDI</option>
            <option value="CDD">CDD</option>
            <option value="Vacataire">Vacataire</option>
            <option value="Stage">Stage</option>
          </select>
          <input name="description" placeholder="Description" className="rounded border px-3 py-2 text-sm" />
          <button className="rounded bg-teal-700 px-4 py-2 text-sm text-white">Publier</button>
        </form>
      )}

      <section className="rounded-xl border bg-white divide-y">
        {(offers ?? []).length === 0 && <p className="p-6 text-sm text-slate-500">Aucune offre enregistrée.</p>}
        {(offers ?? []).map((o) => (
          <div key={o.id} className="flex justify-between px-5 py-3 text-sm">
            <div>
              <p className="font-semibold">{o.position_title} ({o.contract_type})</p>
              {o.description && <p className="text-xs text-slate-500">{o.description}</p>}
            </div>
            <span className="rounded bg-slate-100 px-2 py-0.5 text-xs">{o.status}</span>
          </div>
        ))}
      </section>
    </main>
  );
}
