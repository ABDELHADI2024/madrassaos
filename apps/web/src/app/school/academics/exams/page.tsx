'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, FileText, Users, Plus, Edit, Trash2, Search, Filter, Clock, CheckCircle, AlertTriangle, Eye } from 'lucide-react';

interface Exam {
  id: string;
  name: string;
  type: 'midterm' | 'final' | 'mock' | 'standardized';
  level: string;
  subject: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number;
  rooms: string[];
  status: 'planned' | 'ongoing' | 'completed' | 'cancelled';
  supervising: string[];
}

interface Summons {
  id: string;
  examId: string;
  studentId: string;
  studentName: string;
  className: string;
  room: string;
  seat: string;
  sentDate: string;
  status: 'sent' | 'delivered' | 'failed';
}

interface Seating {
  id: string;
  examId: string;
  room: string;
  capacity: number;
  assigned: number;
  layout: string;
  status: 'draft' | 'published';
}

const mockExams: Exam[] = [
  { id: 'exam-1', name: 'Épreuves communes T1 - Mathématiques', type: 'midterm', level: '6ème', subject: 'Mathématiques', date: '2026-12-15', startTime: '09:00', endTime: '11:00', duration: 120, rooms: ['A-101', 'A-102', 'A-103'], status: 'planned', supervising: ['Prof. Martin', 'Prof. Dubois'] },
  { id: 'exam-2', name: 'Épreuves communes T1 - Français', type: 'midterm', level: '6ème', subject: 'Français', date: '2026-12-15', startTime: '14:00', endTime: '15:30', duration: 90, rooms: ['A-101', 'A-102', 'A-103'], status: 'planned', supervising: ['Prof. Leroy', 'Prof. Moreau'] },
  { id: 'exam-3', name: 'Bac Blanc - Mathématiques', type: 'mock', level: 'Terminale S', subject: 'Mathématiques', date: '2026-01-20', startTime: '08:30', endTime: '12:30', duration: 240, rooms: ['C-201', 'C-202'], status: 'planned', supervising: ['Prof. Bernard', 'Prof. Petit'] },
  { id: 'exam-4', name: 'Brevet Blanc - Histoire-Géo', type: 'mock', level: '3ème', subject: 'Histoire-Géographie', date: '2026-01-22', startTime: '09:00', endTime: '11:00', duration: 120, rooms: ['B-101', 'B-102', 'B-103'], status: 'planned', supervising: ['Prof. Durand', 'Prof. Simon'] },
  { id: 'exam-5', name: 'Épreuves finales T2 - Physique', type: 'final', level: '5ème', subject: 'Physique-Chimie', date: '2026-03-10', startTime: '09:00', endTime: '10:30', duration: 90, rooms: ['A-101', 'A-102'], status: 'planned', supervising: ['Prof. Laurent'] },
  { id: 'exam-6', name: 'Évaluation standardisée CP', type: 'standardized', level: 'CP', subject: 'Français/Maths', date: '2026-02-15', startTime: '09:00', endTime: '11:00', duration: 120, rooms: ['B-101', 'B-102', 'B-103', 'B-104'], status: 'planned', supervising: ['Inst. Rousseau', 'Inst. Fournier', 'Inst. Girard'] },
];

const mockSummons: Summons[] = [
  { id: 'sum-1', examId: 'exam-1', studentId: 'stu-1', studentName: 'Alami Youssef', className: '6ème A', room: 'A-101', seat: '01', sentDate: '2026-12-01', status: 'delivered' },
  { id: 'sum-2', examId: 'exam-1', studentId: 'stu-2', studentName: 'Benali Fatima', className: '6ème A', room: 'A-101', seat: '02', sentDate: '2026-12-01', status: 'delivered' },
  { id: 'sum-3', examId: 'exam-1', studentId: 'stu-3', studentName: 'Cherkaoui Ahmed', className: '6ème B', room: 'A-102', seat: '01', sentDate: '2026-12-01', status: 'sent' },
  { id: 'sum-4', examId: 'exam-2', studentId: 'stu-1', studentName: 'Alami Youssef', className: '6ème A', room: 'A-101', seat: '01', sentDate: '2026-12-01', status: 'delivered' },
  { id: 'sum-5', examId: 'exam-3', studentId: 'stu-10', studentName: 'El Amrani Samir', className: 'Terminale S', room: 'C-201', seat: '05', sentDate: '2026-01-05', status: 'delivered' },
];

