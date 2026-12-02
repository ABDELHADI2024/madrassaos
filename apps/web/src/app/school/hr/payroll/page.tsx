'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calculator, DollarSign, FileText, Download, Plus, Edit, Trash2, Search, Filter, Clock, CheckCircle, AlertTriangle, Eye } from 'lucide-react';

interface PayrollElement {
  id: string;
  code: string;
  name: string;
  category: 'base' | 'allowance' | 'deduction' | 'social' | 'tax';
  type: 'fixed' | 'variable' | 'percentage';
  base?: string;
  rate?: number;
  amount?: number;
  isActive: boolean;
  description: string;
}

interface Payslip {
  id: string;
  employeeId: string;
  employeeName: string;
  period: string;
  baseSalary: number;
  grossSalary: number;
  netSalary: number;
  totalAllowances: number;
  totalDeductions: number;
  status: 'draft' | 'validated' | 'paid' | 'cancelled';
  generatedAt: string;
  validatedAt?: string;
  paidAt?: string;
}

interface PayrollRun {
  id: string;
  period: string;
  status: 'preparation' | 'calculation' | 'validation' | 'payment' | 'closed';
  totalEmployees: number;
  totalGross: number;
  totalNet: number;
  generatedAt: string;
  validatedBy?: string;
  paidAt?: string;
}

const mockPayrollElements: PayrollElement[] = [
  { id: 'pel-1', code: 'BASE', name: 'Salaire de base', category: 'base', type: 'fixed', amount: 0, isActive: true, description: 'Salaire indiciaire selon grade/échelon' },
  { id: 'pel-2', code: 'IND-RES', name: 'Indemnité de résidence', category: 'allowance', type: 'percentage', base: 'BASE', rate: 3, isActive: true, description: '3% du salaire de base (zone 1)' },
  { id: 'pel-3', code: 'SUP-FAM', name: 'Supplément familial', category: 'allowance', type: 'fixed', amount: 200, isActive: true, description: 'Par enfant à charge (plafond 3)' },
  { id: 'pel-4', code: 'PRIME-ANC', name: 'Prime d\'ancienneté', category: 'allowance', type: 'percentage', base: 'BASE', rate: 1, isActive: true, description: '1% par an d\'ancienneté (max 25%)' },
  { id: 'pel-5', code: 'PRIME-REND', name: 'Prime de rendement', category: 'allowance', type: 'variable', isActive: true, description: 'Selon évaluation annuelle (0-15%)' },
  { id: 'pel-6', code: 'HEURES-SUP', name: 'Heures supplémentaires', category: 'allowance', type: 'variable', isActive: true, description: 'Majoration 25% puis 50%' },
  { id: 'pel-7', code: 'CNSS', name: 'Cotisation CNSS', category: 'social', type: 'percentage', base: 'BRUT', rate: 4.48, isActive: true, description: 'Part salariale CNSS (plafond 6 000 MAD)' },
  { id: 'pel-8', code: 'AMO', name: 'Assurance Maladie (AMO)', category: 'social', type: 'percentage', base: 'BRUT', rate: 2.26, isActive: true, description: 'Part salariale AMO' },
  { id: 'pel-9', code: 'IR', name: 'Impôt sur le Revenu', category: 'tax', type: 'percentage', base: 'NET_IMPOSABLE', rate: 0, isActive: true, description: 'Barème progressif selon tranches' },
  { id: 'pel-10', code: 'RETRAITE', name: 'Cotisation Retraite', category: 'social', type: 'percentage', base: 'BRUT', rate: 10, isActive: true, description: 'Part salariale régime retraite' },
];

