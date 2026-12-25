import Link from 'next/link';
import { getTeacherPortalContext } from '../lib';

export const dynamic = 'force-dynamic';

/** SF003-L11 : cours et ressources de l'enseignant (documents de l'établissement). */
export default async function TeacherResourcesPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string }>;
}) {
  const q = await searchParams;
  const ctx = await getTeacherPortalContext(q.school, q.year);
  if (!ctx.school) return <main className="p-6 text-sm text-slate-600">Aucun établissement accessible.</main>;
  if (!ctx.authorized) return <main className="mx-auto max-w-4xl p-6"><div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">Accès refusé : rôle Enseignant ou Direction requis.</div></main>;

  const { data: docs, error } = await ctx.db
    .from('school_documents')
    .select('id,file_name,mime_type,size_bytes,created_at,owner_entity_type')
    .eq('school_id', ctx.school.id)
    .eq('owner_entity_type','school')
    .eq('storage_bucket','school-documents')
    .order('created_at', { ascending: false })
    .limit(50);

  return (
    <div className="mx-auto max-w-6xl space-y-4 p-4 md:p-6">
      <header>
        <p className="text-sm font-semibold text-teal-700">MadrassaOS · Portail Enseignant (COM-TPO)</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">Cours &amp; ressources</h1>
        <Link href={`/portal/teacher?school=${ctx.school.id}${ctx.activeYear ? "&year="+ctx.activeYear.id : ""}`} className="text-sm text-teal-700 underline">← Tableau de bord enseignant</Link>
      </header>
      <section className="rounded-xl border bg-white p-5">
        <h2 className="font-semibold">Documents de l’établissement accessibles ({(docs ?? []).length})</h2>
        {error ? <p role="alert">Impossible de charger les ressources.</p> : (docs ?? []).length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">Aucun document archivé pour le moment.</p>
        ) : (
          <ul className="mt-3 divide-y text-sm">
            {(docs ?? []).map((d) => (
              <li key={d.id} className="flex flex-wrap justify-between gap-2 py-2">
                <span className="font-medium">{d.file_name}</span>
                <span className="text-xs text-slate-500">{d.owner_entity_type} · {d.mime_type} · {d.size_bytes ? `${Math.round(d.size_bytes / 1024)} Ko` : '—'} · {new Date(d.created_at).toLocaleDateString('fr-FR')}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
