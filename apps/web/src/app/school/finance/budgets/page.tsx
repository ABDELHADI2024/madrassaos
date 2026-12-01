'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Wallet, ShoppingCart, Truck, CheckCircle, Plus, Edit, Trash2, Search, Filter, FileText, Download, ArrowUpRight, AlertTriangle } from 'lucide-react';

interface Budget {
  id: string;
  name: string;
  code: string;
  fiscalYear: string;
  category: string;
  allocated: number;
  committed: number;
  spent: number;
  remaining: number;
  status: 'draft' | 'active' | 'closed' | 'overrun';
  manager: string;
}

interface PurchaseRequest {
  id: string;
  reference: string;
  date: string;
  requester: string;
  department: string;
  items: { name: string; qty: number; unitPrice: number; total: number }[];
  totalAmount: number;
  status: 'draft' | 'submitted' | 'approved' | 'rejected' | 'ordered';
  budgetId: string;
  urgency: 'low' | 'normal' | 'high' | 'urgent';
}

interface Supplier {
  id: string;
  name: string;
  code: string;
  category: string;
  contact: string;
  email: string;
  phone: string;
  paymentTerms: string;
  rating: number;
  isActive: boolean;
}

interface Order {
  id: string;
  reference: string;
  date: string;
  supplierId: string;
  supplierName: string;
  requestId: string;
  items: { name: string; qty: number; unitPrice: number; total: number }[];
  totalAmount: number;
  status: 'draft' | 'sent' | 'confirmed' | 'partial' | 'received' | 'cancelled';
  expectedDate: string;
}

const mockBudgets: Budget[] = [
  { id: 'bud-1', name: 'Fonctionnement général', code: 'BUD-FUNC-2026', fiscalYear: '2026-2027', category: 'Fonctionnement', allocated: 850000, committed: 420000, spent: 310000, remaining: 540000, status: 'active', manager: 'Directeur Administratif' },
  { id: 'bud-2', name: 'Investissements pédagogiques', code: 'BUD-PED-2026', fiscalYear: '2026-2027', category: 'Pédagogie', allocated: 450000, committed: 380000, spent: 120000, remaining: 330000, status: 'active', manager: 'Directeur des Études' },
  { id: 'bud-3', name: 'Équipements informatiques', code: 'BUD-IT-2026', fiscalYear: '2026-2027', category: 'Informatique', allocated: 300000, committed: 290000, spent: 285000, remaining: 15000, status: 'overrun', manager: 'Responsable IT' },
  { id: 'bud-4', name: 'Maintenance bâtiments', code: 'BUD-MAINT-2026', fiscalYear: '2026-2027', category: 'Maintenance', allocated: 200000, committed: 80000, spent: 45000, remaining: 155000, status: 'active', manager: 'Chef Maintenance' },
  { id: 'bud-5', name: 'Fournitures bureau', code: 'BUD-OFFICE-2026', fiscalYear: '2026-2027', category: 'Fournitures', allocated: 120000, committed: 65000, spent: 58000, remaining: 62000, status: 'active', manager: 'Secrétariat Général' },
  { id: 'bud-6', name: 'Formation continue', code: 'BUD-TRAIN-2026', fiscalYear: '2026-2027', category: 'Formation', allocated: 80000, committed: 25000, spent: 18000, remaining: 62000, status: 'active', manager: 'Gestionnaire RH' },
];

const mockPurchaseRequests: PurchaseRequest[] = [
  { id: 'pr-1', reference: 'DA-2026-045', date: '2026-11-25', requester: 'Prof. Martin', department: 'Mathématiques', items: [{ name: 'Calculatrices scientifiques x30', qty: 30, unitPrice: 180, total: 5400 }], totalAmount: 5400, status: 'approved', budgetId: 'bud-2', urgency: 'normal' },
  { id: 'pr-2', reference: 'DA-2026-046', date: '2026-11-26', requester: 'Secrétariat', department: 'Administration', items: [{ name: 'Ramettes papier A4 x50', qty: 50, unitPrice: 45, total: 2250 }, { name: 'Cartouches encre x10', qty: 10, unitPrice: 280, total: 2800 }], totalAmount: 5050, status: 'submitted', budgetId: 'bud-5', urgency: 'high' },
  { id: 'pr-3', reference: 'DA-2026-047', date: '2026-11-27', requester: 'Responsable IT', department: 'Informatique', items: [{ name: 'Ordinateurs portables x5', qty: 5, unitPrice: 8500, total: 42500 }, { name: 'Licences Windows Pro x5', qty: 5, unitPrice: 1200, total: 6000 }], totalAmount: 48500, status: 'draft', budgetId: 'bud-3', urgency: 'urgent' },
  { id: 'pr-4', reference: 'DA-2026-048', date: '2026-11-28', requester: 'Chef Maintenance', department: 'Maintenance', items: [{ name: 'Peinture intérieure 20L x10', qty: 10, unitPrice: 350, total: 3500 }, { name: 'Robinets mélangeurs x15', qty: 15, unitPrice: 180, total: 2700 }], totalAmount: 6200, status: 'approved', budgetId: 'bud-4', urgency: 'normal' },
];

