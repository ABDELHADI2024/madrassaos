#!/usr/bin/env node
// Classification exhaustive des lignes B04 NOT_TESTED.
// Usage: node scripts/classify-b04-not-tested.mjs [current.csv] [baseline.csv] [blueprint.md] [outdir]
// Si baseline.csv est omis, la version B04 précédant la revue est lue par git show.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { parseCsv } from "./audit-blueprint-certification-v2.mjs";

export const BASELINE_SHA = "15aa674413ef04c91ed26fc91ed1689874574ac8";
export const BASELINE_PATH = "docs/blueprint-audit-100/B04-4380-CONTROLES.csv";
export const CATEGORIES = Object.freeze({
  qualitative: "REVUE_QUALITATIVE_HUMAINE",
  specification: "SPECIFICATION_DOCUMENTAIRE_A_COMPLETER",
  owner: "DECISION_PROPRIETAIRE_D4",
  data: "CORRESPONDANCE_DONNEES_CONTRAT_NON_DEMONTREE",
  method: "FAUX_POSITIF_METHODE_AUDIT_CORRIGE",
});

export function classify(row, currentRow = row) {
  const q = row.control_id;
  if (["Q02", "Q03", "Q06", "Q10", "Q11", "Q12", "Q18", "Q19", "Q22", "Q23", "Q24", "Q26", "Q27"].includes(q)) return CATEGORIES.qualitative;
  if (q === "Q20" && /ID\(s\) de modale détecté/i.test(row.preuve_specifique)) return CATEGORIES.qualitative;
  if (q === "Q25") return CATEGORIES.owner;
  if (q === "Q29") {
    if (currentRow?.verdict === "PASS_DOCUMENTAIRE" && /toutes les tables sont mappées §17 et documentées §J/i.test(currentRow.preuve_specifique)) return CATEGORIES.method;
    return CATEGORIES.data;
  }
  if (["Q08", "Q09", "Q14", "Q15", "Q16", "Q17", "Q20"].includes(q)) return CATEGORIES.specification;
  throw new Error(`Aucune cause prévue pour ${row.screen_id}/${q}`);
}

const SOURCE_BY_Q = {
  Q02: "fiche §A, champ Nom exact; comparaison au libellé canonique §09.2",
  Q03: "fiche §A, champ Objectif; §12 pour le sous-module et son périmètre fonctionnel",
  Q06: "fiche §A, champ Prérequis; §09.2 pour rôles/routes; §12 pour rôles/modules",
  Q08: "fiche §B, bloc Wireframe desktop",
  Q09: "fiche §B, bloc Wireframe mobile",
  Q10: "fiche §C, Composition exacte; sous-module §12",
  Q11: "fiche §C, cartes/indicateurs métier; sous-module §12",
  Q12: "fiche §C, listes et sources fonctionnelles; contrats §17 cités",
  Q14: "fiche §D, en-tête et lignes de la table d’actions",
  Q15: "fiche §E, type/format/obligation des champs",
  Q16: "fiche §E, validation et messages d’erreur",
  Q17: "fiche §E, persistance/effet métier/audit",
  Q18: "fiche §F, colonnes et sources des tableaux",
  Q19: "fiche §F, comportements de tri/recherche/filtres/pagination",
  Q20: "fiche §G, identifiants de modales et déclencheurs",
  Q22: "fiche §I, états et règles de transition",
  Q23: "fiche §I, refus et scénarios d’échec",
  Q24: "fiche §J, périmètre et contrôle d’accès; §09.2/§12 selon le rôle",
  Q25: "fiche §D/§J; nomenclature contradictoire §14.7 contre §38 (D4)",
  Q26: "fiche §J, confidentialité et contrôles serveur",
  Q27: "fiche §K, scénarios; exigences documentaires §35.7",
  Q29: "fiche §A/§C/§F/§J, listes explicites de sources; contrat §17",
};

