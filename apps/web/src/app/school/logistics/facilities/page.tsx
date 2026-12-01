'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Building, Warehouse, Wrench, Users, Plus, Edit, Trash2, Search, Filter, MapPin, Home, Factory, Hammer } from 'lucide-react';

interface Site {
  id: string;
  name: string;
  code: string;
  type: 'main' | 'annex' | 'sports' | 'admin';
  address: string;
  buildings: number;
  capacity: number;
  isActive: boolean;
}

interface Building_ {
  id: string;
  name: string;
  code: string;
  siteId: string;
  floors: number;
  rooms: number;
  area: number;
  yearBuilt: number;
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  isActive: boolean;
}

interface Asset {
  id: string;
  name: string;
  category: string;
  buildingId: string;
  room: string;
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  assignedTo: string;
  purchaseDate: string;
  value: number;
}

interface Maintenance {
  id: string;
  assetId: string;
  type: 'preventive' | 'corrective' | 'inspection';
  description: string;
  scheduledDate: string;
  completedDate?: string;
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  cost: number;
  provider: string;
}

const mockSites: Site[] = [
  { id: 'site-1', name: 'Site Principal', code: 'MAIN', type: 'main', address: '123 Avenue Mohammed V, Casablanca', buildings: 4, capacity: 1200, isActive: true },
  { id: 'site-2', name: 'Annexe Primaire', code: 'ANNEX-P', type: 'annex', address: '45 Rue des Écoles, Casablanca', buildings: 2, capacity: 400, isActive: true },
  { id: 'site-3', name: 'Complexe Sportif', code: 'SPORT', type: 'sports', address: '78 Boulevard des Sports, Casablanca', buildings: 3, capacity: 500, isActive: true },
  { id: 'site-4', name: 'Bâtiment Administration', code: 'ADMIN', type: 'admin', address: '12 Place Administrative, Casablanca', buildings: 1, capacity: 100, isActive: true },
];

const mockBuildings: Building_[] = [
  { id: 'bld-1', name: 'Bâtiment A - Secondaire', code: 'BLD-A', siteId: 'site-1', floors: 3, rooms: 24, area: 3600, yearBuilt: 2010, condition: 'good', isActive: true },
  { id: 'bld-2', name: 'Bâtiment B - Primaire', code: 'BLD-B', siteId: 'site-1', floors: 2, rooms: 18, area: 2400, yearBuilt: 2010, condition: 'good', isActive: true },
  { id: 'bld-3', name: 'Bâtiment C - Sciences', code: 'BLD-C', siteId: 'site-1', floors: 2, rooms: 12, area: 1800, yearBuilt: 2015, condition: 'excellent', isActive: true },
  { id: 'bld-4', name: 'Bâtiment D - Admin', code: 'BLD-D', siteId: 'site-1', floors: 2, rooms: 10, area: 1200, yearBuilt: 2010, condition: 'fair', isActive: true },
  { id: 'bld-5', name: 'Annexe - Maternelle', code: 'ANN-M', siteId: 'site-2', floors: 1, rooms: 8, area: 800, yearBuilt: 2018, condition: 'excellent', isActive: true },
  { id: 'bld-6', name: 'Annexe - Élémentaire', code: 'ANN-E', siteId: 'site-2', floors: 2, rooms: 12, area: 1200, yearBuilt: 2018, condition: 'excellent', isActive: true },
  { id: 'bld-7', name: 'Gymnase', code: 'GYM', siteId: 'site-3', floors: 1, rooms: 4, area: 1200, yearBuilt: 2012, condition: 'good', isActive: true },
  { id: 'bld-8', name: 'Vestiaires', code: 'VEST', siteId: 'site-3', floors: 1, rooms: 6, area: 400, yearBuilt: 2012, condition: 'fair', isActive: true },
];

const mockAssets: Asset[] = [
  { id: 'ast-1', name: 'Projecteur Epson EB-98', category: 'Équipement pédagogique', buildingId: 'bld-1', room: 'A-101', condition: 'good', assignedTo: 'Prof. Martin', purchaseDate: '2023-09-01', value: 8500 },
  { id: 'ast-2', name: 'Ordinateur portable Dell', category: 'Informatique', buildingId: 'bld-1', room: 'A-102', condition: 'excellent', assignedTo: 'Prof. Dubois', purchaseDate: '2024-01-15', value: 12000 },
  { id: 'ast-3', name: 'Tableau interactif 75"', category: 'Équipement pédagogique', buildingId: 'bld-3', room: 'C-201', condition: 'excellent', assignedTo: 'Labo Sciences', purchaseDate: '2023-06-20', value: 25000 },
  { id: 'ast-4', name: 'Imprimante laser HP', category: 'Informatique', buildingId: 'bld-4', room: 'D-001', condition: 'good', assignedTo: 'Secrétariat', purchaseDate: '2022-11-10', value: 4500 },
  { id: 'ast-5', name: 'Mobilier classe 30 places', category: 'Mobilier', buildingId: 'bld-2', room: 'B-101', condition: 'good', assignedTo: 'Classe 6ème A', purchaseDate: '2020-08-01', value: 18000 },
];

