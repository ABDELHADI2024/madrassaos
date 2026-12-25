import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { getTeacherPortalContext } from './lib';

export const dynamic = 'force-dynamic';

const DAY_NAMES = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

export default async function TeacherPortalPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string }>;
}) {
  const q = await searchParams;
  const ctx = await getTeacherPortalContext(q.school, q.year);

  if (!ctx.school) {
    return <main className="p-6 text-sm text-slate-600">Aucun établissement accessible.</main>;
  }

  if (!ctx.authorized) {
    return (
      <main className="mx-auto max-w-4xl p-6">
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Accès refusé : rôle Enseignant ou Direction requis pour accéder au portail enseignant.
        </div>
      </main>
    );
  }

  const schoolId = ctx.school.id;
  const yearId = ctx.activeYear?.id;
  const qs = `school=${schoolId}${yearId ? `&year=${yearId}` : ''}`;
  const subjectMap = new Map(ctx.assignedSubjects.map((s) => [s.id, s.name]));
  const classMap = new Map(ctx.assignedClasses.map((c) => [c.id, c.name]));

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Portail Enseignant (COM-TPO)</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">
            Mes classes & activités ({ctx.assignedClasses.length})
          </h1>
          <p className="text-sm text-slate-500">
            Périmètre borné aux classes et matières affectées · {ctx.school.commercial_name ?? ctx.school.name}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={`/portal/teacher/attendance?${qs}`} className="rounded-lg border bg-white px-3 py-2 text-sm hover:bg-slate-50">
            Appel & Présences
          </Link>
          <Link href={`/portal/teacher/homework?${qs}`} className="rounded-lg border bg-white px-3 py-2 text-sm hover:bg-slate-50">
            Cahier de texte & Devoirs
          </Link>
          <Link href={`/portal/teacher/grades?${qs}`} className="rounded-lg border bg-white px-3 py-2 text-sm hover:bg-slate-50">
            Notes & Évaluations
          </Link>
          <Link href={`/portal/teacher/messages?${qs}`} className="rounded-lg border bg-white px-3 py-2 text-sm hover:bg-slate-50">
            Messagerie
          </Link>
          <Link href={`/portal/teacher/resources?${qs}`} className="rounded-lg border bg-white px-3 py-2 text-sm hover:bg-slate-50">
            Cours &amp; ressources
          </Link>
          <Link href={`/portal/teacher/documents?${qs}`} className="rounded-lg border bg-white px-3 py-2 text-sm">Mes documents</Link>
          <Link href={`/portal/teacher/profile?${qs}`} className="rounded-lg border bg-white px-3 py-2 text-sm">Mon profil</Link>
          <Link href={`/portal/teacher/agenda?${qs}`} className="rounded-lg border bg-white px-3 py-2 text-sm hover:bg-slate-50">
            Agenda
          </Link>
        </div>
      </header>

      <nav className="flex flex-wrap gap-2">
        {ctx.schools.map((s) => (
          <Link
            key={s.id}
            href={`?school=${s.id}`}
            className={`rounded-lg border px-4 py-2 text-sm ${s.id === schoolId ? 'border-teal-700 bg-teal-700 text-white' : 'bg-white'}`}
          >
            {s.commercial_name ?? s.name}
          </Link>
        ))}
      </nav>

      <div className="flex flex-wrap gap-2">
        {ctx.years.map((y) => (
          <Link
            key={y.id}
            href={`?school=${schoolId}&year=${y.id}`}
            className={`rounded border px-3 py-1.5 text-sm ${y.id === yearId ? 'border-teal-600 bg-teal-50 text-teal-800' : 'bg-white'}`}
          >
            {y.label ?? y.name}
          </Link>
        ))}
      </div>

      <section className="grid gap-4 md:grid-cols-2">
        {ctx.assignedClasses.map((cls) => {
          const classSlots = ctx.slots.filter((s) => s.class_id === cls.id);
          const subjectIds = Array.from(ctx.scope.subjectIdsByClass.get(cls.id) ?? []);
          const isHomeroom = ctx.scope.homeroomClassIds.has(cls.id);
          return (
            <Card key={cls.id}>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle>{cls.name}</CardTitle>
                  {isHomeroom && <Badge variant="secondary">Professeur principal</Badge>}
                </div>
                <CardDescription>
                  {cls.level_name ? `${cls.level_name} · ` : ''}
                  {classSlots.length} créneau(x) hebdomadaire(s)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-xs text-slate-600">
                <div>
                  <span className="font-medium text-slate-800">Matières : </span>
                  {subjectIds.length > 0
                    ? subjectIds.map((sid) => subjectMap.get(sid) ?? sid).join(', ')
                    : 'Toutes matières (titulaire / direction)'}
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link href={`/portal/teacher/attendance?${qs}&class=${cls.id}`} className="font-medium text-teal-700 underline">
                    Faire l’appel →
                  </Link>
                  <Link href={`/portal/teacher/homework?${qs}&class=${cls.id}`} className="font-medium text-teal-700 underline">
                    Devoirs →
                  </Link>
                  <Link href={`/portal/teacher/grades?${qs}&class=${cls.id}`} className="font-medium text-teal-700 underline">
                    Saisir notes →
                  </Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
        {ctx.assignedClasses.length === 0 && (
          <p className="text-sm text-slate-500">Aucune classe affectée dans cet établissement.</p>
        )}
      </section>

      <section className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold text-slate-900">Mon emploi du temps personnel</h2>
        <Link className="text-sm text-teal-700 underline" href={`/portal/teacher/timetable?${qs}`}>Consulter et filtrer les séances</Link>
        {ctx.timetableError ? <p role="alert">Chargement des séances impossible.</p> : !ctx.activeYear ? <p>Aucune année scolaire disponible.</p> : ctx.slots.length === 0 ? (
          <p className="text-sm text-slate-500">Aucun créneau planifié.</p>
        ) : (
          <div className="divide-y">
            {ctx.slots.map((slot) => (
              <div key={slot.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
                <div>
                  <span className="font-semibold text-slate-900">{DAY_NAMES[(slot.day_of_week ?? 1) - 1] ?? `Jour ${slot.day_of_week}`}</span>
                  <span className="ms-2 text-slate-600">{slot.start_time} → {slot.end_time}</span>
                </div>
                <div className="text-xs text-slate-600">
                  <span className="font-medium text-slate-800">{classMap.get(slot.class_id) ?? 'Classe'}</span>
                  {' · '}
                  <span>{subjectMap.get(slot.subject_id) ?? 'Matière'}</span>
                  {slot.room_id && ctx.roomNames.get(slot.room_id) ? ` · Salle ${ctx.roomNames.get(slot.room_id)}` : ''}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}



