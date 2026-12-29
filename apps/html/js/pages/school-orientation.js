import { bootCatalogModule } from '../catalog-module.js';

bootCatalogModule({
  code: 'PED-ORI',
  title: 'Orientation et accompagnement',
  pageId: 'orientation',
  hint: 'sonde des tables d’orientation déjà présentes',
  tables: ['guidance_sessions', 'student_guidance', 'orientation_interviews', 'counseling_notes'],
  write: false,
  readOnlyNote: 'PED-ORI : aucune écriture n’est tentée tant qu’aucune table live n’est relue.',
});
