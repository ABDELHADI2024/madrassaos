import * as React from 'react';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { requireSchoolPermission } from '@/lib/rbac';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, FileText, Users, Plus, Edit, Trash2, Search, Filter, Clock, CheckCircle, AlertTriangle, Eye } from 'lucide-react';

export const dynamic = 'force-dynamic';

type ExamType = 'midterm' | 'final' | 'mock' | 'standardized';
type ExamStatus = 'planned' | 'ongoing' | 'completed' | 'cancelled';
type SummonsStatus = 'sent' | 'delivered' | 'failed';
type SeatingStatus = 'draft' | 'published';

interface ExamRow {
  id: string;
  name: string;
  type: ExamType;
  level: string;
  subject: string;
  exam_date: string;
  start_time: string;
  end_time: string;
  duration_minutes: number;
  rooms: string[];
  status: ExamStatus;
  supervising: string[];
}

interface SummonsRow {
  id: string;
  exam_id: string;
  student_id: string;
  student_name: string;
  class_name: string;
  room: string;
  seat_number: string | null;
  sent_at: string | null;
  status: SummonsStatus;
}

interface SeatingRow {
  id: string;
  exam_id: string;
  room: string;
  capacity: number;
  assigned: number;
  layout: string;
  status: SeatingStatus;
}

const levels = ['all', 'CP', 'CE1', 'CE2', 'CM1', 'CM2', '6ème', '5ème', '4ème', '3ème', '2nde', '1ère', 'Terminale'];
const examTypes = ['all', 'midterm', 'final', 'mock', 'standardized'] as const;

const bloomLabels: Record<string, string> = {
  remember: 'Se souvenir',
  understand: 'Comprendre',
  apply: 'Appliquer',
  analyze: 'Analyser',
  evaluate: 'Évaluer',
  create: 'Créer',
};

const bloomColors: Record<string, string> = {
  remember: 'bg-blue-100 text-blue-700',
  understand: 'bg-green-100 text-green-700',
  apply: 'bg-yellow-100 text-yellow-700',
  analyze: 'bg-orange-100 text-orange-700',
  evaluate: 'bg-purple-100 text-purple-700',
  create: 'bg-red-100 text-red-700',
};

