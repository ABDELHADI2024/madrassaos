'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Briefcase, Clock, Plus, Edit, Trash2, Search, Filter, FileText, ArrowUp, ArrowDown, Building2 } from 'lucide-react';

interface CareerEntry {
  id: string;
  employeeId: string;
  employeeName: string;
  startDate: string;
  endDate?: string;
  position: string;
  department: string;
  establishment: string;
  contractType: 'CDI' | 'CDD' | 'Vacataire' | 'Stage' | 'Fonctionnaire';
  grade?: string;
  echelon?: string;
  salaryIndex?: number;
  reason?: string;
  isCurrent: boolean;
}

const mockCareerHistory: CareerEntry[] = [
  { id: 'car-1', employeeId: 'emp-1', employeeName: 'Martin Pierre', startDate: '2015-09-01', position: 'Professeur Mathématiques', department: 'Mathématiques', establishment: 'Lycée Principal', contractType: 'Fonctionnaire', grade: 'Certifié', echelon: 8, salaryIndex: 542, isCurrent: true },
  { id: 'car-2', employeeId: 'emp-1', employeeName: 'Martin Pierre', startDate: '2012-09-01', endDate: '2015-08-31', position: 'Professeur Stagiaire', department: 'Mathématiques', establishment: 'Collège Annexe', contractType: 'Stagiaire', grade: 'Stagiaire', echelon: 1, salaryIndex: 395, isCurrent: false, reason: 'Titularisation' },
  { id: 'car-3', employeeId: 'emp-1', employeeName: 'Martin Pierre', startDate: '2010-09-01', endDate: '2012-06-30', position: 'Master MEEF', department: 'Formation', establishment: 'INSPE', contractType: 'Stage', isCurrent: false, reason: 'Fin d\'études' },
  { id: 'car-4', employeeId: 'emp-2', employeeName: 'Dubois Marie', startDate: '2018-09-01', position: 'Professeur Physique-Chimie', department: 'Sciences', establishment: 'Lycée Principal', contractType: 'Fonctionnaire', grade: 'Certifié', echelon: 5, salaryIndex: 487, isCurrent: true },
  { id: 'car-5', employeeId: 'emp-2', employeeName: 'Dubois Marie', startDate: '2016-09-01', endDate: '2018-08-31', position: 'Professeur Contractuelle', department: 'Sciences', establishment: 'Collège Centre', contractType: 'CDD', grade: 'Contractuel', echelon: 2, salaryIndex: 395, isCurrent: false, reason: 'Réussite concours' },
  { id: 'car-6', employeeId: 'emp-3', employeeName: 'Bernard Ahmed', startDate: '2010-09-01', position: 'Professeur Agrégé Mathématiques', department: 'Mathématiques', establishment: 'Lycée Principal', contractType: 'Fonctionnaire', grade: 'Agrégé', echelon: 10, salaryIndex: 782, isCurrent: true },
  { id: 'car-7', employeeId: 'emp-3', employeeName: 'Bernard Ahmed', startDate: '2005-09-01', endDate: '2010-08-31', position: 'Professeur Certifié', department: 'Mathématiques', establishment: 'Lycée Régional', contractType: 'Fonctionnaire', grade: 'Certifié', echelon: 7, salaryIndex: 542, isCurrent: false, reason: 'Réussite agrégation' },
  { id: 'car-8', employeeId: 'emp-3', employeeName: 'Bernard Ahmed', startDate: '2002-09-01', endDate: '2005-08-31', position: 'Doctorant / ATER', department: 'Recherche', establishment: 'Université', contractType: 'CDD', isCurrent: false, reason: 'Obtention doctorat' },
  { id: 'car-9', employeeId: 'emp-4', employeeName: 'Petit Sophie', startDate: '2024-09-01', position: 'Professeur Contractuelle Anglais', department: 'Langues', establishment: 'Lycée Principal', contractType: 'CDD', grade: 'Contractuel', echelon: 1, salaryIndex: 395, isCurrent: true },
  { id: 'car-10', employeeId: 'emp-5', employeeName: 'Durand Jean', startDate: '2020-01-15', position: 'Intendant / Agent Cantine', department: 'Logistique', establishment: 'Lycée Principal', contractType: 'CDI', grade: 'Agent de maîtrise', echelon: 4, salaryIndex: 365, isCurrent: true },
  { id: 'car-11', employeeId: 'emp-5', employeeName: 'Durand Jean', startDate: '2015-09-01', endDate: '2020-01-14', position: 'Agent d\'entretien', department: 'Logistique', establishment: 'Collège Annexe', contractType: 'CDI', grade: 'Agent de service', echelon: 2, salaryIndex: 332, isCurrent: false, reason: 'Promotion interne' },
];

