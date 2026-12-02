'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Briefcase, UserPlus, Users, Plus, Edit, Trash2, Search, Filter, FileText, Clock, CheckCircle, AlertTriangle, Eye, Mail, Phone, Download } from 'lucide-react';

interface JobPosting {
  id: string;
  reference: string;
  title: string;
  department: string;
  contractType: 'CDI' | 'CDD' | 'Vacataire' | 'Fonctionnaire' | 'Stage';
  grade?: string;
  location: string;
  description: string;
  requirements: string[];
  salaryRange: string;
  publishedDate: string;
  closingDate: string;
  status: 'draft' | 'published' | 'closed' | 'filled' | 'cancelled';
  applicationsCount: number;
  hiringManager: string;
}

interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  candidateName: string;
  email: string;
  phone: string;
  cvUrl?: string;
  coverLetter?: string;
  appliedDate: string;
  status: 'received' | 'screening' | 'interview' | 'assessment' | 'offer' | 'hired' | 'rejected' | 'withdrawn';
  currentStage: string;
  nextAction?: string;
  nextActionDate?: string;
}

interface Interview {
  id: string;
  applicationId: string;
  candidateName: string;
  jobTitle: string;
  type: 'phone' | 'video' | 'in_person' | 'panel' | 'technical';
  scheduledDate: string;
  duration: number;
  interviewers: string[];
  location: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
  feedback?: string;
  rating?: number;
}

const mockJobPostings: JobPosting[] = [
  { id: 'job-1', reference: 'REC-2026-015', title: 'Professeur de Mathématiques', department: 'Mathématiques', contractType: 'Fonctionnaire', grade: 'Certifié', location: 'Lycée Principal', description: 'Enseignement mathématiques niveaux seconde à terminale. Participation aux conseils de classe, examens, activités pédagogiques.', requirements: ['CAPES/Agrégation Mathématiques', 'Expérience enseignement secondaire', 'Maîtrise outils numériques'], salaryRange: '7 000 - 12 000 MAD selon grade/échelon', publishedDate: '2026-11-01', closingDate: '2026-12-15', status: 'published', applicationsCount: 12, hiringManager: 'Directeur des Études' },
  { id: 'job-2', reference: 'REC-2026-016', title: 'Professeur de Physique-Chimie', department: 'Sciences', contractType: 'CDD', grade: 'Certifié', location: 'Lycée Principal', description: 'Remplacement congé maternité (6 mois). Enseignement physique-chimie 1ère/Terminale.', requirements: ['CAPES Physique-Chimie', 'Disponibilité immédiate'], salaryRange: '7 000 - 9 500 MAD', publishedDate: '2026-11-10', closingDate: '2026-11-30', status: 'published', applicationsCount: 8, hiringManager: 'Directeur des Études' },
  { id: 'job-3', reference: 'REC-2026-017', title: 'Intendant / Gestionnaire Logistique', department: 'Logistique', contractType: 'CDI', location: 'Lycée Principal', description: 'Gestion cantine, transport, maintenance, sécurité, achats. Encadrement personnel logistique.', requirements: ['Bac+3 Gestion/Logistique', 'Expérience 3+ ans', 'Permis B', 'HACCP'], salaryRange: '8 000 - 11 000 MAD', publishedDate: '2026-11-15', closingDate: '2026-12-31', status: 'published', applicationsCount: 5, hiringManager: 'Directeur Administratif' },
  { id: 'job-4', reference: 'REC-2026-018', title: 'Assistant Pédagogique (Vacataire)', department: 'Pédagogie', contractType: 'Vacataire', location: 'Collège Annexe', description: 'Soutien scolaire, aide aux devoirs, surveillance études dirigées. 15h/semaine.', requirements: ['Niveau Licence minimum', 'Pédagogie', 'Disponibilité soirs/weekends'], salaryRange: '80 - 120 MAD/h', publishedDate: '2026-11-20', closingDate: '2026-12-20', status: 'draft', applicationsCount: 0, hiringManager: 'Directeur Adjoint' },
  { id: 'job-5', reference: 'REC-2026-014', title: 'Comptable', department: 'Finance', contractType: 'CDI', location: 'Lycée Principal', description: 'Comptabilité générale, analytique, trésorerie, déclarations fiscales, paie.', requirements: ['DCG/DSCG', 'Expérience 2+ ans', 'Sage/CEGID'], salaryRange: '9 000 - 13 000 MAD', publishedDate: '2026-10-01', closingDate: '2026-10-31', status: 'filled', applicationsCount: 15, hiringManager: 'DAF' },
];

