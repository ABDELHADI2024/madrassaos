// Tests unitaires des contrôles Q28/Q29 (cas limites exigés par la mission).
// Exécution: node --test scripts/audit-blueprint-certification-v2.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { checkQ28, checkQ29, checkWireframe, checkButtonTable, checkPermissionOutcomeTable, checkFormTable, checkSemanticField, checkSubscreenReferences, parseCsv, listSqlFilesRecursive } from "./audit-blueprint-certification-v2.mjs";

const fiches = new Set(["BP-GRP-001", "BP-PAR-002"]);
const circuitIds = new Set(["CIRC-01", "CIRC-16"]);
const entityNames = new Set(["students", "school_invoices", "grades"]);
const migrationTables = new Set(["hr_employees", "students"]);
const entityIndex = new Map([["students", "17.2.7"], ["school_invoices", "17.2.9"], ["grades", "17.2.24"]]);

// ---------- Q28 : références internes ----------
test("Q28 — aucune référence et aucune justification => NOT_TESTED (jamais PASS)", () => {
  const r = checkQ28({ secA: "- Point de sortie : déconnexion.", secH: "", fiches, circuitIds });
  assert.equal(r.verdict, "NOT_TESTED");
});

test("Q28 — aucune référence avec justification explicite => NON_APPLICABLE", () => {
  const r = checkQ28({ secA: "", secH: "Aucune destination externe : cet écran est une page finale.", fiches, circuitIds });
  assert.equal(r.verdict, "NON_APPLICABLE");
  assert.match(r.evidence, /justification/i);
});

test("Q28 — une référence valide => PASS_DOCUMENTAIRE", () => {
  const r = checkQ28({ secA: "", secH: "| Tableaux/liste → action de ligne → détail ou modale | ID | — | Détail/modale ou refus |", fiches, circuitIds });
  // pas de BP dans cet exemple; ajouter une référence valide explicite
  const r2 = checkQ28({ secA: "Voir BP-PAR-002.", secH: "", fiches, circuitIds });
  assert.equal(r2.verdict, "PASS_DOCUMENTAIRE");
  assert.match(r2.evidence, /BP-PAR-002/);
  assert.ok(["NOT_TESTED", "NON_APPLICABLE"].includes(r.verdict));
});

test("Q28 — une référence inconnue => FAIL", () => {
  const r = checkQ28({ secA: "Voir BP-INCONNU-999.", secH: "", fiches, circuitIds });
  assert.equal(r.verdict, "FAIL");
  assert.match(r.evidence, /BP-INCONNU-999/);
});

test("Q28 — plusieurs références dont une seule inconnue => FAIL (toutes vérifiées)", () => {
  const r = checkQ28({ secA: "Voir BP-GRP-001 et BP-PAR-002 et CIRC-99.", secH: "", fiches, circuitIds });
  assert.equal(r.verdict, "FAIL");
  assert.match(r.evidence, /CIRC-99/);
});

test("Q28 — références valides BP + CIRC => PASS_DOCUMENTAIRE", () => {
  const r = checkQ28({ secA: "Voir BP-GRP-001.", secH: "Circuit CIRC-16.", fiches, circuitIds });
  assert.equal(r.verdict, "PASS_DOCUMENTAIRE");
  assert.match(r.evidence, /BP-GRP-001/);
  assert.match(r.evidence, /CIRC-16/);
});

// ---------- Q29 : tables et contrats §17 ----------
test("Q29 — aucune table avec justification => NON_APPLICABLE", () => {
  const r = checkQ29({ secA: "Sources : aucune table consultée.", secC: "", secF: "", secJ: "", entityNames, migrationTables });
  assert.equal(r.verdict, "NON_APPLICABLE");
});

test("Q29 — aucune table sans justification => NOT_TESTED", () => {
  const r = checkQ29({ secA: "- Objectif : écran de navigation.", secC: "Composition libre.", secF: "", secJ: "", entityNames, migrationTables });
  assert.equal(r.verdict, "NOT_TESTED");
});

