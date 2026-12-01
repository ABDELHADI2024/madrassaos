'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Heart, Users, Plus, Edit, Trash2, Search, Filter, FileText, Clock, CheckCircle, AlertTriangle, Pill, Stethoscope, Shield, AlertCircle, Calendar } from 'lucide-react';

interface EmergencyContact {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  contact1Name: string;
  contact1Phone: string;
  contact1Relation: string;
  contact2Name: string;
  contact2Phone: string;
  contact2Relation: string;
  medicalAlerts: string[];
  allergies: string[];
  chronicConditions: string[];
  bloodType?: string;
  insuranceInfo?: string;
  lastUpdated: string;
}

interface InfirmaryVisit {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  date: string;
  time: string;
  reason: string;
  symptoms: string[];
  treatment: string;
  medicationGiven?: string;
  dosage?: string;
  outcome: 'returned_to_class' | 'sent_home' | 'hospital_referred' | 'parent_contacted' | 'observation';
  nurseId: string;
  nurseName: string;
  followUpRequired: boolean;
  followUpDate?: string;
}

interface HealthPlan {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  condition: string;
  type: 'PAI' | 'PAP' | 'PPS' | 'IEP' | 'autre';
  description: string;
  accommodations: string[];
  emergencyProtocol: string;
  medications: { name: string; dosage: string; schedule: string }[];
  validFrom: string;
  validTo: string;
  status: 'active' | 'expired' | 'draft' | 'review_needed';
  doctorName: string;
  doctorContact: string;
  parentSigned: boolean;
  schoolSigned: boolean;
}

interface MedicationStock {
  id: string;
  name: string;
  category: 'analgesic' | 'antiseptic' | 'bandage' | 'chronic' | 'emergency' | 'other';
  currentStock: number;
  minStock: number;
  maxStock: number;
  unit: string;
  expiryDate: string;
  batchNumber: string;
  location: string;
  isControlled: boolean;
  prescriptionRequired: boolean;
}

const mockEmergencyContacts: EmergencyContact[] = [
  { id: 'ec-1', studentId: 'stu-1', studentName: 'Alami Youssef', className: '6ème A', contact1Name: 'Alami Hassan', contact1Phone: '06 12 34 56 78', contact1Relation: 'Père', contact2Name: 'Alami Fatima', contact2Phone: '06 23 45 67 89', contact2Relation: 'Mère', medicalAlerts: ['Asthme'], allergies: ['Pénicilline', 'Arachides'], chronicConditions: ['Asthme modéré'], bloodType: 'O+', insuranceInfo: 'CNSS - 12345678', lastUpdated: '2026-09-01' },
  { id: 'ec-2', studentId: 'stu-2', studentName: 'Benani Fatima', className: '6ème A', contact1Name: 'Benani Mohamed', contact1Phone: '06 34 56 78 90', contact1Relation: 'Père', contact2Name: 'Benani Aicha', contact2Phone: '06 45 67 89 01', contact2Relation: 'Mère', medicalAlerts: [], allergies: [], chronicConditions: [], bloodType: 'A+', insuranceInfo: 'AMO - 87654321', lastUpdated: '2026-09-15' },
  { id: 'ec-3', studentId: 'stu-3', studentName: 'Cherkaoui Ahmed', className: '6ème B', contact1Name: 'Cherkaoui Omar', contact1Phone: '06 56 78 90 12', contact1Relation: 'Père', contact2Name: 'Cherkaoui Leila', contact2Phone: '06 67 89 01 23', contact2Relation: 'Mère', medicalAlerts: ['Diabète type 1'], allergies: [], chronicConditions: ['Diabète type 1'], bloodType: 'B+', insuranceInfo: 'CNSS - 11223344', lastUpdated: '2026-08-20' },
  { id: 'ec-4', studentId: 'stu-4', studentName: 'Doukkali Samir', className: '5ème A', contact1Name: 'Doukkali Youssef', contact1Phone: '06 78 90 12 34', contact1Relation: 'Père', contact2Name: 'Doukkali Amina', contact2Phone: '06 89 01 23 45', contact2Relation: 'Mère', medicalAlerts: ['Épilepsie'], allergies: ['Latex'], chronicConditions: ['Épilepsie'], bloodType: 'AB+', insuranceInfo: 'AMO - 55667788', lastUpdated: '2026-09-10' },
];

