'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Shield, Key, UserCheck, Users, Settings, Search, ChevronDown, ChevronUp } from 'lucide-react';

interface Permission {
  id: string;
  code: string;
  name: string;
  category: string;
  description: string;
  isSystem: boolean;
  roles: string[];
}

interface RolePermission {
  roleId: string;
  roleName: string;
  permissions: string[];
}

const mockPermissions: Permission[] = [
  { id: 'perm-1', code: 'students.read', name: 'Lecture élèves', category: 'Pédagogie', description: 'Accès aux dossiers élèves', isSystem: true, roles: ['director_general', 'director_academic', 'teacher', 'secretary'] },
  { id: 'perm-2', code: 'students.write', name: 'Écriture élèves', category: 'Pédagogie', description: 'Création/modification dossiers élèves', isSystem: true, roles: ['director_academic', 'secretary'] },
  { id: 'perm-3', code: 'grades.read', name: 'Lecture notes', category: 'Pédagogie', description: 'Consultation notes et bulletins', isSystem: true, roles: ['director_general', 'director_academic', 'teacher', 'parent'] },
  { id: 'perm-4', code: 'grades.write', name: 'Saisie notes', category: 'Pédagogie', description: 'Saisie et modification notes', isSystem: true, roles: ['teacher'] },
  { id: 'perm-5', code: 'grades.validate', name: 'Validation notes', category: 'Pédagogie', description: 'Validation officielles des notes', isSystem: true, roles: ['director_academic'] },
  { id: 'perm-6', code: 'finance.read', name: 'Lecture finance', category: 'Finance', description: 'Consultation factures et paiements', isSystem: true, roles: ['director_general', 'accountant', 'owner'] },
  { id: 'perm-7', code: 'finance.write', name: 'Écriture finance', category: 'Finance', description: 'Création factures, encaissements', isSystem: true, roles: ['accountant', 'cashier'] },
  { id: 'perm-8', code: 'finance.approve', name: 'Validation paiements', category: 'Finance', description: 'Approbation dépenses et paiements', isSystem: true, roles: ['owner', 'director_general'] },
  { id: 'perm-9', code: 'hr.read', name: 'Lecture RH', category: 'RH', description: 'Consultation dossiers personnel', isSystem: true, roles: ['director_general', 'hr_manager'] },
  { id: 'perm-10', code: 'hr.write', name: 'Gestion RH', category: 'RH', description: 'Gestion contrats, congés, paie', isSystem: true, roles: ['hr_manager'] },
  { id: 'perm-11', code: 'settings.read', name: 'Lecture paramètres', category: 'Administration', description: 'Consultation configuration école', isSystem: true, roles: ['director_general', 'director_admin'] },
  { id: 'perm-12', code: 'settings.write', name: 'Configuration école', category: 'Administration', description: 'Modification paramètres établissement', isSystem: true, roles: ['director_general'] },
  { id: 'perm-13', code: 'reports.read', name: 'Lecture rapports', category: 'Pilotage', description: 'Accès tableaux de bord et exports', isSystem: true, roles: ['director_general', 'director_academic', 'owner'] },
  { id: 'perm-14', code: 'communication.send', name: 'Envoi messages', category: 'Communication', description: 'Envoi notifications et messages', isSystem: true, roles: ['director_general', 'director_academic', 'teacher'] },
  { id: 'perm-15', code: 'custom.reports', name: 'Rapports personnalisés', category: 'Pilotage', description: 'Création rapports sur mesure', isSystem: false, roles: ['director_general'] },
];

const mockRolePermissions: RolePermission[] = [
  { roleId: 'director_general', roleName: 'Directeur Général', permissions: ['students.read', 'grades.read', 'finance.read', 'hr.read', 'settings.read', 'settings.write', 'reports.read', 'communication.send'] },
  { roleId: 'director_academic', roleName: 'Directeur des Études', permissions: ['students.read', 'students.write', 'grades.read', 'grades.validate', 'reports.read', 'communication.send'] },
  { roleId: 'accountant', roleName: 'Comptable', permissions: ['finance.read', 'finance.write'] },
  { roleId: 'cashier', roleName: 'Caissier', permissions: ['finance.write'] },
  { roleId: 'teacher', roleName: 'Enseignant', permissions: ['students.read', 'grades.read', 'grades.write', 'communication.send'] },
  { roleId: 'secretary', roleName: 'Secrétariat', permissions: ['students.read', 'students.write'] },
  { roleId: 'owner', roleName: 'Propriétaire', permissions: ['finance.read', 'finance.approve', 'reports.read'] },
  { roleId: 'hr_manager', roleName: 'Gestionnaire RH', permissions: ['hr.read', 'hr.write'] },
  { roleId: 'parent', roleName: 'Parent', permissions: ['grades.read'] },
];

