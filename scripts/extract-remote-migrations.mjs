// Extracts remote Supabase migrations (supabase_migrations.schema_migrations dump
// produced by MCP execute_sql) into individually versioned files.
// Usage: node scripts/extract-remote-migrations.mjs <dump.json> [<dump2.json> ...]
import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('supabase/migrations');
fs.mkdirSync(outDir, { recursive: true });
let count = 0;
for (const file of process.argv.slice(2)) {
  const outer = JSON.parse(fs.readFileSync(file, 'utf8'));
  const text = outer.result;
  const start = text.indexOf('[{');
  const end = text.lastIndexOf('}]');
  const rows = JSON.parse(text.slice(start, end + 2));
  for (const r of rows) {
    const name = `${r.version}_${r.name}.sql`;
    const header = `-- Remote migration ${r.version} (${r.name})\n-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk\n-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.\n\n`;
    fs.writeFileSync(path.join(outDir, name), header + r.sql.trimEnd() + '\n');
    count++;
  }
}
console.log(`Extracted ${count} migrations into ${outDir}`);
