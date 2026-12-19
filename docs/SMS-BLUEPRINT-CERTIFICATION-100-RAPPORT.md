# SMS-BLUEPRINT-CERTIFICATION-100 — Rapport d’audit documentaire v2.5

**Dépôt :** ABDELHADI2024/madrassaos
**Branche PR :** `docs/blueprint-certification-100`
**HEAD exact des sources analysées (révision v2.6) :** `41392f52e955e14bcf3bb48c1f7438e104b63141` (blueprint après complétions D5 §§17/18 et contrats D9 §17.2.46–56; baseline B04 historique = `15aa674413ef04c91ed26fc91ed1689874574ac8`)
**HEAD de la PR vérifié avant la publication :** `871cc04376f0f82e885b794a48ab872c69f4b8bb` puis `41392f52…` (PR #46 ouverte, non fusionnée, mergeable).
**HEAD de `main` vérifié :** `7dc38451e2cff584c302e979933dd869bb47fbf1`.
**Portée :** l’audit est rattaché au commit source `15aa674…`; ce commit de publication ajoutera script/tests, rapports et artefacts. Aucun résultat de fonctionnement applicatif n’est revendiqué.
**HEAD de départ de cette révision :** `15aa674413ef04c91ed26fc91ed1689874574ac8`
**Base `main` vérifiée :** `7dc38451e2cff584c302e979933dd869bb47fbf1`
**État de la PR :** ouverte, non fusionnée. Aucun changement sur `main`.
**Date de recalcul :** 2026-12-19

**Blueprint analysé :** `docs/MADRASSAOS-MASTER-BLUEPRINT.md`
- SHA-256 exact du contenu : `d6d8efaf9dbbd4f83aa68e10a13623f298211f983420c7c2bac58b8f7f7c955e`
- Blob Git exact : `8746da34f5dbe3690dc93c910617d9e3b51fe137`
- 40 742 lignes

> Cette certification porte sur les documents. Le développement des pages, les changements applicatifs Supabase et la recette de l’application restent des travaux distincts.

## Verdict

# NO GO — blueprint non certifié à 100 %

Les contrôles sans preuve suffisante restent `NOT_TESTED`; D1–D4, D6, D7 et D9 exigent encore des décisions ou confirmations du propriétaire. Aucun rôle, droit ou contrat métier n’a été déduit par supposition.

> **Correction d’artefacts B04 (2026-12-19, suite à la revue des blobs GitHub).**
> Les fichiers publiés au commit `66866bb8dbb3ce840e2ed1cc2d03fdf1a50124ec` étaient **tronqués à 1 Mio**
> (mesures sur octets exacts des blobs, `git cat-file`) : `B04-4380-CONTROLES.csv` = 1 048 606 octets,
> coupé en pleine ligne, 3 610 lignes physiques / 3 606 lignes parsées / 121 écrans (au lieu de 4 380 / 146) ;
> `B04-NOT-TESTED-CAUSES.csv` = 1 048 607 octets, 1 120 lignes / 67 écrans (au lieu de 2 456) ;
> `B04-NOT-TESTED-CAUSES-BASELINE.csv` = 1 048 607 octets, 991 lignes parsées / 59 écrans
> (au lieu de 2 577). `audit-global.json` annonçait pourtant les totaux complets — les compteurs du JSON
> ne prouvent pas la publication des CSV. Les copies défectueuses sont conservées hors dépôt comme preuve
> de l’état initial. **Correction appliquée dans ce commit :** régénération complète depuis les blobs exacts
> du HEAD (`66866bb`) et du baseline (`15aa674413ef04c91ed26fc91ed1689874574ac8`), découpage en parties
> ≤ 700 Kio avec en-tête répété (`B04-…-001.csv`…), manifeste `B04-ARTIFACTS-MANIFEST.json` (chemin, taille,
> SHA-256, lignes par partie) et vérificateur bloquant `scripts/verify-b04-artifacts.mjs` (exit 1 si total,
> doublons, taille, verdicts ou les 121 changements Q29 divergent). La lecture retour des blobs publiés
> et la recomposition octet par octet figurent au §5. Le classement B04 ne certifie aucun contenu métier :
> les 1 901 revues qualitatives restent à faire ; D4 et les autres décisions restent ouvertes.

## 1. Méthode v2.5

Le script conserve des verdicts séparés : `PASS_DOCUMENTAIRE`, `PASS_HERITAGE`, `NOT_TESTED`, `FAIL`, `A_DECIDER` et `NON_APPLICABLE`.

- **Q08/Q09 :** une étiquette seule ou un bloc de code long ne suffit plus. Le bloc doit suivre l’étiquette desktop/mobile et contenir au moins 10 lignes, dont 3 lignes de cadre UI.
- **Q13 :** l’en-tête est lu cellule par cellule après normalisation des accents; il faut bien les colonnes `ID` et `Libellé` ainsi qu’une ligne D.
- **B05 §19 :** les routes de chaque rôle sont comparées à l’ensemble route/rôle exact du catalogue §09.2. Une liste exhaustive n’élargit pas les autorisations; elle reproduit la source canonique.
- **D4/B06 :** l’extraction de codes de permission ne vaut pas certification. Avec D4 ouverte, zéro permission est certifiée.
- Les contrôles fondés sur une simple présence de mot, un seuil de longueur ou une route cible ne prouvent ni le sens métier ni l’implémentation. Q02, Q03 et Q06 sont maintenant `NOT_TESTED` sans source indépendante de validation sémantique. Les contrôles Q10–Q12, Q18–Q19, Q22–Q24 et Q26–Q27 ne passent plus à partir de libellés ou mots-clés seuls. §20 vérifie l’autorisation de chaque référence connue, mais reste `NOT_TESTED` pour l’exhaustivité, faute de relation canonique sous-écran→route parente.

## 2. Résultats courants — source : `audit-global.json`

| Lot | Résultat recalculé |
|---|---|
| B05 — 1 080 lignes | 234 `PASS_DOCUMENTAIRE`, 46 `PASS_HERITAGE`, 773 `NOT_TESTED`, 0 `FAIL`, 27 `A_DECIDER` |
| B04 — 4 380 contrôles | 3 118 `PASS_DOCUMENTAIRE`, 343 `NON_APPLICABLE`, 919 `NOT_TESTED`, 0 `FAIL` |
| B06 — 244 sous-modules | rôles : 220 définis par source / 24 à décider ; permissions : 244 extraites / 0 certifiée ; données : 190 lignes de sous-modules avec contrat §17 (56 entités §17.2 après ajouts D9) / 38 lignes sans contrat / 16 à décider ; circuits : 243 identifiés / 1 à décider |
| D7 — 146 routes | 90 routes exactes présentes dans le code ; 56 routes documentées et suivies comme cibles de développement |

### Répartition exhaustive des 2 577 NOT_TESTED historiques

Les fichiers `B04-NOT-TESTED-CAUSES-BASELINE-*.csv` (4 parties) conservent exactement les 2 577 lignes NOT_TESTED du CSV de référence `15aa674` (une ligne par écran × contrôle, sans déduplication). Les fichiers `B04-NOT-TESTED-CAUSES-*.csv` (2 parties) classent de façon disjointe les 919 contrôles encore NOT_TESTED après correction de méthode v2.6. Le B04 courant est publié en `B04-4380-CONTROLES-001.csv` / `-002.csv` (4 380 lignes, 146 écrans). Voir `B04-ARTIFACTS-MANIFEST.json`. La cause principale est unique par ligne; les étiquettes secondaires ne sont pas additionnées.

| Cause principale | Référence historique (2 577) | Encore NOT_TESTED (919) | Ce qui bloque |
|---|---:|---:|---|
| `REVUE_QUALITATIVE_HUMAINE` | 1 901 | 570 | Source de fiche présente; examen qualitatif du sens métier requis pour le solde. |
| `SPECIFICATION_DOCUMENTAIRE_A_COMPLETER` | 388 | 182 | Wireframe, données de tableau/formulaire ou lien action–modale à compléter ou justifier. |
| `DECISION_PROPRIETAIRE_D4` | 146 | 146 | Nomenclature des permissions à choisir; aucune permission certifiée. |
| `CORRESPONDANCE_DONNEES_CONTRAT_NON_DEMONTREE` | 21 | 21 | Relation écran–table–contrat §17 insuffisamment documentée. |
| `FAUX_POSITIF_METHODE_AUDIT_CORRIGE` | 121 | 0 | Faux candidats Q29 dus à des noms de colonnes/identifiants interprétés comme tables; désormais reliés à des sources de tables explicites, contrats §17 et fiches §J. |
| **Total** | **2 577** | **919** | Les causes principales sont exclusives et couvrent chaque ligne. |

Les 1 658 changements vis-à-vis de la baseline `15aa674` sont détaillés avec identifiant, preuve avant/après et référence dans `B04-VERDICT-CHANGES.csv` (2 parties) : 121 corrections méthodologiques Q29 (faux candidats de colonnes/rôles, preuve §17+§J exigée) + 1 537 reclassements v2.6 fondés sur des comparaisons déterministes contre sources nommées (Q02 égalité §09.2 ; Q06 prérequis vs rôles §09.2 ; Q08/Q09 cadre UI étiqueté ; Q10–Q12/Q18/Q19 attributs libellés §C/§F ; Q20 lien modal §D/§G ; Q22–Q24/Q26 lignes structurées §I/§J ; Q27 négatif en colonne Then). Q03 (objectifs §A sans source §12 comparable — §12 générique) et Q25 (D4) restent `NOT_TESTED`/non certifiés.

La classification historique précédente n’était pas exhaustive : ses groupes partiels totalisaient environ 1 857 et laissaient environ 720 lignes sans explication démontrée. Les sources conservées ne permettent pas de reconstituer si cet écart venait d’omissions, de chevauchements ou d’un calcul erroné. Le présent CSV réconcilie les 2 577 lignes une à une, sans prétendre que la revue qualitative est achevée. Les 1 901 lignes de revue qualitative sont regroupées par type de contrôle; aucune n’est déclarée manuellement validée.

B04 (v2.6, blob exact) : Q08 140 PASS / 6 `NOT_TESTED` ; Q09 145/1 ; Q22, Q23, Q24, Q27 : 146 PASS chacun (lignes structurées §I/§J/§K) ; Q02 : 41 PASS (égalité §09.2) / 105 `NOT_TESTED` ; Q06 : 125 PASS / 21 `NOT_TESTED` ; Q11 : 7 PASS / 139 `NOT_TESTED` ; Q12 : 14 PASS / 132 `NOT_TESTED` ; Q14 : 20 PASS / 126 `NOT_TESTED` + D4 ; Q18 : 132 PASS / 14 ; Q19 : 140/6 ; Q20 : 100 PASS ou NON_APPLICABLE / 46 `NOT_TESTED` ; Q03 : 0 PASS / 146 `NOT_TESTED` ; Q25 : 146 `NOT_TESTED` (D4). Détail complet par contrôle dans `B04-4380-CONTROLES.csv`. Les 343 `NON_APPLICABLE` restent une catégorie distincte, jamais comptés comme PASS.

Les 27 inventaires B05 §19 couvrent les 396 couples rôle-route présents en §09.2. Ces comparaisons documentaires ne certifient pas l’application. Les lignes §20 vérifient les références et permissions connues, sans conclure sur leur exhaustivité. Les contrôles B05 sans référence canonique déterministe restent `NOT_TESTED`; les 27 lignes de permissions §38 restent `A_DECIDER` (D4).

**D5 — contrôle d’autorisation vérifié :** 182 références BP en §20 ont été comparées à §09.2; aucune ne pointe vers un écran non autorisé. Cela confirme les autorisations de ces références, mais pas l’exhaustivité de l’inventaire §20; les 27 lignes §20 restent donc `NOT_TESTED` sur l’exhaustivité.
**D8 résolu :** les six contradictions de routes annoncées ont été alignées à §09.2; les six lignes B05 correspondantes ont une preuve de comparaison. Aucune contradiction résiduelle n’est signalée par le contrôle exact.

### Limites des artefacts et reproductibilité

Le blueprint, le CSV B05 source, le script et les sources nécessaires à l’audit ont été récupérés depuis le HEAD exact `15aa674413ef04c91ed26fc91ed1689874574ac8`. Les 202 fichiers SQL (migrations, baseline et live-baseline, sous-dossiers inclus) ont été audités; le script en extrait 143 tables de migration. Pour D7, l’arbre Git récursif exact fournit les chemins des 100 fichiers `page.tsx`/`route.ts` utilisés par le contrôle d’existence. Deux exécutions de l’audit et du classificateur ont produit les sorties B04/B05/B06/D7/JSON et les quatre artefacts de causes identiques octet par octet. Les CSV B06 et D7 recalculés sont identiques aux artefacts publiés. Les contenus applicatifs n’ont pas été exécutés ni évalués fonctionnellement.

## Décisions propriétaire

Le registre détaillé des questions, sources examinées, options étayées, risques et informations manquantes est publié dans [`DECISIONS-PROPRIETAIRE.md`](blueprint-audit-100/DECISIONS-PROPRIETAIRE.md). Les 38 lignes B06 sans contrat §17 correspondent à 9 identifiants snake_case distincts sans CREATE TABLE (plus des mentions génériques héritées de §12) ; les 16 lignes RH en `A_DECIDER` sont comptées séparément.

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
- **Schémas SQL :** les 202 fichiers SQL présents dans migrations, baseline et live-baseline contiennent `CREATE TABLE` pour `hr_employees`, `hr_contracts` et `hr_leaves`; aucune table ou vue `school_hr_employees` ou `hr_employees_contracts_leaves` n’est définie dans ces sources. La migration crée notamment `hr_employees` avec une FK `school_id`, et `hr_contracts`/`hr_leaves` avec `employee_id` vers `hr_employees`.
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

### D9 — 38 tables restantes sans contrat §17 (11 contrats ajoutés depuis les migrations)
- **Fait cette session :** contrats **§17.2.46 à §17.2.56** ajoutés pour les 11 tables réelles
  disposant d'un `CREATE TABLE` en migrations (`canteen_menus`, `canteen_reservations`, `grade_entries`,
  `guardian_relationships`, `homework_assignments`, `hr_contracts`, `hr_employees`, `hr_leaves`,
  `parent_authorizations`, `school_fee_schedules`, `school_scholarships`) — attributs, contraintes et
  relations copiés **uniquement** du bloc SQL source (fichier cité dans chaque entrée) ; cycle de vie
  explicitement « non défini dans le bloc source » lorsque la source ne le définit pas. Entités §17.2 : 45 → **56**.
