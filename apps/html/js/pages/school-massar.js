import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { canListSchoolLife } from '../permissions.js';
import { pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';
import { insertSchoolRow, loadSchoolRows, missingTableLabel, rereadSchoolRow } from '../live-table.js';
import {
  MASSAR_EXPORT_COLUMNS,
  formatMinimizedStudentExport,
  minimizedExportCsv,
  neutralizeSpreadsheetCell,
} from '../massar-export.js';

bootProtectedPage({
  space: 'school',
  async onReady({ client, view, root }) {
    const body = el('div', { className: 'stack' });
    renderAppShell({
      root,
      view,
      currentSpace: 'school',
      client,
      title: 'Échanges Massar',
      body,
      currentPage: 'massar',
    });

    if (!canListSchoolLife(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucun export n’est inventé.' }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun identifiant d’établissement n’a pu être lu. L’export Massar n’est pas tenté.' }),
      ]));
      return;
    }

    body.append(el('p', {
      className: 'muted',
      text: `Module DOC-MSS pour l’établissement ${schoolId}. Export minimisé 7 colonnes. Neutralisation =+-@. Aucune API Massar. Les 56 modules ne sont pas déclarés livrés.`,
    }));

    const sample = ['=1+1', '+CMD', '-2', '@SUM', 'Dupont'];
    body.append(createPanel([
      el('h2', { text: 'Neutralisation' }),
      el('ul', { className: 'plain', id: 'massar-neutralize' }, sample.map((cell) =>
        el('li', { text: `${cell} → ${neutralizeSpreadsheetCell(cell)}` }),
      )),
    ]));

    const years = await client.from('academic_years').select('id, name, status').eq('school_id', schoolId).order('name');
    const students = await client.from('students').select('id, first_name, last_name, external_id, massar_code, class_id').eq('school_id', schoolId).order('last_name');
    const enrollments = await client.from('enrollments').select('id, student_id, class_id, academic_year_id, status').eq('school_id', schoolId);
    if (years.error || students.error || enrollments.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture Massar : ${describeError(years.error || students.error || enrollments.error)}` }),
      ]));
      return;
    }
    const year = (years.data ?? []).find((row) => row.status === 'active') || (years.data ?? [])[0] || null;
    const exportRows = formatMinimizedStudentExport(students.data ?? [], enrollments.data ?? [], year?.id, year?.name || '');
    const csv = minimizedExportCsv(exportRows);
    body.append(createPanel([
      el('h2', { text: 'Export minimisé 7 colonnes' }),
      el('p', { id: 'massar-export-count', text: `${exportRows.length} ligne(s) · colonnes ${MASSAR_EXPORT_COLUMNS.join(', ')}` }),
      el('pre', { id: 'massar-export-csv', text: csv }),
    ]));

    const batches = await loadSchoolRows(client, 'massar_import_batches', 'id, import_mode, status, total_rows, valid_rows, rejected_rows', schoolId, 'created_at');
    if (batches.missing) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: missingTableLabel('massar_import_batches') }),
      ]));
      return;
    }
    if (batches.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture massar_import_batches : ${describeError(batches.error)}` }),
      ]));
      return;
    }
    body.append(createPanel([
      el('h2', { text: 'massar_import_batches' }),
      el('p', { text: `${(batches.data ?? []).length} lot(s) lu(s).` }),
      (batches.data ?? []).length
        ? el('ul', { className: 'plain' }, (batches.data ?? []).map((row) =>
            el('li', { text: `${row.import_mode} · ${row.status} · ${row.total_rows} · id ${row.id}` }),
          ))
        : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucun lot visible.' }),
    ]));

    if (!year?.id) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucune année lue. L’écriture massar_import_batches n’est pas tentée.' }),
      ]));
      return;
    }

    const resultBox = el('div', { className: 'stack', id: 'massar-result' });
    const form = el('form', { className: 'form-grid', id: 'massar-batch-form' }, [
      el('h2', { text: 'Enregistrer un lot d’aperçu local' }),
      el('p', { className: 'muted', text: 'Écriture massar_import_batches locale. Aucun appel API Massar.' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer le lot Massar' }),
    ]);
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const inserted = await insertSchoolRow(client, 'massar_import_batches', {
        school_id: schoolId,
        academic_year_id: year.id,
        import_mode: 'strict',
        status: 'previewed',
        total_rows: exportRows.length,
        valid_rows: exportRows.length,
        rejected_rows: 0,
        errors_summary: [],
        created_by: view.user.id,
      }, 'id, import_mode, status, total_rows');
      if (inserted.missing) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('massar_import_batches') }),
        ]));
        return;
      }
      if (inserted.error || !inserted.data?.id) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', id: 'massar-error', text: `Erreur réelle d’écriture massar_import_batches : ${describeError(inserted.error)}` }),
        ]));
        return;
      }
      const reread = await rereadSchoolRow(client, 'massar_import_batches', 'id, import_mode, status, total_rows', inserted.data.id);
      if (reread.error || !reread.data) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'La relecture massar_import_batches n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      resultBox.append(createPanel([
        el('p', { className: 'status status-ok', id: 'massar-banner', text: `Lot Massar relu en base : ${reread.data.import_mode} · ${reread.data.status} · ${reread.data.total_rows} · id ${reread.data.id}` }),
      ]));
    });
    body.append(createPanel([form]), resultBox);
  },
});
