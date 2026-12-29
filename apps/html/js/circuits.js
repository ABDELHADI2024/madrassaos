/**
 * 20 circuits métier. Chaque table et chaque RPC est sondée en live.
 * Table ou RPC absente : ABSENTE. Aucune liste inventée.
 * FONCTIONNEL seulement après une écriture réelle relue en base.
 */

import {
  isMissingRpcError,
  isMissingTableError,
  loadSchoolRows,
  missingRpcLabel,
  missingTableLabel,
  probeRpc,
  probeTable,
} from './live-table.js';

export const CIRCUIT_CODES = Object.freeze([
  'creation_ecole',
  'admission',
  'pedagogie',
  'planning',
  'ressources',
  'devoir',
  'notes',
  'bulletins',
  'absences',
  'discipline',
  'facturation',
  'depenses',
  'documents',
  'autorisations_parentales',
  'rh_conges',
  'transport',
  'cantine',
  'bibliotheque',
  'sante',
  'groupe_consolidation',
]);

export const CIRCUIT_STATUSES = Object.freeze(['FONCTIONNEL', 'PARTIEL', 'BLOQUÉ', 'ABSENT']);

export const CIRCUIT_STEP_STATUSES = Object.freeze(['exercée et relue', 'refus réel', 'non tentée']);

export const CIRCUITS = Object.freeze([
  Object.freeze({
    code: 'creation_ecole',
    label: 'Création école',
    tables: Object.freeze(['schools']),
    rpcs: Object.freeze(['saas_create_school', 'is_platform_admin']),
    scope: 'platform',
  }),
  Object.freeze({
    code: 'admission',
    label: 'Admission',
    tables: Object.freeze(['admissions', 'enrollments', 'student_enrollments', 'academic_years']),
    rpcs: Object.freeze(['sms_convert_admission']),
    scope: 'school',
  }),
  Object.freeze({
    code: 'pedagogie',
    label: 'Pédagogie',
    tables: Object.freeze(['academic_years', 'classes', 'subjects', 'evaluations']),
    rpcs: Object.freeze([]),
    scope: 'school',
  }),
  Object.freeze({
    code: 'planning',
    label: 'Planning',
    tables: Object.freeze(['timetable_slots', 'classes', 'subjects']),
    rpcs: Object.freeze([]),
    scope: 'school',
  }),
  Object.freeze({
    code: 'ressources',
    label: 'Ressources',
    tables: Object.freeze(['school_documents']),
    rpcs: Object.freeze([]),
    scope: 'school',
  }),
  Object.freeze({
    code: 'devoir',
    label: 'Devoir',
    tables: Object.freeze(['homework_assignments', 'homework_submissions', 'classes', 'subjects']),
    rpcs: Object.freeze([]),
    scope: 'school',
  }),
  Object.freeze({
    code: 'notes',
    label: 'Notes',
    tables: Object.freeze(['grade_entries', 'evaluations', 'students']),
    rpcs: Object.freeze([]),
    scope: 'school',
  }),
  Object.freeze({
    code: 'bulletins',
    label: 'Bulletins',
    tables: Object.freeze(['report_card_snapshots', 'grade_entries']),
    rpcs: Object.freeze(['sms_generate_report_card_snapshot', 'sms_publish_report_card_snapshot']),
    scope: 'school',
  }),
  Object.freeze({
    code: 'absences',
    label: 'Absences',
    tables: Object.freeze(['attendance_records', 'attendance_justifications', 'timetable_slots']),
    rpcs: Object.freeze([]),
    scope: 'school',
  }),
  Object.freeze({
    code: 'discipline',
    label: 'Discipline',
    tables: Object.freeze(['discipline_events', 'students']),
    rpcs: Object.freeze([]),
    scope: 'school',
  }),
  Object.freeze({
    code: 'facturation',
    label: 'Facturation',
    tables: Object.freeze(['school_fee_schedules', 'school_invoices', 'school_payments']),
    rpcs: Object.freeze(['sms_create_school_invoice', 'sms_record_school_payment']),
    scope: 'school',
  }),
  Object.freeze({
    code: 'depenses',
    label: 'Dépenses',
    tables: Object.freeze(['school_expenses']),
    rpcs: Object.freeze(['sms_create_school_expense', 'sms_approve_school_expense']),
    scope: 'school',
  }),
  Object.freeze({
    code: 'documents',
    label: 'Documents',
    tables: Object.freeze(['student_requests', 'school_documents']),
    rpcs: Object.freeze([]),
    scope: 'school',
  }),
  Object.freeze({
    code: 'autorisations_parentales',
    label: 'Autorisations parentales',
    tables: Object.freeze(['parent_authorizations', 'students']),
    rpcs: Object.freeze([]),
    scope: 'school',
  }),
  Object.freeze({
    code: 'rh_conges',
    label: 'RH — Congés',
    tables: Object.freeze(['hr_leaves', 'hr_employees', 'hr_contracts']),
    rpcs: Object.freeze([]),
    scope: 'school',
  }),
  Object.freeze({
    code: 'transport',
    label: 'Transport',
    tables: Object.freeze(['transport_routes', 'transport_enrollments']),
    rpcs: Object.freeze([]),
    scope: 'school',
  }),
  Object.freeze({
    code: 'cantine',
    label: 'Cantine',
    tables: Object.freeze(['canteen_menus', 'canteen_reservations']),
    rpcs: Object.freeze([]),
    scope: 'school',
  }),
  Object.freeze({
    code: 'bibliotheque',
    label: 'Bibliothèque',
    tables: Object.freeze(['library_books', 'library_loans']),
    rpcs: Object.freeze([]),
    scope: 'school',
  }),
  Object.freeze({
    code: 'sante',
    label: 'Santé',
    tables: Object.freeze(['logistics_infirmary']),
    rpcs: Object.freeze([]),
    scope: 'school',
  }),
  Object.freeze({
    code: 'groupe_consolidation',
    label: 'Groupe — Consolidation',
    tables: Object.freeze(['school_groups', 'group_school_links', 'schools']),
    rpcs: Object.freeze(['get_group_consolidated_kpis']),
    scope: 'group',
  }),
]);

