import { bootCatalogModule } from '../catalog-module.js';

bootCatalogModule({
  code: 'LOG-FAC',
  title: 'Locaux et sécurité physique',
  pageId: 'facilities',
  hint: 'lecture et écriture logistics_facilities, sinon rooms',
  tables: ['logistics_facilities', 'rooms'],
  columns: '*',
  describe: (row) => `${row.name} · ${row.type || ''} · ${row.condition_status || row.capacity || ''} · id ${row.id}`,
  write: true,
  writeTitle: 'Créer un local',
  submitLabel: 'Enregistrer le local',
  rereadColumns: '*',
  fields: ({ el }) => [
    el('input', { name: 'name', type: 'text', required: 'required', placeholder: 'Nom' }),
    el('input', { name: 'type', type: 'text', required: 'required', placeholder: 'Type', value: 'classroom' }),
    el('input', { name: 'capacity', type: 'number', min: '1', value: '30' }),
  ],
  payload: ({ data, schoolId, view }) => ({
    school_id: schoolId,
    name: String(data.get('name') || '').trim(),
    type: String(data.get('type') || '').trim(),
    capacity: Number(data.get('capacity') || 30),
    condition_status: 'good',
    created_by: view.user.id,
  }),
  banner: (row) => `Local relu en base : ${row.name} · id ${row.id}`,
});
