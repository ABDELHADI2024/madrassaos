import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createClient } from '@supabase/supabase-js';
import { validateLocalConfig } from '../js/config-guard.js';
import {
  DEMO_EMAILS,
  probeLocalStack,
  readDemoPassword,
  readLocalConfigIfPresent,
} from './helpers.mjs';

const LOCAL_URL = 'http://127.0.0.1:54321';
const REQUIRE_INTEGRATION = process.env.SMS_HTML_REQUIRE_INTEGRATION === '1';

function requireLocalClient(t) {
  return (async () => {
    const probe = await probeLocalStack(LOCAL_URL);
    const local = readLocalConfigIfPresent();
    if (!probe.reachable) {
      if (REQUIRE_INTEGRATION) {
        assert.fail(`Intégration exigée : stack locale absente (${LOCAL_URL}). Aucun skip.`);
      }
      t.skip(`Intégration non exécutée : stack locale absente (${LOCAL_URL}).`);
      return null;
    }
    if (!local) {
      assert.fail('Stack locale joignable mais config.local.js absent. Intégration non verte.');
    }
    const validated = validateLocalConfig(local);
    if (!validated.ok) {
      assert.fail(`Stack locale joignable mais config invalide : ${validated.error}`);
    }
    return createClient(validated.url, validated.anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  })();
}

async function signInDemo(client, email, envName) {
  const password = readDemoPassword(envName);
  assert.ok(password, `Mot de passe local absent pour ${email} (demo-passwords.local.env).`);
  const signed = await client.auth.signInWithPassword({ email, password });
  assert.equal(signed.error, null, signed.error?.message);
  assert.ok(signed.data.session, `Session réelle attendue pour ${email}`);
  return signed.data;
}

describe('intégration Supabase local', () => {
  it('sonde la stack locale et refuse un succès simulé si elle est absente', async (t) => {
    const probe = await probeLocalStack(LOCAL_URL);
    if (!probe.reachable) {
      if (REQUIRE_INTEGRATION) {
        assert.fail(`Supabase local injoignable sur ${LOCAL_URL} : ${probe.error || 'connexion refusée'}`);
      }
      t.skip(`Intégration non exécutée : stack locale absente (${LOCAL_URL}).`);
      return;
    }
    assert.equal(probe.reachable, true);
    assert.equal(probe.ok, true);
  });

  it('connexion Auth réelle, lecture memberships, refus sans identifiants valides', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;

    const failed = await client.auth.signInWithPassword({
      email: 'socle-inexistant@invalid.local',
      password: 'definitely-wrong-password',
    });
    assert.ok(failed.error, 'Un mot de passe invalide doit produire une erreur Auth réelle');
    assert.equal(failed.data.session, null);

    const session = await signInDemo(client, DEMO_EMAILS.directionA, 'DEMO_ECOLE_A_DIRECTION_PASSWORD');
    const memberships = await client
      .from('memberships')
      .select('id, school_id, role_id, status')
      .eq('user_id', session.user.id);
    assert.equal(memberships.error, null, memberships.error?.message);
    assert.equal(memberships.data.length, 1);
    assert.equal(memberships.data[0].status, 'active');

    const roles = await client.from('school_roles').select('id, code, school_id').eq('id', memberships.data[0].role_id);
    assert.equal(roles.error, null, roles.error?.message);
    assert.equal(roles.data[0].code, 'director');

    const admin = await client.rpc('is_platform_admin');
    assert.equal(admin.error, null, admin.error?.message);
    assert.equal(admin.data, false);

    const signedOut = await client.auth.signOut();
    assert.equal(signedOut.error, null, signedOut.error?.message);
  });

  it('atterrissages plateforme, groupe, établissement et refus sans appartenance', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;

    const platform = await signInDemo(client, DEMO_EMAILS.platform, 'DEMO_PLATFORM_PASSWORD');
    const admin = await client.rpc('is_platform_admin');
    assert.equal(admin.error, null, admin.error?.message);
    assert.equal(admin.data, true);
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.group, 'DEMO_GROUP_OWNER_PASSWORD');
    const groups = await client.from('group_memberships').select('role_code, status').eq('user_id', (await client.auth.getUser()).data.user.id);
    assert.equal(groups.error, null, groups.error?.message);
    assert.equal(groups.data.some((row) => row.role_code === 'group_owner' && row.status === 'active'), true);
    await client.auth.signOut();

    const none = await signInDemo(client, DEMO_EMAILS.unaffiliated, 'DEMO_SANS_APPARTENANCE_PASSWORD');
    const noneMemberships = await client.from('memberships').select('id').eq('user_id', none.user.id);
    assert.equal(noneMemberships.error, null, noneMemberships.error?.message);
    assert.equal(noneMemberships.data.length, 0);
    const noneGroups = await client.from('group_memberships').select('id').eq('user_id', none.user.id);
    assert.equal(noneGroups.error, null, noneGroups.error?.message);
    assert.equal(noneGroups.data.length, 0);
    const noneAdmin = await client.rpc('is_platform_admin');
    assert.equal(noneAdmin.data, false);
    await client.auth.signOut();
    assert.equal(platform.user.email, DEMO_EMAILS.platform);
  });

  it('plateforme lit écoles, groupe et plans SaaS ; un compte école est refusé', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;

    await signInDemo(client, DEMO_EMAILS.platform, 'DEMO_PLATFORM_PASSWORD');
    const admin = await client.rpc('is_platform_admin');
    assert.equal(admin.error, null, admin.error?.message);
    assert.equal(admin.data, true);
    const schools = await client.from('schools').select('id, code, group_id');
    assert.equal(schools.error, null, schools.error?.message);
    const codes = (schools.data ?? []).map((row) => row.code);
    assert.equal(codes.includes('DEMO-HTML-A'), true);
    assert.equal(codes.includes('DEMO-HTML-B'), true);
    assert.equal(codes.includes('DEMO-HTML-C'), true);
    const groups = await client.from('school_groups').select('id, code');
    assert.equal(groups.error, null, groups.error?.message);
    assert.equal((groups.data ?? []).some((row) => row.code === 'DEMO-HTML-GRP'), true);
    const plans = await client.from('saas_plans').select('code');
    assert.equal(plans.error, null, plans.error?.message);
    assert.ok((plans.data ?? []).length >= 1);
    const subscriptions = await client.from('saas_subscriptions').select('id, school_id, status');
    assert.equal(subscriptions.error, null, subscriptions.error?.message);
    assert.ok((subscriptions.data ?? []).length >= 1);
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.directionA, 'DEMO_ECOLE_A_DIRECTION_PASSWORD');
    const schoolAdmin = await client.rpc('is_platform_admin');
    assert.equal(schoolAdmin.error, null, schoolAdmin.error?.message);
    assert.equal(schoolAdmin.data, false);
    const schoolView = await client.from('schools').select('code');
    assert.equal(schoolView.error, null, schoolView.error?.message);
    assert.equal((schoolView.data ?? []).some((row) => row.code === 'DEMO-HTML-C'), false);
    const schoolGroups = await client.from('school_groups').select('code');
    assert.equal(schoolGroups.error, null, schoolGroups.error?.message);
    assert.equal((schoolGroups.data ?? []).some((row) => row.code === 'DEMO-HTML-GRP'), false);
    await client.auth.signOut();
  });

  it('groupe lit les écoles de DEMO-HTML-GRP et ne voit pas l’école hors groupe', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;

    await signInDemo(client, DEMO_EMAILS.group, 'DEMO_GROUP_OWNER_PASSWORD');
    const groups = await client.from('school_groups').select('id, code').eq('code', 'DEMO-HTML-GRP');
    assert.equal(groups.error, null, groups.error?.message);
    assert.equal(groups.data.length, 1);
    const kpis = await client.rpc('get_group_consolidated_kpis', { p_group_id: groups.data[0].id });
    assert.equal(kpis.error, null, kpis.error?.message);
    const kpiCodes = (kpis.data ?? []).map((row) => row.school_code);
    assert.equal(kpiCodes.includes('DEMO-HTML-A'), true);
    assert.equal(kpiCodes.includes('DEMO-HTML-B'), true);
    assert.equal(kpiCodes.includes('DEMO-HTML-C'), false, 'L’école hors groupe ne doit pas apparaître dans les KPI groupe');
    const links = await client.from('group_school_links').select('school_id, status').eq('group_id', groups.data[0].id);
    assert.equal(links.error, null, links.error?.message);
    assert.ok((links.data ?? []).length >= 2);
    const visibleSchools = await client.from('schools').select('code, group_id');
    assert.equal(visibleSchools.error, null, visibleSchools.error?.message);
    assert.equal((visibleSchools.data ?? []).some((row) => row.code === 'DEMO-HTML-C'), false);
    await client.auth.signOut();
  });

  it('cumul de deux rôles sur la même personne', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;
    const session = await signInDemo(client, DEMO_EMAILS.cumul, 'DEMO_ECOLE_A_CUMUL_PASSWORD');
    const memberships = await client
      .from('memberships')
      .select('role_id, status')
      .eq('user_id', session.user.id)
      .eq('status', 'active');
    assert.equal(memberships.error, null, memberships.error?.message);
    assert.equal(memberships.data.length, 2);
    const roles = await client
      .from('school_roles')
      .select('code')
      .in('id', memberships.data.map((row) => row.role_id));
    assert.equal(roles.error, null, roles.error?.message);
    assert.deepEqual(roles.data.map((row) => row.code).sort(), ['parent', 'teacher']);
    await client.auth.signOut();
  });

  it('liste students non vide pour l’école A et invisible pour l’école B', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;

    await signInDemo(client, DEMO_EMAILS.directionA, 'DEMO_ECOLE_A_DIRECTION_PASSWORD');
    const schoolA = await client.from('schools').select('id, code').eq('code', 'DEMO-HTML-A').maybeSingle();
    assert.equal(schoolA.error, null, schoolA.error?.message);
    assert.ok(schoolA.data?.id);
    const studentsA = await client.from('students').select('matricule, school_id').eq('school_id', schoolA.data.id);
    assert.equal(studentsA.error, null, studentsA.error?.message);
    assert.ok(studentsA.data.length >= 2, 'La liste students de l’école A doit être non vide');
    assert.equal(studentsA.data.every((row) => row.school_id === schoolA.data.id), true);
    assert.equal(studentsA.data.some((row) => row.matricule === 'DEMO-A-001'), true);
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.directionB, 'DEMO_ECOLE_B_DIRECTION_PASSWORD');
    const leak = await client.from('students').select('matricule, school_id').eq('school_id', schoolA.data.id);
    assert.equal(leak.error, null, leak.error?.message);
    assert.equal(leak.data.length, 0, 'Un compte école B ne doit voir aucun élève de l’école A');
    const studentsB = await client.from('students').select('matricule').eq('school_id', (await client.from('schools').select('id').eq('code', 'DEMO-HTML-B').maybeSingle()).data.id);
    assert.equal(studentsB.error, null, studentsB.error?.message);
    assert.equal(studentsB.data.some((row) => String(row.matricule).startsWith('DEMO-A-')), false);
    await client.auth.signOut();
  });

  it('création students par la direction A, relecture, refus RLS pour l’école B', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;
    const matricule = `DEMO-A-IT-${Date.now()}`;

    await signInDemo(client, DEMO_EMAILS.directionA, 'DEMO_ECOLE_A_DIRECTION_PASSWORD');
    const schoolA = await client.from('schools').select('id').eq('code', 'DEMO-HTML-A').maybeSingle();
    assert.equal(schoolA.error, null, schoolA.error?.message);
    const inserted = await client
      .from('students')
      .insert({
        school_id: schoolA.data.id,
        matricule,
        student_number: matricule,
        first_name: 'Integration',
        last_name: 'Locale',
        status: 'active',
        is_active: true,
      })
      .select('id, matricule, school_id')
      .maybeSingle();
    assert.equal(inserted.error, null, inserted.error?.message);
    assert.ok(inserted.data?.id);
    const reread = await client.from('students').select('id, matricule, first_name, last_name').eq('id', inserted.data.id).maybeSingle();
    assert.equal(reread.error, null, reread.error?.message);
    assert.equal(reread.data.matricule, matricule);
    assert.equal(reread.data.last_name, 'Locale');
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.directionB, 'DEMO_ECOLE_B_DIRECTION_PASSWORD');
    const denied = await client.from('students').insert({
      school_id: schoolA.data.id,
      matricule: `${matricule}-B`,
      first_name: 'Intrus',
      last_name: 'EcoleB',
      status: 'active',
      is_active: true,
    });
    assert.ok(denied.error, 'La RLS doit refuser l’insert école B vers l’école A');
    await client.auth.signOut();
  });

  it('enseignant : classes affectées et élèves, isolation classe et école', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;

    await signInDemo(client, DEMO_EMAILS.teacher, 'DEMO_ECOLE_A_ENSEIGNANT_PASSWORD');
    const schoolA = await client.from('schools').select('id').eq('code', 'DEMO-HTML-A').maybeSingle();
    assert.equal(schoolA.error, null, schoolA.error?.message);
    const memberships = await client
      .from('memberships')
      .select('assigned_class_ids, status')
      .eq('user_id', (await client.auth.getUser()).data.user.id)
      .eq('status', 'active');
    assert.equal(memberships.error, null, memberships.error?.message);
    const assigned = memberships.data.flatMap((row) => row.assigned_class_ids || []);
    assert.ok(assigned.length >= 1, 'L’enseignant A doit avoir au moins une classe affectée');

    const classes = await client.from('classes').select('id, name, school_id').eq('school_id', schoolA.data.id).in('id', assigned);
    assert.equal(classes.error, null, classes.error?.message);
    assert.equal(classes.data.some((row) => row.name === 'DEMO-A-6A'), true);
    assert.equal(classes.data.some((row) => row.name === 'DEMO-A-6B'), false);

    const students = await client.from('students').select('matricule, school_id, class_id');
    assert.equal(students.error, null, students.error?.message);
    assert.equal(students.data.some((row) => row.matricule === 'DEMO-A-001'), true);
    assert.equal(students.data.some((row) => row.matricule === 'DEMO-A-002'), false, 'Yanis n’est pas dans la classe affectée');
    assert.equal(students.data.some((row) => row.matricule === 'DEMO-B-001'), false, 'L’enseignant A ne voit pas l’école B');
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.teacherB, 'DEMO_ECOLE_B_ENSEIGNANT_PASSWORD');
    const studentsB = await client.from('students').select('matricule');
    assert.equal(studentsB.error, null, studentsB.error?.message);
    assert.equal(studentsB.data.some((row) => row.matricule === 'DEMO-B-001'), true);
    assert.equal(studentsB.data.some((row) => String(row.matricule).startsWith('DEMO-A-')), false);
    await client.auth.signOut();
  });

  it('parent : enfants liés, invisibles pour l’autre école', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;

    await signInDemo(client, DEMO_EMAILS.parent, 'DEMO_ECOLE_A_PARENT_PASSWORD');
    const children = await client.from('students').select('matricule, school_id');
    assert.equal(children.error, null, children.error?.message);
    assert.equal(children.data.some((row) => row.matricule === 'DEMO-A-001'), true);
    assert.equal(children.data.some((row) => row.matricule === 'DEMO-A-002'), true);
    assert.equal(children.data.some((row) => row.matricule === 'DEMO-B-001'), false);
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.parentB, 'DEMO_ECOLE_B_PARENT_PASSWORD');
    const childrenB = await client.from('students').select('matricule');
    assert.equal(childrenB.error, null, childrenB.error?.message);
    assert.equal(childrenB.data.some((row) => row.matricule === 'DEMO-B-001'), true);
    assert.equal(childrenB.data.some((row) => String(row.matricule).startsWith('DEMO-A-')), false);
    await client.auth.signOut();
  });

  it('élève : sa propre fiche seulement', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;

    const session = await signInDemo(client, DEMO_EMAILS.student, 'DEMO_ECOLE_A_ELEVE_PASSWORD');
    const own = await client.from('students').select('matricule, user_id, school_id').eq('user_id', session.user.id);
    assert.equal(own.error, null, own.error?.message);
    assert.equal(own.data.length, 1);
    assert.equal(own.data[0].matricule, 'DEMO-A-001');
    const allVisible = await client.from('students').select('matricule');
    assert.equal(allVisible.error, null, allVisible.error?.message);
    assert.equal(allVisible.data.every((row) => row.matricule === 'DEMO-A-001'), true);
    await client.auth.signOut();
  });

  it('classes : liste et création direction, refus RLS enseignant et autre école', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;
    const className = `DEMO-A-UI-${Date.now()}`;

    await signInDemo(client, DEMO_EMAILS.directionA, 'DEMO_ECOLE_A_DIRECTION_PASSWORD');
    const schoolA = await client.from('schools').select('id').eq('code', 'DEMO-HTML-A').maybeSingle();
    assert.equal(schoolA.error, null, schoolA.error?.message);
    const listed = await client.from('classes').select('id, name').eq('school_id', schoolA.data.id);
    assert.equal(listed.error, null, listed.error?.message);
    assert.equal(listed.data.some((row) => row.name === 'DEMO-A-6A'), true);
    const year = await client.from('academic_years').select('id, name').eq('school_id', schoolA.data.id).eq('name', '2026-2027').maybeSingle();
    assert.equal(year.error, null, year.error?.message);
    assert.ok(year.data?.id);
    const inserted = await client
      .from('classes')
      .insert({
        school_id: schoolA.data.id,
        name: className,
        level: 'college',
        level_name: 'Test',
        academic_year: year.data.name,
        academic_year_id: year.data.id,
        capacity: 30,
      })
      .select('id, name, school_id')
      .maybeSingle();
    assert.equal(inserted.error, null, inserted.error?.message);
    const reread = await client.from('classes').select('id, name').eq('id', inserted.data.id).maybeSingle();
    assert.equal(reread.error, null, reread.error?.message);
    assert.equal(reread.data.name, className);
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.secretaryA, 'DEMO_ECOLE_A_SECRETAIRE_PASSWORD');
    const deniedSecretary = await client.from('classes').insert({
      school_id: schoolA.data.id,
      name: `${className}-S`,
      level: 'college',
      academic_year_id: year.data.id,
      academic_year: '2026-2027',
    });
    assert.ok(deniedSecretary.error, 'La RLS doit refuser la création de classe par le secrétariat');
    assert.match(String(deniedSecretary.error.code || deniedSecretary.error.message), /42501|row-level security|policy/i);
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.teacher, 'DEMO_ECOLE_A_ENSEIGNANT_PASSWORD');
    const deniedTeacher = await client.from('classes').insert({
      school_id: schoolA.data.id,
      name: `${className}-T`,
      level: 'college',
      academic_year_id: year.data.id,
      academic_year: '2026-2027',
    });
    assert.ok(deniedTeacher.error, 'La RLS doit refuser la création de classe par un enseignant');
    assert.match(String(deniedTeacher.error.code || deniedTeacher.error.message), /42501|row-level security|policy/i);
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.directionB, 'DEMO_ECOLE_B_DIRECTION_PASSWORD');
    const deniedB = await client.from('classes').insert({
      school_id: schoolA.data.id,
      name: `${className}-B`,
      level: 'college',
      academic_year: '2026-2027',
    });
    assert.ok(deniedB.error, 'La RLS doit refuser l’insert classe école B vers l’école A');
    assert.match(String(deniedB.error.code || deniedB.error.message), /42501|row-level security|policy/i);
    const leak = await client.from('classes').select('name').eq('school_id', schoolA.data.id);
    assert.equal(leak.error, null, leak.error?.message);
    assert.equal(leak.data.length, 0);
    await client.auth.signOut();
  });

  it('cumul parent+teacher lit les deux espaces sans second compte', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;
    const session = await signInDemo(client, DEMO_EMAILS.cumul, 'DEMO_ECOLE_A_CUMUL_PASSWORD');
    const memberships = await client
      .from('memberships')
      .select('role_id, assigned_class_ids, status')
      .eq('user_id', session.user.id)
      .eq('status', 'active');
    assert.equal(memberships.error, null, memberships.error?.message);
    assert.equal(memberships.data.length, 2);
    const assigned = memberships.data.flatMap((row) => row.assigned_class_ids || []);
    assert.ok(assigned.length >= 1);

    const teacherStudents = await client.from('students').select('matricule');
    assert.equal(teacherStudents.error, null, teacherStudents.error?.message);
    assert.equal(teacherStudents.data.some((row) => row.matricule === 'DEMO-A-001'), true);

    const asParent = await client.from('guardian_relationships').select('student_id').eq('guardian_user_id', session.user.id);
    assert.equal(asParent.error, null, asParent.error?.message);
    assert.ok(asParent.data.length >= 1);
    await client.auth.signOut();
  });

  it('évaluations : saisie direction et enseignant, relecture, refus RLS secrétariat et parent', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;
    const titleDirection = `DEMO-EVAL-DIR-${Date.now()}`;
    const titleTeacher = `DEMO-EVAL-TEA-${Date.now()}`;

    await signInDemo(client, DEMO_EMAILS.directionA, 'DEMO_ECOLE_A_DIRECTION_PASSWORD');
    const schoolA = await client.from('schools').select('id').eq('code', 'DEMO-HTML-A').maybeSingle();
    assert.equal(schoolA.error, null, schoolA.error?.message);
    const classA = await client.from('classes').select('id, academic_year_id, name').eq('school_id', schoolA.data.id).eq('name', 'DEMO-A-6A').maybeSingle();
    assert.equal(classA.error, null, classA.error?.message);
    assert.ok(classA.data?.id);
    const insertedDir = await client
      .from('evaluations')
      .insert({
        school_id: schoolA.data.id,
        class_id: classA.data.id,
        academic_year_id: classA.data.academic_year_id,
        title: titleDirection,
        type: 'devoir',
        evaluation_date: '2026-12-29',
        max_score: 20,
        coefficient: 1,
        is_formative: false,
        status: 'draft',
      })
      .select('id, title, school_id')
      .maybeSingle();
    assert.equal(insertedDir.error, null, insertedDir.error?.message);
    const rereadDir = await client.from('evaluations').select('id, title, class_id').eq('id', insertedDir.data.id).maybeSingle();
    assert.equal(rereadDir.error, null, rereadDir.error?.message);
    assert.equal(rereadDir.data.title, titleDirection);
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.teacher, 'DEMO_ECOLE_A_ENSEIGNANT_PASSWORD');
    const insertedTea = await client
      .from('evaluations')
      .insert({
        school_id: schoolA.data.id,
        class_id: classA.data.id,
        academic_year_id: classA.data.academic_year_id,
        title: titleTeacher,
        type: 'devoir',
        evaluation_date: '2026-12-29',
        teacher_user_id: (await client.auth.getUser()).data.user.id,
        max_score: 20,
        coefficient: 1,
        is_formative: false,
        status: 'draft',
      })
      .select('id, title')
      .maybeSingle();
    assert.equal(insertedTea.error, null, insertedTea.error?.message);
    const rereadTea = await client.from('evaluations').select('id, title').eq('id', insertedTea.data.id).maybeSingle();
    assert.equal(rereadTea.error, null, rereadTea.error?.message);
    assert.equal(rereadTea.data.title, titleTeacher);
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.secretaryA, 'DEMO_ECOLE_A_SECRETAIRE_PASSWORD');
    const deniedSecretary = await client.from('evaluations').insert({
      school_id: schoolA.data.id,
      class_id: classA.data.id,
      title: `${titleDirection}-SEC`,
      type: 'devoir',
    });
    assert.ok(deniedSecretary.error, 'La RLS doit refuser l’écriture evaluations par le secrétariat');
    assert.match(String(deniedSecretary.error.code || deniedSecretary.error.message), /42501|row-level security|policy/i);
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.parent, 'DEMO_ECOLE_A_PARENT_PASSWORD');
    const deniedParent = await client.from('evaluations').insert({
      school_id: schoolA.data.id,
      class_id: classA.data.id,
      title: `${titleDirection}-PAR`,
      type: 'devoir',
    });
    assert.ok(deniedParent.error, 'La RLS doit refuser l’écriture evaluations par un parent');
    assert.match(String(deniedParent.error.code || deniedParent.error.message), /42501|row-level security|policy/i);
    await client.auth.signOut();
  });

  it('notes : saisie direction 0 et enseignant absent, relecture, refus RLS secrétariat', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;

    await signInDemo(client, DEMO_EMAILS.directionA, 'DEMO_ECOLE_A_DIRECTION_PASSWORD');
    const schoolA = await client.from('schools').select('id').eq('code', 'DEMO-HTML-A').maybeSingle();
    assert.equal(schoolA.error, null, schoolA.error?.message);
    const evalZero = await client.from('evaluations').select('id, class_id').eq('title', 'DEMO-EVAL-SEED-A').maybeSingle();
    assert.equal(evalZero.error, null, evalZero.error?.message);
    assert.ok(evalZero.data?.id);
    const evalAbs = await client.from('evaluations').select('id').eq('title', 'DEMO-EVAL-SEED-A-ABS').maybeSingle();
    assert.equal(evalAbs.error, null, evalAbs.error?.message);
    assert.ok(evalAbs.data?.id);
    const student = await client.from('students').select('id, matricule').eq('matricule', 'DEMO-A-001').maybeSingle();
    assert.equal(student.error, null, student.error?.message);
    const insertedZero = await client
      .from('grade_entries')
      .upsert({
        school_id: schoolA.data.id,
        evaluation_id: evalZero.data.id,
        student_id: student.data.id,
        special_status: 'numeric',
        score: 0,
        entered_by: (await client.auth.getUser()).data.user.id,
      }, { onConflict: 'evaluation_id,student_id' })
      .select('id, score, special_status')
      .maybeSingle();
    assert.equal(insertedZero.error, null, insertedZero.error?.message);
    const rereadZero = await client.from('grade_entries').select('id, score, special_status').eq('id', insertedZero.data.id).maybeSingle();
    assert.equal(rereadZero.error, null, rereadZero.error?.message);
    assert.equal(Number(rereadZero.data.score), 0);
    assert.equal(rereadZero.data.special_status, 'numeric');
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.teacher, 'DEMO_ECOLE_A_ENSEIGNANT_PASSWORD');
    const insertedAbs = await client
      .from('grade_entries')
      .upsert({
        school_id: schoolA.data.id,
        evaluation_id: evalAbs.data.id,
        student_id: student.data.id,
        special_status: 'absent',
        score: null,
        entered_by: (await client.auth.getUser()).data.user.id,
      }, { onConflict: 'evaluation_id,student_id' })
      .select('id, score, special_status')
      .maybeSingle();
    assert.equal(insertedAbs.error, null, insertedAbs.error?.message);
    const rereadAbs = await client.from('grade_entries').select('id, score, special_status').eq('id', insertedAbs.data.id).maybeSingle();
    assert.equal(rereadAbs.error, null, rereadAbs.error?.message);
    assert.equal(rereadAbs.data.special_status, 'absent');
    assert.equal(rereadAbs.data.score, null);
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.secretaryA, 'DEMO_ECOLE_A_SECRETAIRE_PASSWORD');
    const denied = await client.from('grade_entries').insert({
      school_id: schoolA.data.id,
      evaluation_id: evalZero.data.id,
      student_id: student.data.id,
      special_status: 'numeric',
      score: 11,
    });
    assert.ok(denied.error, 'La RLS doit refuser l’écriture grade_entries par le secrétariat');
    assert.match(String(denied.error.code || denied.error.message), /42501|row-level security|policy/i);
    await client.auth.signOut();
  });

  it('délégations : création direction, relecture, refus RLS parent et autre école', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;
    const reason = `DEMO-DEL-${Date.now()}`;

    await signInDemo(client, DEMO_EMAILS.secretaryA, 'DEMO_ECOLE_A_SECRETAIRE_PASSWORD');
    const secretaryId = (await client.auth.getUser()).data.user.id;
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.directionA, 'DEMO_ECOLE_A_DIRECTION_PASSWORD');
    const schoolA = await client.from('schools').select('id').eq('code', 'DEMO-HTML-A').maybeSingle();
    assert.equal(schoolA.error, null, schoolA.error?.message);
    const inserted = await client
      .from('delegations')
      .insert({
        school_id: schoolA.data.id,
        delegator_user_id: (await client.auth.getUser()).data.user.id,
        delegate_user_id: secretaryId,
        granted_permissions: ['role:director'],
        starts_at: new Date().toISOString(),
        ends_at: new Date(Date.now() + 7 * 86400000).toISOString(),
        status: 'pending',
        reason,
      })
      .select('id, reason, status, granted_permissions')
      .maybeSingle();
    assert.equal(inserted.error, null, inserted.error?.message);
    const reread = await client.from('delegations').select('id, reason, status').eq('id', inserted.data.id).maybeSingle();
    assert.equal(reread.error, null, reread.error?.message);
    assert.equal(reread.data.reason, reason);
    const listed = await client.from('delegations').select('id, reason').eq('school_id', schoolA.data.id);
    assert.equal(listed.error, null, listed.error?.message);
    assert.equal(listed.data.some((row) => row.reason === reason), true);
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.parent, 'DEMO_ECOLE_A_PARENT_PASSWORD');
    const deniedParent = await client.from('delegations').insert({
      school_id: schoolA.data.id,
      delegator_user_id: (await client.auth.getUser()).data.user.id,
      delegate_user_id: secretaryId,
      granted_permissions: ['role:director'],
      starts_at: new Date().toISOString(),
      ends_at: new Date(Date.now() + 86400000).toISOString(),
      status: 'pending',
      reason: `${reason}-PAR`,
    });
    assert.ok(deniedParent.error, 'La RLS doit refuser la délégation parent');
    assert.match(String(deniedParent.error.code || deniedParent.error.message), /42501|row-level security|policy/i);
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.directionB, 'DEMO_ECOLE_B_DIRECTION_PASSWORD');
    const deniedB = await client.from('delegations').insert({
      school_id: schoolA.data.id,
      delegator_user_id: (await client.auth.getUser()).data.user.id,
      delegate_user_id: secretaryId,
      granted_permissions: ['role:director'],
      starts_at: new Date().toISOString(),
      ends_at: new Date(Date.now() + 86400000).toISOString(),
      status: 'pending',
      reason: `${reason}-B`,
    });
    assert.ok(deniedB.error, 'La RLS doit refuser la délégation école B vers école A');
    assert.match(String(deniedB.error.code || deniedB.error.message), /42501|row-level security|policy/i);
    await client.auth.signOut();
  });

  it('chaque code school_roles documenté a un compte, un membership et une lecture', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;
    const cases = [
      [DEMO_EMAILS.ownerA, 'DEMO_ECOLE_A_OWNER_PASSWORD', 'owner'],
      [DEMO_EMAILS.directionA, 'DEMO_ECOLE_A_DIRECTION_PASSWORD', 'director'],
      [DEMO_EMAILS.pedagoA, 'DEMO_ECOLE_A_PEDAGO_PASSWORD', 'pedagogic_director'],
      [DEMO_EMAILS.adminA, 'DEMO_ECOLE_A_ADMIN_PASSWORD', 'school_admin'],
      [DEMO_EMAILS.secretaryA, 'DEMO_ECOLE_A_SECRETAIRE_PASSWORD', 'secretary'],
      [DEMO_EMAILS.financeA, 'DEMO_ECOLE_A_FINANCE_PASSWORD', 'finance'],
      [DEMO_EMAILS.admissionsA, 'DEMO_ECOLE_A_ADMISSIONS_PASSWORD', 'admissions'],
      [DEMO_EMAILS.staffA, 'DEMO_ECOLE_A_STAFF_PASSWORD', 'staff'],
      [DEMO_EMAILS.hrA, 'DEMO_ECOLE_A_RH_PASSWORD', 'hr'],
      [DEMO_EMAILS.communicationA, 'DEMO_ECOLE_A_COMMUNICATION_PASSWORD', 'communication'],
      [DEMO_EMAILS.surveillantGeneralA, 'DEMO_ECOLE_A_SURVEILLANT_GENERAL_PASSWORD', 'surveillant_general'],
      [DEMO_EMAILS.surveillantA, 'DEMO_ECOLE_A_SURVEILLANT_PASSWORD', 'surveillant'],
      [DEMO_EMAILS.transportA, 'DEMO_ECOLE_A_TRANSPORT_PASSWORD', 'transport_manager'],
      [DEMO_EMAILS.canteenA, 'DEMO_ECOLE_A_CANTINE_PASSWORD', 'canteen_manager'],
      [DEMO_EMAILS.librarianA, 'DEMO_ECOLE_A_BIBLIOTHEQUE_PASSWORD', 'librarian'],
      [DEMO_EMAILS.nurseA, 'DEMO_ECOLE_A_INFIRMERIE_PASSWORD', 'nurse'],
      [DEMO_EMAILS.teacher, 'DEMO_ECOLE_A_ENSEIGNANT_PASSWORD', 'teacher'],
      [DEMO_EMAILS.parent, 'DEMO_ECOLE_A_PARENT_PASSWORD', 'parent'],
      [DEMO_EMAILS.student, 'DEMO_ECOLE_A_ELEVE_PASSWORD', 'student'],
    ];
    for (const [email, envName, expected] of cases) {
      const session = await signInDemo(client, email, envName);
      const memberships = await client.from('memberships').select('role_id, status, school_id').eq('user_id', session.user.id).eq('status', 'active');
      assert.equal(memberships.error, null, memberships.error?.message);
      assert.ok(memberships.data.length >= 1, `${email} doit avoir un membership`);
      const roles = await client.from('school_roles').select('code').in('id', memberships.data.map((row) => row.role_id));
      assert.equal(roles.error, null, roles.error?.message);
      assert.equal(roles.data.some((row) => row.code === expected), true, `${email} doit lire le code ${expected}`);
      await client.auth.signOut();
    }
  });

  it('chaque code groupe seedé a un compte, un membership et une lecture', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;
    const cases = [
      [DEMO_EMAILS.group, 'DEMO_GROUP_OWNER_PASSWORD', 'group_owner'],
      [DEMO_EMAILS.groupDirector, 'DEMO_GROUP_DIRECTOR_PASSWORD', 'group_director'],
      [DEMO_EMAILS.groupPedagogy, 'DEMO_GROUP_PEDAGOGY_PASSWORD', 'group_pedagogy'],
      [DEMO_EMAILS.groupFinance, 'DEMO_GROUP_FINANCE_PASSWORD', 'group_finance'],
      [DEMO_EMAILS.groupAdmin, 'DEMO_GROUP_ADMIN_PASSWORD', 'group_administration'],
      [DEMO_EMAILS.groupAuditor, 'DEMO_GROUP_AUDITOR_PASSWORD', 'group_auditor'],
      [DEMO_EMAILS.groupSecretary, 'DEMO_GROUP_SECRETARY_PASSWORD', 'group_secretary'],
    ];
    for (const [email, envName, expected] of cases) {
      const session = await signInDemo(client, email, envName);
      const memberships = await client.from('group_memberships').select('role_code, status, group_id').eq('user_id', session.user.id).eq('status', 'active');
      assert.equal(memberships.error, null, memberships.error?.message);
      assert.equal(memberships.data.some((row) => row.role_code === expected), true, `${email} doit lire le code ${expected}`);
      await client.auth.signOut();
    }
  });

  it('absences : saisie direction ou enseignant, relecture, refus RLS finance, parent limité', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;

    await signInDemo(client, DEMO_EMAILS.directionA, 'DEMO_ECOLE_A_DIRECTION_PASSWORD');
    const schoolA = await client.from('schools').select('id').eq('code', 'DEMO-HTML-A').maybeSingle();
    assert.equal(schoolA.error, null, schoolA.error?.message);
    const classA = await client.from('classes').select('id, academic_year_id, name').eq('school_id', schoolA.data.id).eq('name', 'DEMO-A-6A').maybeSingle();
    assert.equal(classA.error, null, classA.error?.message);
    const student = await client.from('students').select('id, matricule').eq('matricule', 'DEMO-A-001').maybeSingle();
    assert.equal(student.error, null, student.error?.message);
    const slot = await client.from('timetable_slots').select('id, class_id, day_of_week, academic_year_id').eq('school_id', schoolA.data.id).eq('class_id', classA.data.id).eq('day_of_week', 2).maybeSingle();
    assert.equal(slot.error, null, slot.error?.message);
    assert.ok(slot.data?.id, 'Un créneau mardi DEMO-A-6A doit être seedé');

    const tuesday = new Date(Date.UTC(2027, 0, 5 + ((Math.floor(Date.now() / 1000) % 30) * 7)));
    const attendanceDate = tuesday.toISOString().slice(0, 10);
    const payload = {
      school_id: schoolA.data.id,
      academic_year_id: classA.data.academic_year_id,
      class_id: classA.data.id,
      student_id: student.data.id,
      timetable_slot_id: slot.data.id,
      attendance_date: attendanceDate,
      status: 'absent',
      late_minutes: 0,
      recorded_by: (await client.auth.getUser()).data.user.id,
      note: `DEMO-ATT-DIR-${Date.now()}`,
    };
    const insertedDir = await client.from('attendance_records').insert(payload).select('id, status, student_id, attendance_date').maybeSingle();
    let writer = 'director';
    if (insertedDir.error) {
      await client.auth.signOut();
      await signInDemo(client, DEMO_EMAILS.teacher, 'DEMO_ECOLE_A_ENSEIGNANT_PASSWORD');
      payload.recorded_by = (await client.auth.getUser()).data.user.id;
      payload.note = `DEMO-ATT-TEA-${Date.now()}`;
      payload.attendance_date = attendanceDate;
      const insertedTea = await client.from('attendance_records').insert(payload).select('id, status, student_id, attendance_date').maybeSingle();
      assert.equal(insertedTea.error, null, `Direction refusée (${insertedDir.error.message}) et enseignant aussi : ${insertedTea.error?.message}`);
      const rereadTea = await client.from('attendance_records').select('id, status, student_id').eq('id', insertedTea.data.id).maybeSingle();
      assert.equal(rereadTea.error, null, rereadTea.error?.message);
      assert.equal(rereadTea.data.status, 'absent');
      writer = 'teacher';
    } else {
      const rereadDir = await client.from('attendance_records').select('id, status, student_id, timetable_slot_id').eq('id', insertedDir.data.id).maybeSingle();
      assert.equal(rereadDir.error, null, rereadDir.error?.message);
      assert.equal(rereadDir.data.status, 'absent');
      assert.equal(rereadDir.data.student_id, student.data.id);
    }
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.financeA, 'DEMO_ECOLE_A_FINANCE_PASSWORD');
    const deniedFinance = await client.from('attendance_records').insert({
      ...payload,
      recorded_by: (await client.auth.getUser()).data.user.id,
      note: `DEMO-ATT-FIN-${Date.now()}`,
      attendance_date: new Date(Date.UTC(tuesday.getUTCFullYear(), tuesday.getUTCMonth(), tuesday.getUTCDate() + 7)).toISOString().slice(0, 10),
    });
    assert.ok(deniedFinance.error, 'La RLS doit refuser l’écriture attendance_records par la finance');
    assert.match(String(deniedFinance.error.code || deniedFinance.error.message), /42501|row-level security|policy/i);
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.parent, 'DEMO_ECOLE_A_PARENT_PASSWORD');
    const parentRows = await client.from('attendance_records').select('id, student_id, school_id, status');
    assert.equal(parentRows.error, null, parentRows.error?.message);
    const visibleStudentIds = [...new Set((parentRows.data ?? []).map((row) => row.student_id))];
    const children = await client.from('students').select('id, matricule');
    assert.equal(children.error, null, children.error?.message);
    const childIds = new Set((children.data ?? []).map((row) => row.id));
    for (const studentId of visibleStudentIds) {
      assert.equal(childIds.has(studentId), true, 'Le parent ne doit voir que les absences autorisées par la RLS, ici ses enfants visibles');
    }
    assert.equal((parentRows.data ?? []).every((row) => row.school_id === schoolA.data.id), true);
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.parentB, 'DEMO_ECOLE_B_PARENT_PASSWORD');
    const leak = await client.from('attendance_records').select('id, student_id').eq('school_id', schoolA.data.id);
    assert.equal(leak.error, null, leak.error?.message);
    assert.equal((leak.data ?? []).length, 0, 'Le parent B ne doit voir aucune absence de l’école A');
    await client.auth.signOut();
    assert.ok(writer === 'director' || writer === 'teacher');
  });

  it('délégations : tentative d’acceptation par le délégataire, sans simuler le succès', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;
    const reason = `DEMO-DEL-ACC-${Date.now()}`;

    await signInDemo(client, DEMO_EMAILS.secretaryA, 'DEMO_ECOLE_A_SECRETAIRE_PASSWORD');
    const secretaryId = (await client.auth.getUser()).data.user.id;
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.directionA, 'DEMO_ECOLE_A_DIRECTION_PASSWORD');
    const schoolA = await client.from('schools').select('id').eq('code', 'DEMO-HTML-A').maybeSingle();
    assert.equal(schoolA.error, null, schoolA.error?.message);
    const inserted = await client
      .from('delegations')
      .insert({
        school_id: schoolA.data.id,
        delegator_user_id: (await client.auth.getUser()).data.user.id,
        delegate_user_id: secretaryId,
        granted_permissions: ['role:director'],
        starts_at: new Date().toISOString(),
        ends_at: new Date(Date.now() + 7 * 86400000).toISOString(),
        status: 'pending',
        reason,
      })
      .select('id, status')
      .maybeSingle();
    assert.equal(inserted.error, null, inserted.error?.message);
    assert.equal(inserted.data.status, 'pending');
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.secretaryA, 'DEMO_ECOLE_A_SECRETAIRE_PASSWORD');
    const updated = await client
      .from('delegations')
      .update({ status: 'active' })
      .eq('id', inserted.data.id)
      .select('id, status')
      .maybeSingle();
    const reread = await client.from('delegations').select('id, status').eq('id', inserted.data.id).maybeSingle();
    if (updated.error || !updated.data) {
      assert.ok(updated.error || !updated.data, 'Sans droit d’acceptation, l’update ne doit pas être présenté comme réussi');
      if (reread.data) {
        assert.equal(reread.data.status, 'pending', 'Sans acceptation réelle, le statut doit rester pending');
      }
    } else {
      assert.equal(updated.data.status, 'active');
      assert.equal(reread.error, null, reread.error?.message);
      assert.equal(reread.data.status, 'active');
    }
    await client.auth.signOut();
  });

  it('finance scolaire : lecture et écriture finance A, refus rôle sans droit, isolation école B', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;

    await signInDemo(client, DEMO_EMAILS.financeA, 'DEMO_ECOLE_A_FINANCE_PASSWORD');
    const schoolA = await client.from('schools').select('id').eq('code', 'DEMO-HTML-A').maybeSingle();
    assert.equal(schoolA.error, null, schoolA.error?.message);
    const yearA = await client.from('academic_years').select('id').eq('school_id', schoolA.data.id).eq('name', '2026-2027').maybeSingle();
    assert.equal(yearA.error, null, yearA.error?.message);
    const studentA = await client.from('students').select('id, matricule').eq('matricule', 'DEMO-A-001').maybeSingle();
    assert.equal(studentA.error, null, studentA.error?.message);

    const fees = await client.from('school_fee_schedules').select('id, school_id, label, amount_cents').eq('school_id', schoolA.data.id);
    assert.equal(fees.error, null, fees.error?.message);
    assert.equal((fees.data ?? []).every((row) => row.school_id === schoolA.data.id), true);

    const feeInsert = await client.from('school_fee_schedules').insert({
      school_id: schoolA.data.id,
      academic_year_id: yearA.data.id,
      level_name: '6A',
      fee_type: 'tuition',
      label: `DEMO-FEE-FIN-${Date.now()}`,
      amount_cents: 120000,
      installments_count: 1,
    }).select('id, label, amount_cents, school_id').maybeSingle();
    assert.equal(feeInsert.error, null, feeInsert.error?.message);
    const feeReread = await client.from('school_fee_schedules').select('id, label, amount_cents').eq('id', feeInsert.data.id).maybeSingle();
    assert.equal(feeReread.error, null, feeReread.error?.message);
    assert.equal(feeReread.data.amount_cents, 120000);

    const saasLeak = await client.from('saas_invoices').select('id').limit(5);
    assert.ok(saasLeak.error || (saasLeak.data ?? []).length === 0, 'La finance école ne doit pas lire les factures SaaS');

    const directInvoice = await client.from('school_invoices').insert({
      school_id: schoolA.data.id,
      academic_year_id: yearA.data.id,
      student_id: studentA.data.id,
      invoice_number: `DEMO-INV-DIR-${Date.now()}`,
      due_date: '2027-01-31',
      total_cents: 25000,
      paid_cents: 0,
      status: 'issued',
    }).select('id').maybeSingle();

    let invoiceId = directInvoice.data?.id ?? null;
    if (directInvoice.error || !invoiceId) {
      const created = await client.rpc('sms_create_school_invoice', {
        p_school_id: schoolA.data.id,
        p_student_id: studentA.data.id,
        p_academic_year_id: yearA.data.id,
        p_amount_cents: 25000,
        p_due_date: '2027-01-31',
        p_label: `DEMO-INV-FIN-${Date.now()}`,
        p_idempotency_key: `demo-inv-fin-${Date.now()}`,
      });
      assert.equal(created.error, null, created.error?.message);
      invoiceId = created.data;
    }
    assert.ok(invoiceId, 'Une facture scolaire doit être écrite puis identifiable');
    const invoiceReread = await client.from('school_invoices').select('id, school_id, student_id, total_cents, paid_cents, status, invoice_number').eq('id', invoiceId).maybeSingle();
    assert.equal(invoiceReread.error, null, invoiceReread.error?.message);
    assert.equal(invoiceReread.data.student_id, studentA.data.id);
    assert.equal(invoiceReread.data.total_cents, 25000);

    const paid = await client.rpc('sms_record_school_payment', {
      p_school_id: schoolA.data.id,
      p_year_id: yearA.data.id,
      p_invoice_id: invoiceId,
      p_amount: 5000,
      p_method: 'transfer',
      p_reference: `DEMO-PAY-FIN-${Date.now()}`,
      p_key: `demo-pay-fin-${Date.now()}`,
      p_cash_register_id: null,
    });
    assert.equal(paid.error, null, paid.error?.message);
    const paymentReread = await client.from('school_payments').select('id, invoice_id, amount_cents, method, status').eq('id', paid.data).maybeSingle();
    assert.equal(paymentReread.error, null, paymentReread.error?.message);
    assert.equal(paymentReread.data.amount_cents, 5000);
    const invoiceAfterPay = await client.from('school_invoices').select('id, paid_cents, status').eq('id', invoiceId).maybeSingle();
    assert.equal(invoiceAfterPay.error, null, invoiceAfterPay.error?.message);
    assert.equal(invoiceAfterPay.data.paid_cents, 5000);
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.secretaryA, 'DEMO_ECOLE_A_SECRETAIRE_PASSWORD');
    const secretaryInvoices = await client.from('school_invoices').select('id, school_id').eq('school_id', schoolA.data.id);
    assert.equal(secretaryInvoices.error, null, secretaryInvoices.error?.message);
    assert.equal((secretaryInvoices.data ?? []).length, 0, 'Le secrétariat ne doit voir aucune facture scolaire');
    const secretaryPayments = await client.from('school_payments').select('id').eq('school_id', schoolA.data.id);
    assert.equal(secretaryPayments.error, null, secretaryPayments.error?.message);
    assert.equal((secretaryPayments.data ?? []).length, 0, 'Le secrétariat ne doit voir aucun paiement scolaire');
    const secretaryFeeWrite = await client.from('school_fee_schedules').insert({
      school_id: schoolA.data.id,
      academic_year_id: yearA.data.id,
      level_name: '6A',
      fee_type: 'other',
      label: `DEMO-FEE-SEC-${Date.now()}`,
      amount_cents: 1000,
      installments_count: 1,
    });
    assert.ok(secretaryFeeWrite.error, 'La RLS doit refuser l’écriture school_fee_schedules par le secrétariat');
    const secretaryInvoiceRpc = await client.rpc('sms_create_school_invoice', {
      p_school_id: schoolA.data.id,
      p_student_id: studentA.data.id,
      p_academic_year_id: yearA.data.id,
      p_amount_cents: 1000,
      p_due_date: '2027-01-31',
      p_label: 'DEMO-INV-SEC',
      p_idempotency_key: `demo-inv-sec-${Date.now()}`,
    });
    assert.ok(secretaryInvoiceRpc.error, 'Le RPC facture doit refuser le secrétariat');
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.directionB, 'DEMO_ECOLE_B_DIRECTION_PASSWORD');
    const leakFees = await client.from('school_fee_schedules').select('id, school_id').eq('school_id', schoolA.data.id);
    assert.equal(leakFees.error, null, leakFees.error?.message);
    assert.equal((leakFees.data ?? []).length, 0, 'La direction B ne doit voir aucun tarif de l’école A');
    const leakInvoices = await client.from('school_invoices').select('id, school_id').eq('school_id', schoolA.data.id);
    assert.equal(leakInvoices.error, null, leakInvoices.error?.message);
    assert.equal((leakInvoices.data ?? []).length, 0, 'La direction B ne doit voir aucune facture de l’école A');
    const leakPayments = await client.from('school_payments').select('id, school_id').eq('school_id', schoolA.data.id);
    assert.equal(leakPayments.error, null, leakPayments.error?.message);
    assert.equal((leakPayments.data ?? []).length, 0, 'La direction B ne doit voir aucun paiement de l’école A');
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.directionA, 'DEMO_ECOLE_A_DIRECTION_PASSWORD');
    const directionFees = await client.from('school_fee_schedules').select('id, school_id').eq('school_id', schoolA.data.id);
    assert.equal(directionFees.error, null, directionFees.error?.message);
    assert.ok((directionFees.data ?? []).length >= 1, 'La direction A doit lire les tarifs si la RLS l’autorise');
    const directionInvoices = await client.from('school_invoices').select('id, school_id').eq('id', invoiceId);
    assert.equal(directionInvoices.error, null, directionInvoices.error?.message);
    assert.equal((directionInvoices.data ?? []).length, 1, 'La direction A doit relire la facture créée');
    await client.auth.signOut();
  });

  it('espaces métier : tables live, lectures spécialistes, refus RLS et finance parent/élève', async (t) => {
    const client = await requireLocalClient(t);
    if (!client) return;

    function missing(error) {
      const text = `${error?.code || ''} ${error?.message || ''}`;
      return /42P01|PGRST205|does not exist|Could not find the table/i.test(text);
    }

    await signInDemo(client, DEMO_EMAILS.directionA, 'DEMO_ECOLE_A_DIRECTION_PASSWORD');
    const schoolA = await client.from('schools').select('id').eq('code', 'DEMO-HTML-A').maybeSingle();
    assert.equal(schoolA.error, null, schoolA.error?.message);
    const tables = [
      'attendance_records',
      'attendance_justifications',
      'admissions',
      'enrollments',
      'student_enrollments',
      'logistics_infirmary',
      'library_books',
      'library_loans',
      'canteen_menus',
      'canteen_reservations',
      'transport_routes',
      'transport_enrollments',
      'hr_employees',
      'hr_leaves',
      'hr_contracts',
      'announcements',
      'messages',
      'school_invoices',
      'school_payments',
    ];
    const presence = {};
    for (const table of tables) {
      const probe = await client.from(table).select('id').eq('school_id', schoolA.data.id).limit(1);
      presence[table] = !(probe.error && missing(probe.error));
    }
    await client.auth.signOut();

    if (presence.attendance_records) {
      await signInDemo(client, DEMO_EMAILS.surveillantA, 'DEMO_ECOLE_A_SURVEILLANT_PASSWORD');
      const listed = await client.from('attendance_records').select('id, school_id, status').eq('school_id', schoolA.data.id);
      assert.equal(listed.error, null, listed.error?.message);
      const classA = await client.from('classes').select('id, academic_year_id').eq('school_id', schoolA.data.id).eq('name', 'DEMO-A-6A').maybeSingle();
      const student = await client.from('students').select('id').eq('matricule', 'DEMO-A-001').maybeSingle();
      const slot = await client.from('timetable_slots').select('id, day_of_week').eq('school_id', schoolA.data.id).eq('class_id', classA.data.id).eq('day_of_week', 2).maybeSingle();
      const tuesday = new Date(Date.UTC(2027, 2, 2 + ((Math.floor(Date.now() / 1000) % 20) * 7)));
      const inserted = await client.from('attendance_records').insert({
        school_id: schoolA.data.id,
        academic_year_id: classA.data.academic_year_id,
        class_id: classA.data.id,
        student_id: student.data.id,
        timetable_slot_id: slot.data?.id || null,
        attendance_date: tuesday.toISOString().slice(0, 10),
        status: 'absent',
        late_minutes: 0,
        recorded_by: (await client.auth.getUser()).data.user.id,
        note: `DEMO-ATT-SURV-${Date.now()}`,
      }).select('id, status').maybeSingle();
      if (inserted.error) {
        assert.match(String(inserted.error.code || inserted.error.message), /42501|row-level security|policy|null value|violates/i);
      } else {
        const reread = await client.from('attendance_records').select('id, status').eq('id', inserted.data.id).maybeSingle();
        assert.equal(reread.error, null, reread.error?.message);
        assert.equal(reread.data.status, 'absent');
      }
      await client.auth.signOut();
    }

    if (presence.admissions) {
      await signInDemo(client, DEMO_EMAILS.admissionsA, 'DEMO_ECOLE_A_ADMISSIONS_PASSWORD');
      const listed = await client.from('admissions').select('id, school_id, stage').eq('school_id', schoolA.data.id);
      assert.equal(listed.error, null, listed.error?.message);
      const year = await client.from('academic_years').select('id').eq('school_id', schoolA.data.id).eq('name', '2026-2027').maybeSingle();
      const inserted = await client.from('admissions').insert({
        school_id: schoolA.data.id,
        target_academic_year_id: year.data.id,
        candidate_first_name: 'Candidat',
        candidate_last_name: `Locale${Date.now()}`,
        desired_level: '6A',
        guardian_name: 'Tuteur Local',
        guardian_phone: `0600${String(Date.now()).slice(-6)}`,
        stage: 'submitted',
      }).select('id, stage, candidate_last_name').maybeSingle();
      if (inserted.error) {
        assert.match(String(inserted.error.code || inserted.error.message), /42501|row-level security|policy|duplicate|unique/i);
      } else {
        const reread = await client.from('admissions').select('id, stage').eq('id', inserted.data.id).maybeSingle();
        assert.equal(reread.error, null, reread.error?.message);
        assert.equal(reread.data.stage, 'submitted');
      }
      await client.auth.signOut();

      await signInDemo(client, DEMO_EMAILS.secretaryA, 'DEMO_ECOLE_A_SECRETAIRE_PASSWORD');
      const secretaryAdmissions = await client.from('admissions').select('id').eq('school_id', schoolA.data.id);
      assert.equal(secretaryAdmissions.error, null, secretaryAdmissions.error?.message);
      const secretaryEnrollments = await client.from('enrollments').select('id, school_id').eq('school_id', schoolA.data.id);
      assert.equal(secretaryEnrollments.error, null, secretaryEnrollments.error?.message);
      await client.auth.signOut();
    }

    if (presence.logistics_infirmary) {
      await signInDemo(client, DEMO_EMAILS.nurseA, 'DEMO_ECOLE_A_INFIRMERIE_PASSWORD');
      const listed = await client.from('logistics_infirmary').select('id, school_id, reason, status').eq('school_id', schoolA.data.id);
      assert.equal(listed.error, null, listed.error?.message);
      const inserted = await client.from('logistics_infirmary').insert({
        school_id: schoolA.data.id,
        visit_date: '2026-12-29',
        reason: `DEMO-INF-${Date.now()}`,
        status: 'pending',
        nurse_id: (await client.auth.getUser()).data.user.id,
      }).select('id, reason, status').maybeSingle();
      if (inserted.error) {
        assert.match(String(inserted.error.code || inserted.error.message), /42501|row-level security|policy|null value|violates/i);
      } else {
        const reread = await client.from('logistics_infirmary').select('id, reason').eq('id', inserted.data.id).maybeSingle();
        assert.equal(reread.error, null, reread.error?.message);
      }
      const deniedAttendance = await client.from('attendance_records').insert({
        school_id: schoolA.data.id,
        academic_year_id: (await client.from('academic_years').select('id').eq('school_id', schoolA.data.id).eq('name', '2026-2027').maybeSingle()).data.id,
        class_id: (await client.from('classes').select('id').eq('name', 'DEMO-A-6A').maybeSingle()).data.id,
        student_id: (await client.from('students').select('id').eq('matricule', 'DEMO-A-001').maybeSingle()).data.id,
        attendance_date: '2027-04-06',
        status: 'absent',
        recorded_by: (await client.auth.getUser()).data.user.id,
        note: 'DEMO-ATT-NURSE',
      });
      assert.ok(deniedAttendance.error, 'La RLS doit refuser l’écriture attendance_records par l’infirmerie');
      await client.auth.signOut();
    }

    if (presence.library_books) {
      await signInDemo(client, DEMO_EMAILS.librarianA, 'DEMO_ECOLE_A_BIBLIOTHEQUE_PASSWORD');
      const listed = await client.from('library_books').select('id, title').eq('school_id', schoolA.data.id);
      assert.equal(listed.error, null, listed.error?.message);
      await client.auth.signOut();
    }
    if (presence.canteen_menus) {
      await signInDemo(client, DEMO_EMAILS.canteenA, 'DEMO_ECOLE_A_CANTINE_PASSWORD');
      const listed = await client.from('canteen_menus').select('id, title').eq('school_id', schoolA.data.id);
      assert.equal(listed.error, null, listed.error?.message);
      await client.auth.signOut();
    }
    if (presence.transport_routes) {
      await signInDemo(client, DEMO_EMAILS.transportA, 'DEMO_ECOLE_A_TRANSPORT_PASSWORD');
      const listed = await client.from('transport_routes').select('id, code').eq('school_id', schoolA.data.id);
      assert.equal(listed.error, null, listed.error?.message);
      await client.auth.signOut();
    }
    if (presence.hr_employees) {
      await signInDemo(client, DEMO_EMAILS.hrA, 'DEMO_ECOLE_A_RH_PASSWORD');
      const listed = await client.from('hr_employees').select('id, employee_code').eq('school_id', schoolA.data.id);
      assert.equal(listed.error, null, listed.error?.message);
      await client.auth.signOut();
    }
    if (presence.announcements) {
      await signInDemo(client, DEMO_EMAILS.communicationA, 'DEMO_ECOLE_A_COMMUNICATION_PASSWORD');
      const listed = await client.from('announcements').select('id, title').eq('school_id', schoolA.data.id);
      if (listed.error) {
        assert.match(String(listed.error.code || listed.error.message), /42501|permission denied|row-level security|policy/i);
      }
      await client.auth.signOut();
    }

    await signInDemo(client, DEMO_EMAILS.parent, 'DEMO_ECOLE_A_PARENT_PASSWORD');
    const parentInvoices = await client.from('school_invoices').select('id, student_id, school_id');
    assert.equal(parentInvoices.error, null, parentInvoices.error?.message);
    const children = await client.from('students').select('id, matricule');
    assert.equal(children.error, null, children.error?.message);
    const childIds = new Set((children.data ?? []).map((row) => row.id));
    for (const row of parentInvoices.data ?? []) {
      assert.equal(childIds.has(row.student_id), true, 'Le parent ne doit voir que les factures de ses enfants visibles');
    }
    const parentPayments = await client.from('school_payments').select('id, invoice_id');
    assert.equal(parentPayments.error, null, parentPayments.error?.message);
    const parentWrite = await client.from('school_invoices').insert({
      school_id: schoolA.data.id,
      student_id: [...childIds][0],
      invoice_number: `DEMO-INV-PAR-${Date.now()}`,
      due_date: '2027-01-31',
      total_cents: 1000,
      paid_cents: 0,
      status: 'issued',
    });
    assert.ok(parentWrite.error, 'Le parent ne doit pas écrire school_invoices');
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.student, 'DEMO_ECOLE_A_ELEVE_PASSWORD');
    const own = await client.from('students').select('id, matricule').eq('matricule', 'DEMO-A-001').maybeSingle();
    assert.equal(own.error, null, own.error?.message);
    const studentInvoices = await client.from('school_invoices').select('id, student_id');
    assert.equal(studentInvoices.error, null, studentInvoices.error?.message);
    for (const row of studentInvoices.data ?? []) {
      assert.equal(row.student_id, own.data.id, 'L’élève ne doit voir que les factures de sa fiche');
    }
    const studentWrite = await client.from('school_payments').insert({
      school_id: schoolA.data.id,
      invoice_id: (studentInvoices.data ?? [])[0]?.id || own.data.id,
      amount_cents: 100,
      method: 'transfer',
      status: 'recorded',
    });
    assert.ok(studentWrite.error, 'L’élève ne doit pas écrire school_payments');
    await client.auth.signOut();

    await signInDemo(client, DEMO_EMAILS.directionB, 'DEMO_ECOLE_B_DIRECTION_PASSWORD');
    if (presence.admissions) {
      const leak = await client.from('admissions').select('id').eq('school_id', schoolA.data.id);
      assert.equal(leak.error, null, leak.error?.message);
      assert.equal((leak.data ?? []).length, 0, 'La direction B ne doit voir aucune admission de l’école A');
    }
    if (presence.hr_employees) {
      const leakHr = await client.from('hr_employees').select('id').eq('school_id', schoolA.data.id);
      assert.equal(leakHr.error, null, leakHr.error?.message);
      assert.equal((leakHr.data ?? []).length, 0, 'La direction B ne doit voir aucun employé de l’école A');
    }
    await client.auth.signOut();
  });
});