export function circuitByCode(code) {
  return CIRCUITS.find((circuit) => circuit.code === code) || null;
}

export function classifyCircuitStep({ attempted, rereadId, blocked, errorCode } = {}) {
  if (rereadId) {
    return { status: 'exercée et relue', proof: rereadId };
  }
  if (attempted && blocked) {
    return { status: 'refus réel', proof: errorCode || 'refus' };
  }
  return { status: 'non tentée', proof: 'étape non tentée' };
}

export function classifyCircuitStatus({ probes, write }) {
  const tableProbes = probes?.tables || [];
  const rpcProbes = probes?.rpcs || [];
  const missingTables = tableProbes.filter((row) => row.missing);
  const missingRpcs = rpcProbes.filter((row) => row.missing);
  const presentTables = tableProbes.filter((row) => !row.missing);
  const presentRpcs = rpcProbes.filter((row) => !row.missing);
  if (tableProbes.length && presentTables.length === 0 && (rpcProbes.length === 0 || presentRpcs.length === 0)) {
    return { status: 'ABSENT', proof: missingTables.map((row) => missingTableLabel(row.name)).join(' ; ') || 'tables ABSENTES' };
  }
  if (write?.rereadId) {
    return { status: 'FONCTIONNEL', proof: write.rereadId };
  }
  if (write?.blocked) {
    return { status: 'BLOQUÉ', proof: write.errorCode || write.error || 'refus' };
  }
  if (presentTables.length === 0 && presentRpcs.length === 0) {
    return { status: 'ABSENT', proof: [...missingTables.map((row) => missingTableLabel(row.name)), ...missingRpcs.map((row) => missingRpcLabel(row.name))].join(' ; ') };
  }
  const readErrors = [...tableProbes, ...rpcProbes].filter((row) => row.error && !row.missing);
  if (readErrors.length && presentTables.every((row) => row.error)) {
    return { status: 'BLOQUÉ', proof: readErrors[0].errorCode || readErrors[0].error };
  }
  return {
    status: 'PARTIEL',
    proof: write?.attempted
      ? (write.errorCode || write.error || 'écriture non relue')
      : 'lecture live sans écriture relue',
  };
}

function errorCode(error) {
  if (!error) return null;
  return error.code || error.message || String(error);
}

