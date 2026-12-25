'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Lock, Key, Shield, UserCheck, Ban, Database, Trash, RotateCcw, User, Eye, Download, Plus, Edit, Trash2, Search, Filter, FileText, Clock, CheckCircle, AlertCircle, AlertTriangle } from 'lucide-react';

interface DataClassification {
  id: string;
  name: string;
  level: 'public' | 'internal' | 'confidential' | 'restricted';
  description: string;
  examples: string[];
  handlingRequirements: string[];
  retentionRef: string;
  isActive: boolean;
}

interface ConsentRecord {
  id: string;
  subjectId: string;
  subjectName: string;
  subjectRole: string;
  purpose: string;
  legalBasis: 'consent' | 'contract' | 'legal_obligation' | 'vital_interests' | 'public_task' | 'legitimate_interests';
  dataCategories: string[];
  givenAt: string;
  givenBy: 'self' | 'parent' | 'legal_representative';
  withdrawalDate?: string;
  withdrawalMethod?: string;
  status: 'active' | 'withdrawn' | 'expired';
  version: string;
}

interface RetentionSchedule {
  id: string;
  recordType: string;
  category: string;
  triggerEvent: string;
  retentionPeriod: string;
  retentionMonths: number;
  disposalAction: 'delete' | 'anonymize' | 'archive' | 'review';
  legalBasis: string;
  lastExecution?: string;
  nextExecution: string;
  status: 'scheduled' | 'completed' | 'overdue' | 'skipped';
  responsibleRole: string;
}

interface DeletionLog {
  id: string;
  executionDate: string;
  recordType: string;
  recordsAffected: number;
  triggerEvent: string;
  disposalMethod: 'secure_delete' | 'anonymization' | 'archival';
  executedBy: string;
  authorizedBy: string;
  verificationHash: string;
  status: 'completed' | 'failed' | 'partial';
  notes?: string;
}

interface DataSubjectRight {
  id: string;
  rightType: 'access' | 'rectification' | 'erasure' | 'portability' | 'restriction' | 'objection' | 'automated_decision';
  description: string;
  legalBasis: string;
  applicableTo: string[];
  exceptions: string[];
  responseTimeframe: string;
  isImplemented: boolean;
  implementationNotes: string;
}

const mockClassifications: DataClassification[] = [
  { id: 'cls-1', name: 'Données publiques', level: 'public', description: 'Information destinées à être accessibles par tous', examples: ['Site web public', 'Brochures', 'Communiqués de presse', 'Calendrier scolaire public'], handlingRequirements: ['Aucune restriction', 'Peut être publiée librement'], retentionRef: 'ret-6', isActive: true },
  { id: 'cls-2', name: 'Données internes', level: 'internal', description: 'Information pour usage interne uniquement', examples: ['Memos internes', 'Procédures', 'Listes de diffusion staff', 'Plannings internes'], handlingRequirements: ['Accès personnel autorisé seulement', 'Non partageable externement'], retentionRef: 'ret-6', isActive: true },
  { id: 'cls-3', name: 'Données confidentielles', level: 'confidential', description: 'Information sensible nécessitant protection renforcée', examples: ['Dossiers élèves', 'Notes', 'Factures', 'Contrats', 'Données RH'], handlingRequirements: ['Accès selon besoin (need-to-know)', 'Chiffrement au repos', 'Journalisation accès', 'Formation personnel'], retentionRef: 'ret-1,ret-2,ret-3,ret-4', isActive: true },
  { id: 'cls-4', name: 'Données restreintes (secret médical, biométrique)', level: 'restricted', description: 'Information hautement sensible - protection maximale', examples: ['Dossiers médicaux (PAI)', 'Données biométriques', 'Données judiciaire', 'Secrets industriels'], handlingRequirements: ['Accès nominatif strict', 'Chiffrement bout-en-bout', 'Double authentification', 'Audit trail complet', 'DPO notification'], retentionRef: 'ret-7', isActive: true },
];

