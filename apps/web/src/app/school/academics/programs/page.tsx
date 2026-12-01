'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Target, BookOpen, GraduationCap, Plus, Edit, Trash2, Search, Filter, ChevronRight } from 'lucide-react';

interface Subject {
  id: string;
  code: string;
  name: string;
  category: string;
  coefficient: number;
  hoursPerWeek: number;
  isActive: boolean;
}

interface Progression {
  id: string;
  subjectId: string;
  subjectName: string;
  level: string;
  term: string;
  objectives: string[];
  completedObjectives: number;
  totalObjectives: number;
  status: 'not_started' | 'in_progress' | 'completed';
}

interface LearningObjective {
  id: string;
  code: string;
  description: string;
  subjectId: string;
  subjectName: string;
  level: string;
  domain: string;
  bloomLevel: 'remember' | 'understand' | 'apply' | 'analyze' | 'evaluate' | 'create';
  isActive: boolean;
}

const mockSubjects: Subject[] = [
  { id: 'sub-1', code: 'MATH', name: 'Mathématiques', category: 'Sciences exactes', coefficient: 5, hoursPerWeek: 6, isActive: true },
  { id: 'sub-2', code: 'PHYS', name: 'Physique-Chimie', category: 'Sciences exactes', coefficient: 4, hoursPerWeek: 4, isActive: true },
  { id: 'sub-3', code: 'SVT', name: 'Sciences de la Vie et de la Terre', category: 'Sciences exactes', coefficient: 3, hoursPerWeek: 3, isActive: true },
  { id: 'sub-4', code: 'FR', name: 'Français', category: 'Langues', coefficient: 5, hoursPerWeek: 5, isActive: true },
  { id: 'sub-5', code: 'AR', name: 'Arabe', category: 'Langues', coefficient: 4, hoursPerWeek: 4, isActive: true },
  { id: 'sub-6', code: 'EN', name: 'Anglais', category: 'Langues', coefficient: 3, hoursPerWeek: 3, isActive: true },
  { id: 'sub-7', code: 'HG', name: 'Histoire-Géographie', category: 'Sciences humaines', coefficient: 3, hoursPerWeek: 3, isActive: true },
  { id: 'sub-8', code: 'PHIL', name: 'Philosophie', category: 'Sciences humaines', coefficient: 2, hoursPerWeek: 2, isActive: true },
  { id: 'sub-9', code: 'EPS', name: 'Éducation Physique', category: 'Sport', coefficient: 2, hoursPerWeek: 2, isActive: true },
  { id: 'sub-10', code: 'ART', name: 'Arts Plastiques', category: 'Artistique', coefficient: 1, hoursPerWeek: 1, isActive: true },
];

const mockProgressions: Progression[] = [
  { id: 'prog-1', subjectId: 'sub-1', subjectName: 'Mathématiques', level: '6ème', term: 'T1', objectives: ['Nombres entiers', 'Opérations', 'Géométrie basique'], completedObjectives: 2, totalObjectives: 3, status: 'in_progress' },
  { id: 'prog-2', subjectId: 'sub-1', subjectName: 'Mathématiques', level: '5ème', term: 'T1', objectives: ['Nombres relatifs', 'Fractions', 'Proportionnalité'], completedObjectives: 3, totalObjectives: 3, status: 'completed' },
  { id: 'prog-3', subjectId: 'sub-2', subjectName: 'Physique-Chimie', level: '6ème', term: 'T1', objectives: ['État de la matière', 'Mélanges'], completedObjectives: 1, totalObjectives: 2, status: 'in_progress' },
  { id: 'prog-4', subjectId: 'sub-4', subjectName: 'Français', level: '6ème', term: 'T1', objectives: ['Grammaire', 'Conjugaison', 'Expression écrite'], completedObjectives: 2, totalObjectives: 3, status: 'in_progress' },
  { id: 'prog-5', subjectId: 'sub-4', subjectName: 'Français', level: '5ème', term: 'T1', objectives: ['Types de phrases', 'Texte narratif'], completedObjectives: 1, totalObjectives: 2, status: 'in_progress' },
];

const mockObjectives: LearningObjective[] = [
  { id: 'obj-1', code: 'MATH-6-1', description: 'Identifier et ordonner les nombres entiers jusqu\'au milliard', subjectId: 'sub-1', subjectName: 'Mathématiques', level: '6ème', domain: 'Nombres et calculs', bloomLevel: 'remember', isActive: true },
  { id: 'obj-2', code: 'MATH-6-2', description: 'Effectuer les quatre opérations sur les nombres entiers', subjectId: 'sub-1', subjectName: 'Mathématiques', level: '6ème', domain: 'Nombres et calculs', bloomLevel: 'apply', isActive: true },
  { id: 'obj-3', code: 'MATH-6-3', description: 'Reconnaître et décrire les figures géométriques planes', subjectId: 'sub-1', subjectName: 'Mathématiques', level: '6ème', domain: 'Espace et géométrie', bloomLevel: 'understand', isActive: true },
  { id: 'obj-4', code: 'PHYS-6-1', description: 'Identifier les trois états de la matière', subjectId: 'sub-2', subjectName: 'Physique-Chimie', level: '6ème', domain: 'Matière', bloomLevel: 'remember', isActive: true },
  { id: 'obj-5', code: 'PHYS-6-2', description: 'Séparer les constituants d\'un mélange hétérogène', subjectId: 'sub-2', subjectName: 'Physique-Chimie', level: '6ème', domain: 'Matière', bloomLevel: 'apply', isActive: true },
  { id: 'obj-6', code: 'FR-6-1', description: 'Identifier le sujet et le verbe dans une phrase', subjectId: 'sub-4', subjectName: 'Français', level: '6ème', domain: 'Grammaire', bloomLevel: 'analyze', isActive: true },
  { id: 'obj-7', code: 'FR-6-2', description: 'Conjuguer les verbes du 1er groupe au présent', subjectId: 'sub-4', subjectName: 'Français', level: '6ème', domain: 'Conjugaison', bloomLevel: 'apply', isActive: true },
  { id: 'obj-8', code: 'FR-6-3', description: 'Rédiger un court texte narratif cohérent', subjectId: 'sub-4', subjectName: 'Français', level: '6ème', domain: 'Expression écrite', bloomLevel: 'create', isActive: true },
];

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