const mockMaintenance: Maintenance[] = [
  { id: 'mnt-1', assetId: 'ast-1', type: 'preventive', description: 'Nettoyage filtre projecteur', scheduledDate: '2026-12-15', status: 'scheduled', cost: 0, provider: 'Interne' },
  { id: 'mnt-2', assetId: 'ast-2', type: 'corrective', description: 'Remplacement batterie', scheduledDate: '2026-12-10', completedDate: '2026-12-10', status: 'completed', cost: 850, provider: 'Dell Service' },
  { id: 'mnt-3', assetId: 'ast-3', type: 'inspection', description: 'Calibration tactile annuelle', scheduledDate: '2026-12-20', status: 'scheduled', cost: 0, provider: 'Fournisseur' },
  { id: 'mnt-4', assetId: 'ast-4', type: 'preventive', description: 'Changement toner', scheduledDate: '2026-12-05', completedDate: '2026-12-05', status: 'completed', cost: 450, provider: 'Interne' },
  { id: 'mnt-5', assetId: 'ast-5', type: 'corrective', description: 'Réparation chaise cassée', scheduledDate: '2026-12-08', status: 'in_progress', cost: 320, provider: 'Menuiserie Locale' },
];

export default function LogisticsFacilitiesPage() {
  const [activeTab, setActiveTab] = React.useState('sites');
  const [siteFilter, setSiteFilter] = React.useState('');
  const [buildingFilter, setBuildingFilter] = React.useState('');
  const [assetFilter, setAssetFilter] = React.useState('');
  const [maintenanceFilter, setMaintenanceFilter] = React.useState('');

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Salles, réservations, Maintenance & Équipements</h1>
        <p className="text-sm text-slate-500">Gestion des sites, bâtiments, inventaire matériel et maintenance préventive/corrective</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="sites"><MapPin className="mr-2 h-4 w-4" /> Sites & Bâtiments</TabsTrigger>
          <TabsTrigger value="rooms"><Home className="mr-2 h-4 w-4" /> Salles & Réservations</TabsTrigger>
          <TabsTrigger value="assets"><Warehouse className="mr-2 h-4 w-4" /> Inventaire & Équipements</TabsTrigger>
          <TabsTrigger value="maintenance"><Wrench className="mr-2 h-4 w-4" /> Maintenance & Réparations</TabsTrigger>
        </TabsList>

        <TabsContent value="sites">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Sites et campus</CardTitle>
                <Building className="h-5 w-5 text-slate-400" />
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockSites.map(site => (
                    <div key={site.id} className="p-4 rounded-lg border border-slate-200 hover:border-blue-300 transition-colors">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold text-slate-900">{site.name}</h4>
                          <p className="text-sm text-slate-500 font-mono">{site.code}</p>
                          <p className="text-xs text-slate-400 mt-1">{site.address}</p>
                        </div>
                        <Badge variant={site.isActive ? 'success' : 'secondary'}>{site.isActive ? 'Actif' : 'Inactif'}</Badge>
                      </div>
                      <div className="flex gap-4 mt-3 text-sm text-slate-600">
                        <span><Building className="mr-1 h-3 w-3 inline" /> {site.buildings} bâtiments</span>
                        <span><Users className="mr-1 h-3 w-3 inline" /> Capacité: {site.capacity}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Bâtiments</CardTitle>
                <Factory className="h-5 w-5 text-slate-400" />
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {mockBuildings.map(bld => {
                    const site = mockSites.find(s => s.id === bld.siteId);
                    return (
                      <div key={bld.id} className="p-3 rounded border border-slate-100">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">{bld.name}</p>
                            <p className="text-xs text-slate-500">{bld.code} · {site?.name}</p>
                          </div>
                          <Badge variant={bld.condition === 'excellent' ? 'success' : bld.condition === 'good' ? 'default' : bld.condition === 'fair' ? 'secondary' : 'destructive'}>{bld.condition}</Badge>
                        </div>
                        <div className="flex gap-4 mt-1 text-xs text-slate-500">
                          <span>{bld.floors} étages</span>
                          <span>{bld.rooms} salles</span>
                          <span>{bld.area} m²</span>
                          <span>Construit: {bld.yearBuilt}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="rooms">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Salles et réservations</CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouvelle réservation</Button>
              </div>
            </CardHeader>
            <CardContent>
              <Input placeholder="Filtrer par bâtiment, salle, type..." className="max-w-xs mb-4" />
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Bâtiment</TableHead>
                      <TableHead>Salle</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Capacité</TableHead>
                      <TableHead>Équipements</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Prochaine réservation</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockBuildings.flatMap(bld => [
                      { id: `${bld.id}-1`, building: bld.name, room: '101', type: 'Classe standard', capacity: 30, equipment: 'Projecteur, Tableau', status: 'Disponible', nextBooking: '10:00-11:00 Mathématiques' },
                      { id: `${bld.id}-2`, building: bld.name, room: '102', type: 'Classe standard', capacity: 30, equipment: 'Projecteur', status: 'Occupée', nextBooking: '11:00-12:00 Français' },
                      { id: `${bld.id}-3`, building: bld.name, room: '201', type: 'Laboratoire', capacity: 24, equipment: 'Paillasses, Hotte', status: 'Disponible', nextBooking: '14:00-16:00 SVT' },
                    ]).map(r => (
                      <TableRow key={r.id}>
                        <TableCell>{r.building}</TableCell>
                        <TableCell className="font-mono">{r.room}</TableCell>
                        <TableCell><Badge variant="outline">{r.type}</Badge></TableCell>
                        <TableCell>{r.capacity} places</TableCell>
                        <TableCell className="text-sm text-slate-500">{r.equipment}</TableCell>
                        <TableCell><Badge variant={r.status === 'Disponible' ? 'success' : 'destructive'}>{r.status}</Badge></TableCell>
                        <TableCell className="text-sm text-slate-500">{r.nextBooking}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assets">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Inventaire matériel et mobilier</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouvel équipement</Button>
            </CardHeader>
            <CardContent>
              <Input placeholder="Rechercher équipement, bâtiment, responsable..." value={assetFilter} onChange={e => setAssetFilter(e.target.value)} className="max-w-xs mb-4" />
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Équipement</TableHead>
                      <TableHead>Catégorie</TableHead>
                      <TableHead>Bâtiment / Salle</TableHead>
                      <TableHead>État</TableHead>
                      <TableHead>Assigné à</TableHead>
                      <TableHead>Date achat</TableHead>
                      <TableHead>Valeur</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockAssets.filter(a => a.name.toLowerCase().includes(assetFilter.toLowerCase()) || a.category.toLowerCase().includes(assetFilter.toLowerCase())).map(a => {
                      const bld = mockBuildings.find(b => b.id === a.buildingId);
                      return (
                        <TableRow key={a.id}>
                          <TableCell className="font-medium">{a.name}</TableCell>
                          <TableCell><Badge variant="outline">{a.category}</Badge></TableCell>
                          <TableCell>{bld?.name} / {a.room}</TableCell>
                          <TableCell><Badge variant={a.condition === 'excellent' ? 'success' : a.condition === 'good' ? 'default' : a.condition === 'fair' ? 'secondary' : 'destructive'}>{a.condition}</Badge></TableCell>
                          <TableCell>{a.assignedTo}</TableCell>
                          <TableCell className="font-mono text-xs">{a.purchaseDate}</TableCell>
                          <TableCell className="font-mono text-right">{a.value.toLocaleString()} MAD</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="maintenance">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Maintenance et réparations</CardTitle>
              <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" /> Nouvelle intervention</Button>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 mb-4">
                <Select value={maintenanceFilter} onValueChange={setMaintenanceFilter}>
                  <SelectTrigger className="w-48"><SelectValue placeholder="Tous statuts" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Tous statuts</SelectItem>
                    <SelectItem value="scheduled">Planifiée</SelectItem>
                    <SelectItem value="in_progress">En cours</SelectItem>
                    <SelectItem value="completed">Terminée</SelectItem>
                    <SelectItem value="cancelled">Annulée</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Équipement</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Date prévue</TableHead>
                      <TableHead>Date réalisée</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Coût</TableHead>
                      <TableHead>Prestataire</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockMaintenance.filter(m => !maintenanceFilter || m.status === maintenanceFilter).map(m => {
                      const asset = mockAssets.find(a => a.id === m.assetId);
                      return (
                        <TableRow key={m.id}>
                          <TableCell>{asset?.name || m.assetId}</TableCell>
                          <TableCell><Badge variant={m.type === 'preventive' ? 'success' : m.type === 'corrective' ? 'destructive' : 'default'}>{m.type}</Badge></TableCell>
                          <TableCell className="max-w-xs truncate">{m.description}</TableCell>
                          <TableCell className="font-mono text-xs">{m.scheduledDate}</TableCell>
                          <TableCell className="font-mono text-xs">{m.completedDate || '—'}</TableCell>
                          <TableCell>
                            <Badge variant={m.status === 'completed' ? 'success' : m.status === 'in_progress' ? 'default' : m.status === 'scheduled' ? 'secondary' : 'destructive'}>
                              {m.status.replace('_', ' ')}
                            </Badge>
                          </TableCell>
                          <TableCell className="font-mono text-right">{m.cost > 0 ? m.cost.toLocaleString() + ' MAD' : '—'}</TableCell>
                          <TableCell>{m.provider}</TableCell>
                        </TableRow>
                      );
                    })}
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