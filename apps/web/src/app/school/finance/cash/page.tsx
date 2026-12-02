import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { openCashRegister, closeCashRegister } from '../actions';

export const dynamic = 'force-dynamic';

function formatMAD(cents: number) {
  return new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD' }).format((cents || 0) / 100);
}

export default async function CashPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string; error?: string; saved?: string }>;
}) {
  const q = await searchParams;
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: schools } = await db.from('schools').select('id, commercial_name').order('commercial_name');
  const school = schools?.find((s) => s.id === q.school) ?? schools?.[0];
  if (!school) return <main className="p-6">Aucun établissement accessible.</main>;

  const { data: years } = await db
    .from('academic_years')
    .select('id, label')
    .eq('school_id', school.id)
    .order('label', { ascending: false });
  const selectedYear = years?.find((y) => y.id === q.year) ?? years?.[0] ?? null;

  const { data: registers, error } = await db
    .from('school_cash_registers')
    .select('id, status, opening_balance_cents, closing_balance_cents, opened_at, closed_at, created_at')
    .eq('school_id', school.id)
    .order('created_at', { ascending: false })
    .limit(30);

  const openReg = (registers || []).find((r) => r.status === 'open');

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-4 md:p-6">
      <header>
        <p className="text-sm font-semibold text-teal-700">MadrassaOS Horizon · Finance scolaire</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">Caisse</h1>
        <p className="mt-1 text-sm text-slate-500">FIN-CSH — Ouverture / clôture de caisse</p>
      </header>

      {q.error && <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{q.error}</p>}
      {q.saved && <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Opération enregistrée.</p>}
      {error && <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm">{error.message}</p>}

      <nav className="flex flex-wrap gap-2">
        {schools?.map((s) => (
          <Link key={s.id} href={`?school=${s.id}`} className={`rounded-lg border px-4 py-2 text-sm ${s.id === school.id ? 'border-teal-700 bg-teal-700 text-white' : 'bg-white'}`}>
            {s.commercial_name}
          </Link>
        ))}
      </nav>

      {!openReg && selectedYear && (
        <section className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">Ouvrir la caisse</h2>
          <form action={openCashRegister} className="flex flex-wrap items-end gap-3">
            <input type="hidden" name="school_id" value={school.id} />
            <input type="hidden" name="academic_year_id" value={selectedYear.id} />
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Fond de caisse (centimes)</label>
              <input type="number" name="opening_balance_cents" defaultValue={0} min={0} className="rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <button type="submit" className="rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white">
              Ouvrir
            </button>
          </form>
        </section>
      )}

      {openReg && selectedYear && (
        <section className="rounded-xl border border-teal-200 bg-teal-50 p-5">
          <h2 className="mb-2 text-lg font-semibold text-teal-900">Caisse ouverte</h2>
          <p className="text-sm text-teal-800">Fond : {formatMAD(openReg.opening_balance_cents || 0)}</p>
          <form action={closeCashRegister} className="mt-4 flex flex-wrap items-end gap-3">
            <input type="hidden" name="school_id" value={school.id} />
            <input type="hidden" name="academic_year_id" value={selectedYear.id} />
            <input type="hidden" name="id" value={openReg.id} />
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Solde de clôture (centimes)</label>
              <input type="number" name="closing_balance_cents" required min={0} className="rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <button type="submit" className="rounded-lg bg-slate-800 px-5 py-2.5 text-sm font-medium text-white">
              Clôturer la caisse
            </button>
          </form>
        </section>
      )}

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="border-b px-5 py-3">
          <h2 className="text-lg font-semibold">Historique des caisses</h2>
        </div>
        <div className="divide-y">
          {(registers || []).length === 0 && <p className="p-6 text-sm text-slate-500">Aucun registre.</p>}
          {(registers || []).map((r) => (
            <div key={r.id} className="flex flex-wrap justify-between gap-2 px-5 py-3 text-sm">
              <div>
                <span className={`rounded-full px-2 py-0.5 text-xs ${r.status === 'open' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-700'}`}>
                  {r.status === 'open' ? 'Ouverte' : 'Clôturée'}
                </span>
                <span className="ml-2">Ouverture {formatMAD(r.opening_balance_cents || 0)}</span>
                {r.status === 'closed' && <span className="ml-2">· Clôture {formatMAD(r.closing_balance_cents || 0)}</span>}
              </div>
              <span className="text-xs text-slate-400">{r.created_at ? new Date(r.created_at).toLocaleString('fr-FR') : ''}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
