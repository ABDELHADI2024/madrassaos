'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertTriangle, Shield, Eye, Lock, Key, Download, Plus, Edit, Trash2, Search, Filter, FileText, Clock, CheckCircle, AlertCircle, Bell, UserCheck, Ban, Database, Trash, RotateCcw, User } from 'lucide-react';

interface SecurityAlert {
  id: string;
  timestamp: string;
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  category: 'auth' | 'access' | 'data' | 'system' | 'network' | 'compliance';
  title: string;
  description: string;
  sourceIp?: string;
  userId?: string;
  userName?: string;
  resource?: string;
  action: string;
  status: 'open' | 'investigating' | 'resolved' | 'false_positive' | 'acknowledged';
  assignedTo?: string;
  resolvedAt?: string;
  resolvedBy?: string;
}

interface DataRetentionPolicy {
  id: string;
  name: string;
  category: string;
  dataTypes: string[];
  retentionPeriod: string;
  retentionMonths: number;
  legalBasis: string;
  disposalMethod: 'secure_delete' | 'anonymization' | 'archival' | 'transfer';
  autoApply: boolean;
  lastApplied?: string | null;
  nextReview: string | null;
  status: 'active' | 'draft' | 'deprecated';
}

interface DataSubjectRequest {
  id: string;
  requestType: 'access' | 'rectification' | 'erasure' | 'portability' | 'restriction' | 'objection';
  subjectName: string;
  subjectEmail: string;
  subjectRole: string;
  description: string;
  receivedDate: string;
  dueDate: string;
  status: 'received' | 'processing' | 'completed' | 'rejected' | 'extended';
  assignedTo: string;
  notes?: string;
}

interface SensitiveDataAccess {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: string;
  dataCategory: string;
  recordsAccessed: number;
  purpose: string;
  authorizedBy: string;
  ipAddress: string;
  sessionId: string;
  isAnomalous: boolean;
}

const mockAlerts: SecurityAlert[] = [
  { id: 'alt-1', timestamp: '2026-11-29 14:32:15', severity: 'critical', category: 'auth', title: 'Tentatives de connexion échouées multiples', description: '5 échecs consécutifs pour admin@school.ma depuis IP 192.168.1.100', sourceIp: '192.168.1.100', userId: 'usr-admin', userName: 'admin@school.ma', action: 'LOGIN_FAILED', status: 'investigating', assignedTo: 'RSSI' },
  { id: 'alt-2', timestamp: '2026-11-29 13:45:22', severity: 'high', category: 'access', title: 'Accès non autorisé données sensibles', description: 'Tentative lecture table students sans permission par utilisateur teacher@school.ma', sourceIp: '10.0.0.45', userId: 'usr-teacher', userName: 'teacher@school.ma', resource: 'students', action: 'SELECT', status: 'open', assignedTo: 'RSSI' },
  { id: 'alt-3', timestamp: '2026-11-29 12:10:05', severity: 'medium', category: 'data', title: 'Export massif données élèves', description: 'Export CSV 2 500 lignes par director@school.ma - hors procédure habituelle', sourceIp: '10.0.0.12', userId: 'usr-director', userName: 'director@school.ma', resource: 'students', action: 'EXPORT', status: 'acknowledged', assignedTo: 'RSSI' },
  { id: 'alt-4', timestamp: '2026-11-29 11:22:33', severity: 'low', category: 'system', title: 'Modification configuration RLS', description: 'Policy students_select modifiée par super_admin@platform.ma', sourceIp: '10.0.0.1', userId: 'usr-superadmin', userName: 'super_admin@platform.ma', resource: 'rls_policies', action: 'UPDATE', status: 'resolved', resolvedAt: '2026-11-29 11:25:00', resolvedBy: 'RSSI' },
  { id: 'alt-5', timestamp: '2026-11-29 10:05:44', severity: 'info', category: 'compliance', title: 'Nouvelle demande droit d\'accès', description: 'Demande RGPD accès données par parent d\'élève', sourceIp: '192.168.1.50', userId: 'usr-parent', userName: 'parent@email.ma', action: 'DATA_ACCESS_REQUEST', status: 'open', assignedTo: 'DPO' },
  { id: 'alt-6', timestamp: '2026-11-28 16:40:12', severity: 'medium', category: 'network', title: 'Connexion VPN inhabituelle', description: 'Connexion depuis nouveau device pour accountant@school.ma', sourceIp: '203.0.113.45', userId: 'usr-accountant', userName: 'accountant@school.ma', action: 'VPN_CONNECT', status: 'investigating', assignedTo: 'RSSI' },
  { id: 'alt-7', timestamp: '2026-11-28 15:30:00', severity: 'high', category: 'auth', title: 'Session hijacking détecté', description: 'Token de session réutilisé depuis 2 localisations géographiques différentes', sourceIp: '198.51.100.23', userId: 'usr-teacher2', userName: 'teacher2@school.ma', action: 'SESSION_ANOMALY', status: 'open', assignedTo: 'RSSI' },
];

