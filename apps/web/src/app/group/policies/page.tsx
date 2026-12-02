'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FileText, Shield, Users, Plus, Edit, Trash2, Search, Filter, Copy, Globe, Building2, CheckCircle } from 'lucide-react';

interface GroupPolicy {
  id: string;
  code: string;
  name: string;
  category: string;
  description: string;
  version: string;
  status: 'draft' | 'active' | 'deprecated';
  applicableSchools: string[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

interface SchoolPolicyOverride {
  id: string;
  policyId: string;
  policyName: string;
  schoolId: string;
  schoolName: string;
  status: 'inherited' | 'overridden' | 'exempted';
  customContent?: string;
  effectiveDate: string;
}

const mockGroupPolicies: GroupPolicy[] = [
  { id: 'pol-1', code: 'POL-HR-001', name: 'Politique de recrutement', category: 'RH', description: 'Procédures standardisées de recrutement pour tous les établissements du groupe', version: '2.1', status: 'active', applicableSchools: ['École A', 'École B', 'École C'], createdBy: 'DRH Groupe', createdAt: '2025-09-01', updatedAt: '2026-06-15' },
  { id: 'pol-2', code: 'POL-FIN-001', name: 'Politique achats et dépenses', category: 'Finance', description: 'Seuils de validation, fournisseurs référencés, processus achats', version: '1.5', status: 'active', applicableSchools: ['École A', 'École B', 'École C'], createdBy: 'DAF Groupe', createdAt: '2025-09-01', updatedAt: '2026-03-20' },
  { id: 'pol-3', code: 'POL-PED-001', name: 'Programmes et évaluations communs', category: 'Pédagogie', description: 'Référentiels communs, examens harmonisés, progression type', version: '3.0', status: 'active', applicableSchools: ['École A', 'École B'], createdBy: 'DPG Groupe', createdAt: '2025-09-01', updatedAt: '2026-08-01' },
  { id: 'pol-4', code: 'POL-SEC-001', name: 'Politique sécurité et protection données', category: 'Sécurité', description: 'RGPD, habilitations, continuité, gestion incidents', version: '1.2', status: 'active', applicableSchools: ['École A', 'École B', 'École C'], createdBy: 'RSSI Groupe', createdAt: '2026-01-15', updatedAt: '2026-09-10' },
  { id: 'pol-5', code: 'POL-COM-001', name: 'Charte communication groupe', category: 'Communication', description: 'Identité visuelle, ton, canaux officiels, gestion crise', version: '1.0', status: 'draft', applicableSchools: ['École A', 'École B', 'École C'], createdBy: 'Dir. Communication', createdAt: '2026-10-01', updatedAt: '2026-10-01' },
];

const mockOverrides: SchoolPolicyOverride[] = [
  { id: 'ovr-1', policyId: 'pol-1', policyName: 'Politique de recrutement', schoolId: 'sch-1', schoolName: 'École A', status: 'inherited', effectiveDate: '2025-09-01' },
  { id: 'ovr-2', policyId: 'pol-1', policyName: 'Politique de recrutement', schoolId: 'sch-2', schoolName: 'École B', status: 'overridden', customContent: 'Ajout critère: certification locale obligatoire', effectiveDate: '2026-01-15' },
  { id: 'ovr-3', policyId: 'pol-1', policyName: 'Politique de recrutement', schoolId: 'sch-3', schoolName: 'École C', status: 'inherited', effectiveDate: '2025-09-01' },
  { id: 'ovr-4', policyId: 'pol-2', policyName: 'Politique achats et dépenses', schoolId: 'sch-1', schoolName: 'École A', status: 'inherited', effectiveDate: '2025-09-01' },
  { id: 'ovr-5', policyId: 'pol-2', policyName: 'Politique achats et dépenses', schoolId: 'sch-2', schoolName: 'École B', status: 'overridden', customContent: 'Seuil validation direction abaissé à 30k MAD', effectiveDate: '2026-04-01' },
  { id: 'ovr-6', policyId: 'pol-2', policyName: 'Politique achats et dépenses', schoolId: 'sch-3', schoolName: 'École C', status: 'exempted', effectiveDate: '2025-09-01' },
  { id: 'ovr-7', policyId: 'pol-3', policyName: 'Programmes et évaluations communs', schoolId: 'sch-1', schoolName: 'École A', status: 'inherited', effectiveDate: '2025-09-01' },
  { id: 'ovr-8', policyId: 'pol-3', policyName: 'Programmes et évaluations communs', schoolId: 'sch-2', schoolName: 'École B', status: 'inherited', effectiveDate: '2025-09-01' },
  { id: 'ovr-9', policyId: 'pol-3', policyName: 'Programmes et évaluations communs', schoolId: 'sch-3', schoolName: 'École C', status: 'exempted', effectiveDate: '2025-09-01' },
];

export default function GroupPoliciesPage() {
  const [activeTab, setActiveTab] = React.useState('policies');
  const [policyFilter, setPolicyFilter] = React.useState('');
  const [policyStatusFilter, setPolicyStatusFilter] = React.useState('all');
  const [overrideFilter, setOverrideFilter] = React.useState('all');
  const [overrideSchoolFilter, setOverrideSchoolFilter] = React.useState('all');

  const policyStatuses = ['all', 'draft', 'active', 'deprecated'];
  const overrideStatuses = ['all', 'inherited', 'overridden', 'exempted'];
  const schools = ['all', 'École A', 'École B', 'École C'];

  const filteredPolicies = mockGroupPolicies.filter(p => {
    const matchesSearch = p.code.toLowerCase().includes(policyFilter.toLowerCase()) || p.name.toLowerCase().includes(policyFilter.toLowerCase());
    const matchesStatus = policyStatusFilter === 'all' || p.status === policyStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredOverrides = mockOverrides.filter(o => {
    const matchesPolicy = overrideFilter === 'all' || o.policyId === overrideFilter;
    const matchesSchool = overrideSchoolFilter === 'all' || o.schoolName === overrideSchoolFilter;
    return matchesPolicy && matchesSchool;
  });

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Politiques communes & Autonomie locale</h1>
        <p className="text-sm text-slate-500">Référentiel groupe, déclinaison par établissement, dérogations et exemptions</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="policies"><FileText className="mr-2 h-4 w-4" /> Politiques groupe ({mockGroupPolicies.length})</TabsTrigger>
          <TabsTrigger value="overrides"><Shield className="mr-2 h-4 w-4" /> Déclinaisons & Dérogations</TabsTrigger>
          <TabsTrigger value="autonomy"><Users className="mr-2 h-4 w-4" /> Autonomie locale</TabsTrigger>
        </TabsList>

        <TabsContent value="policies">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Référentiel des politiques groupe</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouvelle politique</Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Rechercher code, nom, catégorie..." value={policyFilter} onChange={e => setPolicyFilter(e.target.value)} className="max-w-xs" />
                <Select value={policyStatusFilter} onValueChange={setPolicyStatusFilter}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Tous statuts" /></SelectTrigger>
                  <SelectContent>
                    {policyStatuses.map(s => <SelectItem key={s} value={s}>{s === 'all' ? 'Tous statuts' : s.charAt(0).toUpperCase() + s.slice(1)}</SelectItem>)}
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
                      <TableHead>Version</TableHead>
                      <TableHead>Établissements concernés</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Créateur</TableHead>
                      <TableHead>MAJ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPolicies.map(p => (
                      <TableRow key={p.id}>
                        <TableCell className="font-mono text-xs">{p.code}</TableCell>
                        <TableCell className="font-medium">{p.name}</TableCell>
                        <TableCell><Badge variant="outline">{p.category}</Badge></TableCell>
                        <TableCell className="font-mono">{p.version}</TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {p.applicableSchools.map(s => <Badge key={s} variant="outline" className="text-xs">{s}</Badge>)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={p.status === 'active' ? 'success' : p.status === 'draft' ? 'secondary' : 'destructive'}>{p.status}</Badge>
                        </TableCell>
                        <TableCell className="text-sm">{p.createdBy}</TableCell>
                        <TableCell className="font-mono text-xs">{p.updatedAt}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="overrides">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Déclinaison par établissement</CardTitle>
              <CardDescription>Héritage, surcharge ou exemption des politiques groupe</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Select value={overrideFilter} onValueChange={setOverrideFilter}>
                  <SelectTrigger className="w-64"><SelectValue placeholder="Filtrer par politique" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes politiques</SelectItem>
                    {mockGroupPolicies.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Select value={overrideSchoolFilter} onValueChange={setOverrideSchoolFilter}>
                  <SelectTrigger className="w-48"><SelectValue placeholder="Filtrer par école" /></SelectTrigger>
                  <SelectContent>
                    {schools.map(s => <SelectItem key={s} value={s}>{s === 'all' ? 'Toutes écoles' : s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Politique</TableHead>
                      <TableHead>Établissement</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Contenu personnalisé</TableHead>
                      <TableHead>Date effet</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredOverrides.map(o => {
                      const policy = mockGroupPolicies.find(p => p.id === o.policyId);
                      return (
                        <TableRow key={o.id}>
                          <TableCell>{policy?.name || o.policyName}</TableCell>
                          <TableCell className="font-medium">{o.schoolName}</TableCell>
                          <TableCell>
                            <Badge variant={o.status === 'inherited' ? 'success' : o.status === 'overridden' ? 'default' : 'secondary'}>
                              {o.status === 'inherited' && <CheckCircle className="mr-1 h-3 w-3" />}
                              {o.status === 'overridden' && <Edit className="mr-1 h-3 w-3" />}
                              {o.status === 'exempted' && <Shield className="mr-1 h-3 w-3" />}
                              {o.status.charAt(0).toUpperCase() + o.status.slice(1)}
                            </Badge>
                          </TableCell>
                          <TableCell className="max-w-xs truncate text-slate-500">{o.customContent || (o.status === 'inherited' ? 'Hérité du groupe' : o.status === 'exempted' ? 'Exempté' : '—')}</TableCell>
                          <TableCell className="font-mono text-xs">{o.effectiveDate}</TableCell>
                          <TableCell>
                            <Button variant="ghost" size="icon" onClick={() => navigator.clipboard.writeText(o.customContent || '')}><Copy className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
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

        <TabsContent value="autonomy">
          <Card>
            <CardHeader>
              <CardTitle>Niveaux d'autonomie locale</CardTitle>
              <CardDescription>Matrice des compétences déléguées vs réservées au groupe</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Domaine</TableHead>
                      <TableHead>Compétence</TableHead>
                      <TableHead>Groupe (réservé)</TableHead>
                      <TableHead>Établissement (délégué)</TableHead>
                      <TableHead>Partagé</TableHead>
                      <TableHead>Notes</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { domain: 'RH', competence: 'Recrutement cadres', group: true, school: false, shared: false, notes: 'Validité groupe obligatoire' },
                      { domain: 'RH', competence: 'Recrutement enseignants', group: false, school: true, shared: false, notes: 'Dans cadre politique groupe' },
                      { domain: 'RH', competence: 'Gestion congés', group: false, school: true, shared: false, notes: '' },
                      { domain: 'RH', competence: 'Paie & déclarations', group: true, school: false, shared: false, notes: 'Centralisé DAF groupe' },
                      { domain: 'Finance', competence: 'Budget prévisionnel', group: true, school: false, shared: true, notes: 'École propose, groupe valide' },
                      { domain: 'Finance', competence: 'Achats < 5k MAD', group: false, school: true, shared: false, notes: 'Autonomie totale' },
                      { domain: 'Finance', competence: 'Achats 5k-50k MAD', group: false, school: false, shared: true, notes: 'Double validation' },
                      { domain: 'Finance', competence: 'Achats > 50k MAD', group: true, school: false, shared: false, notes: 'Commission groupe' },
                      { domain: 'Pédagogie', competence: 'Programmes officiels', group: true, school: false, shared: false, notes: 'Ministère / Groupe' },
                      { domain: 'Pédagogie', competence: 'Progressions annuelles', group: false, school: true, shared: true, notes: 'Alignement référentiel groupe' },
                      { domain: 'Pédagogie', competence: 'Examens internes', group: false, school: true, shared: false, notes: '' },
                      { domain: 'Pédagogie', competence: 'Examens officiels', group: true, school: false, shared: false, notes: 'Ministère' },
                      { domain: 'Sécurité', competence: 'Politique RGPD', group: true, school: false, shared: false, notes: 'DPO groupe' },
                      { domain: 'Sécurité', competence: 'Habilitations locales', group: false, school: true, shared: false, notes: 'Dans cadre politique groupe' },
                      { domain: 'Communication', competence: 'Identité visuelle', group: true, school: false, shared: false, notes: 'Charte groupe stricte' },
                      { domain: 'Communication', competence: 'Communication parents', group: false, school: true, shared: false, notes: 'Canaux validés groupe' },
                    ].map((row, i) => (
                      <TableRow key={i}>
                        <TableCell><Badge variant="outline">{row.domain}</Badge></TableCell>
                        <TableCell>{row.competence}</TableCell>
                        <TableCell className="text-center">{row.group ? '✓' : '—'}</TableCell>
                        <TableCell className="text-center">{row.school ? '✓' : '—'}</TableCell>
                        <TableCell className="text-center">{row.shared ? '✓' : '—'}</TableCell>
                        <TableCell className="text-sm text-slate-500">{row.notes}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}