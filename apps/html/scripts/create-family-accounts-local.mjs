#!/usr/bin/env node
/**
 * Crée des comptes Auth famille locaux pour un élève déjà converti.
 * Refuse tout hôte distant. Mots de passe uniquement dans family-passwords.local.env.
 * Les memberships et les liens students restent faits ensuite sous session RLS.
 */
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PASSWORDS_PATH = join(ROOT, 'family-passwords.local.env');
const LOCAL_URL = 'http://127.0.0.1:54321';
const DSN = process.env.SMS_HTML_LOCAL_DSN || 'postgresql://postgres:postgres@127.0.0.1:54322/postgres';

function fail(message) {
  console.error(message);
  process.exit(1);
}

function parseEnv(text) {
  const out = {};
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf('=');
    if (idx < 1) continue;
    let value = trimmed.slice(idx + 1);
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    out[trimmed.slice(0, idx)] = value;
  }
  return out;
}

function generatePassword() {
  return `Loc-${randomBytes(9).toString('base64url')}-Aa1`;
}

function readServiceRole() {
  if (process.env.SMS_HTML_SERVICE_ROLE_KEY) return process.env.SMS_HTML_SERVICE_ROLE_KEY;
  const status = spawnSync('supabase', ['status', '-o', 'env'], {
    cwd: process.env.SMS_HTML_FACTORY_DIR || '/tmp/sms-html-factory',
    encoding: 'utf8',
  });
  if (status.status !== 0) fail('Impossible de lire supabase status local.');
  const parsed = parseEnv(status.stdout.replace(/^export /gm, ''));
  if (!parsed.SERVICE_ROLE_KEY) fail('SERVICE_ROLE_KEY locale introuvable.');
  return parsed.SERVICE_ROLE_KEY;
}

async function upsertAuthUser(serviceRole, email, password) {
  const headers = {
    apikey: serviceRole,
    Authorization: `Bearer ${serviceRole}`,
    'Content-Type': 'application/json',
  };
  const listed = await fetch(`${LOCAL_URL}/auth/v1/admin/users?page=1&per_page=200`, { headers });
  if (!listed.ok) fail(`Liste Auth admin HTTP ${listed.status}`);
  const payload = await listed.json();
  const users = payload.users || payload || [];
  const existing = users.find((user) => String(user.email || '').toLowerCase() === email);
  if (existing) {
    const updated = await fetch(`${LOCAL_URL}/auth/v1/admin/users/${existing.id}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify({ password, email_confirm: true }),
    });
    if (!updated.ok) fail(`Mise à jour Auth ${email} HTTP ${updated.status}`);
    return existing.id;
  }
  const created = await fetch(`${LOCAL_URL}/auth/v1/admin/users`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ email, password, email_confirm: true }),
  });
  if (!created.ok) fail(`Création Auth ${email} HTTP ${created.status} ${await created.text()}`);
  const user = await created.json();
  return user.id;
}

if (!DSN.includes('127.0.0.1') && !DSN.includes('localhost')) fail('DSN locale uniquement.');

const stamp = process.env.SMS_HTML_FAMILY_STAMP || String(Date.now());
const parentEmail = `demo.admission.parent.${stamp}@sms-html.local`;
const studentEmail = `demo.admission.eleve.${stamp}@sms-html.local`;
const passwords = existsSync(PASSWORDS_PATH) ? parseEnv(readFileSync(PASSWORDS_PATH, 'utf8')) : {};
passwords.FAMILY_PARENT_EMAIL = parentEmail;
passwords.FAMILY_STUDENT_EMAIL = studentEmail;
passwords.FAMILY_PARENT_PASSWORD = passwords.FAMILY_PARENT_PASSWORD || generatePassword();
passwords.FAMILY_STUDENT_PASSWORD = passwords.FAMILY_STUDENT_PASSWORD || generatePassword();
passwords.FAMILY_STAMP = stamp;

const health = await fetch(`${LOCAL_URL}/auth/v1/health`);
if (!health.ok) fail(`Auth locale HTTP ${health.status}`);

const serviceRole = readServiceRole();
const parentId = await upsertAuthUser(serviceRole, parentEmail, passwords.FAMILY_PARENT_PASSWORD);
const studentId = await upsertAuthUser(serviceRole, studentEmail, passwords.FAMILY_STUDENT_PASSWORD);

const sql = `
INSERT INTO public.profiles (id, role, first_name, last_name, email, full_name, school_id)
SELECT '${parentId}'::uuid, 'parent'::public.user_role, 'ParentAdmission', 'Famille', '${parentEmail}', 'Démo HTML admission.parent.${stamp}', s.id
FROM public.schools s WHERE s.code = 'DEMO-HTML-A'
ON CONFLICT (id) DO UPDATE SET email = EXCLUDED.email, full_name = EXCLUDED.full_name, school_id = EXCLUDED.school_id;
INSERT INTO public.profiles (id, role, first_name, last_name, email, full_name, school_id)
SELECT '${studentId}'::uuid, 'student'::public.user_role, 'EleveAdmission', 'Famille', '${studentEmail}', 'Démo HTML admission.eleve.${stamp}', s.id
FROM public.schools s WHERE s.code = 'DEMO-HTML-A'
ON CONFLICT (id) DO UPDATE SET email = EXCLUDED.email, full_name = EXCLUDED.full_name, school_id = EXCLUDED.school_id;
`;
const applied = spawnSync('psql', [DSN, '-X', '-v', 'ON_ERROR_STOP=1', '-c', sql], { encoding: 'utf8' });
if (applied.status !== 0) fail(`Profils famille locaux en échec :\n${applied.stderr || applied.stdout}`);

writeFileSync(
  PASSWORDS_PATH,
  [
    '# Mots de passe famille admission locale. Ne pas committer.',
    `FAMILY_STAMP=${stamp}`,
    `FAMILY_PARENT_EMAIL=${parentEmail}`,
    `FAMILY_STUDENT_EMAIL=${studentEmail}`,
    `FAMILY_PARENT_PASSWORD=${passwords.FAMILY_PARENT_PASSWORD}`,
    `FAMILY_STUDENT_PASSWORD=${passwords.FAMILY_STUDENT_PASSWORD}`,
    `FAMILY_PARENT_USER_ID=${parentId}`,
    `FAMILY_STUDENT_USER_ID=${studentId}`,
    '',
  ].join('\n'),
  { mode: 0o600 },
);

console.log(`Auth famille local prêt : ${parentEmail} ${parentId}`);
console.log(`Auth famille local prêt : ${studentEmail} ${studentId}`);
console.log('Mots de passe uniquement dans family-passwords.local.env.');