const mockVisits: InfirmaryVisit[] = [
  { id: 'vis-1', studentId: 'stu-1', studentName: 'Alami Youssef', className: '6ème A', date: '2026-11-29', time: '10:15', reason: 'Crise d\'asthme', symptoms: ['Essoufflement', 'Sifflements', 'Toux'], treatment: 'Inhalateur Ventoline (2 bouffées)', medicationGiven: 'Salbutamol', dosage: '100µg x2', outcome: 'returned_to_class', nurseId: 'nurse-1', nurseName: 'Infirmière Marie', followUpRequired: true, followUpDate: '2026-11-29' },
  { id: 'vis-2', studentId: 'stu-3', studentName: 'Cherkaoui Ahmed', className: '6ème B', date: '2026-11-29', time: '11:30', reason: 'Hypoglycémie', symptoms: ['Tremblements', 'Sueurs', 'Confusion'], treatment: 'Jus de fruit + biscuits', medicationGiven: 'Glucose oral', dosage: '15g', outcome: 'returned_to_class', nurseId: 'nurse-1', nurseName: 'Infirmière Marie', followUpRequired: true, followUpDate: '2026-11-29' },
  { id: 'vis-3', studentId: 'stu-4', studentName: 'Doukkali Samir', className: '5ème A', date: '2026-11-28', time: '14:20', reason: 'Chute cour récréation', symptoms: ['Douleur genou', 'Gonflement'], treatment: 'Glace + compression + élévation', medicationGiven: 'Ibuprofène', dosage: '200mg', outcome: 'parent_contacted', nurseId: 'nurse-1', nurseName: 'Infirmière Marie', followUpRequired: true, followUpDate: '2026-11-29' },
  { id: 'vis-4', studentId: 'stu-2', studentName: 'Benani Fatima', className: '6ème A', date: '2026-11-28', time: '09:45', reason: 'Mal de tête', symptoms: ['Céphalée', 'Fatigue'], treatment: 'Repos 30 min + hydratation', outcome: 'returned_to_class', nurseId: 'nurse-1', nurseName: 'Infirmière Marie', followUpRequired: false },
  { id: 'vis-5', studentId: 'stu-5', studentName: 'El Amrani Samir', className: 'Terminale S', date: '2026-11-27', time: '16:00', reason: 'Brûlure chimie', symptoms: ['Rougeur', 'Douleur main'], treatment: 'Rinçage 15 min + pansement stérile', medicationGiven: 'Crème cicatrisante', outcome: 'hospital_referred', nurseId: 'nurse-1', nurseName: 'Infirmière Marie', followUpRequired: true, followUpDate: '2026-11-28' },
];

