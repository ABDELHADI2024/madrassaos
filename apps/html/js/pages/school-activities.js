import { bootCatalogModule } from '../catalog-module.js';

bootCatalogModule({
  code: 'LOG-ACT',
  title: 'Activités et garderie',
  pageId: 'activities',
  hint: 'lecture et écriture logistics_activities',
  tables: ['logistics_activities'],
  columns: 'id, name, category, starts_on, ends_on, capacity, status',
  describe: (row) => `${row.name} · ${row.category} · ${row.status} · id ${row.id}`,
  write: true,
  writeTitle: 'Créer une activité',
  submitLabel: 'Enregistrer l’activité',
  rereadColumns: 'id, name, category, starts_on, ends_on, capacity, status',
  fields: ({ el }) => [
    el('input', { name: 'name', type: 'text', required: 'required', placeholder: 'Nom' }),
    el('input', { name: 'category', type: 'text', required: 'required', placeholder: 'Catégorie', value: 'club' }),
    el('input', { name: 'starts_on', type: 'date', required: 'required' }),
    el('input', { name: 'ends_on', type: 'date', required: 'required' }),
    el('input', { name: 'capacity', type: 'number', min: '1', required: 'required', value: '12' }),
  ],
  payload: ({ data, schoolId, view }) => ({
    school_id: schoolId,
    name: String(data.get('name') || '').trim(),
    category: String(data.get('category') || '').trim(),
    starts_on: String(data.get('starts_on') || ''),
    ends_on: String(data.get('ends_on') || ''),
    capacity: Number(data.get('capacity') || 12),
    status: 'planned',
    created_by: view.user.id,
  }),
  banner: (row) => `Activité relue en base : ${row.name} · ${row.status} · id ${row.id}`,
});
