#!/usr/bin/env node
/**
 * Seed LOCAL de démonstration. Refuse tout hôte distant.
 * Les mots de passe restent dans demo-passwords.local.env (non versionné).
 */
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PASSWORDS_PATH = join(ROOT, 'demo-passwords.local.env');
const NOTES_PATH = join(ROOT, 'demo-test-notes.local.md');
const SQL_PATH = join(ROOT, 'seed/demo-local.sql');
const LOCAL_URL = 'http://127.0.0.1:54321';
const DSN = process.env.SMS_HTML_LOCAL_DSN || 'postgresql://postgres:postgres@127.0.0.1:54322/postgres';

const ACCOUNTS = [
  { email: 'demo.platform@sms-html.local', env: 'DEMO_PLATFORM_PASSWORD' },
  { email: 'demo.group.owner@sms-html.local', env: 'DEMO_GROUP_OWNER_PASSWORD' },
  { email: 'demo.ecole-a.direction@sms-html.local', env: 'DEMO_ECOLE_A_DIRECTION_PASSWORD' },
  { email: 'demo.ecole-a.secretaire@sms-html.local', env: 'DEMO_ECOLE_A_SECRETAIRE_PASSWORD' },
  { email: 'demo.ecole-a.cumul@sms-html.local', env: 'DEMO_ECOLE_A_CUMUL_PASSWORD' },
  { email: 'demo.ecole-a.parent@sms-html.local', env: 'DEMO_ECOLE_A_PARENT_PASSWORD' },
  { email: 'demo.ecole-a.eleve@sms-html.local', env: 'DEMO_ECOLE_A_ELEVE_PASSWORD' },
  { email: 'demo.ecole-a.enseignant@sms-html.local', env: 'DEMO_ECOLE_A_ENSEIGNANT_PASSWORD' },
  { email: 'demo.ecole-a.owner@sms-html.local', env: 'DEMO_ECOLE_A_OWNER_PASSWORD' },
  { email: 'demo.ecole-a.pedago@sms-html.local', env: 'DEMO_ECOLE_A_PEDAGO_PASSWORD' },
  { email: 'demo.ecole-a.admin@sms-html.local', env: 'DEMO_ECOLE_A_ADMIN_PASSWORD' },
  { email: 'demo.ecole-a.finance@sms-html.local', env: 'DEMO_ECOLE_A_FINANCE_PASSWORD' },
  { email: 'demo.ecole-a.admissions@sms-html.local', env: 'DEMO_ECOLE_A_ADMISSIONS_PASSWORD' },
  { email: 'demo.ecole-a.staff@sms-html.local', env: 'DEMO_ECOLE_A_STAFF_PASSWORD' },
  { email: 'demo.ecole-a.rh@sms-html.local', env: 'DEMO_ECOLE_A_RH_PASSWORD' },
  { email: 'demo.ecole-a.communication@sms-html.local', env: 'DEMO_ECOLE_A_COMMUNICATION_PASSWORD' },
  { email: 'demo.ecole-a.surveillant.general@sms-html.local', env: 'DEMO_ECOLE_A_SURVEILLANT_GENERAL_PASSWORD' },
  { email: 'demo.ecole-a.surveillant@sms-html.local', env: 'DEMO_ECOLE_A_SURVEILLANT_PASSWORD' },
  { email: 'demo.ecole-a.transport@sms-html.local', env: 'DEMO_ECOLE_A_TRANSPORT_PASSWORD' },
  { email: 'demo.ecole-a.cantine@sms-html.local', env: 'DEMO_ECOLE_A_CANTINE_PASSWORD' },
  { email: 'demo.ecole-a.bibliotheque@sms-html.local', env: 'DEMO_ECOLE_A_BIBLIOTHEQUE_PASSWORD' },
  { email: 'demo.ecole-a.infirmerie@sms-html.local', env: 'DEMO_ECOLE_A_INFIRMERIE_PASSWORD' },
  { email: 'demo.group.director@sms-html.local', env: 'DEMO_GROUP_DIRECTOR_PASSWORD' },
  { email: 'demo.group.pedagogy@sms-html.local', env: 'DEMO_GROUP_PEDAGOGY_PASSWORD' },
  { email: 'demo.group.finance@sms-html.local', env: 'DEMO_GROUP_FINANCE_PASSWORD' },
  { email: 'demo.group.admin@sms-html.local', env: 'DEMO_GROUP_ADMIN_PASSWORD' },
  { email: 'demo.group.auditor@sms-html.local', env: 'DEMO_GROUP_AUDITOR_PASSWORD' },
  { email: 'demo.group.secretary@sms-html.local', env: 'DEMO_GROUP_SECRETARY_PASSWORD' },
  { email: 'demo.ecole-b.direction@sms-html.local', env: 'DEMO_ECOLE_B_DIRECTION_PASSWORD' },
  { email: 'demo.ecole-b.parent@sms-html.local', env: 'DEMO_ECOLE_B_PARENT_PASSWORD' },
  { email: 'demo.ecole-b.eleve@sms-html.local', env: 'DEMO_ECOLE_B_ELEVE_PASSWORD' },
  { email: 'demo.ecole-b.enseignant@sms-html.local', env: 'DEMO_ECOLE_B_ENSEIGNANT_PASSWORD' },
  { email: 'demo.sans-appartenance@sms-html.local', env: 'DEMO_SANS_APPARTENANCE_PASSWORD' },
];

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

