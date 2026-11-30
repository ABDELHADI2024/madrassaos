import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function AdmissionsPage() {
  const candidates = [
    { id: 'ADM-2026-01', name: 'Adam El Fassi', level: '6ème Année Primaire', guardian: 'Nadia El Fassi', status: 'admitted', docs: '4/4 vérifiées' },
    { id: 'ADM-2026-02', name: 'Lina Chraibi', level: '1ère Année Collège', guardian: 'Karim Chraibi', status: 'reviewing', docs: '3/4 en attente' },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admissions, Élèves &amp; Responsables Légaux</h1>
        <p className="text-sm text-slate-500">
          Règle C06-1 : dossier élève permanent distinct de l&apos;inscription annuelle ; candidature admise avant inscription.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Dossiers de candidature (Rentrée 2026-2027)</CardTitle>
          <CardDescription>Contrôle des pièces justificatives et rattachement multi-responsables</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-2">Réf.</th>
                  <th className="py-2">Candidat</th>
                  <th className="py-2">Niveau visé</th>
                  <th className="py-2">Responsable légal</th>
                  <th className="py-2">Pièces</th>
                  <th className="py-2">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {candidates.map((c) => (
                  <tr key={c.id}>
                    <td className="py-2.5 font-mono text-xs">{c.id}</td>
                    <td className="py-2.5 font-semibold">{c.name}</td>
                    <td className="py-2.5">{c.level}</td>
                    <td className="py-2.5">{c.guardian}</td>
                    <td className="py-2.5">{c.docs}</td>
                    <td className="py-2.5">
                      <Badge variant={c.status === 'admitted' ? 'success' : 'warning'}>{c.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
