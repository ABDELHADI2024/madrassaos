#!/usr/bin/env node
// Découpe les gros artefacts B04 en parties <= 700 Kio (716800 octets), lignes CSV complètes,
// + manifeste B04-ARTIFACTS-MANIFEST.json (chemin, taille, SHA-256, lignes de données par partie).
// Usage: node scripts/split-b04-artifacts.mjs [stagingDir] [outDir]
// stagingDir doit contenir: B04-4380-CONTROLES.csv, B04-NOT-TESTED-CAUSES.csv,
//   B04-NOT-TESTED-CAUSES-BASELINE.csv, B04-VERDICT-CHANGES.csv, B04-CAUSES-SUMMARY.json, audit-global.json
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { pathToFileURL } from "node:url";

export const LIMIT_BYTES = 700 * 1024;
export const BASELINE_SHA = "15aa674413ef04c91ed26fc91ed1689874574ac8";
export const DEFECTIVE_SHA = "66866bb8dbb3ce840e2ed1cc2d03fdf1a50124ec";

// Découpe un texte CSV en enregistrements logiques (respecte les champs entre guillemets multi-lignes).
export function splitCsvRecords(text) {
  const records = []; let cur = ""; let inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      cur += c;
      if (c === '"') { if (text[i + 1] === '"') { cur += text[++i]; } else inQ = false; }
    } else if (c === '"') { inQ = true; cur += c; }
    else if (c === "\n") { records.push(cur); cur = ""; }
    else if (c !== "\r") cur += c;
  }
  if (cur.trim() !== "") records.push(cur);
  return records;
}

export function splitIntoParts(text, limitBytes = LIMIT_BYTES) {
  const records = splitCsvRecords(text.replace(/\r\n/g, "\n"));
  if (!records.length) throw new Error("CSV vide");
  const header = records[0];
  const rows = records.slice(1);
  const parts = []; let cur = [header]; let curBytes = Buffer.byteLength(header + "\n", "utf8");
  for (const row of rows) {
    const rb = Buffer.byteLength(row + "\n", "utf8");
    if (Buffer.byteLength(header + "\n", "utf8") + rb > limitBytes) throw new Error("Ligne seule trop grande pour la limite: " + rb + " octets");
    if (curBytes + rb > limitBytes) { parts.push(cur); cur = [header]; curBytes = Buffer.byteLength(header + "\n", "utf8"); }
    cur.push(row); curBytes += rb;
  }
  if (cur.length > 1 || parts.length === 0) parts.push(cur);
  return parts.map(p => p.join("\n") + "\n");
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) {
  const staging = process.argv[2] ?? "C:/Users/Admin/AppData/Local/Temp/opencode/b04-staging2/out";
  const outDir = process.argv[3] ?? "docs/blueprint-audit-100";
  fs.mkdirSync(outDir, { recursive: true });
  const artifacts = [
    { file: "B04-4380-CONTROLES.csv", prefix: "B04-4380-CONTROLES" },
    { file: "B04-NOT-TESTED-CAUSES.csv", prefix: "B04-NOT-TESTED-CAUSES" },
    { file: "B04-NOT-TESTED-CAUSES-BASELINE.csv", prefix: "B04-NOT-TESTED-CAUSES-BASELINE" },
    { file: "B04-VERDICT-CHANGES.csv", prefix: "B04-VERDICT-CHANGES" },
  ];
  const manifestParts = [];
  const totals = {};
  for (const a of artifacts) {
    const text = fs.readFileSync(path.join(staging, a.file), "utf8");
    const parts = splitIntoParts(text);
    let totalRows = 0;
    parts.forEach((content, i) => {
      const name = `${a.prefix}-${String(i + 1).padStart(3, "0")}.csv`;
      const buf = Buffer.from(content, "utf8");
      fs.writeFileSync(path.join(outDir, name), buf);
      const dataRows = content.split("\n").filter(l => l.trim() !== "").length - 1;
      totalRows += dataRows;
      manifestParts.push({ path: `docs/blueprint-audit-100/${name}`, size_bytes: buf.length, sha256: crypto.createHash("sha256").update(buf).digest("hex"), data_rows: dataRows });
    });
    totals[a.file] = totalRows;
    // Supprime le monolithe historique de la sortie publiée (remplacé par les parties)
    const mono = path.join(outDir, a.file);
    if (fs.existsSync(mono)) fs.unlinkSync(mono);
    console.log(a.file, "->", parts.length, "partie(s),", totalRows, "lignes");
  }
  // Copies telles quelles (petits fichiers conformes)
  for (const f of ["B04-CAUSES-SUMMARY.json", "audit-global.json"]) {
    const src = path.join(staging, f);
    if (!fs.existsSync(src)) throw new Error("Manquant dans staging: " + f);
    const buf = fs.readFileSync(src);
    fs.writeFileSync(path.join(outDir, f), buf);
    if (f.endsWith(".csv")) {
      const dataRows = splitCsvRecords(buf.toString("utf8")).length - 1;
      manifestParts.push({ path: `docs/blueprint-audit-100/${f}`, size_bytes: buf.length, sha256: crypto.createHash("sha256").update(buf).digest("hex"), data_rows: dataRows });
      totals[f] = dataRows;
    }
  }
  const manifest = {
    generated_by: "scripts/split-b04-artifacts.mjs",
    limit_bytes_per_part: LIMIT_BYTES,
    baseline_sha: BASELINE_SHA,
    defective_commit_replaced: DEFECTIVE_SHA,
    parts: manifestParts,
    totals: {
      b04_current_data_rows: totals["B04-4380-CONTROLES.csv"],
      b04_current_screens: 146,
      causes_current_data_rows: totals["B04-NOT-TESTED-CAUSES.csv"],
      causes_baseline_data_rows: totals["B04-NOT-TESTED-CAUSES-BASELINE.csv"],
      verdict_changes_data_rows: totals["B04-VERDICT-CHANGES.csv"] ?? null,
    },
  };
  fs.writeFileSync(path.join(outDir, "B04-ARTIFACTS-MANIFEST.json"), JSON.stringify(manifest, null, 2) + "\n", "utf8");
  console.log("MANIFESTE:", JSON.stringify(manifest.totals));
}