const mockConsents: ConsentRecord[] = [
  { id: 'con-1', subjectId: 'stu-1', subjectName: 'Alami Youssef', subjectRole: 'Élève (représenté par parents)', purpose: 'Traitement données médicales pour PAI asthme', legalBasis: 'vital_interests', dataCategories: ['Santé', 'Alertes médicales', 'Médicaments'], givenAt: '2026-09-01', givenBy: 'parent', status: 'active', version: '1.0' },
  { id: 'con-2', subjectId: 'stu-1', subjectName: 'Alami Youssef', subjectRole: 'Élève (représenté par parents)', purpose: 'Photos/vidéos activités scolaires (site web, journaux)', legalBasis: 'consent', dataCategories: ['Image', 'Vidéo'], givenAt: '2026-09-01', givenBy: 'parent', withdrawalDate: '2026-11-15', withdrawalMethod: 'Email DPO', status: 'withdrawn', version: '1.0' },
  { id: 'con-3', subjectId: 'emp-1', subjectName: 'Martin Pierre', subjectRole: 'Enseignant', purpose: 'Gestion paie et déclarations sociales', legalBasis: 'legal_obligation', dataCategories: ['Identité', 'Banque', 'Famille', 'Santé (aptitude)'], givenAt: '2015-09-01', givenBy: 'self', status: 'active', version: '2.1' },
  { id: 'con-4', subjectId: 'emp-2', subjectName: 'Dubois Marie', subjectRole: 'Enseignante', purpose: 'Newsletter pédagogique interne', legalBasis: 'legitimate_interests', dataCategories: ['Email', 'Prénom', 'Département'], givenAt: '2018-09-01', givenBy: 'self', status: 'active', version: '1.0' },
  { id: 'con-5', subjectId: 'par-1', subjectName: 'Alami Hassan', subjectRole: 'Parent', purpose: 'Communications école (SMS, email, notifications)', legalBasis: 'contract', dataCategories: ['Coordonnées', 'Préférences langue'], givenAt: '2026-09-01', givenBy: 'self', status: 'active', version: '1.2' },
];

const mockRetentionSchedule: RetentionSchedule[] = [
  { id: 'rs-1', recordType: 'Dossiers élèves sortis 2021', category: 'Élèves', triggerEvent: 'Sortie définitive + 5 ans', retentionPeriod: '5 ans', retentionMonths: 60, disposalAction: 'delete', legalBasis: 'Code éducation', nextExecution: '2027-01-15', status: 'scheduled', responsibleRole: 'Secrétariat' },
  { id: 'rs-2', recordType: 'Bulletins 2016', category: 'Pédagogie', triggerEvent: 'Sortie définitive + 10 ans', retentionPeriod: '10 ans', retentionMonths: 120, disposalAction: 'archive', legalBasis: 'Code éducation', nextExecution: '2027-06-30', status: 'scheduled', responsibleRole: 'Secrétariat' },
  { id: 'rs-3', recordType: 'Factures 2016', category: 'Finance', triggerEvent: 'Clôture exercice + 10 ans', retentionPeriod: '10 ans', retentionMonths: 120, disposalAction: 'delete', legalBasis: 'Code commerce', nextExecution: '2027-01-31', status: 'overdue', responsibleRole: 'Comptable' },
  { id: 'rs-4', recordType: 'Logs audit 2023', category: 'Sécurité', triggerEvent: 'Date création + 3 ans', retentionPeriod: '3 ans', retentionMonths: 36, disposalAction: 'anonymize', legalBasis: 'RGPD', nextExecution: '2027-01-01', status: 'scheduled', responsibleRole: 'RSSI' },
  { id: 'rs-5', recordType: 'Dossiers personnel partis 2021', category: 'RH', triggerEvent: 'Départ + 5 ans', retentionPeriod: '5 ans', retentionMonths: 60, disposalAction: 'delete', legalBasis: 'Code travail', nextExecution: '2027-03-15', status: 'scheduled', responsibleRole: 'RH' },
];

const mockDeletionLogs: DeletionLog[] = [
  { id: 'dl-1', executionDate: '2026-11-15 10:30', recordType: 'Dossiers élèves sortis 2020', recordsAffected: 45, triggerEvent: 'Sortie + 5 ans', disposalMethod: 'secure_delete', executedBy: 'Secrétariat', authorizedBy: 'Directeur', verificationHash: 'sha256:a1b2c3d4e5f6...', status: 'completed', notes: 'Vérifié par DPO' },
  { id: 'dl-2', executionDate: '2026-11-01 14:00', recordType: 'Logs audit 2022', recordsAffected: 125000, triggerEvent: '3 ans', disposalMethod: 'anonymization', executedBy: 'RSSI', authorizedBy: 'Directeur', verificationHash: 'sha256:f6e5d4c3b2a1...', status: 'completed' },
  { id: 'dl-3', executionDate: '2026-10-15 09:00', recordType: 'Communications marketing (consent retiré)', recordsAffected: 23, triggerEvent: 'Retrait consentement', disposalMethod: 'secure_delete', executedBy: 'DPO', authorizedBy: 'DPO', verificationHash: 'sha256:1a2b3c4d5e6f...', status: 'completed' },
  { id: 'dl-4', executionDate: '2026-09-30 16:00', recordType: 'Factures 2015', recordsAffected: 1250, triggerEvent: '10 ans comptabilité', disposalMethod: 'secure_delete', executedBy: 'Comptable', authorizedBy: 'DAF', verificationHash: 'sha256:9z8y7x6w5v4u...', status: 'completed', notes: 'Archives papier détruites simultanément' },
];