const mockPayslips: Payslip[] = [
  { id: 'ps-1', employeeId: 'emp-1', employeeName: 'Martin Pierre', period: '2026-11', baseSalary: 18500, grossSalary: 22100, netSalary: 17850, totalAllowances: 3600, totalDeductions: 4250, status: 'paid', generatedAt: '2026-11-25 10:00', validatedAt: '2026-11-26 14:00', paidAt: '2026-11-28 09:00' },
  { id: 'ps-2', employeeId: 'emp-2', employeeName: 'Dubois Marie', period: '2026-11', baseSalary: 16200, grossSalary: 19200, netSalary: 15480, totalAllowances: 3000, totalDeductions: 3720, status: 'paid', generatedAt: '2026-11-25 10:00', validatedAt: '2026-11-26 14:00', paidAt: '2026-11-28 09:00' },
  { id: 'ps-3', employeeId: 'emp-3', employeeName: 'Bernard Ahmed', period: '2026-11', baseSalary: 28500, grossSalary: 33200, netSalary: 26850, totalAllowances: 4700, totalDeductions: 6350, status: 'paid', generatedAt: '2026-11-25 10:00', validatedAt: '2026-11-26 14:00', paidAt: '2026-11-28 09:00' },
  { id: 'ps-4', employeeId: 'emp-4', employeeName: 'Petit Sophie', period: '2026-11', baseSalary: 12500, grossSalary: 14800, netSalary: 11950, totalAllowances: 2300, totalDeductions: 2850, status: 'paid', generatedAt: '2026-11-25 10:00', validatedAt: '2026-11-26 14:00', paidAt: '2026-11-28 09:00' },
  { id: 'ps-5', employeeId: 'emp-5', employeeName: 'Durand Jean', period: '2026-11', baseSalary: 10800, grossSalary: 12600, netSalary: 10150, totalAllowances: 1800, totalDeductions: 2450, status: 'validated', generatedAt: '2026-11-25 10:00', validatedAt: '2026-11-26 14:00' },
  { id: 'ps-6', employeeId: 'emp-6', employeeName: 'Moreau Claire', period: '2026-11', baseSalary: 14500, grossSalary: 17200, netSalary: 13850, totalAllowances: 2700, totalDeductions: 3350, status: 'draft', generatedAt: '2026-11-28 16:00' },
];

const mockPayrollRuns: PayrollRun[] = [
  { id: 'pr-1', period: '2026-11', status: 'payment', totalEmployees: 6, totalGross: 119100, totalNet: 96130, generatedAt: '2026-11-25 10:00', validatedBy: 'DRH', paidAt: '2026-11-28 09:00' },
  { id: 'pr-2', period: '2026-10', status: 'closed', totalEmployees: 6, totalGross: 118500, totalNet: 95700, generatedAt: '2026-10-25 10:00', validatedBy: 'DRH', paidAt: '2026-10-28 09:00' },
  { id: 'pr-3', period: '2026-09', status: 'closed', totalEmployees: 5, totalGross: 102300, totalNet: 82400, generatedAt: '2026-09-25 10:00', validatedBy: 'DRH', paidAt: '2026-09-28 09:00' },
];

const categoryLabels: Record<string, string> = {
  base: 'Salaire de base',
  allowance: 'Prime/Indemnité',
  deduction: 'Retenue',
  social: 'Cotisation sociale',
  tax: 'Impôt',
};

const categoryColors: Record<string, string> = {
  base: 'bg-blue-100 text-blue-700',
  allowance: 'bg-green-100 text-green-700',
  deduction: 'bg-amber-100 text-amber-700',
  social: 'bg-purple-100 text-purple-700',
  tax: 'bg-red-100 text-red-700',
};

