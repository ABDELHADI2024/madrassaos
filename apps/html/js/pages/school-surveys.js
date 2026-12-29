import { bootCatalogModule } from '../catalog-module.js';

bootCatalogModule({
  code: 'COM-SRV',
  title: 'Enquêtes et sondages',
  pageId: 'surveys',
  hint: 'sonde des tables d’enquêtes déjà présentes',
  tables: ['surveys', 'survey_campaigns', 'polls', 'questionnaires'],
  write: false,
  readOnlyNote: 'COM-SRV : aucune écriture n’est tentée tant qu’aucune table live n’est relue.',
});
