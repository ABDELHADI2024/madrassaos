import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { FileText, Search, Shield, Clock } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function GroupAuditPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; group?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (!user || authError) {
    return redirect('/auth/login');
  }

  const search = (q.search ?? '').trim();

  let query = supabase
    .from('audit_logs')
    .select('id, domain, school_id, action_code, entity_type, entity_id, metadata, created_at, profiles(full_name, email)')
    .order('created_at', { ascending: false });

  if (search) {
    query = query.ilike('action_code', `%${search}%`).or(`entity_type.ilike.%${search}%`);
  }

  const { data: logs, error } = await query;

  if (error) {
    return (
      <div className="mx-auto max-w-4xl rounded-xl border border-[#DCE4ED] bg-white p-8 text-center">
        <h1 className="text-xl font-bold text-[#10243A]">Erreur de chargement</h1>
        <p className="mt-2 text-sm text-slate-500">{error.message}</p>
        <Link href="/group" className="text-sm text-teal-700 underline">
          ← Retour au tableau de bord groupe
        </Link>
      </div>
    );
  }

  const domainLabels: Record<string, string> = {
    school: 'Établissement',
    saas: 'SaaS',
  };

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Espace Groupe</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Journal d'audit groupe</h1>
          <p className="mt-1 text-sm text-slate-500">
            Suivi des actions et modifications effectuées sur le groupe.
          </p>
        </div>
        <Link
          href="/group/audit"
          className="inline-flex items-center gap-2 rounded-md border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-700 hover:bg-teal-100"
        >
          <Shield className="w-4 h-4" /> Nouveau constat
        </Link>
      </header>

      {q.saved && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Constat enregistré avec succès.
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
              placeholder="Rechercher un constat…"
              className="block w-full rounded-l border border-slate-300 bg-white px-4 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 sm:rounded-l-full"
            />
          </div>
          <div className="px-5 py-3 text-sm font-semibold text-slate-900">
            {logs?.length ?? 0} constats
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs font-semibold text-slate-500">
                <th className="px-5 py-3">Action</th>
                <th className="px-5 py-3">Domaine</th>
                <th className="px-5 py-3">Entité</th>
                <th className="px-5 py-3">Auteur</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {(logs ?? []).map((l: any) => {
                const profile = l.profiles as any;
                return (
                  <tr key={l.id} className="hover:bg-slate-50/50">
                    <td className="px-5 py-3 font-mono text-sm">{l.action_code}</td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {domainLabels[l.domain] || l.domain}
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {l.entity_type} {l.entity_id}
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {profile?.full_name || profile?.email || '—'}
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {new Date(l.created_at).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Link
                        href={`/group/audit/${l.id}`}
                        className="rounded-md border border-teal-200 px-3 py-1 text-xs text-teal-700 hover:bg-teal-50"
                      >
                        Voir
                      </Link>
                    </td>
                  </tr>
                )
              })}
              {(logs ?? []).length === 0 && (
                <tr>
                  <td className="px-5 py-8 text-center text-slate-500" colSpan={6}>
                    Aucun constat trouvé.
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
