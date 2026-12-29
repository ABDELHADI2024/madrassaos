import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const HTML_ROOT = fileURLToPath(new URL('..', import.meta.url));
export const REPO_ROOT = fileURLToPath(new URL('../../..', import.meta.url));

export const FORBIDDEN_SCHEMA_TOKENS = [
  'organizations',
  'school_memberships',
  'active_modules',
  'gov_delegations',
  'is_super_admin',
];

export function walkFiles(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === 'tests') continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walkFiles(path, acc);
    else acc.push(path);
  }
  return acc;
}

export const DEMO_EMAILS = Object.freeze({
  platform: 'demo.platform@sms-html.local',
  group: 'demo.group.owner@sms-html.local',
  directionA: 'demo.ecole-a.direction@sms-html.local',
  secretaryA: 'demo.ecole-a.secretaire@sms-html.local',
  cumul: 'demo.ecole-a.cumul@sms-html.local',
  parent: 'demo.ecole-a.parent@sms-html.local',
  student: 'demo.ecole-a.eleve@sms-html.local',
  teacher: 'demo.ecole-a.enseignant@sms-html.local',
  ownerA: 'demo.ecole-a.owner@sms-html.local',
  pedagoA: 'demo.ecole-a.pedago@sms-html.local',
  adminA: 'demo.ecole-a.admin@sms-html.local',
  financeA: 'demo.ecole-a.finance@sms-html.local',
  admissionsA: 'demo.ecole-a.admissions@sms-html.local',
  staffA: 'demo.ecole-a.staff@sms-html.local',
  hrA: 'demo.ecole-a.rh@sms-html.local',
  communicationA: 'demo.ecole-a.communication@sms-html.local',
  surveillantGeneralA: 'demo.ecole-a.surveillant.general@sms-html.local',
  surveillantA: 'demo.ecole-a.surveillant@sms-html.local',
  transportA: 'demo.ecole-a.transport@sms-html.local',
  canteenA: 'demo.ecole-a.cantine@sms-html.local',
  librarianA: 'demo.ecole-a.bibliotheque@sms-html.local',
  nurseA: 'demo.ecole-a.infirmerie@sms-html.local',
  groupDirector: 'demo.group.director@sms-html.local',
  groupPedagogy: 'demo.group.pedagogy@sms-html.local',
  groupFinance: 'demo.group.finance@sms-html.local',
  groupAdmin: 'demo.group.admin@sms-html.local',
  groupAuditor: 'demo.group.auditor@sms-html.local',
  groupSecretary: 'demo.group.secretary@sms-html.local',
  directionB: 'demo.ecole-b.direction@sms-html.local',
  parentB: 'demo.ecole-b.parent@sms-html.local',
  studentB: 'demo.ecole-b.eleve@sms-html.local',
  teacherB: 'demo.ecole-b.enseignant@sms-html.local',
  unaffiliated: 'demo.sans-appartenance@sms-html.local',
});

export function readDemoPassword(envName) {
  if (process.env[envName]) return process.env[envName];
  const path = join(HTML_ROOT, 'demo-passwords.local.env');
  if (!existsSync(path)) return null;
  const source = readFileSync(path, 'utf8');
  for (const line of source.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf('=');
    if (idx < 1) continue;
    if (trimmed.slice(0, idx) === envName) return trimmed.slice(idx + 1);
  }
  return null;
}

export function readLocalConfigIfPresent() {
  const path = join(HTML_ROOT, 'config.local.js');
  if (!existsSync(path)) return null;
  const source = readFileSync(path, 'utf8');
  const urlMatch = source.match(/url:\s*['"]([^'"]+)['"]/);
  const keyMatch = source.match(/anonKey:\s*['"]([^'"]+)['"]/);
  if (!urlMatch || !keyMatch) return null;
  return { url: urlMatch[1], anonKey: keyMatch[1] };
}

export async function probeLocalStack(url = 'http://127.0.0.1:54321') {
  try {
    const response = await fetch(`${url.replace(/\/$/, '')}/auth/v1/health`, {
      method: 'GET',
      signal: AbortSignal.timeout(1500),
    });
    return { reachable: true, status: response.status, ok: response.ok };
  } catch (error) {
    return { reachable: false, status: null, ok: false, error: error instanceof Error ? error.message : String(error) };
  }
}
