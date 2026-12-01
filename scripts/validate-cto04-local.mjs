import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const logPath = join('reports', 'CHANTIER-01-CTO-04', 'preuves', '05-validation-locale.log');
const steps = [
  { name: 'typecheck', args: ['-r', 'typecheck'] },
  { name: 'lint', args: ['-r', 'lint'] },
  { name: 'test', args: ['-r', 'test'] },
  { name: 'test:domain', args: ['--filter', '@sms-pro/domain', 'test'] },
  { name: 'build:web', args: ['--filter', '@sms-pro/web', 'build'] },
];

const lines = [];
let overallCode = 0;

for (const step of steps) {
  const start = process.hrtime.bigint();
  const result = spawnSync('corepack pnpm', step.args, {
    encoding: 'utf8',
    stdio: 'inherit',
  });
  const end = process.hrtime.bigint();
  const durationMs = Number(end - start) / 1_000_000;
  const code = result.status ?? 0;
  if (code !== 0) overallCode = 1;
  lines.push(
    `[${new Date().toISOString()}] ${step.name}: code=${code} duration=${durationMs.toFixed(0)}ms`
  );
}

writeFileSync(logPath, lines.join('\n') + '\n', 'utf8');
process.exit(overallCode);
