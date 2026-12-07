'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, Building2, Users, Briefcase, History } from 'lucide-react';

interface Position {
  id: string;
  code: string;
  name: string;
  department: string;
  description: string;
  isActive: boolean;
  holderCount: number;
}

const mockPositions: Position[] = [
  { id: 'pos-1', code: 'director_general', name: 'Directeur Général', department: 'Direction', description: 'Responsable global de l\'établissement', isActive: true, holderCount: 1 },
  { id: 'pos-2', code: 'director_academic', name: 'Directeur des Études', department: 'Pédagogie', description: 'Supervision pédagogique', isActive: true, holderCount: 1 },
  { id: 'pos-3', code: 'director_admin', name: 'Directeur Administratif', department: 'Administration', description: 'Gestion administrative et RH', isActive: true, holderCount: 1 },
  { id: 'pos-4', code: 'accountant', name: 'Comptable', department: 'Finance', description: 'Comptabilité et trésorerie', isActive: true, holderCount: 1 },
  { id: 'pos-5', code: 'cashier', name: 'Caissier', department: 'Finance', description: 'Encaissements et caisse', isActive: true, holderCount: 2 },
  { id: 'pos-6', code: 'teacher', name: 'Enseignant', department: 'Pédagogie', description: 'Enseignement en classe', isActive: true, holderCount: 25 },
  { id: 'pos-7', code: 'librarian', name: 'Bibliothécaire', department: 'Logistique', description: 'Gestion CDI', isActive: true, holderCount: 1 },
  { id: 'pos-8', code: 'nurse', name: 'Infirmier(ère)', department: 'Santé', description: 'Infirmerie scolaire', isActive: true, holderCount: 1 },
];

export default function GovernanceOrgPage() {
  const [positions, setPositions] = React.useState<Position[]>(mockPositions);
  const [showForm, setShowForm] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [formData, setFormData] = React.useState({ code: '', name: '', department: '', description: '', isActive: true });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setPositions(prev => prev.map(p => p.id === editingId ? { ...p, ...formData } : p));
      setEditingId(null);
    } else {
      const newPos: Position = { id: `pos-${Date.now()}`, ...formData, holderCount: 0 };
      setPositions(prev => [...prev, newPos]);
    }
    setFormData({ code: '', name: '', department: '', description: '', isActive: true });
    setShowForm(false);
  };

  const handleEdit = (pos: Position) => {
    setFormData({ code: pos.code, name: pos.name, department: pos.department, description: pos.description, isActive: pos.isActive });
    setEditingId(pos.id);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Supprimer ce poste ?')) {
      setPositions(prev => prev.filter(p => p.id !== id));
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Organigramme — Postes et Services</h1>
          <p className="text-sm text-slate-500">Gestion des postes, cumul de fonctions, affectations et historique organisationnel</p>
        </div>
        <Button onClick={() => { setFormData({ code: '', name: '', department: '', description: '', isActive: true }); setEditingId(null); setShowForm(true); }}>
          <Plus className="mr-2 h-4 w-4" /> Nouveau poste
        </Button>
      </div>

      {showForm && (
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle>{editingId ? 'Modifier le poste' : 'Créer un poste'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium mb-1">Code</label>
                <Input value={formData.code} onChange={e => setFormData({ ...formData, code: e.target.value })} placeholder="director_general" required disabled={!!editingId} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Nom affiché</label>
                <Input value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="Directeur Général" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Service / Département</label>
                <Input value={formData.department} onChange={e => setFormData({ ...formData, department: e.target.value })} placeholder="Direction" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Statut</label>
                <select value={formData.isActive.toString()} onChange={e => setFormData({ ...formData, isActive: e.target.value === 'true' })} className="w-full rounded-md border border-slate-300 px-3 py-2">
                  <option value="true">Actif</option>
                  <option value="false">Inactif</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Description</label>
                <Input value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} placeholder="Description du poste" />
              </div>
              <div className="md:col-span-2 flex gap-2">
                <Button type="submit">{editingId ? 'Enregistrer' : 'Créer'}</Button>
                <Button type="button" variant="outline" onClick={() => { setShowForm(false); setEditingId(null); }}>Annuler</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Postes et services</CardTitle>
            <Building2 className="h-5 w-5 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {positions.map(pos => (
                <div key={pos.id} className="flex items-center justify-between p-2 rounded border border-slate-100">
                  <div>
                    <p className="font-medium text-sm">{pos.name}</p>
                    <p className="text-xs text-slate-500 font-mono">{pos.code}</p>
                  </div>
                  <Badge variant={pos.isActive ? 'success' : 'secondary'}>{pos.holderCount} titulaire(s)</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Cumul de fonctions</CardTitle>
            <Users className="h-5 w-5 text-slate-400" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-500 mb-3">Détection automatique des cumuls (max 2 postes par agent)</p>
            <div className="space-y-2">
              <div className="p-2 rounded border border-amber-200 bg-amber-50">
                <p className="text-sm font-medium">Jean Dupont</p>
                <p className="text-xs text-slate-600">Enseignant (0.5 ETP) + Coordinateur Pédagogique (0.5 ETP)</p>
                <Badge variant="outline" className="mt-1">Cumul autorisé</Badge>
              </div>
              <div className="p-2 rounded border border-slate-200">
                <p className="text-sm font-medium">Marie Martin</p>
                <p className="text-xs text-slate-600">Comptable (1.0 ETP)</p>
                <Badge variant="success" className="mt-1">Aucun cumul</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Affectations et rattachements</CardTitle>
            <Briefcase className="h-5 w-5 text-slate-400" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-500 mb-3">Rattachement hiérarchique et fonctionnel</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span>Directeur Général</span><Badge variant="outline">Racine</Badge></div>
              <div className="flex justify-between"><span>Directeur des Études</span><Badge variant="secondary">→ Directeur Général</Badge></div>
              <div className="flex justify-between"><span>Directeur Administratif</span><Badge variant="secondary">→ Directeur Général</Badge></div>
              <div className="flex justify-between"><span>Comptable</span><Badge variant="secondary">→ Directeur Administratif</Badge></div>
              <div className="flex justify-between"><span>Caissier</span><Badge variant="secondary">→ Comptable</Badge></div>
              <div className="flex justify-between"><span>Enseignant</span><Badge variant="secondary">→ Directeur des Études</Badge></div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Registre complet des postes</CardTitle>
          <CardDescription>Liste exhaustive avec actions de gestion</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Nom</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Titulaire(s)</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {positions.map(pos => (
                <TableRow key={pos.id}>
                  <TableCell className="font-mono text-xs">{pos.code}</TableCell>
                  <TableCell className="font-medium">{pos.name}</TableCell>
                  <TableCell>{pos.department}</TableCell>
                  <TableCell className="text-slate-500 text-sm">{pos.description}</TableCell>
                  <TableCell><Badge variant={pos.isActive ? 'success' : 'secondary'}>{pos.isActive ? 'Actif' : 'Inactif'}</Badge></TableCell>
                  <TableCell>{pos.holderCount}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(pos)}><Edit className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(pos.id)}><Trash2 className="h-4 w-4 text-red-500" /></Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}