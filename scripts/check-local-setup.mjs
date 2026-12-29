#!/usr/bin/env node
/**
 * Contrôle statique de l'installation locale : exemples présents,
 * placeholders uniquement, seed sans mot de passe, .gitignore.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const failures = [];

function read(rel) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) {
    failures.push(`absent: ${rel}`);
    return '';
  }
  return fs.readFileSync(full, 'utf8');
}

const examples = [
  '.env.example',
  'apps/web/.env.example',
  'apps/mobile/.env.example',
  'apps/web/.env.test.local.example',
];

for (const rel of examples) {
  const text = read(rel);
  const values = text
    .split('\n')
    .filter((line) => line.trim() && !line.trim().startsWith('#'))
    .join('\n');
  if (/eyJ[A-Za-z0-9_-]{20,}\./.test(values)) failures.push(`JWT détecté dans ${rel}`);
  if (/SUPABASE_SERVICE_ROLE_KEY=\S+/.test(values)) failures.push(`clé service renseignée dans ${rel}`);
  if (/sb_publishable_[A-Za-z0-9]+/.test(values)) failures.push(`clé publiable réelle dans ${rel}`);
  if (/jnqxiggbzpbrbuydvlwf|kvncfhvalheiyahyrlzd|zgdjnaycsydohikejskk/.test(values)) {
    failures.push(`référence de projet réel dans ${rel}`);
  }
}

const seed = read('supabase/seed.local.sql');
const seedBody = seed
  .split('\n')
  .filter((line) => line.trim() && !line.trim().startsWith('--'))
  .join('\n');
if (seedBody && /password|encrypted_password|service_role/i.test(seedBody)) {
  failures.push('seed.local.sql ne doit contenir ni mot de passe ni service_role');
}
if (seed && !/LOCAL-DEMO-A/.test(seed)) failures.push('seed.local.sql incomplet');

for (const rel of examples) {
  try {
    execFileSync('git', ['check-ignore', '-q', rel], { cwd: root });
    failures.push(`${rel} est ignoré par Git`);
  } catch (error) {
    if (error.status !== 1) failures.push(`git check-ignore a échoué pour ${rel}`);
  }
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log('OK setup local : exemples versionnables, placeholders, seed sans secret.');
