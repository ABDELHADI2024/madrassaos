import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createClient } from '@supabase/supabase-js';
import { validateLocalConfig } from '../js/config-guard.js';
import { probeLocalStack, readLocalConfigIfPresent } from './helpers.mjs';

const LOCAL_URL = 'http://127.0.0.1:54321';

describe('intégration Supabase local', () => {
  it('sonde la stack locale et refuse un succès simulé si elle est absente', async (t) => {
    const probe = await probeLocalStack(LOCAL_URL);
    if (!probe.reachable) {
      t.skip(`Supabase local injoignable sur ${LOCAL_URL} : ${probe.error || 'connexion refusée'}`);
      return;
    }
    assert.equal(probe.reachable, true);
  });

  it('connexion Auth réelle, lecture memberships, refus sans identifiants valides', async (t) => {
    const probe = await probeLocalStack(LOCAL_URL);
    const local = readLocalConfigIfPresent();
    if (!probe.reachable) {
      t.skip(`Intégration non exécutée : stack locale absente (${LOCAL_URL}).`);
      return;
    }
    if (!local) {
      t.skip('Intégration non exécutée : config.local.js absent.');
      return;
    }
    const validated = validateLocalConfig(local);
    if (!validated.ok) {
      t.skip(`Intégration non exécutée : ${validated.error}`);
      return;
    }

    const client = createClient(validated.url, validated.anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const failed = await client.auth.signInWithPassword({
      email: 'socle-inexistant@invalid.local',
      password: 'definitely-wrong-password',
    });
    assert.ok(failed.error, 'Un mot de passe invalide doit produire une erreur Auth réelle');
    assert.equal(failed.data.session, null);

    const email = process.env.SMS_HTML_TEST_EMAIL || `socle-${Date.now()}@invalid.local`;
    const password = process.env.SMS_HTML_TEST_PASSWORD || `LocalOnly-${Date.now()}-Aa1`;
    if (!process.env.SMS_HTML_TEST_EMAIL) {
      const signedUp = await client.auth.signUp({ email, password });
      assert.equal(signedUp.error, null, signedUp.error?.message);
      assert.ok(signedUp.data.session, 'L’inscription locale doit retourner une session réelle');
      await client.auth.signOut();
    }

    const signed = await client.auth.signInWithPassword({ email, password });
    assert.equal(signed.error, null, signed.error?.message);
    assert.ok(signed.data.session, 'La connexion réelle doit retourner une session');

    const userId = signed.data.user.id;
    const memberships = await client.from('memberships').select('id, school_id, role_id, status').eq('user_id', userId);
    assert.equal(memberships.error, null, memberships.error?.message);
    assert.equal(Array.isArray(memberships.data), true);

    const roleIds = [...new Set((memberships.data ?? []).map((row) => row.role_id))];
    if (roleIds.length > 0) {
      const roles = await client.from('school_roles').select('id, code, school_id').in('id', roleIds);
      assert.equal(roles.error, null, roles.error?.message);
    }

    const admin = await client.rpc('is_platform_admin');
    assert.equal(admin.error, null, admin.error?.message);

    const signedOut = await client.auth.signOut();
    assert.equal(signedOut.error, null, signedOut.error?.message);
  });

  it('lecture students : erreur réelle ou lignes réelles, jamais un jeu inventé', async (t) => {
    const probe = await probeLocalStack(LOCAL_URL);
    const local = readLocalConfigIfPresent();
    if (!probe.reachable) {
      t.skip(`Intégration non exécutée : stack locale absente (${LOCAL_URL}).`);
      return;
    }
    if (!local) {
      t.skip('Intégration non exécutée : config.local.js absent.');
      return;
    }
    const validated = validateLocalConfig(local);
    if (!validated.ok) {
      t.skip(`Intégration non exécutée : ${validated.error}`);
      return;
    }

    const client = createClient(validated.url, validated.anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const anonymous = await client.from('students').select('id').limit(1);
    if (anonymous.error) {
      assert.ok(anonymous.error.message, 'L’erreur RLS/Auth doit être réelle');
    } else {
      assert.equal(Array.isArray(anonymous.data), true);
    }
  });
});
