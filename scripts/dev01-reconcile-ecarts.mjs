/**
 * DEV01 — Réconciliation statique des écarts DEV00 (01-Comparaison.csv / 03-Controle-lecture.sql)
 * contre le snapshot et le plan vérifié par défaut. Avec un dossier explicite, migrations seules.
 * Lecture seule : aucun SQL exécuté. Sortie : tableau des couples attendus avec présence
 * (table, colonne), première migration qui les introduit, et écart éventuel.
 * Usage : node scripts/dev01-reconcile-ecarts.mjs [dossierMigrations] [fichierControleSql]
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const migDir = process.argv[2] ?? join(root, 'supabase', 'migrations');
const controlPath = process.argv[3] ?? join(root, 'Suivi', '03-Controle-lecture.sql');

const controlSql = readFileSync(controlPath, 'utf8');
const attendus = [...controlSql.matchAll(/\('([a-z_]+)','([a-z_]+)'\)/g)].map((m) => [m[1], m[2]]);
const uniq = [...new Map(attendus.map(([t, c]) => [`${t}.${c}`, [t, c]])).values()];
console.error(`Couples attendus (DEV00) : ${uniq.length}`);

if (!uniq.length) throw new Error('Contrôle vide ou format inconnu');
const files = process.argv[2]
  ? readdirSync(migDir).filter((f) => f.endsWith('.sql')).sort()
  : ['../live-baseline/restore-dev-v2.sql',
    ...readFileSync(join(root, 'supabase/baseline/verified-post-checkpoint.txt'), 'utf8')
      .split(/\r?\n/).map(s => s.trim()).filter(Boolean)];
const tables = new Map(); // table -> Map(col -> firstFile)
const ensure = (t) => { if (!tables.has(t)) tables.set(t, new Map()); return tables.get(t); };
const addCol = (t, c, f) => { const m = ensure(t); if (!m.has(c)) m.set(c, f); };

const CONSTRAINT_START = /^(primary|foreign|unique|check|constraint|like|exclude)\b/i;
for (const file of files) {
  const sql = readFileSync(join(migDir, file), 'utf8');
  // CREATE TABLE [IF NOT EXISTS] [schema.]name ( ... ) — capture bloc équilibré simple
  const createRe = /create\s+table\s+(?:if\s+not\s+exists\s+)?(?:public\.)?([a-z_][a-z0-9_]*)\s*\(/gi;
  let m;
  while ((m = createRe.exec(sql)) !== null) {
    const table = m[1].toLowerCase();
    ensure(table);
    let depth = 1; let i = createRe.lastIndex; const start = i;
    while (i < sql.length && depth > 0) {
      if (sql[i] === '(') depth++;
      else if (sql[i] === ')') depth--;
      i++;
    }
    const body = sql.slice(start, i - 1);
    // colonnes = débuts de définitions séparées par virgule au niveau 0
    let d = 0; let cur = '';
    const parts = [];
    for (const ch of body) {
      if (ch === '(') d++;
      if (ch === ')') d--;
      if (ch === ',' && d === 0) { parts.push(cur); cur = ''; } else cur += ch;
    }
    if (cur.trim()) parts.push(cur);
    for (const part of parts) {
      const first = part.trim().split(/\s+/)[0]?.replace(/"/g, '').toLowerCase();
      if (first && !CONSTRAINT_START.test(first) && /^[a-z_][a-z0-9_]*$/.test(first)) addCol(table, first, file);
    }
    createRe.lastIndex = i;
  }
  // ALTER TABLE [IF EXISTS] [ONLY] [schema.]name ADD COLUMN ..., ADD COLUMN ... (multi-ajouts)
  // Découpage par instruction (point-virgule) : chaque instruction ALTER peut contenir plusieurs ADD COLUMN.
  for (const stmt of sql.split(';')) {
    const head = stmt.match(/alter\s+table\s+(?:if\s+exists\s+)?(?:only\s+)?(?:public\.)?([a-z_][a-z0-9_]*)/i);
    if (!head || !/add\s+column/i.test(stmt)) continue;
    const table = head[1].toLowerCase();
    const colRe = /add\s+column\s+(?:if\s+not\s+exists\s+)?"?([a-z_][a-z0-9_]*)"?/gi;
    let cm;
    while ((cm = colRe.exec(stmt)) !== null) addCol(table, cm[1].toLowerCase(), file);
  }
}

const rows = [];
for (const [table, col] of uniq) {
  const cols = tables.get(table);
  if (!cols) rows.push({ table, col, statut: 'RELATION ABSENTE (sources SQL)', source: '' });
  else if (cols.has(col)) rows.push({ table, col, statut: 'PRESENT', source: cols.get(col) });
  else rows.push({ table, col, statut: 'COLONNE ABSENTE (sources SQL)', source: '' });
}

const absentRel = [...new Set(rows.filter((r) => r.statut.startsWith('RELATION')).map((r) => r.table))];
const absentCol = rows.filter((r) => r.statut.startsWith('COLONNE'));
console.log('relation,colonne,statut,premiere_source_ou_vide');
for (const r of rows) console.log(`${r.table},${r.col},${r.statut},${r.source}`);
console.error(`\nRelations absentes des sources SQL : ${absentRel.length} (${absentRel.join(', ') || 'aucune'})`);
console.error(`Colonnes absentes des sources SQL : ${absentCol.length}`);
for (const r of absentCol) console.error(`  ${r.table}.${r.col}`);
console.error(`Répartition : ${rows.filter((r) => r.statut === 'PRESENT').length} PRESENT / ${rows.length} couples`);
