// Convert an MCP execute_sql saved dump into a readable TSV-ish text.
// Usage: node scripts/dump-to-text.mjs <dump> [out]
import fs from 'node:fs';
const [, , inp, out] = process.argv;
const outer = JSON.parse(fs.readFileSync(inp, 'utf8'));
const text = outer.result ?? outer;
const s = text.indexOf('[');
const e = text.lastIndexOf(']');
const rows = JSON.parse(text.slice(s, e + 1));
const lines = rows.map((r) => Object.values(r).map((v) => (v === null ? '∅' : typeof v === 'object' ? JSON.stringify(v) : String(v).replace(/\s+/g, ' '))).join(' | '));
const res = `${rows.length} rows\n` + lines.join('\n');
if (out) fs.writeFileSync(out, res); else console.log(res);
