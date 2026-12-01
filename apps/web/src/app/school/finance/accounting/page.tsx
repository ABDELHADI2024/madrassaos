'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BookOpen, FileText, Calculator, Download, Plus, Edit, Trash2, Search, Filter, ChevronRight, ArrowUpDown, DollarSign } from 'lucide-react';

interface Account {
  id: string;
  code: string;
  name: string;
  type: 'asset' | 'liability' | 'equity' | 'revenue' | 'expense';
  parentCode?: string;
  balance: number;
  isActive: boolean;
}

interface JournalEntry {
  id: string;
  date: string;
  reference: string;
  description: string;
  debitAccount: string;
  creditAccount: string;
  amount: number;
  status: 'draft' | 'posted' | 'reversed';
  createdBy: string;
}

interface FiscalYear {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  status: 'open' | 'closed' | 'locked';
  isCurrent: boolean;
}

const mockAccounts: Account[] = [
  { id: 'acc-1', code: '1000', name: 'Actifs', type: 'asset', balance: 0, isActive: true },
  { id: 'acc-2', code: '1100', name: 'Trésorerie', type: 'asset', parentCode: '1000', balance: 1250000, isActive: true },
  { id: 'acc-3', code: '1110', name: 'Caisse', type: 'asset', parentCode: '1100', balance: 45000, isActive: true },
  { id: 'acc-4', code: '1120', name: 'Banque - Compte courant', type: 'asset', parentCode: '1100', balance: 1205000, isActive: true },
  { id: 'acc-5', code: '1200', name: 'Créances clients', type: 'asset', parentCode: '1000', balance: 340000, isActive: true },
  { id: 'acc-6', code: '1210', name: 'Élèves - Factures émises', type: 'asset', parentCode: '1200', balance: 320000, isActive: true },
  { id: 'acc-7', code: '1220', name: 'Fournisseurs - Avoirs à recevoir', type: 'asset', parentCode: '1200', balance: 20000, isActive: true },
  { id: 'acc-8', code: '2000', name: 'Passifs', type: 'liability', balance: 0, isActive: true },
  { id: 'acc-9', code: '2100', name: 'Dettes fournisseurs', type: 'liability', parentCode: '2000', balance: 180000, isActive: true },
  { id: 'acc-10', code: '2200', name: 'Dettes fiscales et sociales', type: 'liability', parentCode: '2000', balance: 420000, isActive: true },
  { id: 'acc-11', code: '3000', name: 'Capitaux propres', type: 'equity', balance: 0, isActive: true },
  { id: 'acc-12', code: '3100', name: 'Capital social', type: 'equity', parentCode: '3000', balance: 500000, isActive: true },
  { id: 'acc-13', code: '3200', name: 'Réserves et report à nouveau', type: 'equity', parentCode: '3000', balance: 495000, isActive: true },
  { id: 'acc-14', code: '4000', name: 'Produits', type: 'revenue', balance: 0, isActive: true },
  { id: 'acc-15', code: '4100', name: 'Produits scolaires', type: 'revenue', parentCode: '4000', balance: 2850000, isActive: true },
  { id: 'acc-16', code: '4110', name: 'Frais de scolarité', type: 'revenue', parentCode: '4100', balance: 2200000, isActive: true },
  { id: 'acc-17', code: '4120', name: 'Frais de cantine', type: 'revenue', parentCode: '4100', balance: 450000, isActive: true },
  { id: 'acc-18', code: '4130', name: 'Frais de transport', type: 'revenue', parentCode: '4100', balance: 200000, isActive: true },
  { id: 'acc-19', code: '5000', name: 'Charges', type: 'expense', balance: 0, isActive: true },
  { id: 'acc-20', code: '5100', name: 'Charges de personnel', type: 'expense', parentCode: '5000', balance: 1800000, isActive: true },
  { id: 'acc-21', code: '5200', name: 'Charges de fonctionnement', type: 'expense', parentCode: '5000', balance: 650000, isActive: true },
  { id: 'acc-22', code: '5300', name: 'Amortissements', type: 'expense', parentCode: '5000', balance: 180000, isActive: true },
];