export default function GovernancePermissionsPage() {
  const [permFilter, setPermFilter] = React.useState('');
  const [permCategoryFilter, setPermCategoryFilter] = React.useState('all');
  const [expandedRoles, setExpandedRoles] = React.useState<string[]>([]);

  const categories = ['all', 'Pédagogie', 'Finance', 'RH', 'Administration', 'Pilotage', 'Communication'];

  const filteredPermissions = mockPermissions.filter(p => {
    const matchesSearch = p.code.toLowerCase().includes(permFilter.toLowerCase()) ||
      p.name.toLowerCase().includes(permFilter.toLowerCase()) ||
      p.description.toLowerCase().includes(permFilter.toLowerCase());
    const matchesCategory = permCategoryFilter === 'all' || p.category === permCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  const toggleRole = (roleId: string) => {
    setExpandedRoles(prev => prev.includes(roleId) ? prev.filter(r => r !== roleId) : [...prev, roleId]);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Catalogue des permissions</h1>
        <p className="text-sm text-slate-500">Référentiel centralisé des permissions granulaires par catégorie et rôle</p>
      </div>

      <Tabs defaultValue="catalog" className="space-y-4">
        <TabsList>
          <TabsTrigger value="catalog"><Key className="mr-2 h-4 w-4" /> Catalogue permissions ({mockPermissions.length})</TabsTrigger>
          <TabsTrigger value="matrix"><Shield className="mr-2 h-4 w-4" /> Matrice rôles × permissions</TabsTrigger>
        </TabsList>

        <TabsContent value="catalog">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Référentiel des permissions</CardTitle>
              <Badge variant="outline" className="text-xs">{mockPermissions.filter(p => p.isSystem).length} système / {mockPermissions.filter(p => !p.isSystem).length} personnalisées</Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Input placeholder="Rechercher code, nom, description..." value={permFilter} onChange={e => setPermFilter(e.target.value)} className="max-w-xs" />
                <Select value={permCategoryFilter} onValueChange={setPermCategoryFilter}>
                  <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {categories.map(c => <SelectItem key={c} value={c}>{c === 'all' ? 'Toutes catégories' : c}</SelectItem>)}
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
                      <TableHead>Type</TableHead>
                      <TableHead>Rôles autorisés</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPermissions.map(p => (
                      <TableRow key={p.id}>
                        <TableCell className="font-mono text-xs">{p.code}</TableCell>
                        <TableCell className="font-medium">{p.name}</TableCell>
                        <TableCell><Badge variant="outline">{p.category}</Badge></TableCell>
                        <TableCell className="text-slate-500 text-sm max-w-xs truncate">{p.description}</TableCell>
                        <TableCell><Badge variant={p.isSystem ? 'default' : 'secondary'}>{p.isSystem ? 'Système' : 'Personnalisée'}</Badge></TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {p.roles.map(r => (
                              <Badge key={r} variant="outline" className="text-xs">{r}</Badge>
                            ))}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="matrix">
          <Card>
            <CardHeader>
              <CardTitle>Matrice d'autorisation Rôles × Permissions</CardTitle>
              <CardDescription>Vue croisée pour audit séparation des tâches</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-500">
                      <th className="py-2 px-3 sticky left-0 bg-white z-10 font-medium">Permission</th>
                      <th className="py-2 px-3">Catégorie</th>
                      {mockRolePermissions.map(rp => (
                        <th key={rp.roleId} className="py-2 px-3 text-center min-w-[100px]">
                          <div className="font-medium">{rp.roleName}</div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {mockPermissions.map(p => (
                      <tr key={p.id} className="hover:bg-slate-50">
                        <td className="py-2 px-3 font-mono text-xs sticky left-0 bg-white z-10">{p.code}</td>
                        <td className="py-2 px-3 text-slate-500"><Badge variant="outline" className="text-xs">{p.category}</Badge></td>
                        {mockRolePermissions.map(rp => (
                          <td key={rp.roleId} className="py-2 px-3 text-center">
                            {rp.permissions.includes(p.code) ? (
                              <UserCheck className="mx-auto h-5 w-5 text-green-500" aria-label="Accordée" />
                            ) : (
                              <span className="text-slate-300">—</span>
                            )}
                          </td>
                        ))}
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