test("Q29 — une table valide mappée et documentée §J => PASS_DOCUMENTAIRE", () => {
  const r = checkQ29({
    secA: "Sources : Tables `students`, `grades`.",
    secC: "Liste des `students`.",
    secF: "Tableau `students`.",
    secJ: "Sources métier : students, grades.",
    entityNames, migrationTables, entityIndex,
  });
  assert.equal(r.verdict, "PASS_DOCUMENTAIRE");
  assert.match(r.evidence, /students/);
  assert.match(r.evidence, /17\.2\.7/);
});

test("Q29 — plusieurs tables dont une seule avec contrat §17 => NOT_TESTED", () => {
  const r = checkQ29({
    secA: "Sources : Tables `students`, `table_inconnue_a`.",
    secC: "", secF: "",
    secJ: "Sources métier : students, table_inconnue_a.",
    entityNames, migrationTables, entityIndex,
  });
  assert.equal(r.verdict, "NOT_TESTED");
  assert.match(r.evidence, /table_inconnue_a/);
});

test("Q29 — table présente dans les migrations mais sans contrat §17 => NOT_TESTED (cas D2 hr_employees)", () => {
  const r = checkQ29({
    secA: "Sources : Tables `hr_employees`.",
    secC: "", secF: "",
    secJ: "Sources métier : hr_employees.",
    entityNames, migrationTables, entityIndex,
  });
  assert.equal(r.verdict, "NOT_TESTED");
  assert.match(r.evidence, /hr_employees/);
});

test("Q29 — table mappée §17 mais non documentée dans §J => NOT_TESTED", () => {
  const r = checkQ29({
    secA: "Sources : Tables `students`.",
    secC: "Liste `students`.",
    secF: "",
    secJ: "Aucune mention de la table ici.",
    entityNames, migrationTables, entityIndex,
  });
  assert.equal(r.verdict, "NOT_TESTED");
  assert.match(r.evidence, /non documentée/i);
});

test("Q29 — table mentionnée sans relation documentée (§J vide de la table) => NOT_TESTED", () => {
  const r = checkQ29({
    secA: "Sources : Tables `grades`.",
    secC: "", secF: "",
    secJ: "Périmètre : école uniquement.",
    entityNames, migrationTables, entityIndex,
  });
  assert.equal(r.verdict, "NOT_TESTED");
});

test("Q29 — des noms de colonnes snake_case ne deviennent pas des tables candidates", () => {
  const r = checkQ29({
    secA: "- Objectif : valider une demande.", secC: "", secF: "",
    secJ: "Colonnes utilisées : `student_id`, `decision_by`, `requested_class_id`.",
    entityNames, migrationTables, entityIndex,
  });
  assert.equal(r.verdict, "NOT_TESTED");
  assert.doesNotMatch(r.evidence, /table\(s\) sans contrat/);
});

test("Q29 — une table explicitement citée sans contrat reste NOT_TESTED", () => {
  const r = checkQ29({
    secA: "- Sources : Tables `waiting_lists`.", secC: "", secF: "",
    secJ: "Source métier : `waiting_lists`.", entityNames, migrationTables, entityIndex,
  });
  assert.equal(r.verdict, "NOT_TESTED");
  assert.match(r.evidence, /waiting_lists/);
});

test("Q29 — les entités manipulées sont lues depuis le tableau §J", () => {
  const r = checkQ29({
    secA: "- Sources métier : students, grades.", secC: "", secF: "",
    secJ: "| Entités manipulées | `students` ; `grades` |",
    entityNames, migrationTables, entityIndex,
  });
  assert.equal(r.verdict, "PASS_DOCUMENTAIRE");
});

