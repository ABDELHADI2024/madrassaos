#!/usr/bin/env node
// Vérificateur BLOQUANT des artefacts B04 publiés (parties + manifeste).
// Usage: node scripts/verify-b04-artifacts.mjs [outDir]
// Échoue (exit 1) si: total ≠ attendu, paire manquante/doublon, partie > 700 Kio,
// nombre d'écrans/contrôles incorrect, verdicts ≠ JSON, 121 changements ≠ diff recomputé,
// somme des causes ≠ lignes concernées.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import { parseCsv } from "./audit-blueprint-certification-v2.mjs";
import { splitCsvRecords, LIMIT_BYTES, BASELINE_SHA } from "./split-b04-artifacts.mjs";

const outDir = process.argv[2] ?? "docs/blueprint-audit-100";
const errors = [];
const err = (m) => errors.push(m);
const sha256 = (buf) => crypto.createHash("sha256").update(buf).digest("hex");

const manifestPath = path.join(outDir, "B04-ARTIFACTS-MANIFEST.json");
if (!fs.existsSync(manifestPath)) { console.log(JSON.stringify({ ok: false, errors: ["manifeste absent: " + manifestPath] }, null, 2)); process.exit(1); }
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const globalJson = JSON.parse(fs.readFileSync(path.join(outDir, "audit-global.json"), "utf8"));
const summary = JSON.parse(fs.readFileSync(path.join(outDir, "B04-CAUSES-SUMMARY.json"), "utf8"));

const byPrefix = (p) => manifest.parts.filter(x => path.basename(x.path).startsWith(p + "-") || path.basename(x.path) === p + ".csv");
function loadParts(parts) {
  const rows = []; let header = null;
  for (const part of parts) {
    const file = path.join(process.cwd(), part.path);
    if (!fs.existsSync(file)) { err("partie manquante: " + part.path); continue; }
    const buf = fs.readFileSync(file);
    if (buf.length !== part.size_bytes) err(`taille ${part.path}: attendue ${part.size_bytes}, lue ${buf.length}`);
    if (sha256(buf) !== part.sha256) err(`sha256 ${part.path} ne correspond pas au manifeste`);
    if (buf.length > LIMIT_BYTES) err(`partie > 700 Kio: ${part.path} (${buf.length} octets)`);
    const text = buf.toString("utf8");
    const recs = splitCsvRecords(text);
    if (!recs.length) { err("partie vide: " + part.path); continue; }
    if (header === null) header = recs[0];
    else if (recs[0] !== header) err("en-tête différent dans " + part.path);
    const dataRows = recs.length - 1;
    if (dataRows !== part.data_rows) err(`lignes ${part.path}: manifeste ${part.data_rows}, lu ${dataRows}`);
    const parsed = parseCsv(text);
    rows.push(...parsed);
  }
  return rows;
}
function countBy(rows, key) { const c = {}; for (const r of rows) c[r[key]] = (c[r[key]] || 0) + 1; return c; }

// --- B04 courant ---
const b04Parts = byPrefix("B04-4380-CONTROLES").filter(x => /-\d{3}\.csv$/.test(x.path));
const b04 = loadParts(b04Parts);
if (b04.length !== 4380) err(`B04 courant: ${b04.length} lignes (4380 attendues)`);
const b04Keys = b04.map(r => r.screen_id + "/" + r.control_id);
if (new Set(b04Keys).size !== b04Keys.length) err("B04 courant: paire (screen_id, control_id) dupliquée");
if (manifest.totals.b04_current_data_rows !== 4380) err("manifeste: total B04 courant ≠ 4380");
const b04Screens = new Set(b04.map(r => r.screen_id));
if (b04Screens.size !== 146) err(`B04 courant: ${b04Screens.size} écrans (146 attendus)`);
const b04Counts = countBy(b04, "verdict");
const expB04 = globalJson.b04;
for (const k of ["PASS_DOCUMENTAIRE", "NON_APPLICABLE", "NOT_TESTED", "FAIL"]) {
  if ((b04Counts[k] || 0) !== (expB04[k] || 0)) err(`B04 ${k}: CSV ${b04Counts[k] || 0} ≠ JSON ${expB04[k] || 0}`);
}

// --- Causes courant ---
const causesParts = byPrefix("B04-NOT-TESTED-CAUSES").filter(x => /-\d{3}\.csv$/.test(x.path) && !x.path.includes("BASELINE"));
const causes = loadParts(causesParts);
if (causes.length !== summary.summary.current_not_tested) err(`causes courantes: ${causes.length} lignes (summary: ${summary.summary.current_not_tested})`);
const causeCounts = countBy(causes, "cause_principale");
for (const [cat, n] of Object.entries(summary.summary.current_categories)) {
  if ((causeCounts[cat] || 0) !== n) err(`causes courantes ${cat}: CSV ${causeCounts[cat] || 0} ≠ summary ${n}`);
}
const ntKeys = new Set(b04.filter(r => r.verdict === "NOT_TESTED").map(r => r.screen_id + "/" + r.control_id));
const causeKeys = new Set(causes.map(r => r.screen_id + "/" + r.control_id));
if (causeKeys.size !== causes.length) err("causes courantes: doublon de clé");
for (const k of causeKeys) if (!ntKeys.has(k)) err("cause courante hors NOT_TESTED courant: " + k);
for (const k of ntKeys) if (!causeKeys.has(k)) err("NOT_TESTED courant sans cause: " + k);

