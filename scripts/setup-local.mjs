#!/usr/bin/env node
/**
 * Prépare les fichiers d'environnement locaux à partir des exemples.
 * N'écrit aucun secret et n'appelle aucun projet distant.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

const copies = [
  ['apps/web/.env.example', 'apps/web/.env.local'],
  ['apps/mobile/.env.example', 'apps/mobile/.env'],
  ['apps/web/.env.test.local.example', 'apps/web/.env.test.local'],
];

function assertNode() {
  const major = Number(process.versions.node.split('.')[0]);
  if (!Number.isFinite(major) || major < 22) {
    throw new Error(`Node.js >= 22 requis, trouvé ${process.versions.node}`);
  }
}

function copyIfMissing(fromRel, toRel) {
  const from = path.join(root, fromRel);
  const to = path.join(root, toRel);
  if (!fs.existsSync(from)) {
    throw new Error(`Fichier d'exemple manquant : ${fromRel}`);
  }
  if (fs.existsSync(to)) {
    console.log(`conservé  ${toRel}`);
    return;
  }
  fs.copyFileSync(from, to);
  console.log(`créé      ${toRel} (valeurs factices, à remplacer localement)`);
}

assertNode();
for (const [from, to] of copies) copyIfMissing(from, to);

console.log('');
console.log('Installation locale prête pour typecheck / tests / build.');
console.log('Remplacez les valeurs factices uniquement dans les fichiers ignorés par Git.');
console.log('Ne pas appliquer supabase/seed.local.sql sur un projet distant.');
