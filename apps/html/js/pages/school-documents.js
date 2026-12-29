import { bootCatalogModule } from '../catalog-module.js';

bootCatalogModule({
  code: 'DOC-DMS',
  title: 'Gestion documentaire',
  pageId: 'documents',
  hint: 'lecture school_documents. Aucun PDF n’est inventé',
  tables: ['school_documents'],
  columns: 'id, file_name, mime_type, storage_path, size_bytes',
  describe: (row) => `${row.file_name} · ${row.mime_type} · ${row.storage_path} · id ${row.id}`,
  write: true,
  writeTitle: 'Tenter l’enregistrement d’une fiche document',
  submitLabel: 'Enregistrer la fiche document',
  rereadColumns: 'id, file_name, mime_type, storage_path',
  fields: ({ el }) => [
    el('input', { name: 'file_name', type: 'text', required: 'required', placeholder: 'Nom de fichier' }),
    el('input', { name: 'storage_path', type: 'text', required: 'required', placeholder: 'Chemin storage réel' }),
  ],
  payload: ({ data, schoolId, view }) => ({
    school_id: schoolId,
    owner_entity_type: 'school',
    owner_entity_id: schoolId,
    storage_bucket: 'school-documents',
    storage_path: String(data.get('storage_path') || '').trim(),
    file_name: String(data.get('file_name') || '').trim(),
    mime_type: 'application/octet-stream',
    size_bytes: 0,
    uploaded_by: view.user.id,
  }),
  banner: (row) => `Document relu en base : ${row.file_name} · ${row.storage_path} · id ${row.id}`,
});
