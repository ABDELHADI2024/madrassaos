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
import { Target, BookOpen, GraduationCap, Plus, Edit, Trash2, Search, Filter, ChevronRight } from 'lucide-react';

export const dynamic = 'force-dynamic';

type BloomLevel = 'remember' | 'understand' | 'apply' | 'analyze' | 'evaluate' | 'create';
type ProgrammeStatus = 'planned' | 'in_progress' | 'completed';

interface SubjectRow {
  id: string;
  code: string;
  name: string;
  category: string;
  coefficient: number;
  hours_per_week: number;
  is_active: boolean;
}

interface ProgrammeRow {
  id: string;
  class_id: string;
  subject_id: string;
  term: number;
  title: string;
  description: string | null;
  hours_planned: number;
  hours_completed: number;
  status: ProgrammeStatus;
}

interface LearningObjectiveRow {
  id: string;
  programme_id: string;
  code: string;
  description: string;
  domain: string;
  bloom_level: BloomLevel;
  level: string;
  is_active: boolean;
}

const levels = ['all', '6ème', '5ème', '4ème', '3ème', '2nde', '1ère', 'Terminale'];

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

export default async function AcademicsProgramsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolPermission(q.school, 'academics.read', 'read');
  const { db, school } = ctx;
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  const [subjects, programmes, objectives] = await Promise.all([
    db
      .from('subjects')
      .select('id, code, name, category, coefficient, hours_per_week, is_active')
      .eq('school_id', school.id)
      .order('name'),
    db
      .from('programmes')
      .select('id, class_id, subject_id, term, title, description, hours_planned, hours_completed, status')
      .eq('school_id', school.id)
      .order('term'),
    db
      .from('learning_objectives')
      .select('id, programme_id, code, description, domain, bloom_level, level, is_active')
      .order('code'),
  ]);

  const subjectList: SubjectRow[] = (subjects.data ?? []).map(s => ({
    id: s.id,
    code: s.code,
    name: s.name,
    category: s.category,
    coefficient: s.coefficient,
    hours_per_week: s.hours_per_week,
    is_active: s.is_active,
  }));

  const programmeList: ProgrammeRow[] = (programmes.data ?? []).map(p => ({
    id: p.id,
    class_id: p.class_id,
    subject_id: p.subject_id,
    term: p.term,
    title: p.title,
    description: p.description,
    hours_planned: p.hours_planned,
    hours_completed: p.hours_completed,
    status: p.status as ProgrammeStatus,
  }));

  const objectiveList: LearningObjectiveRow[] = (objectives.data ?? []).map(o => ({
    id: o.id,
    programme_id: o.programme_id,
    code: o.code,
    description: o.description,
    domain: o.domain,
    bloom_level: o.bloom_level as BloomLevel,
    level: o.level,
    is_active: o.is_active,
  }));

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Programmes, Progressions & Objectifs d'apprentissage</h1>
        <p className="text-sm text-slate-500">Référentiel des matières, progressions pédagogiques par niveau/trimestre et objectifs selon la taxonomie de Bloom</p>
      </div>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Enregistrement effectué.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      <Tabs value="subjects" onValueChange={() => {}} className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="subjects"><BookOpen className="mr-2 h-4 w-4" /> Matières & Coefficients</TabsTrigger>
          <TabsTrigger value="progressions"><GraduationCap className="mr-2 h-4 w-4" /> Progressions pédagogiques</TabsTrigger>
          <TabsTrigger value="objectives"><Target className="mr-2 h-4 w-4" /> Objectifs d'apprentissage</TabsTrigger>
        </TabsList>

        <TabsContent value="subjects">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Catalogue des matières</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouvelle matière</Button>
            </CardHeader>
            <CardContent>
              <Input placeholder="Rechercher code, nom, catégorie..." className="max-w-xs mb-4" />
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Code</TableHead>
                      <TableHead>Nom</TableHead>
                      <TableHead>Catégorie</TableHead>
                      <TableHead>Coefficient</TableHead>
                      <TableHead>Heures/semaine</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {subjectList.map(s => (
                      <TableRow key={s.id}>
                        <TableCell className="font-mono text-sm">{s.code}</TableCell>
                        <TableCell className="font-medium">{s.name}</TableCell>
                        <TableCell><Badge variant="outline">{s.category}</Badge></TableCell>
                        <TableCell className="font-mono text-center">{s.coefficient}</TableCell>
                        <TableCell className="font-mono text-center">{s.hours_per_week}h</TableCell>
                        <TableCell><Badge variant={s.is_active ? 'success' : 'secondary'}>{s.is_active ? 'Active' : 'Inactive'}</Badge></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="progressions">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Progressions par niveau et trimestre</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouvelle progression</Button>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Matière</TableHead>
                      <TableHead>Niveau</TableHead>
                      <TableHead>Trimestre</TableHead>
                      <TableHead>Objectifs du trimestre</TableHead>
                      <TableHead>Progression</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {programmeList.map(p => (
                      <TableRow key={p.id}>
                        <TableCell className="font-medium">{p.subject_id}</TableCell>
                        <TableCell><Badge variant="outline">{p.class_id}</Badge></TableCell>
                        <TableCell className="font-mono">T{p.term}</TableCell>
                        <TableCell className="max-w-xs">
                          <p className="text-sm text-slate-600">{p.title}</p>
                          {p.description && <p className="text-xs text-slate-500">{p.description}</p>}
                        </TableCell>
                        <TableCell>
                          <div className="w-32">
                            <div className="h-2 bg-slate-200 rounded overflow-hidden">
                              <div className="h-full bg-blue-500" style={{ width: p.hours_planned > 0 ? `${(p.hours_completed / p.hours_planned) * 100}%` : '0%' }} />
                            </div>
                            <p className="text-xs text-slate-500 mt-1">{p.hours_completed}/{p.hours_planned} heures</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={p.status === 'completed' ? 'success' : p.status === 'in_progress' ? 'default' : 'secondary'}>
                            {p.status.replace('_', ' ')}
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

        <TabsContent value="objectives">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Référentiel des objectifs d'apprentissage (Taxonomie de Bloom)</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouvel objectif</Button>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Code</TableHead>
                      <TableHead>Matière</TableHead>
                      <TableHead>Niveau</TableHead>
                      <TableHead>Domaine</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Niveau Bloom</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {objectiveList.map(o => (
                      <TableRow key={o.id}>
                        <TableCell className="font-mono text-xs">{o.code}</TableCell>
                        <TableCell>{o.programme_id}</TableCell>
                        <TableCell><Badge variant="outline">{o.level}</Badge></TableCell>
                        <TableCell className="text-slate-600">{o.domain}</TableCell>
                        <TableCell className="max-w-xs truncate">{o.description}</TableCell>
                        <TableCell>
                          <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${bloomColors[o.bloom_level]}`}>
                            {bloomLabels[o.bloom_level]}
                          </span>
                        </TableCell>
                        <TableCell><Badge variant={o.is_active ? 'success' : 'secondary'}>{o.is_active ? 'Actif' : 'Inactif'}</Badge></TableCell>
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