const mockSeating: Seating[] = [
  { id: 'seat-1', examId: 'exam-1', room: 'A-101', capacity: 30, assigned: 28, layout: 'Rangs classiques', status: 'published' },
  { id: 'seat-2', examId: 'exam-1', room: 'A-102', capacity: 30, assigned: 25, layout: 'Rangs classiques', status: 'published' },
  { id: 'seat-3', examId: 'exam-1', room: 'A-103', capacity: 24, assigned: 20, layout: 'Rangs classiques', status: 'published' },
  { id: 'seat-4', examId: 'exam-3', room: 'C-201', capacity: 40, assigned: 35, layout: 'Écartement 1 place', status: 'draft' },
  { id: 'seat-5', examId: 'exam-3', room: 'C-202', capacity: 40, assigned: 32, layout: 'Écartement 1 place', status: 'draft' },
];

export default function AcademicsExamsPage() {
  const [activeTab, setActiveTab] = React.useState('calendar');
  const [examFilter, setExamFilter] = React.useState('');
  const [examLevelFilter, setExamLevelFilter] = React.useState('all');
  const [examStatusFilter, setExamStatusFilter] = React.useState('all');
  const [summonsExamFilter, setSummonsExamFilter] = React.useState('all');
  const [seatingExamFilter, setSeatingExamFilter] = React.useState('all');

  const levels = ['all', 'CP', 'CE1', 'CE2', 'CM1', 'CM2', '6ème', '5ème', '4ème', '3ème', '2nde', '1ère', 'Terminale'];
  const examTypes = ['all', 'midterm', 'final', 'mock', 'standardized'];

  const filteredExams = mockExams.filter(e => {
    const matchesSearch = e.name.toLowerCase().includes(examFilter.toLowerCase()) || e.subject.toLowerCase().includes(examFilter.toLowerCase());
    const matchesLevel = examLevelFilter === 'all' || e.level === examLevelFilter;
    const matchesStatus = examStatusFilter === 'all' || e.status === examStatusFilter;
    return matchesSearch && matchesLevel && matchesStatus;
  });

  const filteredSummons = mockSummons.filter(s => summonsExamFilter === 'all' || s.examId === summonsExamFilter);
  const filteredSeating = mockSeating.filter(s => seatingExamFilter === 'all' || s.examId === seatingExamFilter);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Examens — Calendrier, Convocations, Placement & Anonymat</h1>
        <p className="text-sm text-slate-500">Gestion complète des épreuves : planification, convocations élèves, placement en salle, anonymat copies</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="calendar"><Calendar className="mr-2 h-4 w-4" /> Calendrier épreuves</TabsTrigger>
          <TabsTrigger value="summons"><FileText className="mr-2 h-4 w-4" /> Convocations</TabsTrigger>
          <TabsTrigger value="seating"><Users className="mr-2 h-4 w-4" /> Placement salles</TabsTrigger>
          <TabsTrigger value="anonymat"><Eye className="mr-2 h-4 w-4" /> Anonymat copies</TabsTrigger>
          <TabsTrigger value="results"><CheckCircle className="mr-2 h-4 w-4" /> Résultats & PV</TabsTrigger>
        </TabsList>

        <TabsContent value="calendar">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Calendrier des épreuves</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouvelle épreuve</Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Rechercher nom, matière..." value={examFilter} onChange={e => setExamFilter(e.target.value)} className="max-w-xs" />
                <Select value={examLevelFilter} onValueChange={setExamLevelFilter}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Tous niveaux" /></SelectTrigger>
                  <SelectContent>
                    {levels.map(l => <SelectItem key={l} value={l}>{l === 'all' ? 'Tous niveaux' : l}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Select value={examStatusFilter} onValueChange={setExamStatusFilter}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Tous statuts" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous statuts</SelectItem>
                    <SelectItem value="planned">Planifiée</SelectItem>
                    <SelectItem value="ongoing">En cours</SelectItem>
                    <SelectItem value="completed">Terminée</SelectItem>
                    <SelectItem value="cancelled">Annulée</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Épreuve</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Niveau</TableHead>
                      <TableHead>Matière</TableHead>
                      <TableHead>Date / Heure</TableHead>
                      <TableHead>Durée</TableHead>
                      <TableHead>Salles</TableHead>
                      <TableHead>Surveillance</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredExams.map(e => (
                      <TableRow key={e.id}>
                        <TableCell className="font-medium">{e.name}</TableCell>
                        <TableCell><Badge variant={e.type === 'final' ? 'destructive' : e.type === 'mock' ? 'default' : e.type === 'standardized' ? 'success' : 'secondary'}>{e.type}</Badge></TableCell>
                        <TableCell><Badge variant="outline">{e.level}</Badge></TableCell>
                        <TableCell>{e.subject}</TableCell>
                        <TableCell className="font-mono text-xs">
                          <div>{e.date}</div>
                          <div>{e.startTime} - {e.endTime}</div>
                        </TableCell>
                        <TableCell className="font-mono text-center">{e.duration} min</TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {e.rooms.map(r => <Badge key={r} variant="outline" className="text-xs">{r}</Badge>)}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-slate-500">
                          <div className="flex flex-wrap gap-1">
                            {e.supervising.map(s => <span key={s} className="text-xs bg-slate-100 px-2 py-0.5 rounded">{s}</span>)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={e.status === 'planned' ? 'secondary' : e.status === 'ongoing' ? 'default' : e.status === 'completed' ? 'success' : 'destructive'}>
                            {e.status === 'ongoing' && <Clock className="mr-1 h-3 w-3 animate-spin" />}
                            {e.status === 'completed' && <CheckCircle className="mr-1 h-3 w-3" />}
                            {e.status === 'cancelled' && <AlertTriangle className="mr-1 h-3 w-3" />}
                            {e.status}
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

        <TabsContent value="summons">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Convocations élèves</CardTitle>
              <div className="flex items-center gap-2">
                <Select value={summonsExamFilter} onValueChange={setSummonsExamFilter}>
                  <SelectTrigger className="w-64"><SelectValue placeholder="Filtrer par épreuve" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes épreuves</SelectItem>
                    {mockExams.map(e => <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Générer convocations</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Élève</TableHead>
                      <TableHead>Classe</TableHead>
                      <TableHead>Épreuve</TableHead>
                      <TableHead>Salle</TableHead>
                      <TableHead>Place</TableHead>
                      <TableHead>Date envoi</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSummons.map(s => {
                      const exam = mockExams.find(e => e.id === s.examId);
                      return (
                        <TableRow key={s.id}>
                          <TableCell className="font-medium">{s.studentName}</TableCell>
                          <TableCell><Badge variant="outline">{s.className}</Badge></TableCell>
                          <TableCell>{exam?.name || s.examId}</TableCell>
                          <TableCell className="font-mono">{s.room}</TableCell>
                          <TableCell className="font-mono text-center">{s.seat}</TableCell>
                          <TableCell className="font-mono text-xs">{s.sentDate}</TableCell>
                          <TableCell>
                            <Badge variant={s.status === 'delivered' ? 'success' : s.status === 'sent' ? 'default' : 'destructive'}>
                              {s.status}
                            </Badge>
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

        <TabsContent value="seating">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Placement en salle</CardTitle>
              <div className="flex items-center gap-2">
                <Select value={seatingExamFilter} onValueChange={setSeatingExamFilter}>
                  <SelectTrigger className="w-64"><SelectValue placeholder="Filtrer par épreuve" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes épreuves</SelectItem>
                    {mockExams.map(e => <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Générer placement</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Épreuve</TableHead>
                      <TableHead>Salle</TableHead>
                      <TableHead>Capacité</TableHead>
                      <TableHead>Places attribuées</TableHead>
                      <TableHead>Disposition</TableHead>
                      <TableHead>Taux remplissage</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSeating.map(s => {
                      const exam = mockExams.find(e => e.id === s.examId);
                      const rate = Math.round((s.assigned / s.capacity) * 100);
                      return (
                        <TableRow key={s.id}>
                          <TableCell>{exam?.name || s.examId}</TableCell>
                          <TableCell className="font-mono">{s.room}</TableCell>
                          <TableCell className="text-center">{s.capacity}</TableCell>
                          <TableCell className="text-center">{s.assigned}</TableCell>
                          <TableCell>{s.layout}</TableCell>
                          <TableCell>
                            <div className="w-24">
                              <div className="h-2 bg-slate-200 rounded overflow-hidden">
                                <div className="h-full bg-blue-500" style={{ width: `${rate}%` }} />
                              </div>
                              <p className="text-xs text-slate-500 mt-1">{rate}%</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant={s.status === 'published' ? 'success' : 'secondary'}>{s.status}</Badge>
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

        <TabsContent value="anonymat">
          <Card>
            <CardHeader>
              <CardTitle>Anonymat des copies</CardTitle>
              <CardDescription>Gestion des codes anonymes pour correction impartiale</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle>Processus d'anonymat</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 rounded border border-slate-200">
                      <p className="font-medium">1. Génération codes</p>
                      <p className="text-sm text-slate-500">Codes alphanumériques uniques par copie</p>
                    </div>
                    <div className="p-3 rounded border border-slate-200">
                      <p className="font-medium">2. Association élève-code</p>
                      <p className="text-sm text-slate-500">Registre scellé accessible seulement direction</p>
                    </div>
                    <div className="p-3 rounded border border-slate-200">
                      <p className="font-medium">3. Correction anonyme</p>
                      <p className="text-sm text-slate-500">Correcteurs ne voient que le code</p>
                    </div>
                    <div className="p-3 rounded border border-slate-200">
                      <p className="font-medium">4. Levée d'anonymat</p>
                      <p className="text-sm text-slate-500">Après validation notes, réassociation automatique</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Statistiques session en cours</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between"><span>Copies anonymisées</span><span className="font-bold">1 247</span></div>
                    <div className="flex justify-between"><span>Codes générés</span><span className="font-bold">1 250</span></div>
                    <div className="flex justify-between"><span>Taux couverture</span><span className="font-bold text-green-600">99.8%</span></div>
                    <div className="flex justify-between"><span>Anomalies détectées</span><span className="font-bold text-red-600">3</span></div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Actions rapides</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button className="w-full justify-start" variant="outline"><Plus className="mr-2 h-4 w-4" /> Générer nouveaux codes</Button>
                    <Button className="w-full justify-start" variant="outline"><FileText className="mr-2 h-4 w-4" /> Imprimer étiquettes</Button>
                    <Button className="w-full justify-start" variant="outline"><Eye className="mr-2 h-4 w-4" /> Vérifier intégrité</Button>
                    <Button className="w-full justify-start" variant="destructive"><AlertTriangle className="mr-2 h-4 w-4" /> Lever anonymat (direction seulement)</Button>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="results">
          <Card>
            <CardHeader>
              <CardTitle>Résultats & Procès-verbaux</CardTitle>
              <CardDescription>Publication notes, édition PV officiels, archivage</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Sessions récentes</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {mockExams.filter(e => e.status === 'completed').map(e => (
                      <div key={e.id} className="p-3 rounded border border-slate-200">
                        <p className="font-medium">{e.name}</p>
                        <p className="text-sm text-slate-500">{e.level} · {e.subject} · {e.date}</p>
                        <div className="flex gap-2 mt-2">
                          <Button variant="outline" size="sm"><Eye className="mr-1 h-3 w-3" /> Voir notes</Button>
                          <Button variant="outline" size="sm"><FileText className="mr-1 h-3 w-3" /> PV officiel</Button>
                        </div>
                      </div>
                    ))}
                    {mockExams.filter(e => e.status !== 'completed').length === mockExams.length && (
                      <p className="text-slate-500 text-center py-4">Aucune session terminée pour le moment</p>
                    )}
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Génération PV</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Select>
                      <SelectTrigger><SelectValue placeholder="Sélectionner une session" /></SelectTrigger>
                      <SelectContent>
                        {mockExams.map(e => <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" className="rounded" /> Inclure statistiques par classe
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" className="rounded" /> Inclure rankings
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" className="rounded" /> Signature numérique direction
                      </label>
                    </div>
                    <Button className="w-full"><FileText className="mr-2 h-4 w-4" /> Générer le PV PDF</Button>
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