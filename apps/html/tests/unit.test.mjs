import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';
import { pathToFileURL } from 'node:url';
import { validateLocalConfig, EXPECTED_LOCAL_URL } from '../js/config-guard.js';
import {
  accumulateRoleCodes,
  canAccessSpace,
  canCreateSchoolClass,
  canCreateSchoolStudent,
  canWriteSchoolEvaluation,
  canWriteSchoolGrade,
  canWriteSchoolDelegation,
  canWriteSchoolAttendance,
  canWriteSchoolFinance,
  canOpenParentSpace,
  canOpenStudentSpace,
  canOpenTeacherSpace,
  defaultSpace,
  hasAnyAffiliation,
  resolveSpaces,
} from '../js/permissions.js';
import { uniqueIds } from '../js/scope.js';
import { DOCUMENTARY_ROLE_CODES, SEEDED_GROUP_ROLE_CODES, SEEDED_SCHOOL_ROLE_CODES } from '../js/roles.js';
import { canOpenSchoolCircuitsHub, canOpenSchoolRoleSpace, landingHrefForSchool, schoolCircuitsHubRefusal, schoolRoleSpaceRefusal, schoolTitleForSnapshot, surveillanceTitle } from '../js/role-spaces.js';
import { CIRCUIT_STEP_STATUSES, classifyCircuitStep } from '../js/circuits.js';
import { isSchoolIsoDate, requireSchoolIsoDate } from '../js/dates.js';
import { asLiveUuid, isMissingRpcError, isMissingTableError, missingRpcLabel, missingTableLabel } from '../js/live-table.js';
import { spaceLabelForPage } from '../js/layout.js';
import { MASSAR_EXPORT_COLUMNS, formatMinimizedStudentExport, neutralizeSpreadsheetCell } from '../js/massar-export.js';
import { CIRCUIT_CODES, CIRCUITS, classifyCircuitStatus } from '../js/circuits.js';
import { ATTENDANCE_TABLE } from '../js/attendance.js';
import { computeSubjectAverage, formatGradeDisplay } from '../js/c05.js';
import { GRADE_TABLE } from '../js/grades.js';
import { DELEGATION_TABLE } from '../js/delegations.js';
import { FEE_SCHEDULE_TABLE, INVOICE_TABLE, PAYMENT_TABLE } from '../js/school-finance.js';
import { FORBIDDEN_SCHEMA_TOKENS, HTML_ROOT, REPO_ROOT, walkFiles } from './helpers.mjs';

describe('contrat catalogue et rôles', () => {
  it('importe le catalogue canonique 9/56/244/14 depuis catalog.ts', async () => {
    const catalogUrl = pathToFileURL(join(REPO_ROOT, 'packages/types/src/catalog.ts')).href;
    const catalog = await import(catalogUrl);
    assert.equal(catalog.POLES.length, 9);
    assert.equal(catalog.MODULES.length, 56);
    assert.equal(catalog.SUBMODULE_CATALOG.length, 244);
    assert.equal(catalog.PLATFORM_SWITCHES.length, 14);
  });

  it('documente 27 rôles sans prétendre que le seed en pose 27', () => {
    assert.equal(DOCUMENTARY_ROLE_CODES.length, 27);
    assert.equal(SEEDED_SCHOOL_ROLE_CODES.length, 19);
    assert.equal(SEEDED_GROUP_ROLE_CODES.length, 7);
    for (const code of SEEDED_SCHOOL_ROLE_CODES) {
      assert.equal(DOCUMENTARY_ROLE_CODES.includes(code), true);
    }
    for (const code of SEEDED_GROUP_ROLE_CODES) {
      assert.equal(DOCUMENTARY_ROLE_CODES.includes(code), true);
    }
  });
});

