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
