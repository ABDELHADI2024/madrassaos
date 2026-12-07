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

export function GroupPoliciesClient({
  policies,
  schoolCount,
}: {
  policies: GroupPolicyRow[];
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
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Politiques communes &amp; Autonomie locale</h1>
        <p className="text-sm text-slate-500">
          Référentiel groupe issu de <code className="text-xs">school_groups.shared_policies</code> ({schoolCount}{' '}
          établissement(s) rattaché(s))
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Politiques partagées</CardTitle>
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
    </div>
  );
}
