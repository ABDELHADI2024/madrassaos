#!/usr/bin/env node
/**
 * Lance les tests unitaires puis les tests d'intégration.
 * Si la stack locale est absente, l'intégration est non exécutée (skip), jamais verte.
 */
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = dirname(fileURLToPath(new URL('../package.json', import.meta.url)));

function run(file) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, ['--experimental-strip-types', '--test', '--test-reporter=spec', file], {
      cwd: ROOT,
      stdio: 'inherit',
    });
    child.on('exit', (code) => resolve(code ?? 1));
  });
}

const unit = await run(join(ROOT, 'tests/unit.test.mjs'));
const integration = await run(join(ROOT, 'tests/integration.test.mjs'));

const probe = await fetch('http://127.0.0.1:54321/auth/v1/health', { signal: AbortSignal.timeout(1500) }).catch(() => null);
if (!probe) {
  console.log('INTEGRATION: NON EXÉCUTÉE — stack locale absente sur http://127.0.0.1:54321 (tests skipped, pas verts).');
} else {
  console.log(`INTEGRATION: stack locale joignable (HTTP ${probe.status}).`);
}

if (unit !== 0 || integration !== 0) process.exit(1);
if (probe && integration === 0) {
  console.log('INTEGRATION: exécutée contre la stack locale.');
}