const mockHealthPlans: HealthPlan[] = [
  { id: 'hp-1', studentId: 'stu-1', studentName: 'Alami Youssef', className: '6ème A', condition: 'Asthme modéré', type: 'PAI', description: 'Asthme déclenché par effort et allergènes. Inhalateur de secours toujours accessible.', accommodations: ['Autorisation inhalateur en classe', 'Dispense EPS par temps froid', 'Place près fenêtre'], emergencyProtocol: '1. Administrer Ventoline 2 bouffées\n2. Si pas d\'amélioration 5 min → 2 bouffées supplémentaires\n3. Si toujours pas d\'amélioration → SAMU 15\n4. Contacter parents', medications: [{ name: 'Ventoline', dosage: '100µg', schedule: 'Au besoin (max 4x/jour)' }, { name: 'Flixotide', dosage: '125µg', schedule: '1 bouffée matin et soir' }], validFrom: '2026-09-01', validTo: '2027-08-31', status: 'active', doctorName: 'Dr. Pneumologue', doctorContact: '05 22 11 22 33', parentSigned: true, schoolSigned: true },
  { id: 'hp-2', studentId: 'stu-3', studentName: 'Cherkaoui Ahmed', className: '6ème B', condition: 'Diabète type 1', type: 'PAI', description: 'Diabète insulinodépendant. Surveillance glycémie avant repas et au besoin.', accommodations: ['Autorisation glucomètre/classe', 'Collation autorisée', 'Temps supplémentaire examens', 'Accès infirmerie libre'], emergencyProtocol: 'Hypo < 0,70g/L: 15g glucides rapides, re-vérifier 15 min\nHyper > 2,50g/L: Insuline rapide si prescrite, hydratation\nSi malaise → SAMU 15', medications: [{ name: 'Insuline rapide (NovoRapid)', dosage: 'Selon échelle', schedule: 'Avant chaque repas' }, { name: 'Insuline lente (Lantus)', dosage: '20 UI', schedule: 'Tous les soirs 22h' }], validFrom: '2026-09-01', validTo: '2027-08-31', status: 'active', doctorName: 'Dr. Diabétologue', doctorContact: '05 22 33 44 55', parentSigned: true, schoolSigned: true },
  { id: 'hp-3', studentId: 'stu-4', studentName: 'Doukkali Samir', className: '5ème A', condition: 'Épilepsie', type: 'PAI', description: 'Épilepsie partielle complexe. Traitement anti-épileptique quotidien.', accommodations: ['Surveillance récréation', 'Place dégagée', 'Éviter écrans scintillants'], emergencyProtocol: 'Crise < 5 min: protéger, chronométrer, ne rien mettre dans bouche\nCrise > 5 min ou répétées: Midazolam buccal (si prescrit) + SAMU 15\nPost-crise: récupération latérale de sécurité', medications: [{ name: 'Dépakine', dosage: '500mg', schedule: '1 cp matin, 1 cp soir' }], validFrom: '2026-09-01', validTo: '2027-06-30', status: 'review_needed', doctorName: 'Dr. Neurologue', doctorContact: '05 22 44 55 66', parentSigned: true, schoolSigned: false },
];

const mockMedicationStock: MedicationStock[] = [
  { id: 'med-1', name: 'Paracétamol 500mg', category: 'analgesic', currentStock: 120, minStock: 50, maxStock: 200, unit: 'comprimés', expiryDate: '2027-12-31', batchNumber: 'PAR-2026-045', location: 'Armoire A1', isControlled: false, prescriptionRequired: false },
  { id: 'med-2', name: 'Ibuprofène 200mg', category: 'analgesic', currentStock: 80, minStock: 30, maxStock: 150, unit: 'comprimés', expiryDate: '2027-06-30', batchNumber: 'IBU-2026-032', location: 'Armoire A1', isControlled: false, prescriptionRequired: false },
  { id: 'med-3', name: 'Ventoline 100µg', category: 'emergency', currentStock: 15, minStock: 10, maxStock: 30, unit: 'inhalateurs', expiryDate: '2027-03-31', batchNumber: 'VEN-2026-018', location: 'Armoire Urgences', isControlled: false, prescriptionRequired: true },
  { id: 'med-4', name: 'Bétadine solution', category: 'antiseptic', currentStock: 8, minStock: 5, maxStock: 20, unit: 'flacons 100ml', expiryDate: '2026-12-31', batchNumber: 'BET-2026-012', location: 'Armoire A2', isControlled: false, prescriptionRequired: false },
  { id: 'med-5', name: 'Compresses stériles', category: 'bandage', currentStock: 45, minStock: 20, maxStock: 100, unit: 'sachets 10', expiryDate: '2028-12-31', batchNumber: 'COM-2026-067', location: 'Armoire A2', isControlled: false, prescriptionRequired: false },
  { id: 'med-6', name: 'Pansements adhésifs', category: 'bandage', currentStock: 35, minStock: 20, maxStock: 80, unit: 'boîtes 20', expiryDate: '2028-06-30', batchNumber: 'PAN-2026-045', location: 'Armoire A2', isControlled: false, prescriptionRequired: false },
  { id: 'med-7', name: 'Glucose oral 15g', category: 'emergency', currentStock: 25, minStock: 15, maxStock: 50, unit: 'sachets', expiryDate: '2027-09-30', batchNumber: 'GLU-2026-023', location: 'Armoire Urgences', isControlled: false, prescriptionRequired: false },
  { id: 'med-8', name: 'Midazolam buccal 10mg', category: 'emergency', currentStock: 5, minStock: 3, maxStock: 10, unit: 'seringues', expiryDate: '2026-11-30', batchNumber: 'MID-2026-005', location: 'Armoire Sécurisée', isControlled: true, prescriptionRequired: true },
];

