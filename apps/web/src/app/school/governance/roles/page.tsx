import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { DataTable } from '@sms-pro/ui';
import { updateRole, deleteRole } from '@/app/school/governance/actions';

export const dynamic = 'force-dynamic';
type SchoolRoleRow = {
  code: string;
  label: string;
  origin: string;
  route: string;
  is_sensitive: boolean;
  id: string;
};

export default async function RolesPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; error?: string; saved?: string }>;
}) {
  try {
    const q = await searchParams;
    const db = await createSupabaseServerClient();
    const { data: { user } } = await db.auth.getUser();
    if (!user) redirect('/auth/login');

    const { data: schools } = await db.from('schools').select('id,commercial_name,owner_user_id').order('commercial_name');
    const school = schools?.find(s => s.id === q.school) ?? schools?.[0];
    
    if (!school) return <div className="p-6 text-sm">Aucun établissement accessible.</div>;

    const { data: roles } = await db
      .from('school_roles')
      .select('id,code,label,origin,route,is_sensitive,created_at')
      .eq('school_id', school.id)
      .order('code');

    const { data: permissions } = await db
      .from('role_permissions')
      .select('role_id,permission_code')
      .in('role_id', roles?.map(r => r.id) || []);

    const permMap = new Map<string, string[]>();
    permissions?.forEach(p => {
      if (!permMap.has(p.role_id)) permMap.set(p.role_id, []);
      permMap.get(p.role_id)!.push(p.permission_code);
    });

    const { data: featureGroupRows } = await db
      .from('role_feature_groups')
      .select('role_id,feature_group_code')
      .eq('school_id', school.id);
    const groupsMap = new Map<string, string[]>();
    featureGroupRows?.forEach(g => {
      if (!groupsMap.has(g.role_id)) groupsMap.set(g.role_id, []);
      groupsMap.get(g.role_id)!.push(g.feature_group_code);
    });
    const ALL_GROUPS = ['general','gouvernance','pedagogie','vie-scolaire','finance','services','communication','rh','documents','portails','parametres','sante','transport','cantine','bibliotheque','massar'];

    const columns = [
      { key: 'code', header: 'Code', render: (r: SchoolRoleRow) => <code className="px-2 py-0.5 rounded bg-slate-100 text-sm">{r.code}</code> },
      { key: 'label', header: 'Nom' },
      { key: 'origin', header: 'Origine' },
      { key: 'route', header: 'Route', render: (r: SchoolRoleRow) => <code className="px-2 py-0.5 rounded bg-slate-100 text-xs">{r.route}</code> },
      { key: 'is_sensitive', header: 'Sensible', render: (r: SchoolRoleRow) => r.is_sensitive ? <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-800">Oui</span> : <span className="text-slate-400">Non</span> },
      { key: 'permissions', header: 'Permissions', render: (r: SchoolRoleRow) => <span className="text-slate-500 text-sm">{permMap.get(r.id)?.join(', ') || '—'}</span> },
    ];

    const input = 'w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent';

    return (
      <main className="mx-auto max-w-7xl space-y-6">
        <header className="flex flex-wrap justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-teal-700">MadrassaOS Horizon · Gouvernance</p>
            <h1 className="mt-1 text-3xl font-bold">Rôles & Permissions</h1>
          </div>
        </header>

        <nav className="flex flex-wrap gap-2">
          {schools?.map(s => (
            <Link key={s.id} href={`?school=${s.id}`} className={`rounded-lg border px-4 py-2 ${s.id === school?.id ? 'bg-teal-700 text-white' : 'bg-white'}`}>
              {s.commercial_name}
            </Link>
          ))}
        </nav>

      <DataTable
        columns={columns}
        data={roles ?? []}
        keyExtractor={r => r.id}
        emptyMessage="Aucun rôle défini"
      />

        {(roles ?? []).map(role => (
          <form key={role.id} action={updateRole} className="mt-6 space-y-3 rounded-xl border bg-white p-5">
            <h3 className="font-semibold">Modifier: {role.label} ({role.code})</h3>
            <input type="hidden" name="school_id" value={school.id} />
            <input type="hidden" name="id" value={role.id} />
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">Code<input required name="code" defaultValue={role.code} className={input} /></label>
              <label className="block">Nom<input required name="name" defaultValue={role.label} className={input} /></label>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">Origine<input required name="origin" defaultValue={role.origin} className={input} /></label>
              <label className="block">Route<input required name="route" defaultValue={role.route} className={input} /></label>
            </div>
            <label className="block flex items-center gap-2">
              <input type="checkbox" name="is_system" defaultChecked={role.is_sensitive} />
              <span className="text-sm">Rôle sensible</span>
            </label>
            <label className="block">Permissions (JSON)<textarea name="permissions" className={input} rows={3} defaultValue={JSON.stringify(permMap.get(role.id) || [], null, 2)} /></label>
            <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
              <strong>Aperçu barre latérale actuelle :</strong>{' '}
              {(groupsMap.get(role.id) ?? []).length
                ? (groupsMap.get(role.id) ?? []).map((g) => ({ general: 'Général', gouvernance: 'Gouvernance', pedagogie: 'Pédagogie', 'vie-scolaire': 'Vie Scolaire', finance: 'Finance Scolaire', services: 'Services & Logistique', communication: 'Communication', rh: 'Ressources Humaines', documents: 'Massar & Documents', portails: 'Portails', parametres: 'Paramètres' } as Record<string, string>)[g] ?? g).join(' · ')
                : 'Sections par défaut du rôle (aucun groupe configuré)'}
            </div>
            <fieldset className="rounded-lg border p-3">
              <legend className="px-1 text-sm font-semibold">Groupes de contenus (SF003-L05)</legend>
              <div className="flex flex-wrap gap-3 text-sm">
                {ALL_GROUPS.map(g => (
                  <label key={g} className="flex items-center gap-1">
                    <input type="checkbox" name="feature_groups" value={g} defaultChecked={(groupsMap.get(role.id) ?? []).includes(g)} />
                    {g}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="flex gap-3">
              <button type="submit" className="rounded bg-teal-700 px-4 py-2 text-white">Enregistrer</button>
              <button
                type="submit"
                formAction={deleteRole}
                className="rounded border border-red-500 px-4 py-2 text-red-600 hover:bg-red-50"
              >
                Supprimer
              </button>
            </div>
          </form>
        ))}
      </main>
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Erreur inconnue';
    return (
      <div className="p-6">
        <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
          Impossible de charger les rôles et permissions. {message}
        </p>
      </div>
    );
  }
}


