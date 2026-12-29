import { bootCatalogModule } from '../catalog-module.js';

bootCatalogModule({
  code: 'COM-CAL',
  title: 'Agenda et événements',
  pageId: 'calendar',
  hint: 'lecture et écriture school_calendar_events',
  tables: ['school_calendar_events'],
  columns: 'id, title, event_date, description, cancelled',
  describe: (row) => `${row.title} · ${row.event_date} · annulé ${row.cancelled ? 'oui' : 'non'} · id ${row.id}`,
  write: true,
  writeTitle: 'Créer un événement',
  submitLabel: 'Enregistrer l’événement',
  rereadColumns: 'id, title, event_date, description, cancelled',
  fields: ({ el }) => [
    el('input', { name: 'title', type: 'text', required: 'required', placeholder: 'Titre' }),
    el('input', { name: 'event_date', type: 'date', required: 'required' }),
    el('input', { name: 'description', type: 'text', placeholder: 'Description' }),
  ],
  payload: ({ data, schoolId }) => ({
    school_id: schoolId,
    title: String(data.get('title') || '').trim(),
    event_date: String(data.get('event_date') || ''),
    description: String(data.get('description') || '').trim(),
  }),
  banner: (row) => `Événement relu en base : ${row.title} · ${row.event_date} · id ${row.id}`,
});
