import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { createRecord, updateRecord, deleteRecord, activateYear } from '@/app/school/workspace/actions';
import { DataTable } from '@sms-pro/ui';

export const dynamic = 'force-dynamic';

type AcademicYearRow = {
  code: string;
  status: string;
  starts_on: string;
  ends_on: string;
  year_control_enabled: boolean;
};

export default async function AcademicYearsPage({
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

  const { data: years } = await db
    .from('academic_years')
    .select('id,code,label,status,starts_on,ends_on,year_control_enabled,created_at')
    .eq('school_id', school.id)
    .order('code', { ascending: false });

  const columns = [
    { key: 'code', header: 'Code', render: (y: AcademicYearRow) => <code className="px-2 py-0.5 rounded bg-slate-100">{y.code}</code> },
    { key: 'label', header: 'Libellé' },
    { key: 'status', header: 'Statut', render: (y: AcademicYearRow) => {
      const colors = { preparation: 'bg-blue-100 text-blue-800', active: 'bg-green-100 text-green-800', closed: 'bg-slate-100 text-slate-800', archived: 'bg-amber-100 text-amber-800' };
      return <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs ${colors[y.status as keyof typeof colors] || 'bg-slate-100 text-slate-800'}`}>{y.status}</span>;
    }},
    { key: 'starts_on', header: 'Début', render: (y: AcademicYearRow) => new Date(y.starts_on).toLocaleDateString('fr-FR') },
    { key: 'ends_on', header: 'Fin', render: (y: AcademicYearRow) => new Date(y.ends_on).toLocaleDateString('fr-FR') },
    { key: 'year_control_enabled', header: 'Contrôle', render: (y: AcademicYearRow) => y.year_control_enabled ? <span className="text-green-600">✓</span> : <span className="text-slate-400">✗</span> },
  ];

  const input = 'w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent';

  return (
    <main className="mx-auto max-w-7xl space-y-6">
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS Horizon · Pédagogie</p>
          <h1 className="mt-1 text-3xl font-bold">Années Scolaires</h1>
        </div>
        {isOwner && (
          <form action={createRecord} className="space-y-3 rounded-xl border bg-white p-5">
            <input type="hidden" name="school_id" value={school.id} />
            <input type="hidden" name="kind" value="year" />
            <h3 className="font-semibold">Nouvelle année scolaire</h3>
            <div className="grid gap-3 sm:grid-cols-4">
              <label className="block">Code<input required name="code" className={input} placeholder="2026-2027" /></label>
              <label className="block">Libellé<input required name="label" className={input} placeholder="Année 2026-2027" /></label>
              <label className="block">Début<input required type="date" name="starts_on" className={input} /></label>
              <label className="block">Fin<input required type="date" name="ends_on" className={input} /></label>
            </div>
            <button className="rounded bg-teal-700 px-4 py-2 text-white">Créer</button>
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
        data={years || []}
        keyExtractor={y => y.id}
        emptyMessage="Aucune année scolaire"
      />

      {(years || []).map(year => (
        <form key={year.id} action={updateRecord} className="mt-6 space-y-3 rounded-xl border bg-white p-5">
          <h3 className="font-semibold">{year.label} ({year.code})</h3>
          <input type="hidden" name="school_id" value={school.id} />
          <input type="hidden" name="kind" value="year" />
          <input type="hidden" name="id" value={year.id} />
          <div className="grid gap-3 sm:grid-cols-4">
            <label className="block">Code<input required name="code" defaultValue={year.code} className={input} /></label>
            <label className="block">Libellé<input required name="label" defaultValue={year.label} className={input} /></label>
            <label className="block">Début<input required type="date" name="starts_on" defaultValue={year.starts_on} className={input} /></label>
            <label className="block">Fin<input required type="date" name="ends_on" defaultValue={year.ends_on} className={input} /></label>
          </div>
          <div className="flex gap-3">
            <button className="rounded bg-teal-700 px-4 py-2 text-white">Enregistrer</button>
            {year.status !== 'active' && (
              <form action={activateYear} className="inline">
                <input type="hidden" name="school_id" value={school.id} />
                <input type="hidden" name="year_id" value={year.id} />
                <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-white">Activer</button>
              </form>
            )}
            <form action={deleteRecord} className="inline">
              <input type="hidden" name="school_id" value={school.id} />
              <input type="hidden" name="kind" value="year" />
              <input type="hidden" name="id" value={year.id} />
              <button type="submit" className="rounded border border-red-500 px-4 py-2 text-red-600 hover:bg-red-50" onClick={e => { if (!confirm('Supprimer cette année ?')) e.preventDefault(); }}>Supprimer</button>
            </form>
          </div>
        </form>
      ))}
    </main>
  );
}