const mockSuppliers: Supplier[] = [
  { id: 'sup-1', name: 'Papeterie El Maarif', code: 'SUP-001', category: 'Fournitures bureau', contact: 'M. Alami', email: 'contact@papeterie-elm.ma', phone: '05 22 12 34 56', paymentTerms: '30 jours fin de mois', rating: 4.5, isActive: true },
  { id: 'sup-2', name: 'InfoTech Distribution', code: 'SUP-002', category: 'Informatique', contact: 'Mme Benani', email: 'achats@infotech.ma', phone: '05 22 98 76 54', paymentTerms: '45 jours', rating: 4.2, isActive: true },
  { id: 'sup-3', name: 'Matériel Pédagogique SA', code: 'SUP-003', category: 'Équipements pédagogiques', contact: 'M. Cherkaoui', email: 'commercial@matped.ma', phone: '05 22 45 67 89', paymentTerms: '30 jours', rating: 4.7, isActive: true },
  { id: 'sup-4', name: 'BTP Maintenance', code: 'SUP-004', category: 'Maintenance bâtiments', contact: 'M. Doukkali', email: 'devis@btp-maint.ma', phone: '05 22 33 44 55', paymentTerms: '60 jours', rating: 3.8, isActive: true },
  { id: 'sup-5', name: 'Formation Pro', code: 'SUP-005', category: 'Formation', contact: 'Mme El Fassi', email: 'contact@formpro.ma', phone: '05 22 11 22 33', paymentTerms: 'À réception facture', rating: 4.3, isActive: true },
];

const mockOrders: Order[] = [
  { id: 'ord-1', reference: 'BC-2026-089', date: '2026-11-20', supplierId: 'sup-1', supplierName: 'Papeterie El Maarif', requestId: 'pr-1', items: [{ name: 'Calculatrices scientifiques x30', qty: 30, unitPrice: 175, total: 5250 }], totalAmount: 5250, status: 'confirmed', expectedDate: '2026-12-05' },
  { id: 'ord-2', reference: 'BC-2026-090', date: '2026-11-22', supplierId: 'sup-3', supplierName: 'Matériel Pédagogique SA', requestId: 'pr-4', items: [{ name: 'Peinture intérieure 20L x10', qty: 10, unitPrice: 340, total: 3400 }, { name: 'Robinets mélangeurs x15', qty: 15, unitPrice: 175, total: 2625 }], totalAmount: 6025, status: 'sent', expectedDate: '2026-12-10' },
  { id: 'ord-3', reference: 'BC-2026-091', date: '2026-11-25', supplierId: 'sup-2', supplierName: 'InfoTech Distribution', requestId: 'pr-3', items: [{ name: 'Ordinateurs portables x5', qty: 5, unitPrice: 8200, total: 41000 }, { name: 'Licences Windows Pro x5', qty: 5, unitPrice: 1150, total: 5750 }], totalAmount: 46750, status: 'draft', expectedDate: '2026-12-15' },
];

