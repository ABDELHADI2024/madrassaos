import { requireSchoolPermission } from '@/lib/rbac';
import { startCircuitInstance } from '@/lib/workflows';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

async function recordDiscipline(formData: FormData) {
  'use server';
  const school_id = String(formData.get('school_id') ?? '');
  const student_id = String(formData.get('student_id') ?? '');
  const event_type = String(formData.get('event_type') ?? 'incident');
  const severity = String(formData.get('severity') ?? 'low');
  const description = String(formData.get('description') ?? '').trim();

  const ctx = await requireSchoolPermission(school_id, 'discipline.manage');
  const { db, user } = ctx;

  const { error } = await db.from('discipline_events').insert({
    school_id,
    student_id,
    event_type,
    severity,
    description,
    recorded_by: user.id,
  });

  if (!error) {
    await startCircuitInstance(db, school_id, 'discipline', `Discipline ${event_type} (${severity})`, user.id, { student_id, event_type, severity });
  }

  revalidatePath('/school/discipline');
  redirect('/school/discipline?school=' + encodeURIComponent(school_id) + (error ? '&error=' + encodeURIComponent(error.message) : '&saved=1'));
}

export default async function DisciplinePage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolPermission(q.school, 'discipline.read', 'read');
  const { db, school } = ctx;
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  const [{ data: events }, { data: students }] = await Promise.all([
    db.from('discipline_events').select('id, event_type, severity, description, occurred_at, student_id').eq('school_id', school.id).order('occurred_at', { ascending: false }),
    db.from('students').select('id, first_name, last_name').eq('school_id', school.id).order('last_name'),
  ]);

  const studentMap = new Map((students ?? []).map((s: { id: string; last_name: string; first_name: string }) => [s.id, `${s.last_name} ${s.first_name}`]));
  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">Discipline &amp; Vie scolaire · {school.commercial_name ?? school.name}</h1>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Événement enregistré.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      <form action={recordDiscipline} className="grid gap-3 rounded-xl border border-[#DCE4ED] bg-white p-5 sm:grid-cols-4">
        <input type="hidden" name="school_id" value={school.id} />
        <label className="block text-xs font-medium">Élève<select required name="student_id" className={input}>{(students ?? []).map((s: { id: string; last_name: string; first_name: string }) => <option key={s.id} value={s.id}>{s.last_name} {s.first_name}</option>)}</select></label>
        <label className="block text-xs font-medium">Type<select name="event_type" className={input}><option value="incident">Incident</option><option value="warning">Avertissement</option><option value="sanction">Sanction</option><option value="reward">Félicitation</option></select></label>
        <label className="block text-xs font-medium">Gravité<select name="severity" className={input}><option value="low">Faible</option><option value="medium">Moyenne</option><option value="high">Élevée</option></select></label>
        <label className="block text-xs font-medium sm:col-span-4">Description<input required name="description" className={input} /></label>
        <div>
          <button type="submit" className="rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">Enregistrer</button>
        </div>
      </form>

      <div className="space-y-2">
        {(events ?? []).map((ev: { id: string; student_id: string; event_type: string; severity: string; description: string; occurred_at: string }) => (
          <div key={ev.id} className="flex items-center justify-between rounded-xl border border-[#DCE4ED] bg-white p-4 text-sm">
            <div>
              <p className="font-semibold text-[#10243A]">{studentMap.get(ev.student_id) ?? 'Élève'} · {ev.event_type} ({ev.severity})</p>
              <p className="text-xs text-slate-600">{ev.description}</p>
            </div>
            <span className="text-xs text-slate-400">{new Date(ev.occurred_at).toLocaleDateString('fr-FR')}</span>
          </div>
        ))}
        {(events ?? []).length === 0 && <p className="text-sm text-slate-400">Aucun événement disciplinaire.</p>}
      </div>
    </div>
  );
}



