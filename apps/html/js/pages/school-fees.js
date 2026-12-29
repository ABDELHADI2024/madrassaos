import { bootCatalogModule } from '../catalog-module.js';

bootCatalogModule({
  code: 'FIN-FEE',
  title: 'Tarifs et frais',
  pageId: 'fees',
  hint: 'lecture et écriture school_fee_schedules, distinct de saas_*',
  tables: ['school_fee_schedules'],
  columns: 'id, label, fee_type, amount_cents, level_name, installments_count',
  describe: (row) => `${row.label} · ${row.fee_type} · ${row.amount_cents} · id ${row.id}`,
  write: true,
  writeTitle: 'Créer un tarif scolaire',
  submitLabel: 'Enregistrer le tarif',
  rereadColumns: 'id, label, fee_type, amount_cents, level_name',
  prepare: async ({ client, schoolId }) => {
    const years = await client.from('academic_years').select('id, name').eq('school_id', schoolId).order('name');
    if (years.error) return { error: `Erreur réelle de lecture academic_years : ${years.error.message}` };
    if (!(years.data ?? []).length) return { skip: 'Aucune année lue. L’écriture school_fee_schedules n’est pas tentée.' };
    return { ok: true, years: years.data };
  },
  fields: ({ el, context }) => [
    el('select', { name: 'academic_year_id', required: 'required' }, (context.years || []).map((row) =>
      el('option', { value: row.id, text: row.name }),
    )),
    el('input', { name: 'label', type: 'text', required: 'required', placeholder: 'Libellé' }),
    el('input', { name: 'fee_type', type: 'text', required: 'required', placeholder: 'Type', value: 'tuition' }),
    el('input', { name: 'level_name', type: 'text', required: 'required', placeholder: 'Niveau', value: '6A' }),
    el('input', { name: 'amount_cents', type: 'number', min: '0', required: 'required', value: '150000' }),
  ],
  payload: ({ data, schoolId }) => ({
    school_id: schoolId,
    academic_year_id: String(data.get('academic_year_id') || ''),
    label: String(data.get('label') || '').trim(),
    fee_type: String(data.get('fee_type') || '').trim(),
    level_name: String(data.get('level_name') || '').trim(),
    amount_cents: Number(data.get('amount_cents') || 0),
    installments_count: 1,
  }),
  banner: (row) => `Tarif relu en base : ${row.label} · ${row.amount_cents} · id ${row.id}`,
});