function sectionMap(blueprint) {
  const headings = [...blueprint.matchAll(/^#### (BP-[A-Z0-9-]+) — ([^\n]+)/gm)];
  const fiches = new Map();
  for (let i = 0; i < headings.length; i++) {
    const id = headings[i][1];
    const body = blueprint.slice(headings[i].index, headings[i + 1]?.index ?? blueprint.length);
    const sections = {};
    for (const letter of "ABCDEFGHIJK") {
      const next = String.fromCharCode(letter.charCodeAt(0) + 1);
      const re = new RegExp("\\*\\*" + letter + " —[^\\n]*\\n([\\s\\S]*?)(?=\\n\\*\\*" + next + " —)");
      sections[letter] = body.match(re)?.[1] ?? "";
    }
    fiches.set(id, { sections, heading: headings[i][2].trim() });
  }
  const inventoryStart = blueprint.indexOf("### 09.2");
  const inventoryEnd = blueprint.indexOf("### 09.3", inventoryStart);
  const inventory = blueprint.slice(inventoryStart, inventoryEnd);
  const canonical = new Map();
  for (const m of inventory.matchAll(/^\| (BP-[A-Z0-9-]+) \| ([^|]+) \| `[^`]+` \|/gm)) canonical.set(m[1], m[2].trim());
  return { fiches, canonical };
}

function exactField(section, label) {
  const re = new RegExp("^\\s*[-*]?\\s*" + label + "\\s*:\\s*(.+)$", "mi");
  return section.match(re)?.[1]?.trim() ?? "";
}

function primaryDetail(row, currentRow, fiche, canonical) {
  const q = row.control_id;
  if (["Q02", "Q03", "Q06"].includes(q)) {
    const field = q === "Q02" ? "Nom exact" : q === "Q03" ? "Objectif" : "Prérequis";
    const value = exactField(fiche?.sections.A ?? "", field);
    if (q === "Q02") {
      const canonicalLabel = canonical.get(row.screen_id) ?? "libellé absent";
      const same = value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase() === canonicalLabel.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase();
      return `§A contient « ${value || "champ absent"} »; §09.2 ligne ${row.screen_id} donne « ${canonicalLabel} » (égalité textuelle normalisée: ${same ? "oui" : "non"}). L’égalité ne démontre pas seule la précision métier.`;
    }
    if (q === "Q03") return `§A contient « ${value || "champ absent"} »; aucune source indépendante par écran ne prouve que cet objectif est complet et exact.`;
    return `§A contient « ${value || "champ absent"} »; §09.2 renseigne les rôles autorisés, mais ne démontre pas à lui seul les préconditions d’authentification, de module et de périmètre.`;
  }
  if (q === "Q08" || q === "Q09") return `La preuve du CSV indique le nombre de lignes/éléments du bloc §B et le seuil v2.5; wireframe documentaire à compléter ou à justifier.`;
  if (q === "Q14" || ["Q15", "Q16", "Q17"].includes(q)) return `La preuve du CSV décrit les colonnes/lignes structurées absentes ou insuffisantes dans §${q === "Q14" ? "D" : "E"}; le contenu doit être précisé ou justifié NON_APPLICABLE.`;
  if (q === "Q20" && /ID\(s\) de modale détecté/i.test(row.preuve_specifique)) return `Un ID de modale existe en §G, mais le lien entre action, déclencheur et comportement attendus nécessite une revue qualitative.`;
  if (q === "Q20") return `§G ne fournit ni ID de modale relié à une action ni justification NON_APPLICABLE; compléter ou justifier la fiche.`;
  if (q === "Q25") return `Des codes sont extraits de §D/§J, mais le référentiel canonique reste indéterminé entre §14.7/fiches et §38 (D4).`;
  if (q === "Q29") {
    if (/sans contrat §17/i.test(row.preuve_specifique)) return `La fiche cite explicitement la/les source(s) ci-après mais aucune correspondance certifiée §17 n’est établie: ${row.preuve_specifique}.`;
    if (/non documentée/i.test(row.preuve_specifique)) return `Une entité §17 est identifiée, mais sa relation avec l’écran n’est pas documentée dans §J: ${row.preuve_specifique}.`;
    return `La fiche ne fournit pas une liste explicite de tables/sources suffisante pour établir le lien écran↔contrat: ${row.preuve_specifique}.`;
  }
  return `La preuve du CSV renvoie à ${SOURCE_BY_Q[q]} et indique pourquoi la présence textuelle ne suffit pas: ${row.preuve_specifique}.`;
}

function followup(row, category) {
  const q = row.control_id;
  if (category === CATEGORIES.owner) return "Décision propriétaire D4 : choisir §38, §14.7/fiches ou une correspondance formelle.";
  if (category === CATEGORIES.data) return "Identifier la source métier exacte; documenter le contrat §17 et le lien dans §J, ou fournir une justification explicite d’absence.";
  if (category === CATEGORIES.specification) {
    if (["Q08", "Q09"].includes(q)) return "Compléter le wireframe demandé ou justifier explicitement pourquoi ce contrôle est NON_APPLICABLE.";
    if (q === "Q20") return "Documenter l’ID, le déclencheur et son lien à l’action; sinon donner une justification NON_APPLICABLE.";
    return "Compléter les cellules attendues du tableau §D/§E avec des valeurs vérifiables, ou justifier NON_APPLICABLE.";
  }
  if (q === "Q27") return "Faire une revue humaine des cas et résultats négatifs de §K; recette de l’application séparée si le comportement doit être certifié.";
  if (q === "Q02") return "Comparer le nom métier à la source canonique indépendante et confirmer qu’il est suffisamment précis.";
  if (q === "Q03") return "Faire relire l’objectif contre la définition produit canonique du sous-module.";
  if (q === "Q06") return "Faire relire les préconditions contre rôles, module, contexte et règles d’accès canoniques.";
  if (["Q10", "Q11", "Q12"].includes(q)) return "Revue métier de la composition/cartes/listes et des sources fonctionnelles contre §12/§17.";
  if (["Q18", "Q19"].includes(q)) return "Revue des colonnes, sources et comportements de tableau; un test d’application n’est requis que pour certifier le fonctionnement réel.";
  if (["Q22", "Q23"].includes(q)) return "Revue humaine des états, transitions, refus et résultats contre les règles métier.";
  if (["Q24", "Q26"].includes(q)) return "Revue de sécurité/périmètre contre les sources canonique et les contrôles serveur; ne pas inférer de droits.";
  return "Revue qualitative de la source indiquée; conserver NOT_TESTED jusqu’à preuve directe.";
}

function sourceResponse(row, category, currentRow) {
  if (category === CATEGORIES.method) return "L’ancienne détection comptait des colonnes/rôles snake_case comme tables; les listes explicites §A/§J et les contrats §17 établissent maintenant une correspondance directe.";
  if (["Q02", "Q03", "Q06"].includes(row.control_id)) return "Le champ existe dans §A (la regex v2.3 ne reconnaissait pas la puce Markdown); sa conformité sémantique n’est pas démontrée par le texte seul.";
  if (row.control_id === "Q25") return "Codes présents mais aucune nomenclature canonique choisie; extraction ≠ certification.";
  if (row.control_id === "Q29" && /sans contrat §17/i.test(row.preuve_specifique)) return "Source explicitement nommée, mais contrat §17 ou correspondance écran/contrat manquant.";
  if (row.control_id === "Q29" && /aucune table citée/i.test(row.preuve_specifique)) return "Aucune liste explicite n’a été trouvée; la non-citation automatique n’est pas une preuve d’absence métier.";
  if (category === CATEGORIES.specification) return "Le critère de structure documentaire n’est pas satisfait ou n’est pas justifié; aucun verdict de fonctionnement applicatif n’est inféré.";
  return "Source de la fiche consultée; elle contient des éléments, mais ne répond pas entièrement au critère sans revue qualitative.";
}

function csv(rows, headers) {
  const esc = x => `"${String(x ?? "").replaceAll('"', '""')}"`;
  return headers.map(esc).join(",") + "\n" + rows.map(r => headers.map(h => esc(r[h])).join(",")).join("\n") + "\n";
}

export function generate(current, baseline, blueprint) {
  const currentMap = new Map();
  for (const r of current) {
    const k = `${r.screen_id}/${r.control_id}`;
    if (currentMap.has(k)) throw new Error(`Doublon dans B04 courant: ${k}`);
    currentMap.set(k, r);
  }
  const oldRows = baseline.filter(r => r.verdict === "NOT_TESTED");
  const oldMap = new Map();
  for (const r of oldRows) {
    const k = `${r.screen_id}/${r.control_id}`;
    if (oldMap.has(k)) throw new Error(`Doublon dans baseline: ${k}`);
    oldMap.set(k, r);
  }
  if (oldRows.length !== 2577) throw new Error(`Baseline attendue: 2577 NOT_TESTED; trouvées: ${oldRows.length}`);
  const { fiches, canonical } = sectionMap(blueprint);
  const currentNt = current.filter(r => r.verdict === "NOT_TESTED");
  const baselineRows = oldRows.map(r => {
    const k = `${r.screen_id}/${r.control_id}`;
    const now = currentMap.get(k);
    if (!now) throw new Error(`Ligne baseline absente du B04 courant: ${k}`);
    const category = classify(r, now);
    return enrich(r, now, category, fiches, canonical, { baseline: true });
  });
  const currentRows = currentNt.map(r => enrich(r, r, classify(r, r), fiches, canonical, { baseline: false }));
  const changes = oldRows.flatMap(old => {
    const now = currentMap.get(`${old.screen_id}/${old.control_id}`);
    if (now.verdict === old.verdict) return [];
    return [{
      screen_id: old.screen_id, control_id: old.control_id, ancien_verdict: old.verdict, nouveau_verdict: now.verdict,
      ancienne_preuve: old.preuve_specifique, nouvelle_preuve: now.preuve_specifique,
      source_exacte: `docs/MADRASSAOS-MASTER-BLUEPRINT.md — fiche ${old.screen_id} §A/§C/§F/§J et ${now.preuve_specifique.match(/→(17\.2\.\d+)/g)?.join(", ") || "contrat §17 indiqué dans la preuve"}`,
      justification: old.control_id === "Q29"
        ? "L’ancien extracteur classait des noms de colonnes ou rôles snake_case comme tables non mappées; v2.5 ne retient que les listes explicites Sources/Tables/Entités manipulées et exige une correspondance §17 documentée en §J. Le statut passe à PASS uniquement pour cette preuve complète."
        : "v2.6: comparaison déterministe contre source canonique nommée (voir nouvelle_preuve); l’ancien statut NOT_TESTED ne prouvait ni n’infiltrait ce lien — passage à PASS_DOCUMENTAIRE uniquement sur cette preuve.",
    }];
  });
  if (currentRows.length + changes.length !== 2577) throw new Error(`Couverture source invalide: ${currentRows.length} encore NOT_TESTED + ${changes.length} résolus ≠ 2577`);
  const currentKeys = currentRows.map(r => `${r.screen_id}/${r.control_id}`);
  if (new Set(currentKeys).size !== currentKeys.length) throw new Error("Doublon dans les causes courantes");
  const currentCategoryCounts = Object.fromEntries(Object.values(CATEGORIES).filter(c => c !== CATEGORIES.method).map(c => [c, currentRows.filter(r => r.cause_principale === c).length]));
  const baselineCategoryCounts = Object.fromEntries(Object.values(CATEGORIES).map(c => [c, baselineRows.filter(r => r.cause_principale === c).length]));
  // v2.6: le nombre courant est recalculé (règles Q02/Q06/Q08/Q09/Q10/Q11/Q12/Q18/Q19/Q22/Q23/Q24/Q26/Q27
  // resserrées sur preuves structurées contre sources §09.2/§12/§16/§17). Les changements Q29 doivent
  // conserver une preuve complète; tout autre changement doit citer sa nouvelle preuve dans le CSV.
  for (const ch of changes) {
    if (ch.control_id === "Q29" && !(ch.nouveau_verdict === "PASS_DOCUMENTAIRE" && /toutes les tables sont mappées §17 et documentées §J/i.test(ch.nouvelle_preuve))) {
      throw new Error(`Changement Q29 sans preuve complète: ${ch.screen_id}/Q29`);
    }
    if (!ch.nouvelle_preuve || !ch.nouvelle_preuve.trim()) throw new Error(`Changement sans preuve: ${ch.screen_id}/${ch.control_id}`);
  }
  return {
    currentRows, baselineRows, changes,
    summary: { baseline_not_tested: oldRows.length, current_not_tested: currentRows.length, resolved_by_source_and_method_fix: changes.length, baseline_categories: baselineCategoryCounts, current_categories: currentCategoryCounts },
  };
}

function enrich(row, currentRow, category, fiches, canonical, { baseline }) {
  const fiche = fiches.get(row.screen_id);
  const source = SOURCE_BY_Q[row.control_id] ?? "fiche et critère B04";
  const canonName = canonical.get(row.screen_id) ?? "";
  const q02 = row.control_id === "Q02" ? `; §09.2 libellé « ${canonName || "absent"} »` : "";
  const secondary = ["Q02", "Q03", "Q06"].includes(row.control_id) ? "REGEX_V2_3_NE_RECONNAISSAIT_PAS_LES_PUCES_MARKDOWN;CORRIGE_V2_5" : "";
  return {
    screen_id: row.screen_id, control_id: row.control_id, definition: row.definition,
    verdict_baseline: baseline ? row.verdict : "", verdict_actuel: currentRow.verdict,
    preuve_baseline: baseline ? row.preuve_specifique : "", preuve_actuelle: currentRow.preuve_specifique,
    methode_source: row.methode,
    cause_principale: category,
    source_consultee: `docs/MADRASSAOS-MASTER-BLUEPRINT.md — fiche ${row.screen_id} ${source}${q02}`,
    resultat_revue_source: primaryDetail(row, currentRow, fiche, canonical),
    pourquoi_insuffisant: sourceResponse(row, category, currentRow),
    decision_developpement_ou_test_manquante: followup(row, category),
    etiquette_secondaire: secondary,
  };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) {
  const currentPath = process.argv[2] ?? "docs/blueprint-audit-100/B04-4380-CONTROLES.csv";
  let baselineText;
  if (process.argv[3]) baselineText = fs.readFileSync(process.argv[3], "utf8");
  else baselineText = execFileSync("git", ["show", `${BASELINE_SHA}:${BASELINE_PATH}`], { encoding: "utf8" });
  const blueprintPath = process.argv[4] ?? "docs/MADRASSAOS-MASTER-BLUEPRINT.md";
  const outDir = process.argv[5] ?? "docs/blueprint-audit-100";
  const result = generate(parseCsv(fs.readFileSync(currentPath, "utf8")), parseCsv(baselineText), fs.readFileSync(blueprintPath, "utf8"));
  fs.mkdirSync(outDir, { recursive: true });
  const headers = ["screen_id", "control_id", "definition", "verdict_baseline", "verdict_actuel", "preuve_baseline", "preuve_actuelle", "methode_source", "cause_principale", "source_consultee", "resultat_revue_source", "pourquoi_insuffisant", "decision_developpement_ou_test_manquante", "etiquette_secondaire"];
  fs.writeFileSync(path.join(outDir, "B04-NOT-TESTED-CAUSES-BASELINE.csv"), csv(result.baselineRows, headers), "utf8");
  fs.writeFileSync(path.join(outDir, "B04-NOT-TESTED-CAUSES.csv"), csv(result.currentRows, headers), "utf8");
  fs.writeFileSync(path.join(outDir, "B04-VERDICT-CHANGES.csv"), csv(result.changes, ["screen_id", "control_id", "ancien_verdict", "nouveau_verdict", "ancienne_preuve", "nouvelle_preuve", "source_exacte", "justification"]), "utf8");
  fs.writeFileSync(path.join(outDir, "B04-CAUSES-SUMMARY.json"), JSON.stringify({ baseline_sha: BASELINE_SHA, summary: result.summary }, null, 2) + "\n", "utf8");
  console.log(JSON.stringify(result.summary, null, 2));
}