const mockDataSubjectRights: DataSubjectRight[] = [
  { id: 'dsr-1', rightType: 'access', description: 'Droit d\'accès aux données personnelles', legalBasis: 'RGPD Art. 15', applicableTo: ['Élèves', 'Parents', 'Personnel', 'Anciens élèves'], exceptions: ['Données tierces', 'Secret des affaires', 'Sécurité nationale'], responseTimeframe: '1 mois (prorogeable 2 mois)', isImplemented: true, implementationNotes: 'Formulaire en ligne + portail parent/élève + procédure secrétariat' },
  { id: 'dsr-2', rightType: 'rectification', description: 'Droit de rectification des données inexactes', legalBasis: 'RGPD Art. 16', applicableTo: ['Tous'], exceptions: ['Données historiques verrouillées', 'Preuves légales'], responseTimeframe: '1 mois', isImplemented: true, implementationNotes: 'Correction via portail ou demande secrétariat/DPO' },
  { id: 'dsr-3', rightType: 'erasure', description: 'Droit à l\'effacement (droit à l\'oubli)', legalBasis: 'RGPD Art. 17', applicableTo: ['Tous'], exceptions: ['Obligation légale conservation', 'Exercice droits légaux', 'Intérêt public'], responseTimeframe: '1 mois', isImplemented: true, implementationNotes: 'Vérification exceptions par DPO avant suppression' },
  { id: 'dsr-4', rightType: 'portability', description: 'Droit à la portabilité des données', legalBasis: 'RGPD Art. 20', applicableTo: ['Élèves', 'Personnel'], exceptions: ['Données non automatisées', 'Traitement intérêt public'], responseTimeframe: '1 mois', isImplemented: true, implementationNotes: 'Export JSON/CSV structuré via portail ou DPO' },
  { id: 'dsr-5', rightType: 'restriction', description: 'Droit à la limitation du traitement', legalBasis: 'RGPD Art. 18', applicableTo: ['Tous'], exceptions: ['Traitement nécessaire droits tiers', 'Intérêt public majeur'], responseTimeframe: '1 mois', isImplemented: true, implementationNotes: 'Marquage "restreint" en base - exclusion traitements non essentiels' },
  { id: 'dsr-6', rightType: 'objection', description: 'Droit d\'opposition au traitement', legalBasis: 'RGPD Art. 21', applicableTo: ['Tous'], exceptions: ['Motifs légitimes impérieux', 'Droits légaux'], responseTimeframe: '1 mois', isImplemented: true, implementationNotes: 'Opt-out listes diffusion, profilage, marketing direct' },
  { id: 'dsr-7', rightType: 'automated_decision', description: 'Droit de ne pas faire l\'objet d\'une décision automatisée', legalBasis: 'RGPD Art. 22', applicableTo: ['Élèves (orientation)', 'Personnel (évaluation)'], exceptions: ['Contractuel', 'Autorisé loi', 'Consentement explicite'], responseTimeframe: '1 mois', isImplemented: true, implementationNotes: 'Révision humaine systématique décisions algorithmiques (ex: affectation classes)' },
];

