import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function GroupPage() {
  const schools = [
    { code: 'S001', name: 'École Al Madina — Casablanca', students: 420, attendanceRate: '96.4%', status: 'active' },
    { code: 'S002', name: 'Lycée Horizon — Rabat', students: 315, attendanceRate: '94.8%', status: 'active' },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Gouvernance de Groupe Scolaire (G001)</h1>
        <p className="text-sm text-slate-500">
          Consolidation des indicateurs et politiques communes. Les dossiers élèves restent strictement cloisonnés par établissement.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {schools.map((s) => (
          <Card key={s.code}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="outline">{s.code}</Badge>
                <Badge variant="success">{s.status}</Badge>
              </div>
              <CardTitle className="mt-2">{s.name}</CardTitle>
              <CardDescription>Autonomie locale &amp; organigramme indépendant</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between text-sm">
              <span>Effectif : <strong>{s.students} élèves</strong></span>
              <span>Assiduité : <strong>{s.attendanceRate}</strong></span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
