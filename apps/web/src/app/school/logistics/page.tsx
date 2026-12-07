import { requireSchoolContext } from '@/lib/school-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const dynamic = 'force-dynamic';

export default async function LogisticsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string }>;
}) {
  const q = await searchParams;
  const { db, school } = await requireSchoolContext(q.school, undefined, 'read');
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  const enabled = (school.enabled_modules ?? []) as string[];
  const isEnabled = (code: string) => enabled.includes(code);

  const services = [
    { code: 'M07', title: 'Transport scolaire', detail: 'Circuits, véhicules, inscriptions et pointage', badge: isEnabled('M07') ? 'Actif' : 'Désactivé' },
    { code: 'M08', title: 'Cantine & Menus', detail: 'Menus hebdomadaires, réservations et consommation', badge: isEnabled('M08') ? 'Actif' : 'Désactivé' },
    { code: 'M09', title: 'Bibliothèque & CDI', detail: 'Catalogue, prêts et retours d\'ouvrages', badge: isEnabled('M09') ? 'Actif' : 'Désactivé' },
    { code: 'M10', title: 'Activités & garderie', detail: 'Activités périscolaires et inscriptions élèves', badge: isEnabled('M10') ? 'Actif' : 'Désactivé' },
    { code: 'M12', title: 'Ressources Humaines', detail: 'Dossiers du personnel, contrats, congés et paie', badge: isEnabled('M12') ? 'Actif' : 'Désactivé' },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Services, Logistique &amp; Ressources Humaines</h1>
        <p className="text-sm text-slate-500">
          Transport, Cantine, Bibliothèque, Activités, Installations, Infirmerie et Dossiers RH soumis aux activations commerciales M07–M12.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <Card key={s.code}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{s.title}</CardTitle>
                <Badge variant={isEnabled(s.code) ? 'success' : 'secondary'}>{s.badge}</Badge>
              </div>
              <CardDescription>{s.detail}</CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-slate-500">
              {isEnabled(s.code) ? 'Accès autorisé — contrôles RBAC et RLS appliqués.' : 'Module non activé pour cet établissement.'}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
