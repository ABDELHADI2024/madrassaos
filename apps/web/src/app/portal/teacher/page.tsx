import { requireSchoolContext } from '@/lib/school-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const dynamic = 'force-dynamic';

export default async function TeacherPortalPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string }>;
}) {
  const q = await searchParams;
  const { db, user } = await requireSchoolContext(q.school, undefined, 'read');

  const { data: slots } = await db
    .from('timetable_slots')
    .select('id, class_id, subject_id, day_of_week')
    .eq('teacher_user_id', user.id);

  const classSet = new Set((slots ?? []).map((s) => s.class_id));
  const classes = Array.from(classSet);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Portail Enseignant (COM-TPO)</h1>
        <p className="text-sm text-slate-500">
          Accès borné aux classes et matières affectées. Classes assignées : {classes.length}.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {classes.map((cls) => (
          <Card key={cls}>
            <CardHeader>
              <CardTitle>Classe {cls}</CardTitle>
              <CardDescription>
                {(slots ?? []).filter((s) => s.class_id === cls).length} créneau(x)
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-slate-600">
              Actions : Appel, Devoirs, Notes.
            </CardContent>
          </Card>
        ))}
        {classes.length === 0 && (
          <p className="text-sm text-slate-400">Aucune classe assignée.</p>
        )}
      </div>
    </div>
  );
}