const mockJournalEntries: JournalEntry[] = [
  { id: 'je-1', date: '2026-11-29', reference: 'FAC-2026-045', description: 'Facturation mensualités novembre', debitAccount: '1210', creditAccount: '4110', amount: 45000, status: 'posted', createdBy: 'accountant@school.ma' },
  { id: 'je-2', date: '2026-11-29', reference: 'REC-2026-089', description: 'Encaissement chèque famille Alami', debitAccount: '1120', creditAccount: '1210', amount: 45000, status: 'posted', createdBy: 'cashier@school.ma' },
  { id: 'je-3', date: '2026-11-28', reference: 'PAY-2026-034', description: 'Paiement fournisseur Papeterie', debitAccount: '2100', creditAccount: '1120', amount: 12500, status: 'posted', createdBy: 'accountant@school.ma' },
  { id: 'je-4', date: '2026-11-28', reference: 'SAL-2026-11', description: 'Paie novembre - charges personnel', debitAccount: '5100', creditAccount: '2200', amount: 180000, status: 'posted', createdBy: 'hr@school.ma' },
  { id: 'je-5', date: '2026-11-27', reference: 'FAC-2026-044', description: 'Facturation cantine novembre', debitAccount: '1210', creditAccount: '4120', amount: 12000, status: 'posted', createdBy: 'accountant@school.ma' },
  { id: 'je-6', date: '2026-11-27', reference: 'AMORT-2026-11', description: 'Dotation aux amortissements novembre', debitAccount: '5300', creditAccount: '1000', amount: 15000, status: 'draft', createdBy: 'accountant@school.ma' },
];

const mockFiscalYears: FiscalYear[] = [
  { id: 'fy-1', name: 'Exercice 2026-2027', startDate: '2026-09-01', endDate: '2027-08-31', status: 'open', isCurrent: true },
  { id: 'fy-2', name: 'Exercice 2025-2026', startDate: '2025-09-01', endDate: '2026-08-31', status: 'closed', isCurrent: false },
  { id: 'fy-3', name: 'Exercice 2024-2025', startDate: '2024-09-01', endDate: '2025-08-31', status: 'locked', isCurrent: false },
];

const typeLabels: Record<string, string> = {
  asset: 'Actif',
  liability: 'Passif',
  equity: 'Capitaux propres',
  revenue: 'Produit',
  expense: 'Charge',
};

const typeColors: Record<string, string> = {
  asset: 'bg-green-100 text-green-700',
  liability: 'bg-red-100 text-red-700',
  equity: 'bg-blue-100 text-blue-700',
  revenue: 'bg-purple-100 text-purple-700',
  expense: 'bg-orange-100 text-orange-700',
};

