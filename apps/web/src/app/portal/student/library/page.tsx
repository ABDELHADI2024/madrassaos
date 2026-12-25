import Link from 'next/link';
import { requireSchoolContext } from '@/lib/school-context';

export const dynamic = 'force-dynamic';

/** SF003-L13 : bibliothèque de l'élève (ses emprunts en cours et historique). */
export default async function StudentLibraryPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, undefined, 'read');
  if (!ctx.school) return <div className="mx-auto max-w-4xl rounded-xl border bg-white p-8"><h1 className="text-xl font-bold">Bibliothèque</h1><p className="mt-2 text-sm text-slate-500">Aucun établissement accessible.</p></div>;

  const { data: loans } = await ctx.db
    .from('library_loans')
    .select('id,due_date,returned_at,created_at,library_books!inner(title,author)')
    .eq('school_id', ctx.school.id)
    .eq('borrower_profile_id', ctx.user.id)
    .order('created_at', { ascending: false })
    .limit(30);

  return (
    <div className="mx-auto max-w-4xl space-y-4 p-4 md:p-6">
      <header>
        <p className="text-sm font-semibold text-[#087F78]">MadrassaOS · Portail Élève (COM-SPO)</p>
        <h1 className="text-2xl font-bold text-[#10243A]">Bibliothèque — mes emprunts</h1>
        <Link href={`/portal/student?school=${ctx.school.id}`} className="text-sm text-teal-700 underline">← Mon portail</Link>
      </header>
      <section className="rounded-xl border border-[#DCE4ED] bg-white p-5">
        {(loans ?? []).length === 0 ? (
          <p className="text-sm text-slate-500">Aucun emprunt pour le moment.</p>
        ) : (
          <ul className="divide-y text-sm">
            {(loans ?? []).map((l) => {
              const b = (Array.isArray(l.library_books) ? l.library_books[0] : l.library_books) as { title: string; author: string | null } | null;
              return (
                <li key={l.id} className="flex flex-wrap justify-between gap-2 py-2">
                  <span><strong>{b?.title ?? 'Livre'}</strong> <span className="text-slate-500">{b?.author ?? ''}</span></span>
                  <span className="text-xs text-slate-500">{l.returned_at ? `Restitué le ${new Date(l.returned_at).toLocaleDateString('fr-FR')}` : `À rendre pour le ${l.due_date ?? '—'}`}</span>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}