const mockRetentionPolicies: DataRetentionPolicy[] = [
  { id: 'ret-1', name: 'Dossiers élèves - Données administratives', category: 'Élèves', dataTypes: ['Identité', 'Coordonnées', 'Inscription', 'Pièces justificatives'], retentionPeriod: '5 ans après sortie', retentionMonths: 60, legalBasis: 'Code éducation Art. L. 123-4', disposalMethod: 'secure_delete', autoApply: true, lastApplied: '2026-06-15', nextReview: '2027-06-15', status: 'active' },
  { id: 'ret-2', name: 'Notes et bulletins scolaires', category: 'Pédagogie', dataTypes: ['Notes', 'Appréciations', 'Bulletins', 'Décisions orientation'], retentionPeriod: '10 ans après sortie', retentionMonths: 120, legalBasis: 'Code éducation Art. L. 123-5', disposalMethod: 'archival', autoApply: true, lastApplied: '2026-06-15', nextReview: '2027-06-15', status: 'active' },
  { id: 'ret-3', name: 'Factures et paiements', category: 'Finance', dataTypes: ['Factures', 'Reçus', 'Échéanciers', 'Relances'], retentionPeriod: '10 ans (comptabilité)', retentionMonths: 120, legalBasis: 'Code commerce Art. L. 123-22', disposalMethod: 'secure_delete', autoApply: true, lastApplied: '2026-06-15', nextReview: '2027-06-15', status: 'active' },
  { id: 'ret-4', name: 'Dossiers personnel', category: 'RH', dataTypes: ['Contrats', 'Fiches de paie', 'Congés', 'Évaluations', 'Formation'], retentionPeriod: '5 ans après départ', retentionMonths: 60, legalBasis: 'Code travail Art. L. 123-1', disposalMethod: 'secure_delete', autoApply: false, lastApplied: '2026-01-15', nextReview: '2027-01-15', status: 'active' },
  { id: 'ret-5', name: 'Logs d\'audit et sécurité', category: 'Sécurité', dataTypes: ['Journaux actions', 'Alertes sécurité', 'Traces connexions', 'Accès données'], retentionPeriod: '3 ans', retentionMonths: 36, legalBasis: 'RGPD Art. 32 / Loi informatique libertés', disposalMethod: 'anonymization', autoApply: true, lastApplied: '2026-11-01', nextReview: '2027-05-01', status: 'active' },
  { id: 'ret-6', name: 'Communications et messages', category: 'Communication', dataTypes: ['Messages internes', 'Échanges parents', 'Notifications', 'Pièces jointes'], retentionPeriod: '2 ans', retentionMonths: 24, legalBasis: 'RGPD Art. 5 / Intérêt légitime', disposalMethod: 'secure_delete', autoApply: true, lastApplied: '2026-11-01', nextReview: '2027-05-01', status: 'active' },
  { id: 'ret-7', name: 'Données santé (infirmerie)', category: 'Santé', dataTypes: ['Visites', 'Traitements', 'PAI', 'Alertes médicales'], retentionPeriod: 'Jusqu\'à majorité + 10 ans', retentionMonths: 0, legalBasis: 'Code santé publique / Secret médical', disposalMethod: 'secure_delete', autoApply: false, lastApplied: null, nextReview: '2027-01-01', status: 'draft' },
];

