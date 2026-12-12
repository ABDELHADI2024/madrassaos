import { isFamilyPortalOpen } from '@/lib/family-opening';
import { requireSchoolContext } from '@/lib/school-context';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function StudentTimetablePage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, undefined, 'read');

  if (ctx.school && !(await isFamilyPortalOpen(ctx.db, ctx.school.id))) {
    return <p role="status">Les accès familles de cet établissement sont fermés.</p>;
  }

  const { data: student, error: studentError } = ctx.school ? await ctx.db
    .from('students')
    .select('id, school_id, first_name, last_name, class_id')
    .eq('user_id', ctx.user.id)
    .eq('school_id', ctx.school.id)
    .maybeSingle() : { data: null, error: null };

  if (!student) {
    return (
      <div className="mx-auto max-w-4xl rounded-xl border border-[#DCE4ED] bg-white p-8">
        <h1 className="text-xl font-bold text-[#10243A]">Emploi du temps</h1>
        <p className="mt-2 text-sm text-slate-500">{studentError ? 'Dossier élève temporairement indisponible.' : 'Aucun dossier élève lié à ce compte.'}</p>
      </div>
    );
  }

  const { data: enrollment } = await ctx.db
    .from('enrollments')
    .select('class_id, classes(name)')
    .eq('school_id', student.school_id)
    .eq('student_id', student.id)
    .in('status', ['enrolled', 'active'])
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  const activeClassId = enrollment?.class_id ?? student.class_id;
  const classRaw = enrollment?.classes as unknown as { name: string } | { name: string }[] | null;
  const className = Array.isArray(classRaw) ? classRaw[0]?.name : classRaw?.name;

  const { data: slots } = activeClassId
    ? await ctx.db
        .from('timetable_slots')
        .select('id, day_of_week, start_time, end_time, subjects(name), rooms(name), profiles!timetable_slots_teacher_user_id_fkey(full_name)')
        .eq('school_id', student.school_id)
        .eq('class_id', activeClassId)
        .order('day_of_week', { ascending: true })
        .order('start_time', { ascending: true })
    : { data: [] };

  const dayNames = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[#087F78]">Portail Élève · COM-SPO-01</p>
          <h1 className="text-2xl font-bold text-[#10243A]">
            Emploi du temps — {student.first_name} {student.last_name} {className ? `(${className})` : ''}
          </h1>
        </div>
        <Link href={`/portal/student?school=${student.school_id}`} className="text-sm text-[#087F78] underline">
          ← Retour au portail élève
        </Link>
      </header>

      {(slots ?? []).length === 0 && <p className="text-sm text-slate-400">Aucun créneau défini pour votre classe.</p>}
      <div className="grid gap-3">
        {(slots ?? []).map((s) => {
          const subj = Array.isArray(s.subjects) ? s.subjects[0] : s.subjects;
          const room = Array.isArray(s.rooms) ? s.rooms[0] : s.rooms;
          const teacher = Array.isArray(s.profiles) ? s.profiles[0] : s.profiles;
          return (
            <div key={s.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DCE4ED] bg-white p-4 text-sm">
              <div>
                <span className="font-semibold text-[#10243A]">{dayNames[(s.day_of_week ?? 1) - 1] ?? `Jour ${s.day_of_week}`}</span>
                <span className="ms-2 text-slate-600">{s.start_time} → {s.end_time}</span>
              </div>
              <div className="text-xs text-slate-600">
                <span className="font-semibold text-slate-800">{(subj as { name?: string } | null)?.name ?? 'Matière'}</span>
                {(teacher as { full_name?: string } | null)?.full_name ? ` · ${(teacher as { full_name?: string }).full_name}` : ''}
                {(room as { name?: string } | null)?.name ? ` · Salle ${(room as { name?: string }).name}` : ''}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
