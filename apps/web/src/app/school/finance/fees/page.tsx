import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import { formatMoneyCents } from '@sms-pro/ui';
import Link from 'next/link';
import { createFeeSchedule, createScholarship, updateFeeSchedule } from '../actions';

export const dynamic = 'force-dynamic';

export default async function FeesPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string; error?: string; saved?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, q.year, 'read');
  if (!ctx.school) return <main className="p-6">Aucun établissement accessible.</main>;

  const effective = await getEffectivePermissionsForUser(
    ctx.db,
    ctx.school.id,
    ctx.user.id,
    ctx.isPlatformAdmin,
    ctx.isOwner
  );
  if (!hasEffectivePermission(effective, 'finance.read')) {
    return <main className="p-6 text-sm text-amber-800">Accès refusé (finance.read requis).</main>;
  }

  const canWrite = hasEffectivePermission(effective, 'finance.write');
  const canApprove = hasEffectivePermission(effective, 'finance.approve');
  const schoolId = ctx.school.id;
  const selectedYear = ctx.activeYear;

  const [{ data: fees, error: feesError }, { data: scholarships }, { data: students }] = selectedYear
    ? await Promise.all([
        ctx.db
          .from('school_fee_schedules')
          .select('id, label, level_name, fee_type, amount_cents, installments_count, created_at')
          .eq('school_id', schoolId)
          .eq('academic_year_id', selectedYear.id)
          .order('level_name')
          .order('fee_type'),
        ctx.db
          .from('school_scholarships')
          .select('id, student_id, label, discount_percent, discount_cents, created_at, students(first_name, last_name)')
          .eq('school_id', schoolId)
          .eq('academic_year_id', selectedYear.id)
          .order('created_at', { ascending: false }),
        ctx.db
          .from('students')
          .select('id, first_name, last_name, student_number')
          .eq('school_id', schoolId)
          .order('last_name')
          .limit(300),
      ])
    : [{ data: [], error: null }, { data: [] }, { data: [] }];

  const input = 'w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500';

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Finance scolaire (MAD)</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Tarifs, Frais & Bourses</h1>
        </div>
        <Link href={`/school/finance?school=${schoolId}${selectedYear ? `&year=${selectedYear.id}` : ''}`} className="text-sm text-teal-700 underline">
          ← Pilotage finance
        </Link>
      </header>

      {q.error && <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">Erreur : {q.error}</p>}
      {q.saved && <p className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700" role="status">Enregistrement effectué.</p>}
      {feesError && <p className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">{feesError.message}</p>}

      <nav className="flex flex-wrap gap-2">
        {ctx.schools.map((s) => (
          <Link key={s.id} href={`?school=${s.id}`} className={`rounded-lg border px-4 py-2 text-sm ${s.id === schoolId ? 'border-teal-700 bg-teal-700 text-white' : 'bg-white'}`}>
            {s.commercial_name ?? s.name}
          </Link>
        ))}
      </nav>

      <div className="flex flex-wrap gap-2">
        {ctx.years.map((y) => (
          <Link key={y.id} href={`?school=${schoolId}&year=${y.id}`} className={`rounded border px-3 py-1.5 text-sm ${y.id === selectedYear?.id ? 'border-teal-600 bg-teal-50 text-teal-800' : 'bg-white'}`}>
            {y.label ?? y.name}
          </Link>
        ))}
      </div>

      {selectedYear && canWrite && (
        <section className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">Nouveau tarif par niveau</h2>
          <form action={createFeeSchedule} className="grid gap-3 sm:grid-cols-5">
            <input type="hidden" name="school_id" value={schoolId} />
            <input type="hidden" name="academic_year_id" value={selectedYear.id} />
            <label className="block text-xs font-medium text-slate-600">
              Niveau / Classe
              <input required name="level_name" className={input} placeholder="CP / 6ème / Général" />
            </label>
            <label className="block text-xs font-medium text-slate-600">
              Libellé
              <input required name="label" className={input} placeholder="Scolarité annuelle" />
            </label>
            <label className="block text-xs font-medium text-slate-600">
              Type
              <select required name="fee_type" className={input}>
                <option value="registration">Inscription</option>
                <option value="tuition">Scolarité</option>
                <option value="transport">Transport</option>
                <option value="canteen">Cantine</option>
                <option value="activity">Activité</option>
                <option value="other">Autre</option>
              </select>
            </label>
            <label className="block text-xs font-medium text-slate-600">
              Montant (MAD)
              <input required type="number" step="0.01" min="0" name="amount_mad" className={input} placeholder="1500.00" />
            </label>
            <label className="block text-xs font-medium text-slate-600">
              Échéances
              <input type="number" name="installments_count" defaultValue="1" min="1" max="24" className={input} />
            </label>
            <div className="sm:col-span-5">
              <button className="rounded-lg bg-teal-700 px-5 py-2 text-sm font-medium text-white hover:bg-teal-800">
                Créer le tarif
              </button>
            </div>
          </form>
        </section>
      )}

      {selectedYear && (
        <section className="rounded-xl border bg-white shadow-sm">
          <div className="border-b px-6 py-3">
            <h2 className="text-lg font-semibold">Grilles tarifaires ({(fees ?? []).length})</h2>
          </div>
          {(fees ?? []).length === 0 ? (
            <p className="p-6 text-sm text-slate-500">Aucun tarif défini pour cette année.</p>
          ) : (
            <div className="divide-y">
              {(fees ?? []).map((fee) => (
                <div key={fee.id} className="p-4">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm">
                    <div>
                      <span className="font-semibold text-slate-900">{fee.label}</span>
                      <span className="ml-2 rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-700">{fee.level_name}</span>
                      <span className="ml-2 rounded bg-blue-100 px-2 py-0.5 text-xs text-blue-800">{fee.fee_type}</span>
                    </div>
                    <div className="font-semibold text-teal-800">
                      {formatMoneyCents(fee.amount_cents)} · {fee.installments_count} échéance(s)
                    </div>
                  </div>
                  {canWrite && (
                    <form action={updateFeeSchedule} className="grid gap-2 sm:grid-cols-6">
                      <input type="hidden" name="school_id" value={schoolId} />
                      <input type="hidden" name="academic_year_id" value={selectedYear.id} />
                      <input type="hidden" name="id" value={fee.id} />
                      <input required name="level_name" defaultValue={fee.level_name} className={input} />
                      <input required name="label" defaultValue={fee.label} className={input} />
                      <select required name="fee_type" defaultValue={fee.fee_type} className={input}>
                        <option value="registration">Inscription</option>
                        <option value="tuition">Scolarité</option>
                        <option value="transport">Transport</option>
                        <option value="canteen">Cantine</option>
                        <option value="activity">Activité</option>
                        <option value="other">Autre</option>
                      </select>
                      <input required type="number" step="0.01" min="0" name="amount_mad" defaultValue={(fee.amount_cents / 100).toFixed(2)} className={input} />
                      <input type="number" name="installments_count" defaultValue={fee.installments_count} min="1" max="24" className={input} />
                      <button className="rounded bg-slate-800 px-3 py-2 text-sm text-white hover:bg-slate-900">Mettre à jour</button>
                    </form>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {selectedYear && canApprove && (
        <section className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">Accorder une bourse / remise</h2>
          <form action={createScholarship} className="grid gap-3 sm:grid-cols-4">
            <input type="hidden" name="school_id" value={schoolId} />
            <input type="hidden" name="academic_year_id" value={selectedYear.id} />
            <label className="block text-xs font-medium text-slate-600">
              Élève
              <select name="student_id" required className={input}>
                <option value="">—</option>
                {(students ?? []).map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.last_name} {s.first_name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-xs font-medium text-slate-600">
              Libellé
              <input required name="label" className={input} placeholder="Bourse mérite / Fratrie" />
            </label>
            <label className="block text-xs font-medium text-slate-600">
              Remise (%)
              <input type="number" step="0.01" min="0.01" max="100" name="discount_percent" className={input} placeholder="25" />
            </label>
            <label className="block text-xs font-medium text-slate-600">
              OU Remise fixe (MAD)
              <input type="number" step="0.01" min="0.01" name="discount_mad" className={input} placeholder="500.00" />
            </label>
            <div className="sm:col-span-4">
              <button className="rounded-lg bg-teal-700 px-5 py-2 text-sm font-medium text-white hover:bg-teal-800">
                Enregistrer la bourse
              </button>
            </div>
          </form>
        </section>
      )}

      {selectedYear && (
        <section className="rounded-xl border bg-white shadow-sm">
          <div className="border-b px-6 py-3">
            <h2 className="text-lg font-semibold">Bourses & Remises actives ({(scholarships ?? []).length})</h2>
          </div>
          <div className="divide-y">
            {(scholarships ?? []).length === 0 && <p className="p-6 text-sm text-slate-500">Aucune bourse enregistrée.</p>}
            {(scholarships ?? []).map((sc) => {
              const st = Array.isArray(sc.students) ? sc.students[0] : sc.students;
              return (
                <div key={sc.id} className="flex flex-wrap items-center justify-between gap-2 px-6 py-3 text-sm">
                  <div>
                    <span className="font-medium">{st ? `${st.last_name} ${st.first_name}` : sc.student_id}</span>
                    <span className="ml-2 text-slate-500">· {sc.label}</span>
                  </div>
                  <span className="font-semibold text-teal-700">
                    {sc.discount_percent != null ? `${sc.discount_percent}%` : formatMoneyCents(sc.discount_cents ?? 0)}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}