export default function FinanceBudgetsPage() {
  const [activeTab, setActiveTab] = React.useState('budgets');
  const [budgetFilter, setBudgetFilter] = React.useState('');
  const [budgetStatusFilter, setBudgetStatusFilter] = React.useState('all');
  const [prFilter, setPrFilter] = React.useState('');
  const [prStatusFilter, setPrStatusFilter] = React.useState('all');
  const [supplierFilter, setSupplierFilter] = React.useState('');
  const [orderFilter, setOrderFilter] = React.useState('');
  const [orderStatusFilter, setOrderStatusFilter] = React.useState('all');

  const budgetStatuses = ['all', 'draft', 'active', 'closed', 'overrun'];
  const prStatuses = ['all', 'draft', 'submitted', 'approved', 'rejected', 'ordered'];
  const orderStatuses = ['all', 'draft', 'sent', 'confirmed', 'partial', 'received', 'cancelled'];

  const filteredBudgets = mockBudgets.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(budgetFilter.toLowerCase()) || b.code.toLowerCase().includes(budgetFilter.toLowerCase());
    const matchesStatus = budgetStatusFilter === 'all' || b.status === budgetStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredPRs = mockPurchaseRequests.filter(pr => {
    const matchesSearch = pr.reference.toLowerCase().includes(prFilter.toLowerCase()) || pr.requester.toLowerCase().includes(prFilter.toLowerCase());
    const matchesStatus = prStatusFilter === 'all' || pr.status === prStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredSuppliers = mockSuppliers.filter(s => 
    s.name.toLowerCase().includes(supplierFilter.toLowerCase()) || 
    s.category.toLowerCase().includes(supplierFilter.toLowerCase())
  );

  const filteredOrders = mockOrders.filter(o => {
    const matchesSearch = o.reference.toLowerCase().includes(orderFilter.toLowerCase()) || o.supplierName.toLowerCase().includes(orderFilter.toLowerCase());
    const matchesStatus = orderStatusFilter === 'all' || o.status === orderStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const getBudgetRate = (budget: Budget) => Math.round((budget.spent / budget.allocated) * 100);
  const getBudgetRateColor = (rate: number) => rate > 90 ? 'bg-red-500' : rate > 75 ? 'bg-amber-500' : 'bg-green-500';

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Budgets, Achats & Fournisseurs</h1>
        <p className="text-sm text-slate-500">Enveloppes budgétaires, demandes d'achat, gestion fournisseurs, commandes et validation dépenses</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="budgets"><Wallet className="mr-2 h-4 w-4" /> Budgets & Enveloppes</TabsTrigger>
          <TabsTrigger value="requests"><ShoppingCart className="mr-2 h-4 w-4" /> Demandes d'achat</TabsTrigger>
          <TabsTrigger value="suppliers"><Truck className="mr-2 h-4 w-4" /> Fournisseurs & Commandes</TabsTrigger>
          <TabsTrigger value="approval"><CheckCircle className="mr-2 h-4 w-4" /> Validation dépenses</TabsTrigger>
        </TabsList>

        <TabsContent value="budgets">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Enveloppes budgétaires 2026-2027</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouvelle enveloppe</Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Rechercher nom, code..." value={budgetFilter} onChange={e => setBudgetFilter(e.target.value)} className="max-w-xs" />
                <Select value={budgetStatusFilter} onValueChange={setBudgetStatusFilter}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Tous statuts" /></SelectTrigger>
                  <SelectContent>
                    {budgetStatuses.map(s => <SelectItem key={s} value={s}>{s === 'all' ? 'Tous statuts' : s.charAt(0).toUpperCase() + s.slice(1)}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Code</TableHead>
                      <TableHead>Enveloppe</TableHead>
                      <TableHead>Catégorie</TableHead>
                      <TableHead>Alloué</TableHead>
                      <TableHead>Engagé</TableHead>
                      <TableHead>Consommé</TableHead>
                      <TableHead>Reste</TableHead>
                      <TableHead>Taux</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Responsable</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredBudgets.map(b => {
                      const rate = getBudgetRate(b);
                      return (
                        <TableRow key={b.id} className={b.status === 'overrun' ? 'bg-red-50' : ''}>
                          <TableCell className="font-mono text-xs">{b.code}</TableCell>
                          <TableCell className="font-medium">{b.name}</TableCell>
                          <TableCell><Badge variant="outline">{b.category}</Badge></TableCell>
                          <TableCell className="font-mono text-right">{b.allocated.toLocaleString()} MAD</TableCell>
                          <TableCell className="font-mono text-right">{b.committed.toLocaleString()} MAD</TableCell>
                          <TableCell className="font-mono text-right">{b.spent.toLocaleString()} MAD</TableCell>
                          <TableCell className="font-mono text-right">{b.remaining.toLocaleString()} MAD</TableCell>
                          <TableCell>
                            <div className="w-24">
                              <div className="h-2 bg-slate-200 rounded overflow-hidden">
                                <div className="h-full" style={{ width: `${rate}%`, backgroundColor: getBudgetRateColor(rate) }} />
                              </div>
                              <p className="text-xs text-slate-500 mt-1">{rate}%</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant={b.status === 'active' ? 'success' : b.status === 'overrun' ? 'destructive' : b.status === 'draft' ? 'secondary' : 'default'}>{b.status}</Badge>
                          </TableCell>
                          <TableCell className="text-sm">{b.manager}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="requests">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Demandes d'achat (DA)</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouvelle demande</Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Référence, demandeur..." value={prFilter} onChange={e => setPrFilter(e.target.value)} className="max-w-xs" />
                <Select value={prStatusFilter} onValueChange={setPrStatusFilter}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Tous statuts" /></SelectTrigger>
                  <SelectContent>
                    {prStatuses.map(s => <SelectItem key={s} value={s}>{s === 'all' ? 'Tous statuts' : s.charAt(0).toUpperCase() + s.slice(1)}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Référence</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Demandeur</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead>Articles</TableHead>
                      <TableHead>Montant</TableHead>
                      <TableHead>Budget</TableHead>
                      <TableHead>Urgence</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPRs.map(pr => {
                      const budget = mockBudgets.find(b => b.id === pr.budgetId);
                      return (
                        <TableRow key={pr.id}>
                          <TableCell className="font-mono">{pr.reference}</TableCell>
                          <TableCell className="font-mono text-xs">{pr.date}</TableCell>
                          <TableCell>{pr.requester}</TableCell>
                          <TableCell>{pr.department}</TableCell>
                          <TableCell className="max-w-xs">
                            <ul className="list-disc list-inside text-xs text-slate-600">
                              {pr.items.map((item, i) => <li key={i}>{item.name} (x{item.qty})</li>)}
                            </ul>
                          </TableCell>
                          <TableCell className="font-mono text-right">{pr.totalAmount.toLocaleString()} MAD</TableCell>
                          <TableCell className="text-xs">{budget?.code}</TableCell>
                          <TableCell>
                            <Badge variant={pr.urgency === 'urgent' ? 'destructive' : pr.urgency === 'high' ? 'default' : pr.urgency === 'normal' ? 'secondary' : 'outline'}>{pr.urgency}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant={pr.status === 'approved' ? 'success' : pr.status === 'submitted' ? 'default' : pr.status === 'rejected' ? 'destructive' : pr.status === 'ordered' ? 'success' : 'secondary'}>{pr.status}</Badge>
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

        <TabsContent value="suppliers">
          <Tabs defaultValue="suppliers" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="suppliers">Fournisseurs</TabsTrigger>
              <TabsTrigger value="orders">Commandes (BC)</TabsTrigger>
            </TabsList>
            <TabsContent value="suppliers">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Référentiel fournisseurs</CardTitle>
                  <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouveau fournisseur</Button>
                </CardHeader>
                <CardContent>
                  <Input placeholder="Rechercher nom, catégorie..." value={supplierFilter} onChange={e => setSupplierFilter(e.target.value)} className="max-w-xs mb-4" />
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Code</TableHead>
                          <TableHead>Nom</TableHead>
                          <TableHead>Catégorie</TableHead>
                          <TableHead>Contact</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Tél</TableHead>
                          <TableHead>Cond. paiement</TableHead>
                          <TableHead>Note</TableHead>
                          <TableHead>Statut</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredSuppliers.map(s => (
                          <TableRow key={s.id}>
                            <TableCell className="font-mono text-xs">{s.code}</TableCell>
                            <TableCell className="font-medium">{s.name}</TableCell>
                            <TableCell><Badge variant="outline">{s.category}</Badge></TableCell>
                            <TableCell>{s.contact}</TableCell>
                            <TableCell className="text-sm">{s.email}</TableCell>
                            <TableCell className="font-mono text-xs">{s.phone}</TableCell>
                            <TableCell className="text-sm">{s.paymentTerms}</TableCell>
                            <TableCell><span className="text-amber-600 font-bold">{'★'.repeat(Math.floor(s.rating))}{'☆'.repeat(5 - Math.floor(s.rating))}</span></TableCell>
                            <TableCell><Badge variant={s.isActive ? 'success' : 'secondary'}>{s.isActive ? 'Actif' : 'Inactif'}</Badge></TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="orders">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Bons de commande (BC)</CardTitle>
                  <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouveau BC</Button>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Input placeholder="Référence, fournisseur..." value={orderFilter} onChange={e => setOrderFilter(e.target.value)} className="max-w-xs" />
                    <Select value={orderStatusFilter} onValueChange={setOrderStatusFilter}>
                      <SelectTrigger className="w-40"><SelectValue placeholder="Tous statuts" /></SelectTrigger>
                      <SelectContent>
                        {orderStatuses.map(s => <SelectItem key={s} value={s}>{s === 'all' ? 'Tous statuts' : s.charAt(0).toUpperCase() + s.slice(1).replace('_', ' ')}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Référence</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Fournisseur</TableHead>
                          <TableHead>DA liée</TableHead>
                          <TableHead>Articles</TableHead>
                          <TableHead>Montant</TableHead>
                          <TableHead>Statut</TableHead>
                          <TableHead>Livraison prévue</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredOrders.map(o => {
                          const pr = mockPurchaseRequests.find(p => p.id === o.requestId);
                          return (
                            <TableRow key={o.id}>
                              <TableCell className="font-mono">{o.reference}</TableCell>
                              <TableCell className="font-mono text-xs">{o.date}</TableCell>
                              <TableCell>{o.supplierName}</TableCell>
                              <TableCell className="font-mono">{pr?.reference}</TableCell>
                              <TableCell className="max-w-xs">
                                <ul className="list-disc list-inside text-xs text-slate-600">
                                  {o.items.map((item, i) => <li key={i}>{item.name} (x{item.qty})</li>)}
                                </ul>
                              </TableCell>
                              <TableCell className="font-mono text-right">{o.totalAmount.toLocaleString()} MAD</TableCell>
                              <TableCell>
                                <Badge variant={o.status === 'received' ? 'success' : o.status === 'confirmed' ? 'default' : o.status === 'sent' ? 'secondary' : o.status === 'partial' ? 'default' : o.status === 'cancelled' ? 'destructive' : 'secondary'}>{o.status}</Badge>
                              </TableCell>
                              <TableCell className="font-mono text-xs">{o.expectedDate}</TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </TabsContent>

        <TabsContent value="approval">
          <Card>
            <CardHeader>
              <CardTitle>Circuit de validation des dépenses (Séparation des tâches)</CardTitle>
              <CardDescription>Demandeur → Approbateur budget → Approbateur direction → Ordonnateur → Comptable</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Étape</TableHead>
                      <TableHead>Rôle</TableHead>
                      <TableHead>Acteur</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Commentaire</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { step: 1, role: 'Demandeur', actor: 'Prof. Martin', action: 'Création DA-2026-045', date: '2026-11-25 10:30', status: 'completed', comment: 'Besoin 30 calculatrices pour 6ème' },
                      { step: 2, role: 'Responsable budget', actor: 'Dir. Études', action: 'Validation enveloppe BUD-PED', date: '2026-11-25 14:00', status: 'completed', comment: 'Enveloppe disponible: 330k MAD' },
                      { step: 3, role: 'Direction', actor: 'Dir. Général', action: 'Approbation finale', date: '2026-11-26 09:15', status: 'completed', comment: 'Validé - priorité pédagogique' },
                      { step: 4, role: 'Ordonnateur', actor: 'Propriétaire', action: 'Ordonnancement BC-2026-089', date: '2026-11-26 11:00', status: 'completed', comment: 'Émis vers Papeterie El Maarif' },
                      { step: 5, role: 'Comptable', actor: 'Comptable', action: 'Enregistrement charge', date: '2026-12-05 16:00', status: 'pending', comment: 'En attente livraison' },
                    ].map(s => (
                      <TableRow key={s.step}>
                        <TableCell className="font-mono text-center">{s.step}</TableCell>
                        <TableCell><Badge variant="outline">{s.role}</Badge></TableCell>
                        <TableCell className="font-medium">{s.actor}</TableCell>
                        <TableCell>{s.action}</TableCell>
                        <TableCell className="font-mono text-xs">{s.date}</TableCell>
                        <TableCell>
                          <Badge variant={s.status === 'completed' ? 'success' : 'secondary'}>
                            {s.status === 'completed' && <CheckCircle className="mr-1 h-3 w-3" />}
                            {s.status === 'pending' && <AlertTriangle className="mr-1 h-3 w-3" />}
                            {s.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-slate-500">{s.comment}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle>Règle des 3 acteurs distincts</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p className="text-sm text-slate-600">Demandeur ≠ Approbateur ≠ Exécutant</p>
                    <div className="p-2 rounded bg-green-50 border border-green-200">
                      <p className="font-medium text-green-800 text-sm">Conforme</p>
                      <p className="text-xs text-green-600">3 acteurs distincts identifiés</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Seuils de validation</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between"><span>{'<'} 5 000 MAD</span><span>Responsable budget seul</span></div>
                    <div className="flex justify-between"><span>5 000 - 50 000 MAD</span><span>Direction + Responsable budget</span></div>
                    <div className="flex justify-between"><span>{'>'} 50 000 MAD</span><span>Propriétaire + Direction + Resp. budget</span></div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Exceptions & Dérogations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between"><span>Urgence absolue</span><span className="text-amber-600">Ordonnateur direct</span></div>
                    <div className="flex justify-between"><span>Marchés publics</span><span className="text-blue-600">Commission d'appel d'offres</span></div>
                    <div className="flex justify-between"><span>Régie d'avance</span><span className="text-green-600">Comptable (plafond 10k)</span></div>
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