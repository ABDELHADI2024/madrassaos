#!/usr/bin/env node
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules') continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, acc);
    else if (path.endsWith('.js') || path.endsWith('.mjs')) acc.push(path);
  }
  return acc;
}

const files = walk(ROOT);
let failed = 0;
for (const file of files) {
  const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  if (result.status !== 0) {
    failed += 1;
    process.stderr.write(result.stderr || `Syntaxe invalide : ${file}\n`);
  }
}

const catalog = readFileSync(join(ROOT, '../../packages/types/src/catalog.ts'), 'utf8');
if (!catalog.includes('export const POLES') || !catalog.includes('export const SUBMODULE_CATALOG')) {
  failed += 1;
  process.stderr.write('Catalogue canonique introuvable.\n');
}

if (failed) process.exit(1);
console.log(`check-syntax: ${files.length} fichiers JS OK`);
