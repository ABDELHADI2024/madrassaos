import test from "node:test";
import assert from "node:assert/strict";
import { classify, generate, CATEGORIES } from "./classify-b04-not-tested.mjs";

const row = (screen_id, control_id, verdict = "NOT_TESTED", preuve_specifique = "preuve") => ({
  screen_id, control_id, definition: `${control_id} definition`, verdict, preuve_specifique,
  methode: "fixture",
});

test("one primary cause per B04 blocker; Q20 distinguishes missing spec from qualitative review", () => {
  assert.equal(classify(row("BP-X-001", "Q25")), CATEGORIES.owner);
  assert.equal(classify(row("BP-X-002", "Q20", "NOT_TESTED", "aucune modale ID")), CATEGORIES.specification);
  assert.equal(classify(row("BP-X-003", "Q20", "NOT_TESTED", "ID(s) de modale détecté(s)")), CATEGORIES.qualitative);
  assert.throws(() => classify(row("BP-X-004", "Q01")), /Aucune cause prévue/);
});

test("generate rejects missing/duplicate baseline blockers and reconciles 2577 to current", () => {
  const baseline = [];
  const current = [];
  for (let i = 0; i < 142; i++) {
    const r = row(`BP-SYN-${String(i).padStart(3, "0")}`, "Q29");
    baseline.push(r);
    current.push(i < 121 ? { ...r, verdict: "PASS_DOCUMENTAIRE", preuve_specifique: "toutes les tables sont mappées §17 et documentées §J: x→17.2.1" } : r);
  }
  for (let i = 142; i < 2577; i++) {
    const r = row(`BP-SYN-${String(i).padStart(3, "0")}`, "Q10");
    baseline.push(r); current.push(r);
  }
  const result = generate(current, baseline, "");
  assert.equal(result.baselineRows.length, 2577);
  assert.equal(result.currentRows.length, 2456);
  assert.equal(result.changes.length, 121);
  assert.equal(Object.values(result.summary.baseline_categories).reduce((a, b) => a + b, 0), 2577);
  assert.equal(Object.values(result.summary.current_categories).reduce((a, b) => a + b, 0), 2456);
  assert.throws(() => generate(current.slice(1), baseline, ""), /absente du B04 courant/);
  assert.throws(() => generate(current, [...baseline, baseline[0]], ""), /Doublon dans baseline/);
});
