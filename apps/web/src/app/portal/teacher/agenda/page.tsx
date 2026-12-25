import Link from 'next/link';
import { getTeacherPortalContext } from '../lib';

export const dynamic = 'force-dynamic';

const DAY_NAMES = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

/** SF003-L11 : agenda hebdomadaire de l'enseignant (ses créneaux affectés). */
export default async function TeacherAgendaPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string }>;
}) {
  const q = await searchParams;
  const ctx = await getTeacherPortalContext(q.school, q.year);
  if (!ctx.school) return <main className="p-6 text-sm text-slate-600">Aucun établissement accessible.</main>;
  if (!ctx.authorized) return <main className="mx-auto max-w-4xl p-6"><div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">Accès refusé : rôle Enseignant ou Direction requis.</div></main>;

  const byDay = new Map<number, typeof ctx.slots>();
  for (const s of ctx.slots) {
    if (!byDay.has(s.day_of_week)) byDay.set(s.day_of_week, []);
    byDay.get(s.day_of_week)!.push(s);
  }

  return (
    <div className="mx-auto max-w-6xl space-y-4 p-4 md:p-6">
      <header>
        <p className="text-sm font-semibold text-teal-700">MadrassaOS · Portail Enseignant (COM-TPO)</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">Mon agenda</h1>
        <Link href={`/portal/teacher?school=${ctx.school.id}${ctx.activeYear ? "&year="+ctx.activeYear.id : ""}`} className="text-sm text-teal-700 underline">← Tableau de bord enseignant</Link>
      </header>
      <section className="grid gap-4 md:grid-cols-2">
        {[...byDay.entries()].sort((a, b) => a[0] - b[0]).map(([day, slots]) => (
          <div key={day} className="rounded-xl border bg-white p-5">
            <h2 className="font-semibold">{DAY_NAMES[day - 1] ?? `Jour ${day}`}</h2>
            <ul className="mt-2 divide-y text-sm">
              {slots.map((s) => (
                <li key={s.id} className="flex justify-between py-2">
                  <span>{String(s.start_time).slice(0, 5)} → {String(s.end_time).slice(0, 5)}</span>
                  <span className="text-slate-600">{ctx.assignedClasses.find((c) => c.id === s.class_id)?.name ?? 'Classe'} · {ctx.assignedSubjects.find((x) => x.id === s.subject_id)?.name ?? 'Matière'}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {ctx.timetableError ? <p role="alert">Impossible de charger les séances.</p> : !ctx.activeYear ? <p>Aucune année scolaire disponible.</p> : byDay.size === 0 && <p className="text-sm text-slate-500">Aucun créneau dans votre agenda.</p>}
      </section>
    </div>
  );
}
