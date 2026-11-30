import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function LogisticsPage() {
  const services = [
    { title: 'Transport scolaire (M07)', detail: '3 circuits actifs · 68/72 places occupées', badge: 'Pointage actif' },
    { title: 'Cantine & Menus (M08)', detail: 'Menu hebdomadaire publié · 142 réservations aujourd’hui', badge: 'Sans doublon' },
    { title: 'Bibliothèque & CDI (M09)', detail: '1 240 ouvrages · 38 prêts en cours', badge: 'Catalogue' },
    { title: 'Ressources Humaines (M12)', detail: '46 collaborateurs actifs · 2 demandes de congés', badge: 'Dossiers RH' },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Services, Logistique &amp; Ressources Humaines</h1>
        <p className="text-sm text-slate-500">
          Transport, Cantine, Bibliothèque, Activités et Dossiers RH soumis aux activations M07–M12.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {services.map((s) => (
          <Card key={s.title}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{s.title}</CardTitle>
                <Badge variant="outline">{s.badge}</Badge>
              </div>
              <CardDescription>{s.detail}</CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-slate-500">
              Isolation multi-tenant et contrôles de capacité appliqués côté base PostgreSQL.
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
