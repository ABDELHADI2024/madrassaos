/**
 * Ouverture d’un module catalogue sur tables live.
 * Table absente ou refus RLS affiché tel quel. Aucun succès inventé.
 * Une écriture relue ne déclare pas le module ni les 244 sous-modules livrés.
 */

import { bootProtectedPage } from './boot.js';
import { describeError } from './errors.js';
import { canListSchoolLife } from './permissions.js';
import { pickSchoolId } from './scope.js';
import { createPanel, el, renderAppShell } from './layout.js';
import { insertSchoolRow, loadSchoolRows, missingTableLabel, probeTable, rereadSchoolRow } from './live-table.js';

function describeRow(row, fields) {
  return fields.map((field) => `${field}=${row[field] ?? ''}`).join(' · ') + ` · id ${row.id}`;
}

async function firstPresentTable(client, schoolId, tables) {
  const probes = [];
  for (const table of tables) {
    const probe = await probeTable(client, table, schoolId);
    probes.push({ table, present: probe.present, error: probe.error });
    if (probe.present) return { table, probes };
  }
  return { table: null, probes };
}

export function bootCatalogModule(spec) {
  bootProtectedPage({
    space: 'school',
    async onReady({ client, view, root }) {
      const body = el('div', { className: 'stack' });
      renderAppShell({
        root,
        view,
        currentSpace: 'school',
        client,
        title: spec.title,
        body,
        currentPage: spec.pageId,
      });

      if (!canListSchoolLife(view.snapshot)) {
        body.append(createPanel([
          el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucune ligne n’est inventée.' }),
        ]));
        return;
      }

      const schoolId = pickSchoolId(view);
      if (!schoolId) {
        body.append(createPanel([
          el('p', { className: 'status status-warn', text: `Aucun identifiant d’établissement n’a pu être lu. ${spec.code} n’est pas interrogé.` }),
        ]));
        return;
      }

      body.append(el('p', {
        className: 'muted',
        text: `Module ${spec.code} : ${spec.hint} pour l’établissement ${schoolId}. Un refus RLS est affiché tel quel. Les 56 modules ne sont pas déclarés livrés.`,
      }));

      if (typeof spec.extra === 'function') {
        await spec.extra({ client, view, body, schoolId, createPanel, el });
      }

      const resolved = await firstPresentTable(client, schoolId, spec.tables);
      if (!resolved.table) {
        body.append(createPanel([
          el('h2', { text: spec.code }),
          ...resolved.probes.map((probe) =>
            el('p', { className: 'status status-warn', id: `${spec.pageId}-missing`, text: missingTableLabel(probe.table) }),
          ),
          el('p', { className: 'muted', text: 'Aucune table n’est inventée. Aucune écriture n’est tentée.' }),
        ]));
        return;
      }

      const table = resolved.table;
      const listBox = el('div', { className: 'stack' });
      const resultBox = el('div', { className: 'stack', id: `${spec.pageId}-result` });
      body.append(listBox, resultBox);

      async function reload() {
        listBox.replaceChildren();
        const listed = await loadSchoolRows(client, table, spec.columns || '*', schoolId, spec.orderColumn || 'id');
        if (listed.missing) {
          listBox.append(createPanel([
            el('p', { className: 'status status-warn', text: missingTableLabel(table) }),
          ]));
          return [];
        }
        if (listed.error) {
          listBox.append(createPanel([
            el('p', { className: 'status status-error', text: `Erreur réelle de lecture ${table} : ${describeError(listed.error)}` }),
          ]));
          return [];
        }
        const rows = listed.data ?? [];
        listBox.append(createPanel([
          el('h2', { text: table }),
          el('p', { text: `${rows.length} ligne(s) lue(s) depuis ${table}.` }),
          rows.length
            ? el('ul', { className: 'plain' }, rows.map((row) =>
                el('li', { text: spec.describe ? spec.describe(row) : describeRow(row, spec.describeFields || ['id']) }),
              ))
            : el('p', { className: 'status status-info', text: `La requête a réussi et n’a retourné aucune ligne visible dans ${table}.` }),
        ]));
        return rows;
      }

      await reload();

      if (!spec.write) {
        body.append(createPanel([
          el('p', { className: 'muted', text: spec.readOnlyNote || 'Aucune écriture n’est tentée sur ce module dans ce lot.' }),
        ]));
        return;
      }

      const context = spec.prepare ? await spec.prepare({ client, schoolId, view }) : { ok: true };
      if (context.error) {
        body.append(createPanel([
          el('p', { className: 'status status-error', text: context.error }),
        ]));
        return;
      }
      if (context.skip) {
        body.append(createPanel([
          el('p', { className: 'status status-warn', text: context.skip }),
        ]));
        return;
      }

      const form = el('form', { className: 'form-grid', id: `${spec.pageId}-form` }, [
        el('h2', { text: spec.writeTitle || `Écrire ${table}` }),
        ...(spec.fields ? spec.fields({ el, context, schoolId, view }) : []),
        el('button', { className: 'btn btn-primary', type: 'submit', text: spec.submitLabel || 'Enregistrer' }),
      ]);
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        resultBox.replaceChildren();
        const data = new FormData(form);
        const payload = spec.payload({ data, schoolId, view, context });
        if (payload?.error) {
          resultBox.append(createPanel([
            el('p', { className: 'status status-warn', text: payload.error }),
          ]));
          return;
        }
        const inserted = await insertSchoolRow(client, table, payload, spec.rereadColumns || 'id');
        if (inserted.missing) {
          resultBox.append(createPanel([
            el('p', { className: 'status status-warn', text: missingTableLabel(table) }),
          ]));
          return;
        }
        if (inserted.error || !inserted.data?.id) {
          resultBox.append(createPanel([
            el('p', {
              className: 'status status-error',
              id: `${spec.pageId}-error`,
              text: `Erreur réelle d’écriture ${table} : ${describeError(inserted.error)}`,
            }),
          ]));
          return;
        }
        const reread = await rereadSchoolRow(client, table, spec.rereadColumns || '*', inserted.data.id);
        if (reread.error || !reread.data) {
          resultBox.append(createPanel([
            el('p', {
              className: 'status status-error',
              text: reread.error
                ? `Relecture ${table} refusée : ${describeError(reread.error)}`
                : `La relecture ${table} n’a retourné aucune ligne. Aucun succès n’est simulé.`,
            }),
          ]));
          return;
        }
        resultBox.append(createPanel([
          el('p', {
            className: 'status status-ok',
            id: `${spec.pageId}-banner`,
            text: spec.banner
              ? spec.banner(reread.data)
              : `Ligne relue en base : ${spec.describe ? spec.describe(reread.data) : describeRow(reread.data, spec.describeFields || ['id'])}`,
          }),
        ]));
        await reload();
      });
      body.append(createPanel([form]));
    },
  });
}
