'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Award, GraduationCap, Plus, Edit, Trash2, Search, Filter, FileText, Clock, CheckCircle, AlertTriangle } from 'lucide-react';

interface Qualification {
  id: string;
  code: string;
  name: string;
  category: 'diploma' | 'certification' | 'license' | 'training' | 'competency';
  level: string;
  issuingBody: string;
  validityMonths?: number;
  requiredFor: string[];
  isActive: boolean;
}

interface EmployeeQualification {
  id: string;
  employeeId: string;
  employeeName: string;
  qualificationId: string;
  qualificationName: string;
  obtainedDate: string;
  expiryDate?: string;
  status: 'valid' | 'expiring' | 'expired' | 'pending_verification';
  documentUrl?: string;
}

const mockQualifications: Qualification[] = [
  { id: 'qual-1', code: 'DIP-CAPES', name: 'CAPES Mathématiques', category: 'diploma', level: 'Master', issuingBody: 'Éducation Nationale', requiredFor: ['Professeur Mathématiques'], isActive: true },
  { id: 'qual-2', code: 'DIP-CAPES-PHYS', name: 'CAPES Physique-Chimie', category: 'diploma', level: 'Master', issuingBody: 'Éducation Nationale', requiredFor: ['Professeur Physique-Chimie'], isActive: true },
  { id: 'qual-3', code: 'DIP-AGREG', name: 'Agrégation Mathématiques', category: 'diploma', level: 'Master', issuingBody: 'Éducation Nationale', requiredFor: ['Professeur Mathématiques (agrégé)'], isActive: true },
  { id: 'qual-4', code: 'CERT-PED', name: 'Certificat Pédagogique', category: 'certification', level: 'Licence', issuingBody: 'Ministère Formation', validityMonths: 60, requiredFor: ['Enseignant'], isActive: true },
  { id: 'qual-5', code: 'CERT-PREMIERS-SECOURS', name: 'Premiers Secours (PSC1)', category: 'certification', level: 'Niveau 1', issuingBody: 'Croix Rouge', validityMonths: 36, requiredFor: ['Enseignant', 'Surveillant', 'Personnel administratif'], isActive: true },
  { id: 'qual-6', code: 'LIC-ENSEIGNEMENT', name: 'Licence d\'enseignement', category: 'license', level: 'National', issuingBody: 'Académie', validityMonths: 12, requiredFor: ['Enseignant contractuel'], isActive: true },
  { id: 'qual-7', code: 'FORM-HACCP', name: 'Formation HACCP', category: 'training', level: 'Niveau 2', issuingBody: 'Organisme agréé', validityMonths: 24, requiredFor: ['Personnel cantine', 'Intendant'], isActive: true },
  { id: 'qual-8', code: 'COMP-GESTION-CLASSE', name: 'Gestion de classe', category: 'competency', level: 'Avancé', issuingBody: 'Interne', requiredFor: ['Enseignant', 'Directeur adjoint'], isActive: true },
  { id: 'qual-9', code: 'COMP-OUTILS-NUM', name: 'Outils numériques pédagogiques', category: 'competency', level: 'Intermédiaire', issuingBody: 'Interne', requiredFor: ['Enseignant'], isActive: true },
  { id: 'qual-10', code: 'DIP-DC', name: 'Doctorat (PhD)', category: 'diploma', level: 'Doctorat', issuingBody: 'Université', requiredFor: ['Enseignant chercheur', 'Directeur études'], isActive: true },
];