export default function GovernancePrivacyPage() {
  const [activeTab, setActiveTab] = React.useState('classification');
  const [classificationFilter, setClassificationFilter] = React.useState('');
  const [consentFilter, setConsentFilter] = React.useState('');
  const [consentStatusFilter, setConsentStatusFilter] = React.useState('all');
  const [scheduleFilter, setScheduleFilter] = React.useState('');
  const [scheduleStatusFilter, setScheduleStatusFilter] = React.useState('all');
  const [deletionFilter, setDeletionFilter] = React.useState('');
  const [rightsFilter, setRightsFilter] = React.useState('');

  const levels = ['all', 'public', 'internal', 'confidential', 'restricted'];
  const consentStatuses = ['all', 'active', 'withdrawn', 'expired'];
  const scheduleStatuses = ['all', 'scheduled', 'completed', 'overdue', 'skipped'];

  const filteredClassifications = mockClassifications.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(classificationFilter.toLowerCase()) || c.level.toLowerCase().includes(classificationFilter.toLowerCase());
    return matchesSearch;
  });

  const filteredConsents = mockConsents.filter(c => {
    const matchesSearch = c.subjectName.toLowerCase().includes(consentFilter.toLowerCase()) || c.purpose.toLowerCase().includes(consentFilter.toLowerCase());
    const matchesStatus = consentStatusFilter === 'all' || c.status === consentStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredSchedule = mockRetentionSchedule.filter(s => {
    const matchesSearch = s.recordType.toLowerCase().includes(scheduleFilter.toLowerCase()) || s.category.toLowerCase().includes(scheduleFilter.toLowerCase());
    const matchesStatus = scheduleStatusFilter === 'all' || s.status === scheduleStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredDeletions = mockDeletionLogs.filter(d => {
    const matchesSearch = d.recordType.toLowerCase().includes(deletionFilter.toLowerCase()) || d.executedBy.toLowerCase().includes(deletionFilter.toLowerCase());
    return matchesSearch;
  });

  const filteredRights = mockDataSubjectRights.filter(r => {
    const matchesSearch = r.rightType.toLowerCase().includes(rightsFilter.toLowerCase()) || r.description.toLowerCase().includes(rightsFilter.toLowerCase());
    return matchesSearch;
  });

  const levelColors: Record<string, string> = {
    public: 'bg-green-100 text-green-700',
    internal: 'bg-blue-100 text-blue-700',
    confidential: 'bg-amber-100 text-amber-700',
    restricted: 'bg-red-100 text-red-700',
  };

  const levelLabels: Record<string, string> = {
    public: 'Public',
    internal: 'Interne',
    confidential: 'Confidentiel',
    restricted: 'Restreint',
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Confidentialité — Classification, Consentements, Rétention, Suppression & Droits</h1>
        <p className="text-sm text-slate-500">Gouvernance données complète : nomenclature, bases légales, calendrier suppression, journal effacements, exercice droits</p>
        <p role="alert" className="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
          Données de démonstration : cette page n’est pas encore raccordée à Supabase (aucune table support en DEV). Les compteurs ci-dessous sont fictifs.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="classification"><Shield className="mr-2 h-4 w-4" /> Classification ({mockClassifications.length})</TabsTrigger>
          <TabsTrigger value="consents"><UserCheck className="mr-2 h-4 w-4" /> Consentements ({mockConsents.length})</TabsTrigger>
          <TabsTrigger value="schedule"><Database className="mr-2 h-4 w-4" /> Calendrier rétention ({mockRetentionSchedule.length})</TabsTrigger>
          <TabsTrigger value="deletion"><Trash className="mr-2 h-4 w-4" /> Journal suppressions ({mockDeletionLogs.length})</TabsTrigger>
          <TabsTrigger value="rights"><User className="mr-2 h-4 w-4" /> Droits personnes ({mockDataSubjectRights.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="classification">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Nomenclature de classification des données</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouveau niveau</Button>
            </CardHeader>
            <CardContent>
              <Input placeholder="Filtrer nom, niveau..." value={classificationFilter} onChange={e => setClassificationFilter(e.target.value)} className="max-w-xs mb-4" />
              <div className="space-y-4">
                {filteredClassifications.map(c => (
                  <Card key={c.id} className={`border-l-4 ${c.level === 'public' ? 'border-green-500' : c.level === 'internal' ? 'border-blue-500' : c.level === 'confidential' ? 'border-amber-500' : 'border-red-500'}`}>
                    <CardHeader className="flex flex-row items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">{c.name} <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${levelColors[c.level]}`}>{levelLabels[c.level]}</span></CardTitle>
                        <CardDescription>{c.description}</CardDescription>
                      </div>
                      <Badge variant={c.isActive ? 'success' : 'secondary'}>{c.isActive ? 'Actif' : 'Inactif'}</Badge>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <h4 className="font-medium text-sm text-slate-600">Exemples</h4>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {c.examples.map((e, i) => <Badge key={i} variant="outline" className="text-xs">{e}</Badge>)}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium text-sm text-slate-600">Exigences de traitement</h4>
                        <ul className="list-disc list-inside text-sm space-y-1 mt-1">
                          {c.handlingRequirements.map((h, i) => <li key={i}>{h}</li>)}
                        </ul>
                      </div>
                      <div className="text-sm text-slate-500">
                        Politique rétention liée: <span className="font-mono">{c.retentionRef}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="consents">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Registre des consentements & Bases légales</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouveau consentement</Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Personne, finalité..." value={consentFilter} onChange={e => setConsentFilter(e.target.value)} className="max-w-xs" />
                <Select value={consentStatusFilter} onValueChange={setConsentStatusFilter}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Tous statuts" /></SelectTrigger>
                  <SelectContent>
                    {consentStatuses.map(s => <SelectItem key={s} value={s}>{s === 'all' ? 'Tous statuts' : s.charAt(0).toUpperCase() + s.slice(1)}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Personne concernée</TableHead>
                      <TableHead>Rôle</TableHead>
                      <TableHead>Finalité</TableHead>
                      <TableHead>Base légale</TableHead>
                      <TableHead>Catégories données</TableHead>
                      <TableHead>Donné le</TableHead>
                      <TableHead>Par</TableHead>
                      <TableHead>Retrait</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredConsents.map(c => (
                      <TableRow key={c.id}>
                        <TableCell className="font-medium">{c.subjectName}</TableCell>
                        <TableCell>{c.subjectRole}</TableCell>
                        <TableCell className="max-w-xs truncate">{c.purpose}</TableCell>
                        <TableCell>
                          <Badge variant={c.legalBasis === 'consent' ? 'default' : c.legalBasis === 'contract' ? 'success' : c.legalBasis === 'legal_obligation' ? 'destructive' : c.legalBasis === 'vital_interests' ? 'destructive' : c.legalBasis === 'public_task' ? 'secondary' : 'outline'}>
                            {c.legalBasis.replace('_', ' ')}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-xs">
                          <div className="flex flex-wrap gap-1">
                            {c.dataCategories.map((d, i) => <Badge key={i} variant="outline" className="text-xs">{d}</Badge>)}
                          </div>
                        </TableCell>
                        <TableCell className="font-mono text-xs">{c.givenAt}</TableCell>
                        <TableCell><Badge variant="outline">{c.givenBy}</Badge></TableCell>
                        <TableCell className="font-mono text-xs">{c.withdrawalDate || '—'}</TableCell>
                        <TableCell>
                          <Badge variant={c.status === 'active' ? 'success' : c.status === 'withdrawn' ? 'secondary' : 'destructive'}>
                            {c.status}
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

        <TabsContent value="schedule">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Calendrier d'exécution des suppressions/archivages</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Planifier</Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Type enregistrement, catégorie..." value={scheduleFilter} onChange={e => setScheduleFilter(e.target.value)} className="max-w-xs" />
                <Select value={scheduleStatusFilter} onValueChange={setScheduleStatusFilter}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Tous statuts" /></SelectTrigger>
                  <SelectContent>
                    {scheduleStatuses.map(s => <SelectItem key={s} value={s}>{s === 'all' ? 'Tous statuts' : s.charAt(0).toUpperCase() + s.slice(1)}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Type d'enregistrement</TableHead>
                      <TableHead>Catégorie</TableHead>
                      <TableHead>Événement déclencheur</TableHead>
                      <TableHead>Durée</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Base légale</TableHead>
                      <TableHead>Prochaine exécution</TableHead>
                      <TableHead>Responsable</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSchedule.map(s => (
                      <TableRow key={s.id} className={s.status === 'overdue' ? 'bg-red-50' : ''}>
                        <TableCell className="font-medium">{s.recordType}</TableCell>
                        <TableCell><Badge variant="outline">{s.category}</Badge></TableCell>
                        <TableCell className="text-sm">{s.triggerEvent}</TableCell>
                        <TableCell>{s.retentionPeriod}</TableCell>
                        <TableCell>
                          <Badge variant={s.disposalAction === 'delete' ? 'destructive' : s.disposalAction === 'anonymize' ? 'default' : s.disposalAction === 'archive' ? 'success' : 'secondary'}>
                            {s.disposalAction}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs text-slate-500 max-w-xs truncate">{s.legalBasis}</TableCell>
                        <TableCell className="font-mono text-xs">{s.nextExecution}</TableCell>
                        <TableCell>{s.responsibleRole}</TableCell>
                        <TableCell>
                          <Badge variant={s.status === 'scheduled' ? 'default' : s.status === 'completed' ? 'success' : s.status === 'overdue' ? 'destructive' : 'secondary'}>{s.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="deletion">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Journal des suppressions & Anonymisations (Preuve RGPD Art. 30)</CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" /> Export horodaté</Button>
                <Button variant="outline" size="sm"><RotateCcw className="mr-2 h-4 w-4" /> Actualiser</Button>
              </div>
            </CardHeader>
            <CardContent>
              <Input placeholder="Type, exécuté par..." value={deletionFilter} onChange={e => setDeletionFilter(e.target.value)} className="max-w-xs mb-4" />
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date exécution</TableHead>
                      <TableHead>Type d'enregistrement</TableHead>
                      <TableHead>Nb enregistrements</TableHead>
                      <TableHead>Déclencheur</TableHead>
                      <TableHead>Méthode</TableHead>
                      <TableHead>Exécuté par</TableHead>
                      <TableHead>Autorisé par</TableHead>
                      <TableHead>Hash vérification</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredDeletions.map(d => (
                      <TableRow key={d.id}>
                        <TableCell className="font-mono text-xs">{d.executionDate}</TableCell>
                        <TableCell>{d.recordType}</TableCell>
                        <TableCell className="text-right font-bold">{d.recordsAffected.toLocaleString()}</TableCell>
                        <TableCell className="text-sm">{d.triggerEvent}</TableCell>
                        <TableCell>
                          <Badge variant={d.disposalMethod === 'secure_delete' ? 'destructive' : d.disposalMethod === 'anonymization' ? 'default' : 'success'}>
                            {d.disposalMethod.replace('_', ' ')}
                          </Badge>
                        </TableCell>
                        <TableCell>{d.executedBy}</TableCell>
                        <TableCell>{d.authorizedBy}</TableCell>
                        <TableCell className="font-mono text-xs max-w-xs truncate">{d.verificationHash}</TableCell>
                        <TableCell>
                          <Badge variant={d.status === 'completed' ? 'success' : d.status === 'failed' ? 'destructive' : 'default'}>{d.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rights">
          <Card>
            <CardHeader>
              <CardTitle>Registre des droits des personnes concernées (RGPD Chapitre 3)</CardTitle>
              <CardDescription>État d'implémentation de chaque droit - conformité démontrable</CardDescription>
            </CardHeader>
            <CardContent>
              <Input placeholder="Filtrer droit, description..." value={rightsFilter} onChange={e => setRightsFilter(e.target.value)} className="max-w-xs mb-4" />
              <div className="space-y-4">
                {filteredRights.map(r => (
                  <Card key={r.id} className={r.isImplemented ? 'border-green-200' : 'border-amber-200'}>
                    <CardHeader className="flex flex-row items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">{r.rightType.charAt(0).toUpperCase() + r.rightType.slice(1).replace('_', ' ')} <Badge variant={r.isImplemented ? 'success' : 'default'}>{r.isImplemented ? 'Implémenté' : 'Partiel'}</Badge></CardTitle>
                        <CardDescription>{r.legalBasis}</CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <h4 className="font-medium text-sm text-slate-600">Personnes concernées</h4>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {r.applicableTo.map((a, i) => <Badge key={i} variant="outline" className="text-xs">{a}</Badge>)}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium text-sm text-slate-600">Exceptions</h4>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {r.exceptions.map((e, i) => <Badge key={i} variant="secondary" className="text-xs">{e}</Badge>)}
                          </div>
                        </div>
                      </div>
                      <div className="grid gap-4 md:grid-cols-3">
                        <div className="p-3 rounded bg-slate-50">
                          <p className="text-sm text-slate-500">Délai réponse</p>
                          <p className="font-bold">{r.responseTimeframe}</p>
                        </div>
                        <div className="p-3 rounded bg-slate-50">
                          <p className="text-sm text-slate-500">Statut implémentation</p>
                          <p className="font-bold text-green-600">{r.isImplemented ? '✓ Complet' : '⚠ Partiel'}</p>
                        </div>
                        <div className="p-3 rounded bg-slate-50">
                          <p className="text-sm text-slate-500">Vérification</p>
                          <p className="font-bold">{r.isImplemented ? 'DPO validé' : 'En cours'}</p>
                        </div>
                      </div>
                      <details className="border-t pt-3">
                        <summary className="font-medium cursor-pointer text-sm">Notes d'implémentation</summary>
                        <p className="mt-2 text-sm text-slate-600">{r.implementationNotes}</p>
                      </details>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}


