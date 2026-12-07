'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Download, Filter, Search, AlertTriangle, CheckCircle, Clock, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface AuditEntry {
  id: string;
  date: string;
  action: string;
  entity: string;
  entityId: string;
  actor: string;
  actorRole: string;
  details: string;
  status: 'success' | 'failed' | 'pending';
  ip?: string;
}

interface ValidationEntry {
  id: string;
  date: string;
  type: string;
  requester: string;
  approver: string;
  status: 'approved' | 'rejected' | 'pending';
  details: string;
}

const mockAuditLogs: AuditEntry[] = [
  { id: 'aud-1', date: '2026-11-29 14:32', action: 'CREATE', entity: 'Position', entityId: 'pos-5', actor: 'admin@school.ma', actorRole: 'Super Admin', details: 'Création poste Caissier', status: 'success' },
  { id: 'aud-2', date: '2026-11-29 14:28', action: 'UPDATE', entity: 'Role', entityId: 'role-acc', actor: 'owner@school.ma', actorRole: 'Propriétaire', details: 'Renommage Comptable → Trésorier (rev 1→2)', status: 'success' },
  { id: 'aud-3', date: '2026-11-29 14:15', action: 'DELETE', entity: 'Position', entityId: 'pos-old', actor: 'admin@school.ma', actorRole: 'Super Admin', details: 'Suppression poste obsolète', status: 'success' },
  { id: 'aud-4', date: '2026-11-29 13:45', action: 'LOGIN', entity: 'User', entityId: 'usr-1', actor: 'teacher@school.ma', actorRole: 'Enseignant', details: 'Connexion portail enseignant', status: 'success' },
  { id: 'aud-5', date: '2026-11-29 13:30', action: 'APPROVE', entity: 'Invoice', entityId: 'inv-2026-045', actor: 'owner@school.ma', actorRole: 'Propriétaire', details: 'Validation facture mensualités', status: 'success' },
  { id: 'aud-6', date: '2026-11-29 12:00', action: 'EXPORT', entity: 'Grades', entityId: 'bul-2026-T1', actor: 'director@school.ma', actorRole: 'Direction', details: 'Export bulletins T1 PDF', status: 'success' },
  { id: 'aud-7', date: '2026-11-29 11:30', action: 'LOGIN_FAILED', entity: 'User', entityId: 'unknown', actor: 'unknown', actorRole: '—', details: 'Tentative connexion échouée (3 essais)', status: 'failed' },
  { id: 'aud-8', date: '2026-11-28 16:20', action: 'UPDATE', entity: 'Student', entityId: 'stu-123', actor: 'secretary@school.ma', actorRole: 'Secrétariat', details: 'Modification coordonnées responsable', status: 'success' },
];

const mockValidations: ValidationEntry[] = [
  { id: 'val-1', date: '2026-11-29 14:30', type: 'Facture élève', requester: 'Comptable', approver: 'Propriétaire', status: 'approved', details: 'Facture INV-2026-045 - 45 000 MAD' },
  { id: 'val-2', date: '2026-11-29 13:15', type: 'Note élève', requester: 'Enseignant', approver: 'Directeur Études', status: 'pending', details: 'Saisie notes 3ème A - Mathématiques' },
  { id: 'val-3', date: '2026-11-29 11:00', type: 'Demande congé', requester: 'Enseignant', approver: 'Directeur Général', status: 'rejected', details: 'Congé maladie - certificat manquant' },
  { id: 'val-4', date: '2026-11-28 17:00', type: 'Paiement fournisseur', requester: 'Comptable', approver: 'Propriétaire', status: 'approved', details: 'Fournisseur Papeterie - 12 500 MAD' },
  { id: 'val-5', date: '2026-11-28 15:30', type: 'Inscription élève', requester: 'Secrétariat', approver: 'Directeur Admissions', status: 'approved', details: 'Nouvelle inscription 6ème - Famille Alami' },
];

