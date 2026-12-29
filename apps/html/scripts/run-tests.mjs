#!/usr/bin/env node
/**
 * Lance les tests unitaires puis, si possible, les tests d'intégration.
 * Sans stack locale et sans SMS_HTML_REQUIRE_INTEGRATION=1, l'intégration
 * n'est pas exécutée et n'est jamais déclarée verte. La CI GitHub n'a pas
 * de Supabase local : ce mode laisse passer les seuls tests unitaires.
 * La recette locale exige SMS_HTML_REQUIRE_INTEGRATION=1 : stack absente = échec.
 */
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = dirname(fileURLToPath(new URL('../package.json', import.meta.url)));
const REQUIRE_INTEGRATION = process.env.SMS_HTML_REQUIRE_INTEGRATION === '1';

function run(file) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, ['--experimental-strip-types', '--test', '--test-reporter=spec', file], {
      cwd: ROOT,
      stdio: 'inherit',
      env: process.env,
    });
    child.on('exit', (code) => resolve(code ?? 1));
  });
}

const probe = await fetch('http://127.0.0.1:54321/auth/v1/health', { signal: AbortSignal.timeout(1500) }).catch(() => null);
const unit = await run(join(ROOT, 'tests/unit.test.mjs'));

if (!probe) {
  if (REQUIRE_INTEGRATION) {
    console.error('INTEGRATION: ÉCHEC — stack locale absente sur http://127.0.0.1:54321. Aucun skip.');
    process.exit(1);
  }
  console.log('INTEGRATION: NON EXÉCUTÉE — stack locale absente sur http://127.0.0.1:54321 (pas verte).');
  process.exit(unit === 0 ? 0 : 1);
}

console.log(`INTEGRATION: stack locale joignable (HTTP ${probe.status}).`);
const integration = await run(join(ROOT, 'tests/integration.test.mjs'));

if (unit !== 0 || integration !== 0) process.exit(1);
console.log('INTEGRATION: exécutée contre la stack locale, 0 skip.');
