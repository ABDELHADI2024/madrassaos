import Link from 'next/link';
import { getTeacherPortalContext } from '../lib';

const days = ['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'];

export default async function TeacherTimetablePage({searchParams}: {
  searchParams: Promise<{school?: string; year?: string; search?: string}>;
}) {
  const q = await searchParams;
  const ctx = await getTeacherPortalContext(q.school, q.year);
  if (!ctx.authorized || !ctx.school || (q.school && q.school !== ctx.school.id)) {
    return <main className="p-6">Accès à cet emploi du temps refusé.</main>;
  }
  if (!ctx.activeYear) return <main className="p-6">Aucune année scolaire disponible.</main>;
  const params = new URLSearchParams({school:ctx.school.id, year:ctx.activeYear.id});
  const classes = new Map(ctx.assignedClasses.map(c=>[c.id,c.name]));
  const subjects = new Map(ctx.assignedSubjects.map(s=>[s.id,s.name]));
  const search = q.search?.trim().toLocaleLowerCase('fr') ?? '';
  const sessions = ctx.slots.map(slot=>({
    id:slot.id,
    day:days[slot.day_of_week-1] ?? 'Jour '+slot.day_of_week,
    time:slot.start_time.slice(0,5)+' – '+slot.end_time.slice(0,5),
    name:classes.get(slot.class_id) ?? 'Classe sans libellé',
    subject:subjects.get(slot.subject_id) ?? 'Matière sans libellé',
    room:(slot.room_id && ctx.roomNames.get(slot.room_id)) || 'Salle non précisée',
  })).filter(s=>[s.day,s.name,s.subject,s.room].some(v=>v.toLocaleLowerCase('fr').includes(search)));
  return <main className="mx-auto max-w-4xl space-y-5 p-5">
    <Link href={'/portal/teacher?'+params} className="text-teal-700 underline">Retour au portail enseignant</Link>
    <h1 className="text-2xl font-bold">Mon emploi du temps</h1>
    <form className="flex flex-wrap items-end gap-3">
      <input type="hidden" name="school" value={ctx.school.id}/>
      <input type="hidden" name="year" value={ctx.activeYear.id}/>
      <label className="grid gap-1">Jour, classe, matière ou salle
        <input className="rounded border p-2" name="search" type="search" defaultValue={q.search}/>
      </label>
      <button className="rounded bg-teal-700 p-2 text-white">Filtrer</button>
      <Link href={'/portal/teacher/timetable?'+params} className="p-2 underline">Tout afficher</Link>
    </form>
    {ctx.timetableError ? <p role="alert">Impossible de charger les séances.</p> :
      !sessions.length ? <p>{search ? 'Aucune séance ne correspond à cette recherche.' : 'Aucune séance planifiée.'}</p> :
      <ul className="divide-y rounded-xl border bg-white">{sessions.map(s=>
        <li key={s.id} className="grid gap-1 p-4 sm:grid-cols-3">
          <strong>{s.day} · {s.time}</strong><span>{s.name} · {s.subject}</span><span>{s.room}</span>
        </li>)}</ul>}
  </main>;
}
