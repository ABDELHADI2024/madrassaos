import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { createMembership, updateMembership, revokeMembership } from '../actions';
import { DataTable } from '@sms-pro/ui';

export const dynamic = 'force-dynamic';
type MembershipDisplayRow = {
  id: string;
  profiles: { full_name: string | null; email: string | null }[] | null;
  school_roles: { code: string; label: string }[] | null;
  status: string;
  assigned_class_ids: string[] | null;
  assigned_subject_ids: string[] | null;
  created_at: string;
};

export default async function MembershipsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; error?: string; saved?: string }>;
}) {
  const q = await searchParams;
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: schools } = await db.from('schools').select('id,commercial_name,owner_user_id').order('commercial_name');
  const school = schools?.find(s => s.id === q.school) ?? schools?.[0];
  const isOwner = school?.owner_user_id === user.id;

  if (!school) return <div className="p-6">Aucun établissement accessible.</div>;

  const { data: memberships } = await db
    .from('memberships')
    .select(`
      id,
      user_id,
      role_id,
      status,
      assigned_class_ids,
      assigned_subject_ids,
      created_at,
      updated_at,
      profiles!inner(full_name, email),
      school_roles!inner(code, label)
    `)
    .eq('school_id', school.id)
    .order('created_at', { ascending: false });

  const { data: roles } = await db
    .from('school_roles')
    .select('id,code,label')
    .eq('school_id', school.id)
    .eq('is_active', true);

  const { data: classes } = await db
    .from('classes')
    .select('id,name,level_name')
    .eq('school_id', school.id)
    .order('name');

  const { data: subjects } = await db
    .from('subjects')
    .select('id,code,name_fr')
    .eq('school_id', school.id)
    .order('code');

  const { data: users } = await db
    .from('profiles')
    .select('id,full_name,email')
    .order('full_name');

  const columns = [
    { key: 'profiles.full_name', header: 'Utilisateur', render: (m: MembershipDisplayRow) => { const p = m.profiles?.[0]; return p ? `${p.full_name} (${p.email})` : '—'; } },
    { key: 'school_roles.label', header: 'Rôle', render: (m: MembershipDisplayRow) => m.school_roles?.[0]?.label },
    { key: 'status', header: 'Statut', render: (m: MembershipDisplayRow) => {
      const colors = { active: 'bg-green-100 text-green-800', suspended: 'bg-amber-100 text-amber-800', revoked: 'bg-red-100 text-red-800' };
      return <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs ${colors[m.status as keyof typeof colors] || 'bg-slate-100 text-slate-800'}`}>{m.status}</span>;
    }},
    { key: 'assigned_class_ids', header: 'Classes', render: (m: MembershipDisplayRow) => { const ca = m.assigned_class_ids; return ca && ca.length ? <span className="text-sm">{classes?.filter(c => ca.includes(c.id)).map(c => c.name).join(', ')}</span> : <span className="text-slate-400">—</span>; } },
    { key: 'assigned_subject_ids', header: 'Matières', render: (m: MembershipDisplayRow) => { const sa = m.assigned_subject_ids; return sa && sa.length ? <span className="text-sm">{subjects?.filter(s => sa.includes(s.id)).map(s => s.name_fr).join(', ')}</span> : <span className="text-slate-400">—</span>; } },
    { key: 'created_at', header: 'Créé le', render: (m: MembershipDisplayRow) => new Date(m.created_at).toLocaleDateString('fr-FR') },
  ];

  const input = 'w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent';

  return (
    <main className="mx-auto max-w-7xl space-y-6">
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS Horizon · Gouvernance</p>
          <h1 className="mt-1 text-3xl font-bold">Membres & Affectations</h1>
        </div>
        {isOwner && (
          <form action={createMembership} className="space-y-3 rounded-xl border bg-white p-5">
            <h3 className="font-semibold">Nouvelle affectation</h3>
            <input type="hidden" name="school_id" value={school.id} />
            <div className="grid gap-3 sm:grid-cols-3">
              <label className="block">Utilisateur<select required name="user_id" className={input}>{users?.map(u => <option key={u.id} value={u.id}>{u.full_name} ({u.email})</option>)}</select></label>
              <label className="block">Rôle<select required name="role_id" className={input}>{roles?.map(r => <option key={r.id} value={r.id}>{r.label} ({r.code})</option>)}</select></label>
              <label className="block">Statut<select name="status" className={input}><option value="active">Actif</option><option value="suspended">Suspendu</option></select></label>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">Classes<select name="assigned_class_ids" className={input} multiple>{classes?.map(c => <option key={c.id} value={c.id}>{c.name} ({c.level_name})</option>)}</select></label>
              <label className="block">Matières<select name="assigned_subject_ids" className={input} multiple>{subjects?.map(s => <option key={s.id} value={s.id}>{s.code} - {s.name_fr}</option>)}</select></label>
            </div>
            <button className="rounded bg-teal-700 px-4 py-2 text-white">Affecter</button>
          </form>
        )}
      </header>

      {q.error && <p className="rounded-lg bg-red-50 p-4 text-red-700" role="alert">Erreur: {q.error}</p>}
      {q.saved && <p className="rounded-lg bg-green-50 p-4 text-green-700" role="status">Enregistrement effectué.</p>}

      <nav className="flex flex-wrap gap-2">
        {schools?.map(s => (
          <a key={s.id} href={`?school=${s.id}`} className={`rounded-lg border px-4 py-2 ${s.id === school?.id ? 'bg-teal-700 text-white' : 'bg-white'}`}>
            {s.commercial_name}
          </a>
        ))}
      </nav>

      <DataTable
        columns={columns}
        data={(memberships || []) as unknown as MembershipDisplayRow[]}
        keyExtractor={m => m.id}
        emptyMessage="Aucune affectation"
      />

      {(memberships || []).map(m => (
        <form key={m.id} action={updateMembership} className="mt-6 space-y-3 rounded-xl border bg-white p-5">
          <h3 className="font-semibold">{m.profiles?.[0]?.full_name} — {m.school_roles?.[0]?.label}</h3>
          <input type="hidden" name="school_id" value={school.id} />
          <input type="hidden" name="id" value={m.id} />
          <div className="grid gap-3 sm:grid-cols-3">
            <label className="block">Rôle<select name="role_id" className={input} defaultValue={m.role_id}>{roles?.map(r => <option key={r.id} value={r.id}>{r.label}</option>)}</select></label>
            <label className="block">Statut<select name="status" className={input} defaultValue={m.status}><option value="active">Actif</option><option value="suspended">Suspendu</option><option value="revoked">Révoqué</option></select></label>
            <label className="block">Classes<select name="assigned_class_ids" className={input} multiple defaultValue={m.assigned_class_ids}>{classes?.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
            <label className="block sm:col-span-2">Matières<select name="assigned_subject_ids" className={input} multiple defaultValue={m.assigned_subject_ids}>{subjects?.map(s => <option key={s.id} value={s.id}>{s.name_fr}</option>)}</select></label>
          </div>
          <div className="flex gap-3">
            <button className="rounded bg-teal-700 px-4 py-2 text-white">Enregistrer</button>
            {m.status !== 'revoked' && (
              <form action={revokeMembership} className="inline">
                <input type="hidden" name="school_id" value={school.id} />
                <input type="hidden" name="id" value={m.id} />
                <button type="submit" className="rounded border border-red-500 px-4 py-2 text-red-600 hover:bg-red-50" onClick={e => { if (!confirm('Révoquer cette affectation ?')) e.preventDefault(); }}>Révoquer</button>
              </form>
            )}
          </div>
        </form>
      ))}
    </main>
  );
}