test("Q29 — l'absence de données individuelles n'est pas une justification NON_APPLICABLE", () => {
  const r = checkQ29({
    secA: "- Nom exact : Liste d'abonnements.", secC: "", secF: "",
    secJ: "Périmètre : aucune donnée scolaire individuelle.",
    entityNames, migrationTables, entityIndex,
  });
  assert.equal(r.verdict, "NOT_TESTED");
});

// ---------- parseCsv (support) ----------
test("parseCsv — quotes, virgules internes, lignes vides", () => {
  const rows = parseCsv('a,b\n"1","x,y"\n');
  assert.equal(rows.length, 1);
  assert.equal(rows[0].a, "1");
  assert.equal(rows[0].b, "x,y");
});


test("Q08/Q09 — labeled frame is scoped to its own device block", () => {
  const desktop = `Wireframe desktop (1440 px):\n\`\`\`text\n┌────────────┐\n│ Header     │\n├────────────┤\n│ Menu       │\n│ Content    │\n│ Row 1      │\n│ Row 2      │\n│ Footer     │\n│ Actions    │\n└────────────┘\n\`\`\``;
  assert.equal(checkWireframe(desktop, "desktop").verdict, "PASS_DOCUMENTAIRE");
  assert.equal(checkWireframe(desktop, "mobile").verdict, "NOT_TESTED");
});

test("Q08/Q09 — unrelated long code block and label alone do not pass", () => {
  const unrelated = `Wireframe desktop:\n\`\`\`text\nline1\nline2\nline3\nline4\nline5\nline6\nline7\nline8\nline9\nline10\n\`\`\``;
  const labelOnly = "Wireframe mobile (390px): écran à concevoir.";
  assert.equal(checkWireframe(unrelated, "desktop").verdict, "NOT_TESTED");
  assert.equal(checkWireframe(labelOnly, "mobile").verdict, "NOT_TESTED");
});

test("Q08/Q09 v2.6 — bloc étiqueté de 9 lignes toutes cadrées passe (critère cadre, pas seuil de lignes)", () => {
  const compact = "Wireframe desktop:\n```text\n┌────────────┐\n│ Header     │\n├────────────┤\n│ Menu       │\n│ Content    │\n│ Row        │\n│ Footer     │\n└────────────┘\n```";
  assert.equal(compact.split("\n").length, 11); // cadre + étiquette + fence
  assert.equal(checkWireframe(compact, "desktop").verdict, "PASS_DOCUMENTAIRE");
  const three = "Wireframe mobile:\n```text\n┌──┐\n│ x│\n└──┘\n```";
  assert.equal(checkWireframe(three, "mobile").verdict, "NOT_TESTED");
});

test("Q14 — lignes préfixées BP-…-D01 reconnues (Permission + Succès/Échec renseignés)", () => {
  const d = "| ID | Libellé | Permission | Succès / Échec |\n|---|---|---|---|\n| BP-PAR-002-D01 | Sélectionner | `parent.children.read` | « Action effectuée » |";
  assert.equal(checkPermissionOutcomeTable(d).verdict, "PASS_DOCUMENTAIRE");
  const empty = "| ID | Libellé | Permission | Succès / Échec |\n|---|---|---|---|\n| BP-PAR-002-D01 | Sélectionner |  |  |";
  assert.equal(checkPermissionOutcomeTable(empty).verdict, "NOT_TESTED");
});

test("Q13 — header ID/Libellé works with accented heading", () => {
  const d = "| ID | Libellé | Permission | Résultat attendu |\n|---|---|---|---|\n| D01 | Créer | x.y.write | Créé |";
  assert.equal(checkButtonTable(d).verdict, "PASS_DOCUMENTAIRE");
  assert.equal(checkButtonTable("| Nom | Action |\n|---|---|\n| D01 | Créer |").verdict, "NOT_TESTED");
});

