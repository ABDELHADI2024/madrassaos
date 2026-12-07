import { execFileSync, spawnSync } from 'node:child_process';
import { writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const reportDir = join('reports', 'CHANTIER-01-CTO-04', 'preuves');
const logPath = join(reportDir, '08-sql-e2e-readiness.log');
const resultsPath = join(reportDir, '08-sql-e2e-readiness.json');
const migrationDir = join('supabase', 'migrations');
const lines = [];
let overallCode = 0;

function log(message) {
  lines.push(`[${new Date().toISOString()}] ${message}`);
}

const url = process.env.DATABASE_URL;
if (!url) {
  log('BLOCKED: DATABASE_URL manquant');
  log('Aucune instance PostgreSQL locale isolée n’a été configurée.');
  writeFileSync(logPath, lines.join('\n') + '\n', 'utf8');
  writeFileSync(resultsPath, JSON.stringify({ sql_e2e: 'BLOCKED', reason: 'DATABASE_URL manquant', postgresql_local: false, e2e_executed: false }, null, 2), 'utf8');
  process.exit(0);
}

let psqlAvailable = false;
try {
  execFileSync('where.exe', ['psql'], { stdio: 'pipe', encoding: 'utf8' });
  psqlAvailable = true;
} catch {
  psqlAvailable = false;
}

if (!psqlAvailable) {
  log('BLOCKED: psql introuvable');
  log('Validation SQL impossible sans instance PostgreSQL locale isolée.');
  writeFileSync(logPath, lines.join('\n') + '\n', 'utf8');
  writeFileSync(resultsPath, JSON.stringify({ sql_e2e: 'BLOCKED', reason: 'psql introuvable', postgresql_local: false, e2e_executed: false }, null, 2), 'utf8');
  process.exit(0);
}

log('PostgreSQL local détecté. Application des migrations isolées.');
try {
  const files = readdirSync(migrationDir).filter(f => f.endsWith('.sql')).sort();
  for (const file of files) {
    log(`Application de ${file}`);
    execFileSync('psql', [url, '-v', 'ON_ERROR_STOP=1', '-f', join(migrationDir, file)], {
      stdio: 'inherit',
      encoding: 'utf8',
    });
  }
} catch (error) {
  overallCode = 1;
  log('BLOCKED: échec lors de l’application des migrations isolées.');
  log(error.message);
}

log('Exécution des tests domaine.');
try {
  spawnSync('corepack pnpm', ['--filter', '@sms-pro/domain', 'test'], { stdio: 'inherit', encoding: 'utf8' });
} catch {
  overallCode = 1;
  log('BLOCKED: échec des tests domaine.');
}

const e2eReady = Boolean(process.env.E2E_OWNER_EMAIL && process.env.E2E_OWNER_PASSWORD && process.env.E2E_BASE_URL);
if (!e2eReady) {
  log('BLOCKED: E2E_OWNER_EMAIL, E2E_OWNER_PASSWORD et E2E_BASE_URL requis pour les tests E2E.');
} else {
  log('Prérequis E2E détectés. Exécution réservée à l’environnement isolé CTO.');
}

writeFileSync(logPath, lines.join('\n') + '\n', 'utf8');
writeFileSync(resultsPath, JSON.stringify({
  sql_e2e: overallCode === 0 && e2eReady ? 'PREPARE' : 'BLOCKED',
  postgresql_local: psqlAvailable,
  e2e_executed: false,
  reason: 'Validation réservée à l’environnement isolé CTO.',
}, null, 2), 'utf8');
process.exit(0);
