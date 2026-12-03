import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { createFeeSchedule, updateFeeSchedule } from '../actions';
import { DataTable } from '@sms-pro/ui';

export const dynamic = 'force-dynamic';

type FeeScheduleRow = { fee_type: string; amount_cents: number; installments_count: number };
type ScholarshipRow = {
  id: string;
  profiles: { first_name: string | null; last_name: string | null }[] | { first_name: string | null; last_name: string | null } | null;
  discount_percent: number | null;
  discount_cents: number | null;
};

export default async function FeesPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string; error?: string; saved?: string }>;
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
    .select('id,label,status')
    .eq('school_id', school.id)
    .order('label', { ascending: false });

  const selectedYear = years?.find(y => y.id === q.year) ?? years?.[0];

  const { data: fees } = selectedYear ? await db
    .from('school_fee_schedules')
    .select('id,name,fee_type,amount_cents,installments_count,created_at')
    .eq('school_id', school.id)
    .eq('academic_year_id', selectedYear.id)
    .order('fee_type') : { data: null };

  const { data: scholarships } = selectedYear ? await db
    .from('school_scholarships')
    .select('id,student_id,label,discount_percent,discount_cents,created_at,profiles:students!inner(first_name,last_name)')
    .eq('school_id', school.id)
    .eq('academic_year_id', selectedYear.id)
    .order('created_at', { ascending: false }) : { data: null };

  const columns = [
    { key: 'name', header: 'Nom' },
    { key: 'fee_type', header: 'Type', render: (f: FeeScheduleRow) => <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2 py-0.5 text-xs text-blue-800">{f.fee_type}</span> },
    { key: 'amount_cents', header: 'Montant', render: (f: FeeScheduleRow) => new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD' }).format(f.amount_cents / 100) },
    { key: 'installments_count', header: 'Échéances', render: (f: FeeScheduleRow) => <span className="text-center">{f.installments_count}</span> },
  ];

  const scolColumns = [
    { key: 'profiles.first_name', header: 'Élève', render: (s: ScholarshipRow) => { const p = Array.isArray(s.profiles) ? s.profiles[0] : s.profiles; return p ? `${p.first_name} ${p.last_name}` : '—'; } },
    { key: 'label', header: 'Libellé' },
    { key: 'discount_percent', header: 'Remise %', render: (s: ScholarshipRow) => s.discount_percent ? `${s.discount_percent}%` : '—' },
    { key: 'discount_cents', header: 'Remise MAD', render: (s: ScholarshipRow) => s.discount_cents ? new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD' }).format(s.discount_cents / 100) : '—' },
  ];

  const input = 'w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent';

  return (
    <main className="mx-auto max-w-7xl space-y-6">
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS Horizon · Finance Scolaire</p>
          <h1 className="mt-1 text-3xl font-bold">Tarifs & Frais</h1>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={q.year || ''}
            onChange={e => window.location.href = `?school=${school.id}&year=${e.target.value}`}
            className={input}
          >
            <option value="">Choisir une année</option>
            {years?.map(y => <option key={y.id} value={y.id}>{y.label} {y.status === 'active' && '(Active)'}</option>)}
          </select>
          {isOwner && selectedYear && (
            <form action={createFeeSchedule} className="space-y-3 rounded-xl border bg-white p-5">
              <input type="hidden" name="school_id" value={school.id} />
              <input type="hidden" name="academic_year_id" value={selectedYear.id} />
              <h3 className="font-semibold">Nouveau tarif</h3>
              <div className="grid gap-3 sm:grid-cols-4">
                <label className="block">Nom<input required name="name" className={input} placeholder="Scolarité 2026" /></label>
                <label className="block">Type<select required name="fee_type" className={input}>
                  <option value="registration">Inscription</option>
                  <option value="tuition">Scolarité</option>
                  <option value="transport">Transport</option>
                  <option value="canteen">Cantine</option>
                  <option value="activity">Activité</option>
                  <option value="other">Autre</option>
                </select></label>
                <label className="block">Montant (MAD)<input required type="number" name="amount_cents" className={input} placeholder="500000" step="100" /></label>
                <label className="block">Échéances<input type="number" name="installments_count" defaultValue="1" min="1" className={input} /></label>
              </div>
              <button className="rounded bg-teal-700 px-4 py-2 text-white">Créer</button>
            </form>
          )}
        </div>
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

      {selectedYear && (
        <>
          <section className="rounded-xl border bg-white">
            <div className="border-b border-slate-200 px-6 py-3"><h2 className="text-lg font-semibold">Grilles tarifaires</h2></div>
            <DataTable columns={columns} data={fees || []} keyExtractor={f => f.id} emptyMessage="Aucun tarif défini" />
            {(fees || []).map(fee => (
              <form key={fee.id} action={updateFeeSchedule} className="border-t border-slate-100 p-4 space-y-3">
                <input type="hidden" name="school_id" value={school.id} />
                <input type="hidden" name="academic_year_id" value={selectedYear.id} />
                <input type="hidden" name="id" value={fee.id} />
                <div className="grid gap-3 sm:grid-cols-4">
                  <label className="block">Nom<input required name="name" defaultValue={fee.name} className={input} /></label>
                  <label className="block">Type<select required name="fee_type" defaultValue={fee.fee_type} className={input}>
                    <option value="registration">Inscription</option>
                    <option value="tuition">Scolarité</option>
                    <option value="transport">Transport</option>
                    <option value="canteen">Cantine</option>
                    <option value="activity">Activité</option>
                    <option value="other">Autre</option>
                  </select></label>
                  <label className="block">Montant (MAD)<input required type="number" name="amount_cents" defaultValue={fee.amount_cents} className={input} step="100" /></label>
                  <label className="block">Échéances<input type="number" name="installments_count" defaultValue={fee.installments_count} min="1" className={input} /></label>
                </div>
                <button className="rounded bg-teal-700 px-4 py-2 text-white">Enregistrer</button>
              </form>
            ))}
          </section>

          <section className="rounded-xl border bg-white">
            <div className="border-b border-slate-200 px-6 py-3"><h2 className="text-lg font-semibold">Bourses & Remises</h2></div>
            <DataTable columns={scolColumns} data={(scholarships || []) as unknown as ScholarshipRow[]} keyExtractor={s => s.id} emptyMessage="Aucune bourse" />
          </section>
        </>
      )}
    </main>
  );
}