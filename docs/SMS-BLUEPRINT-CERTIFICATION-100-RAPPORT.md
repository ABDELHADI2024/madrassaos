# SMS-BLUEPRINT-CERTIFICATION-100 — Rapport d’audit documentaire v2.3

**Dépôt :** ABDELHADI2024/madrassaos
**Branche PR :** `docs/blueprint-certification-100`
**HEAD exact des sources analysées :** `a5203f3e22c9278bd7e5bf2e4a249a9539c956e4`
**HEAD de la PR vérifié avant la présente mise à jour :** `c6ad375fdae29e907b8384ceeeb054f891b41983` (PR #46 ouverte, non fusionnée, mergeable).
**HEAD de `main` vérifié :** `7dc38451e2cff584c302e979933dd869bb47fbf1`.
**Portée des commits après le commit source :** aucun changement du blueprint, des sources applicatives ou des migrations; changements de rapport, script/tests et artefacts, puis synchronisation du JSON. Les résultats restent rattachés au commit source indiqué, pas présentés comme un audit fonctionnel du HEAD PR.
**HEAD de départ de la révision v2.3 :** `8f93a227d6612dbb8cedf99ac574a51b5e9b5f26`
**Base `main` vérifiée :** `7dc38451e2cff584c302e979933dd869bb47fbf1`
**État de la PR :** ouverte, non fusionnée. Aucun changement sur `main`.
**Date de recalcul :** 2026-12-19

**Blueprint analysé :** `docs/MADRASSAOS-MASTER-BLUEPRINT.md`
- SHA-256 exact du contenu : `feb2b2e8013663af3307043013a72e8514ae8c2c1d0d6eca45e2704ed3e45c32`
- Blob Git exact : `75370eae09ee6d76c993f2d60a02629c6f35560a`
- 40 389 lignes

> Cette certification porte sur les documents. Le développement des pages, les changements applicatifs Supabase et la recette de l’application restent des travaux distincts.

## Verdict

# NO GO — blueprint non certifié à 100 %

Les contrôles sans preuve suffisante restent `NOT_TESTED`; D1–D4, D6, D7 et D9 exigent encore des décisions ou confirmations du propriétaire. Aucun rôle, droit ou contrat métier n’a été déduit par supposition.

## 1. Méthode v2.3

Le script conserve des verdicts séparés : `PASS_DOCUMENTAIRE`, `PASS_HERITAGE`, `NOT_TESTED`, `FAIL`, `A_DECIDER` et `NON_APPLICABLE`.

- **Q08/Q09 :** une étiquette seule ou un bloc de code long ne suffit plus. Le bloc doit suivre l’étiquette desktop/mobile et contenir au moins 10 lignes, dont 3 lignes de cadre UI.
- **Q13 :** l’en-tête est lu cellule par cellule après normalisation des accents; il faut bien les colonnes `ID` et `Libellé` ainsi qu’une ligne D.
- **B05 §19 :** les routes de chaque rôle sont comparées à l’ensemble route/rôle exact du catalogue §09.2. Une liste exhaustive n’élargit pas les autorisations; elle reproduit la source canonique.
- **D4/B06 :** l’extraction de codes de permission ne vaut pas certification. Avec D4 ouverte, zéro permission est certifiée.
- Les contrôles fondés sur une simple présence de mot, un seuil de longueur ou une route cible ne prouvent ni le sens métier ni l’implémentation. Q02, Q03 et Q06 sont maintenant `NOT_TESTED` sans source indépendante de validation sémantique. Les contrôles Q10–Q12, Q18–Q19, Q22–Q24 et Q26–Q27 ne passent plus à partir de libellés ou mots-clés seuls. §20 vérifie l’autorisation de chaque référence connue, mais reste `NOT_TESTED` pour l’exhaustivité, faute de relation canonique sous-écran→route parente.

## 2. Résultats courants — source : `audit-global.json`

| Lot | Résultat recalculé |
|---|---|
| B05 — 1 080 lignes | 151 `PASS_DOCUMENTAIRE`, 46 `PASS_HERITAGE`, 856 `NOT_TESTED`, 0 `FAIL`, 27 `A_DECIDER` |
| B04 — 4 380 contrôles | 1 460 `PASS_DOCUMENTAIRE`, 343 `NON_APPLICABLE`, 2 577 `NOT_TESTED`, 0 `FAIL` |
| B06 — 244 sous-modules | rôles : 220 définis par source / 24 à décider ; permissions : 244 extraites / 0 certifiée ; données : 181 lignes de sous-modules avec contrat §17 / 47 lignes sans contrat (22 identifiants distincts) / 16 à décider ; circuits : 243 identifiés / 1 à décider |
| D7 — 146 routes | 90 routes exactes présentes dans le code ; 56 routes documentées et suivies comme cibles de développement |

B04 Q08 : 33 PASS / 113 `NOT_TESTED` ; Q09 : 46 PASS / 100 `NOT_TESTED` ; Q13 : 146 PASS. Q02/Q03/Q06, Q10–Q12, Q18/Q19, Q22–Q24, Q25–Q27 et Q20 avec modale ont été rétrogradés à `NOT_TESTED` faute de preuve sémantique ou structurée suffisante. Q14 n’est PASS que si des lignes D contiennent des valeurs non vides de permission et de résultat; Q15–Q17 exigent des valeurs remplies dans les cellules de formulaire pertinentes; D4 empêche toujours de certifier la nomenclature. Les 343 `NON_APPLICABLE` restent une catégorie distincte et ne sont pas comptés comme PASS.

Les 27 inventaires B05 §19 couvrent les 396 couples rôle-route présents en §09.2. Ces comparaisons documentaires ne certifient pas l’application. Les lignes §20 vérifient les références et permissions connues, sans conclure sur leur exhaustivité. Les contrôles B05 sans référence canonique déterministe restent `NOT_TESTED`; les 27 lignes de permissions §38 restent `A_DECIDER` (D4).

**D5 — contrôle d’autorisation vérifié :** 182 références BP en §20 ont été comparées à §09.2; aucune ne pointe vers un écran non autorisé. Cela confirme les autorisations de ces références, mais pas l’exhaustivité de l’inventaire §20; les 27 lignes §20 restent donc `NOT_TESTED` sur l’exhaustivité.
**D8 résolu :** les six contradictions de routes annoncées ont été alignées à §09.2; les six lignes B05 correspondantes ont une preuve de comparaison. Aucune contradiction résiduelle n’est signalée par le contrôle exact.

### Limites des artefacts et reproductibilité

Le blueprint, le CSV B05 source, le script et les sources nécessaires à l’audit ont été récupérés depuis le HEAD exact `a5203f3e22c9278bd7e5bf2e4a249a9539c956e4`. Les 186 fichiers SQL (170 migrations, 6 baseline, 20 live-baseline) ont été audités; le script en extrait 143 tables de migration. Pour D7, l’arbre Git récursif exact fournit les chemins des 100 fichiers `page.tsx`/`route.ts` utilisés par le contrôle d’existence. Deux exécutions complètes ont produit les cinq sorties B04/B05/B06/D7/JSON identiques octet par octet. Les CSV B06 et D7 recalculés sont identiques aux artefacts publiés. Les contenus applicatifs n’ont pas été exécutés ni évalués fonctionnellement.

## Décisions propriétaire

Le registre détaillé des questions, sources examinées, options étayées, risques et informations manquantes est publié dans [`DECISIONS-PROPRIETAIRE.md`](blueprint-audit-100/DECISIONS-PROPRIETAIRE.md). Les 47 lignes B06 sans contrat §17 correspondent à 22 identifiants distincts; les 16 lignes RH en `A_DECIDER` sont comptées séparément.

## 3. Corrections de contenu apportées au blueprint (cette session)

Corrections de contenu, **sourcées et non inventées** :

- **B05 §19 harmonisé pour les 27 rôles avec le catalogue §09.2.** Les 396 couples rôle-route de l’inventaire canonique sont reportés en §19 dans les listes exhaustives. Cela complète les 21 inventaires partiels et conserve les six corrections D8 déjà faites (R09/R10/R14/R21/R26/R27 : 60/60, 60/60, 11/11, 2/2, 19/19, 19/19). Les autorisations proviennent exclusivement de la colonne Rôle de §09.2; aucun droit n’a été ajouté par interprétation.

- **Bug D5 §20 (hérité de `8347a8c`) corrigé.** L'insertion « Sous-écrans rattachés aux routes §19 »
  utilisait un appariement par préfixe qui ajoutait, chez 7 rôles (R03–R08, R21), des écrans que le
  rôle n'accède pas selon §09.2 (ex. BP-GRP-008 `/group/members` réservé `group_owner`, listé chez
  R03 `group_director` ; BP-SCH-058 `/school/tasks` chez R21 `staff`). **27 références BP
  inaccessibles supprimées** en ne conserv que les écrans dont la colonne Rôle §09.2 inclut le rôle.
  Aucun rattachement inventé : le filtre utilise la source canonique §09.2.