function ensurePasswordFile() {
  if (existsSync(PASSWORDS_PATH)) {
    const parsed = parseEnv(readFileSync(PASSWORDS_PATH, 'utf8'));
    const lines = readFileSync(PASSWORDS_PATH, 'utf8').replace(/\s*$/, '').split(/\r?\n/);
    let changed = false;
    for (const account of ACCOUNTS) {
      if (!parsed[account.env] || parsed[account.env].length < 10) {
        parsed[account.env] = generatePassword();
        lines.push(`${account.env}=${parsed[account.env]}`);
        changed = true;
      }
    }
    if (changed) writeFileSync(PASSWORDS_PATH, `${lines.join('\n')}\n`, { mode: 0o600 });
    return parsed;
  }
  const parsed = {};
  const lines = [
    '# Mots de passe de démonstration locale. Ne pas committer.',
    '# Fichier ignoré par Git. Hors production.',
  ];
  for (const account of ACCOUNTS) {
    parsed[account.env] = generatePassword();
    lines.push(`${account.env}=${parsed[account.env]}`);
  }
  writeFileSync(PASSWORDS_PATH, `${lines.join('\n')}\n`, { mode: 0o600 });
  return parsed;
}

function writeLocalNotes(passwords) {
  const lines = [
    '# Notes de test locales — seed démo HTML',
    '',
    'Fichier non versionné. Ne pas copier dans Git, ni dans un rapport distant.',
    'Cible : http://127.0.0.1:54321 uniquement.',
    '',
    '| E-mail | Mot de passe local |',
    '|---|---|',
  ];
  for (const account of ACCOUNTS) {
    lines.push(`| \`${account.email}\` | \`${passwords[account.env]}\` |`);
  }
  lines.push('');
  writeFileSync(NOTES_PATH, `${lines.join('\n')}\n`, { mode: 0o600 });
}

async function probe() {
  const response = await fetch(`${LOCAL_URL}/auth/v1/health`);
  if (!response.ok) fail(`Auth locale HTTP ${response.status}`);
}

function readServiceRole() {
  if (process.env.SMS_HTML_SERVICE_ROLE_KEY) return process.env.SMS_HTML_SERVICE_ROLE_KEY;
  const status = spawnSync('supabase', ['status', '-o', 'env'], {
    cwd: process.env.SMS_HTML_FACTORY_DIR || '/tmp/sms-html-factory',
    encoding: 'utf8',
  });
  if (status.status !== 0) {
    fail('Impossible de lire supabase status local. Fournir SMS_HTML_SERVICE_ROLE_KEY hors Git.');
  }
  const parsed = parseEnv(status.stdout.replace(/^export /gm, ''));
  const key = parsed.SERVICE_ROLE_KEY;
  if (!key) fail('SERVICE_ROLE_KEY locale introuvable.');
  return key;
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
  if (!created.ok) {
    const body = await created.text();
    fail(`Création Auth ${email} HTTP ${created.status} ${body}`);
  }
  const user = await created.json();
  return user.id;
}

function applySql() {
  const result = spawnSync(
    'psql',
    [DSN, '-X', '-v', 'ON_ERROR_STOP=1', '-c', "SET sms_html.demo_local = 'LOCAL_DEMO_ONLY'", '-f', SQL_PATH],
    { encoding: 'utf8' },
  );
  if (result.status !== 0) {
    fail(`Seed SQL local en échec :\n${result.stderr || result.stdout}`);
  }
  process.stdout.write(result.stdout);
}

if (!DSN.includes('127.0.0.1') && !DSN.includes('localhost')) {
  fail('DSN locale uniquement.');
}

await probe();
const passwords = ensurePasswordFile();
writeLocalNotes(passwords);
const serviceRole = readServiceRole();
for (const account of ACCOUNTS) {
  await upsertAuthUser(serviceRole, account.email, passwords[account.env]);
  console.log(`Auth local prêt : ${account.email}`);
}
applySql();
console.log('Seed démo local terminé. Mots de passe uniquement dans demo-passwords.local.env.');
