import { requireSchoolContext } from '@/lib/school-context';

export const dynamic = 'force-dynamic';

export default async function TeacherAttendancePage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string }>;
}) {
  const q = await searchParams;
  const { db, user } = await requireSchoolContext(q.school, undefined, 'read');

  const { data: slots } = await db
    .from('timetable_slots')
    .select('id, class_id, subject_id, day_of_week, start_time, end_time')
    .eq('teacher_user_id', user.id)
    .order('day_of_week', { ascending: true })
    .order('start_time', { ascending: true });

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">Appel — Enseignant</h1>
      </header>
      {(slots ?? []).length === 0 && <p className="text-sm text-slate-400">Aucun créneau assigné.</p>}
      <div className="grid gap-4">
        {(slots ?? []).map((s) => (
          <div key={s.id} className="rounded-xl border border-[#DCE4ED] bg-white p-4 text-sm">
            <p className="font-semibold text-[#10243A]">Classe {s.class_id}</p>
            <p className="text-xs text-slate-500">Jour {s.day_of_week} — {s.start_time} → {s.end_time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}