'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

export interface GroupPolicyRow {
  groupCode: string;
  groupName: string;
  key: string;
  value: string;
  schoolCount: number;
}

export interface GroupOverrideRow {
  id: string;
  schoolId: string;
  schoolName: string;
  policyKey: string;
  status: string;
  customValue: string | null;
  reason: string | null;
  effectiveFrom: string | null;
  effectiveTo: string | null;
}

export function GroupPoliciesClient({
  policies,
  overrides,
  schoolCount,
}: {
  policies: GroupPolicyRow[];
  overrides: GroupOverrideRow[];
  schoolCount: number;
}) {
  const [filter, setFilter] = React.useState('');

  const filtered = policies.filter((p) => {
    const q = filter.toLowerCase();
    return (
      p.groupCode.toLowerCase().includes(q) ||
      p.groupName.toLowerCase().includes(q) ||
      p.key.toLowerCase().includes(q) ||
      p.value.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Politiques partagées ({schoolCount} établissement(s))</CardTitle>
          <Badge variant="outline">{policies.length} règle(s)</Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="Filtrer par groupe ou clé..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="max-w-xs"
          />
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Groupe</TableHead>
                  <TableHead>Clé politique</TableHead>
                  <TableHead>Valeur / Règle</TableHead>
                  <TableHead>Établissements</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((p) => (
                  <TableRow key={`${p.groupCode}-${p.key}`}>
                    <TableCell>
                      <Badge variant="outline">{p.groupCode}</Badge>{' '}
                      <span className="text-xs text-slate-600">{p.groupName}</span>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{p.key}</TableCell>
                    <TableCell className="text-sm text-slate-700">{p.value}</TableCell>
                    <TableCell>{p.schoolCount}</TableCell>
                  </TableRow>
                ))}
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="py-6 text-center text-sm text-slate-400">
                      Aucune politique partagée définie dans <code>school_groups.shared_policies</code>.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Dérogations &amp; Autonomie locale</CardTitle>
          <Badge variant="outline">{overrides.length} dérogation(s)</Badge>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Établissement</TableHead>
                  <TableHead>Clé</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Valeur locale</TableHead>
                  <TableHead>Motif &amp; Validité</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {overrides.map((o) => (
                  <TableRow key={o.id}>
                    <TableCell className="font-medium">{o.schoolName}</TableCell>
                    <TableCell className="font-mono text-xs">{o.policyKey}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{o.status}</Badge>
                    </TableCell>
                    <TableCell className="text-sm">{o.customValue ?? '—'}</TableCell>
                    <TableCell className="text-xs text-slate-500">
                      {o.reason ?? '—'}
                      {(o.effectiveFrom || o.effectiveTo) && (
                        <span>
                          {' '}
                          ({o.effectiveFrom ?? '…'} → {o.effectiveTo ?? '…'})
                        </span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
                {overrides.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="py-6 text-center text-sm text-slate-400">
                      Aucune dérogation locale enregistrée.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
