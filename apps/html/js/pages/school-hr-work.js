import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { canListSchoolLife } from '../permissions.js';
import { pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';
import { insertSchoolRow, loadSchoolRows, missingTableLabel, rereadSchoolRow } from '../live-table.js';

bootProtectedPage({
  space: 'school',
  async onReady({ client, view, root }) {
    const body = el('div', { className: 'stack' });
    renderAppShell({
      root,
      view,
      currentSpace: 'school',
      client,
      title: 'Temps et absences RH',
      body,
      currentPage: 'hr-work',
    });

    if (!canListSchoolLife(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucun congé n’est inventé.' }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun identifiant d’établissement n’a pu être lu. hr_leaves n’est pas interrogée.' }),
      ]));
      return;
    }

    body.append(el('p', {
      className: 'muted',
      text: `Module HR-WRK : lecture et écriture hr_leaves pour l’établissement ${schoolId}. Un refus RLS est affiché tel quel. Les 56 modules ne sont pas déclarés livrés.`,
    }));

    const listBox = el('div', { className: 'stack' });
    const resultBox = el('div', { className: 'stack', id: 'hr-work-result' });
    body.append(listBox, resultBox);

    async function reload() {
      listBox.replaceChildren();
      const listed = await loadSchoolRows(client, 'hr_leaves', 'id, employee_id, starts_on, ends_on, reason, status', schoolId, 'starts_on');
      if (listed.missing) {
        listBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('hr_leaves') }),
        ]));
        return;
      }
      if (listed.error) {
        listBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture hr_leaves : ${describeError(listed.error)}` }),
        ]));
        return;
      }
      const rows = listed.data ?? [];
      listBox.append(createPanel([
        el('h2', { text: 'hr_leaves' }),
        el('p', { text: `${rows.length} ligne(s) lue(s) depuis hr_leaves.` }),
        rows.length
          ? el('ul', { className: 'plain' }, rows.map((row) =>
              el('li', { text: `${row.reason} · ${row.status} · ${row.starts_on}–${row.ends_on} · id ${row.id}` }),
            ))
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucun congé visible.' }),
      ]));
    }

    await reload();

    const employees = await client.from('hr_employees').select('id, full_name, employee_code').eq('school_id', schoolId).order('full_name');
    if (employees.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture hr_employees : ${describeError(employees.error)}` }),
      ]));
      return;
    }

    const form = el('form', { className: 'form-grid', id: 'hr-work-form' }, [
      el('h2', { text: 'Enregistrer un congé' }),
      el('input', { name: 'employee_code', type: 'text', required: 'required', value: `HR-${Date.now()}`, placeholder: 'Code employé' }),
      el('input', { name: 'full_name', type: 'text', required: 'required', value: 'Employé HTML local', placeholder: 'Nom' }),
      el('input', { name: 'job_title', type: 'text', required: 'required', value: 'enseignant', placeholder: 'Poste' }),
      el('input', { name: 'starts_on', type: 'date', required: 'required' }),
      el('input', { name: 'ends_on', type: 'date', required: 'required' }),
      el('input', { name: 'reason', type: 'text', required: 'required', placeholder: 'Motif' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer le congé' }),
    ]);
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const data = new FormData(form);
      let employeeId = (employees.data ?? [])[0]?.id || null;
      if (!employeeId) {
        const created = await insertSchoolRow(client, 'hr_employees', {
          school_id: schoolId,
          employee_code: String(data.get('employee_code') || '').trim(),
          full_name: String(data.get('full_name') || '').trim(),
          job_title: String(data.get('job_title') || '').trim(),
        }, 'id, employee_code, full_name');
        if (created.missing) {
          resultBox.append(createPanel([
            el('p', { className: 'status status-warn', text: missingTableLabel('hr_employees') }),
          ]));
          return;
        }
        if (created.error || !created.data?.id) {
          resultBox.append(createPanel([
            el('p', { className: 'status status-error', id: 'hr-work-employee-error', text: `Erreur réelle d’écriture hr_employees : ${describeError(created.error)}` }),
          ]));
          return;
        }
        const employeeReread = await rereadSchoolRow(client, 'hr_employees', 'id, employee_code, full_name', created.data.id);
        if (employeeReread.error || !employeeReread.data) {
          resultBox.append(createPanel([
            el('p', { className: 'status status-error', text: 'La relecture hr_employees n’a retourné aucune ligne. Le congé n’est pas tenté.' }),
          ]));
          return;
        }
        employeeId = employeeReread.data.id;
        resultBox.append(createPanel([
          el('p', { className: 'status status-ok', text: `Employé relu en base : ${employeeReread.data.full_name} · id ${employeeReread.data.id}` }),
        ]));
      }
      const inserted = await insertSchoolRow(client, 'hr_leaves', {
        school_id: schoolId,
        employee_id: employeeId,
        starts_on: String(data.get('starts_on') || ''),
        ends_on: String(data.get('ends_on') || ''),
        reason: String(data.get('reason') || '').trim(),
        status: 'pending',
      }, 'id, reason, status');
      if (inserted.missing) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('hr_leaves') }),
        ]));
        return;
      }
      if (inserted.error || !inserted.data?.id) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', id: 'hr-work-error', text: `Erreur réelle d’écriture hr_leaves : ${describeError(inserted.error)}` }),
        ]));
        return;
      }
      const reread = await rereadSchoolRow(client, 'hr_leaves', 'id, reason, status, employee_id', inserted.data.id);
      if (reread.error || !reread.data) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'La relecture hr_leaves n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      resultBox.append(createPanel([
        el('p', { className: 'status status-ok', id: 'hr-work-banner', text: `Congé relu en base : ${reread.data.reason} · ${reread.data.status} · id ${reread.data.id}` }),
      ]));
      await reload();
    });
    body.append(createPanel([form]));
  },
});
