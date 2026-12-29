import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { canListSchoolLife, canWriteSchoolFinance } from '../permissions.js';
import { canOpenSchoolRoleSpace, schoolRoleSpaceRefusal } from '../role-spaces.js';
import { pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';
import { loadSchoolRows, missingTableLabel, rereadSchoolRow } from '../live-table.js';
import {
  createSchoolInvoice,
  describeFeeSchedule,
  describeInvoice,
  describePayment,
  feeSchedulePayload,
  insertFeeSchedule,
  insertInvoiceDirect,
  insertPaymentDirect,
  invoiceRpcPayload,
  loadFeeSchedules,
  loadSchoolInvoices,
  loadSchoolPayments,
  paymentRpcPayload,
  recordSchoolPayment,
  rereadFeeSchedule,
  rereadSchoolInvoice,
  rereadSchoolPayment,
} from '../school-finance.js';

function simpleTable(headers, rows, cells) {
  return el('table', {}, [
    el('thead', {}, [el('tr', {}, headers.map((text) => el('th', { text })))]),
    el('tbody', {}, rows.map((row) => el('tr', {}, cells(row).map((text) => el('td', { text: text == null ? '' : String(text) }))))),
  ]);
}

function dueDateDefault() {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + 30);
  return date.toISOString().slice(0, 10);
}

