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

function requireLocalClient(t) {
  return (async () => {
    const probe = await probeLocalStack(LOCAL_URL);
    const local = readLocalConfigIfPresent();
    if (!probe.reachable) {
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
      t.skip(`Supabase local injoignable sur ${LOCAL_URL} : ${probe.error || 'connexion refusée'}`);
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
});