export default function AcademicsProgramsPage() {
  const [activeTab, setActiveTab] = React.useState('subjects');
  const [subjectFilter, setSubjectFilter] = React.useState('');
  const [progressionLevelFilter, setProgressionLevelFilter] = React.useState('all');
  const [objectiveSubjectFilter, setObjectiveSubjectFilter] = React.useState('all');
  const [objectiveLevelFilter, setObjectiveLevelFilter] = React.useState('all');

  const levels = ['all', '6ème', '5ème', '4ème', '3ème', '2nde', '1ère', 'Terminale'];
  const subjects = ['all', ...mockSubjects.map(s => s.name)];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Programmes, Progressions & Objectifs d'apprentissage</h1>
        <p className="text-sm text-slate-500">Référentiel des matières, progressions pédagogiques par niveau/trimestre et objectifs selon la taxonomie de Bloom</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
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
              <Input placeholder="Rechercher code, nom, catégorie..." value={subjectFilter} onChange={e => setSubjectFilter(e.target.value)} className="max-w-xs mb-4" />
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
                    {mockSubjects.filter(s => s.name.toLowerCase().includes(subjectFilter.toLowerCase()) || s.code.toLowerCase().includes(subjectFilter.toLowerCase())).map(s => (
                      <TableRow key={s.id}>
                        <TableCell className="font-mono text-sm">{s.code}</TableCell>
                        <TableCell className="font-medium">{s.name}</TableCell>
                        <TableCell><Badge variant="outline">{s.category}</Badge></TableCell>
                        <TableCell className="font-mono text-center">{s.coefficient}</TableCell>
                        <TableCell className="font-mono text-center">{s.hoursPerWeek}h</TableCell>
                        <TableCell><Badge variant={s.isActive ? 'success' : 'secondary'}>{s.isActive ? 'Active' : 'Inactive'}</Badge></TableCell>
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
              <div className="flex gap-2 mb-4">
                <Select value={progressionLevelFilter} onValueChange={setProgressionLevelFilter}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Tous niveaux" /></SelectTrigger>
                  <SelectContent>
                    {levels.map(l => <SelectItem key={l} value={l}>{l === 'all' ? 'Tous niveaux' : l}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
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
                    {mockProgressions
                      .filter(p => progressionLevelFilter === 'all' || p.level === progressionLevelFilter)
                      .map(p => (
                        <TableRow key={p.id}>
                          <TableCell className="font-medium">{p.subjectName}</TableCell>
                          <TableCell><Badge variant="outline">{p.level}</Badge></TableCell>
                          <TableCell className="font-mono">{p.term}</TableCell>
                          <TableCell className="max-w-xs">
                            <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                              {p.objectives.map((o, i) => <li key={i}>{o}</li>)}
                            </ul>
                          </TableCell>
                          <TableCell>
                            <div className="w-32">
                              <div className="h-2 bg-slate-200 rounded overflow-hidden">
                                <div className="h-full bg-blue-500" style={{ width: `${(p.completedObjectives / p.totalObjectives) * 100}%` }} />
                              </div>
                              <p className="text-xs text-slate-500 mt-1">{p.completedObjectives}/{p.totalObjectives} objectifs</p>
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
              <div className="flex flex-wrap gap-2 mb-4">
                <Select value={objectiveSubjectFilter} onValueChange={setObjectiveSubjectFilter}>
                  <SelectTrigger className="w-56"><SelectValue placeholder="Toutes matières" /></SelectTrigger>
                  <SelectContent>
                    {subjects.map(s => <SelectItem key={s} value={s}>{s === 'all' ? 'Toutes matières' : s}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Select value={objectiveLevelFilter} onValueChange={setObjectiveLevelFilter}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Tous niveaux" /></SelectTrigger>
                  <SelectContent>
                    {levels.map(l => <SelectItem key={l} value={l}>{l === 'all' ? 'Tous niveaux' : l}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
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
                    {mockObjectives
                      .filter(o => 
                        (objectiveSubjectFilter === 'all' || o.subjectName === objectiveSubjectFilter) &&
                        (objectiveLevelFilter === 'all' || o.level === objectiveLevelFilter)
                      )
                      .map(o => (
                        <TableRow key={o.id}>
                          <TableCell className="font-mono text-xs">{o.code}</TableCell>
                          <TableCell>{o.subjectName}</TableCell>
                          <TableCell><Badge variant="outline">{o.level}</Badge></TableCell>
                          <TableCell className="text-slate-600">{o.domain}</TableCell>
                          <TableCell className="max-w-xs truncate">{o.description}</TableCell>
                          <TableCell>
                            <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${bloomColors[o.bloomLevel]}`}>
                              {bloomLabels[o.bloomLevel]}
                            </span>
                          </TableCell>
                          <TableCell><Badge variant={o.isActive ? 'success' : 'secondary'}>{o.isActive ? 'Actif' : 'Inactif'}</Badge></TableCell>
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