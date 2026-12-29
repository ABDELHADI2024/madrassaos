import Link from 'next/link';
import { ParentChildSwitcher, ParentPortalEmptyState, ParentUnauthorizedBanner } from '../child-switcher';
import { getParentPortalContext } from '../lib';

export const dynamic = 'force-dynamic';

/** SF003-L12 : bulletins publiés aux familles (clichés versionnés avec visa, C05). */
export default async function ParentBulletinsPage({
  searchParams,
}: {
  searchParams: Promise<{ student?: string }>;
}) {
  const q = await searchParams;
  const ctx = await getParentPortalContext(q.student);
  if (!ctx.selectedChild) {
    return (
      <ParentPortalEmptyState
        title="Bulletins"
        moduleBlocked={ctx.moduleBlocked}
        unauthorizedRequest={ctx.unauthorizedRequest}
      />
    );
  }
  const child = ctx.selectedChild;
  const { data: snapshots, error } = await ctx.db
    .from('report_card_snapshots')
    .select('id,term,version,general_average,class_rank,total_students,decision,visa_signed_at,created_at')
    .eq('school_id', child.school_id)
    .eq('student_id', child.id)
    .eq('is_published_to_family', true)
    .order('created_at', { ascending: false })
    .limit(20);
  const published = error ? [] : (snapshots ?? []);

  return (
    <main className="mx-auto max-w-4xl space-y-4 p-4 md:p-6">
      <header>
        <p className="text-sm font-semibold text-[#087F78]">MadrassaOS · Portail Parents &amp; Familles (M14)</p>
        <h1 className="text-2xl font-bold text-slate-900">Bulletins de {child.first_name} {child.last_name}</h1>
        <Link href={`/portal/parent?student=${child.id}`} className="text-sm text-teal-700 underline">← Retour au suivi</Link>
      </header>
      <ParentUnauthorizedBanner unauthorizedRequest={ctx.unauthorizedRequest} />
      <ParentChildSwitcher
        items={ctx.children}
        selectedId={child.id}
        hrefFor={(studentId) => `/portal/parent/bulletins?student=${studentId}`}
      />
      <section className="rounded-xl border bg-white p-5">
        {published.length === 0 ? (
          <p className="text-sm text-slate-500">Aucun bulletin publié pour le moment.</p>
        ) : (
          <ul className="divide-y text-sm">
            {published.map((s) => (
              <li key={s.id} className="flex flex-wrap justify-between gap-2 py-3">
                <span><strong>{s.term}</strong> · version {s.version}{s.decision ? ` · ${s.decision}` : ''}</span>
                <span className="text-slate-600">Moyenne générale : <strong>{Number(s.general_average).toFixed(2)}/20</strong>{s.class_rank ? ` · Rang ${s.class_rank}/${s.total_students ?? '—'}` : ''}{s.visa_signed_at ? ` · Visa direction ${new Date(s.visa_signed_at).toLocaleDateString('fr-FR')}` : ''}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
