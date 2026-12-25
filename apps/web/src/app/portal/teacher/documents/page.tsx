import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { FileText, Search, Download, CloudUpload } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function TeacherDocumentsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await createSupabaseServerClient();
  const {
    data: { user },
    error: authError,
  } = await ctx.auth.getUser();

  if (!user || authError) {
    return redirect('/auth/login');
  }

  const search = (q.search ?? '').trim();

  let query = ctx
    .from('teacher_documents')
    .select('id, title, description, file_url, uploaded_at, teacher_user_id, school_id, academic_year_id, classes(name), subjects(name)')
    .eq('teacher_user_id', user.id)
    .order('uploaded_at', { ascending: false });

  if (search) {
    query = query.ilike('title', `%${search}%`).or(`description.ilike.%${search}%`);
  }

  const { data: documents, error } = await query;

  if (error) {
    return (
      <div className="mx-auto max-w-4xl rounded-xl border border-[#DCE4ED] bg-white p-8 text-center">
        <h1 className="text-xl font-bold text-[#10243A]">Erreur de chargement</h1>
        <p className="mt-2 text-sm text-slate-500">{error.message}</p>
        <Link href="/portal/teacher" className="text-sm text-teal-700 underline">
          ← Retour au tableau de bord enseignant
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Espace Enseignant</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Mes documents</h1>
          <p className="mt-1 text-sm text-slate-500">
            Gérez vos documents et ressources pédagogiques.
          </p>
        </div>
        <Link
          href="/portal/teacher/documents"
          className="inline-flex items-center gap-2 rounded-md border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-700 hover:bg-teal-100"
        >
          <CloudUpload className="w-4 h-4" /> Nouveau document
        </Link>
      </header>

      {q.saved && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Document enregistré avec succès.
        </p>
      )}
      {q.error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {q.error}
        </p>
      )}

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="border-b px-5 py-3 flex flex-wrap items-center gap-4 sm:flex-row sm:justify-between">
          <div className="relative sm:w-72">
            <Search className="ml-3 h-4 w-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="search"
              name="search"
              defaultValue={search}
              placeholder="Rechercher un document…"
              className="block w-full rounded-l border border-slate-300 bg-white px-4 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 sm:rounded-l-full"
            />
          </div>
          <div className="px-5 py-3 text-sm font-semibold text-slate-900">
            {documents?.length ?? 0} document(s)
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs font-semibold text-slate-500">
                <th className="px-5 py-3">Titre</th>
                <th className="px-5 py-3">Classe</th>
                <th className="px-5 py-3">Matière</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {(documents ?? []).map((d: any) => {
                const cls = d.classes as any;
                const subj = d.subjects as any;
                return (
                  <tr key={d.id} className="hover:bg-slate-50/50">
                    <td className="px-5 py-3 font-medium text-slate-900">
                      {d.title}
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {cls?.name || '—'}
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {subj?.name || '—'}
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {new Date(d.uploaded_at).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-5 py-3 text-right">
                      {d.file_url ? (
                        <Link
                          href={d.file_url}
                          className="rounded-md border border-teal-200 px-3 py-1 text-xs text-teal-700 hover:bg-teal-50"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Télécharger
                        </Link>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                )
              })}
              {(documents ?? []).length === 0 && (
                <tr>
                  <td className="px-5 py-8 text-center text-slate-500" colSpan={5}>
                    Aucun document trouvé.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