const mockApplications: Application[] = [
  { id: 'app-1', jobId: 'job-1', jobTitle: 'Professeur de Mathématiques', candidateName: 'Alami Youssef', email: 'youssef.alami@email.ma', phone: '06 12 34 56 78', appliedDate: '2026-11-05', status: 'interview', currentStage: 'Entretien technique', nextAction: 'Entretien direction', nextActionDate: '2026-12-05' },
  { id: 'app-2', jobId: 'job-1', jobTitle: 'Professeur de Mathématiques', candidateName: 'Benani Fatima', email: 'fatima.benani@email.ma', phone: '06 23 45 67 89', appliedDate: '2026-11-08', status: 'screening', currentStage: 'Analyse dossier', nextAction: 'Appel téléphonique', nextActionDate: '2026-12-02' },
  { id: 'app-3', jobId: 'job-1', jobTitle: 'Professeur de Mathématiques', candidateName: 'Cherkaoui Ahmed', email: 'ahmed.cherkaoui@email.ma', phone: '06 34 56 78 90', appliedDate: '2026-11-10', status: 'received', currentStage: 'Réception', nextAction: 'Préqualification', nextActionDate: '2026-12-01' },
  { id: 'app-4', jobId: 'job-2', jobTitle: 'Professeur de Physique-Chimie', candidateName: 'Doukkali Samir', email: 'samir.doukkali@email.ma', phone: '06 45 67 89 01', appliedDate: '2026-11-12', status: 'assessment', currentStage: 'Épreuve écrite', nextAction: 'Correction', nextActionDate: '2026-11-28' },
  { id: 'app-5', jobId: 'job-3', jobTitle: 'Intendant / Gestionnaire Logistique', candidateName: 'El Fassi Leila', email: 'leila.elfassi@email.ma', phone: '06 56 78 90 12', appliedDate: '2026-11-18', status: 'interview', currentStage: 'Entretien RH', nextAction: 'Entretien direction', nextActionDate: '2026-12-10' },
  { id: 'app-6', jobId: 'job-5', jobTitle: 'Comptable', candidateName: 'Fassi Hicham', email: 'hicham.fassi@email.ma', phone: '06 67 89 01 23', appliedDate: '2026-10-05', status: 'hired', currentStage: 'Embauché', nextAction: 'Intégration', nextActionDate: '2026-11-15' },
];

const mockInterviews: Interview[] = [
  { id: 'int-1', applicationId: 'app-1', candidateName: 'Alami Youssef', jobTitle: 'Professeur de Mathématiques', type: 'in_person', scheduledDate: '2026-12-05 10:00', duration: 60, interviewers: ['Directeur Études', 'Prof. Mathématiques Senior'], location: 'Salle de réunion A', status: 'scheduled' },
  { id: 'int-2', applicationId: 'app-4', candidateName: 'Doukkali Samir', jobTitle: 'Professeur de Physique-Chimie', type: 'technical', scheduledDate: '2026-11-25 14:00', duration: 90, interviewers: ['Prof. Physique Senior', 'Directeur Études'], location: 'Labo Physique', status: 'completed', feedback: 'Bonnes connaissances théoriques, pédagogie à approfondir', rating: 4 },
  { id: 'int-3', applicationId: 'app-5', candidateName: 'El Fassi Leila', jobTitle: 'Intendant / Gestionnaire Logistique', type: 'panel', scheduledDate: '2026-12-10 09:30', duration: 75, interviewers: ['DRH', 'Directeur Admin', 'Intendant sortant'], location: 'Salle de réunion B', status: 'scheduled' },
  { id: 'int-4', applicationId: 'app-2', candidateName: 'Benani Fatima', jobTitle: 'Professeur de Mathématiques', type: 'phone', scheduledDate: '2026-12-02 11:00', duration: 30, interviewers: ['Directeur Études'], location: 'Téléphone', status: 'scheduled' },
];