test("Q14 — permission and outcome must contain values in an action row", () => {
  const valid = "| ID | Permission | Résultat attendu |\n|---|---|---|\n| D01 | group.read | Écran visible |";
  const headingsOnly = "| ID | Permission | Résultat attendu |\n|---|---|---|\n| D01 | — | — |";
  assert.equal(checkPermissionOutcomeTable(valid).verdict, "PASS_DOCUMENTAIRE");
  assert.equal(checkPermissionOutcomeTable(headingsOnly).verdict, "NOT_TESTED");
});

test("Q15-Q17 — populated field rows required; headings alone do not pass", () => {
  const valid = "| ID | Champ | Type | Format | Obligatoire | Message d'erreur exact | Effet métier |\n|---|---|---|---|---|---|---|\n| E1 | nom | Texte | 1-50 | Oui | Nom requis | Création |";
  const headingsOnly = "| ID | Champ | Type | Format | Obligatoire | Message d'erreur exact | Effet métier |\n|---|---|---|---|---|---|---|\n| E1 | — | — | — | — | — | — |";
  for (const kind of ["fields", "errors", "persistence"]) {
    assert.equal(checkFormTable(valid, kind).verdict, "PASS_DOCUMENTAIRE");
    assert.equal(checkFormTable(headingsOnly, kind).verdict, "NOT_TESTED");
  }
});

test("B04 Q02/Q03/Q06 semantic fields never PASS from length or label alone", () => {
  for (const [label, value] of [["Nom exact", "Gestion et suivi très complet"], ["Objectif", "Permet de gérer et suivre tout le processus fonctionnel de bout en bout"], ["Prérequis", "Utilisateur connecté avec accès"]]) {
    assert.equal(checkSemanticField(`${label} : ${value}`, label, "§A").verdict, "NOT_TESTED");
  }
  assert.equal(checkSemanticField("Autre : valeur", "Nom exact", "§A").verdict, "NOT_TESTED");
  const bullet = checkSemanticField("- Nom exact : Dossiers du personnel", "Nom exact", "§A");
  assert.equal(bullet.verdict, "NOT_TESTED");
  assert.match(bullet.evidence, /présent/);
  assert.doesNotMatch(bullet.evidence, /absent ou vide/);
});

test("B05 §20 checks authorization but never infers exhaustiveness from §09.2", () => {
  const r = checkSubscreenReferences(["BP-GRP-001"], [], []);
  assert.equal(r.verdict, "NOT_TESTED");
  assert.match(r.evidence, /exhaustivité/i);
  assert.equal(checkSubscreenReferences(["BP-X"], [], ["BP-X"]).verdict, "FAIL");
  assert.equal(checkSubscreenReferences(["BP-GRP-001"], ["/group/private"], []).verdict, "FAIL");
});

// ---------- v2.4 : scan SQL récursif (corrige la fuite readdirSync non récursif) ----------
test("listSqlFilesRecursive — descends into subdirectories, unlike a flat readdirSync", () => {
  const fakeTree = {
    "supabase/live-baseline": [
      { name: "04-tables.sql", isDirectory: () => false },
      { name: "patches", isDirectory: () => true },
    ],
    "supabase/live-baseline/patches": [
      { name: "role-permissions-strict-owner.sql", isDirectory: () => false },
      { name: "README.md", isDirectory: () => false },
    ],
  };
  const fakeFs = { readdirSync: (dir) => fakeTree[dir] ?? [] };
  const fakePath = { join: (...parts) => parts.join("/") };
  const found = listSqlFilesRecursive("supabase/live-baseline", fakeFs, fakePath);
  assert.deepEqual(found.sort(), [
    "supabase/live-baseline/04-tables.sql",
    "supabase/live-baseline/patches/role-permissions-strict-owner.sql",
  ]);
});

test("listSqlFilesRecursive — missing directory returns empty array, not a throw", () => {
  const fakeFs = { readdirSync: () => { throw new Error("ENOENT"); } };
  assert.deepEqual(listSqlFilesRecursive("nowhere"), []);
});