const mockDataSubjectRequests: DataSubjectRequest[] = [
  { id: 'dsr-1', requestType: 'access', subjectName: 'Alami Hassan', subjectEmail: 'hassan.alami@email.ma', subjectRole: 'Parent', description: 'Demande accès complet données de mon fils Youssef Alami (6ème A)', receivedDate: '2026-11-25', dueDate: '2026-12-25', status: 'processing', assignedTo: 'DPO', notes: 'Récolte données en cours - délai 30 jours' },
  { id: 'dsr-2', requestType: 'rectification', subjectName: 'Benani Fatima', subjectEmail: 'fatima.benani@email.ma', subjectRole: 'Élève', description: 'Correction prénom : Fatima-Zahra au lieu de Fatima', receivedDate: '2026-11-20', dueDate: '2026-12-20', status: 'completed', assignedTo: 'Secrétariat', notes: 'Corrigé dans SIS et tous les documents' },
  { id: 'dsr-3', requestType: 'erasure', subjectName: 'Cherkaoui Omar', subjectEmail: 'omar.cherkaoui@email.ma', subjectRole: 'Parent', description: 'Demande suppression données après radiation de mon fils (transféré)', receivedDate: '2026-11-15', dueDate: '2026-12-15', status: 'processing', assignedTo: 'DPO', notes: 'Vérification obligations légales conservation avant suppression' },
  { id: 'dsr-4', requestType: 'portability', subjectName: 'Doukkali Youssef', subjectEmail: 'youssef.doukkali@email.ma', subjectRole: 'Parent', description: 'Export données structurées pour transfert vers nouvel établissement', receivedDate: '2026-11-10', dueDate: '2026-12-10', status: 'completed', assignedTo: 'Secrétariat', notes: 'Export JSON/CSV fourni le 18/11' },
  { id: 'dsr-5', requestType: 'objection', subjectName: 'El Fassi Leila', subjectEmail: 'leila.elfassi@email.ma', subjectRole: 'Personnel', description: 'Opposition traitement données pour marketing/communication non essentielle', receivedDate: '2026-11-05', dueDate: '2026-12-05', status: 'completed', assignedTo: 'DPO', notes: 'Opt-out appliqué sur toutes listes diffusion' },
];

const mockSensitiveAccess: SensitiveDataAccess[] = [
  { id: 'sda-1', timestamp: '2026-11-29 14:30:00', userId: 'usr-director', userName: 'Directeur Études', userRole: 'direction_academic', dataCategory: 'Notes élèves', recordsAccessed: 45, purpose: 'Conseil de classe T1', authorizedBy: 'Auto (rôle)', ipAddress: '10.0.0.12', sessionId: 'sess-abc123', isAnomalous: false },
  { id: 'sda-2', timestamp: '2026-11-29 13:15:00', userId: 'usr-teacher', userName: 'Prof. Martin', userRole: 'teacher', dataCategory: 'Dossiers élèves (sa classe)', recordsAccessed: 28, purpose: 'Préparation bulletins', authorizedBy: 'Auto (rôle)', ipAddress: '10.0.0.45', sessionId: 'sess-def456', isAnomalous: false },
  { id: 'sda-3', timestamp: '2026-11-29 11:00:00', userId: 'usr-accountant', userName: 'Comptable', userRole: 'accountant', dataCategory: 'Factures élèves', recordsAccessed: 120, purpose: 'Relances mensuelles', authorizedBy: 'Auto (rôle)', ipAddress: '10.0.0.78', sessionId: 'sess-ghi789', isAnomalous: false },
  { id: 'sda-4', timestamp: '2026-11-29 10:30:00', userId: 'usr-nurse', userName: 'Infirmière Marie', userRole: 'nurse', dataCategory: 'PAI / Alertes médicales', recordsAccessed: 12, purpose: 'Suivi quotidien', authorizedBy: 'Auto (rôle)', ipAddress: '10.0.0.33', sessionId: 'sess-jkl012', isAnomalous: false },
  { id: 'sda-5', timestamp: '2026-11-28 16:45:00', userId: 'usr-hr', userName: 'Gestionnaire RH', userRole: 'hr_manager', dataCategory: 'Dossiers personnel', recordsAccessed: 8, purpose: 'Préparation paie', authorizedBy: 'Auto (rôle)', ipAddress: '10.0.0.55', sessionId: 'sess-mno345', isAnomalous: false },
  { id: 'sda-6', timestamp: '2026-11-28 14:22:00', userId: 'usr-superadmin', userName: 'Super Admin', userRole: 'super_admin', dataCategory: 'TOUT (audit)', recordsAccessed: 5000, purpose: 'Audit sécurité trimestriel', authorizedBy: 'Auto (rôle)', ipAddress: '10.0.0.1', sessionId: 'sess-pqr678', isAnomalous: false },
];

