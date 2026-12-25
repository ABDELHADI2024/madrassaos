'use client';

import * as React from 'react';
import type { StableRole } from '@sms-pro/types';
import { renameRoleSafely, validateSeparationOfDuties } from '@sms-pro/domain';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function GovernancePage() {
  const [roles, setRoles] = React.useState<StableRole[]>([
    { id: 'role-dg', schoolId: 'sch-1', code: 'director_general', name: 'Directeur Général', origin: 'system_dg', route: '/school/dashboard', isSystem: true, isActive: true, revision: 1 },
    { id: 'role-acc', schoolId: 'sch-1', code: 'accountant', name: 'Comptable', origin: 'system_accountant', route: '/school/finance', isSystem: true, isActive: true, revision: 1 },
  ]);
  const [newName, setNewName] = React.useState('');
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const handleRenameAccountant = () => {
    try {
      const target = roles.find((r) => r.id === 'role-acc')!;
      const updated = renameRoleSafely(target, newName, roles, target.revision);
      setRoles((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
      setNewName('');
      setFeedback(`Fonction renommée en "${updated.name}" (id=${updated.id}, origin=${updated.origin}, route=${updated.route} préservés, rev=${updated.revision}).`);
    } catch (err) {
      setFeedback(`Rejeté : ${(err as Error).message}`);
    }
  };

  const sodDemo = validateSeparationOfDuties(
    { requestedBy: 'cashier-1', approvedBy: 'owner-1', executedBy: 'accountant-1' },
    true
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Gouvernance, Fonctions Stables &amp; Validations</h1>
        <p className="text-sm text-slate-500">
          Règle C01 : renommer une fonction conserve son identifiant, son origine, sa route et ses permissions.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Registre des fonctions (C01) — Test de renommage sécurisé</CardTitle>
          <CardDescription>Contrôle de révision optimiste (`expectedRevision`) et unicité par établissement.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Nouveau nom pour Comptable (ex: Trésorier)"
              className="max-w-xs"
            />
            <Button onClick={handleRenameAccountant}>Renommer la fonction</Button>
          </div>
          {feedback && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs font-medium text-slate-800">
              {feedback}
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-2">Nom affiché</th>
                  <th className="py-2">Origine immuable</th>
                  <th className="py-2">Route</th>
                  <th className="py-2">Révision</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {roles.map((r) => (
                  <tr key={r.id}>
                    <td className="py-2.5 font-semibold text-slate-900">{r.name}</td>
                    <td className="py-2.5 font-mono text-xs text-slate-600">{r.origin}</td>
                    <td className="py-2.5 font-mono text-xs text-slate-600">{r.route}</td>
                    <td className="py-2.5"><Badge variant="outline">v{r.revision}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Séparation des tâches (FIN-PAY-05 · 3 acteurs distincts)</CardTitle>
          <CardDescription>Demandeur ≠ Approbateur ≠ Exécutant</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between text-sm">
          <span>Circuit : Caissier → Propriétaire → Comptable</span>
          <Badge variant={sodDemo.valid ? 'success' : 'danger'}>
            {sodDemo.valid ? 'Conforme (3 acteurs distincts)' : sodDemo.reason}
          </Badge>
        </CardContent>
      </Card>
    </div>
  );
}



