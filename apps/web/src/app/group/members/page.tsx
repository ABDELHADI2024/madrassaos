import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { UserPlus, Search, User, Shield } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function GroupMembersPage({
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
    .from('group_memberships')
    .select('id, group_id, user_id, role_code, status, created_at, profiles(full_name, email), groups(code, name)')
    .order('created_at', { ascending: false });

  if (search) {
    query = query.ilike('profiles.full_name', `%${search}%`).or(`profiles.email.ilike.%${search}%`);
  }

  const { data: memberships, error } = await query;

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

  const roleLabels: Record<string, string> = {
    owner: 'Propriétaire',
    director: 'Directeur',
    pedagogic_director: 'Directeur pédagogique',
    school_admin: 'Admin scolaire',
    finance: 'Finance',
    teacher: 'Enseignant',
    parent: 'Parent',
    student: 'Élève',
    staff: 'Personnel',
  };

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Espace Groupe</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Gestion des mandats</h1>
          <p className="mt-1 text-sm text-slate-500">
            Gérez les mandats et les affiliations des membres du groupe.
          </p>
        </div>
        <Link
          href="/group/members"
          className="inline-flex items-center gap-2 rounded-md border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-700 hover:bg-teal-100"
        >
          <UserPlus className="w-4 h-4" /> Nouveau mandat
        </Link>
      </header>

      {q.saved && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Mandat enregistré avec succès.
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
              placeholder="Rechercher un membre…"
              className="block w-full rounded-l border border-slate-300 bg-white px-4 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 sm:rounded-l-full"
            />
          </div>
          <div className="px-5 py-3 text-sm font-semibold text-slate-900">
            {memberships?.length ?? 0} mandat(s)
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs font-semibold text-slate-500">
                <th className="px-5 py-3">Membre</th>
                <th className="px-5 py-3">Groupe</th>
                <th className="px-5 py-3">Rôle</th>
                <th className="px-5 py-3">Statut</th>
                <th className="px-5 py-3">Créé le</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {(memberships ?? []).map((m: any) => {
                const profile = m.profiles as any;
                const group = m.groups as any;
                return (
                  <tr key={m.id} className="hover:bg-slate-50/50">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <User className="w-3 h-3 text-slate-400" />
                        <div>
                          <span className="font-medium text-slate-900">{profile?.full_name}</span>
                          <p className="text-xs text-slate-500">{profile?.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {group?.name || group?.code}
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {roleLabels[m.role_code] || m.role_code}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                          m.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {m.status === 'active' ? 'Actif' : 'Inactif'}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {new Date(m.created_at).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Link
                        href={`/group/members/${m.id}`}
                        className="rounded-md border border-teal-200 px-3 py-1 text-xs text-teal-700 hover:bg-teal-50"
                      >
                        Voir
                      </Link>
                    </td>
                  </tr>
                )
              })}
              {(memberships ?? []).length === 0 && (
                <tr>
                  <td className="px-5 py-8 text-center text-slate-500" colSpan={6}>
                    Aucun mandat trouvé.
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
