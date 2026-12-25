import { requireSchoolPermission } from '@/lib/rbac';
import { createTimetableSlot, deleteTimetableSlot } from '../actions';

export const dynamic = 'force-dynamic';

const DAYS = ['', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

export default async function TimetablePage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolPermission(q.school, 'academics.read', 'read');
  const { db, school, activeYear, user } = ctx;
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  const [{ data: slots }, { data: classes }, { data: subjects }, { data: rooms }] = await Promise.all([
    db.from('timetable_slots').select('id, class_id, subject_id, day_of_week, start_time, end_time').eq('school_id', school.id).order('day_of_week').order('start_time'),
    db.from('classes').select('id, name').eq('school_id', school.id).order('name'),
    db.from('subjects').select('id, name').eq('school_id', school.id).order('name'),
    db.from('rooms').select('id, name').eq('school_id', school.id).order('name'),
  ]);

  const classMap = new Map((classes ?? []).map((c) => [c.id, c.name]));
  const subjectMap = new Map((subjects ?? []).map((s) => [s.id, s.name]));
  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">Emplois du temps · {school.commercial_name ?? school.name}</h1>
        <p className="text-sm text-slate-500">Planification des créneaux par classe, matière, enseignant et salle.</p>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Créneau mis à jour.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      {activeYear && (
        <form action={createTimetableSlot} className="grid gap-3 rounded-xl border border-[#DCE4ED] bg-white p-5 sm:grid-cols-6">
          <input type="hidden" name="school_id" value={school.id} />
          <input type="hidden" name="academic_year_id" value={activeYear.id} />
          <input type="hidden" name="teacher_user_id" value={user.id} />
          <label className="block text-xs font-medium">Classe<select required name="class_id" className={input}>{(classes ?? []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
          <label className="block text-xs font-medium">Matière<select required name="subject_id" className={input}>{(subjects ?? []).map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
          <label className="block text-xs font-medium">Salle<select name="room_id" className={input}><option value="">—</option>{(rooms ?? []).map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select></label>
          <label className="block text-xs font-medium">Jour<select required name="day_of_week" className={input}>{[1,2,3,4,5,6].map((d) => <option key={d} value={d}>{DAYS[d]}</option>)}</select></label>
          <label className="block text-xs font-medium">Début<input required type="time" name="start_time" defaultValue="08:30" className={input} /></label>
          <label className="block text-xs font-medium">Fin<input required type="time" name="end_time" defaultValue="09:30" className={input} /></label>
          <div className="sm:col-span-6">
            <button type="submit" className="rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">Ajouter créneau</button>
          </div>
        </form>
      )}

      <div className="space-y-2">
        {(slots ?? []).map((sl) => (
          <div key={sl.id} className="flex items-center justify-between rounded-xl border border-[#DCE4ED] bg-white p-4 text-sm">
            <div>
              <span className="font-semibold text-[#10243A]">{DAYS[sl.day_of_week] ?? sl.day_of_week} · {sl.start_time}–{sl.end_time}</span>
              <span className="ml-3 text-slate-600">{classMap.get(sl.class_id) ?? '—'} · {subjectMap.get(sl.subject_id) ?? '—'}</span>
            </div>
            <form action={deleteTimetableSlot}>
              <input type="hidden" name="school_id" value={school.id} />
              <input type="hidden" name="academic_year_id" value={activeYear?.id ?? ''} />
              <input type="hidden" name="id" value={sl.id} />
              <button type="submit" className="rounded border border-red-300 px-3 py-1 text-xs text-red-700 hover:bg-red-50">Supprimer</button>
            </form>
          </div>
        ))}
        {(slots ?? []).length === 0 && <p className="text-sm text-slate-400">Aucun créneau planifié.</p>}
      </div>
    </div>
  );
}



