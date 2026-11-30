import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function TeacherPortalPage() {
  const assignments = [
    { className: '6A', subject: 'Mathématiques', students: 28, homeworkDue: 2 },
    { className: '5B', subject: 'Mathématiques', students: 26, homeworkDue: 1 },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Portail Enseignant (COM-TPO)</h1>
        <p className="text-sm text-slate-500">
          Accès borné aux classes et matières affectées (`class_assignments` / `subject_assignments`).
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {assignments.map((a) => (
          <Card key={a.className}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{a.className} — {a.subject}</CardTitle>
                <Badge variant="outline">{a.students} élèves</Badge>
              </div>
              <CardDescription>{a.homeworkDue} devoir(s) à corriger</CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-slate-600">
              Actions autorisées : Appel du jour, Cahier de texte &amp; Devoirs, Saisie des notes C05.
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
