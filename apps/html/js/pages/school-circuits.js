import { bootProtectedPage } from '../boot.js';
import {
  CIRCUITS,
  classifyCircuitStatus,
  classifyCircuitStep,
  probeCircuit,
} from '../circuits.js';
import { dateInputAttrs, requireSchoolIsoDate, todayIso } from '../dates.js';
import { describeError } from '../errors.js';
import { canListSchoolLife } from '../permissions.js';
import { canOpenSchoolCircuitsHub, schoolCircuitsHubRefusal } from '../role-spaces.js';
import { pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';
import {
  insertSchoolRow,
  loadSchoolRows,
  missingRpcLabel,
  missingTableLabel,
  rereadSchoolRow,
  updateSchoolRow,
} from '../live-table.js';
import {
  createSchoolInvoice,
  insertInvoiceDirect,
  insertPaymentDirect,
  invoiceRpcPayload,
  paymentRpcPayload,
  recordSchoolPayment,
  rereadSchoolInvoice,
  rereadSchoolPayment,
} from '../school-finance.js';
import { attendancePayload, insertAttendanceRecord, loadTimetableSlots, rereadAttendanceRecord } from '../attendance.js';
import { formatGradeDisplay } from '../c05.js';
import { evaluationPayload, insertEvaluation, rereadEvaluation } from '../evaluations.js';
import { gradePayload, insertGradeEntry, rereadGradeEntry } from '../grades.js';

function simpleTable(headers, rows, cells) {
  return el('table', {}, [
    el('thead', {}, [el('tr', {}, headers.map((text) => el('th', { text })))]),
    el('tbody', {}, rows.map((row) =>
      el('tr', {}, cells(row).map((text) => el('td', { text: text == null ? '' : String(text) }))),
    )),
  ]);
}

function optionNodes(rows, label) {
  return (rows || []).map((row) => el('option', { value: row.id, text: label(row) }));
}

async function loadContext(client, schoolId) {
  const [years, students, classes, subjects, evaluations] = await Promise.all([
    client.from('academic_years').select('id, name').eq('school_id', schoolId).order('name'),
    client.from('students').select('id, first_name, last_name, matricule, class_id, user_id, parent_user_id').eq('school_id', schoolId).order('last_name'),
    client.from('classes').select('id, name, academic_year_id').eq('school_id', schoolId).order('name'),
    client.from('subjects').select('id, name, code').eq('school_id', schoolId).order('name'),
    client.from('evaluations').select('id, title, class_id, status').eq('school_id', schoolId).order('evaluation_date'),
  ]);
  return { years, students, classes, subjects, evaluations };
}

function statusClass(status) {
  if (status === 'FONCTIONNEL') return 'status status-ok';
  if (status === 'BLOQUÉ') return 'status status-error';
  if (status === 'ABSENT') return 'status status-warn';
  return 'status status-info';
}

async function renderProbe(panel, probes) {
  const items = [];
  for (const row of probes.tables) {
    items.push(el('li', { text: row.missing ? missingTableLabel(row.name) : `${row.name} : présente${row.error ? ` · lecture ${row.errorCode}` : ''}` }));
  }
  for (const row of probes.rpcs) {
    items.push(el('li', { text: row.missing ? missingRpcLabel(row.name) : `${row.name} : présente${row.error ? ` · sonde ${row.errorCode}` : ''}` }));
  }
  panel.append(el('ul', { className: 'plain' }, items));
}

async function renderListedTable(body, client, schoolId, table, columns, headers, cells) {
  const listed = await loadSchoolRows(client, table, columns, schoolId, 'id');
  if (listed.missing) {
    body.append(el('p', { className: 'status status-warn', text: missingTableLabel(table) }));
    return [];
  }
  if (listed.error) {
    body.append(el('p', { className: 'status status-error', text: `Erreur réelle de lecture ${table} : ${describeError(listed.error)}` }));
    return [];
  }
  const rows = listed.data ?? [];
  body.append(el('p', { text: `${rows.length} ligne(s) lue(s) depuis ${table}.` }));
  if (rows.length) body.append(simpleTable(headers, rows, cells));
  else body.append(el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune ligne visible.' }));
  return rows;
}

function writeOutcome(error, rereadId) {
  if (rereadId) return { attempted: true, rereadId, blocked: false };
  const code = error?.code || error?.message || null;
  return { attempted: true, rereadId: null, blocked: Boolean(error), error, errorCode: code };
}

async function insertAndReread(client, table, payload, columns) {
  const inserted = await insertSchoolRow(client, table, payload, columns);
  if (inserted.missing) return { missing: true, error: inserted.error, data: null };
  if (inserted.error) return { missing: false, error: inserted.error, data: null };
  if (!inserted.data?.id) return { missing: false, error: { message: 'insert sans ligne' }, data: null };
  const reread = await rereadSchoolRow(client, table, columns, inserted.data.id);
  if (reread.error || !reread.data) {
    return { missing: false, error: reread.error || { message: 'relecture vide' }, data: null };
  }
  return { missing: false, error: null, data: reread.data };
}

function bindWrite(form, resultBox, runner) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    resultBox.replaceChildren();
    await runner(new FormData(form), resultBox);
  });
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
      title: 'Circuits métier',
      body,
      currentPage: 'circuits',
    });

    if (!canListSchoolLife(view.snapshot) && !view.snapshot.isPlatformAdmin) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', id: 'circuits-hub-denied', text: 'Cette session n’a pas d’espace établissement. Aucun circuit n’est interrogé.' }),
      ]));
      return;
    }

    if (!canOpenSchoolCircuitsHub(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', id: 'circuits-hub-denied', text: schoolCircuitsHubRefusal() }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId && !view.snapshot.isPlatformAdmin) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun identifiant d’établissement n’a pu être lu. Les circuits école ne sont pas interrogés.' }),
      ]));
      return;
    }

    body.append(createPanel([
      el('p', { text: 'Vingt circuits métier. Chaque table et chaque RPC est sondée en live. Table ou RPC absente : ABSENTE. Un circuit n’est FONCTIONNEL qu’après une écriture réelle relue en base. Une seule écriture ne termine pas le circuit canonique. Chaque étape suivante est classée exercée et relue, refus réel, ou non tentée. Aucun bulletin certifié n’est produit. Finance scolaire distincte de saas_*.' }),
      el('p', { className: 'muted', text: 'Les 244 sous-modules ne sont pas livrés par cet écran.' }),
    ]));

    const groupId = (view.snapshot.groupMemberships || [])[0]?.group_id
      || (view.snapshot.groups || [])[0]?.id
      || null;
    const context = schoolId ? await loadContext(client, schoolId) : null;
    const yearRows = context?.years?.error ? [] : (context?.years?.data ?? []);
    const studentRows = context?.students?.error ? [] : (context?.students?.data ?? []);
    const classRows = context?.classes?.error ? [] : (context?.classes?.data ?? []);
    const subjectRows = context?.subjects?.error ? [] : (context?.subjects?.data ?? []);
    const evaluationRows = context?.evaluations?.error ? [] : (context?.evaluations?.data ?? []);

    for (const circuit of CIRCUITS) {
      const panel = createPanel([]);
      panel.id = `circuit-${circuit.code}`;
      panel.append(el('h2', { text: `${circuit.code} · ${circuit.label}` }));
      const statusNode = el('p', { className: 'status status-info', id: `circuit-status-${circuit.code}`, text: 'Sonde en cours…' });
      panel.append(statusNode);
      body.append(panel);

      const probes = await probeCircuit(client, circuit, { schoolId, groupId });
      await renderProbe(panel, probes);

      const listBox = el('div', { className: 'stack' });
      const resultBox = el('div', { className: 'stack' });
      panel.append(listBox, resultBox);

      let write = { attempted: false };
      let step = { attempted: false };
      const stepNode = el('p', { className: 'status status-info', id: `circuit-step-${circuit.code}`, text: 'Étape suivante : non tentée' });
      panel.append(stepNode);
      const applyStatus = () => {
        const classified = classifyCircuitStatus({ probes, write });
        statusNode.className = statusClass(classified.status);
        statusNode.textContent = `${classified.status} · ${classified.proof}`;
        statusNode.dataset.status = classified.status;
        statusNode.dataset.proof = classified.proof;
        const classifiedStep = classifyCircuitStep(step);
        stepNode.className = classifiedStep.status === 'exercée et relue'
          ? 'status status-ok'
          : classifiedStep.status === 'refus réel'
            ? 'status status-error'
            : 'status status-info';
        stepNode.textContent = `Étape suivante : ${classifiedStep.status} · ${classifiedStep.proof}`;
        stepNode.dataset.stepStatus = classifiedStep.status;
        stepNode.dataset.stepProof = classifiedStep.proof;
      };

      async function reloadCircuitLists() {
        listBox.replaceChildren();
        if (!schoolId) return;
        if (circuit.code === 'admission') {
          await renderListedTable(listBox, client, schoolId, 'admissions', 'id, candidate_last_name, candidate_first_name, desired_level, stage', ['Candidat', 'Niveau', 'Étape'], (row) => [`${row.candidate_last_name} ${row.candidate_first_name}`, row.desired_level, row.stage]);
        } else if (circuit.code === 'pedagogie') {
          await renderListedTable(listBox, client, schoolId, 'classes', 'id, name, academic_year_id', ['Classe', 'Année'], (row) => [row.name, row.academic_year_id]);
          await renderListedTable(listBox, client, schoolId, 'evaluations', 'id, title, status', ['Titre', 'Statut'], (row) => [row.title, row.status]);
        } else if (circuit.code === 'planning') {
          await renderListedTable(listBox, client, schoolId, 'timetable_slots', 'id, class_id, day_of_week, start_time, end_time', ['Classe', 'Jour', 'Début', 'Fin'], (row) => [row.class_id, row.day_of_week, row.start_time, row.end_time]);
        } else if (circuit.code === 'ressources') {
          await renderListedTable(listBox, client, schoolId, 'school_documents', 'id, file_name, mime_type, storage_path', ['Fichier', 'Type', 'Chemin'], (row) => [row.file_name, row.mime_type, row.storage_path]);
        } else if (circuit.code === 'devoir') {
          await renderListedTable(listBox, client, schoolId, 'homework_assignments', 'id, title, class_id, due_at', ['Titre', 'Classe', 'Échéance'], (row) => [row.title, row.class_id, row.due_at]);
          await renderListedTable(listBox, client, schoolId, 'homework_submissions', 'id, assignment_id, student_id, status, content', ['Devoir', 'Élève', 'Statut', 'Rendu'], (row) => [row.assignment_id, row.student_id, row.status, row.content]);
        } else if (circuit.code === 'notes') {
          await renderListedTable(listBox, client, schoolId, 'grade_entries', 'id, evaluation_id, student_id, special_status, score', ['Évaluation', 'Élève', 'Statut', 'Note'], (row) => [row.evaluation_id, row.student_id, row.special_status, formatGradeDisplay(row)]);
        } else if (circuit.code === 'bulletins') {
          await renderListedTable(listBox, client, schoolId, 'report_card_snapshots', 'id, student_id, term, version, general_average, is_published_to_family', ['Élève', 'Période', 'Version', 'Moyenne', 'Publié famille', 'Id'], (row) => [row.student_id, row.term, row.version, row.general_average, row.is_published_to_family, row.id]);
          await renderListedTable(listBox, client, schoolId, 'grade_entries', 'id, evaluation_id, student_id, special_status, score', ['Évaluation', 'Élève', 'Statut', 'Affichage'], (row) => [row.evaluation_id, row.student_id, row.special_status, formatGradeDisplay(row)]);
        } else if (circuit.code === 'absences') {
          await renderListedTable(listBox, client, schoolId, 'attendance_records', 'id, student_id, attendance_date, status', ['Élève', 'Date', 'Statut'], (row) => [row.student_id, row.attendance_date, row.status]);
          await renderListedTable(listBox, client, schoolId, 'attendance_justifications', 'id, attendance_record_id, reason, status', ['Absence', 'Motif', 'Statut'], (row) => [row.attendance_record_id, row.reason, row.status]);
        } else if (circuit.code === 'discipline') {
          await renderListedTable(listBox, client, schoolId, 'discipline_events', 'id, student_id, event_type, severity, description', ['Élève', 'Type', 'Gravité', 'Description'], (row) => [row.student_id, row.event_type, row.severity, row.description]);
        } else if (circuit.code === 'facturation') {
          await renderListedTable(listBox, client, schoolId, 'school_invoices', 'id, invoice_number, status, total_cents, paid_cents', ['Numéro', 'Statut', 'Total', 'Payé'], (row) => [row.invoice_number, row.status, row.total_cents, row.paid_cents]);
          await renderListedTable(listBox, client, schoolId, 'school_payments', 'id, invoice_id, amount_cents, method, status', ['Facture', 'Montant', 'Méthode', 'Statut', 'Id'], (row) => [row.invoice_id, row.amount_cents, row.method, row.status, row.id]);
        } else if (circuit.code === 'depenses') {
          await renderListedTable(listBox, client, schoolId, 'school_expenses', 'id, category, label, amount_cents, status', ['Catégorie', 'Libellé', 'Montant', 'Statut'], (row) => [row.category, row.label, row.amount_cents, row.status]);
        } else if (circuit.code === 'documents') {
          await renderListedTable(listBox, client, schoolId, 'student_requests', 'id, student_id, request_type, subject, status', ['Élève', 'Type', 'Sujet', 'Statut'], (row) => [row.student_id, row.request_type, row.subject, row.status]);
        } else if (circuit.code === 'autorisations_parentales') {
          await renderListedTable(listBox, client, schoolId, 'parent_authorizations', 'id, student_id, authorization_type, title, status', ['Élève', 'Type', 'Titre', 'Statut'], (row) => [row.student_id, row.authorization_type, row.title, row.status]);
        } else if (circuit.code === 'rh_conges') {
          await renderListedTable(listBox, client, schoolId, 'hr_leaves', 'id, employee_id, starts_on, ends_on, status', ['Employé', 'Début', 'Fin', 'Statut'], (row) => [row.employee_id, row.starts_on, row.ends_on, row.status]);
          await renderListedTable(listBox, client, schoolId, 'hr_employees', 'id, employee_code, full_name', ['Code', 'Nom'], (row) => [row.employee_code, row.full_name]);
        } else if (circuit.code === 'transport') {
          await renderListedTable(listBox, client, schoolId, 'transport_routes', 'id, code, label, capacity', ['Code', 'Libellé', 'Capacité'], (row) => [row.code, row.label, row.capacity]);
        } else if (circuit.code === 'cantine') {
          await renderListedTable(listBox, client, schoolId, 'canteen_menus', 'id, menu_date, title', ['Date', 'Titre'], (row) => [row.menu_date, row.title]);
        } else if (circuit.code === 'bibliotheque') {
          await renderListedTable(listBox, client, schoolId, 'library_books', 'id, title, author, copies_available', ['Titre', 'Auteur', 'Dispo'], (row) => [row.title, row.author, row.copies_available]);
          await renderListedTable(listBox, client, schoolId, 'library_loans', 'id, book_id, due_date, returned_at', ['Livre', 'Échéance', 'Retour'], (row) => [row.book_id, row.due_date, row.returned_at]);
        } else if (circuit.code === 'sante') {
          await renderListedTable(listBox, client, schoolId, 'logistics_infirmary', 'id, visit_date, reason, status', ['Date', 'Motif', 'Statut'], (row) => [row.visit_date, row.reason, row.status]);
        }
      }

      await reloadCircuitLists();

      const missingPrimary = probes.tables[0]?.missing;
      if (circuit.code === 'creation_ecole') {
        panel.append(el('p', { className: 'muted', text: 'Création école : opération locale saas_create_school réservée au super admin. Aucune base distante n’est contactée.' }));
        if (!view.snapshot.isPlatformAdmin) {
          write = { attempted: true, blocked: true, errorCode: 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED' };
          panel.append(el('p', { className: 'status status-warn', text: 'Cette session n’est pas super admin. La création d’école n’est pas tentée.' }));
        } else if (probes.rpcs.find((row) => row.name === 'saas_create_school')?.missing) {
          panel.append(el('p', { className: 'status status-warn', text: missingRpcLabel('saas_create_school') }));
        } else {
          const form = el('form', { className: 'form-grid', id: 'circuit-create-school-form' }, [
            el('label', { for: 'circuit_school_name', text: 'Nom' }),
            el('input', { id: 'circuit_school_name', name: 'name', type: 'text', required: 'required' }),
            el('label', { for: 'circuit_school_code', text: 'Code' }),
            el('input', { id: 'circuit_school_code', name: 'code', type: 'text', required: 'required' }),
            el('button', { className: 'btn btn-primary', type: 'submit', text: 'Créer l’école locale' }),
          ]);
          bindWrite(form, resultBox, async (data) => {
            const created = await client.rpc('saas_create_school', {
              p_name: String(data.get('name') || '').trim(),
              p_code: String(data.get('code') || '').trim(),
              p_country_code: 'MA',
            });
            if (created.error) {
              write = writeOutcome(created.error, null);
              resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle RPC saas_create_school : ${describeError(created.error)}` }));
              applyStatus();
              return;
            }
            const reread = await client.from('schools').select('id, code, name, status').eq('id', created.data).maybeSingle();
            if (reread.error || !reread.data) {
              write = writeOutcome(reread.error || { message: 'relecture vide' }, null);
              resultBox.append(el('p', { className: 'status status-error', text: reread.error ? `Relecture schools refusée : ${describeError(reread.error)}` : 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
              applyStatus();
              return;
            }
            write = writeOutcome(null, reread.data.id);
            resultBox.append(el('p', { className: 'status status-ok', text: `École relue en base : ${reread.data.code} · ${reread.data.name} · ${reread.data.status} · id ${reread.data.id}` }));
            applyStatus();
          });
          panel.append(form);
        }
      } else if (circuit.code === 'groupe_consolidation') {
        panel.append(el('p', { className: 'muted', text: 'Consolidation : lecture get_group_consolidated_kpis. Aucune écriture de consolidation n’est inventée. Un compte groupe lit aussi group.html.' }));
        if (probes.rpcs[0]?.missing) {
          panel.append(el('p', { className: 'status status-warn', text: missingRpcLabel('get_group_consolidated_kpis') }));
        } else if (!groupId) {
          panel.append(el('p', { className: 'status status-warn', text: 'Aucun groupe lu pour cette session. La RPC n’est pas appelée avec un identifiant inventé au-delà de la sonde.' }));
        } else {
          const kpis = await client.rpc('get_group_consolidated_kpis', { p_group_id: groupId });
          if (kpis.error) {
            write = writeOutcome(kpis.error, null);
            panel.append(el('p', { className: 'status status-error', text: `Erreur réelle RPC get_group_consolidated_kpis : ${describeError(kpis.error)}` }));
          } else {
            const rows = kpis.data ?? [];
            panel.append(el('p', { text: `${rows.length} école(s) lue(s) depuis get_group_consolidated_kpis.` }));
            if (rows.length) {
              panel.append(simpleTable(['Code', 'Nom', 'Statut', 'Élèves'], rows, (row) => [row.school_code, row.school_name, row.school_status, row.student_count]));
            }
          }
        }
      } else if (circuit.code === 'bulletins') {
        panel.append(el('p', { className: 'muted', text: 'Bulletins : génération d’un cliché non publié. Aucun bulletin certifié n’est produit. La publication famille est tentée seulement pour afficher un refus réel. 0, absent et dispensé restent distincts.' }));
        if (missingPrimary) {
          panel.append(el('p', { className: 'status status-warn', text: missingTableLabel('report_card_snapshots') }));
        } else if (schoolId && !probes.rpcs.find((row) => row.name === 'sms_generate_report_card_snapshot')?.missing) {
          const snapshotKey = `sms-html-last-snapshot:${schoolId}`;
          let lastSnapshotId = sessionStorage.getItem(snapshotKey);
          const rememberSnapshot = (id) => {
            lastSnapshotId = id || null;
            if (lastSnapshotId) sessionStorage.setItem(snapshotKey, lastSnapshotId);
            else sessionStorage.removeItem(snapshotKey);
          };
          const form = el('form', { className: 'form-grid', id: 'circuit-bulletins-form' }, [
            el('h3', { text: 'Générer un cliché non publié' }),
            el('select', { name: 'class_id', required: 'required' }, optionNodes(classRows, (row) => row.name)),
            el('select', { name: 'student_id', required: 'required' }, optionNodes(studentRows, (row) => `${row.first_name} ${row.last_name}`)),
            el('input', { name: 'term', type: 'text', required: 'required', value: 'T1' }),
            el('button', { className: 'btn btn-primary', type: 'submit', text: 'Générer le cliché' }),
          ]);
          bindWrite(form, resultBox, async (data) => {
            const studentId = String(data.get('student_id') || '');
            const student = studentRows.find((row) => row.id === studentId);
            const classId = student?.class_id || String(data.get('class_id') || '');
            const selected = classRows.find((row) => row.id === classId);
            const generated = await client.rpc('sms_generate_report_card_snapshot', {
              p_school_id: schoolId,
              p_academic_year_id: selected?.academic_year_id || yearRows[0]?.id,
              p_student_id: studentId,
              p_class_id: classId,
              p_term: String(data.get('term') || 'T1').trim(),
              p_general_average: 0,
              p_class_rank: 1,
              p_total_students: Math.max(studentRows.length, 1),
              p_payload: { certified: false, source: 'html-circuits' },
              p_payload_hash: `html-circuits-${Date.now()}`,
              p_actor: view.user.id,
            });
            if (generated.error) {
              write = writeOutcome(generated.error, null);
              resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle RPC sms_generate_report_card_snapshot : ${describeError(generated.error)}` }));
              applyStatus();
              return;
            }
            const listed = await client
              .from('report_card_snapshots')
              .select('id, student_id, term, version, general_average, is_published_to_family')
              .eq('school_id', schoolId)
              .eq('student_id', String(data.get('student_id') || ''))
              .order('created_at', { ascending: false })
              .limit(1)
              .maybeSingle();
            if (listed.error || !listed.data) {
              write = writeOutcome(listed.error || { message: 'relecture vide' }, null);
              resultBox.append(el('p', { className: 'status status-error', text: listed.error ? `Relecture report_card_snapshots refusée : ${describeError(listed.error)}` : 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
            } else if (listed.data.is_published_to_family) {
              write = writeOutcome({ code: 'PUBLISHED_UNEXPECTED', message: 'cliché publié' }, null);
              resultBox.append(el('p', { className: 'status status-error', text: 'Le cliché relu est publié à la famille. Aucun bulletin certifié n’est accepté dans ce lot.' }));
            } else {
              rememberSnapshot(listed.data.id);
              write = writeOutcome(null, listed.data.id);
              resultBox.append(el('p', { className: 'status status-ok', id: 'circuit-bulletin-snapshot', text: `Cliché relu en base : période ${listed.data.term} · version ${listed.data.version} · moyenne ${listed.data.general_average} · publié famille non · id ${listed.data.id}` }));
              applyStatus();
              await reloadCircuitLists();
            }
            applyStatus();
          });
          panel.append(form);
          const publishForm = el('form', { className: 'form-grid', id: 'circuit-bulletins-publish-form' }, [
            el('h3', { text: 'Tenter la publication famille' }),
            el('p', { className: 'muted', text: 'Aucun bulletin certifié. Si la RPC refuse, l’erreur réelle est affichée.' }),
            el('button', { className: 'btn btn-primary', type: 'submit', text: 'Tenter sms_publish_report_card_snapshot' }),
          ]);
          bindWrite(publishForm, resultBox, async () => {
            const snapshotId = lastSnapshotId || sessionStorage.getItem(snapshotKey);
            if (!snapshotId) {
              step = { attempted: true, blocked: true, errorCode: 'aucun cliché relu dans cette session' };
              resultBox.append(el('p', { className: 'status status-warn', text: 'Aucun cliché relu dans cette session. La publication n’invente aucun identifiant.' }));
              applyStatus();
              return;
            }
            const latest = await rereadSchoolRow(client, 'report_card_snapshots', 'id, is_published_to_family', snapshotId);
            if (latest.error || !latest.data?.id) {
              step = { attempted: true, blocked: true, errorCode: latest.error?.code || 'relecture vide' };
              resultBox.append(el('p', { className: 'status status-error', text: latest.error ? `Relecture report_card_snapshots refusée : ${describeError(latest.error)}` : 'Aucun cliché lu. La publication n’est pas tentée avec un identifiant inventé.' }));
              applyStatus();
              return;
            }
            const published = await client.rpc('sms_publish_report_card_snapshot', {
              p_school_id: schoolId,
              p_snapshot_id: latest.data.id,
              p_actor: view.user.id,
            });
            if (published.error) {
              step = { attempted: true, blocked: true, errorCode: published.error.code || published.error.message };
              const still = await rereadSchoolRow(client, 'report_card_snapshots', 'id, is_published_to_family', latest.data.id);
              resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle RPC sms_publish_report_card_snapshot : ${describeError(published.error)}` }));
              if (still.data?.id) {
                resultBox.append(el('p', { className: 'status status-warn', text: `Cliché relu après refus : publié famille ${still.data.is_published_to_family ? 'oui' : 'non'} · id ${still.data.id}. Aucun bulletin certifié.` }));
              }
            } else {
              const reread = await rereadSchoolRow(client, 'report_card_snapshots', 'id, is_published_to_family, general_average', latest.data.id);
              if (reread.error || !reread.data) {
                step = { attempted: true, blocked: true, errorCode: reread.error?.code || 'relecture vide' };
                resultBox.append(el('p', { className: 'status status-error', text: 'La relecture report_card_snapshots n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
              } else {
                step = { attempted: true, rereadId: reread.data.id };
                resultBox.append(el('p', { className: 'status status-ok', id: 'circuit-bulletin-published', text: `Cliché relu en base : publié famille ${reread.data.is_published_to_family ? 'oui' : 'non'} · moyenne ${reread.data.general_average} · id ${reread.data.id}. Aucun bulletin certifié.` }));
                await reloadCircuitLists();
              }
            }
            applyStatus();
          });
          panel.append(publishForm);
          const pdfForm = el('form', { className: 'form-grid', id: 'circuit-bulletins-pdf-form' }, [
            el('h3', { text: 'Tenter le PDF du cliché relu' }),
            el('p', { className: 'muted', text: 'Aucun PDF n’est inventé. Si le cliché relu n’a pas de chemin réel, l’étape reste non tentée.' }),
            el('button', { className: 'btn btn-primary', type: 'submit', text: 'Tenter le PDF' }),
          ]);
          bindWrite(pdfForm, resultBox, async () => {
            const snapshotId = lastSnapshotId || sessionStorage.getItem(snapshotKey);
            const latest = snapshotId
              ? await client.from('report_card_snapshots').select('id, payload, is_published_to_family, general_average').eq('id', snapshotId).maybeSingle()
              : await client.from('report_card_snapshots').select('id, payload, is_published_to_family, general_average').eq('school_id', schoolId).eq('is_published_to_family', true).order('created_at', { ascending: false }).limit(1).maybeSingle();
            if (latest.error || !latest.data?.id) {
              step = { attempted: false };
              resultBox.append(el('p', { className: latest.error ? 'status status-error' : 'status status-warn', id: 'circuit-bulletin-pdf-unattempted', text: latest.error ? `Relecture report_card_snapshots refusée : ${describeError(latest.error)}` : 'PDF non tenté : aucun cliché relu. Aucun identifiant n’est inventé.' }));
              applyStatus();
              return;
            }
            const payload = latest.data.payload && typeof latest.data.payload === 'object' ? latest.data.payload : {};
            const path = payload.pdf_path || payload.storage_path || payload.pdfPath || null;
            if (!path) {
              step = { attempted: false };
              resultBox.append(el('p', { className: 'status status-warn', id: 'circuit-bulletin-pdf-unattempted', text: `PDF non tenté : le cliché relu ${latest.data.id} ne contient aucun chemin PDF. Aucun PDF n’est inventé.` }));
              applyStatus();
              return;
            }
            const downloaded = await client.storage.from('school-documents').download(path);
            if (downloaded.error) {
              step = { attempted: true, blocked: true, errorCode: downloaded.error.code || downloaded.error.message };
              resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle de lecture PDF : ${describeError(downloaded.error)}` }));
            } else {
              step = { attempted: true, rereadId: latest.data.id };
              resultBox.append(el('p', { className: 'status status-ok', text: `PDF relu pour le cliché ${latest.data.id}. Aucun bulletin certifié.` }));
            }
            applyStatus();
          });
          panel.append(pdfForm);
        } else if (probes.rpcs.find((row) => row.name === 'sms_generate_report_card_snapshot')?.missing) {
          panel.append(el('p', { className: 'status status-warn', text: missingRpcLabel('sms_generate_report_card_snapshot') }));
        }
      } else if (missingPrimary) {
        panel.append(el('p', { className: 'status status-warn', text: missingTableLabel(circuit.tables[0]) }));
        panel.append(el('p', { className: 'muted', text: 'L’écriture n’est pas tentée : la table live est absente.' }));
      } else if (circuit.code === 'admission' && schoolId) {
        const form = el('form', { className: 'form-grid', id: 'circuit-admission-form' }, [
          el('h3', { text: 'Candidature' }),
          el('input', { id: 'circuit_adm_last', name: 'candidate_last_name', type: 'text', required: 'required', placeholder: 'Nom' }),
          el('input', { id: 'circuit_adm_first', name: 'candidate_first_name', type: 'text', required: 'required', placeholder: 'Prénom' }),
          el('input', { id: 'circuit_adm_level', name: 'desired_level', type: 'text', required: 'required', placeholder: 'Niveau' }),
          el('input', { id: 'circuit_adm_guardian', name: 'guardian_name', type: 'text', required: 'required', placeholder: 'Tuteur' }),
          el('input', { id: 'circuit_adm_phone', name: 'guardian_phone', type: 'text', required: 'required', placeholder: 'Téléphone' }),
          el('select', { id: 'circuit_adm_year', name: 'target_academic_year_id', required: 'required' }, optionNodes(yearRows, (row) => row.name)),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la candidature' }),
        ]);
        bindWrite(form, resultBox, async (data) => {
          const result = await insertAndReread(client, 'admissions', {
            school_id: schoolId,
            target_academic_year_id: String(data.get('target_academic_year_id') || ''),
            candidate_first_name: String(data.get('candidate_first_name') || '').trim(),
            candidate_last_name: String(data.get('candidate_last_name') || '').trim(),
            desired_level: String(data.get('desired_level') || '').trim(),
            guardian_name: String(data.get('guardian_name') || '').trim(),
            guardian_phone: String(data.get('guardian_phone') || '').trim(),
            stage: 'submitted',
          }, 'id, candidate_last_name, candidate_first_name, stage');
          if (result.error || !result.data) {
            write = writeOutcome(result.error, null);
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture admissions : ${describeError(result.error)}` }));
          } else {
            write = writeOutcome(null, result.data.id);
            resultBox.append(el('p', { className: 'status status-ok', id: 'circuit-admission-created', text: `Ligne relue en base : ${result.data.candidate_last_name} ${result.data.candidate_first_name} · ${result.data.stage} · id ${result.data.id}` }));
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(form);
        const advanceForm = el('form', { className: 'form-grid', id: 'circuit-admission-advance-form' }, [
          el('h3', { text: 'Faire avancer une candidature submitted' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Passer à reviewing' }),
        ]);
        bindWrite(advanceForm, resultBox, async () => {
          const listed = await client.from('admissions').select('id, candidate_last_name, candidate_first_name, stage').eq('school_id', schoolId).eq('stage', 'submitted').order('created_at', { ascending: false }).limit(1).maybeSingle();
          if (listed.error || !listed.data?.id) {
            step = { attempted: true, blocked: Boolean(listed.error), errorCode: listed.error?.code || 'aucune candidature submitted' };
            resultBox.append(el('p', { className: listed.error ? 'status status-error' : 'status status-warn', text: listed.error ? `Lecture admissions refusée : ${describeError(listed.error)}` : 'Aucune candidature submitted lue. L’étape suivante n’invente aucune ligne.' }));
            applyStatus();
            return;
          }
          const updated = await updateSchoolRow(client, 'admissions', listed.data.id, { stage: 'reviewing' }, 'id, candidate_last_name, candidate_first_name, stage');
          if (updated.error || !updated.data) {
            step = { attempted: true, blocked: true, errorCode: updated.error?.code || updated.error?.message };
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle de mise à jour admissions : ${describeError(updated.error)}` }));
          } else {
            const reread = await rereadSchoolRow(client, 'admissions', 'id, candidate_last_name, candidate_first_name, stage', updated.data.id);
            if (reread.error || !reread.data) {
              step = { attempted: true, blocked: true, errorCode: reread.error?.code || 'relecture vide' };
              resultBox.append(el('p', { className: 'status status-error', text: 'La relecture admissions n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
            } else {
              step = { attempted: true, rereadId: reread.data.id };
              write = writeOutcome(null, reread.data.id);
              resultBox.append(el('p', { className: 'status status-ok', id: 'circuit-admission-reviewing', text: `Candidature relue en base : ${reread.data.candidate_last_name} ${reread.data.candidate_first_name} · ${reread.data.stage} · id ${reread.data.id}` }));
              applyStatus();
              await reloadCircuitLists();
            }
          }
          applyStatus();
        });
        panel.append(advanceForm);
        const acceptForm = el('form', { className: 'form-grid', id: 'circuit-admission-accept-form' }, [
          el('h3', { text: 'Valider une candidature reviewing' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Passer à accepted' }),
        ]);
        bindWrite(acceptForm, resultBox, async () => {
          const listed = await client.from('admissions').select('id, candidate_last_name, candidate_first_name, stage, target_academic_year_id').eq('school_id', schoolId).eq('stage', 'reviewing').order('created_at', { ascending: false }).limit(1).maybeSingle();
          if (listed.error || !listed.data?.id) {
            step = { attempted: true, blocked: Boolean(listed.error), errorCode: listed.error?.code || 'aucune candidature reviewing' };
            resultBox.append(el('p', { className: listed.error ? 'status status-error' : 'status status-warn', text: listed.error ? `Lecture admissions refusée : ${describeError(listed.error)}` : 'Aucune candidature reviewing lue. L’étape suivante n’invente aucune ligne.' }));
            applyStatus();
            return;
          }
          const updated = await updateSchoolRow(client, 'admissions', listed.data.id, { stage: 'accepted' }, 'id, candidate_last_name, candidate_first_name, stage');
          if (updated.error || !updated.data) {
            step = { attempted: true, blocked: true, errorCode: updated.error?.code || updated.error?.message };
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle de validation admissions : ${describeError(updated.error)}` }));
          } else {
            const reread = await rereadSchoolRow(client, 'admissions', 'id, candidate_last_name, candidate_first_name, stage', updated.data.id);
            if (reread.error || !reread.data) {
              step = { attempted: true, blocked: true, errorCode: reread.error?.code || 'relecture vide' };
              resultBox.append(el('p', { className: 'status status-error', text: 'La relecture admissions n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
            } else {
              step = { attempted: true, rereadId: reread.data.id };
              write = writeOutcome(null, reread.data.id);
              resultBox.append(el('p', { className: 'status status-ok', id: 'circuit-admission-accepted', text: `Candidature relue en base : ${reread.data.candidate_last_name} ${reread.data.candidate_first_name} · ${reread.data.stage} · id ${reread.data.id}` }));
              applyStatus();
              await reloadCircuitLists();
            }
          }
          applyStatus();
        });
        panel.append(acceptForm);
        const convertForm = el('form', { className: 'form-grid', id: 'circuit-admission-convert-form' }, [
          el('h3', { text: 'Convertir une candidature accepted' }),
          el('select', { id: 'circuit_adm_class', name: 'class_id', required: 'required' }, optionNodes(classRows, (row) => row.name)),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Tenter sms_convert_admission' }),
        ]);
        bindWrite(convertForm, resultBox, async (data) => {
          const listed = await client.from('admissions').select('id, candidate_last_name, candidate_first_name, stage, target_academic_year_id').eq('school_id', schoolId).eq('stage', 'accepted').order('created_at', { ascending: false }).limit(1).maybeSingle();
          if (listed.error || !listed.data?.id) {
            step = { attempted: true, blocked: Boolean(listed.error), errorCode: listed.error?.code || 'aucune candidature accepted' };
            resultBox.append(el('p', { className: listed.error ? 'status status-error' : 'status status-warn', text: listed.error ? `Lecture admissions refusée : ${describeError(listed.error)}` : 'Aucune candidature accepted lue. La conversion n’invente aucun identifiant.' }));
            applyStatus();
            return;
          }
          const classId = String(data.get('class_id') || '');
          const selected = classRows.find((row) => row.id === classId);
          const converted = await client.rpc('sms_convert_admission', {
            p_school: schoolId,
            p_year: listed.data.target_academic_year_id,
            p_admission: listed.data.id,
            p_class: classId,
            p_student: null,
          });
          if (converted.error) {
            step = { attempted: true, blocked: true, errorCode: converted.error.code || converted.error.message };
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle RPC sms_convert_admission : ${describeError(converted.error)}` }));
            applyStatus();
            return;
          }
          const studentId = converted.data?.id || converted.data;
          const reread = await rereadSchoolRow(client, 'admissions', 'id, candidate_last_name, candidate_first_name, stage, converted_student_id', listed.data.id);
          if (reread.error || !reread.data) {
            step = { attempted: true, blocked: true, errorCode: reread.error?.code || 'relecture vide' };
            resultBox.append(el('p', { className: 'status status-error', text: 'La relecture admissions n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
          } else {
            const enrollment = await client.from('enrollments').select('id, student_id, class_id, status').eq('school_id', schoolId).eq('student_id', reread.data.converted_student_id || studentId).eq('class_id', selected?.id || classId).maybeSingle();
            step = { attempted: true, rereadId: reread.data.id };
            write = writeOutcome(null, reread.data.id);
            resultBox.append(el('p', { className: 'status status-ok', id: 'circuit-admission-converted', text: `Admission relue en base : ${reread.data.candidate_last_name} ${reread.data.candidate_first_name} · ${reread.data.stage} · id ${reread.data.id} · élève ${reread.data.converted_student_id || studentId}` }));
            if (enrollment.error) {
              resultBox.append(el('p', { className: 'status status-error', text: `Relecture enrollments refusée : ${describeError(enrollment.error)}` }));
            } else if (!enrollment.data?.id) {
              resultBox.append(el('p', { className: 'status status-warn', text: 'Aucune inscription enrollments relue après conversion. Aucun identifiant n’est inventé.' }));
            } else {
              resultBox.append(el('p', { className: 'status status-ok', id: 'circuit-admission-enrollment', text: `Inscription relue en base : ${enrollment.data.status} · id ${enrollment.data.id}` }));
            }
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(convertForm);
        const invoiceForm = el('form', { className: 'form-grid', id: 'circuit-admission-invoice-form' }, [
          el('h3', { text: 'Facturer après conversion et inscription' }),
          el('p', { className: 'muted', text: 'Insert direct school_invoices tenté d’abord. Un refus est affiché. L’écriture canonique passe par sms_create_school_invoice. L’insert direct déjà sans policy n’est pas contourné.' }),
          el('input', { name: 'amount_cents', type: 'number', required: 'required', value: '12000' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Tenter sms_create_school_invoice' }),
        ]);
        bindWrite(invoiceForm, resultBox, async (data) => {
          const listed = await client.from('admissions').select('id, candidate_last_name, candidate_first_name, stage, converted_student_id, target_academic_year_id').eq('school_id', schoolId).eq('stage', 'converted').order('created_at', { ascending: false }).limit(1).maybeSingle();
          if (listed.error || !listed.data?.id || !listed.data.converted_student_id) {
            step = { attempted: true, blocked: Boolean(listed.error), errorCode: listed.error?.code || 'aucune admission converted' };
            resultBox.append(el('p', { className: listed.error ? 'status status-error' : 'status status-warn', text: listed.error ? `Lecture admissions refusée : ${describeError(listed.error)}` : 'Aucune admission converted avec élève relu. La facturation n’invente aucun identifiant.' }));
            applyStatus();
            return;
          }
          const enrollment = await client.from('enrollments').select('id, student_id, status').eq('school_id', schoolId).eq('student_id', listed.data.converted_student_id).order('id', { ascending: false }).limit(1).maybeSingle();
          if (enrollment.error || !enrollment.data?.id) {
            step = { attempted: true, blocked: Boolean(enrollment.error), errorCode: enrollment.error?.code || 'aucune inscription relue' };
            resultBox.append(el('p', { className: enrollment.error ? 'status status-error' : 'status status-warn', text: enrollment.error ? `Lecture enrollments refusée : ${describeError(enrollment.error)}` : 'Aucune inscription relue après conversion. La facturation n’est pas tentée.' }));
            applyStatus();
            return;
          }
          const amount = Number(data.get('amount_cents') || 0);
          const due = new Date();
          due.setUTCDate(due.getUTCDate() + 30);
          const direct = await insertInvoiceDirect(client, {
            school_id: schoolId,
            academic_year_id: listed.data.target_academic_year_id,
            student_id: listed.data.converted_student_id,
            invoice_number: `PROBE-ADM-${Date.now()}`,
            due_date: due.toISOString().slice(0, 10),
            total_cents: amount,
            paid_cents: 0,
            status: 'issued',
          });
          if (direct.error) {
            resultBox.append(el('p', { className: 'status status-error', id: 'circuit-admission-invoice-direct', text: `Erreur réelle d’écriture directe school_invoices : ${describeError(direct.error)}` }));
          } else {
            resultBox.append(el('p', { className: 'status status-error', text: 'L’insert direct school_invoices a réussi alors qu’un refus était attendu. Aucun succès n’est simulé.' }));
          }
          const created = await createSchoolInvoice(client, invoiceRpcPayload({
            schoolId,
            studentId: listed.data.converted_student_id,
            academicYearId: listed.data.target_academic_year_id,
            amountCents: amount,
            dueDate: due.toISOString().slice(0, 10),
            label: `admission-${listed.data.id}`,
            idempotencyKey: `admission-inv-${listed.data.id}-${Date.now()}`,
          }));
          if (created.error) {
            step = { attempted: true, blocked: true, errorCode: created.error.code || created.error.message };
            resultBox.append(el('p', { className: 'status status-error', id: 'circuit-admission-invoice-error', text: `Erreur réelle RPC sms_create_school_invoice : ${describeError(created.error)}` }));
            applyStatus();
            return;
          }
          const invoiceId = created.data?.id || created.data;
          const reread = await rereadSchoolInvoice(client, invoiceId);
          if (reread.error || !reread.data) {
            step = { attempted: true, blocked: true, errorCode: reread.error?.code || 'relecture vide' };
            resultBox.append(el('p', { className: 'status status-error', text: reread.error ? `Relecture school_invoices refusée : ${describeError(reread.error)}` : 'La relecture facture n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
          } else {
            step = { attempted: true, rereadId: reread.data.id };
            write = writeOutcome(null, reread.data.id);
            resultBox.append(el('p', { className: 'status status-ok', id: 'circuit-admission-invoice', text: `Facture relue en base : ${reread.data.invoice_number} · ${reread.data.status} · élève ${reread.data.student_id} · admission ${listed.data.id} · inscription ${enrollment.data.id} · id ${reread.data.id}` }));
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(invoiceForm);
      } else if (circuit.code === 'pedagogie' && schoolId) {
        const form = el('form', { className: 'form-grid', id: 'circuit-pedagogie-form' }, [
          el('h3', { text: 'Créer une classe' }),
          el('select', { name: 'academic_year_id', required: 'required' }, optionNodes(yearRows, (row) => row.name)),
          el('input', { name: 'name', type: 'text', required: 'required', placeholder: 'Nom de classe' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la classe' }),
        ]);
        bindWrite(form, resultBox, async (data) => {
          const result = await insertAndReread(client, 'classes', {
            school_id: schoolId,
            academic_year_id: String(data.get('academic_year_id') || ''),
            name: String(data.get('name') || '').trim(),
          }, 'id, name, academic_year_id');
          if (result.error || !result.data) {
            write = writeOutcome(result.error, null);
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture classes : ${describeError(result.error)}` }));
          } else {
            write = writeOutcome(null, result.data.id);
            resultBox.append(el('p', { className: 'status status-ok', text: `Ligne relue en base : ${result.data.name} · id ${result.data.id}` }));
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(form);
      } else if (circuit.code === 'planning' && schoolId) {
        const form = el('form', { className: 'form-grid', id: 'circuit-planning-form' }, [
          el('h3', { text: 'Créer un créneau' }),
          el('select', { name: 'class_id', required: 'required' }, optionNodes(classRows, (row) => row.name)),
          el('select', { name: 'subject_id', required: 'required' }, optionNodes(subjectRows, (row) => row.name || row.code)),
          el('input', { name: 'day_of_week', type: 'number', min: '1', max: '7', required: 'required', value: '2' }),
          el('input', { name: 'start_time', type: 'text', required: 'required', value: '10:00' }),
          el('input', { name: 'end_time', type: 'text', required: 'required', value: '11:00' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer le créneau' }),
        ]);
        bindWrite(form, resultBox, async (data) => {
          const classId = String(data.get('class_id') || '');
          const selected = classRows.find((row) => row.id === classId);
          const result = await insertAndReread(client, 'timetable_slots', {
            school_id: schoolId,
            class_id: classId,
            subject_id: String(data.get('subject_id') || ''),
            academic_year_id: selected?.academic_year_id || yearRows[0]?.id || null,
            day_of_week: Number(data.get('day_of_week') || 2),
            start_time: String(data.get('start_time') || ''),
            end_time: String(data.get('end_time') || ''),
          }, 'id, class_id, day_of_week, start_time');
          if (result.error || !result.data) {
            write = writeOutcome(result.error, null);
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture timetable_slots : ${describeError(result.error)}` }));
          } else {
            write = writeOutcome(null, result.data.id);
            resultBox.append(el('p', { className: 'status status-ok', text: `Ligne relue en base : jour ${result.data.day_of_week} · ${result.data.start_time} · id ${result.data.id}` }));
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(form);
      } else if (circuit.code === 'ressources' && schoolId) {
        const form = el('form', { className: 'form-grid', id: 'circuit-ressources-form' }, [
          el('h3', { text: 'Publier un document' }),
          el('input', { name: 'file_name', type: 'text', required: 'required', placeholder: 'Nom de fichier' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer le document' }),
        ]);
        bindWrite(form, resultBox, async (data) => {
          const fileName = String(data.get('file_name') || '').trim();
          const result = await insertAndReread(client, 'school_documents', {
            school_id: schoolId,
            owner_entity_type: 'school',
            owner_entity_id: schoolId,
            storage_bucket: 'school-documents',
            storage_path: `${schoolId}/${fileName}`,
            file_name: fileName,
            mime_type: 'text/plain',
            size_bytes: 12,
            uploaded_by: view.user.id,
          }, 'id, file_name, storage_path');
          if (result.error || !result.data) {
            write = writeOutcome(result.error, null);
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture school_documents : ${describeError(result.error)}` }));
          } else {
            write = writeOutcome(null, result.data.id);
            resultBox.append(el('p', { className: 'status status-ok', text: `Ligne relue en base : ${result.data.file_name} · id ${result.data.id}` }));
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(form);
      } else if (circuit.code === 'devoir' && schoolId) {
        const form = el('form', { className: 'form-grid', id: 'circuit-devoir-form' }, [
          el('h3', { text: 'Publier un devoir' }),
          el('select', { name: 'class_id', required: 'required' }, optionNodes(classRows, (row) => row.name)),
          el('select', { name: 'subject_id', required: 'required' }, optionNodes(subjectRows, (row) => row.name || row.code)),
          el('input', { name: 'title', type: 'text', required: 'required', placeholder: 'Titre' }),
          el('input', { name: 'instructions', type: 'text', required: 'required', placeholder: 'Consigne' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer le devoir' }),
        ]);
        bindWrite(form, resultBox, async (data) => {
          const classId = String(data.get('class_id') || '');
          const selected = classRows.find((row) => row.id === classId);
          const due = new Date();
          due.setUTCDate(due.getUTCDate() + 7);
          const result = await insertAndReread(client, 'homework_assignments', {
            school_id: schoolId,
            class_id: classId,
            subject_id: String(data.get('subject_id') || ''),
            teacher_user_id: view.user.id,
            title: String(data.get('title') || '').trim(),
            instructions: String(data.get('instructions') || '').trim(),
            due_at: due.toISOString(),
            academic_year_id: selected?.academic_year_id || yearRows[0]?.id || null,
            is_published: true,
          }, 'id, title, class_id');
          if (result.error || !result.data) {
            write = writeOutcome(result.error, null);
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture homework_assignments : ${describeError(result.error)}` }));
          } else {
            write = writeOutcome(null, result.data.id);
            resultBox.append(el('p', { className: 'status status-ok', id: 'circuit-devoir-created', text: `Ligne relue en base : ${result.data.title} · id ${result.data.id}` }));
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(form);
        panel.append(el('p', { className: 'muted', text: 'Le rendu élève s’écrit dans homework_submissions depuis student.html. Le hub relit les rendus visibles.' }));
        const gradeHomework = el('form', { className: 'form-grid', id: 'circuit-devoir-correct-form' }, [
          el('h3', { text: 'Corriger un rendu submitted' }),
          el('input', { name: 'teacher_feedback', type: 'text', required: 'required', placeholder: 'Appréciation' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la correction' }),
        ]);
        bindWrite(gradeHomework, resultBox, async (data) => {
          const listed = await client.from('homework_submissions').select('id, content, status, student_id').eq('school_id', schoolId).eq('status', 'submitted').order('submitted_at', { ascending: false }).limit(1).maybeSingle();
          if (listed.error || !listed.data?.id) {
            step = { attempted: true, blocked: Boolean(listed.error), errorCode: listed.error?.code || 'aucun rendu submitted' };
            resultBox.append(el('p', { className: listed.error ? 'status status-error' : 'status status-warn', text: listed.error ? `Lecture homework_submissions refusée : ${describeError(listed.error)}` : 'Aucun rendu submitted lu. La correction n’invente aucune ligne.' }));
            applyStatus();
            return;
          }
          const updated = await updateSchoolRow(client, 'homework_submissions', listed.data.id, {
            status: 'reviewed',
            teacher_feedback: String(data.get('teacher_feedback') || '').trim(),
            graded_by: view.user.id,
            graded_at: new Date().toISOString(),
          }, 'id, content, status, teacher_feedback');
          if (updated.error || !updated.data) {
            step = { attempted: true, blocked: true, errorCode: updated.error?.code || updated.error?.message };
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle de correction homework_submissions : ${describeError(updated.error)}` }));
          } else {
            const reread = await rereadSchoolRow(client, 'homework_submissions', 'id, content, status, teacher_feedback', updated.data.id);
            if (reread.error || !reread.data) {
              step = { attempted: true, blocked: true, errorCode: reread.error?.code || 'relecture vide' };
              resultBox.append(el('p', { className: 'status status-error', text: 'La relecture homework_submissions n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
            } else {
              step = { attempted: true, rereadId: reread.data.id };
              write = writeOutcome(null, reread.data.id);
              resultBox.append(el('p', { className: 'status status-ok', id: 'circuit-devoir-corrected', text: `Rendu relu en base : ${reread.data.content} · ${reread.data.status} · ${reread.data.teacher_feedback || ''} · id ${reread.data.id}` }));
              applyStatus();
              await reloadCircuitLists();
            }
          }
          applyStatus();
        });
        panel.append(gradeHomework);
      } else if (circuit.code === 'notes' && schoolId) {
        const form = el('form', { className: 'form-grid', id: 'circuit-notes-form' }, [
          el('h3', { text: 'Saisir une note' }),
          el('select', { name: 'class_id', required: 'required' }, optionNodes(classRows, (row) => row.name)),
          el('input', { name: 'evaluation_title', type: 'text', required: 'required', placeholder: 'Titre d’évaluation' }),
          el('select', { name: 'student_id', required: 'required' }, optionNodes(studentRows, (row) => `${row.first_name} ${row.last_name}`)),
          el('select', { name: 'special_status' }, [
            el('option', { value: 'numeric', text: 'numeric' }),
            el('option', { value: 'absent', text: 'absent' }),
            el('option', { value: 'exempt', text: 'dispensé' }),
          ]),
          el('input', { name: 'score', type: 'number', value: '0' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la note' }),
        ]);
        bindWrite(form, resultBox, async (data) => {
          const classId = String(data.get('class_id') || '');
          const selected = classRows.find((row) => row.id === classId);
          const createdEval = await insertEvaluation(client, evaluationPayload({
            schoolId,
            classId,
            academicYearId: selected?.academic_year_id,
            title: String(data.get('evaluation_title') || '').trim(),
            teacherUserId: view.user.id,
          }));
          if (createdEval.error || !createdEval.data?.id) {
            write = writeOutcome(createdEval.error || { message: 'évaluation sans ligne' }, null);
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture evaluations : ${describeError(createdEval.error)}` }));
            applyStatus();
            return;
          }
          const rereadEval = await rereadEvaluation(client, createdEval.data.id);
          if (rereadEval.error || !rereadEval.data) {
            write = writeOutcome(rereadEval.error || { message: 'relecture évaluation vide' }, null);
            resultBox.append(el('p', { className: 'status status-error', text: 'La relecture evaluations n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
            applyStatus();
            return;
          }
          const payload = gradePayload({
            schoolId,
            evaluationId: rereadEval.data.id,
            studentId: String(data.get('student_id') || ''),
            specialStatus: String(data.get('special_status') || 'numeric'),
            score: String(data.get('score') || '0'),
            enteredBy: view.user.id,
          });
          const inserted = await insertGradeEntry(client, payload);
          if (inserted.error) {
            write = writeOutcome(inserted.error, null);
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture grade_entries : ${describeError(inserted.error)}` }));
            applyStatus();
            return;
          }
          const reread = await rereadGradeEntry(client, inserted.data.id);
          if (reread.error || !reread.data) {
            write = writeOutcome(reread.error || { message: 'relecture vide' }, null);
            resultBox.append(el('p', { className: 'status status-error', text: 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
          } else {
            write = writeOutcome(null, reread.data.id);
            resultBox.append(el('p', { className: 'status status-ok', text: `Ligne relue en base : ${reread.data.special_status} · ${reread.data.score} · id ${reread.data.id}` }));
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(form);
      } else if (circuit.code === 'absences' && schoolId) {
        const form = el('form', { className: 'form-grid', id: 'circuit-absences-form' }, [
          el('h3', { text: 'Saisir une absence' }),
          el('select', { name: 'class_id', required: 'required' }, optionNodes(classRows, (row) => row.name)),
          el('select', { name: 'student_id', required: 'required' }, optionNodes(studentRows, (row) => `${row.first_name} ${row.last_name}`)),
          el('input', dateInputAttrs({ name: 'attendance_date', value: todayIso() })),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer l’absence' }),
        ]);
        bindWrite(form, resultBox, async (data) => {
          const classId = String(data.get('class_id') || '');
          const selected = classRows.find((row) => row.id === classId);
          const attendanceDate = requireSchoolIsoDate(data.get('attendance_date'), 'Date d’absence');
          if (!attendanceDate.ok) {
            write = writeOutcome({ message: attendanceDate.error }, null);
            resultBox.append(el('p', { className: 'status status-error', text: attendanceDate.error }));
            applyStatus();
            return;
          }
          const slots = await loadTimetableSlots(client, schoolId, [classId]);
          const isoDow = new Date(`${attendanceDate.value}T00:00:00Z`).getUTCDay() || 7;
          const matchingSlot = (slots.data || []).find((row) => Number(row.day_of_week) === isoDow && row.class_id === classId);
          const payload = attendancePayload({
            schoolId,
            academicYearId: selected?.academic_year_id,
            classId,
            studentId: String(data.get('student_id') || ''),
            timetableSlotId: matchingSlot?.id || null,
            attendanceDate: attendanceDate.value,
            status: 'absent',
            recordedBy: view.user.id,
            note: `circuit-absences-${Date.now()}`,
          });
          const inserted = await insertAttendanceRecord(client, payload);
          if (inserted.error) {
            write = writeOutcome(inserted.error, null);
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture attendance_records : ${describeError(inserted.error)}` }));
            applyStatus();
            return;
          }
          const reread = await rereadAttendanceRecord(client, inserted.data.id);
          if (reread.error || !reread.data) {
            write = writeOutcome(reread.error || { message: 'relecture vide' }, null);
            resultBox.append(el('p', { className: 'status status-error', text: 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
          } else {
            write = writeOutcome(null, reread.data.id);
            resultBox.append(el('p', { className: 'status status-ok', text: `Ligne relue en base : ${reread.data.status} · id ${reread.data.id}` }));
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(form);
        const reviewJustif = el('form', { className: 'form-grid', id: 'circuit-justification-review-form' }, [
          el('h3', { text: 'Décider un justificatif pending' }),
          el('select', { name: 'decision' }, [
            el('option', { value: 'accepted', text: 'accepted' }),
            el('option', { value: 'rejected', text: 'rejected' }),
          ]),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la décision' }),
        ]);
        bindWrite(reviewJustif, resultBox, async (data) => {
          const listed = await client.from('attendance_justifications').select('id, attendance_record_id, status').eq('school_id', schoolId).eq('status', 'pending').order('created_at', { ascending: false }).limit(1).maybeSingle();
          if (listed.error || !listed.data?.id) {
            step = { attempted: true, blocked: Boolean(listed.error), errorCode: listed.error?.code || 'aucun justificatif pending' };
            resultBox.append(el('p', { className: listed.error ? 'status status-error' : 'status status-warn', text: listed.error ? `Lecture attendance_justifications refusée : ${describeError(listed.error)}` : 'Aucun justificatif pending lu. L’étape suivante n’invente aucune ligne.' }));
            applyStatus();
            return;
          }
          const record = await rereadSchoolRow(client, 'attendance_records', 'id, academic_year_id', listed.data.attendance_record_id);
          const reviewed = await client.rpc('sms_review_attendance_justification', {
            p_school: schoolId,
            p_year: record.data?.academic_year_id,
            p_id: listed.data.id,
            p_status: String(data.get('decision') || 'accepted'),
          });
          if (reviewed.error) {
            step = { attempted: true, blocked: true, errorCode: reviewed.error.code || reviewed.error.message };
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle RPC sms_review_attendance_justification : ${describeError(reviewed.error)}` }));
          } else {
            const reread = await rereadSchoolRow(client, 'attendance_justifications', 'id, reason, status', listed.data.id);
            if (reread.error || !reread.data) {
              step = { attempted: true, blocked: true, errorCode: reread.error?.code || 'relecture vide' };
              resultBox.append(el('p', { className: 'status status-error', text: 'La relecture attendance_justifications n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
            } else {
              step = { attempted: true, rereadId: reread.data.id };
              write = writeOutcome(null, reread.data.id);
              resultBox.append(el('p', { className: 'status status-ok', text: `Justificatif relu en base : ${reread.data.reason} · ${reread.data.status} · id ${reread.data.id}` }));
              applyStatus();
              await reloadCircuitLists();
            }
          }
          applyStatus();
        });
        panel.append(reviewJustif);
      } else if (circuit.code === 'discipline' && schoolId) {
        const form = el('form', { className: 'form-grid', id: 'circuit-discipline-form' }, [
          el('h3', { text: 'Signaler un événement' }),
          el('select', { name: 'student_id', required: 'required' }, optionNodes(studentRows, (row) => `${row.first_name} ${row.last_name}`)),
          el('input', { name: 'event_type', type: 'text', required: 'required', value: 'incident' }),
          el('input', { name: 'description', type: 'text', required: 'required' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer le signalement' }),
        ]);
        bindWrite(form, resultBox, async (data) => {
          const result = await insertAndReread(client, 'discipline_events', {
            school_id: schoolId,
            student_id: String(data.get('student_id') || ''),
            event_type: String(data.get('event_type') || '').trim(),
            severity: 'low',
            description: String(data.get('description') || '').trim(),
            recorded_by: view.user.id,
          }, 'id, event_type, description');
          if (result.error || !result.data) {
            write = writeOutcome(result.error, null);
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture discipline_events : ${describeError(result.error)}` }));
          } else {
            write = writeOutcome(null, result.data.id);
            resultBox.append(el('p', { className: 'status status-ok', text: `Ligne relue en base : ${result.data.event_type} · id ${result.data.id}` }));
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(form);
      } else if (circuit.code === 'facturation' && schoolId) {
        const form = el('form', { className: 'form-grid', id: 'circuit-facturation-form' }, [
          el('h3', { text: 'Créer une facture scolaire' }),
          el('p', { className: 'muted', text: 'Insert direct school_invoices tenté d’abord. Un refus RLS est affiché, puis sms_create_school_invoice.' }),
          el('select', { name: 'academic_year_id', required: 'required' }, optionNodes(yearRows, (row) => row.name)),
          el('select', { name: 'student_id', required: 'required' }, optionNodes(studentRows, (row) => `${row.first_name} ${row.last_name}`)),
          el('input', { name: 'amount_cents', type: 'number', required: 'required', value: '10000' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Créer la facture' }),
        ]);
        bindWrite(form, resultBox, async (data) => {
          const yearId = String(data.get('academic_year_id') || '');
          const studentId = String(data.get('student_id') || '');
          const amount = Number(data.get('amount_cents') || 0);
          const due = new Date();
          due.setUTCDate(due.getUTCDate() + 30);
          const direct = await insertInvoiceDirect(client, {
            school_id: schoolId,
            academic_year_id: yearId,
            student_id: studentId,
            invoice_number: `PROBE-CIR-${Date.now()}`,
            due_date: due.toISOString().slice(0, 10),
            total_cents: amount,
            paid_cents: 0,
            status: 'issued',
          });
          if (direct.error) {
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture directe school_invoices : ${describeError(direct.error)}` }));
          } else {
            resultBox.append(el('p', { className: 'status status-error', text: 'L’insert direct school_invoices a réussi alors qu’un refus était attendu. Aucun succès n’est simulé.' }));
          }
          const created = await createSchoolInvoice(client, invoiceRpcPayload({
            schoolId,
            studentId,
            academicYearId: yearId,
            amountCents: amount,
            dueDate: due.toISOString().slice(0, 10),
            label: `circuit-facturation-${Date.now()}`,
            idempotencyKey: `circuit-inv-${Date.now()}`,
          }));
          if (created.error) {
            write = writeOutcome(created.error, null);
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle RPC sms_create_school_invoice : ${describeError(created.error)}` }));
            applyStatus();
            return;
          }
          const invoiceId = created.data?.id || created.data;
          const reread = await rereadSchoolInvoice(client, invoiceId);
          if (reread.error || !reread.data) {
            write = writeOutcome(reread.error || { message: 'relecture vide' }, null);
            resultBox.append(el('p', { className: 'status status-error', text: 'La relecture facture n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
          } else {
            write = writeOutcome(null, reread.data.id);
            resultBox.append(el('p', { className: 'status status-ok', text: `Facture relue en base : ${reread.data.invoice_number} · ${reread.data.status} · id ${reread.data.id}` }));
            const directPayment = await insertPaymentDirect(client, {
              school_id: schoolId,
              invoice_id: reread.data.id,
              amount_cents: Math.min(amount, 1000) || 1000,
              method: 'transfer',
              status: 'recorded',
            });
            if (directPayment.error) {
              resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture directe school_payments : ${describeError(directPayment.error)}` }));
            } else {
              resultBox.append(el('p', { className: 'status status-error', text: 'L’insert direct school_payments a réussi alors qu’un refus était attendu. Aucun succès n’est simulé.' }));
            }
            const paid = await recordSchoolPayment(client, paymentRpcPayload({
              schoolId,
              yearId,
              invoiceId: reread.data.id,
              amountCents: Math.min(amount, 1000) || 1000,
              method: 'transfer',
              reference: `circuit-pay-${Date.now()}`,
              key: `circuit-pay-${Date.now()}`,
            }));
            if (paid.error) {
              resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle RPC sms_record_school_payment : ${describeError(paid.error)}` }));
            } else {
              const paymentId = paid.data?.id || paid.data;
              const paymentRead = await rereadSchoolPayment(client, paymentId);
              if (paymentRead.error || !paymentRead.data) {
                resultBox.append(el('p', { className: 'status status-error', text: 'La relecture paiement n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
              } else {
                resultBox.append(el('p', { className: 'status status-ok', text: `Paiement relu en base : ${paymentRead.data.amount_cents} · ${paymentRead.data.status} · id ${paymentRead.data.id}` }));
              }
            }
            applyStatus();
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(form);
      } else if (circuit.code === 'depenses' && schoolId) {
        let lastExpenseId = null;
        const form = el('form', { className: 'form-grid', id: 'circuit-depenses-form' }, [
          el('h3', { text: 'Demander une dépense' }),
          el('input', { name: 'category', type: 'text', required: 'required', value: 'fournitures' }),
          el('input', { name: 'label', type: 'text', required: 'required' }),
          el('input', { name: 'amount_cents', type: 'number', required: 'required', value: '2500' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la dépense' }),
        ]);
        bindWrite(form, resultBox, async (data) => {
          const result = await insertAndReread(client, 'school_expenses', {
            school_id: schoolId,
            category: String(data.get('category') || '').trim(),
            label: String(data.get('label') || '').trim(),
            amount_cents: Number(data.get('amount_cents') || 0),
            status: 'pending',
            requested_by: view.user.id,
          }, 'id, label, status, amount_cents');
          if (result.error || !result.data) {
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture school_expenses : ${describeError(result.error)}` }));
            const created = await client.rpc('sms_create_school_expense', {
              p_school_id: schoolId,
              p_academic_year_id: yearRows[0]?.id || null,
              p_category: String(data.get('category') || '').trim(),
              p_label: String(data.get('label') || '').trim(),
              p_amount_cents: Number(data.get('amount_cents') || 0),
            });
            if (created.error) {
              write = writeOutcome(created.error, null);
              step = { attempted: true, blocked: true, errorCode: created.error.code || created.error.message };
              resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle RPC sms_create_school_expense : ${describeError(created.error)}` }));
            } else {
              const expenseId = created.data?.id || created.data;
              const reread = await rereadSchoolRow(client, 'school_expenses', 'id, label, status, amount_cents', expenseId);
              if (reread.error || !reread.data) {
                write = writeOutcome(reread.error || { message: 'relecture vide' }, null);
                step = { attempted: true, blocked: true, errorCode: reread.error?.code || 'relecture vide' };
                resultBox.append(el('p', { className: 'status status-error', text: 'La relecture school_expenses n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
              } else {
                lastExpenseId = reread.data.id;
                write = writeOutcome(null, reread.data.id);
                step = { attempted: true, rereadId: reread.data.id };
                resultBox.append(el('p', { className: 'status status-ok', id: 'circuit-depenses-pending', text: `Dépense relue en base : ${reread.data.label} · ${reread.data.status} · id ${reread.data.id}` }));
                applyStatus();
                await reloadCircuitLists();
              }
            }
          } else {
            write = writeOutcome(null, result.data.id);
            step = { attempted: true, rereadId: result.data.id };
            resultBox.append(el('p', { className: 'status status-ok', text: `Ligne relue en base : ${result.data.label} · ${result.data.status} · id ${result.data.id}` }));
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(form);
        const approveExpense = el('form', { className: 'form-grid', id: 'circuit-depenses-approve-form' }, [
          el('h3', { text: 'Approuver une dépense pending' }),
          el('p', { className: 'muted', text: 'Chemin canonique sms_approve_school_expense. L’insert direct déjà refusé n’est pas contourné. L’auto-approbation doit être refusée.' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Tenter sms_approve_school_expense' }),
        ]);
        bindWrite(approveExpense, resultBox, async () => {
          const listed = lastExpenseId
            ? await client.from('school_expenses').select('id, label, status, requested_by').eq('id', lastExpenseId).maybeSingle()
            : await client.from('school_expenses').select('id, label, status, requested_by').eq('school_id', schoolId).eq('status', 'pending').order('created_at', { ascending: false }).limit(1).maybeSingle();
          if (listed.error || !listed.data?.id) {
            step = { attempted: true, blocked: Boolean(listed.error), errorCode: listed.error?.code || 'aucune dépense pending' };
            resultBox.append(el('p', { className: listed.error ? 'status status-error' : 'status status-warn', text: listed.error ? `Lecture school_expenses refusée : ${describeError(listed.error)}` : 'Aucune dépense pending lue. L’approbation n’invente aucun identifiant.' }));
            applyStatus();
            return;
          }
          const approved = await client.rpc('sms_approve_school_expense', {
            p_school_id: schoolId,
            p_expense_id: listed.data.id,
          });
          if (approved.error) {
            step = { attempted: true, blocked: true, errorCode: approved.error.code || approved.error.message };
            resultBox.append(el('p', { className: 'status status-error', id: 'circuit-depenses-approve-error', text: `Erreur réelle RPC sms_approve_school_expense : ${describeError(approved.error)} · dépense ${listed.data.id}` }));
          } else {
            const reread = await rereadSchoolRow(client, 'school_expenses', 'id, label, status, amount_cents', listed.data.id);
            if (reread.error || !reread.data) {
              step = { attempted: true, blocked: true, errorCode: reread.error?.code || 'relecture vide' };
              resultBox.append(el('p', { className: 'status status-error', text: 'La relecture school_expenses n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
            } else {
              step = { attempted: true, rereadId: reread.data.id };
              write = writeOutcome(null, reread.data.id);
              resultBox.append(el('p', { className: 'status status-ok', id: 'circuit-depenses-approved', text: `Dépense relue en base : ${reread.data.label} · ${reread.data.status} · id ${reread.data.id}` }));
              applyStatus();
              await reloadCircuitLists();
            }
          }
          applyStatus();
        });
        panel.append(approveExpense);
      } else if (circuit.code === 'documents' && schoolId) {
        const form = el('form', { className: 'form-grid', id: 'circuit-documents-form' }, [
          el('h3', { text: 'Demander un document' }),
          el('select', { name: 'student_id', required: 'required' }, optionNodes(studentRows, (row) => `${row.first_name} ${row.last_name}`)),
          el('input', { name: 'subject', type: 'text', required: 'required' }),
          el('input', { name: 'details', type: 'text', required: 'required' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la demande' }),
        ]);
        bindWrite(form, resultBox, async (data) => {
          const result = await insertAndReread(client, 'student_requests', {
            school_id: schoolId,
            academic_year_id: yearRows[0]?.id || null,
            student_id: String(data.get('student_id') || ''),
            request_type: 'certificate',
            subject: String(data.get('subject') || '').trim(),
            details: String(data.get('details') || '').trim(),
          }, 'id, subject, status');
          if (result.error || !result.data) {
            write = writeOutcome(result.error, null);
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture student_requests : ${describeError(result.error)}` }));
          } else {
            write = writeOutcome(null, result.data.id);
            resultBox.append(el('p', { className: 'status status-ok', text: `Ligne relue en base : ${result.data.subject} · ${result.data.status} · id ${result.data.id}` }));
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(form);
        const reviewDoc = el('form', { className: 'form-grid', id: 'circuit-documents-review-form' }, [
          el('h3', { text: 'Traiter une demande pending' }),
          el('select', { name: 'decision' }, [
            el('option', { value: 'approved', text: 'approved' }),
            el('option', { value: 'rejected', text: 'rejected' }),
          ]),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer le traitement' }),
        ]);
        bindWrite(reviewDoc, resultBox, async (data) => {
          const listed = await client.from('student_requests').select('id, subject, status').eq('school_id', schoolId).eq('status', 'pending').order('created_at', { ascending: false }).limit(1).maybeSingle();
          if (listed.error || !listed.data?.id) {
            step = { attempted: true, blocked: Boolean(listed.error), errorCode: listed.error?.code || 'aucune demande pending' };
            resultBox.append(el('p', { className: listed.error ? 'status status-error' : 'status status-warn', text: listed.error ? `Lecture student_requests refusée : ${describeError(listed.error)}` : 'Aucune demande pending lue. L’étape suivante n’invente aucune ligne.' }));
            applyStatus();
            return;
          }
          const updated = await updateSchoolRow(client, 'student_requests', listed.data.id, {
            status: String(data.get('decision') || 'approved'),
            reviewed_by: view.user.id,
            reviewed_at: new Date().toISOString(),
          }, 'id, subject, status');
          if (updated.error || !updated.data) {
            step = { attempted: true, blocked: true, errorCode: updated.error?.code || updated.error?.message };
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle de mise à jour student_requests : ${describeError(updated.error)}` }));
          } else {
            const reread = await rereadSchoolRow(client, 'student_requests', 'id, subject, status', updated.data.id);
            if (reread.error || !reread.data) {
              step = { attempted: true, blocked: true, errorCode: reread.error?.code || 'relecture vide' };
              resultBox.append(el('p', { className: 'status status-error', text: 'La relecture student_requests n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
            } else {
              step = { attempted: true, rereadId: reread.data.id };
              write = writeOutcome(null, reread.data.id);
              resultBox.append(el('p', { className: 'status status-ok', text: `Demande relue en base : ${reread.data.subject} · ${reread.data.status} · id ${reread.data.id}` }));
              applyStatus();
              await reloadCircuitLists();
            }
          }
          applyStatus();
        });
        panel.append(reviewDoc);
      } else if (circuit.code === 'autorisations_parentales' && schoolId) {
        const form = el('form', { className: 'form-grid', id: 'circuit-auth-form' }, [
          el('h3', { text: 'Demander une autorisation' }),
          el('select', { name: 'student_id', required: 'required' }, optionNodes(studentRows, (row) => `${row.first_name} ${row.last_name}`)),
          el('select', { name: 'authorization_type' }, [
            el('option', { value: 'exit', text: 'exit' }),
            el('option', { value: 'pickup', text: 'pickup' }),
            el('option', { value: 'trip', text: 'trip' }),
            el('option', { value: 'medical', text: 'medical' }),
            el('option', { value: 'other', text: 'other' }),
          ]),
          el('input', { name: 'title', type: 'text', required: 'required' }),
          el('input', { name: 'details', type: 'text', required: 'required' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer l’autorisation' }),
        ]);
        bindWrite(form, resultBox, async (data) => {
          const result = await insertAndReread(client, 'parent_authorizations', {
            school_id: schoolId,
            academic_year_id: yearRows[0]?.id || null,
            student_id: String(data.get('student_id') || ''),
            guardian_user_id: view.user.id,
            authorization_type: String(data.get('authorization_type') || 'other'),
            title: String(data.get('title') || '').trim(),
            details: String(data.get('details') || '').trim(),
            status: 'pending',
          }, 'id, title, status');
          if (result.error || !result.data) {
            write = writeOutcome(result.error, null);
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture parent_authorizations : ${describeError(result.error)}` }));
          } else {
            write = writeOutcome(null, result.data.id);
            resultBox.append(el('p', { className: 'status status-ok', text: `Ligne relue en base : ${result.data.title} · ${result.data.status} · id ${result.data.id}` }));
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(form);
        const reviewAuth = el('form', { className: 'form-grid', id: 'circuit-auth-review-form' }, [
          el('h3', { text: 'Décider une autorisation pending' }),
          el('select', { name: 'decision' }, [
            el('option', { value: 'approved', text: 'approved' }),
            el('option', { value: 'rejected', text: 'rejected' }),
          ]),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la décision' }),
        ]);
        bindWrite(reviewAuth, resultBox, async (data) => {
          const listed = await client.from('parent_authorizations').select('id, title, status').eq('school_id', schoolId).eq('status', 'pending').order('created_at', { ascending: false }).limit(1).maybeSingle();
          if (listed.error || !listed.data?.id) {
            step = { attempted: true, blocked: Boolean(listed.error), errorCode: listed.error?.code || 'aucune autorisation pending' };
            resultBox.append(el('p', { className: listed.error ? 'status status-error' : 'status status-warn', text: listed.error ? `Lecture parent_authorizations refusée : ${describeError(listed.error)}` : 'Aucune autorisation pending lue. L’étape suivante n’invente aucune ligne.' }));
            applyStatus();
            return;
          }
          const updated = await updateSchoolRow(client, 'parent_authorizations', listed.data.id, {
            status: String(data.get('decision') || 'approved'),
            reviewed_by: view.user.id,
            reviewed_at: new Date().toISOString(),
          }, 'id, title, status');
          if (updated.error || !updated.data) {
            step = { attempted: true, blocked: true, errorCode: updated.error?.code || updated.error?.message };
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle de mise à jour parent_authorizations : ${describeError(updated.error)}` }));
          } else {
            const reread = await rereadSchoolRow(client, 'parent_authorizations', 'id, title, status', updated.data.id);
            if (reread.error || !reread.data) {
              step = { attempted: true, blocked: true, errorCode: reread.error?.code || 'relecture vide' };
              resultBox.append(el('p', { className: 'status status-error', text: 'La relecture parent_authorizations n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
            } else {
              step = { attempted: true, rereadId: reread.data.id };
              write = writeOutcome(null, reread.data.id);
              resultBox.append(el('p', { className: 'status status-ok', id: 'circuit-auth-reviewed', text: `Autorisation relue en base : ${reread.data.title} · ${reread.data.status} · id ${reread.data.id}` }));
              applyStatus();
              await reloadCircuitLists();
            }
          }
          applyStatus();
        });
        panel.append(reviewAuth);
      } else if (circuit.code === 'rh_conges' && schoolId) {
        const employeeForm = el('form', { className: 'form-grid', id: 'circuit-employee-form' }, [
          el('h3', { text: 'Enregistrer un employé' }),
          el('input', { name: 'employee_code', type: 'text', required: 'required', placeholder: 'Code' }),
          el('input', { name: 'full_name', type: 'text', required: 'required', placeholder: 'Nom' }),
          el('input', { name: 'job_title', type: 'text', required: 'required', placeholder: 'Poste' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer l’employé' }),
        ]);
        bindWrite(employeeForm, resultBox, async (data) => {
          const result = await insertAndReread(client, 'hr_employees', {
            school_id: schoolId,
            employee_code: String(data.get('employee_code') || '').trim(),
            full_name: String(data.get('full_name') || '').trim(),
            job_title: String(data.get('job_title') || '').trim(),
            contract_type: 'CDI',
          }, 'id, employee_code, full_name');
          if (result.error || !result.data) {
            write = writeOutcome(result.error, null);
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture hr_employees : ${describeError(result.error)}` }));
          } else {
            write = writeOutcome(null, result.data.id);
            resultBox.append(el('p', { className: 'status status-ok', text: `Employé relu en base : ${result.data.employee_code} · ${result.data.full_name} · id ${result.data.id}` }));
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(employeeForm);
        const form = el('form', { className: 'form-grid', id: 'circuit-leave-form' }, [
          el('h3', { text: 'Demander un congé' }),
          el('select', { name: 'employee_id', id: 'circuit_leave_employee' }),
          el('input', dateInputAttrs({ name: 'starts_on', value: todayIso() })),
          el('input', dateInputAttrs({ name: 'ends_on', value: todayIso() })),
          el('input', { name: 'reason', type: 'text', required: 'required' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer le congé' }),
        ]);
        async function fillLeaveEmployees() {
          const employees = await loadSchoolRows(client, 'hr_employees', 'id, full_name, employee_code', schoolId, 'employee_code');
          const employeeRows = employees.missing || employees.error ? [] : (employees.data ?? []);
          const select = form.querySelector('[name="employee_id"]');
          select.replaceChildren(...optionNodes(employeeRows, (row) => `${row.employee_code} · ${row.full_name}`));
          return employeeRows;
        }
        await fillLeaveEmployees();
        bindWrite(form, resultBox, async (data) => {
          const employeeRows = await fillLeaveEmployees();
          if (!employeeRows.length) {
            write = writeOutcome({ message: 'aucun employé lu' }, null);
            resultBox.append(el('p', { className: 'status status-warn', text: 'Aucun employé lu. L’écriture hr_leaves n’invente aucune ligne.' }));
            applyStatus();
            return;
          }
          const startsOn = requireSchoolIsoDate(data.get('starts_on'), 'Début de congé');
          const endsOn = requireSchoolIsoDate(data.get('ends_on'), 'Fin de congé');
          if (!startsOn.ok || !endsOn.ok) {
            const message = !startsOn.ok ? startsOn.error : endsOn.error;
            write = writeOutcome({ message }, null);
            resultBox.append(el('p', { className: 'status status-error', text: message }));
            applyStatus();
            return;
          }
          const result = await insertAndReread(client, 'hr_leaves', {
            school_id: schoolId,
            employee_id: String(data.get('employee_id') || employeeRows[0].id),
            starts_on: startsOn.value,
            ends_on: endsOn.value,
            reason: String(data.get('reason') || '').trim(),
            status: 'pending',
          }, 'id, reason, status');
          if (result.error || !result.data) {
            write = writeOutcome(result.error, null);
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture hr_leaves : ${describeError(result.error)}` }));
          } else {
            write = writeOutcome(null, result.data.id);
            resultBox.append(el('p', { className: 'status status-ok', text: `Ligne relue en base : ${result.data.reason} · ${result.data.status} · id ${result.data.id}` }));
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(form);
        const reviewLeave = el('form', { className: 'form-grid', id: 'circuit-leave-review-form' }, [
          el('h3', { text: 'Traiter un congé pending' }),
          el('select', { name: 'decision' }, [
            el('option', { value: 'approved', text: 'approved' }),
            el('option', { value: 'rejected', text: 'rejected' }),
          ]),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer le traitement' }),
        ]);
        bindWrite(reviewLeave, resultBox, async (data) => {
            const listed = await client.from('hr_leaves').select('id, reason, status').eq('school_id', schoolId).eq('status', 'pending').order('id', { ascending: false }).limit(1).maybeSingle();
          if (listed.error || !listed.data?.id) {
            step = { attempted: true, blocked: Boolean(listed.error), errorCode: listed.error?.code || 'aucun congé pending' };
            resultBox.append(el('p', { className: listed.error ? 'status status-error' : 'status status-warn', text: listed.error ? `Lecture hr_leaves refusée : ${describeError(listed.error)}` : 'Aucun congé pending lu. L’étape suivante n’invente aucune ligne.' }));
            applyStatus();
            return;
          }
          const decision = String(data.get('decision') || 'approved');
          const updated = await updateSchoolRow(client, 'hr_leaves', listed.data.id, {
            status: decision,
            approved_by: decision === 'approved' ? view.user.id : null,
          }, 'id, reason, status');
          if (updated.error || !updated.data) {
            step = { attempted: true, blocked: true, errorCode: updated.error?.code || updated.error?.message };
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle de mise à jour hr_leaves : ${describeError(updated.error)}` }));
          } else {
            const reread = await rereadSchoolRow(client, 'hr_leaves', 'id, reason, status', updated.data.id);
            if (reread.error || !reread.data) {
              step = { attempted: true, blocked: true, errorCode: reread.error?.code || 'relecture vide' };
              resultBox.append(el('p', { className: 'status status-error', text: 'La relecture hr_leaves n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
            } else {
              step = { attempted: true, rereadId: reread.data.id };
              write = writeOutcome(null, reread.data.id);
              resultBox.append(el('p', { className: 'status status-ok', text: `Congé relu en base : ${reread.data.reason} · ${reread.data.status} · id ${reread.data.id}` }));
              applyStatus();
              await reloadCircuitLists();
            }
          }
          applyStatus();
        });
        panel.append(reviewLeave);
      } else if (circuit.code === 'transport' && schoolId) {
        const form = el('form', { className: 'form-grid', id: 'circuit-transport-form' }, [
          el('h3', { text: 'Créer une ligne' }),
          el('input', { name: 'code', type: 'text', required: 'required' }),
          el('input', { name: 'label', type: 'text', required: 'required' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la ligne' }),
        ]);
        bindWrite(form, resultBox, async (data) => {
          const result = await insertAndReread(client, 'transport_routes', {
            school_id: schoolId,
            code: String(data.get('code') || '').trim(),
            label: String(data.get('label') || '').trim(),
            capacity: 30,
          }, 'id, code, label');
          if (result.error || !result.data) {
            write = writeOutcome(result.error, null);
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture transport_routes : ${describeError(result.error)}` }));
          } else {
            write = writeOutcome(null, result.data.id);
            resultBox.append(el('p', { className: 'status status-ok', text: `Ligne relue en base : ${result.data.code} · ${result.data.label} · id ${result.data.id}` }));
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(form);
      } else if (circuit.code === 'cantine' && schoolId) {
        const form = el('form', { className: 'form-grid', id: 'circuit-cantine-form' }, [
          el('h3', { text: 'Enregistrer un menu' }),
          el('input', dateInputAttrs({ name: 'menu_date', value: todayIso() })),
          el('input', { name: 'title', type: 'text', required: 'required' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer le menu' }),
        ]);
        bindWrite(form, resultBox, async (data) => {
          const menuDate = requireSchoolIsoDate(data.get('menu_date'), 'Date de menu');
          if (!menuDate.ok) {
            write = writeOutcome({ message: menuDate.error }, null);
            resultBox.append(el('p', { className: 'status status-error', text: menuDate.error }));
            applyStatus();
            return;
          }
          const result = await insertAndReread(client, 'canteen_menus', {
            school_id: schoolId,
            menu_date: menuDate.value,
            title: String(data.get('title') || '').trim(),
            items: [],
          }, 'id, menu_date, title');
          if (result.error || !result.data) {
            write = writeOutcome(result.error, null);
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture canteen_menus : ${describeError(result.error)}` }));
          } else {
            write = writeOutcome(null, result.data.id);
            resultBox.append(el('p', { className: 'status status-ok', text: `Ligne relue en base : ${result.data.menu_date} · ${result.data.title} · id ${result.data.id}` }));
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(form);
      } else if (circuit.code === 'bibliotheque' && schoolId) {
        const form = el('form', { className: 'form-grid', id: 'circuit-library-form' }, [
          el('h3', { text: 'Ajouter un livre' }),
          el('input', { name: 'title', type: 'text', required: 'required' }),
          el('input', { name: 'author', type: 'text', required: 'required' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer le livre' }),
        ]);
        bindWrite(form, resultBox, async (data) => {
          const result = await insertAndReread(client, 'library_books', {
            school_id: schoolId,
            title: String(data.get('title') || '').trim(),
            author: String(data.get('author') || '').trim(),
            copies_total: 1,
            copies_available: 1,
          }, 'id, title, author');
          if (result.error || !result.data) {
            write = writeOutcome(result.error, null);
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture library_books : ${describeError(result.error)}` }));
          } else {
            write = writeOutcome(null, result.data.id);
            resultBox.append(el('p', { className: 'status status-ok', text: `Ligne relue en base : ${result.data.title} · id ${result.data.id}` }));
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(form);
        const loanForm = el('form', { className: 'form-grid', id: 'circuit-library-loan-form' }, [
          el('h3', { text: 'Enregistrer un emprunt' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer l’emprunt' }),
        ]);
        bindWrite(loanForm, resultBox, async () => {
          const books = await loadSchoolRows(client, 'library_books', 'id, title', schoolId, 'title');
          const book = (books.data ?? [])[0];
          if (!book?.id) {
            step = { attempted: true, blocked: false, errorCode: 'aucun livre lu' };
            resultBox.append(el('p', { className: 'status status-warn', text: 'Aucun livre lu. L’emprunt n’invente aucune ligne.' }));
            applyStatus();
            return;
          }
          const due = new Date();
          due.setUTCDate(due.getUTCDate() + 14);
          const dueDate = due.toISOString().slice(0, 10);
          const result = await insertAndReread(client, 'library_loans', {
            school_id: schoolId,
            book_id: book.id,
            borrower_profile_id: view.user.id,
            due_date: dueDate,
          }, 'id, book_id, due_date, returned_at');
          if (result.error || !result.data) {
            step = { attempted: true, blocked: true, errorCode: result.error?.code || result.error?.message };
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture library_loans : ${describeError(result.error)}` }));
          } else {
            step = { attempted: true, rereadId: result.data.id };
            write = writeOutcome(null, result.data.id);
            resultBox.append(el('p', { className: 'status status-ok', text: `Emprunt relu en base : livre ${result.data.book_id} · ${result.data.due_date} · id ${result.data.id}` }));
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(loanForm);
        const returnForm = el('form', { className: 'form-grid', id: 'circuit-library-return-form' }, [
          el('h3', { text: 'Restituer un emprunt' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la restitution' }),
        ]);
        bindWrite(returnForm, resultBox, async () => {
          const listed = await client.from('library_loans').select('id, book_id, returned_at').eq('school_id', schoolId).is('returned_at', null).order('id', { ascending: false }).limit(1).maybeSingle();
          if (listed.error || !listed.data?.id) {
            step = { attempted: true, blocked: Boolean(listed.error), errorCode: listed.error?.code || 'aucun emprunt ouvert' };
            resultBox.append(el('p', { className: listed.error ? 'status status-error' : 'status status-warn', text: listed.error ? `Lecture library_loans refusée : ${describeError(listed.error)}` : 'Aucun emprunt ouvert lu. La restitution n’invente aucune ligne.' }));
            applyStatus();
            return;
          }
          const updated = await updateSchoolRow(client, 'library_loans', listed.data.id, { returned_at: new Date().toISOString() }, 'id, book_id, returned_at');
          if (updated.error || !updated.data) {
            step = { attempted: true, blocked: true, errorCode: updated.error?.code || updated.error?.message };
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle de restitution library_loans : ${describeError(updated.error)}` }));
          } else {
            const reread = await rereadSchoolRow(client, 'library_loans', 'id, book_id, returned_at', updated.data.id);
            if (reread.error || !reread.data) {
              step = { attempted: true, blocked: true, errorCode: reread.error?.code || 'relecture vide' };
              resultBox.append(el('p', { className: 'status status-error', text: 'La relecture library_loans n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
            } else {
              step = { attempted: true, rereadId: reread.data.id };
              write = writeOutcome(null, reread.data.id);
              resultBox.append(el('p', { className: 'status status-ok', text: `Restitution relue en base : ${reread.data.returned_at} · id ${reread.data.id}` }));
              applyStatus();
              await reloadCircuitLists();
            }
          }
          applyStatus();
        });
        panel.append(returnForm);
      } else if (circuit.code === 'sante' && schoolId) {
        const form = el('form', { className: 'form-grid', id: 'circuit-sante-form' }, [
          el('h3', { text: 'Enregistrer une visite' }),
          el('input', dateInputAttrs({ name: 'visit_date', value: todayIso() })),
          el('input', { name: 'reason', type: 'text', required: 'required' }),
          el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la visite' }),
        ]);
        bindWrite(form, resultBox, async (data) => {
          const visitDate = requireSchoolIsoDate(data.get('visit_date'), 'Date de visite');
          if (!visitDate.ok) {
            write = writeOutcome({ message: visitDate.error }, null);
            resultBox.append(el('p', { className: 'status status-error', text: visitDate.error }));
            applyStatus();
            return;
          }
          const result = await insertAndReread(client, 'logistics_infirmary', {
            school_id: schoolId,
            visit_date: visitDate.value,
            reason: String(data.get('reason') || '').trim(),
            nurse_id: view.user.id,
            status: 'pending',
          }, 'id, visit_date, reason, status');
          if (result.error || !result.data) {
            write = writeOutcome(result.error, null);
            resultBox.append(el('p', { className: 'status status-error', text: `Erreur réelle d’écriture logistics_infirmary : ${describeError(result.error)}` }));
          } else {
            write = writeOutcome(null, result.data.id);
            resultBox.append(el('p', { className: 'status status-ok', text: `Ligne relue en base : ${result.data.reason} · ${result.data.status} · id ${result.data.id}` }));
            applyStatus();
            await reloadCircuitLists();
          }
          applyStatus();
        });
        panel.append(form);
      }

      applyStatus();
    }

    if (schoolId) {
      const notifyPanel = createPanel([]);
      notifyPanel.id = 'circuit-notifications';
      notifyPanel.append(el('h2', { text: 'Notifications liées à une décision relue' }));
      const notifyList = el('div', { className: 'stack' });
      const notifyResult = el('div', { className: 'stack' });
      notifyPanel.append(notifyList, notifyResult);
      body.append(notifyPanel);
      const listedNotes = await loadSchoolRows(client, 'notifications_log', 'id, type, message, student_id, created_at', schoolId, 'created_at');
      if (listedNotes.missing) {
        notifyList.append(el('p', { className: 'status status-warn', text: missingTableLabel('notifications_log') }));
      } else if (listedNotes.error) {
        notifyList.append(el('p', { className: 'status status-error', text: `Erreur réelle de lecture notifications_log : ${describeError(listedNotes.error)}` }));
      } else {
        notifyList.append(el('p', { text: `${(listedNotes.data || []).length} ligne(s) lue(s) depuis notifications_log.` }));
        if ((listedNotes.data || []).length) {
          notifyList.append(simpleTable(
            ['Type', 'Message', 'Élève', 'Id'],
            listedNotes.data,
            (row) => [row.type, row.message, row.student_id, row.id],
          ));
        }
      }
      const notifyForm = el('form', { className: 'form-grid', id: 'circuit-notification-form' }, [
        el('h3', { text: 'Écrire une notification liée à une décision' }),
        el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la notification' }),
      ]);
      bindWrite(notifyForm, notifyResult, async () => {
        const decision = await client.from('parent_authorizations').select('id, title, status, student_id').eq('school_id', schoolId).in('status', ['approved', 'rejected']).order('id', { ascending: false }).limit(1).maybeSingle();
        const fallback = decision.data?.id
          ? decision
          : await client.from('student_requests').select('id, subject, status, student_id').eq('school_id', schoolId).in('status', ['approved', 'rejected']).order('id', { ascending: false }).limit(1).maybeSingle();
        if ((decision.error && !fallback.data) || !fallback.data?.id) {
          notifyResult.append(el('p', { className: 'status status-warn', text: decision.error ? `Lecture de décision refusée : ${describeError(decision.error)}` : 'Aucune décision approved/rejected relue. La notification n’invente aucun identifiant.' }));
          return;
        }
        const source = fallback.data;
        const inserted = await insertSchoolRow(client, 'notifications_log', {
          school_id: schoolId,
          student_id: source.student_id || null,
          type: 'info',
          message: `Décision relue ${source.id} · ${source.status} · ${source.title || source.subject || ''}`,
        }, 'id, type, message, student_id');
        if (inserted.missing) {
          notifyResult.append(el('p', { className: 'status status-warn', text: missingTableLabel('notifications_log') }));
          return;
        }
        if (inserted.error || !inserted.data?.id) {
          notifyResult.append(el('p', { className: 'status status-error', id: 'circuit-notification-error', text: `Erreur réelle d’écriture notifications_log : ${describeError(inserted.error)}` }));
          return;
        }
        const reread = await rereadSchoolRow(client, 'notifications_log', 'id, type, message, student_id', inserted.data.id);
        if (reread.error || !reread.data) {
          notifyResult.append(el('p', { className: 'status status-error', text: 'La relecture notifications_log n’a retourné aucune ligne. Aucun succès n’est simulé.' }));
          return;
        }
        notifyResult.append(el('p', { className: 'status status-ok', id: 'circuit-notification-banner', text: `Notification relue en base : ${reread.data.message} · id ${reread.data.id}` }));
        const relisted = await loadSchoolRows(client, 'notifications_log', 'id, type, message, student_id, created_at', schoolId, 'created_at');
        if (!relisted.missing && !relisted.error) {
          notifyList.replaceChildren();
          notifyList.append(el('p', { text: `${(relisted.data || []).length} ligne(s) lue(s) depuis notifications_log.` }));
          if ((relisted.data || []).length) {
            notifyList.append(simpleTable(
              ['Type', 'Message', 'Élève', 'Id'],
              relisted.data,
              (row) => [row.type, row.message, row.student_id, row.id],
            ));
          }
        }
      });
      notifyPanel.append(notifyForm);
    }
  },
});