export default function GovernanceAuditPage() {
  const [auditFilter, setAuditFilter] = React.useState('');
  const [auditStatusFilter, setAuditStatusFilter] = React.useState('all');
  const [validationFilter, setValidationFilter] = React.useState('');

  const filteredAudits = mockAuditLogs.filter(a => {
    const matchesSearch = a.action.toLowerCase().includes(auditFilter.toLowerCase()) ||
      a.entity.toLowerCase().includes(auditFilter.toLowerCase()) ||
      a.actor.toLowerCase().includes(auditFilter.toLowerCase());
    const matchesStatus = auditStatusFilter === 'all' || a.status === auditStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredValidations = mockValidations.filter(v => 
    v.type.toLowerCase().includes(validationFilter.toLowerCase()) ||
    v.requester.toLowerCase().includes(validationFilter.toLowerCase()) ||
    v.approver.toLowerCase().includes(validationFilter.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Historique organisationnel & Validations</h1>
        <p className="text-sm text-slate-500">Journal d'audit immuable et historique des validations (séparation des tâches)</p>
      </div>

      <Tabs defaultValue="audit" className="space-y-4">
        <TabsList>
          <TabsTrigger value="audit"><User className="mr-2 h-4 w-4" /> Journal d'audit ({mockAuditLogs.length})</TabsTrigger>
          <TabsTrigger value="validations"><CheckCircle className="mr-2 h-4 w-4" /> Validations ({mockValidations.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="audit">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Journal des actions (RLS protégé)</CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" /> Export CSV</Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Input placeholder="Rechercher action, entité, acteur..." value={auditFilter} onChange={e => setAuditFilter(e.target.value)} className="max-w-xs" />
                <Select value={auditStatusFilter} onValueChange={setAuditStatusFilter}>
                  <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous statuts</SelectItem>
                    <SelectItem value="success">Succès</SelectItem>
                    <SelectItem value="failed">Échec</SelectItem>
                    <SelectItem value="pending">En attente</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Entité</TableHead>
                      <TableHead>Acteur</TableHead>
                      <TableHead>Rôle</TableHead>
                      <TableHead>Détails</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAudits.map(a => (
                      <TableRow key={a.id}>
                        <TableCell className="font-mono text-xs">{a.date}</TableCell>
                        <TableCell>
                          <Badge variant={a.action.includes('FAILED') || a.action.includes('DELETE') ? 'destructive' : 'default'}>{a.action}</Badge>
                        </TableCell>
                        <TableCell>{a.entity} #{a.entityId}</TableCell>
                        <TableCell>{a.actor}</TableCell>
                        <TableCell className="text-slate-500 text-sm">{a.actorRole}</TableCell>
                        <TableCell className="max-w-xs truncate">{a.details}</TableCell>
                        <TableCell>
                          <Badge variant={a.status === 'success' ? 'success' : a.status === 'failed' ? 'destructive' : 'secondary'}>
                            {a.status === 'success' && <CheckCircle className="mr-1 h-3 w-3" />}
                            {a.status === 'failed' && <AlertTriangle className="mr-1 h-3 w-3" />}
                            {a.status === 'pending' && <Clock className="mr-1 h-3 w-3" />}
                            {a.status.charAt(0).toUpperCase() + a.status.slice(1)}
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

        <TabsContent value="validations">
          <Card>
            <CardHeader>
              <CardTitle>Historique des validations (séparation des tâches)</CardTitle>
              <CardDescription>Demandeur ≠ Approbateur ≠ Exécutant — traçabilité complète</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input placeholder="Filtrer par type, demandeur, approbateur..." value={validationFilter} onChange={e => setValidationFilter(e.target.value)} className="max-w-xs" />
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Demandeur</TableHead>
                      <TableHead>Approbateur</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Détails</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredValidations.map(v => (
                      <TableRow key={v.id}>
                        <TableCell className="font-mono text-xs">{v.date}</TableCell>
                        <TableCell>{v.type}</TableCell>
                        <TableCell>{v.requester}</TableCell>
                        <TableCell>{v.approver}</TableCell>
                        <TableCell>
                          <Badge variant={v.status === 'approved' ? 'success' : v.status === 'rejected' ? 'destructive' : 'secondary'}>
                            {v.status === 'pending' && <Clock className="mr-1 h-3 w-3" />}
                            {v.status.charAt(0).toUpperCase() + v.status.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-xs truncate">{v.details}</TableCell>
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