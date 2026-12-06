import { requireSchoolContext } from '@/lib/school-context';

export const dynamic = 'force-dynamic';

export default async function StudentTimetablePage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string }>;
}) {
  const q = await searchParams;
  const { db, user } = await requireSchoolContext(q.school, undefined, 'read');

  const { data: student } = await db
    .from('students')
    .select('id, school_id, first_name, last_name, class_id')
    .eq('user_id', user.id)
    .maybeSingle();

  if (!student) {
    return (
      <div className="mx-auto max-w-4xl rounded-xl border border-[#DCE4ED] bg-white p-8">
        <h1 className="text-xl font-bold text-[#10243A]">Emploi du temps</h1>
        <p className="mt-2 text-sm text-slate-500">Aucun dossier élève lié à ce compte.</p>
      </div>
    );
  }

  const { data: slots } = await db
    .from('timetable_slots')
    .select('id, day_of_week, start_time, end_time, subject_id, teacher_user_id, room_id')
    .eq('school_id', student.school_id)
    .eq('class_id', student.class_id)
    .order('day_of_week', { ascending: true })
    .order('start_time', { ascending: true });

  const dayNames = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">Emploi du temps — {student.first_name} {student.last_name}</h1>
      </header>
      {(slots ?? []).length === 0 && <p className="text-sm text-slate-400">Aucun créneau défini.</p>}
      <div className="grid gap-4">
        {(slots ?? []).map((s) => (
          <div key={s.id} className="rounded-xl border border-[#DCE4ED] bg-white p-4 text-sm">
            <span className="font-semibold text-[#10243A]">{dayNames[(s.day_of_week ?? 1) - 1]}</span>
            {' — '}
            <span>{s.start_time} → {s.end_time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}