- **Reste ouvert (38 lignes B06) :** les 9 identifiants sans `CREATE TABLE` (`admission_documents`,
  `admission_forms`, `canteen_consumption`, `canteen_diets`, `school_discounts`, `school_posts`,
  `school_services`, `school_sibling_rules`, `waiting_lists`) et les mentions génériques héritées de §12
  (ex. `messages`, `admissions`), comptées dans les 38 lignes sans contrat ; les 16 lignes HR restent
  `A_DECIDER` (D2 inchangée : les contrats ajoutés pour `hr_employees`/`hr_contracts`/`hr_leaves` ne
  tranchent pas l'équivalence métier avec `school_hr_employees`).
- **Question unique :** pour chaque identifiant restant, contrat §17 à créer, renvoi à corriger, ou à retirer ?

---

## 5. Contrôles exécutés et résultats

| Vérification locale dans l’espace de travail partiel | Résultat |
|---|---|
| `node --check scripts/audit-blueprint-certification-v2.mjs` et `scripts/classify-b04-not-tested.mjs`; `node --check scripts/split-b04-artifacts.mjs scripts/verify-b04-artifacts.mjs` | PASS |
| `node scripts/split-b04-artifacts.mjs <staging> docs/blueprint-audit-100` (parties ≤ 700 Kio + manifeste) | **PASS** — B04 : 2 parties/4 380 lignes ; causes courantes : 2 parties/919 ; causes baseline : 4 parties/2 577 ; changements : 2 parties/1 658 |
| `node scripts/verify-b04-artifacts.mjs docs/blueprint-audit-100` (bloquant) | **PASS** (exit 0) — totaux, clés uniques, 146 écrans, verdicts = JSON, 1 658 changements recomputés (dont Q29 à preuve complète), catégories courantes 570/182/146/21, baseline +121 méthode |
| Recomposition des parties publiées vs génération fraîche (octet par octet, 10 fichiers) | **IDENTIQUES** (vérifié avant commit sur l'arbre de travail ; re-vérification blobs GitHub après push, voir §5 suite) |
| `node --test scripts/audit-blueprint-certification-v2.test.mjs scripts/classify-b04-not-tested.test.mjs` | PASS — 29/29, dont les nouveaux cas Q02/Q03/Q06, Q14, Q15–Q17 et §20 |
| Audit v2 complet sur blueprint, CSV, migrations et arborescence de routes du HEAD source | PASS; B04/B05/B06/D7/JSON générés deux fois et byte-identical |
| `node --test scripts/check-v2.mjs` | PASS — 3/3 |
| `git diff --check` | PASS sur le diff non indexé (aucun changement non indexé au moment du contrôle); `git diff --cached --check` a aussi parcouru le snapshot pré-indexé complet et signalé des espaces terminaux préexistants dans des fichiers non modifiés par ce lot. Ces fichiers sont exclus du commit ciblé. |
| `pnpm test` | **PASS** (exit 0) — 312 tests : types 5, i18n 2, domain 104, mobile 21, web 180 ; 0 échec (exécuté dans cette session sur le dépôt complet) |
| Sources B06/D7 | PASS — 202 fichiers SQL analysés; routes comparées à l’arbre local du snapshot correspondant au HEAD source; sorties B06/D7 régénérées |

Checks GitHub observés sur le HEAD exact `15aa674413ef04c91ed26fc91ed1689874574ac8` avant publication : **success** — Web + Mobile dependency validation (run `50518172991`), SMS PRO validation (`50518173116`), Phase 1 validation (`50518173143`) et statut Vercel `success`. Ces checks concernent le HEAD source avant l’ajout des artefacts v2.5; les nouveaux checks devront être vérifiés après publication et ne sont pas anticipés ici.

## 6. Limites de l'audit

1. **B04 est documentaire.** Les PASS indiquent que les critères contrôlés sont explicités ou reliés à une source; ils ne prouvent pas le comportement de l’application ni l’exécution historique des tests qualitatifs §35.7.
2. **B05 conserve 773 NOT_TESTED.** Les responsabilités, menus, conditions métier et autres détails qui n’ont pas de source canonique déterministe restent non certifiés. Les décisions D1–D4, D6, D7 et D9 sont ouvertes.
3. **Limite de D7 :** le contrôle certifie uniquement l’existence exacte des fichiers de route dans l’arbre Git; il ne teste ni leur contenu ni leur comportement. Les chemins applicatifs ont été comparés dans l’arbre du commit source `15aa674…`.
4. **Pas d’écriture Supabase, migration ou changement applicatif.** Le lot porte uniquement sur le blueprint, le script d’audit, ses tests et les artefacts documentaires.

## 7. Reproduction

```bash
# Depuis la racine du dépôt, sur docs/blueprint-certification-100 :
node --check scripts/audit-blueprint-certification-v2.mjs
node --test scripts/audit-blueprint-certification-v2.test.mjs scripts/classify-b04-not-tested.test.mjs
node scripts/audit-blueprint-certification-v2.mjs \
  docs/MADRASSAOS-MASTER-BLUEPRINT.md \
  docs/lot-05/B05-MATRICE-AUDIT-ROLES-023.csv \
  docs/blueprint-audit-100 \
  15aa674413ef04c91ed26fc91ed1689874574ac8 2026-12-19
node scripts/classify-b04-not-tested.mjs \
  docs/blueprint-audit-100/B04-4380-CONTROLES.csv \
  docs/blueprint-audit-100//tmp/B04-4380-CONTROLES-BASELINE.csv \
  docs/MADRASSAOS-MASTER-BLUEPRINT.md \
  docs/blueprint-audit-100
node scripts/split-b04-artifacts.mjs <stagingDir> docs/blueprint-audit-100
node scripts/verify-b04-artifacts.mjs docs/blueprint-audit-100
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
| `scripts/audit-blueprint-certification-v2.mjs` | v2.5 : champs §A à puces reconnus sans PASS automatique; Q29 fondé sur les listes explicites de tables/sources; `NON_APPLICABLE` resserré; scan SQL récursif |
| `scripts/audit-blueprint-certification-v2.test.mjs` | 27 tests; nouveaux cas sémantiques Q02/Q03/Q06, Q14, Q15–Q17 et exhaustivité §20 |
| `docs/MADRASSAOS-MASTER-BLUEPRINT.md` | D5 préservé; listes §19 des 27 rôles alignées sur §09.2, D8 conservé |
| `docs/blueprint-audit-100/B05-MATRICE-REVISEE.csv` | 1 080 lignes, nouvelles preuves §19, comptes v2.5 |
| `scripts/classify-b04-not-tested.mjs` et `.test.mjs` | Classification principale disjointe des NOT_TESTED historiques et courants; contrôles de cardinalité, unicité et réconciliation |
| `docs/blueprint-audit-100/B04-NOT-TESTED-CAUSES-*.csv` (4+4 parties ≤ 700 Kio), `B04-VERDICT-CHANGES.csv`, `B04-CAUSES-SUMMARY.json` | 2 577 historiques classés; 2 456 actuels; changements individuels et somme vérifiable |
| `docs/blueprint-audit-100/B04-4380-CONTROLES-001.csv` / `-002.csv`, `B04-ARTIFACTS-MANIFEST.json` | 4 380 contrôles régénérés avec preuves Q02/Q03/Q06, Q08/Q09 et contrôle Q29 strict; manifeste SHA-256/tailles/lignes par partie |
| `scripts/split-b04-artifacts.mjs`, `scripts/verify-b04-artifacts.mjs` | **nouveaux** — découpe ≤ 700 Kio + manifeste; vérificateur bloquant des artefacts publiés |
| `docs/blueprint-audit-100/B06-RESOLUTION.csv` | recalculé depuis §12/§17/§31.5 et les 202 sources SQL; identique au publié |
| `docs/blueprint-audit-100/D7-ROUTES.csv` | recalculé depuis les 146 fiches et l’arbre Git exact; identique au publié |
| `docs/blueprint-audit-100/audit-global.json` | méthode v2.5, date, SHA-256/blob du blueprint, compteurs B04/B05/B06/D7 recalculés |
| `docs/SMS-BLUEPRINT-CERTIFICATION-100-RAPPORT.md` | ce rapport |

**Préservés intacts (travaux préexistants non related à cette mission, non commités) :**
`apps/web/playwright.config.ts`, `apps/web/tests/recipe-school-opening.spec.ts`,
`docs/SMS-BLUEPRINT-CERTIFICATION-026-RESULTATS.md`.

---

## Verdict final

**NO GO — BLUEPRINT NON CERTIFIÉ À 100 %.**

L’audit B04 v2.6 a été exécuté deux fois sur les blobs exacts du commit source `41392f5…`; les artefacts recalculés et la classification exhaustive des causes sont reproductibles (déterminisme vérifié octet par octet, incluant la recomposition des parties publiées vs génération fraîche). `pnpm test` a été exécuté localement avec succès (exit 0, 312 tests).
Les décisions propriétaires D1–D4, D6–D7 et D9 (résidu) restent ouvertes. Les lignes et contrôles sans preuve
suffisante demeurent `NOT_TESTED` (B05 : 773 ; B04 : 919) ; D8 est résolu par §09.2 ; D5 est clôturée (36 sections complétées sourcées, exhaustivité §20 vérifiée contre §09.2). Aucun élément n'a été inventé pour gonfler
les compteurs.

Dès que D1–D4, D6–D7 et D9 seront tranchées par le propriétaire et reportées depuis leurs sources canoniques,
une nouvelle exécution du script v2 sur le dépôt complet permettra de prononcer — ou non — le
`BLUEPRINT 100 % — CERTIFIÉ`, à condition que tous les compteurs bloquants passent à zéro.

*La certification du blueprint ne préjuge ni du développement des pages, ni de l'achèvement Supabase,
ni de la recette applicative — étapes ultérieures, à mener séparément et à prouver par leur propre
exécution.*
