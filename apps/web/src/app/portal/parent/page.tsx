import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatMoneyCents } from '@sms-pro/ui';

export default function ParentPortalPage() {
  const children = [
    { name: 'Youssef Alami', className: '6A', school: 'École Al Madina', avgT1: '16.25 / 20', balanceCents: 0 },
    { name: 'Sara Alami', className: '3B', school: 'École Al Madina', avgT1: '15.50 / 20', balanceCents: 75000 },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Portail Parents &amp; Familles (M14)</h1>
        <p className="text-sm text-slate-500">
          Étanchéité familiale stricte via RLS (`is_parent_of_student`). Seuls les bulletins publiés et visés sont visibles.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {children.map((c) => (
          <Card key={c.name}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="outline">{c.className}</Badge>
                <Badge variant={c.balanceCents === 0 ? 'success' : 'warning'}>
                  {c.balanceCents === 0 ? 'À jour' : `Solde : ${formatMoneyCents(c.balanceCents)}`}
                </Badge>
              </div>
              <CardTitle className="mt-2">{c.name}</CardTitle>
              <CardDescription>{c.school}</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-slate-700">
              Moyenne publiée T1 : <strong>{c.avgT1}</strong>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
