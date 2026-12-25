import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { Clock, Search, Calendar, User } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function TeacherTimetablePage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await createSupabaseServerClient();
  const {
    data: { user },
    error: authError,
  } = await ctx.auth.getUser();

  if (!user || authError) {
    return redirect('/auth/login');
  }

  const search = (q.search ?? '').trim();

  let query = ctx
    .from('timetable_slots')
    .select('id, day_of_week, start_time, end_time, class_id, subject_id, room, academic_year_id, teacher_user_id, classes(name, level_name), subjects(name, code)')
    .eq('teacher_user_id', user.id)
    .order('day_of_week', { ascending: true })
    .order('start_time', { ascending: true });

  if (search) {
    query = query.ilike('classes.name', `%${search}%`).or(`subjects.name.ilike.%${search}%`);
  }

  const { data: slots, error } = await query;

  if (error) {
    return (
      <div className="mx-auto max-w-4xl rounded-xl border border-[#DCE4ED] bg-white p-8 text-center">
        <h1 className="text-xl font-bold text-[#10243A]">Erreur de chargement</h1>
        <p className="mt-2 text-sm text-slate-500">{error.message}</p>
        <Link href="/portal/teacher" className="text-sm text-teal-700 underline">
          ← Retour au tableau de bord enseignant
        </Link>
      </div>
    );
  }

  const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];

  const slotsByDay: Record<string, any[]> = {};
  (slots ?? []).forEach((s: any) => {
    const bucket = (slotsByDay[s.day_of_week] ??= []);
    bucket.push(s);
  });

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Espace Enseignant</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Mon emploi du temps</h1>
          <p className="mt-1 text-sm text-slate-500">
            Consultez vos cours et séances par jour de la semaine.
          </p>
        </div>
        <Link
          href="/portal/teacher/timetable"
          className="inline-flex items-center gap-2 rounded-md border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-700 hover:bg-teal-100"
        >
          <Calendar className="w-4 h-4" /> Nouvelle séance
        </Link>
      </header>

      {q.saved && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Séance enregistrée avec succès.
        </p>
      )}
      {q.error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {q.error}
        </p>
      )}

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs font-semibold text-slate-500">
                <th className="px-5 py-3">Jour</th>
                <th className="px-5 py-3">Classe</th>
                <th className="px-5 py-3">Matière</th>
                <th className="px-5 py-3">Horaire</th>
                <th className="px-5 py-3">Salle</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {days.map((day) => {
                const daySlots = slotsByDay[day] || [];
                return (
                  <tr key={day}>
                    <td className="px-5 py-3 font-medium text-slate-700">{day}</td>
                    <td className="px-5 py-3">
                      {daySlots.length === 0 ? (
                        <span className="text-slate-400 italic">—</span>
                      ) : (
                        daySlots.map((s, i) => (
                          <div key={i} className="mb-2">
                            <Link
                              href={`/school/academics/classes/${s.class_id}`}
                              className="text-sm font-medium text-slate-900 hover:text-teal-600"
                            >
                              {s.classes?.name}
                            </Link>
                            <p className="text-xs text-slate-500">{s.subjects?.name}</p>
                          </div>
                        ))
                      )}
                    </td>
                    <td className="px-5 py-3">
                      {daySlots.map((s, i) => (
                        <div key={i} className="mb-2 text-sm text-slate-600">
                          {s.subjects?.name}
                        </div>
                      ))}
                    </td>
                    <td className="px-5 py-3">
                      {daySlots.map((s, i) => (
                        <div key={i} className="mb-2 text-sm text-slate-600">
                          {new Date(`1970-01-01T${s.start_time}`).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })} —{' '}
                          {new Date(`1970-01-01T${s.end_time}`).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      ))}
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {daySlots.map((s, i) => (
                        <div key={i}>{s.room || '—'}</div>
                      ))}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Link
                        href={`/portal/teacher/timetable/${daySlots[0]?.id ?? ''}`}
                        className="rounded-md border border-teal-200 px-3 py-1 text-xs text-teal-700 hover:bg-teal-50"
                      >
                        Voir
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
