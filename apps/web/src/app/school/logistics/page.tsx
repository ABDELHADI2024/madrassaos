import { requireSchoolContext } from '@/lib/school-context';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function LogisticsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string }>;
}) {
  const q = await searchParams;
  const { school } = await requireSchoolContext(q.school, undefined, 'read');
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  const enabled = (school.enabled_modules ?? []) as string[];
  const isEnabled = (code: string) => enabled.includes(code);

  const services = [
    { code: 'M07', href: `/school/logistics/transport?school=${school.id}`, title: 'Transport scolaire', detail: 'Circuits, véhicules, inscriptions et capacité', badge: isEnabled('M07') ? 'Actif' : 'Désactivé', active: isEnabled('M07') },
    { code: 'M08', href: `/school/logistics/canteen?school=${school.id}`, title: 'Cantine & Menus', detail: 'Menus, réservations et consommations', badge: isEnabled('M08') ? 'Actif' : 'Désactivé', active: isEnabled('M08') },
    { code: 'M09', href: `/school/logistics/library?school=${school.id}`, title: 'Bibliothèque & CDI', detail: 'Catalogue, prêts atomiques et retours', badge: isEnabled('M09') ? 'Actif' : 'Désactivé', active: isEnabled('M09') },
    { code: 'M10', href: `/school/logistics/facilities?school=${school.id}`, title: 'Inventaire & Installations', detail: 'Salles, matériel et mouvements de stock', badge: 'Actif', active: true },
    { code: 'INF', href: `/school/logistics/infirmary?school=${school.id}`, title: 'Infirmerie', detail: 'Passages & soins (accès restreint)', badge: 'Actif', active: true },
    { code: 'M12', href: `/school/hr?school=${school.id}`, title: 'Ressources Humaines', detail: 'Dossiers, contrats, congés et paie', badge: isEnabled('M12') ? 'Actif' : 'Désactivé', active: isEnabled('M12') },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Services, Logistique &amp; Ressources Humaines</h1>
        <p className="text-sm text-slate-500">
          Modules conditionnés aux interrupteurs commerciaux (M07–M12) et contrôles RBAC/RLS.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <Card key={s.code}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{s.title}</CardTitle>
                <Badge variant={s.active ? 'success' : 'secondary'}>{s.badge}</Badge>
              </div>
              <CardDescription>{s.detail}</CardDescription>
            </CardHeader>
            <CardContent className="text-xs">
              {s.active ? (
                <Link href={s.href} className="font-semibold text-teal-700 underline">
                  Ouvrir le module →
                </Link>
              ) : (
                <span className="text-slate-400">Module non activé pour cet établissement.</span>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}