const mockEmployeeQualifications: EmployeeQualification[] = [
  { id: 'eq-1', employeeId: 'emp-1', employeeName: 'Martin Pierre', qualificationId: 'qual-1', qualificationName: 'CAPES Mathématiques', obtainedDate: '2015-07-01', status: 'valid' },
  { id: 'eq-2', employeeId: 'emp-1', employeeName: 'Martin Pierre', qualificationId: 'qual-4', qualificationName: 'Certificat Pédagogique', obtainedDate: '2015-07-01', expiryDate: '2025-07-01', status: 'expiring' },
  { id: 'eq-3', employeeId: 'emp-1', employeeName: 'Martin Pierre', qualificationId: 'qual-5', qualificationName: 'Premiers Secours (PSC1)', obtainedDate: '2023-09-01', expiryDate: '2026-09-01', status: 'valid' },
  { id: 'eq-4', employeeId: 'emp-2', employeeName: 'Dubois Marie', qualificationId: 'qual-2', qualificationName: 'CAPES Physique-Chimie', obtainedDate: '2018-07-01', status: 'valid' },
  { id: 'eq-5', employeeId: 'emp-2', employeeName: 'Dubois Marie', qualificationId: 'qual-4', qualificationName: 'Certificat Pédagogique', obtainedDate: '2018-07-01', expiryDate: '2028-07-01', status: 'valid' },
  { id: 'eq-6', employeeId: 'emp-3', employeeName: 'Bernard Ahmed', qualificationId: 'qual-3', qualificationName: 'Agrégation Mathématiques', obtainedDate: '2010-07-01', status: 'valid' },
  { id: 'eq-7', employeeId: 'emp-3', employeeName: 'Bernard Ahmed', qualificationId: 'qual-10', qualificationName: 'Doctorat (PhD)', obtainedDate: '2008-06-15', status: 'valid' },
  { id: 'eq-8', employeeId: 'emp-4', employeeName: 'Petit Sophie', qualificationId: 'qual-6', qualificationName: 'Licence d\'enseignement', obtainedDate: '2024-09-01', expiryDate: '2025-09-01', status: 'expiring' },
  { id: 'eq-9', employeeId: 'emp-5', employeeName: 'Durand Jean', qualificationId: 'qual-7', qualificationName: 'Formation HACCP', obtainedDate: '2023-01-15', expiryDate: '2025-01-15', status: 'expired' },
  { id: 'eq-10', employeeId: 'emp-6', employeeName: 'Moreau Claire', qualificationId: 'qual-8', qualificationName: 'Gestion de classe', obtainedDate: '2022-10-01', status: 'valid' },
  { id: 'eq-11', employeeId: 'emp-6', employeeName: 'Moreau Claire', qualificationId: 'qual-9', qualificationName: 'Outils numériques pédagogiques', obtainedDate: '2023-03-15', status: 'valid' },
];