export default function GovernanceSecurityPage() {
  const [activeTab, setActiveTab] = React.useState('alerts');
  const [alertFilter, setAlertFilter] = React.useState('');
  const [alertSeverityFilter, setAlertSeverityFilter] = React.useState('all');
  const [alertStatusFilter, setAlertStatusFilter] = React.useState('all');
  const [retentionFilter, setRetentionFilter] = React.useState('');
  const [retentionStatusFilter, setRetentionStatusFilter] = React.useState('all');
  const [dsrFilter, setDsrFilter] = React.useState('');
  const [dsrStatusFilter, setDsrStatusFilter] = React.useState('all');
  const [accessFilter, setAccessFilter] = React.useState('');

  const severities = ['all', 'critical', 'high', 'medium', 'low', 'info'];
  const alertStatuses = ['all', 'open', 'investigating', 'resolved', 'false_positive', 'acknowledged'];
  const retentionStatuses = ['all', 'active', 'draft', 'deprecated'];
  const dsrStatuses = ['all', 'received', 'processing', 'completed', 'rejected', 'extended'];

  const filteredAlerts = mockAlerts.filter(a => {
    const matchesSearch = a.title.toLowerCase().includes(alertFilter.toLowerCase()) || a.description.toLowerCase().includes(alertFilter.toLowerCase());
    const matchesSeverity = alertSeverityFilter === 'all' || a.severity === alertSeverityFilter;
    const matchesStatus = alertStatusFilter === 'all' || a.status === alertStatusFilter;
    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const filteredRetention = mockRetentionPolicies.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(retentionFilter.toLowerCase()) || r.category.toLowerCase().includes(retentionFilter.toLowerCase());
    const matchesStatus = retentionStatusFilter === 'all' || r.status === retentionStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredDSR = mockDataSubjectRequests.filter(r => {
    const matchesSearch = r.subjectName.toLowerCase().includes(dsrFilter.toLowerCase()) || r.requestType.toLowerCase().includes(dsrFilter.toLowerCase());
    const matchesStatus = dsrStatusFilter === 'all' || r.status === dsrStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredAccess = mockSensitiveAccess.filter(a => {
    const matchesSearch = a.userName.toLowerCase().includes(accessFilter.toLowerCase()) || a.dataCategory.toLowerCase().includes(accessFilter.toLowerCase());
    return matchesSearch;
  });

  const severityColors: Record<string, string> = {
    critical: 'bg-red-100 text-red-700',
    high: 'bg-orange-100 text-orange-700',
    medium: 'bg-amber-100 text-amber-700',
    low: 'bg-blue-100 text-blue-700',
    info: 'bg-slate-100 text-slate-700',
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Sécurité — Alertes, Rétention, Droits personnes & Accès sensibles</h1>
        <p className="text-sm text-slate-500">SIEM intégré, politiques rétention RGPD, gestion demandes personnes concernées, audit accès données</p>
        <p role="alert" className="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
          Données de démonstration : cette page n’est pas encore raccordée à Supabase (aucune table support en DEV). Les compteurs ci-dessous sont fictifs.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="alerts"><AlertTriangle className="mr-2 h-4 w-4" /> Alertes sécurité ({mockAlerts.length})</TabsTrigger>
          <TabsTrigger value="retention"><Database className="mr-2 h-4 w-4" /> Politiques rétention ({mockRetentionPolicies.length})</TabsTrigger>
          <TabsTrigger value="rights"><UserCheck className="mr-2 h-4 w-4" /> Droits personnes ({mockDataSubjectRequests.length})</TabsTrigger>
          <TabsTrigger value="access"><Eye className="mr-2 h-4 w-4" /> Accès données sensibles ({mockSensitiveAccess.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="alerts">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Centre d'alertes sécurité (SIEM)</CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm"><Bell className="mr-2 h-4 w-4" /> Configurer notifications</Button>
                <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" /> Export</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Rechercher titre, description, utilisateur..." value={alertFilter} onChange={e => setAlertFilter(e.target.value)} className="max-w-xs" />
                <Select value={alertSeverityFilter} onValueChange={setAlertSeverityFilter}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Toutes sévérités" /></SelectTrigger>
                  <SelectContent>
                    {severities.map(s => <SelectItem key={s} value={s}>{s === 'all' ? 'Toutes sévérités' : s.charAt(0).toUpperCase() + s.slice(1)}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Select value={alertStatusFilter} onValueChange={setAlertStatusFilter}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Tous statuts" /></SelectTrigger>
                  <SelectContent>
                    {alertStatuses.map(s => <SelectItem key={s} value={s}>{s === 'all' ? 'Tous statuts' : s.replace('_', ' ')}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Horodatage</TableHead>
                      <TableHead>Sévérité</TableHead>
                      <TableHead>Catégorie</TableHead>
                      <TableHead>Alerte</TableHead>
                      <TableHead>Utilisateur / IP</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Assigné</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAlerts.map(a => (
                      <TableRow key={a.id} className={a.severity === 'critical' ? 'bg-red-50' : a.severity === 'high' ? 'bg-orange-50' : ''}>
                        <TableCell className="font-mono text-xs">{a.timestamp}</TableCell>
                        <TableCell>
                          <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${severityColors[a.severity]}`}>
                            {a.severity.toUpperCase()}
                          </span>
                        </TableCell>
                        <TableCell><Badge variant="outline">{a.category}</Badge></TableCell>
                        <TableCell className="max-w-xs">
                          <p className="font-medium">{a.title}</p>
                          <p className="text-xs text-slate-500">{a.description}</p>
                        </TableCell>
                        <TableCell className="text-sm">
                          {a.userName && <div>{a.userName}</div>}
                          {a.sourceIp && <div className="font-mono text-xs text-slate-500">{a.sourceIp}</div>}
                        </TableCell>
                        <TableCell className="font-mono text-xs">{a.action}</TableCell>
                        <TableCell>
                          <Badge variant={a.status === 'resolved' ? 'success' : a.status === 'investigating' ? 'default' : a.status === 'open' ? 'destructive' : a.status === 'acknowledged' ? 'secondary' : 'secondary'}>{a.status.replace('_', ' ')}</Badge>
                        </TableCell>
                        <TableCell className="text-sm">{a.assignedTo || '—'}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="retention">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Politiques de rétention & Suppression (RGPD)</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouvelle politique</Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Nom, catégorie..." value={retentionFilter} onChange={e => setRetentionFilter(e.target.value)} className="max-w-xs" />
                <Select value={retentionStatusFilter} onValueChange={setRetentionStatusFilter}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Tous statuts" /></SelectTrigger>
                  <SelectContent>
                    {retentionStatuses.map(s => <SelectItem key={s} value={s}>{s === 'all' ? 'Tous statuts' : s.charAt(0).toUpperCase() + s.slice(1)}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Politique</TableHead>
                      <TableHead>Catégorie</TableHead>
                      <TableHead>Types de données</TableHead>
                      <TableHead>Durée conservation</TableHead>
                      <TableHead>Base légale</TableHead>
                      <TableHead>Méthode élimination</TableHead>
                      <TableHead>Auto</TableHead>
                      <TableHead>Dernière appli.</TableHead>
                      <TableHead>Prochaine revue</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRetention.map(r => (
                      <TableRow key={r.id}>
                        <TableCell className="font-medium">{r.name}</TableCell>
                        <TableCell><Badge variant="outline">{r.category}</Badge></TableCell>
                        <TableCell className="max-w-xs">
                          <div className="flex flex-wrap gap-1">
                            {r.dataTypes.map((d, i) => <Badge key={i} variant="secondary" className="text-xs">{d}</Badge>)}
                          </div>
                        </TableCell>
                        <TableCell>{r.retentionPeriod}</TableCell>
                        <TableCell className="text-xs text-slate-500 max-w-xs truncate">{r.legalBasis}</TableCell>
                        <TableCell>
                          <Badge variant={r.disposalMethod === 'secure_delete' ? 'destructive' : r.disposalMethod === 'anonymization' ? 'default' : r.disposalMethod === 'archival' ? 'success' : 'secondary'}>
                            {r.disposalMethod.replace('_', ' ')}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">{r.autoApply ? '✓' : '✗'}</TableCell>
                        <TableCell className="font-mono text-xs">{r.lastApplied || '—'}</TableCell>
                        <TableCell className="font-mono text-xs">{r.nextReview}</TableCell>
                        <TableCell>
                          <Badge variant={r.status === 'active' ? 'success' : r.status === 'draft' ? 'secondary' : 'destructive'}>{r.status}</Badge>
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
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Demandes d'exercice des droits (RGPD)</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Enregistrer demande</Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Demandeur, type..." value={dsrFilter} onChange={e => setDsrFilter(e.target.value)} className="max-w-xs" />
                <Select value={dsrStatusFilter} onValueChange={setDsrStatusFilter}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Tous statuts" /></SelectTrigger>
                  <SelectContent>
                    {dsrStatuses.map(s => <SelectItem key={s} value={s}>{s === 'all' ? 'Tous statuts' : s.charAt(0).toUpperCase() + s.slice(1)}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Type</TableHead>
                      <TableHead>Demandeur</TableHead>
                      <TableHead>Rôle</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Reçue le</TableHead>
                      <TableHead>Échéance</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Assigné</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredDSR.map(r => (
                      <TableRow key={r.id}>
                        <TableCell>
                          <Badge variant={r.requestType === 'access' ? 'default' : r.requestType === 'erasure' ? 'destructive' : r.requestType === 'portability' ? 'success' : r.requestType === 'rectification' ? 'secondary' : 'outline'}>
                            {r.requestType}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">{r.subjectName}</TableCell>
                        <TableCell>{r.subjectRole}</TableCell>
                        <TableCell className="max-w-xs truncate">{r.description}</TableCell>
                        <TableCell className="font-mono text-xs">{r.receivedDate}</TableCell>
                        <TableCell className="font-mono text-xs">{r.dueDate}</TableCell>
                        <TableCell>
                          <Badge variant={r.status === 'completed' ? 'success' : r.status === 'processing' ? 'default' : r.status === 'received' ? 'secondary' : r.status === 'rejected' ? 'destructive' : 'default'}>
                            {r.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">{r.assignedTo}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="access">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Journal des accès aux données sensibles</CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" /> Export audit</Button>
                <Button variant="outline" size="sm"><RotateCcw className="mr-2 h-4 w-4" /> Actualiser</Button>
              </div>
            </CardHeader>
            <CardContent>
              <Input placeholder="Utilisateur, catégorie données..." value={accessFilter} onChange={e => setAccessFilter(e.target.value)} className="max-w-xs mb-4" />
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Horodatage</TableHead>
                      <TableHead>Utilisateur</TableHead>
                      <TableHead>Rôle</TableHead>
                      <TableHead>Catégorie données</TableHead>
                      <TableHead>Enregistrements</TableHead>
                      <TableHead>Finalité</TableHead>
                      <TableHead>Autorisé par</TableHead>
                      <TableHead>IP / Session</TableHead>
                      <TableHead>Anomalie</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAccess.map(a => (
                      <TableRow key={a.id} className={a.isAnomalous ? 'bg-red-50' : ''}>
                        <TableCell className="font-mono text-xs">{a.timestamp}</TableCell>
                        <TableCell className="font-medium">{a.userName}</TableCell>
                        <TableCell><Badge variant="outline">{a.userRole}</Badge></TableCell>
                        <TableCell>{a.dataCategory}</TableCell>
                        <TableCell className="text-center font-bold">{a.recordsAccessed}</TableCell>
                        <TableCell className="text-sm">{a.purpose}</TableCell>
                        <TableCell className="text-xs text-slate-500">{a.authorizedBy}</TableCell>
                        <TableCell className="font-mono text-xs">
                          {a.ipAddress}
                          <div>{a.sessionId}</div>
                        </TableCell>
                        <TableCell className="text-center">
                          {a.isAnomalous ? (
                            <AlertTriangle className="mx-auto h-5 w-5 text-red-500" aria-label="Accès anormal détecté" />
                          ) : (
                            <CheckCircle className="mx-auto h-5 w-5 text-green-500" aria-label="Accès normal" />
                          )}
                        </TableCell>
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