const categoryColors: Record<string, string> = {
  analgesic: 'bg-blue-100 text-blue-700',
  antiseptic: 'bg-green-100 text-green-700',
  bandage: 'bg-amber-100 text-amber-700',
  chronic: 'bg-purple-100 text-purple-700',
  emergency: 'bg-red-100 text-red-700',
  other: 'bg-slate-100 text-slate-700',
};

const categoryLabels: Record<string, string> = {
  analgesic: 'Antalgique',
  antiseptic: 'Antiseptique',
  bandage: 'Pansement',
  chronic: 'Traitement chronique',
  emergency: 'Urgence',
  other: 'Autre',
};

export default function LogisticsInfirmaryPage() {
  const [activeTab, setActiveTab] = React.useState('contacts');
  const [contactFilter, setContactFilter] = React.useState('');
  const [visitFilter, setVisitFilter] = React.useState('');
  const [visitOutcomeFilter, setVisitOutcomeFilter] = React.useState('all');
  const [planFilter, setPlanFilter] = React.useState('');
  const [planStatusFilter, setPlanStatusFilter] = React.useState('all');
  const [medFilter, setMedFilter] = React.useState('');
  const [medCategoryFilter, setMedCategoryFilter] = React.useState('all');

  const outcomes = ['all', 'returned_to_class', 'sent_home', 'hospital_referred', 'parent_contacted', 'observation'];
  const planStatuses = ['all', 'active', 'expired', 'draft', 'review_needed'];
  const medCategories = ['all', 'analgesic', 'antiseptic', 'bandage', 'chronic', 'emergency', 'other'];

  const filteredContacts = mockEmergencyContacts.filter(c => 
    c.studentName.toLowerCase().includes(contactFilter.toLowerCase()) || 
    c.className.toLowerCase().includes(contactFilter.toLowerCase()) ||
    c.contact1Name.toLowerCase().includes(contactFilter.toLowerCase())
  );

  const filteredVisits = mockVisits.filter(v => {
    const matchesSearch = v.studentName.toLowerCase().includes(visitFilter.toLowerCase()) || v.reason.toLowerCase().includes(visitFilter.toLowerCase());
    const matchesOutcome = visitOutcomeFilter === 'all' || v.outcome === visitOutcomeFilter;
    return matchesSearch && matchesOutcome;
  });

  const filteredPlans = mockHealthPlans.filter(p => {
    const matchesSearch = p.studentName.toLowerCase().includes(planFilter.toLowerCase()) || p.condition.toLowerCase().includes(planFilter.toLowerCase());
    const matchesStatus = planStatusFilter === 'all' || p.status === planStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredMeds = mockMedicationStock.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(medFilter.toLowerCase());
    const matchesCategory = medCategoryFilter === 'all' || m.category === medCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Infirmerie & Santé — Contacts d'urgence, Passages, PAI & Stocks</h1>
        <p className="text-sm text-slate-500">Gestion santé scolaire : contacts, visites, plans d'accueil individualisés (PAI), stock médicaments</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="contacts"><Users className="mr-2 h-4 w-4" /> Contacts d'urgence ({mockEmergencyContacts.length})</TabsTrigger>
          <TabsTrigger value="visits"><Stethoscope className="mr-2 h-4 w-4" /> Passages & Soins ({mockVisits.length})</TabsTrigger>
          <TabsTrigger value="plans"><Shield className="mr-2 h-4 w-4" /> PAI / PAP / PPS ({mockHealthPlans.length})</TabsTrigger>
          <TabsTrigger value="stocks"><Pill className="mr-2 h-4 w-4" /> Stock médicaments ({mockMedicationStock.length})</TabsTrigger>
          <TabsTrigger value="alerts"><AlertCircle className="mr-2 h-4 w-4" /> Alertes & Habilitations</TabsTrigger>
        </TabsList>

        <TabsContent value="contacts">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Contacts d'urgence & Alertes médicales</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouveau contact</Button>
            </CardHeader>
            <CardContent>
              <Input placeholder="Rechercher élève, classe, contact..." value={contactFilter} onChange={e => setContactFilter(e.target.value)} className="max-w-xs mb-4" />
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Élève</TableHead>
                      <TableHead>Classe</TableHead>
                      <TableHead>Contact 1</TableHead>
                      <TableHead>Contact 2</TableHead>
                      <TableHead>Alertes</TableHead>
                      <TableHead>Allergies</TableHead>
                      <TableHead>Pathologies</TableHead>
                      <TableHead>Groupe sanguin</TableHead>
                      <TableHead>MAJ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredContacts.map(c => (
                      <TableRow key={c.id}>
                        <TableCell className="font-medium">{c.studentName}</TableCell>
                        <TableCell><Badge variant="outline">{c.className}</Badge></TableCell>
                        <TableCell>
                          <div className="text-sm">{c.contact1Name}</div>
                          <div className="font-mono text-xs text-slate-500">{c.contact1Relation} · {c.contact1Phone}</div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">{c.contact2Name}</div>
                          <div className="font-mono text-xs text-slate-500">{c.contact2Relation} · {c.contact2Phone}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {c.medicalAlerts.map((a, i) => <Badge key={i} variant="destructive" className="text-xs">{a}</Badge>)}
                            {c.medicalAlerts.length === 0 && <span className="text-slate-400 text-xs">—</span>}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {c.allergies.map((a, i) => <Badge key={i} variant="outline" className="text-xs text-red-600">{a}</Badge>)}
                            {c.allergies.length === 0 && <span className="text-slate-400 text-xs">—</span>}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {c.chronicConditions.map((cnd, i) => <Badge key={i} variant="secondary" className="text-xs">{cnd}</Badge>)}
                            {c.chronicConditions.length === 0 && <span className="text-slate-400 text-xs">—</span>}
                          </div>
                        </TableCell>
                        <TableCell className="font-mono text-center">{c.bloodType || '—'}</TableCell>
                        <TableCell className="font-mono text-xs">{c.lastUpdated}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="visits">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Journal des passages en infirmerie</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouvelle visite</Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Élève, motif..." value={visitFilter} onChange={e => setVisitFilter(e.target.value)} className="max-w-xs" />
                <Select value={visitOutcomeFilter} onValueChange={setVisitOutcomeFilter}>
                  <SelectTrigger className="w-48"><SelectValue placeholder="Tous résultats" /></SelectTrigger>
                  <SelectContent>
                    {outcomes.map(o => <SelectItem key={o} value={o}>{o === 'all' ? 'Tous résultats' : o.replace('_', ' ')}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date / Heure</TableHead>
                      <TableHead>Élève</TableHead>
                      <TableHead>Classe</TableHead>
                      <TableHead>Motif</TableHead>
                      <TableHead>Symptômes</TableHead>
                      <TableHead>Traitement</TableHead>
                      <TableHead>Médicament</TableHead>
                      <TableHead>Issue</TableHead>
                      <TableHead>Infirmier(ère)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredVisits.map(v => (
                      <TableRow key={v.id}>
                        <TableCell className="font-mono text-xs">{v.date} {v.time}</TableCell>
                        <TableCell className="font-medium">{v.studentName}</TableCell>
                        <TableCell><Badge variant="outline">{v.className}</Badge></TableCell>
                        <TableCell>{v.reason}</TableCell>
                        <TableCell className="max-w-xs">
                          <ul className="list-disc list-inside text-xs text-slate-600">
                            {v.symptoms.map((s, i) => <li key={i}>{s}</li>)}
                          </ul>
                        </TableCell>
                        <TableCell className="text-sm">{v.treatment}</TableCell>
                        <TableCell className="font-mono text-xs">{v.medicationGiven ? `${v.medicationGiven} (${v.dosage})` : '—'}</TableCell>
                        <TableCell>
                          <Badge variant={v.outcome === 'returned_to_class' ? 'success' : v.outcome === 'sent_home' ? 'secondary' : v.outcome === 'hospital_referred' ? 'destructive' : v.outcome === 'parent_contacted' ? 'default' : 'secondary'}>
                            {v.outcome.replace('_', ' ')}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">{v.nurseName}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="plans">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Plans d'Accueil Individualisés (PAI/PAP/PPS)</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouveau plan</Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Élève, pathologie..." value={planFilter} onChange={e => setPlanFilter(e.target.value)} className="max-w-xs" />
                <Select value={planStatusFilter} onValueChange={setPlanStatusFilter}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Tous statuts" /></SelectTrigger>
                  <SelectContent>
                    {planStatuses.map(s => <SelectItem key={s} value={s}>{s === 'all' ? 'Tous statuts' : s.charAt(0).toUpperCase() + s.slice(1).replace('_', ' ')}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-4">
                {filteredPlans.map(p => (
                  <Card key={p.id} className={p.status === 'active' ? 'border-green-200' : p.status === 'review_needed' ? 'border-amber-200' : p.status === 'expired' ? 'border-red-200' : 'border-slate-200'}>
                    <CardHeader className="flex flex-row items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">{p.studentName} <Badge variant="outline">{p.className}</Badge> <Badge variant={p.type === 'PAI' ? 'default' : p.type === 'PAP' ? 'success' : 'secondary'}>{p.type}</Badge></CardTitle>
                        <CardDescription>{p.condition} · {p.validFrom} → {p.validTo}</CardDescription>
                      </div>
                      <Badge variant={p.status === 'active' ? 'success' : p.status === 'review_needed' ? 'default' : p.status === 'expired' ? 'destructive' : 'secondary'}>{p.status}</Badge>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid gap-4 md:grid-cols-3">
                        <div>
                          <h4 className="font-medium text-sm text-slate-600">Aménagements</h4>
                          <ul className="list-disc list-inside text-sm space-y-1">
                            {p.accommodations.map((a, i) => <li key={i}>{a}</li>)}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-medium text-sm text-slate-600">Médicaments</h4>
                          <ul className="list-disc list-inside text-sm space-y-1">
                            {p.medications.map((m, i) => <li key={i}>{m.name} {m.dosage} - {m.schedule}</li>)}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-medium text-sm text-slate-600">Signatures</h4>
                          <div className="flex gap-4 text-sm">
                            <span className={p.parentSigned ? 'text-green-600' : 'text-red-600'}>Parents: {p.parentSigned ? '✓' : '✗'}</span>
                            <span className={p.schoolSigned ? 'text-green-600' : 'text-red-600'}>École: {p.schoolSigned ? '✓' : '✗'}</span>
                          </div>
                        </div>
                      </div>
                      <details className="border-t pt-3">
                        <summary className="font-medium cursor-pointer text-sm">Voir protocole d'urgence</summary>
                        <pre className="mt-2 p-3 bg-slate-50 rounded text-xs whitespace-pre-wrap font-mono">{p.emergencyProtocol}</pre>
                      </details>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="stocks">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Stock des médicaments & Matériel médical</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouvelle entrée</Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Input placeholder="Rechercher médicament..." value={medFilter} onChange={e => setMedFilter(e.target.value)} className="max-w-xs" />
                <Select value={medCategoryFilter} onValueChange={setMedCategoryFilter}>
                  <SelectTrigger className="w-48"><SelectValue placeholder="Toutes catégories" /></SelectTrigger>
                  <SelectContent>
                    {medCategories.map(c => <SelectItem key={c} value={c}>{c === 'all' ? 'Toutes catégories' : categoryLabels[c]}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Médicament</TableHead>
                      <TableHead>Catégorie</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead>Min / Max</TableHead>
                      <TableHead>Unité</TableHead>
                      <TableHead>Expiration</TableHead>
                      <TableHead>Lot</TableHead>
                      <TableHead>Emplacement</TableHead>
                      <TableHead>Contrôlé</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMeds.map(m => {
                      const stockStatus = m.currentStock <= m.minStock ? 'critical' : m.currentStock <= m.minStock * 1.5 ? 'low' : 'ok';
                      return (
                        <TableRow key={m.id} className={stockStatus === 'critical' ? 'bg-red-50' : stockStatus === 'low' ? 'bg-amber-50' : ''}>
                          <TableCell className="font-medium">{m.name}</TableCell>
                          <TableCell><span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${categoryColors[m.category]}`}>{categoryLabels[m.category]}</span></TableCell>
                          <TableCell className="font-mono font-bold text-right">{m.currentStock}</TableCell>
                          <TableCell className="font-mono text-xs text-center">{m.minStock} / {m.maxStock}</TableCell>
                          <TableCell>{m.unit}</TableCell>
                          <TableCell className="font-mono text-xs">{m.expiryDate}</TableCell>
                          <TableCell className="font-mono text-xs">{m.batchNumber}</TableCell>
                          <TableCell>{m.location}</TableCell>
                          <TableCell>
                            {m.isControlled && <Badge variant="destructive" className="text-xs"><Shield className="mr-1 h-3 w-3" /> Oui</Badge>}
                            {!m.isControlled && <Badge variant="outline" className="text-xs">Non</Badge>}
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

        <TabsContent value="alerts">
          <Card>
            <CardHeader>
              <CardTitle>Alertes & Habilitations sanitaires</CardTitle>
              <CardDescription>Surveillance conformité vaccinale, alertes épidémiologiques, formations secourisme</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-3">
                <Card className="border-amber-200 bg-amber-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-amber-600" /> Médicaments à expiration proche</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="p-2 rounded bg-white border">Bétadine solution - Exp. 31/12/2026 (30 jours)</div>
                    <div className="p-2 rounded bg-white border">Midazolam buccal - Exp. 30/11/2026 (1 jour !)</div>
                  </CardContent>
                </Card>
                <Card className="border-red-200 bg-red-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><AlertCircle className="h-5 w-5 text-red-600" /> Stocks critiques</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="p-2 rounded bg-white border">Bétadine: 8 flacons (min 5)</div>
                    <div className="p-2 rounded bg-white border">Midazolam: 5 seringues (min 3)</div>
                  </CardContent>
                </Card>
                <Card className="border-green-200 bg-green-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-green-600" /> Conformité vaccinale</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between"><span>DTP à jour</span><span className="font-bold">94%</span></div>
                    <div className="flex justify-between"><span>ROR à jour</span><span className="font-bold">91%</span></div>
                    <div className="flex justify-between"><span>Hépatite B (personnel)</span><span className="font-bold">87%</span></div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Habilitations secourisme (PSC1 / SST)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Personnel</TableHead>
                          <TableHead>Fonction</TableHead>
                          <TableHead>Certificat</TableHead>
                          <TableHead>Date obtention</TableHead>
                          <TableHead>Validité</TableHead>
                          <TableHead>Statut</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {[
                          { name: 'Infirmière Marie', role: 'Infirmière', cert: 'SST', date: '2024-03-15', validity: '2027-03-15', status: 'valid' },
                          { name: 'Prof. Martin', role: 'Enseignant', cert: 'PSC1', date: '2023-09-01', validity: '2026-09-01', status: 'expiring' },
                          { name: 'Surveillant Ahmed', role: 'Surveillant', cert: 'PSC1', date: '2024-01-20', validity: '2027-01-20', status: 'valid' },
                          { name: 'Agent Cantine', role: 'Cantine', cert: 'PSC1', date: '2022-11-10', validity: '2025-11-10', status: 'expired' },
                        ].map((p, i) => (
                          <TableRow key={i}>
                            <TableCell className="font-medium">{p.name}</TableCell>
                            <TableCell>{p.role}</TableCell>
                            <TableCell><Badge variant="outline">{p.cert}</Badge></TableCell>
                            <TableCell className="font-mono text-xs">{p.date}</TableCell>
                            <TableCell className="font-mono text-xs">{p.validity}</TableCell>
                            <TableCell><Badge variant={p.status === 'valid' ? 'success' : p.status === 'expiring' ? 'default' : 'destructive'}>{p.status}</Badge></TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}