export default function HRQualificationsPage() {
  const [activeTab, setActiveTab] = React.useState('catalog');
  const [qualFilter, setQualFilter] = React.useState('');
  const [qualCategoryFilter, setQualCategoryFilter] = React.useState('all');
  const [empQualFilter, setEmpQualFilter] = React.useState('');
  const [empQualStatusFilter, setEmpQualStatusFilter] = React.useState('all');

  const categories = ['all', 'diploma', 'certification', 'license', 'training', 'competency'];
  const statuses = ['all', 'valid', 'expiring', 'expired', 'pending_verification'];

  const filteredQualifications = mockQualifications.filter(q => {
    const matchesSearch = q.code.toLowerCase().includes(qualFilter.toLowerCase()) || q.name.toLowerCase().includes(qualFilter.toLowerCase());
    const matchesCategory = qualCategoryFilter === 'all' || q.category === qualCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  const filteredEmpQuals = mockEmployeeQualifications.filter(eq => {
    const matchesSearch = eq.employeeName.toLowerCase().includes(empQualFilter.toLowerCase()) || eq.qualificationName.toLowerCase().includes(empQualFilter.toLowerCase());
    const matchesStatus = empQualStatusFilter === 'all' || eq.status === empQualStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const categoryLabels: Record<string, string> = {
    diploma: 'Diplôme',
    certification: 'Certification',
    license: 'Licence/Habilitation',
    training: 'Formation',
    competency: 'Compétence',
  };

  const categoryColors: Record<string, string> = {
    diploma: 'bg-blue-100 text-blue-700',
    certification: 'bg-green-100 text-green-700',
    license: 'bg-purple-100 text-purple-700',
    training: 'bg-amber-100 text-amber-700',
    competency: 'bg-pink-100 text-pink-700',
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Qualifications & Certifications du personnel</h1>
        <p className="text-sm text-slate-500">Référentiel des qualifications, suivi validités, alertes expiration et conformité poste</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="catalog"><Award className="mr-2 h-4 w-4" /> Référentiel qualifications ({mockQualifications.length})</TabsTrigger>
          <TabsTrigger value="tracking"><GraduationCap className="mr-2 h-4 w-4" /> Suivi par collaborateur ({mockEmployeeQualifications.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="catalog">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Catalogue des qualifications requises</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouvelle qualification</Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Rechercher code, nom, organisme..." value={qualFilter} onChange={e => setQualFilter(e.target.value)} className="max-w-xs" />
                <Select value={qualCategoryFilter} onValueChange={setQualCategoryFilter}>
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
                      <TableHead>Nom</TableHead>
                      <TableHead>Catégorie</TableHead>
                      <TableHead>Niveau</TableHead>
                      <TableHead>Organisme émetteur</TableHead>
                      <TableHead>Validité</TableHead>
                      <TableHead>Requis pour</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredQualifications.map(q => (
                      <TableRow key={q.id}>
                        <TableCell className="font-mono text-xs">{q.code}</TableCell>
                        <TableCell className="font-medium">{q.name}</TableCell>
                        <TableCell>
                          <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${categoryColors[q.category]}`}>
                            {categoryLabels[q.category]}
                          </span>
                        </TableCell>
                        <TableCell>{q.level}</TableCell>
                        <TableCell className="text-sm">{q.issuingBody}</TableCell>
                        <TableCell className="font-mono text-xs">{q.validityMonths ? `${q.validityMonths} mois` : 'Permanente'}</TableCell>
                        <TableCell className="max-w-xs">
                          <div className="flex flex-wrap gap-1">
                            {q.requiredFor.map(r => <Badge key={r} variant="outline" className="text-xs">{r}</Badge>)}
                          </div>
                        </TableCell>
                        <TableCell><Badge variant={q.isActive ? 'success' : 'secondary'}>{q.isActive ? 'Active' : 'Inactive'}</Badge></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tracking">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Qualifications des collaborateurs</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Ajouter qualification</Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Collaborateur, qualification..." value={empQualFilter} onChange={e => setEmpQualFilter(e.target.value)} className="max-w-xs" />
                <Select value={empQualStatusFilter} onValueChange={setEmpQualStatusFilter}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Tous statuts" /></SelectTrigger>
                  <SelectContent>
                    {statuses.map(s => <SelectItem key={s} value={s}>{s === 'all' ? 'Tous statuts' : s.charAt(0).toUpperCase() + s.slice(1).replace('_', ' ')}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Collaborateur</TableHead>
                      <TableHead>Qualification</TableHead>
                      <TableHead>Date obtention</TableHead>
                      <TableHead>Expiration</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Document</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredEmpQuals.map(eq => {
                      const isExpiring = eq.status === 'expiring';
                      const isExpired = eq.status === 'expired';
                      return (
                        <TableRow key={eq.id} className={isExpired ? 'bg-red-50' : isExpiring ? 'bg-amber-50' : ''}>
                          <TableCell className="font-medium">{eq.employeeName}</TableCell>
                          <TableCell>{eq.qualificationName}</TableCell>
                          <TableCell className="font-mono text-xs">{eq.obtainedDate}</TableCell>
                          <TableCell className="font-mono text-xs">{eq.expiryDate || '—'}</TableCell>
                          <TableCell>
                            <Badge variant={eq.status === 'valid' ? 'success' : eq.status === 'expiring' ? 'default' : eq.status === 'expired' ? 'destructive' : 'secondary'}>
                              {eq.status === 'expiring' && <AlertTriangle className="mr-1 h-3 w-3" />}
                              {eq.status === 'expired' && <AlertTriangle className="mr-1 h-3 w-3" />}
                              {eq.status === 'valid' && <CheckCircle className="mr-1 h-3 w-3" />}
                              {eq.status.replace('_', ' ')}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {eq.documentUrl ? (
                              <Button variant="ghost" size="icon"><FileText className="h-4 w-4" /></Button>
                            ) : (
                              <span className="text-slate-400 text-xs">—</span>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Alertes validités</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-4 rounded-lg border border-amber-200 bg-amber-50">
                  <h4 className="font-semibold text-amber-800 flex items-center gap-2"><AlertTriangle className="h-5 w-5" /> À renouveler (&lt; 3 mois)</h4>
                  <ul className="text-sm text-amber-700 mt-2 space-y-1">
                    <li>Martin Pierre - Certificat Pédagogique (exp. 07/2025)</li>
                    <li>Petit Sophie - Licence enseignement (exp. 09/2025)</li>
                  </ul>
                </div>
                <div className="p-4 rounded-lg border border-red-200 bg-red-50">
                  <h4 className="font-semibold text-red-800 flex items-center gap-2"><AlertTriangle className="h-5 w-5" /> Expirées</h4>
                  <ul className="text-sm text-red-700 mt-2 space-y-1">
                    <li>Durand Jean - Formation HACCP (exp. 01/2025)</li>
                  </ul>
                </div>
                <div className="p-4 rounded-lg border border-green-200 bg-green-50">
                  <h4 className="font-semibold text-green-800 flex items-center gap-2"><CheckCircle className="h-5 w-5" /> Conformes</h4>
                  <p className="text-sm text-green-700 mt-2">95% des qualifications à jour</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}