bootProtectedPage({
  space: 'school',
  async onReady({ client, view, root }) {
    const body = el('div', { className: 'stack' });
    renderAppShell({
      root,
      view,
      currentSpace: 'school',
      client,
      title: (view.roles || []).includes('finance') ? 'Espace finance' : 'Finance scolaire',
      body,
      currentPage: 'finance',
    });

    if (!canListSchoolLife(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucune ligne finance n’est inventée.' }),
      ]));
      return;
    }

    if (!canOpenSchoolRoleSpace(view.snapshot, 'finance')) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', id: 'role-space-denied', text: schoolRoleSpaceRefusal('finance') }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun identifiant d’établissement n’a pu être lu. Les tables school_* ne sont pas interrogées.' }),
      ]));
      return;
    }

    body.append(el('p', {
      className: 'muted',
      text: `Lecture school_fee_schedules, school_invoices et school_payments pour l’établissement ${schoolId}. Finance SaaS (saas_*) non utilisée. Un refus RLS est affiché tel quel.`,
    }));

    const listBox = el('div', { className: 'stack' });
    const resultBox = el('div', { className: 'stack' });
    body.append(listBox, resultBox);

    async function reloadLists() {
      listBox.replaceChildren();
      const fees = await loadFeeSchedules(client, schoolId);
      const invoices = await loadSchoolInvoices(client, schoolId);
      const payments = await loadSchoolPayments(client, schoolId);

      function renderList(title, result, emptyText, table) {
        if (result.error) {
          listBox.append(createPanel([
            el('p', { className: 'status status-error', text: `Erreur réelle de lecture ${title} : ${describeError(result.error)}` }),
          ]));
          return [];
        }
        const rows = result.data ?? [];
        listBox.append(createPanel([
          el('h2', { text: title }),
          el('p', { text: `${rows.length} ligne(s) lue(s) depuis ${title}.` }),
          rows.length ? table(rows) : el('p', { className: 'status status-info', text: emptyText }),
        ]));
        return rows;
      }

      const feeRows = renderList(
        'school_fee_schedules',
        fees,
        'La requête a réussi et n’a retourné aucune ligne visible.',
        (rows) => simpleTable(
          ['Libellé', 'Type', 'Montant (centimes)', 'Niveau', 'Échéances'],
          rows,
          (row) => [row.label, row.fee_type, row.amount_cents, row.level_name, row.installments_count],
        ),
      );
      const invoiceRows = renderList(
        'school_invoices',
        invoices,
        'La requête a réussi et n’a retourné aucune ligne visible.',
        (rows) => simpleTable(
          ['Numéro', 'Statut', 'Total', 'Payé', 'Élève', 'Échéance', 'Id'],
          rows,
          (row) => [row.invoice_number, row.status, row.total_cents, row.paid_cents, row.student_id, row.due_date, row.id],
        ),
      );
      const paymentRows = renderList(
        'school_payments',
        payments,
        'La requête a réussi et n’a retourné aucune ligne visible.',
        (rows) => simpleTable(
          ['Montant', 'Méthode', 'Statut', 'Facture', 'Référence', 'Id'],
          rows,
          (row) => [row.amount_cents, row.method, row.status, row.invoice_id, row.reference, row.id],
        ),
      );
      return { feeRows, invoiceRows, paymentRows };
    }

    const listed = await reloadLists();

    const years = await client
      .from('academic_years')
      .select('id, name, school_id')
      .eq('school_id', schoolId)
      .order('name');
    if (years.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture academic_years : ${describeError(years.error)}` }),
      ]));
      return;
    }
    const yearRows = years.data ?? [];

    const students = await client
      .from('students')
      .select('id, first_name, last_name, matricule')
      .eq('school_id', schoolId)
      .order('last_name');
    if (students.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture students : ${describeError(students.error)}` }),
      ]));
      return;
    }
    const studentRows = students.data ?? [];

    async function showError(prefix, error) {
      resultBox.append(createPanel([
        el('p', { className: 'status status-error', text: `${prefix} : ${describeError(error)}` }),
      ]));
    }

    async function probeUnauthorizedWrites() {
      const probeBox = el('div', { className: 'stack' });
      const yearId = yearRows[0]?.id;
      const studentId = studentRows[0]?.id;
      const feeProbe = el('button', {
        className: 'btn btn-primary',
        type: 'button',
        id: 'finance-fee-write-probe',
        text: 'Tenter une écriture school_fee_schedules',
      });
      feeProbe.addEventListener('click', async () => {
        probeBox.replaceChildren();
        if (!yearId) {
          probeBox.append(createPanel([
            el('p', { className: 'status status-warn', text: 'Aucune année lue. L’écriture school_fee_schedules n’est pas tentée.' }),
          ]));
          return;
        }
        const inserted = await insertFeeSchedule(client, feeSchedulePayload({
          schoolId,
          academicYearId: yearId,
          levelName: '6A',
          feeType: 'tuition',
          label: `PROBE-FEE-${Date.now()}`,
          amountCents: 1000,
        }));
        if (inserted.error) {
          probeBox.append(createPanel([
            el('p', { className: 'status status-error', text: `Erreur réelle d’écriture school_fee_schedules : ${describeError(inserted.error)}` }),
          ]));
          return;
        }
        probeBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'L’insert school_fee_schedules a réussi alors qu’un refus RLS était attendu. Aucun succès n’est simulé.' }),
        ]));
      });

      const invoiceProbe = el('button', {
        className: 'btn btn-primary',
        type: 'button',
        id: 'finance-invoice-write-probe',
        text: 'Tenter une écriture school_invoices',
      });
      invoiceProbe.addEventListener('click', async () => {
        probeBox.replaceChildren();
        if (!yearId || !studentId) {
          probeBox.append(createPanel([
            el('p', { className: 'status status-warn', text: 'Aucun élève ou aucune année lu. L’écriture school_invoices n’est pas tentée.' }),
          ]));
          return;
        }
        const direct = await insertInvoiceDirect(client, {
          school_id: schoolId,
          academic_year_id: yearId,
          student_id: studentId,
          invoice_number: `PROBE-INV-${Date.now()}`,
          due_date: dueDateDefault(),
          total_cents: 1000,
          paid_cents: 0,
          status: 'issued',
        });
        if (direct.error) {
          probeBox.append(createPanel([
            el('p', { className: 'status status-error', text: `Erreur réelle d’écriture directe school_invoices : ${describeError(direct.error)}` }),
          ]));
        } else {
          probeBox.append(createPanel([
            el('p', { className: 'status status-error', text: 'L’insert direct school_invoices a réussi alors qu’un refus était attendu. Aucun succès n’est simulé.' }),
          ]));
        }
        const rpc = await createSchoolInvoice(client, invoiceRpcPayload({
          schoolId,
          studentId,
          academicYearId: yearId,
          amountCents: 1000,
          dueDate: dueDateDefault(),
          label: `PROBE-INV-RPC-${Date.now()}`,
          idempotencyKey: `probe-inv-${Date.now()}`,
        }));
        if (rpc.error) {
          probeBox.append(createPanel([
            el('p', { className: 'status status-error', text: `Erreur réelle RPC sms_create_school_invoice : ${describeError(rpc.error)}` }),
          ]));
          return;
        }
        probeBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'Le RPC sms_create_school_invoice a réussi alors qu’un refus était attendu. Aucun succès n’est simulé.' }),
        ]));
      });

      body.append(createPanel([
        el('p', {
          className: 'status status-info',
          text: 'Cette session peut éventuellement lire la finance scolaire, sans rôle d’écriture côté interface. Un refus RLS ou RPC doit s’afficher tel quel.',
        }),
        feeProbe,
        invoiceProbe,
      ]));
      body.append(probeBox);
    }

    if (!canWriteSchoolFinance(view.snapshot)) {
      await probeUnauthorizedWrites();
      return;
    }

    if (!yearRows.length) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucune année scolaire lue. Les écritures finance ne sont pas tentées.' }),
      ]));
      return;
    }

    const feeForm = el('form', { className: 'form-grid', id: 'fee-schedule-create-form' }, [
      el('h2', { text: 'Créer un tarif' }),
      el('p', { className: 'muted', text: `Écriture school_fee_schedules pour l’établissement ${schoolId}. Un refus RLS est affiché tel quel.` }),
      el('label', { for: 'academic_year_id', text: 'Année' }),
      el('select', { id: 'academic_year_id', name: 'academic_year_id', required: 'required' }, yearRows.map((row) =>
        el('option', { value: row.id, text: row.name }),
      )),
      el('label', { for: 'level_name', text: 'Niveau' }),
      el('input', { id: 'level_name', name: 'level_name', type: 'text', required: 'required', value: '6A' }),
      el('label', { for: 'fee_type', text: 'Type' }),
      el('select', { id: 'fee_type', name: 'fee_type' }, [
        el('option', { value: 'tuition', text: 'tuition' }),
        el('option', { value: 'registration', text: 'registration' }),
        el('option', { value: 'transport', text: 'transport' }),
        el('option', { value: 'canteen', text: 'canteen' }),
        el('option', { value: 'activity', text: 'activity' }),
        el('option', { value: 'other', text: 'other' }),
      ]),
      el('label', { for: 'fee_label', text: 'Libellé' }),
      el('input', { id: 'fee_label', name: 'fee_label', type: 'text', required: 'required' }),
      el('label', { for: 'amount_cents', text: 'Montant (centimes)' }),
      el('input', { id: 'amount_cents', name: 'amount_cents', type: 'number', min: '0', required: 'required', value: '150000' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer le tarif' }),
    ]);

    feeForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const data = new FormData(feeForm);
      const payload = feeSchedulePayload({
        schoolId,
        academicYearId: String(data.get('academic_year_id') || ''),
        levelName: String(data.get('level_name') || ''),
        feeType: String(data.get('fee_type') || 'tuition'),
        label: String(data.get('fee_label') || ''),
        amountCents: String(data.get('amount_cents') || ''),
      });
      if (!payload.academic_year_id || !payload.level_name || !payload.label || !Number.isFinite(payload.amount_cents)) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: 'Année, niveau, libellé et montant sont requis.' }),
        ]));
        return;
      }
      const inserted = await insertFeeSchedule(client, payload);
      if (inserted.error) {
        await showError('Erreur réelle d’écriture school_fee_schedules', inserted.error);
        return;
      }
      if (!inserted.data?.id) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'L’insert n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      const reread = await rereadFeeSchedule(client, inserted.data.id);
      if (reread.error || !reread.data) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: reread.error ? `Relecture school_fee_schedules refusée : ${describeError(reread.error)}` : 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      resultBox.append(createPanel([
        el('p', { className: 'status status-ok', text: `Ligne relue en base : ${describeFeeSchedule(reread.data)}` }),
      ]));
      await reloadLists();
    });

    body.append(createPanel([feeForm]));

    if (!studentRows.length) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun élève lu. La création de facture n’est pas tentée.' }),
      ]));
      return;
    }

    const invoiceForm = el('form', { className: 'form-grid', id: 'invoice-create-form' }, [
      el('h2', { text: 'Créer une facture scolaire' }),
      el('p', { className: 'muted', text: 'Écriture via sms_create_school_invoice. L’insert direct school_invoices est tenté d’abord ; un refus RLS est affiché, puis le RPC live est utilisé s’il est autorisé.' }),
      el('label', { for: 'invoice_year_id', text: 'Année' }),
      el('select', { id: 'invoice_year_id', name: 'invoice_year_id', required: 'required' }, yearRows.map((row) =>
        el('option', { value: row.id, text: row.name }),
      )),
      el('label', { for: 'invoice_student_id', text: 'Élève' }),
      el('select', { id: 'invoice_student_id', name: 'invoice_student_id', required: 'required' }, studentRows.map((row) =>
        el('option', { value: row.id, text: `${row.first_name} ${row.last_name} · ${row.matricule}` }),
      )),
      el('label', { for: 'invoice_amount', text: 'Montant (centimes)' }),
      el('input', { id: 'invoice_amount', name: 'invoice_amount', type: 'number', min: '1', required: 'required', value: '25000' }),
      el('label', { for: 'invoice_due', text: 'Échéance' }),
      el('input', { id: 'invoice_due', name: 'invoice_due', type: 'date', min: '1990-01-01', max: '2100-12-31', required: 'required', value: dueDateDefault() }),
      el('label', { for: 'invoice_label', text: 'Libellé' }),
      el('input', { id: 'invoice_label', name: 'invoice_label', type: 'text' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la facture' }),
    ]);

    invoiceForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const data = new FormData(invoiceForm);
      const yearId = String(data.get('invoice_year_id') || '');
      const studentId = String(data.get('invoice_student_id') || '');
      const amountCents = Number(data.get('invoice_amount') || 0);
      const dueDate = String(data.get('invoice_due') || '');
      const label = String(data.get('invoice_label') || '');
      if (!yearId || !studentId || amountCents <= 0 || !dueDate) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: 'Année, élève, montant et échéance sont requis.' }),
        ]));
        return;
      }

      const direct = await insertInvoiceDirect(client, {
        school_id: schoolId,
        academic_year_id: yearId,
        student_id: studentId,
        invoice_number: `HTML-DIR-${Date.now()}`,
        due_date: dueDate,
        total_cents: amountCents,
        paid_cents: 0,
        status: 'issued',
        label: label || null,
      });
      if (!direct.error && direct.data?.id) {
        const rereadDirect = await rereadSchoolInvoice(client, direct.data.id);
        if (rereadDirect.data) {
          resultBox.append(createPanel([
            el('p', { className: 'status status-ok', text: `Ligne relue en base après insert direct : ${describeInvoice(rereadDirect.data)}` }),
          ]));
          await reloadLists();
          return;
        }
      }
      if (direct.error) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle d’écriture directe school_invoices : ${describeError(direct.error)}` }),
        ]));
      }

      const created = await createSchoolInvoice(client, invoiceRpcPayload({
        schoolId,
        studentId,
        academicYearId: yearId,
        amountCents,
        dueDate,
        label,
        idempotencyKey: `html-inv-${Date.now()}`,
      }));
      if (created.error) {
        await showError('Erreur réelle RPC sms_create_school_invoice', created.error);
        return;
      }
      const invoiceId = created.data;
      if (!invoiceId) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'Le RPC n’a retourné aucun identifiant. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      const reread = await rereadSchoolInvoice(client, invoiceId);
      if (reread.error || !reread.data) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: reread.error ? `Relecture school_invoices refusée : ${describeError(reread.error)}` : 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      resultBox.append(createPanel([
        el('p', { className: 'status status-ok', text: `Ligne relue en base : ${describeInvoice(reread.data)}` }),
      ]));
      await reloadLists();
    });

    body.append(createPanel([invoiceForm]));

    const payable = (listed.invoiceRows || []).filter((row) => ['issued', 'partial', 'overdue'].includes(String(row.status)));
    const currentInvoices = await loadSchoolInvoices(client, schoolId);
    const invoiceChoices = (currentInvoices.data ?? []).filter((row) => ['issued', 'partial', 'overdue'].includes(String(row.status)));
    const paymentChoices = invoiceChoices.length ? invoiceChoices : payable;

    if (!paymentChoices.length) {
      body.append(createPanel([
        el('p', { className: 'status status-info', text: 'Aucune facture payable lue. L’encaissement n’est pas tenté tant qu’aucune facture n’est visible.' }),
      ]));
      return;
    }

    const paymentForm = el('form', { className: 'form-grid', id: 'payment-create-form' }, [
      el('h2', { text: 'Enregistrer un paiement scolaire' }),
      el('p', { className: 'muted', text: 'Écriture via sms_record_school_payment, méthode transfer. Un refus RPC est affiché tel quel.' }),
      el('label', { for: 'payment_invoice_id', text: 'Facture' }),
      el('select', { id: 'payment_invoice_id', name: 'payment_invoice_id', required: 'required' }, paymentChoices.map((row) =>
        el('option', { value: row.id, text: `${row.invoice_number} · reste ${row.total_cents - row.paid_cents - (row.credit_cents || 0)}` }),
      )),
      el('label', { for: 'payment_amount', text: 'Montant (centimes)' }),
      el('input', { id: 'payment_amount', name: 'payment_amount', type: 'number', min: '1', required: 'required', value: '5000' }),
      el('label', { for: 'payment_reference', text: 'Référence' }),
      el('input', { id: 'payment_reference', name: 'payment_reference', type: 'text' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer le paiement' }),
    ]);

    paymentForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const data = new FormData(paymentForm);
      const invoiceId = String(data.get('payment_invoice_id') || '');
      const amountCents = Number(data.get('payment_amount') || 0);
      const invoiceRead = await rereadSchoolInvoice(client, invoiceId);
      const invoice = invoiceRead.data;
      if (invoiceRead.error) {
        await showError('Relecture school_invoices refusée', invoiceRead.error);
        return;
      }
      if (!invoice || amountCents <= 0) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: 'Facture et montant sont requis.' }),
        ]));
        return;
      }
      const directPayment = await insertPaymentDirect(client, {
        school_id: schoolId,
        invoice_id: invoiceId,
        amount_cents: amountCents,
        method: 'transfer',
        status: 'recorded',
      });
      if (directPayment.error) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle d’écriture directe school_payments : ${describeError(directPayment.error)}` }),
        ]));
      } else {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'L’insert direct school_payments a réussi alors qu’un refus était attendu. Aucun succès n’est simulé.' }),
        ]));
      }
      const recorded = await recordSchoolPayment(client, paymentRpcPayload({
        schoolId,
        yearId: invoice.academic_year_id,
        invoiceId,
        amountCents,
        method: 'transfer',
        reference: String(data.get('payment_reference') || ''),
        key: `html-pay-${Date.now()}`,
      }));
      if (recorded.error) {
        await showError('Erreur réelle RPC sms_record_school_payment', recorded.error);
        return;
      }
      const paymentId = recorded.data;
      if (!paymentId) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'Le RPC n’a retourné aucun identifiant. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      const reread = await rereadSchoolPayment(client, paymentId);
      if (reread.error || !reread.data) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: reread.error ? `Relecture school_payments refusée : ${describeError(reread.error)}` : 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      const invoiceReread = await rereadSchoolInvoice(client, invoiceId);
      resultBox.append(createPanel([
        el('p', { className: 'status status-ok', text: `Paiement relu en base : ${describePayment(reread.data)}` }),
        invoiceReread.data
          ? el('p', { className: 'status status-ok', text: `Facture relue en base : ${describeInvoice(invoiceReread.data)}` })
          : el('p', { className: 'status status-error', text: 'La relecture de la facture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
      ]));
      await reloadLists();
    });

    body.append(createPanel([paymentForm]));

    const expenseBox = el('div', { className: 'stack' });
    const expenseResult = el('div', { className: 'stack', id: 'finance-expense-result' });
    body.append(expenseBox, expenseResult);
    async function reloadExpenses() {
      expenseBox.replaceChildren();
      const listed = await loadSchoolRows(client, 'school_expenses', 'id, category, label, amount_cents, status, requested_by', schoolId, 'id');
      if (listed.missing) {
        expenseBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('school_expenses') }),
        ]));
        return;
      }
      if (listed.error) {
        expenseBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture school_expenses : ${describeError(listed.error)}` }),
        ]));
        return;
      }
      const rows = listed.data ?? [];
      expenseBox.append(createPanel([
        el('h2', { text: 'Dépenses scolaires' }),
        el('p', { text: `${rows.length} ligne(s) lue(s) depuis school_expenses.` }),
        rows.length
          ? simpleTable(['Libellé', 'Montant', 'Statut', 'Id'], rows, (row) => [row.label, row.amount_cents, row.status, row.id])
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune dépense visible.' }),
      ]));
    }
    await reloadExpenses();
    const approveForm = el('form', { className: 'form-grid', id: 'finance-expense-approve-form' }, [
      el('h2', { text: 'Approuver une dépense pending' }),
      el('p', { className: 'muted', text: 'Approbation uniquement par sms_approve_school_expense. L’insert direct n’est pas utilisé. L’auto-approbation est refusée par la RPC.' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Tenter sms_approve_school_expense' }),
    ]);
    approveForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      expenseResult.replaceChildren();
      const listed = await client.from('school_expenses').select('id, label, status, requested_by').eq('school_id', schoolId).eq('status', 'pending').order('created_at', { ascending: false }).limit(1).maybeSingle();
      if (listed.error || !listed.data?.id) {
        expenseResult.append(createPanel([
          el('p', { className: listed.error ? 'status status-error' : 'status status-warn', text: listed.error ? `Lecture school_expenses refusée : ${describeError(listed.error)}` : 'Aucune dépense pending lue. L’approbation n’invente aucun identifiant.' }),
        ]));
        return;
      }
      const approved = await client.rpc('sms_approve_school_expense', {
        p_school_id: schoolId,
        p_expense_id: listed.data.id,
      });
      if (approved.error) {
        expenseResult.append(createPanel([
          el('p', { className: 'status status-error', id: 'finance-expense-approve-error', text: `Erreur réelle RPC sms_approve_school_expense : ${describeError(approved.error)} · dépense ${listed.data.id}` }),
        ]));
        return;
      }
      const reread = await rereadSchoolRow(client, 'school_expenses', 'id, label, status, amount_cents', listed.data.id);
      if (reread.error || !reread.data) {
        expenseResult.append(createPanel([
          el('p', { className: 'status status-error', text: 'La relecture school_expenses n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      expenseResult.append(createPanel([
        el('p', { className: 'status status-ok', id: 'finance-expense-banner', text: `Dépense relue en base : ${reread.data.label} · ${reread.data.status} · id ${reread.data.id}` }),
      ]));
      await reloadExpenses();
    });
    body.append(createPanel([approveForm]));
  },
});