export default async function AcademicsExamsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolPermission(q.school, 'academics.read', 'read');
  const { db, school } = ctx;
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  const [examSessions, exams, examSummons, examSeating] = await Promise.all([
    db
      .from('exam_sessions')
      .select('id, name, type, level, status, starts_on, ends_on')
      .eq('school_id', school.id)
      .order('starts_on', { ascending: true }),
    db
      .from('exams')
      .select('id, title, type, level, subject_id, exam_date, start_time, end_time, duration_minutes, room_id, supervising_user_ids, status')
      .eq('school_id', school.id)
      .order('exam_date', { ascending: true }),
    db
      .from('exam_summons')
      .select('id, exam_id, student_id, student_name, class_name, room_id, seat_number, sent_at, status')
      .eq('school_id', school.id)
      .order('sent_at', { ascending: false }),
    db
      .from('exam_seating')
      .select('id, exam_id, room_id, capacity, assigned, layout, status')
      .eq('school_id', school.id)
      .order('created_at', { ascending: true }),
  ]);

  const sessions = (examSessions.data ?? []).map(s => ({
    id: s.id,
    name: s.name,
    type: s.type as ExamType,
    level: s.level,
    status: s.status as ExamStatus,
    starts_on: s.starts_on,
    ends_on: s.ends_on,
  }));

  const examList: ExamRow[] = (exams.data ?? []).map(e => ({
    id: e.id,
    name: e.title,
    type: e.type as ExamType,
    level: e.level,
    subject: e.subject_id,
    exam_date: e.exam_date,
    start_time: e.start_time,
    end_time: e.end_time,
    duration_minutes: e.duration_minutes,
    rooms: e.room_id ? [e.room_id] : [],
    status: e.status as ExamStatus,
    supervising: (e.supervising_user_ids ?? []).map(String),
  }));

  const summonsList: SummonsRow[] = (examSummons.data ?? []).map(s => ({
    id: s.id,
    exam_id: s.exam_id,
    student_id: s.student_id,
    student_name: s.student_name,
    class_name: s.class_name,
    room: s.room_id ?? '',
    seat_number: s.seat_number ?? '',
    sent_at: s.sent_at ?? '',
    status: s.status as SummonsStatus,
  }));

  const seatingList: SeatingRow[] = (examSeating.data ?? []).map(s => ({
    id: s.id,
    exam_id: s.exam_id,
    room: s.room_id,
    capacity: s.capacity,
    assigned: s.assigned,
    layout: s.layout,
    status: s.status as SeatingStatus,
  }));

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Examens — Calendrier, Convocations, Placement & Anonymat</h1>
        <p className="text-sm text-slate-500">Gestion complète des épreuves : planification, convocations élèves, placement en salle, anonymat copies</p>
      </div>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Enregistrement effectué.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      <Tabs value="calendar" onValueChange={() => {}} className="space-y-4">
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
                <Input placeholder="Rechercher nom, matière..." className="max-w-xs" />
                <Select value="all">
                  <SelectTrigger className="w-40"><SelectValue placeholder="Tous niveaux" /></SelectTrigger>
                  <SelectContent>
                    {levels.map(l => <SelectItem key={l} value={l}>{l === 'all' ? 'Tous niveaux' : l}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Select value="all">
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
                    {examList.map(e => (
                      <TableRow key={e.id}>
                        <TableCell className="font-medium">{e.name}</TableCell>
                        <TableCell><Badge variant={e.type === 'final' ? 'destructive' : e.type === 'mock' ? 'default' : e.type === 'standardized' ? 'success' : 'secondary'}>{e.type}</Badge></TableCell>
                        <TableCell><Badge variant="outline">{e.level}</Badge></TableCell>
                        <TableCell>{e.subject}</TableCell>
                        <TableCell className="font-mono text-xs">
                          <div>{e.exam_date}</div>
                          <div>{e.start_time} - {e.end_time}</div>
                        </TableCell>
                        <TableCell className="font-mono text-center">{e.duration_minutes} min</TableCell>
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
                <Select value="all">
                  <SelectTrigger className="w-64"><SelectValue placeholder="Filtrer par épreuve" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes épreuves</SelectItem>
                    {examList.map(e => <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>)}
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
                    {summonsList.map(s => {
                      const exam = examList.find(e => e.id === s.exam_id);
                      return (
                        <TableRow key={s.id}>
                          <TableCell className="font-medium">{s.student_name}</TableCell>
                          <TableCell><Badge variant="outline">{s.class_name}</Badge></TableCell>
                          <TableCell>{exam?.name || s.exam_id}</TableCell>
                          <TableCell className="font-mono">{s.room}</TableCell>
                          <TableCell className="font-mono text-center">{s.seat_number}</TableCell>
                          <TableCell className="font-mono text-xs">{s.sent_at}</TableCell>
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
              <CardTitle>Placement salles</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouveau placement</Button>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Épreuve</TableHead>
                      <TableHead>Salle</TableHead>
                      <TableHead>Capacité</TableHead>
                      <TableHead>Assis</TableHead>
                      <TableHead>Disposition</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {seatingList.map(s => {
                      const exam = examList.find(e => e.id === s.exam_id);
                      return (
                        <TableRow key={s.id}>
                          <TableCell className="font-medium">{exam?.name || s.exam_id}</TableCell>
                          <TableCell className="font-mono">{s.room}</TableCell>
                          <TableCell className="font-mono text-center">{s.capacity}</TableCell>
                          <TableCell className="font-mono text-center">{s.assigned}</TableCell>
                          <TableCell>{s.layout}</TableCell>
                          <TableCell><Badge variant={s.status === 'published' ? 'success' : 'secondary'}>{s.status}</Badge></TableCell>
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
              <CardDescription>Génération et gestion des codes anonymes pour les copies d'examen.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-500">L'anonymat des copies sera disponible après publication des placements en salle.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="results">
          <Card>
            <CardHeader>
              <CardTitle>Résultés & PV</CardTitle>
              <CardDescription>Consultation des résultats d'examen et édition des procès-verbaux.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-500">Les résultats et PV seront disponibles après correction des épreuves.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}