export async function probeCircuit(client, circuit, { schoolId, groupId } = {}) {
  const tables = [];
  for (const table of circuit.tables) {
    const scoped = !['schools', 'school_groups', 'group_school_links'].includes(table);
    const probe = await probeTable(client, table, scoped ? schoolId : null);
    tables.push({
      name: table,
      missing: !probe.present,
      error: probe.error ? String(probe.error.message || probe.error.code || probe.error) : null,
      errorCode: errorCode(probe.error),
      label: probe.present ? table : missingTableLabel(table),
    });
  }
  const rpcs = [];
  for (const rpc of circuit.rpcs) {
    const args = rpcProbeArgs(rpc, { schoolId, groupId });
    const probe = await probeRpc(client, rpc, args);
    rpcs.push({
      name: rpc,
      missing: !probe.present,
      error: probe.error ? String(probe.error.message || probe.error.code || probe.error) : null,
      errorCode: errorCode(probe.error),
      label: probe.present ? rpc : missingRpcLabel(rpc),
      data: probe.data,
    });
  }
  return { tables, rpcs };
}

function rpcProbeArgs(rpc, { schoolId, groupId }) {
  if (rpc === 'get_group_consolidated_kpis') return { p_group_id: groupId || '00000000-0000-0000-0000-000000000000' };
  if (rpc === 'is_platform_admin') return {};
  if (rpc === 'saas_create_school') {
    return {
      p_name: 'x',
      p_code: 'x',
    };
  }
  if (rpc === 'sms_create_school_invoice') {
    return {
      p_school_id: schoolId || '00000000-0000-0000-0000-000000000000',
      p_student_id: '00000000-0000-0000-0000-000000000000',
      p_academic_year_id: '00000000-0000-0000-0000-000000000000',
      p_amount_cents: 1,
      p_due_date: '2026-12-29',
      p_label: 'probe',
      p_idempotency_key: 'probe-circuit',
    };
  }
  if (rpc === 'sms_record_school_payment') {
    return {
      p_school_id: schoolId || '00000000-0000-0000-0000-000000000000',
      p_year_id: '00000000-0000-0000-0000-000000000000',
      p_invoice_id: '00000000-0000-0000-0000-000000000000',
      p_amount: 1,
      p_method: 'transfer',
      p_reference: 'probe',
      p_key: 'probe-pay',
      p_cash_register_id: null,
    };
  }
  if (rpc === 'sms_generate_report_card_snapshot') {
    return {
      p_school_id: schoolId || '00000000-0000-0000-0000-000000000000',
      p_academic_year_id: '00000000-0000-0000-0000-000000000000',
      p_student_id: '00000000-0000-0000-0000-000000000000',
      p_class_id: '00000000-0000-0000-0000-000000000000',
      p_term: '1',
      p_general_average: 0,
      p_class_rank: 1,
      p_total_students: 1,
      p_payload: {},
      p_payload_hash: 'probe',
      p_actor: '00000000-0000-0000-0000-000000000000',
    };
  }
  if (rpc === 'sms_publish_report_card_snapshot') {
    return {
      p_school_id: schoolId || '00000000-0000-0000-0000-000000000000',
      p_snapshot_id: '00000000-0000-0000-0000-000000000000',
      p_actor: '00000000-0000-0000-0000-000000000000',
    };
  }
  if (rpc === 'sms_convert_admission') {
    return {
      p_school: schoolId || '00000000-0000-0000-0000-000000000000',
      p_year: '00000000-0000-0000-0000-000000000000',
      p_admission: '00000000-0000-0000-0000-000000000000',
      p_class: '00000000-0000-0000-0000-000000000000',
      p_student: null,
    };
  }
  if (rpc === 'sms_create_school_expense') {
    return {
      p_school_id: schoolId || '00000000-0000-0000-0000-000000000000',
      p_academic_year_id: '00000000-0000-0000-0000-000000000000',
      p_category: 'probe',
      p_label: 'probe',
      p_amount_cents: 1,
    };
  }
  if (rpc === 'sms_approve_school_expense') {
    return {
      p_school_id: schoolId || '00000000-0000-0000-0000-000000000000',
      p_expense_id: '00000000-0000-0000-0000-000000000000',
    };
  }
  return {};
}

export async function loadCircuitRows(client, table, columns, schoolId, orderColumn = 'id') {
  return loadSchoolRows(client, table, columns, schoolId, orderColumn);
}

export { isMissingRpcError, isMissingTableError, missingRpcLabel, missingTableLabel };
