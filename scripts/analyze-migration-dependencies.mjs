#!/usr/bin/env node
/**
 * LOT A diagnostic — inventory migration references without inventing schema.
 * Usage: node scripts/analyze-migration-dependencies.mjs
 * Exit 0 always (diagnostic). Prints tables referenced before possible creation.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = join(process.cwd(), 'supabase', 'migrations');
const files = readdirSync(dir).filter((f) => f.endsWith('.sql')).sort();

const created = new Set();
const earlyRefs = [];

const createRe = /CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?(?:public\.)?([a-zA-Z0-9_]+)/gi;
const fromRe = /\b(?:FROM|JOIN|INTO|UPDATE|REFERENCES)\s+(?:public\.)?([a-zA-Z0-9_]+)/gi;

for (const file of files) {
  const sql = readFileSync(join(dir, file), 'utf8');
  const localCreates = new Set();
  let m;
  createRe.lastIndex = 0;
  while ((m = createRe.exec(sql))) {
    localCreates.add(m[1].toLowerCase());
    created.add(m[1].toLowerCase());
  }
  fromRe.lastIndex = 0;
  while ((m = fromRe.exec(sql))) {
    const table = m[1].toLowerCase();
    if (['select', 'set', 'values', 'true', 'false', 'null'].includes(table)) continue;
    if (!created.has(table) && !localCreates.has(table)) {
      earlyRefs.push({ file, table });
    }
  }
}

const byTable = new Map();
for (const r of earlyRefs) {
  if (!byTable.has(r.table)) byTable.set(r.table, []);
  byTable.get(r.table).push(r.file);
}

console.log(`Migrations scanned: ${files.length}`);
console.log(`Tables created in migration history: ${created.size}`);
console.log(`Forward-reference events (table used before any CREATE TABLE in history): ${earlyRefs.length}`);

const critical = ['classes', 'students', 'schools', 'profiles', 'memberships'];
for (const t of critical) {
  const refs = byTable.get(t) ?? [];
  if (refs.length) {
    console.log(`\n[!] ${t} referenced before CREATE in:`);
    for (const f of [...new Set(refs)].slice(0, 8)) console.log(`    - ${f}`);
  } else if (!created.has(t)) {
    console.log(`\n[!] ${t} never CREATE TABLE'd in migrations (likely baseline-only)`);
  } else {
    console.log(`\n[ok] ${t} has CREATE in migration history`);
  }
}

console.log('\nNote: live-baseline restore remains the authoritative schema source for local factory.');
