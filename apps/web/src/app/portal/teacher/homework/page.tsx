import { requireSchoolContext } from '@/lib/school-context';

export const dynamic = 'force-dynamic';

export default async function TeacherHomeworkPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string }>;
}) {
  const q = await searchParams;
  const { db, user } = await requireSchoolContext(q.school, undefined, 'read');

  const { data: assignments } = await db
    .from('homework_assignments')
    .select('id, title, instructions, due_at, class_id')
    .eq('teacher_user_id', user.id)
    .order('due_at', { ascending: false })
    .limit(20);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">Devoirs — Enseignant</h1>
      </header>
      {(assignments ?? []).length === 0 && <p className="text-sm text-slate-400">Aucun devoir assigné.</p>}
      <div className="grid gap-4">
        {(assignments ?? []).map((a) => (
          <div key={a.id} className="rounded-xl border border-[#DCE4ED] bg-white p-4 text-sm">
            <p className="font-semibold text-[#10243A]">{a.title}</p>
            <p className="text-xs text-slate-500">{a.instructions}</p>
            <p className="text-xs text-slate-400">Échéance : {a.due_at ?? '—'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}