export default function FinanceAccountingPage() {
  const [activeTab, setActiveTab] = React.useState('chart');
  const [accountFilter, setAccountFilter] = React.useState('');
  const [accountTypeFilter, setAccountTypeFilter] = React.useState('all');
  const [journalFilter, setJournalFilter] = React.useState('');
  const [journalStatusFilter, setJournalStatusFilter] = React.useState('all');

  const types = ['all', 'asset', 'liability', 'equity', 'revenue', 'expense'];
  const statuses = ['all', 'draft', 'posted', 'reversed'];

  const filteredAccounts = mockAccounts.filter(a => {
    const matchesSearch = a.code.includes(accountFilter) || a.name.toLowerCase().includes(accountFilter.toLowerCase());
    const matchesType = accountTypeFilter === 'all' || a.type === accountTypeFilter;
    return matchesSearch && matchesType;
  });

  const filteredJournal = mockJournalEntries.filter(j => {
    const matchesSearch = j.reference.toLowerCase().includes(journalFilter.toLowerCase()) || j.description.toLowerCase().includes(journalFilter.toLowerCase());
    const matchesStatus = journalStatusFilter === 'all' || j.status === journalStatusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Comptabilité générale — Plan comptable, Journaux, Écritures & Clôtures</h1>
        <p className="text-sm text-slate-500">Plan comptable localisé, journaux comptables, écritures, clôtures d'exercice et exports expert-comptable</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="chart"><BookOpen className="mr-2 h-4 w-4" /> Plan comptable</TabsTrigger>
          <TabsTrigger value="journals"><FileText className="mr-2 h-4 w-4" /> Journaux & Écritures</TabsTrigger>
          <TabsTrigger value="closing"><Calculator className="mr-2 h-4 w-4" /> Clôtures</TabsTrigger>
          <TabsTrigger value="reports"><DollarSign className="mr-2 h-4 w-4" /> Bilans & États</TabsTrigger>
          <TabsTrigger value="exports"><Download className="mr-2 h-4 w-4" /> Exports expert-comptable</TabsTrigger>
        </TabsList>

        <TabsContent value="chart">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Plan comptable localisé (norme OHADA / Maroc)</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouveau compte</Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Rechercher code, libellé..." value={accountFilter} onChange={e => setAccountFilter(e.target.value)} className="max-w-xs" />
                <Select value={accountTypeFilter} onValueChange={setAccountTypeFilter}>
                  <SelectTrigger className="w-48"><SelectValue placeholder="Tous types" /></SelectTrigger>
                  <SelectContent>
                    {types.map(t => <SelectItem key={t} value={t}>{t === 'all' ? 'Tous types' : typeLabels[t]}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Code</TableHead>
                      <TableHead>Libellé</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Compte parent</TableHead>
                      <TableHead>Solde</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAccounts.map(a => {
                      const parent = a.parentCode ? mockAccounts.find(p => p.code === a.parentCode) : null;
                      return (
                        <TableRow key={a.id}>
                          <TableCell className="font-mono text-sm">{a.code}</TableCell>
                          <TableCell className="font-medium">{a.name}</TableCell>
                          <TableCell>
                            <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${typeColors[a.type]}`}>
                              {typeLabels[a.type]}
                            </span>
                          </TableCell>
                          <TableCell className="font-mono text-xs">{parent?.code + ' - ' + parent?.name || '—'}</TableCell>
                          <TableCell className="font-mono text-right">{a.balance.toLocaleString()} MAD</TableCell>
                          <TableCell><Badge variant={a.isActive ? 'success' : 'secondary'}>{a.isActive ? 'Actif' : 'Inactif'}</Badge></TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="journals">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardHeader>
                <CardTitle>Journal des écritures</CardTitle>
                <CardDescription>Saisie et consultation des écritures comptables (OD, achats, ventes, banque, paie)</CardDescription>
              </CardHeader>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouvelle écriture</Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Rechercher référence, description..." value={journalFilter} onChange={e => setJournalFilter(e.target.value)} className="max-w-xs" />
                <Select value={journalStatusFilter} onValueChange={setJournalStatusFilter}>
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
                      <TableHead>Date</TableHead>
                      <TableHead>Référence</TableHead>
                      <TableHead>Libellé</TableHead>
                      <TableHead>Compte débit</TableHead>
                      <TableHead>Compte crédit</TableHead>
                      <TableHead>Montant</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Saisi par</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredJournal.map(j => {
                      const debitAcc = mockAccounts.find(a => a.code === j.debitAccount);
                      const creditAcc = mockAccounts.find(a => a.code === j.creditAccount);
                      return (
                        <TableRow key={j.id}>
                          <TableCell className="font-mono text-xs">{j.date}</TableCell>
                          <TableCell className="font-mono">{j.reference}</TableCell>
                          <TableCell className="max-w-xs truncate">{j.description}</TableCell>
                          <TableCell className="font-mono text-sm">{j.debitAccount} - {debitAcc?.name}</TableCell>
                          <TableCell className="font-mono text-sm">{j.creditAccount} - {creditAcc?.name}</TableCell>
                          <TableCell className="font-mono text-right">{j.amount.toLocaleString()} MAD</TableCell>
                          <TableCell>
                            <Badge variant={j.status === 'posted' ? 'success' : j.status === 'draft' ? 'secondary' : 'destructive'}>{j.status}</Badge>
                          </TableCell>
                          <TableCell className="text-sm">{j.createdBy}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="closing">
          <Card>
            <CardHeader>
              <CardTitle>Clôtures d'exercice</CardTitle>
              <CardDescription>Gestion des exercices comptables, lettrage, révision et clôture</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold mb-3">Exercices comptables</h4>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Exercice</TableHead>
                        <TableHead>Du</TableHead>
                        <TableHead>Au</TableHead>
                        <TableHead>Statut</TableHead>
                        <TableHead>Actuel</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockFiscalYears.map(fy => (
                        <TableRow key={fy.id}>
                          <TableCell className="font-medium">{fy.name}</TableCell>
                          <TableCell className="font-mono text-xs">{fy.startDate}</TableCell>
                          <TableCell className="font-mono text-xs">{fy.endDate}</TableCell>
                          <TableCell>
                            <Badge variant={fy.status === 'open' ? 'success' : fy.status === 'closed' ? 'default' : 'destructive'}>{fy.status}</Badge>
                          </TableCell>
                          <TableCell>{fy.isCurrent ? '✓' : '—'}</TableCell>
                          <TableCell>
                            <Button variant="ghost" size="icon" disabled={fy.status === 'locked'}><ArrowUpDown className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" disabled={!fy.isCurrent}><FileText className="h-4 w-4" /></Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Opérations de clôture</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 rounded border border-slate-200 flex justify-between items-center">
                      <div>
                        <p className="font-medium">Affectation du résultat</p>
                        <p className="text-sm text-slate-500">Report à nouveau / Réserves / Dividendes</p>
                      </div>
                      <Button variant="outline" size="sm" disabled>Exécuter</Button>
                    </div>
                    <div className="p-3 rounded border border-slate-200 flex justify-between items-center">
                      <div>
                        <p className="font-medium">Lettrage comptes tiers</p>
                        <p className="text-sm text-slate-500">Réconciliation clients / fournisseurs</p>
                      </div>
                      <Button variant="outline" size="sm">Lancer</Button>
                    </div>
                    <div className="p-3 rounded border border-slate-200 flex justify-between items-center">
                      <div>
                        <p className="font-medium">Écritures d'inventaire</p>
                        <p className="text-sm text-slate-500">Amortissements, provisions, régularisations</p>
                      </div>
                      <Button variant="outline" size="sm" disabled={mockJournalEntries.filter(j => j.status === 'draft').length === 0}>Valider</Button>
                    </div>
                    <div className="p-3 rounded border border-slate-200 flex justify-between items-center">
                      <div>
                        <p className="font-medium">Clôture définitive</p>
                        <p className="text-sm text-slate-500">Verrouillage exercice (irreversible)</p>
                      </div>
                      <Button variant="destructive" size="sm" disabled>Clôturer</Button>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>État de l'exercice en cours</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 rounded bg-green-50 border border-green-200">
                      <p className="font-medium text-green-800">Exercice ouvert</p>
                      <p className="text-sm text-green-600">Saisie des écritures autorisée</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="p-2 rounded bg-slate-50"><span className="text-slate-500">Écritures saisies</span><br /><span className="font-bold">1 247</span></div>
                      <div className="p-2 rounded bg-slate-50"><span className="text-slate-500">Écritures validées</span><br /><span className="font-bold">1 198</span></div>
                      <div className="p-2 rounded bg-slate-50"><span className="text-slate-500">Écritures en brouillon</span><br /><span className="font-bold text-amber-600">49</span></div>
                      <div className="p-2 rounded bg-slate-50"><span className="text-slate-500">Comptes lettés</span><br /><span className="font-bold">87%</span></div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle>Bilans et états financiers</CardTitle>
              <CardDescription>Bilan, compte de résultat, tableaux de flux, annexes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Bilan au 30/11/2026</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <div className="font-semibold text-slate-900 border-b pb-2">ACTIF</div>
                    <div className="flex justify-between"><span>Actifs immobilisés (nets)</span><span className="font-mono">2 450 000 MAD</span></div>
                    <div className="flex justify-between"><span>Actifs circulants</span><span className="font-mono">1 590 000 MAD</span></div>
                    <div className="flex justify-between border-t pt-2"><span className="font-bold">TOTAL ACTIF</span><span className="font-bold font-mono">4 040 000 MAD</span></div>
                    <div className="font-semibold text-slate-900 border-b pb-2 mt-4">PASSIF</div>
                    <div className="flex justify-between"><span>Capitaux propres</span><span className="font-mono">995 000 MAD</span></div>
                    <div className="flex justify-between"><span>Dettes à long terme</span><span className="font-mono">0 MAD</span></div>
                    <div className="flex justify-between"><span>Dettes à court terme</span><span className="font-mono">3 045 000 MAD</span></div>
                    <div className="flex justify-between border-t pt-2"><span className="font-bold">TOTAL PASSIF</span><span className="font-bold font-mono">4 040 000 MAD</span></div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Compte de résultat 2026-2027 (YTD)</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <div className="font-semibold text-slate-900 border-b pb-2">PRODUITS</div>
                    <div className="flex justify-between"><span>Produits scolaires</span><span className="font-mono">2 850 000 MAD</span></div>
                    <div className="flex justify-between"><span>Produits financiers</span><span className="font-mono">15 000 MAD</span></div>
                    <div className="flex justify-between border-t pt-2"><span className="font-bold">TOTAL PRODUITS</span><span className="font-bold font-mono">2 865 000 MAD</span></div>
                    <div className="font-semibold text-slate-900 border-b pb-2 mt-4">CHARGES</div>
                    <div className="flex justify-between"><span>Charges de personnel</span><span className="font-mono">1 800 000 MAD</span></div>
                    <div className="flex justify-between"><span>Charges de fonctionnement</span><span className="font-mono">650 000 MAD</span></div>
                    <div className="flex justify-between"><span>Amortissements</span><span className="font-mono">180 000 MAD</span></div>
                    <div className="flex justify-between border-t pt-2"><span className="font-bold">TOTAL CHARGES</span><span className="font-bold font-mono">2 630 000 MAD</span></div>
                    <div className="flex justify-between border-t pt-2 bg-green-50 text-green-800 font-bold"><span>RÉSULTAT NET</span><span className="font-mono">235 000 MAD</span></div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exports">
          <Card>
            <CardHeader>
              <CardTitle>Exports expert-comptable</CardTitle>
              <CardDescription>Fichiers normalisés FEC, liasse fiscale, balance, grand livre</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle>FEC (Fichier Écritures Comptables)</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-slate-500">Format normalisé pour contrôle fiscal</p>
                    <div className="space-y-2">
                      <Select><SelectTrigger><SelectValue placeholder="Exercice" /></SelectTrigger><SelectContent>{mockFiscalYears.map(fy => <SelectItem key={fy.id} value={fy.id}>{fy.name}</SelectItem>)}</SelectContent></Select>
                      <Select><SelectTrigger><SelectValue placeholder="Période" /></SelectTrigger><SelectContent><SelectItem value="full">Exercice complet</SelectItem><SelectItem value="monthly">Mensuel</SelectItem></SelectContent></Select>
                      <Button className="w-full"><Download className="mr-2 h-4 w-4" /> Générer FEC</Button>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Balance générale</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-slate-500">Balance âgée, balance auxiliaire</p>
                    <div className="space-y-2">
                      <Select><SelectTrigger><SelectValue placeholder="Type balance" /></SelectTrigger><SelectContent><SelectItem value="general">Générale</SelectItem><SelectItem value="aged">Âgée clients</SelectItem><SelectItem value="supplier">Fournisseurs</SelectItem></SelectContent></Select>
                      <Button className="w-full"><Download className="mr-2 h-4 w-4" /> Exporter Excel</Button>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Grand livre & Journaux</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-slate-500">Détail par compte, journaux spécialisés</p>
                    <div className="space-y-2">
                      <Select><SelectTrigger><SelectValue placeholder="Journal" /></SelectTrigger><SelectContent><SelectItem value="all">Tous journaux</SelectItem><SelectItem value="purchases">Achats</SelectItem><SelectItem value="sales">Ventes</SelectItem><SelectItem value="bank">Banque</SelectItem><SelectItem value="payroll">Paie</SelectItem><SelectItem value="od">Opérations diverses</SelectItem></SelectContent></Select>
                      <Button className="w-full"><Download className="mr-2 h-4 w-4" /> Exporter PDF</Button>
                    </div>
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