Les insertions D5 §17/§18 (entités des écrans §19) sont vérifiées correctes (elles listent des
entités §17, sans logique d'accès rôle) et conservées.

---

## 4. Décisions propriétaires restantes (sources ne permettant pas de trancher)

Aucune n'a été inventée. Pour chacune : emplacement, manque, options étayées, conséquences, question.

### D1 — Rôles des 24 sous-modules
- **Emplacement :** §12 (rôles génériques « Selon les politiques RLS du pôle »), §31.5 (24 lignes).
  Sous-modules : PED-ORI-01..04, COM-SRV-02, COM-SRV-04, LOG-FAC-03, PIL-REP-01/03/04, PIL-OBJ-01/03,
  PIL-RSK-01/02/04, DOC-API-01..05, SEC-BCP-01..04.
- **Preuve d'absence :** §12 générique ; `FUNCTIONAL-COVERAGE-V4.csv` (`roles_authorises = « Selon les
  politiques RLS du pôle »`) ; `docs/arch-027/05-MATRICE-244-SOUSMODULES.md` (aucune colonne rôle).
- **Options :** (a) rattacher aux rôles du pôle voisins (risque de sur-autorisation RLS) ; (b) fiches
  dédiées en phase 02 nommant les rôles (report de la permission).
- **Question unique :** pour chaque famille, quels rôles R01–R27 sont initiateur/lecteur/modificateur/validateur ?

### D2 — Entité RH : `school_hr_employees`, `hr_employees` et §17.2.40
- **Sources relues :** §12 et §31.5 citent `school_hr_employees`; §17.2.40 nomme `hr_employees_contracts_leaves` comme table composite `[EXISTANT]` et décrit des champs et relations vers `hr_employees`, `hr_contracts`, `hr_leaves` et `hr_payroll`.
- **Schémas SQL :** les 186 fichiers migrations/baselines contiennent `CREATE TABLE` pour `hr_employees`, `hr_contracts` et `hr_leaves`; aucune table ou vue `school_hr_employees` ou `hr_employees_contracts_leaves` n’est définie dans ces sources. La migration crée notamment `hr_employees` avec une FK `school_id`, et `hr_contracts`/`hr_leaves` avec `employee_id` vers `hr_employees`.
- **Contradiction restante :** §17.2.40 marque l’entité composite `[EXISTANT]`, mais les sources SQL montrent des tables normalisées distinctes et ne déclarent pas l’entité composite. Elles ne prouvent pas si le nom composite désigne un regroupement fonctionnel ou une table/view manquante.
- **Options appuyées :** (a) préciser que §17.2.40 est un regroupement métier des tables physiques et rattacher `school_hr_employees` à `hr_employees`; (b) corriger §17.2.40 et §12 pour documenter séparément les tables physiques; (c) conserver `school_hr_employees` comme entité distincte seulement si son schéma est fourni.
- **Risque :** un mauvais rattachement rendrait incohérents le contrat de données et les liens rôle/RLS.
- **Question propriétaire :** `school_hr_employees` désigne-t-elle `hr_employees` (avec §17.2.40 comme regroupement métier des tables RH), ou une entité séparée ?
- **Supabase :** aucune connexion ni écriture n’a été nécessaire dans cette reprise; analyse SQL documentaire uniquement.

### D3 — Circuit « Rentrée (N+1) » sans identifiant
- **Emplacement :** §12 PED-ADM-05 « Circuit : Rentrée (N+1) » ; §31.5 idem ; §16 ne définit que
  CIRC-01..20, aucun ne porte ce nom (recherche `git log -S` incluse).
- **Options :** (a) créer CIRC-21 (réinscription/bascule d'année) ; (b) rattacher à CIRC-02 (Admission).
- **Question unique :** la rentrée N+1 est-elle un circuit autonome ou une étape de l'Admission ?

### D4 — Nomenclature canonique des permissions (17 rôles en §38)
- **Emplacement :** §05 §38 des rôles R10–R27 (codes `school.classes.write`, `school.finance.fees.read`,
  `portal.parent.invoices.read`…) contre §14.7 régénérée depuis §D (codes `finance.read`,
  `parent.children.read`…).
- **Options :** (a) §38 fait foi (aligner §14.7/fiches) ; (b) §D/§14.7 fait foi (réécrire §38) ;
  (c) table de correspondance explicite.
- **Conséquences :** touche la matrice d'autorisation réelle (`role_permissions`, RLS, phase dev) —
  un mauvais choix crée des refus ou des accès indus. **Tant que D4 est ouverte, 0 permission certifiée.**
- **Question unique :** quelle nomenclature de codes de permission est canonique ?

### D6 — Éléments éditoriaux
- §19 énumère les parcours 1, 2, 3, 5–13 : **le parcours 4 est absent** des sources.
- §16.6 porte deux circuits (5 et 6).
- **Questions :** parcours 4 supprimé/renuméroté/(re)créé ? §16.6 renuméroté ou « 16.6bis » ?

### D7 — Confirmation des 56 routes cibles de développement
- **Question unique :** confirmer que les 56 routes définies au blueprint mais absentes du code restent
  des cibles de phase dev (récommandé) plutôt que d'être retirées du périmètre certifié.

### D8 — Résolu par la source canonique §09.2
Les six listes §19 en conflit ont été alignées sur les couples route/rôle du tableau §09.2 :
R09/R10 remplacent le joker `/school/logistics/*` par les routes exactes permises ; R14/R21 ne
listent plus `/school/tasks`, qui n'autorise pas ces rôles ; R26/R27 utilisent les routes du catalogue
(`/portal/parent/calendar`, `/portal/student/assignments` et `/portal/student/calendar`) au lieu des
routes orphelines. Les listes contiennent désormais tous les écrans autorisés pour chaque rôle,
selon la comparaison exacte du script. B05 ne signale plus de FAIL pour ces six fiches.

**Source vérifiée :** tableau §09.2 (route et colonne Rôle), comparé à chaque liste §19 de la même
fiche ; priorité de source fixée en §00.5. D8 est clos sans élargir le catalogue ni les permissions.

### D9 — NOUVEAU : 47 tables citées sans contrat d'entité §17
- **Constat :** 47 sous-modules citent en §12/§31.5 des tables absentes des 45 contrats §17.2.
  Parmi elles, certaines **existent en migrations** (`school_fee_schedules`, `grade_entries`,
  `canteen_menus`, `canteen_reservations`, `school_scholarships`, `guardian_relationships`,
  `homework_assignments`, `parent_authorizations`, `hr_employees`, `hr_contracts`, `hr_leaves`) et
  d'autres **nexistent nulle part** (`school_posts`, `school_services`, `admission_forms`,
  `admission_documents`, `waiting_lists`, `school_discounts`, `school_sibling_rules`,
  `canteen_diets`, `canteen_consumption`).
- **Options :** (a) créer les contrats §17 manquants pour les tables réelles ; (b) corriger les renvois
  §12 vers les entités §17 existantes ; (c) retirer les renvois fantômes.
- **Question unique :** pour chaque table citée, contrat §17 à créer, renvoi à corriger, ou à retirer ?

---

## 5. Contrôles exécutés et résultats

| Vérification locale dans l’espace de travail partiel | Résultat |
|---|---|
| `node --check scripts/audit-blueprint-certification-v2.mjs` | PASS |
| `node --test scripts/audit-blueprint-certification-v2.test.mjs` | PASS — 21/21, dont les nouveaux cas Q02/Q03/Q06, Q14, Q15–Q17 et §20 |
| Audit v2 complet sur blueprint, CSV, migrations et arborescence de routes du HEAD source | PASS; B04/B05/B06/D7/JSON générés deux fois et byte-identical |
| `node --test scripts/check-v2.mjs` | NOT RUN valide — l’exécution dans le snapshot partiel s’arrête sur `ENOENT: catalogue/historique.json`, absent du snapshot |
| `git diff --check` | PASS |
| `pnpm test` | NOT RUN — le checkout local partiel ne contient pas de `package.json` ni les dépendances |
| Sources B06/D7 | PASS — 186 fichiers SQL analysés; 100 chemins applicatifs pris dans l’arbre Git du HEAD exact; B06/D7 régénérés et identiques aux CSV publiés |

Checks GitHub sur le HEAD source analysé `a5203f3e22c9278bd7e5bf2e4a249a9539c956e4` : **PASS** — SMS PRO validation `50499712489`, Phase 1 validation `50499712446`, Web + Mobile dependency validation `50499712494`. Vercel est également **success** sur ce SHA. Les checks du HEAD final après mise à jour des métadonnées du script et du rapport sont relevés dans la description de la PR.

Checks GitHub vérifiés sur le HEAD de la PR avant cette publication `8f93a227d6612dbb8cedf99ac574a51b5e9b5f26` : SMS PRO validation (`50504271054`), Phase 1 validation (`50504271084`), Web + Mobile dependency validation (`50504271086`) et Vercel **success**. Ces résultats ne sont pas attribués au nouveau HEAD; la PR sera relue après publication.

## 6. Limites de l'audit

1. **B04 est documentaire.** Les PASS indiquent que les critères contrôlés sont explicités ou reliés à une source; ils ne prouvent pas le comportement de l’application ni l’exécution historique des tests qualitatifs §35.7.
2. **B05 conserve 856 NOT_TESTED.** Les responsabilités, menus, conditions métier et autres détails qui n’ont pas de source canonique déterministe restent non certifiés. Les décisions D1–D4, D6, D7 et D9 sont ouvertes.
3. **Limite de D7 :** le contrôle certifie uniquement l’existence exacte des fichiers de route dans l’arbre Git; il ne teste ni leur contenu ni leur comportement. Les 100 chemins applicatifs ont été lus dans l’arbre de `a5203f3e…`.
4. **Pas d’écriture Supabase, migration ou changement applicatif.** Le lot porte uniquement sur le blueprint, le script d’audit, ses tests et les artefacts documentaires.

## 7. Reproduction

```bash
# Depuis la racine du dépôt, sur docs/blueprint-certification-100 :
node --check scripts/audit-blueprint-certification-v2.mjs
node --test scripts/audit-blueprint-certification-v2.test.mjs
node scripts/audit-blueprint-certification-v2.mjs \
  docs/MADRASSAOS-MASTER-BLUEPRINT.md \
  docs/lot-05/B05-MATRICE-AUDIT-ROLES-023.csv \
  docs/blueprint-audit-100 \
  a5203f3e22c9278bd7e5bf2e4a249a9539c956e4 2026-12-19
node --test scripts/check-v2.mjs
pnpm test
git diff --check
```

Le §2 est le résumé courant. Les lignes d’historique plus bas sont explicitement étiquetées comme anciennes. Le SHA-256 et le blob Git du blueprint sont consignés dans `audit-global.json`; le HEAD source et la date sont passés comme arguments pour garder la génération reproductible.

---

## 8. Historique des chiffres (étiqueté « avant correction » — NE PAS utiliser comme résultat courant)

> Ces chiffres appartiennent aux états précédente de la mission. Ils sont conservés pour traçabilité
> uniquement ; la source unique des résultats actuels est le §2 ci-dessus.

### Avant correction v2.1 (audit v2, HEAD `8347a8c`, 2026-12-18/19) — *avant correction*
- B05 : 1 038 PASS (heuristiques incluses) / 0 FAIL / 42 NOT TESTED — **méthode révisée** : les
  heuristiques lexicales et seuils de mots ne certificaient rien ; revisés en v2.1 → 124 PASS_DOCUMENTAIRE
  + 47 PASS_HERITAGE / 6 FAIL / 27 A_DECIDER / 876 NOT_TESTED.
- B04 : 4 370 PASS documentaires / 10 NOT TESTED — **méthode révisée** : Q28 (liste vide) et Q29
  (some→toutes) corrigeaient des PASS à tort ; Q30 séparé documentaire/dev. v2.1 → 2 779 PASS_DOCUMENTAIRE
  / 343 NON_APPLICABLE / 1 258 NOT_TESTED / 0 FAIL.
- B06 : « 244/244 permissions résolues » — **affirmation corrigée** : extraction ≠ certification ; D4
  ouvert ⇒ 0 permission certifiée, 244 extraites. Données 228+16 → 181+47+16 (extraction précise).
- D7 : 84 présents / 62 cibles — **méthode corrigée** : comparaison exacte (query séparée, `[id]`) ⇒
  90 présents / 56 cibles.

### Audits antérieurs (rapports 023/024) — *avant correction*
- 023 : B05 155 PASS / 925 NOT TESTED ; B04 4 380 PASS inscrits (preuves génériques) ; B06 non clos.
- 024 : re-vérification structurelle, verdict NO GO confirmé.

---

## 9. Fichiers modifiés par cette session

| Fichier | Nature |
|---|---|
| `scripts/audit-blueprint-certification-v2.mjs` | v2.3 : rétrogradation des critères non sémantiques; §20 ne prétend plus à l’exhaustivité; Q08/Q09 scoppés, Q13 accentué; SHA/blob/HEAD/date dans le JSON |
| `scripts/audit-blueprint-certification-v2.test.mjs` | 21 tests; nouveaux cas sémantiques Q02/Q03/Q06, Q14, Q15–Q17 et exhaustivité §20 |
| `docs/MADRASSAOS-MASTER-BLUEPRINT.md` | D5 préservé; listes §19 des 27 rôles alignées sur §09.2, D8 conservé |
| `docs/blueprint-audit-100/B05-MATRICE-REVISEE.csv` | 1 080 lignes, nouvelles preuves §19, comptes v2.3 |
| `docs/blueprint-audit-100/B04-4380-CONTROLES.csv` | 4 380 contrôles régénérés avec preuves Q02/Q03/Q06, Q08/Q09 et contrôles stricts |
| `docs/blueprint-audit-100/B06-RESOLUTION.csv` | recalculé depuis §12/§17/§31.5 et les 186 sources SQL; identique au publié |
| `docs/blueprint-audit-100/D7-ROUTES.csv` | recalculé depuis les 146 fiches et l’arbre Git exact; identique au publié |
| `docs/blueprint-audit-100/audit-global.json` | date, SHA-256/blob du blueprint et compteurs B04/B05 actualisés; B06/D7 conservés du dernier audit complet |
| `docs/SMS-BLUEPRINT-CERTIFICATION-100-RAPPORT.md` | ce rapport |

**Préservés intacts (travaux préexistants non related à cette mission, non commités) :**
`apps/web/playwright.config.ts`, `apps/web/tests/recipe-school-opening.spec.ts`,
`docs/SMS-BLUEPRINT-CERTIFICATION-026-RESULTATS.md`.

---

## Addendum — Re-vérification indépendante sur clone intégral (2026-12-19)

Un audit tiers en lecture seule, sans droit d'écriture sur le dépôt, a cloné intégralement
`ABDELHADI2024/madrassaos` (branche `docs/blueprint-certification-100`, HEAD `b892c754b73f24ed0b0dba6e59b2f0e0e5a50273`)
et a recalculé B04/B05/B06/D7 à partir des sources réelles, sans dépendre d'un snapshot partiel :

- **HEAD, base et historique confirmés** : `b892c754…` (PR #46), base `main` `7dc38451…`; aucun commit
  entre `a5203f3e` et `b892c754` ne touche le blueprint maître, le code applicatif ou les migrations
  (`git diff --name-only` : seuls rapport, CSV, JSON, registre de décisions, script et tests ont changé).
- **SHA-256/blob du blueprint** : `feb2b2e8…` / `75370eae…` — exacts.
- **Recalcul complet exécuté deux fois** avec le script publié (v2.3) : sorties identiques entre elles
  et identiques octet pour octet aux cinq artefacts publiés dans le dépôt (`B04-4380-CONTROLES.csv`,
  `B05-MATRICE-REVISEE.csv`, `B06-RESOLUTION.csv`, `D7-ROUTES.csv`, `audit-global.json`).
- **`git diff --check`** : propre.
- **`node --test scripts/check-v2.mjs`** : 3/3 PASS (ce test avait échoué dans l'audit précédent faute de
  `catalogue/historique.json`, absent du snapshot partiel alors utilisé).
- **`pnpm install` puis `pnpm test`** : 316 tests passent sur l'ensemble du monorepo
  (`packages/types`, `packages/domain`, `packages/i18n`, `apps/mobile`, `apps/web`) — cette commande
  avait échoué précédemment faute de `package.json` dans le snapshot partiel.
- **D6 reconfirmé par lecture directe** : §19 saute de « Parcours 3 » à « Parcours 5 » (aucun
  « Parcours 4 » dans le texte) ; §16.6 porte bien deux titres distincts (« Circuit 5 — Ressources »
  et « Circuit 6 — Devoir »).
- **D9 reconfirmé par recherche élargie** : les 9 identifiants sans `CREATE TABLE` restent introuvables
  même en élargissant la recherche à `supabase/live-baseline/patches/` (16 fichiers `.sql` non scannés
  par le script v2.3, car `readdirSync` y était non récursif) et à l'ensemble de `apps/` et `packages/`.
  **Correction v2.4 publiée** : scan SQL rendu récursif (`listSqlFilesRecursive`, 2 tests de régression
  ajoutés) — recalcul vérifié strictement sans régression : mêmes 143 tables de migration, mêmes
  compteurs B04/B05/B06/D7, mêmes 4 CSV identiques octet pour octet; seul ajout, un champ informatif
  `migration_sql_files_scanned: 202` (202 fichiers `.sql` réels contre 186 comptés par l'ancien scan
  non récursif — explication de l'écart : 170 migrations + 3 `.sql` directs dans `baseline/` + 13 `.sql`
  directs dans `live-baseline/` + 16 `.sql` dans `live-baseline/patches/` = 202).
- **Limitation signalée** : les identifiants de checks GitHub Actions/Vercel cités dans les échanges
  antérieurs n'ont pas pu être revérifiés par cet audit (API GitHub non authentifiée systématiquement
  rate-limitée dans cet environnement) ; ils ne sont donc ni confirmés ni infirmés ici.

Cet addendum ne modifie aucun verdict B04/B05/B06/D7/D5/D8 et ne tranche aucune décision propriétaire
D1–D4, D6, D7, D9. Il renforce la confiance dans l'exactitude de l'audit existant et corrige une fragilité
méthodologique latente (scan SQL non récursif) qui n'affectait aucun résultat publié à ce jour.

---

## Verdict final

**NO GO — BLUEPRINT NON CERTIFIÉ À 100 %.**

Les corrections documentaires déductibles des sources ont été publiées; B04/B05 sont reproductibles à partir des sources locales disponibles. L’audit complet sur le clone intégral reste à exécuter.
Les décisions propriétaires D1–D4, D6–D7 et D9 restent ouvertes. Les lignes et contrôles sans preuve
suffisante demeurent `NOT_TESTED`; D8 est résolu par §09.2. Aucun élément n'a été inventé pour gonfler
les compteurs.

Dès que D1–D4, D6–D7 et D9 seront tranchées par le propriétaire et reportées depuis leurs sources canoniques,
une nouvelle exécution du script v2 sur le dépôt complet permettra de prononcer — ou non — le
`BLUEPRINT 100 % — CERTIFIÉ`, à condition que tous les compteurs bloquants passent à zéro.

*La certification du blueprint ne préjuge ni du développement des pages, ni de l'achèvement Supabase,
ni de la recette applicative — étapes ultérieures, à mener séparément et à prouver par leur propre
exécution.*