// --- Causes baseline ---
const baselineParts = byPrefix("B04-NOT-TESTED-CAUSES-BASELINE").filter(x => /-\d{3}\.csv$/.test(x.path));
const baselineCauses = loadParts(baselineParts);
if (baselineCauses.length !== 2577) err(`causes baseline: ${baselineCauses.length} lignes (2577 attendues)`);
const baseCounts = countBy(baselineCauses, "cause_principale");
for (const [cat, n] of Object.entries(summary.summary.baseline_categories)) {
  if ((baseCounts[cat] || 0) !== n) err(`causes baseline ${cat}: CSV ${baseCounts[cat] || 0} ≠ summary ${n}`);
}

// --- Baseline B04 depuis git (source complète 15aa674) ---
let baselineB04 = [];
try {
  const txt = execFileSync("git", ["show", `${BASELINE_SHA}:docs/blueprint-audit-100/B04-4380-CONTROLES.csv`], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  baselineB04 = parseCsv(txt);
} catch { err("baseline B04 illisible via git show " + BASELINE_SHA); }
const baselineNT = new Set(baselineB04.filter(r => r.verdict === "NOT_TESTED").map(r => r.screen_id + "/" + r.control_id));
if (baselineB04.length && baselineNT.size !== 2577) err(`baseline NT recomputé: ${baselineNT.size} (2577 attendus)`);
const baseCauseKeys = new Set(baselineCauses.map(r => r.screen_id + "/" + r.control_id));
if (baseCauseKeys.size !== baselineCauses.length) err("causes baseline: doublon de clé");
for (const k of baseCauseKeys) if (!baselineNT.has(k)) err("cause baseline hors NT baseline: " + k);

// --- Changements de verdict (diff recomputé baseline -> courant; Q29 exige preuve complète) ---
const changes = loadParts(byPrefix("B04-VERDICT-CHANGES"));
const expectedChangeKeys = new Set([...baselineNT].filter(k => !ntKeys.has(k)));
if (changes.length !== expectedChangeKeys.size) err(`changements: ${changes.length} lignes (${expectedChangeKeys.size} attendues par diff recomputé)`);
const changeKeys = new Set(changes.map(r => r.screen_id + "/" + r.control_id));
if (changeKeys.size !== changes.length) err("changements: doublon de clé");
for (const k of changeKeys) if (!expectedChangeKeys.has(k)) err("changement hors diff recomputé: " + k);
for (const k of expectedChangeKeys) if (!changeKeys.has(k)) err("diff recomputé absent des changements: " + k);
const UPGRADED_CONTROLS = new Set(["Q02", "Q06", "Q08", "Q09", "Q10", "Q11", "Q12", "Q14", "Q18", "Q19", "Q20", "Q22", "Q23", "Q24", "Q26", "Q27", "Q29"]);
for (const r of changes) {
  if (!UPGRADED_CONTROLS.has(r.control_id)) err("changement hors contrôles v2.6 autorisés: " + r.screen_id + "/" + r.control_id);
  if (r.nouveau_verdict !== "PASS_DOCUMENTAIRE") err("changement " + r.screen_id + "/" + r.control_id + ": nouveau_verdict=" + r.nouveau_verdict);
  if (!r.nouvelle_preuve || !r.nouvelle_preuve.trim()) err("changement " + r.screen_id + "/" + r.control_id + ": preuve vide");
  if (r.control_id === "Q29" && !/toutes les tables sont mappées §17 et documentées §J/i.test(r.nouvelle_preuve || "")) err("changement " + r.screen_id + "/Q29: preuve Q29 incomplète");
}

// --- Sommes des causes (baseline fixe 2577; courant = summary, cohérence interne exigée) ---
const sumCat = (o) => Object.values(o).reduce((a, b) => a + b, 0);
if (sumCat(summary.summary.current_categories) !== causes.length) err("somme catégories courantes ≠ lignes causes courantes");
if (sumCat(summary.summary.baseline_categories) !== 2577) err("somme catégories baseline ≠ 2577");
if (summary.summary.baseline_not_tested !== 2577) err("summary baseline_not_tested ≠ 2577");
if (summary.summary.current_not_tested !== causes.length) err("summary current_not_tested ≠ lignes causes courantes");
if (summary.summary.resolved_by_source_and_method_fix !== changes.length) err("summary resolved ≠ lignes de changements");

const out = {
  ok: errors.length === 0,
  parts_checked: manifest.parts.length,
  b04: { total: b04.length, screens: b04Screens.size, counts: b04Counts },
  causes_current: { total: causes.length, categories: causeCounts },
  causes_baseline: { total: baselineCauses.length, categories: baseCounts },
  changes_q29: changes.length,
  errors,
};
console.log(JSON.stringify(out, null, 2));
process.exit(errors.length ? 1 : 0);
