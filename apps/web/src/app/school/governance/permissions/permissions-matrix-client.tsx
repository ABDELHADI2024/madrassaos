'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Shield, Key, UserCheck } from 'lucide-react';
import { PERMISSION_CATALOG } from '@sms-pro/domain';

export interface RolePermissionView {
  id: string;
  code: string;
  label: string;
  isSensitive: boolean;
  permissions: string[];
}

export function PermissionsMatrixClient({
  schoolName,
  roles,
  source,
}: {
  schoolName: string;
  roles: RolePermissionView[];
  source: 'database' | 'canonical_fallback';
}) {
  const [permFilter, setPermFilter] = React.useState('');
  const [permCategoryFilter, setPermCategoryFilter] = React.useState('all');

  const categories = ['all', ...Array.from(new Set(PERMISSION_CATALOG.map((p) => p.category)))];

  const filteredPermissions = PERMISSION_CATALOG.filter((p) => {
    const q = permFilter.toLowerCase();
    const matchesSearch =
      p.code.toLowerCase().includes(q) ||
      p.label.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q);
    const matchesCategory = permCategoryFilter === 'all' || p.category === permCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  const rolesForPermission = (permCode: string) =>
    roles.filter((r) => r.permissions.includes('*') || r.permissions.includes(permCode));

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Catalogue des permissions · {schoolName}</h1>
          <p className="text-sm text-slate-500">
            Référentiel des permissions granulaires par catégorie et rôle ({roles.length} rôles)
          </p>
        </div>
        <Badge variant="outline">
          {source === 'database' ? 'Matrice SQL active' : 'Matrice canonique (migration SQL en attente)'}
        </Badge>
      </div>

      <Tabs defaultValue="catalog" className="space-y-4">
        <TabsList>
          <TabsTrigger value="catalog">
            <Key className="mr-2 h-4 w-4" /> Catalogue permissions ({PERMISSION_CATALOG.length})
          </TabsTrigger>
          <TabsTrigger value="matrix">
            <Shield className="mr-2 h-4 w-4" /> Matrice rôles × permissions
          </TabsTrigger>
        </TabsList>

        <TabsContent value="catalog">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Référentiel des permissions</CardTitle>
              <Badge variant="outline" className="text-xs">
                {PERMISSION_CATALOG.length} permissions système
              </Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Input
                  placeholder="Rechercher code, nom, description..."
                  value={permFilter}
                  onChange={(e) => setPermFilter(e.target.value)}
                  className="max-w-xs"
                />
                <Select value={permCategoryFilter} onValueChange={setPermCategoryFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c === 'all' ? 'Toutes catégories' : c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Code</TableHead>
                      <TableHead>Nom</TableHead>
                      <TableHead>Catégorie</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Rôles autorisés</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPermissions.map((p) => {
                      const allowedRoles = rolesForPermission(p.code);
                      return (
                        <TableRow key={p.code}>
                          <TableCell className="font-mono text-xs">{p.code}</TableCell>
                          <TableCell className="font-medium">{p.label}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{p.category}</Badge>
                          </TableCell>
                          <TableCell className="max-w-xs truncate text-sm text-slate-500">{p.description}</TableCell>
                          <TableCell>
                            <div className="flex flex-wrap gap-1">
                              {allowedRoles.map((r) => (
                                <Badge key={r.id} variant="outline" className="text-xs">
                                  {r.code}
                                </Badge>
                              ))}
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="matrix">
          <Card>
            <CardHeader>
              <CardTitle>Matrice d’autorisation Rôles × Permissions</CardTitle>
              <CardDescription>Vue croisée pour audit et séparation des tâches</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-500">
                      <th className="sticky left-0 z-10 bg-white px-3 py-2 font-medium">Permission</th>
                      <th className="px-3 py-2">Catégorie</th>
                      {roles.map((r) => (
                        <th key={r.id} className="min-w-[100px] px-3 py-2 text-center">
                          <div className="font-medium">{r.label}</div>
                          <div className="font-mono text-[10px] lowercase text-slate-400">{r.code}</div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {PERMISSION_CATALOG.map((p) => (
                      <tr key={p.code} className="hover:bg-slate-50">
                        <td className="sticky left-0 z-10 bg-white px-3 py-2 font-mono text-xs">{p.code}</td>
                        <td className="px-3 py-2 text-slate-500">
                          <Badge variant="outline" className="text-xs">
                            {p.category}
                          </Badge>
                        </td>
                        {roles.map((r) => {
                          const granted = r.permissions.includes('*') || r.permissions.includes(p.code);
                          return (
                            <td key={r.id} className="px-3 py-2 text-center">
                              {granted ? (
                                <UserCheck className="mx-auto h-5 w-5 text-green-600" aria-label="Accordée" />
                              ) : (
                                <span className="text-slate-300">—</span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