export default function HRRecruitmentPage() {
  const [activeTab, setActiveTab] = React.useState('postings');
  const [jobFilter, setJobFilter] = React.useState('');
  const [jobStatusFilter, setJobStatusFilter] = React.useState('all');
  const [appFilter, setAppFilter] = React.useState('');
  const [appStatusFilter, setAppStatusFilter] = React.useState('all');
  const [intFilter, setIntFilter] = React.useState('');

  const jobStatuses = ['all', 'draft', 'published', 'closed', 'filled', 'cancelled'];
  const appStatuses = ['all', 'received', 'screening', 'interview', 'assessment', 'offer', 'hired', 'rejected', 'withdrawn'];
  const intStatuses = ['all', 'scheduled', 'completed', 'cancelled', 'rescheduled'];

  const filteredJobs = mockJobPostings.filter(j => {
    const matchesSearch = j.title.toLowerCase().includes(jobFilter.toLowerCase()) || j.department.toLowerCase().includes(jobFilter.toLowerCase());
    const matchesStatus = jobStatusFilter === 'all' || j.status === jobStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredApps = mockApplications.filter(a => {
    const matchesSearch = a.candidateName.toLowerCase().includes(appFilter.toLowerCase()) || a.jobTitle.toLowerCase().includes(appFilter.toLowerCase());
    const matchesStatus = appStatusFilter === 'all' || a.status === appStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredInterviews = mockInterviews.filter(i => {
    const matchesSearch = i.candidateName.toLowerCase().includes(intFilter.toLowerCase()) || i.jobTitle.toLowerCase().includes(intFilter.toLowerCase());
    return matchesSearch;
  });

  type BadgeVariant = React.ComponentProps<typeof Badge>['variant'];

  const getStageColor = (stage: string): BadgeVariant => {
    const colors: Record<string, BadgeVariant> = {
      received: 'secondary',
      screening: 'default',
      interview: 'default',
      assessment: 'default',
      offer: 'success',
      hired: 'success',
      rejected: 'destructive',
      withdrawn: 'secondary',
    };
    return colors[stage] || 'secondary';
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Recrutement — Offres, Candidatures, Entretiens & Évaluations</h1>
        <p className="text-sm text-slate-500">Cycle complet : publication, réception, préqualification, entretiens, tests, décision, intégration</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="postings"><Briefcase className="mr-2 h-4 w-4" /> Offres d'emploi ({mockJobPostings.length})</TabsTrigger>
          <TabsTrigger value="applications"><UserPlus className="mr-2 h-4 w-4" /> Candidatures ({mockApplications.length})</TabsTrigger>
          <TabsTrigger value="interviews"><Users className="mr-2 h-4 w-4" /> Entretiens ({mockInterviews.length})</TabsTrigger>
          <TabsTrigger value="pipeline"><FileText className="mr-2 h-4 w-4" /> Pipeline & KPIs</TabsTrigger>
        </TabsList>

        <TabsContent value="postings">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Offres d'emploi</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouvelle offre</Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Titre, département..." value={jobFilter} onChange={e => setJobFilter(e.target.value)} className="max-w-xs" />
                <Select value={jobStatusFilter} onValueChange={setJobStatusFilter}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Tous statuts" /></SelectTrigger>
                  <SelectContent>
                    {jobStatuses.map(s => <SelectItem key={s} value={s}>{s === 'all' ? 'Tous statuts' : s.charAt(0).toUpperCase() + s.slice(1)}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Référence</TableHead>
                      <TableHead>Titre du poste</TableHead>
                      <TableHead>Département</TableHead>
                      <TableHead>Contrat</TableHead>
                      <TableHead>Localisation</TableHead>
                      <TableHead>Salaire</TableHead>
                      <TableHead>Publié le</TableHead>
                      <TableHead>Clôture</TableHead>
                      <TableHead>Candidatures</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredJobs.map(j => (
                      <TableRow key={j.id}>
                        <TableCell className="font-mono text-xs">{j.reference}</TableCell>
                        <TableCell className="font-medium">{j.title}</TableCell>
                        <TableCell>{j.department}</TableCell>
                        <TableCell><Badge variant="outline">{j.contractType}</Badge></TableCell>
                        <TableCell>{j.location}</TableCell>
                        <TableCell className="font-mono text-sm">{j.salaryRange}</TableCell>
                        <TableCell className="font-mono text-xs">{j.publishedDate}</TableCell>
                        <TableCell className="font-mono text-xs">{j.closingDate}</TableCell>
                        <TableCell className="text-center font-bold">{j.applicationsCount}</TableCell>
                        <TableCell>
                          <Badge variant={j.status === 'published' ? 'success' : j.status === 'filled' ? 'default' : j.status === 'draft' ? 'secondary' : j.status === 'closed' ? 'default' : 'destructive'}>
                            {j.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="applications">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Gestion des candidatures</CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" /> Export</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Candidat, poste..." value={appFilter} onChange={e => setAppFilter(e.target.value)} className="max-w-xs" />
                <Select value={appStatusFilter} onValueChange={setAppStatusFilter}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Tous statuts" /></SelectTrigger>
                  <SelectContent>
                    {appStatuses.map(s => <SelectItem key={s} value={s}>{s === 'all' ? 'Tous statuts' : s.charAt(0).toUpperCase() + s.slice(1).replace('_', ' ')}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Candidat</TableHead>
                      <TableHead>Poste</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Date dépôt</TableHead>
                      <TableHead>Étape actuelle</TableHead>
                      <TableHead>Prochaine action</TableHead>
                      <TableHead>Échéance</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredApps.map(a => (
                      <TableRow key={a.id}>
                        <TableCell className="font-medium">{a.candidateName}</TableCell>
                        <TableCell>{a.jobTitle}</TableCell>
                        <TableCell className="text-sm">
                          <div><Mail className="mr-1 h-3 w-3 inline" /> {a.email}</div>
                          <div><Phone className="mr-1 h-3 w-3 inline" /> {a.phone}</div>
                        </TableCell>
                        <TableCell className="font-mono text-xs">{a.appliedDate}</TableCell>
                        <TableCell>
                          <Badge variant={getStageColor(a.status)}>{a.currentStage}</Badge>
                        </TableCell>
                        <TableCell className="text-sm">{a.nextAction || '—'}</TableCell>
                        <TableCell className="font-mono text-xs">{a.nextActionDate || '—'}</TableCell>
                        <TableCell>
                          <Badge variant={getStageColor(a.status)}>
                            {a.status === 'hired' && <CheckCircle className="mr-1 h-3 w-3" />}
                            {a.status === 'rejected' && <AlertTriangle className="mr-1 h-3 w-3" />}
                            {a.status.replace('_', ' ')}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="interviews">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Planification des entretiens</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Planifier</Button>
            </CardHeader>
            <CardContent>
              <Input placeholder="Filtrer candidat, poste..." value={intFilter} onChange={e => setIntFilter(e.target.value)} className="max-w-xs mb-4" />
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Candidat</TableHead>
                      <TableHead>Poste</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Date / Heure</TableHead>
                      <TableHead>Durée</TableHead>
                      <TableHead>Jury</TableHead>
                      <TableHead>Lieu</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Note</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredInterviews.map(i => (
                      <TableRow key={i.id}>
                        <TableCell className="font-medium">{i.candidateName}</TableCell>
                        <TableCell>{i.jobTitle}</TableCell>
                        <TableCell><Badge variant={i.type === 'in_person' ? 'default' : i.type === 'video' ? 'success' : i.type === 'phone' ? 'secondary' : 'outline'}>{i.type}</Badge></TableCell>
                        <TableCell className="font-mono text-xs">{i.scheduledDate}</TableCell>
                        <TableCell className="text-center">{i.duration} min</TableCell>
                        <TableCell className="max-w-xs">
                          <div className="flex flex-wrap gap-1">
                            {i.interviewers.map((ir, idx) => <Badge key={idx} variant="outline" className="text-xs">{ir}</Badge>)}
                          </div>
                        </TableCell>
                        <TableCell>{i.location}</TableCell>
                        <TableCell>
                          <Badge variant={i.status === 'completed' ? 'success' : i.status === 'scheduled' ? 'default' : i.status === 'cancelled' ? 'destructive' : 'secondary'}>{i.status}</Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          {i.rating ? `${i.rating}/5` : '—'}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pipeline">
          <Card>
            <CardHeader>
              <CardTitle>Pipeline de recrutement & KPIs</CardTitle>
              <CardDescription>Vue d'ensemble du funnel de recrutement</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-5">
                <Card>
                  <CardContent className="text-center">
                    <p className="text-3xl font-bold text-brand-primary">25</p>
                    <p className="text-sm text-slate-500">Offres publiées</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="text-center">
                    <p className="text-3xl font-bold text-blue-600">187</p>
                    <p className="text-sm text-slate-500">Candidatures reçues</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="text-center">
                    <p className="text-3xl font-bold text-amber-600">42</p>
                    <p className="text-sm text-slate-500">En entretien</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="text-center">
                    <p className="text-3xl font-bold text-green-600">18</p>
                    <p className="text-sm text-slate-500">Embauchés</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="text-center">
                    <p className="text-3xl font-bold text-red-600">5</p>
                    <p className="text-sm text-slate-500">Postes vacants</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Funnel de conversion</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { stage: 'Candidatures reçues', count: 187, rate: 100 },
                    { stage: 'Préqualification téléphone', count: 98, rate: 52 },
                    { stage: 'Entretien technique', count: 42, rate: 22 },
                    { stage: 'Évaluation / Test', count: 28, rate: 15 },
                    { stage: 'Entretien direction', count: 22, rate: 12 },
                    { stage: 'Proposition d\'embauche', count: 20, rate: 11 },
                    { stage: 'Embauchés', count: 18, rate: 10 },
                  ].map((f, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-48 text-right text-sm font-medium">{f.stage}</div>
                      <div className="flex-1 h-6 bg-slate-200 rounded overflow-hidden">
                        <div className="h-full bg-brand-primary rounded" style={{ width: `${f.rate}%` }} />
                      </div>
                      <div className="w-16 text-right font-mono">{f.count} ({f.rate}%)</div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Délais moyens</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between"><span>Réception → Préqualification</span><span className="font-bold">3.2 jours</span></div>
                    <div className="flex justify-between"><span>Préqualification → Entretien</span><span className="font-bold">7.5 jours</span></div>
                    <div className="flex justify-between"><span>Entretien → Décision</span><span className="font-bold">5.1 jours</span></div>
                    <div className="flex justify-between"><span>Décision → Intégration</span><span className="font-bold">12.3 jours</span></div>
                    <div className="flex justify-between border-t pt-2"><span className="font-bold">Total cycle</span><span className="font-bold">28.1 jours</span></div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Sources de candidatures</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between"><span>Site carrière groupe</span><span className="font-bold">45%</span></div>
                    <div className="flex justify-between"><span>LinkedIn / Réseaux pro</span><span className="font-bold">28%</span></div>
                    <div className="flex justify-between"><span>Cooptation interne</span><span className="font-bold">15%</span></div>
                    <div className="flex justify-between"><span>Annonces emploi</span><span className="font-bold">8%</span></div>
                    <div className="flex justify-between"><span>Candidatures spontanées</span><span className="font-bold">4%</span></div>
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