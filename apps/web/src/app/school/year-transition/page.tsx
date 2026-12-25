import { requireSchoolContext } from '@/lib/school-context';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

async function prepareNextYear(formData: FormData) {
  'use server';
  const school_id = String(formData.get('school_id') ?? '');
  const label = String(formData.get('label') ?? '').trim();
  const starts_on = String(formData.get('starts_on') ?? '');
  const ends_on = String(formData.get('ends_on') ?? '');
  const { db } = await requireSchoolContext(school_id);

  const { error } = await db.from('academic_years').insert({
    school_id,
    name: label,
    label,
    starts_on,
    ends_on,
    status: 'preparation',
    is_current: false,
  });

  revalidatePath('/school/year-transition');
  redirect('/school/year-transition?school=' + encodeURIComponent(school_id) + (error ? '&error=' + encodeURIComponent(error.message) : '&saved=prepared'));
}

async function closeAcademicYear(formData: FormData) {
  'use server';
  const school_id = String(formData.get('school_id') ?? '');
  const year_id = String(formData.get('year_id') ?? '');
  const { db } = await requireSchoolContext(school_id);

  const { error } = await db
    .from('academic_years')
    .update({ status: 'closed', is_current: false })
    .eq('id', year_id)
    .eq('school_id', school_id);

  revalidatePath('/school/year-transition');
  redirect('/school/year-transition?school=' + encodeURIComponent(school_id) + (error ? '&error=' + encodeURIComponent(error.message) : '&saved=closed'));
}

export default async function YearTransitionPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const { school, years } = await requireSchoolContext(q.school, undefined, 'read');
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">Clôture &amp; Transition d&apos;Année Scolaire (C06) · {school.commercial_name ?? school.name}</h1>
        <p className="text-sm text-slate-500">Préparation N+1 isolée de l&apos;année active, clôture contrôlée et conservation des fiches élèves permanentes.</p>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Transition enregistrée ({q.saved}).</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      <form action={prepareNextYear} className="grid gap-3 rounded-xl border border-[#DCE4ED] bg-white p-5 sm:grid-cols-4">
        <input type="hidden" name="school_id" value={school.id} />
        <label className="block text-xs font-medium">Année N+1<input required name="label" className={input} placeholder="2027-2028" /></label>
        <label className="block text-xs font-medium">Début<input required type="date" name="starts_on" className={input} /></label>
        <label className="block text-xs font-medium">Fin<input required type="date" name="ends_on" className={input} /></label>
        <div className="flex items-end">
          <button type="submit" className="w-full rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">Préparer N+1</button>
        </div>
      </form>

      <div className="space-y-2">
        {years.map((y) => (
          <div key={y.id} className="flex items-center justify-between rounded-xl border border-[#DCE4ED] bg-white p-4 text-sm">
            <div>
              <p className="font-semibold text-[#10243A]">{y.label ?? y.name} · <span className="text-xs text-[#087F78]">{y.status}</span></p>
              <p className="text-xs text-slate-500">Du {y.starts_on} au {y.ends_on}</p>
            </div>
            {y.status === 'active' && (
              <form action={closeAcademicYear}>
                <input type="hidden" name="school_id" value={school.id} />
                <input type="hidden" name="year_id" value={y.id} />
                <button type="submit" className="rounded border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900">Clôturer l&apos;année</button>
              </form>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}