export default function HRCareerPage() {
  const [activeTab, setActiveTab] = React.useState('timeline');
  const [empFilter, setEmpFilter] = React.useState('');
  const [establishmentFilter, setEstablishmentFilter] = React.useState('all');
  const [contractFilter, setContractFilter] = React.useState('all');

  const establishments = ['all', 'Lycée Principal', 'Collège Annexe', 'Collège Centre', 'Lycée Régional', 'INSPE', 'Université'];
  const contractTypes = ['all', 'Fonctionnaire', 'CDI', 'CDD', 'Stagiaire', 'Vacataire'];

  const filteredHistory = mockCareerHistory.filter(c => {
    const matchesEmp = c.employeeName.toLowerCase().includes(empFilter.toLowerCase());
    const matchesEst = establishmentFilter === 'all' || c.establishment === establishmentFilter;
    const matchesContract = contractFilter === 'all' || c.contractType === contractFilter;
    return matchesEmp && matchesEst && matchesContract;
  });

  const getEmployeeTimeline = (employeeId: string) => 
    mockCareerHistory.filter(c => c.employeeId === employeeId).sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());

  const employees = [...new Set(mockCareerHistory.map(c => ({ id: c.employeeId, name: c.employeeName })))];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Historique professionnel & Carrière</h1>
        <p className="text-sm text-slate-500">Parcours complet, mobilités, promotions, titularisations et évolution indiciaire</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="timeline"><Clock className="mr-2 h-4 w-4" /> Frise chronologique</TabsTrigger>
          <TabsTrigger value="byEmployee"><Briefcase className="mr-2 h-4 w-4" /> Par collaborateur ({employees.length})</TabsTrigger>
          <TabsTrigger value="list"><Building2 className="mr-2 h-4 w-4" /> Registre complet ({mockCareerHistory.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="timeline">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Sélectionner un collaborateur</CardTitle>
            </CardHeader>
            <CardContent>
              <Select onValueChange={setEmpFilter}>
                <SelectTrigger className="w-72"><SelectValue placeholder="Choisir un collaborateur..." /></SelectTrigger>
                <SelectContent>
                  {employees.map(e => <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {empFilter && (
            <Card>
              <CardHeader>
                <CardTitle>Parcours de {mockCareerHistory.find(c => c.employeeId === empFilter)?.employeeName}</CardTitle>
                <CardDescription>Ordre antéchronologique (plus récent en premier)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative pl-4 border-l-2 border-slate-200">
                  {getEmployeeTimeline(empFilter).map((entry, idx) => (
                    <div key={entry.id} className="relative mb-6 last:mb-0">
                      <div className="absolute left-[-14px] top-1 w-4 h-4 rounded-full border-2 border-brand-primary bg-white z-10" />
                      <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold text-slate-900">{entry.position}</span>
                              <Badge variant={entry.isCurrent ? 'success' : 'outline'} className="text-xs">{entry.contractType}</Badge>
                              {entry.isCurrent && <span className="text-green-600 text-xs font-medium">● Poste actuel</span>}
                            </div>
                            <p className="text-sm text-slate-600">{entry.department} · {entry.establishment}</p>
                            {entry.grade && <p className="text-xs text-slate-500">Grade: {entry.grade} · Échelon: {entry.echelon} · Indice: {entry.salaryIndex}</p>}
                            <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                              <span><Clock className="mr-1 h-3 w-3" /> {entry.startDate} {entry.endDate ? `→ ${entry.endDate}` : ' → aujourd\'hui'}</span>
                              {entry.reason && <span className="text-amber-600"><ArrowUp className="mr-1 h-3 w-3" /> {entry.reason}</span>}
                            </div>
                          </div>
                          <div className="text-right text-sm text-slate-400">
                            {entry.isCurrent ? (
                              <span className="font-medium text-brand-primary">En poste</span>
                            ) : (
                              <span>Durée: {Math.round((new Date(entry.endDate || Date.now()).getTime() - new Date(entry.startDate).getTime()) / (365.25 * 24 * 60 * 60 * 1000) * 10) / 10} ans</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="byEmployee">
          <Card>
            <CardHeader>
              <CardTitle>Résumé par collaborateur</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Collaborateur</TableHead>
                      <TableHead>Poste actuel</TableHead>
                      <TableHead>Établissement</TableHead>
                      <TableHead>Contrat</TableHead>
                      <TableHead>Grade</TableHead>
                      <TableHead>Échelon</TableHead>
                      <TableHead>Indice</TableHead>
                      <TableHead>Ancienneté</TableHead>
                      <TableHead>Nb postes</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {employees.map(emp => {
                      const timeline = getEmployeeTimeline(emp.id);
                      const current = timeline.find(e => e.isCurrent);
                      const totalYears = timeline.reduce((acc, e) => {
                        const start = new Date(e.startDate);
                        const end = e.endDate ? new Date(e.endDate) : new Date();
                        return acc + (end.getTime() - start.getTime()) / (365.25 * 24 * 60 * 60 * 1000);
                      }, 0);
                      return (
                        <TableRow key={emp.id}>
                          <TableCell className="font-medium">{emp.name}</TableCell>
                          <TableCell>{current?.position || '—'}</TableCell>
                          <TableCell>{current?.establishment || '—'}</TableCell>
                          <TableCell><Badge variant="outline">{current?.contractType || '—'}</Badge></TableCell>
                          <TableCell>{current?.grade || '—'}</TableCell>
                          <TableCell className="text-center">{current?.echelon || '—'}</TableCell>
                          <TableCell className="font-mono text-right">{current?.salaryIndex || '—'}</TableCell>
                          <TableCell>{totalYears.toFixed(1)} ans</TableCell>
                          <TableCell className="text-center">{timeline.length}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="list">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Registre complet des mouvements</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouvelle entrée</Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Collaborateur, poste..." value={empFilter} onChange={e => setEmpFilter(e.target.value)} className="max-w-xs" />
                <Select value={establishmentFilter} onValueChange={setEstablishmentFilter}>
                  <SelectTrigger className="w-48"><SelectValue placeholder="Tous établissements" /></SelectTrigger>
                  <SelectContent>
                    {establishments.map(e => <SelectItem key={e} value={e}>{e === 'all' ? 'Tous établissements' : e}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Select value={contractFilter} onValueChange={setContractFilter}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Tous contrats" /></SelectTrigger>
                  <SelectContent>
                    {contractTypes.map(c => <SelectItem key={c} value={c}>{c === 'all' ? 'Tous contrats' : c}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Collaborateur</TableHead>
                      <TableHead>Poste</TableHead>
                      <TableHead>Département</TableHead>
                      <TableHead>Établissement</TableHead>
                      <TableHead>Contrat</TableHead>
                      <TableHead>Grade</TableHead>
                      <TableHead>Dates</TableHead>
                      <TableHead>Motif</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockCareerHistory
                      .filter(c => 
                        c.employeeName.toLowerCase().includes(empFilter.toLowerCase()) &&
                        (establishmentFilter === 'all' || c.establishment === establishmentFilter) &&
                        (contractFilter === 'all' || c.contractType === contractFilter)
                      )
                      .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())
                      .map(c => (
                        <TableRow key={c.id} className={c.isCurrent ? 'bg-green-50' : ''}>
                          <TableCell className="font-medium">{c.employeeName}</TableCell>
                          <TableCell>{c.position}</TableCell>
                          <TableCell>{c.department}</TableCell>
                          <TableCell>{c.establishment}</TableCell>
                          <TableCell><Badge variant="outline">{c.contractType}</Badge></TableCell>
                          <TableCell>{c.grade || '—'}</TableCell>
                          <TableCell className="font-mono text-xs">
                            {c.startDate} {c.endDate ? `→ ${c.endDate}` : ' → aujourd\'hui'}
                          </TableCell>
                          <TableCell className="text-sm text-slate-500">{c.reason || '—'}</TableCell>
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