describe('cumul de rôles et espaces', () => {
  it('cumule memberships école et rôles groupe', () => {
    const snapshot = {
      isPlatformAdmin: false,
      ownsSchool: false,
      ownsGroup: false,
      schoolMemberships: [
        { schoolId: 's1', roleCode: 'teacher', status: 'active' },
        { schoolId: 's1', roleCode: 'parent', status: 'active' },
      ],
      groupMemberships: [{ groupId: 'g1', roleCode: 'group_auditor', status: 'active' }],
    };
    assert.deepEqual(accumulateRoleCodes(snapshot), ['group_auditor', 'parent', 'teacher']);
    assert.deepEqual(resolveSpaces(snapshot), ['group', 'family']);
    assert.equal(defaultSpace(snapshot), 'group');
    const liveShape = {
      isPlatformAdmin: false,
      ownsSchool: false,
      ownsGroup: false,
      schoolMemberships: [],
      groupMemberships: [{ group_id: 'g1', role_code: 'group_director', status: 'active' }],
    };
    assert.deepEqual(accumulateRoleCodes(liveShape), ['group_director']);
    assert.deepEqual(resolveSpaces(liveShape), ['group']);
  });

  it('refuse une session sans appartenance', () => {
    const snapshot = {
      isPlatformAdmin: false,
      ownsSchool: false,
      ownsGroup: false,
      schoolMemberships: [],
      groupMemberships: [],
    };
    assert.equal(hasAnyAffiliation(snapshot), false);
    assert.equal(defaultSpace(snapshot), null);
  });

  it('ouvre l’espace établissement pour un directeur et ignore un membership suspendu', () => {
    const snapshot = {
      isPlatformAdmin: false,
      ownsSchool: false,
      ownsGroup: false,
      schoolMemberships: [
        { schoolId: 's1', roleCode: 'director', status: 'active' },
        { schoolId: 's1', roleCode: 'finance', status: 'suspended' },
      ],
      groupMemberships: [],
    };
    assert.deepEqual(accumulateRoleCodes(snapshot), ['director']);
    assert.equal(canAccessSpace(snapshot, 'school'), true);
    assert.equal(canAccessSpace(snapshot, 'family'), false);
  });

  it('autorise la création students pour un directeur et la refuse pour un enseignant seul', () => {
    const director = {
      isPlatformAdmin: false,
      ownsSchool: false,
      schoolMemberships: [{ schoolId: 's1', roleCode: 'director', status: 'active' }],
      groupMemberships: [],
    };
    const teacher = {
      isPlatformAdmin: false,
      ownsSchool: false,
      schoolMemberships: [{ schoolId: 's1', roleCode: 'teacher', status: 'active' }],
      groupMemberships: [],
    };
    assert.equal(canCreateSchoolStudent(director), true);
    assert.equal(canCreateSchoolStudent(teacher), false);
    assert.equal(canCreateSchoolClass(director), true);
    assert.equal(canCreateSchoolClass(teacher), false);
    assert.equal(canWriteSchoolEvaluation(director), true);
    assert.equal(canWriteSchoolEvaluation(teacher), true);
    const secretary = {
      isPlatformAdmin: false,
      ownsSchool: false,
      schoolMemberships: [{ schoolId: 's1', roleCode: 'secretary', status: 'active' }],
      groupMemberships: [],
    };
    assert.equal(canWriteSchoolEvaluation(secretary), false);
    assert.equal(canWriteSchoolGrade(director), true);
    assert.equal(canWriteSchoolGrade(teacher), true);
    assert.equal(canWriteSchoolGrade(secretary), false);
    assert.equal(canWriteSchoolDelegation(director), true);
    assert.equal(canWriteSchoolDelegation(secretary), false);
    assert.equal(canWriteSchoolAttendance(director), true);
    assert.equal(canWriteSchoolAttendance(teacher), true);
    const finance = {
      isPlatformAdmin: false,
      ownsSchool: false,
      schoolMemberships: [{ schoolId: 's1', roleCode: 'finance', status: 'active' }],
      groupMemberships: [],
    };
    assert.equal(canWriteSchoolAttendance(finance), false);
    assert.equal(canWriteSchoolFinance(finance), true);
    assert.equal(canWriteSchoolFinance(director), true);
    assert.equal(canWriteSchoolFinance(secretary), false);
    assert.equal(canWriteSchoolFinance(teacher), false);
  });

  it('ouvre les espaces enseignant, parent et élève seulement avec le rôle correspondant', () => {
    const cumul = {
      isPlatformAdmin: false,
      ownsSchool: false,
      schoolMemberships: [
        { schoolId: 's1', roleCode: 'teacher', status: 'active' },
        { schoolId: 's1', roleCode: 'parent', status: 'active' },
      ],
      groupMemberships: [],
    };
    const student = {
      isPlatformAdmin: false,
      ownsSchool: false,
      schoolMemberships: [{ schoolId: 's1', roleCode: 'student', status: 'active' }],
      groupMemberships: [],
    };
    assert.equal(canOpenTeacherSpace(cumul), true);
    assert.equal(canOpenParentSpace(cumul), true);
    assert.equal(canOpenStudentSpace(cumul), false);
    assert.equal(canOpenStudentSpace(student), true);
    assert.equal(canOpenTeacherSpace(student), false);
    assert.deepEqual(resolveSpaces(cumul), ['family']);
    assert.deepEqual(uniqueIds(['a', null, 'a', 'b']), ['a', 'b']);
  });

  it('atterrit chaque rôle école restant sur un espace distinct, hors page générique', () => {
    const cases = [
      ['surveillant', './school-surveillance.html'],
      ['surveillant_general', './school-surveillance.html'],
      ['admissions', './school-admissions.html'],
      ['secretary', './school-secretariat.html'],
      ['nurse', './school-nurse.html'],
      ['librarian', './school-library.html'],
      ['canteen_manager', './school-canteen.html'],
      ['transport_manager', './school-transport.html'],
      ['hr', './school-hr.html'],
      ['communication', './school-communication.html'],
      ['staff', './school-staff.html'],
      ['pedagogic_director', './school-pedagogy.html'],
      ['finance', './school-finance.html'],
    ];
    for (const [roleCode, href] of cases) {
      const snapshot = {
        isPlatformAdmin: false,
        ownsSchool: false,
        schoolMemberships: [{ schoolId: 's1', roleCode, status: 'active' }],
        groupMemberships: [],
      };
      assert.equal(landingHrefForSchool(snapshot), href, roleCode);
    }
    assert.equal(schoolTitleForSnapshot({
      ownsSchool: true,
      schoolMemberships: [{ schoolId: 's1', roleCode: 'director', status: 'active' }],
    }), 'Espace direction');
    assert.equal(surveillanceTitle({
      schoolMemberships: [{ schoolId: 's1', roleCode: 'surveillant_general', status: 'active' }],
    }), 'Espace surveillant général');
    assert.equal(isMissingTableError({ code: 'PGRST205', message: 'Could not find the table' }), true);
    assert.equal(missingTableLabel('logistics_infirmary'), 'logistics_infirmary : ABSENTE');
    assert.equal(isMissingRpcError({ code: 'PGRST202', message: 'Could not find the function' }), true);
    assert.equal(missingRpcLabel('saas_create_school'), 'saas_create_school : ABSENTE');
  });

  it('ouvre un espace de rôle seulement pour le rôle, la direction, le propriétaire, l’admin ou le super admin', () => {
    const librarian = {
      isPlatformAdmin: false,
      ownsSchool: false,
      schoolMemberships: [{ schoolId: 's1', roleCode: 'librarian', status: 'active' }],
      groupMemberships: [],
    };
    const nurse = {
      isPlatformAdmin: false,
      ownsSchool: false,
      schoolMemberships: [{ schoolId: 's1', roleCode: 'nurse', status: 'active' }],
      groupMemberships: [],
    };
    const director = {
      isPlatformAdmin: false,
      ownsSchool: false,
      schoolMemberships: [{ schoolId: 's1', roleCode: 'director', status: 'active' }],
      groupMemberships: [],
    };
    const owner = {
      isPlatformAdmin: false,
      ownsSchool: true,
      schoolMemberships: [{ schoolId: 's1', roleCode: 'owner', status: 'active' }],
      groupMemberships: [],
    };
    const admin = {
      isPlatformAdmin: false,
      ownsSchool: false,
      schoolMemberships: [{ schoolId: 's1', roleCode: 'school_admin', status: 'active' }],
      groupMemberships: [],
    };
    const platform = {
      isPlatformAdmin: true,
      ownsSchool: false,
      schoolMemberships: [],
      groupMemberships: [],
    };
    assert.equal(canOpenSchoolRoleSpace(librarian, 'library'), true);
    assert.equal(canOpenSchoolRoleSpace(nurse, 'library'), false);
    assert.equal(canOpenSchoolRoleSpace(director, 'library'), true);
    assert.equal(canOpenSchoolRoleSpace(owner, 'transport'), true);
    assert.equal(canOpenSchoolRoleSpace(admin, 'canteen'), true);
    assert.equal(canOpenSchoolRoleSpace(platform, 'hr'), true);
    assert.equal(canOpenSchoolRoleSpace(nurse, 'finance'), false);
    assert.match(schoolRoleSpaceRefusal('library'), /Aucune opération n’est tentée/);
  });

  it('limite le hub circuits aux rôles de pilotage et au super admin', () => {
    const director = {
      isPlatformAdmin: false,
      ownsSchool: false,
      schoolMemberships: [{ schoolId: 's1', roleCode: 'director', status: 'active' }],
      groupMemberships: [],
    };
    const owner = {
      isPlatformAdmin: false,
      ownsSchool: true,
      schoolMemberships: [{ schoolId: 's1', roleCode: 'owner', status: 'active' }],
      groupMemberships: [],
    };
    const admin = {
      isPlatformAdmin: false,
      ownsSchool: false,
      schoolMemberships: [{ schoolId: 's1', roleCode: 'school_admin', status: 'active' }],
      groupMemberships: [],
    };
    const nurse = {
      isPlatformAdmin: false,
      ownsSchool: false,
      schoolMemberships: [{ schoolId: 's1', roleCode: 'nurse', status: 'active' }],
      groupMemberships: [],
    };
    const teacher = {
      isPlatformAdmin: false,
      ownsSchool: false,
      schoolMemberships: [{ schoolId: 's1', roleCode: 'teacher', status: 'active' }],
      groupMemberships: [],
    };
    const platform = {
      isPlatformAdmin: true,
      ownsSchool: false,
      schoolMemberships: [],
      groupMemberships: [],
    };
    assert.equal(canOpenSchoolCircuitsHub(director), true);
    assert.equal(canOpenSchoolCircuitsHub(owner), true);
    assert.equal(canOpenSchoolCircuitsHub(admin), true);
    assert.equal(canOpenSchoolCircuitsHub(platform), true);
    assert.equal(canOpenSchoolCircuitsHub(nurse), false);
    assert.equal(canOpenSchoolCircuitsHub(teacher), false);
    assert.match(schoolCircuitsHubRefusal(), /Aucune opération n’est tentée/);
    const circuitsPage = readFileSync(join(HTML_ROOT, 'js/pages/school-circuits.js'), 'utf8');
    assert.match(circuitsPage, /canOpenSchoolCircuitsHub/);
    assert.match(circuitsPage, /circuits-hub-denied/);
  });

  it('catalogue les 20 circuits sans inventer de statut FONCTIONNEL à la sonde seule', () => {
    assert.equal(CIRCUIT_CODES.length, 20);
    assert.deepEqual(CIRCUITS.map((circuit) => circuit.code), [...CIRCUIT_CODES]);
    const probes = {
      tables: [{ name: 'admissions', missing: false }],
      rpcs: [],
    };
    assert.equal(classifyCircuitStatus({ probes, write: { attempted: false } }).status, 'PARTIEL');
    assert.equal(classifyCircuitStatus({ probes, write: { rereadId: 'row-1' } }).status, 'FONCTIONNEL');
    assert.equal(classifyCircuitStatus({
      probes: { tables: [{ name: 'library_books', missing: true }], rpcs: [] },
      write: { attempted: false },
    }).status, 'ABSENT');
    assert.equal(classifyCircuitStatus({
      probes,
      write: { attempted: true, blocked: true, errorCode: '42501' },
    }).status, 'BLOQUÉ');
  });

  it('classe une étape suivante exercée, refusée ou non tentée', () => {
    assert.deepEqual([...CIRCUIT_STEP_STATUSES], ['exercée et relue', 'refus réel', 'non tentée']);
    assert.equal(classifyCircuitStep({ attempted: false }).status, 'non tentée');
    assert.equal(classifyCircuitStep({ attempted: true, rereadId: 'step-1' }).status, 'exercée et relue');
    assert.equal(classifyCircuitStep({ attempted: true, rereadId: 'step-1' }).proof, 'step-1');
    assert.equal(classifyCircuitStep({ attempted: true, blocked: true, errorCode: '42501' }).status, 'refus réel');
    assert.equal(classifyCircuitStep({ attempted: true, blocked: true, errorCode: '42501' }).proof, '42501');
  });

  it('refuse une date scolaire hors AAAA-MM-JJ ou hors 1990-2100', () => {
    assert.equal(isSchoolIsoDate('2026-12-29'), true);
    assert.equal(isSchoolIsoDate('61215-02-02'), false);
    assert.equal(isSchoolIsoDate('61229-02-02'), false);
    assert.equal(requireSchoolIsoDate('61215-02-02').ok, false);
    assert.equal(requireSchoolIsoDate('2026-11-18').value, '2026-11-18');
    const circuitsPage = readFileSync(join(HTML_ROOT, 'js/pages/school-circuits.js'), 'utf8');
    const spacePage = readFileSync(join(HTML_ROOT, 'js/pages/school-space.js'), 'utf8');
    assert.match(circuitsPage, /requireSchoolIsoDate/);
    assert.match(spacePage, /dateInputAttrs/);
    assert.match(spacePage, /transport-route-banner/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/student.js'), 'utf8'), /homework_submissions/);
  });

  it('place le super admin sur la plateforme via is_platform_admin', () => {
    const snapshot = {
      isPlatformAdmin: true,
      ownsSchool: false,
      ownsGroup: false,
      schoolMemberships: [],
      groupMemberships: [],
    };
    assert.deepEqual(resolveSpaces(snapshot), ['platform']);
    assert.equal(defaultSpace(snapshot), 'platform');
  });
});

describe('configuration locale', () => {
  it('accepte uniquement l’URL locale attendue', () => {
    const ok = validateLocalConfig({
      url: EXPECTED_LOCAL_URL,
      anonKey: 'local-anon-key-not-a-real-secret-value',
    });
    assert.equal(ok.ok, true);
  });

  it('refuse un hôte distant et une clé d’exemple', () => {
    const remote = validateLocalConfig({
      url: 'https://example.supabase.co',
      anonKey: 'local-anon-key-not-a-real-secret-value',
    });
    assert.equal(remote.ok, false);
    const placeholder = validateLocalConfig({
      url: EXPECTED_LOCAL_URL,
      anonKey: 'REPLACE_WITH_LOCAL_ANON_KEY',
    });
    assert.equal(placeholder.ok, false);
  });

  it('l’exemple versionné ne contient aucun secret et pointe le local', () => {
    const example = readFileSync(join(HTML_ROOT, 'config.example.js'), 'utf8');
    assert.match(example, /http:\/\/127\.0\.0\.1:54321/);
    assert.match(example, /REPLACE_WITH_LOCAL_ANON_KEY/);
    assert.equal(example.includes('supabase.co'), false);
    assert.equal(/eyJ[A-Za-z0-9_-]{20,}/.test(example), false);
  });
});

describe('sources du socle', () => {
  it('n’utilise pas le schéma HTML distant interdit', () => {
    const files = walkFiles(HTML_ROOT).filter((path) => /\.(js|html|mjs|css)$/.test(path));
    for (const file of files) {
      const source = readFileSync(file, 'utf8');
      for (const token of FORBIDDEN_SCHEMA_TOKENS) {
        assert.equal(
          source.includes(token),
          false,
          `${file} contient le jeton interdit ${token}`,
        );
      }
    }
  });

  it('lit memberships, school_roles et students, sans liste d’élèves hardcodée', () => {
    const session = readFileSync(join(HTML_ROOT, 'js/session.js'), 'utf8');
    assert.match(session, /roleCode: row\.role_code/);
    const students = readFileSync(join(HTML_ROOT, 'js/pages/school-students.js'), 'utf8');
    assert.match(session, /from\('memberships'\)/);
    assert.match(session, /from\('school_roles'\)/);
    assert.match(session, /rpc\('is_platform_admin'\)/);
    assert.match(students, /from\('students'\)/);
    const school = readFileSync(join(HTML_ROOT, 'js/pages/school.js'), 'utf8');
    assert.match(school, /from\('students'\)/);
    assert.match(school, /\.insert\(/);
    assert.equal(/Amine|Fatima|demo\.owner/.test(students), false);
    assert.equal(/Amine|Fatima/.test(school), false);
  });

  it('lit classes, enrollments et fiches famille depuis la base, sans liste inventée', () => {
    const teacher = readFileSync(join(HTML_ROOT, 'js/pages/teacher.js'), 'utf8');
    const parent = readFileSync(join(HTML_ROOT, 'js/pages/parent.js'), 'utf8');
    const student = readFileSync(join(HTML_ROOT, 'js/pages/student.js'), 'utf8');
    const classes = readFileSync(join(HTML_ROOT, 'js/pages/school-classes.js'), 'utf8');
    const scope = readFileSync(join(HTML_ROOT, 'js/scope.js'), 'utf8');
    assert.match(scope, /from\('memberships'\)/);
    assert.match(scope, /assigned_class_ids/);
    assert.match(scope, /from\('enrollments'\)/);
    assert.match(scope, /from\('guardian_relationships'\)/);
    assert.match(teacher, /loadTeacherAssignments/);
    assert.match(parent, /loadParentChildren/);
    assert.match(student, /loadOwnStudentRecords/);
    assert.match(classes, /from\('classes'\)/);
    assert.match(classes, /\.insert\(/);
    assert.equal(/Amina|Yanis|Lina|DEMO-A-6A/.test(teacher + parent + student + classes), false);
  });

  it('lit plateforme, groupe et evaluations depuis la base, sans liste inventée', () => {
    const platform = readFileSync(join(HTML_ROOT, 'js/pages/platform.js'), 'utf8');
    const group = readFileSync(join(HTML_ROOT, 'js/pages/group.js'), 'utf8');
    const life = readFileSync(join(HTML_ROOT, 'js/pages/school-life.js'), 'utf8');
    const teacher = readFileSync(join(HTML_ROOT, 'js/pages/teacher.js'), 'utf8');
    const evaluations = readFileSync(join(HTML_ROOT, 'js/evaluations.js'), 'utf8');
    assert.match(platform, /from\('schools'\)/);
    assert.match(platform, /from\('school_groups'\)/);
    assert.match(platform, /from\('saas_plans'\)/);
    assert.match(platform, /from\('saas_subscriptions'\)/);
    assert.match(group, /from\('school_groups'\)/);
    assert.match(group, /rpc\('get_group_consolidated_kpis'/);
    assert.match(group, /from\('group_school_links'\)/);
    assert.match(evaluations, /from\('evaluations'\)/);
    assert.match(life, /insertEvaluation/);
    assert.match(teacher, /insertEvaluation/);
    assert.equal(/DEMO-HTML-A|DEMO-HTML-B|DEMO-HTML-C|DEMO-HTML-GRP/.test(platform + group + life + teacher), false);
    assert.equal(existsSync(join(HTML_ROOT, 'school-life.html')), true);
  });

  it('lit grade_entries et delegations, distingue 0 d’absent, sans bulletin certifié', () => {
    const gradesPage = readFileSync(join(HTML_ROOT, 'js/pages/school-grades.js'), 'utf8');
    const teacher = readFileSync(join(HTML_ROOT, 'js/pages/teacher.js'), 'utf8');
    const delegationsPage = readFileSync(join(HTML_ROOT, 'js/pages/school-delegations.js'), 'utf8');
    const grades = readFileSync(join(HTML_ROOT, 'js/grades.js'), 'utf8');
    const delegations = readFileSync(join(HTML_ROOT, 'js/delegations.js'), 'utf8');
    assert.equal(GRADE_TABLE, 'grade_entries');
    assert.equal(DELEGATION_TABLE, 'delegations');
    assert.match(grades, /from\(GRADE_TABLE\)/);
    assert.match(delegations, /from\(DELEGATION_TABLE\)/);
    assert.match(gradesPage, /insertGradeEntry/);
    assert.match(teacher, /insertGradeEntry/);
    assert.match(delegationsPage, /insertDelegation/);
    assert.equal(existsSync(join(HTML_ROOT, 'school-grades.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-delegations.html')), true);
    const attendance = readFileSync(join(HTML_ROOT, 'js/attendance.js'), 'utf8');
    const attendancePage = readFileSync(join(HTML_ROOT, 'js/pages/school-attendance.js'), 'utf8');
    assert.equal(ATTENDANCE_TABLE, 'attendance_records');
    assert.match(attendance, /from\(ATTENDANCE_TABLE\)/);
    assert.match(attendance, /from\('timetable_slots'\)/);
    assert.match(attendancePage, /insertAttendanceRecord/);
    assert.match(delegationsPage, /acceptDelegation|updateDelegationStatus/);
    assert.equal(existsSync(join(HTML_ROOT, 'school-attendance.html')), true);
    assert.equal(/bulletin certifié produit|report_card_snapshots/.test(gradesPage + teacher), false);
    const finance = readFileSync(join(HTML_ROOT, 'js/school-finance.js'), 'utf8');
    const financePage = readFileSync(join(HTML_ROOT, 'js/pages/school-finance.js'), 'utf8');
    assert.equal(FEE_SCHEDULE_TABLE, 'school_fee_schedules');
    assert.equal(INVOICE_TABLE, 'school_invoices');
    assert.equal(PAYMENT_TABLE, 'school_payments');
    assert.match(finance, /from\(FEE_SCHEDULE_TABLE\)/);
    assert.match(finance, /from\(INVOICE_TABLE\)/);
    assert.match(finance, /from\(PAYMENT_TABLE\)/);
    assert.match(finance, /sms_create_school_invoice/);
    assert.match(finance, /sms_record_school_payment/);
    assert.match(financePage, /insertFeeSchedule/);
    assert.match(financePage, /createSchoolInvoice/);
    assert.match(financePage, /recordSchoolPayment/);
    assert.equal(existsSync(join(HTML_ROOT, 'school-finance.html')), true);
    assert.equal(/saas_invoices|saas_plans|saas_subscriptions|saas_payments/.test(finance + financePage), false);
    const nursePage = readFileSync(join(HTML_ROOT, 'js/pages/school-space.js'), 'utf8');
    const parent = readFileSync(join(HTML_ROOT, 'js/pages/parent.js'), 'utf8');
    const student = readFileSync(join(HTML_ROOT, 'js/pages/student.js'), 'utf8');
    assert.match(nursePage, /logistics_infirmary/);
    assert.match(nursePage, /hr_employees/);
    assert.match(nursePage, /library_books/);
    assert.match(nursePage, /canteen_menus/);
    assert.match(nursePage, /transport_routes/);
    assert.match(nursePage, /admissions/);
    assert.match(nursePage, /enrollments/);
    assert.match(nursePage, /attendance_records/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/live-table.js'), 'utf8'), /ABSENTE/);
    assert.match(nursePage, /missingTableLabel/);
    assert.match(parent, /renderFamilyFinance/);
    assert.match(parent, /renderFamilyBulletins/);
    assert.match(parent, /parent_authorizations/);
    assert.match(student, /renderFamilyFinance/);
    assert.match(student, /renderFamilyBulletins/);
    assert.match(student, /student_requests/);
    assert.equal(existsSync(join(HTML_ROOT, 'school-nurse.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-surveillance.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-hr.html')), true);
    const circuits = readFileSync(join(HTML_ROOT, 'js/circuits.js'), 'utf8');
    const circuitsPage = readFileSync(join(HTML_ROOT, 'js/pages/school-circuits.js'), 'utf8');
    const spacePage = readFileSync(join(HTML_ROOT, 'js/pages/school-space.js'), 'utf8');
    const financeRolePage = readFileSync(join(HTML_ROOT, 'js/pages/school-finance.js'), 'utf8');
    const platformPage = readFileSync(join(HTML_ROOT, 'js/pages/platform.js'), 'utf8');
    assert.equal(existsSync(join(HTML_ROOT, 'school-circuits.html')), true);
    assert.match(circuits, /creation_ecole/);
    assert.match(circuits, /groupe_consolidation/);
    assert.match(circuitsPage, /probeCircuit/);
    assert.match(circuitsPage, /sms_create_school_invoice/);
    assert.match(circuitsPage, /sms_record_school_payment/);
    assert.match(circuitsPage, /sms_generate_report_card_snapshot/);
    assert.match(circuitsPage, /sms_publish_report_card_snapshot/);
    assert.match(circuitsPage, /sms_convert_admission/);
    assert.match(circuitsPage, /circuit-admission-invoice-form/);
    assert.match(circuitsPage, /circuit-bulletins-pdf-form/);
    assert.match(circuitsPage, /sms_approve_school_expense/);
    assert.match(circuitsPage, /notifications_log/);
    assert.match(circuitsPage, /homework_submissions/);
    assert.match(circuitsPage, /classifyCircuitStep/);
    assert.match(readFileSync(join(HTML_ROOT, 'scripts/load-local-schema.sh'), 'utf8'), /20261229190000_html_delegation_delegate_accept/);
    assert.match(readFileSync(join(HTML_ROOT, 'scripts/load-local-schema.sh'), 'utf8'), /ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public/);
    assert.equal(existsSync(join(REPO_ROOT, 'supabase/migrations/20261229170000_html_qualify_user_profiles_helpers.sql')), true);
    assert.equal(existsSync(join(REPO_ROOT, 'supabase/migrations/20261229180000_html_announcements_rls_no_recursion.sql')), true);
    assert.equal(existsSync(join(REPO_ROOT, 'supabase/migrations/20261229190000_html_delegation_delegate_accept.sql')), true);
    assert.match(readFileSync(join(REPO_ROOT, 'supabase/migrations/20261229190000_html_delegation_delegate_accept.sql'), 'utf8'), /html_accept_delegation/);
    assert.match(readFileSync(join(REPO_ROOT, 'supabase/migrations/20261229190000_html_delegation_delegate_accept.sql'), 'utf8'), /v3_delegations_access/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-delegations.js'), 'utf8'), /html_accept_delegation|acceptDelegation/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-students.js'), 'utf8'), /student-family-link-form/);
    assert.match(readFileSync(join(HTML_ROOT, 'scripts/create-family-accounts-local.mjs'), 'utf8'), /value\.startsWith\('"'\)/);
    assert.match(readFileSync(join(HTML_ROOT, '.gitignore'), 'utf8'), /family-passwords\.local\.env/);
    assert.equal(existsSync(join(HTML_ROOT, 'school-exams.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-subjects.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-homework.html')), true);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-exams.js'), 'utf8'), /exam_sessions/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-subjects.js'), 'utf8'), /PED-CUR/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-homework.js'), 'utf8'), /homework_assignments/);
    assert.equal(asLiveUuid(null), null);
    assert.equal(asLiveUuid('null'), null);
    assert.equal(asLiveUuid(undefined), null);
    assert.equal(asLiveUuid('835444c6-e968-4c9e-91e0-1cced82e6ed1'), '835444c6-e968-4c9e-91e0-1cced82e6ed1');
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/student.js'), 'utf8'), /asLiveUuid/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/student.js'), 'utf8'), /student-homework-assignments/);
    assert.equal(/eq\('class_id', own\.class_id\)/.test(readFileSync(join(HTML_ROOT, 'js/pages/student.js'), 'utf8')), false);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-delegations.js'), 'utf8'), /delegation-accept-id/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/teacher.js'), 'utf8'), /teacher-homework-publish-form/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/teacher.js'), 'utf8'), /academic_year_id: academicYearId/);
    assert.equal(/Famille \/ élève/.test(readFileSync(join(HTML_ROOT, 'js/pages/teacher.js'), 'utf8')), false);
    assert.equal(existsSync(join(HTML_ROOT, 'school-timetable.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-competencies.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-discipline.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-messages.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-notifications.html')), true);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-timetable.js'), 'utf8'), /PED-TIM/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-competencies.js'), 'utf8'), /PED-CMP/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-discipline.js'), 'utf8'), /PED-DIS/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-messages.js'), 'utf8'), /COM-MSG/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-notifications.js'), 'utf8'), /COM-NTF/);
    assert.equal(spaceLabelForPage('family', 'teacher'), 'Enseignant');
    assert.equal(spaceLabelForPage('family', 'student'), 'Famille / élève');
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/teacher.js'), 'utf8'), /teacher-space-label/);
    assert.equal(existsSync(join(HTML_ROOT, 'school-lms.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-orientation.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-calendar.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-surveys.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-activities.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-assets.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-facilities.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-hr-work.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-fees.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-dunning.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-documents.html')), true);
    assert.equal(existsSync(join(HTML_ROOT, 'school-massar.html')), true);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-lms.js'), 'utf8'), /PED-LMS/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-orientation.js'), 'utf8'), /PED-ORI/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-calendar.js'), 'utf8'), /COM-CAL/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-surveys.js'), 'utf8'), /COM-SRV/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-activities.js'), 'utf8'), /LOG-ACT/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-assets.js'), 'utf8'), /LOG-AST/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-facilities.js'), 'utf8'), /LOG-FAC/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-hr-work.js'), 'utf8'), /HR-WRK/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-fees.js'), 'utf8'), /FIN-FEE/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-dunning.js'), 'utf8'), /FIN-DUN/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-documents.js'), 'utf8'), /DOC-DMS/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-massar.js'), 'utf8'), /DOC-MSS/);
    assert.equal(MASSAR_EXPORT_COLUMNS.length, 7);
    assert.equal(neutralizeSpreadsheetCell('=1+1'), "'=1+1");
    assert.equal(neutralizeSpreadsheetCell('+CMD'), "'+CMD");
    assert.equal(neutralizeSpreadsheetCell('-2'), "'-2");
    assert.equal(neutralizeSpreadsheetCell('@SUM'), "'@SUM");
    assert.equal(formatMinimizedStudentExport([{ id: 's1', first_name: 'A', last_name: 'B', external_id: '=x', massar_code: 'M1', class_id: 'c1' }], [], 'y1', '2026-2027')[0].studentExternalId, "'=x");
    assert.equal(existsSync(join(HTML_ROOT, 'school-tasks.html')), true);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-tasks.js'), 'utf8'), /school_tasks/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school.js'), 'utf8'), /school-mfa-probe/);
    assert.match(spacePage, /renderFamilyBulletins/);
    assert.match(spacePage, /family-invoice-reread-form/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/school-grades.js'), 'utf8'), /grade-publish-form/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/pages/teacher.js'), 'utf8'), /teacher-homework-correct-form/);
    assert.match(financeRolePage, /sms_approve_school_expense/);
    assert.match(circuitsPage, /ABSENTE/);
    assert.match(circuitsPage, /Aucun bulletin certifié/);
    assert.equal(/saas_invoices|saas_payments/.test(circuitsPage), false);
    assert.match(spacePage, /canOpenSchoolRoleSpace/);
    assert.match(spacePage, /onSuccess/);
    assert.match(financeRolePage, /canOpenSchoolRoleSpace/);
    assert.match(financeRolePage, /insertPaymentDirect/);
    assert.match(platformPage, /saas_create_school/);
    assert.match(platformPage, /p_country_code: 'MA'/);
    assert.match(readFileSync(join(HTML_ROOT, 'js/live-table.js'), 'utf8'), /select\('id'\)\.limit\(1\)/);
    assert.equal(/244 sous-modules livrés/.test(circuitsPage), false);
    assert.equal(/244 sous-modules livrés|catalogue 244/.test(nursePage), false);
    assert.equal(formatGradeDisplay({ special_status: 'numeric', score: 0 }), '0');
    assert.equal(formatGradeDisplay({ special_status: 'absent', score: null }), 'absent');
    assert.equal(formatGradeDisplay({ special_status: 'exempt', score: null }), 'dispensé');
    const evaluations = [
      { id: 'e1', max_score: 20, weight: 1, is_formative: false },
      { id: 'e2', max_score: 20, weight: 1, is_formative: false },
    ];
    const avg = computeSubjectAverage([
      { student_id: 's1', evaluation_id: 'e1', special_status: 'numeric', score: 0 },
      { student_id: 's1', evaluation_id: 'e2', special_status: 'absent', score: null },
    ], evaluations, 's1');
    assert.equal(avg, 0);
  });

  it('conserve apps/web et sms-pro-html', () => {
    assert.equal(existsSync(join(REPO_ROOT, 'apps/web/package.json')), true);
    assert.equal(existsSync(join(REPO_ROOT, 'sms-pro-html/login.html')), true);
  });

  it('ne déclare pas l’intégration verte quand la CI n’a pas de stack locale', () => {
    const runner = readFileSync(join(HTML_ROOT, 'scripts/run-tests.mjs'), 'utf8');
    const pkg = readFileSync(join(HTML_ROOT, 'package.json'), 'utf8');
    assert.match(runner, /SMS_HTML_REQUIRE_INTEGRATION/);
    assert.match(runner, /NON EXÉCUTÉE/);
    assert.match(runner, /pas verte/);
    assert.match(pkg, /"test:local"/);
  });
});