export default function HRPayrollPage() {
  const [activeTab, setActiveTab] = React.useState('elements');
  const [elementFilter, setElementFilter] = React.useState('');
  const [elementCategoryFilter, setElementCategoryFilter] = React.useState('all');
  const [payslipFilter, setPayslipFilter] = React.useState('');
  const [payslipStatusFilter, setPayslipStatusFilter] = React.useState('all');
  const [runPeriodFilter, setRunPeriodFilter] = React.useState('');

  const categories = ['all', 'base', 'allowance', 'deduction', 'social', 'tax'];
  const statuses = ['all', 'draft', 'validated', 'paid', 'cancelled'];
  const runStatuses = ['preparation', 'calculation', 'validation', 'payment', 'closed'];

  const filteredElements = mockPayrollElements.filter(e => {
    const matchesSearch = e.code.toLowerCase().includes(elementFilter.toLowerCase()) || e.name.toLowerCase().includes(elementFilter.toLowerCase());
    const matchesCategory = elementCategoryFilter === 'all' || e.category === elementCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  const filteredPayslips = mockPayslips.filter(p => {
    const matchesSearch = p.employeeName.toLowerCase().includes(payslipFilter.toLowerCase()) || p.period.includes(payslipFilter);
    const matchesStatus = payslipStatusFilter === 'all' || p.status === payslipStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredRuns = mockPayrollRuns.filter(r => runPeriodFilter === '' || r.period.includes(runPeriodFilter));

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Paie — Éléments variables, Calcul localisé, Bulletins & Exports</h1>
        <p className="text-sm text-slate-500">Moteur de paie multi-règles, bulletins conformes, exports déclaratifs (CNSS, IR, CIMR)</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="elements"><Calculator className="mr-2 h-4 w-4" /> Éléments de paie</TabsTrigger>
          <TabsTrigger value="payslips"><FileText className="mr-2 h-4 w-4" /> Bulletins ({mockPayslips.length})</TabsTrigger>
          <TabsTrigger value="runs"><DollarSign className="mr-2 h-4 w-4" /> Lignes de paie</TabsTrigger>
          <TabsTrigger value="calculation"><Calculator className="mr-2 h-4 w-4" /> Calcul localisé</TabsTrigger>
          <TabsTrigger value="exports"><Download className="mr-2 h-4 w-4" /> Exports déclaratifs</TabsTrigger>
        </TabsList>

        <TabsContent value="elements">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Catalogue des éléments de paie</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouvel élément</Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Code, libellé..." value={elementFilter} onChange={e => setElementFilter(e.target.value)} className="max-w-xs" />
                <Select value={elementCategoryFilter} onValueChange={setElementCategoryFilter}>
                  <SelectTrigger className="w-48"><SelectValue placeholder="Toutes catégories" /></SelectTrigger>
                  <SelectContent>
                    {categories.map(c => <SelectItem key={c} value={c}>{c === 'all' ? 'Toutes catégories' : categoryLabels[c]}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Code</TableHead>
                      <TableHead>Libellé</TableHead>
                      <TableHead>Catégorie</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Base</TableHead>
                      <TableHead>Taux / Montant</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Description</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredElements.map(e => (
                      <TableRow key={e.id}>
                        <TableCell className="font-mono text-xs">{e.code}</TableCell>
                        <TableCell className="font-medium">{e.name}</TableCell>
                        <TableCell>
                          <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${categoryColors[e.category]}`}>
                            {categoryLabels[e.category]}
                          </span>
                        </TableCell>
                        <TableCell><Badge variant="outline">{e.type}</Badge></TableCell>
                        <TableCell className="font-mono text-xs">{e.base || '—'}</TableCell>
                        <TableCell className="font-mono text-right">
                          {e.type === 'percentage' && e.rate ? `${e.rate}%` : e.type === 'fixed' && e.amount ? `${e.amount} MAD` : 'Variable'}
                        </TableCell>
                        <TableCell><Badge variant={e.isActive ? 'success' : 'secondary'}>{e.isActive ? 'Actif' : 'Inactif'}</Badge></TableCell>
                        <TableCell className="text-sm text-slate-500 max-w-xs truncate">{e.description}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payslips">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Bulletins de paie générés</CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" /> Export lot (PDF/ZIP)</Button>
                <Button variant="outline" size="sm"><Eye className="mr-2 h-4 w-4" /> Aperçu</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Employé, période..." value={payslipFilter} onChange={e => setPayslipFilter(e.target.value)} className="max-w-xs" />
                <Select value={payslipStatusFilter} onValueChange={setPayslipStatusFilter}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Tous statuts" /></SelectTrigger>
                  <SelectContent>
                    {statuses.map(s => <SelectItem key={s} value={s}>{s === 'all' ? 'Tous statuts' : s.charAt(0).toUpperCase() + s.slice(1)}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Période</TableHead>
                      <TableHead>Employé</TableHead>
                      <TableHead>Salaire base</TableHead>
                      <TableHead>Brut</TableHead>
                      <TableHead>Primes</TableHead>
                      <TableHead>Retenues</TableHead>
                      <TableHead>Net</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPayslips.map(p => (
                      <TableRow key={p.id}>
                        <TableCell className="font-mono text-xs">{p.period}</TableCell>
                        <TableCell className="font-medium">{p.employeeName}</TableCell>
                        <TableCell className="font-mono text-right">{p.baseSalary.toLocaleString()} MAD</TableCell>
                        <TableCell className="font-mono text-right">{p.grossSalary.toLocaleString()} MAD</TableCell>
                        <TableCell className="font-mono text-right text-green-600">+{p.totalAllowances.toLocaleString()} MAD</TableCell>
                        <TableCell className="font-mono text-right text-red-600">-{p.totalDeductions.toLocaleString()} MAD</TableCell>
                        <TableCell className="font-mono text-right font-bold">{p.netSalary.toLocaleString()} MAD</TableCell>
                        <TableCell>
                          <Badge variant={p.status === 'paid' ? 'success' : p.status === 'validated' ? 'default' : p.status === 'draft' ? 'secondary' : 'destructive'}>
                            {p.status === 'paid' && <CheckCircle className="mr-1 h-3 w-3" />}
                            {p.status === 'draft' && <Clock className="mr-1 h-3 w-3" />}
                            {p.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="icon"><Eye className="h-4 w-4" /></Button>
                          <Button variant="ghost" size="icon"><Download className="h-4 w-4" /></Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="runs">
          <Card>
            <CardHeader>
              <CardTitle>Historique des lignes de paie</CardTitle>
              <CardDescription>Suivi des campagnes de paie mensuelles</CardDescription>
            </CardHeader>
            <CardContent>
              <Input placeholder="Filtrer par période (ex: 2026-11)" value={runPeriodFilter} onChange={e => setRunPeriodFilter(e.target.value)} className="max-w-xs mb-4" />
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Période</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Employés</TableHead>
                      <TableHead>Total Brut</TableHead>
                      <TableHead>Total Net</TableHead>
                      <TableHead>Généré le</TableHead>
                      <TableHead>Validé par</TableHead>
                      <TableHead>Payé le</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRuns.map(r => (
                      <TableRow key={r.id}>
                        <TableCell className="font-mono">{r.period}</TableCell>
                        <TableCell>
                          <Badge variant={r.status === 'closed' ? 'success' : r.status === 'payment' ? 'default' : r.status === 'validation' ? 'default' : r.status === 'calculation' ? 'secondary' : 'secondary'}>
                            {r.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">{r.totalEmployees}</TableCell>
                        <TableCell className="font-mono text-right">{r.totalGross.toLocaleString()} MAD</TableCell>
                        <TableCell className="font-mono text-right">{r.totalNet.toLocaleString()} MAD</TableCell>
                        <TableCell className="font-mono text-xs">{r.generatedAt}</TableCell>
                        <TableCell>{r.validatedBy || '—'}</TableCell>
                        <TableCell className="font-mono text-xs">{r.paidAt || '—'}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calculation">
          <Card>
            <CardHeader>
              <CardTitle>Moteur de calcul localisé (Maroc)</CardTitle>
              <CardDescription>Règles CNSS, AMO, IR, CIMR, Mutuelle, Syndicat</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Cotisations sociales (Part salariale)</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between p-2 rounded bg-slate-50"><span>CNSS</span><span className="font-mono">4,48% (plafond 6 000 MAD)</span></div>
                    <div className="flex justify-between p-2 rounded bg-slate-50"><span>AMO</span><span className="font-mono">2,26%</span></div>
                    <div className="flex justify-between p-2 rounded bg-slate-50"><span>Retraite (CIMR/RCAR)</span><span className="font-mono">10% (selon régime)</span></div>
                    <div className="flex justify-between p-2 rounded bg-slate-50"><span>Mutuelle</span><span className="font-mono">Selon contrat (optionnel)</span></div>
                    <div className="flex justify-between p-2 rounded bg-slate-50"><span>Syndicat</span><span className="font-mono">1% (si adhérent)</span></div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Impôt sur le Revenu (Barème 2026)</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between p-2 rounded bg-slate-50"><span>0 - 30 000 MAD</span><span className="font-mono">0%</span></div>
                    <div className="flex justify-between p-2 rounded bg-slate-50"><span>30 001 - 50 000 MAD</span><span className="font-mono">10%</span></div>
                    <div className="flex justify-between p-2 rounded bg-slate-50"><span>50 001 - 60 000 MAD</span><span className="font-mono">20%</span></div>
                    <div className="flex justify-between p-2 rounded bg-slate-50"><span>60 001 - 80 000 MAD</span><span className="font-mono">30%</span></div>
                    <div className="flex justify-between p-2 rounded bg-slate-50"><span>80 001 - 180 000 MAD</span><span className="font-mono">34%</span></div>
                    <div className="flex justify-between p-2 rounded bg-slate-50"><span>{'>'} 180 000 MAD</span><span className="font-mono">38%</span></div>
                  </CardContent>
                </Card>
              </div>
              <Card>
                <CardHeader>
                  <CardTitle>Simulation rapide</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-4">
                  <Input placeholder="Salaire base" type="number" className="w-full" />
                  <Input placeholder="Ancienneté (ans)" type="number" className="w-full" />
                  <Input placeholder="Enfants à charge" type="number" className="w-full" />
                  <Button className="md:col-span-4"><Calculator className="mr-2 h-4 w-4" /> Simuler</Button>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exports">
          <Card>
            <CardHeader>
              <CardTitle>Exports déclaratifs & Réglementaires</CardTitle>
              <CardDescription>DSF (Déclaration Sociale Unique), IR, CNSS, CIMR, Livre de paie</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle>DSN / DSF</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-slate-500">Déclaration Sociale Nominative / Fichier</p>
                    <Select><SelectTrigger><SelectValue placeholder="Période" /></SelectTrigger><SelectContent><SelectItem value="monthly">Mensuelle</SelectItem><SelectItem value="quarterly">Trimestrielle</SelectItem></SelectContent></Select>
                    <div className="flex gap-2">
                      <Button className="flex-1"><Download className="mr-2 h-4 w-4" /> Générer XML</Button>
                      <Button variant="outline" className="flex-1"><Eye className="mr-2 h-4 w-4" /> Aperçu</Button>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>État IR</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-slate-500">Relevé d\'impôt sur le revenu</p>
                    <Select><SelectTrigger><SelectValue placeholder="Année" /></SelectTrigger><SelectContent><SelectItem value="2026">2026</SelectItem><SelectItem value="2025">2025</SelectItem></SelectContent></Select>
                    <div className="flex gap-2">
                      <Button className="flex-1"><Download className="mr-2 h-4 w-4" /> Export Excel</Button>
                      <Button variant="outline" className="flex-1"><Eye className="mr-2 h-4 w-4" /> Aperçu</Button>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Livre de paie</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-slate-500">Registre unique du personnel (obligatoire)</p>
                    <Select><SelectTrigger><SelectValue placeholder="Période" /></SelectTrigger><SelectContent><SelectItem value="monthly">Mensuel</SelectItem><SelectItem value="yearly">Annuel</SelectItem></SelectContent></Select>
                    <div className="flex gap-2">
                      <Button className="flex-1"><Download className="mr-2 h-4 w-4" /> Export PDF</Button>
                      <Button variant="outline" className="flex-1"><Eye className="mr-2 h-4 w-4" /> Aperçu</Button>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>CIMR / RCAR</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-slate-500">Cotisations retraite</p>
                    <Select><SelectTrigger><SelectValue placeholder="Organisme" /></SelectTrigger><SelectContent><SelectItem value="cimr">CIMR</SelectItem><SelectItem value="rcar">RCAR</SelectItem></SelectContent></Select>
                    <Button className="w-full"><Download className="mr-2 h-4 w-4" /> Générer</Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>CNSS</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-slate-500">Déclaration cotisations</p>
                    <Select><SelectTrigger><SelectValue placeholder="Trimestre" /></SelectTrigger><SelectContent><SelectItem value="Q1">T1</SelectItem><SelectItem value="Q2">T2</SelectItem><SelectItem value="Q3">T3</SelectItem><SelectItem value="Q4">T4</SelectItem></SelectContent></Select>
                    <Button className="w-full"><Download className="mr-2 h-4 w-4" /> Générer</Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Journal de paie</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-slate-500">Comptabilisation charges personnel</p>
                    <Select><SelectTrigger><SelectValue placeholder="Période" /></SelectTrigger><SelectContent><SelectItem value="monthly">Mensuel</SelectItem></SelectContent></Select>
                    <Button className="w-full"><Download className="mr-2 h-4 w-4" /> Export CSV</Button>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}