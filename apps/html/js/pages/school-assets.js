import { bootCatalogModule } from '../catalog-module.js';

bootCatalogModule({
  code: 'LOG-AST',
  title: 'Inventaire et équipements',
  pageId: 'assets',
  hint: 'lecture et écriture logistics_inventory',
  tables: ['logistics_inventory'],
  columns: 'id, item_code, label, category, quantity_on_hand, is_active',
  describe: (row) => `${row.item_code} · ${row.label} · ${row.quantity_on_hand} · id ${row.id}`,
  write: true,
  writeTitle: 'Créer un article d’inventaire',
  submitLabel: 'Enregistrer l’article',
  rereadColumns: 'id, item_code, label, category, quantity_on_hand',
  fields: ({ el }) => [
    el('input', { name: 'item_code', type: 'text', required: 'required', placeholder: 'Code' }),
    el('input', { name: 'label', type: 'text', required: 'required', placeholder: 'Libellé' }),
    el('input', { name: 'category', type: 'text', required: 'required', placeholder: 'Catégorie', value: 'mobilier' }),
    el('input', { name: 'quantity_on_hand', type: 'number', min: '0', required: 'required', value: '1' }),
  ],
  payload: ({ data, schoolId, view }) => ({
    school_id: schoolId,
    item_code: String(data.get('item_code') || '').trim(),
    label: String(data.get('label') || '').trim(),
    category: String(data.get('category') || '').trim(),
    quantity_on_hand: Number(data.get('quantity_on_hand') || 0),
    created_by: view.user.id,
  }),
  banner: (row) => `Article relu en base : ${row.item_code} · ${row.label} · id ${row.id}`,
});
