# SMS-BLUEPRINT-CERTIFICATION-100 — Rapport final d'audit indépendant

**Dépôt :** ABDELHADI2024/madrassaos
**SHA de base (main) :** `7dc38451e2cff584c302e979933dd869bb47fbf1`
**Branche de travail :** `docs/blueprint-certification-100` (créée depuis `origin/main`, aucun push direct sur main)
**SHA-256 du fichier maître audité (après corrections §31.5) :** voir `docs/blueprint-audit-100/audit-global.json` (`sha256_master`)
**Date :** 2026-12-19

> La certification du blueprint atteste uniquement la complétude, cohérence et traçabilité
> documentaires. Codage page par page, implémentation Supabase et recette applicative sont
> des étapes ultérieures, distinctes — elles ne sont jamais présentées ici comme faites.

---

## Verdict

**NO GO — blueprint non certifié à 100 %.**

Le travail indépendant possible a été terminé : inventaire des sources, revue documentaire
reproductible B04/B05, résolution B06 depuis les sources existantes et audit global de
cohérence. Restent des éléments `NOT TESTED` et des décisions `À DÉCIDER — PROPRIÉTAIRE`
qu'aucune source du dépôt ne permet de trancher sans inventer. Conformément à la règle
« ne rien inventer », ils bloquent le verdict `BLUEPRINT 100 % — CERTIFIÉ`.

---

## 1. Sources examinées (chemins confirmés sur main @ 7dc3845)

| Source | Chemin | SHA / remarque |
|---|---|---|
| Blueprint maître | `docs/MADRASSAOS-MASTER-BLUEPRINT.md` | blob `de1d43c…` sur main ; §35.3 (pas §35.7) |
| Résultats 024 | `docs/SMS-BLUEPRINT-CERTIFICATION-024-RESULTATS.md` | NO GO B04/B05/B06 |
| Audit 023 en cours | `docs/SMS-BLUEPRINT-CERTIFICATION-023-AUDIT-EN-COURS.md` | contrôle partiel §§04–05 |
| Preuve CI 027 | `docs/SMS-BLUEPRINT-CERTIFICATION-027-PREUVE-CI.md` | CI SHA 69c0024 (8/8 success) |
| Synthèse NO GO | `docs/SMS-BLUEPRINT-STATUS-NOGO-SUMMARY.md` | 2026-12-19 |
| Matrice B05 | `docs/lot-05/B05-MATRICE-AUDIT-ROLES-023.csv` | 1 080 lignes vérifiées |
| Ancien script | `scripts/audit-blueprint-certification.mjs` | ajouté en `b3be5fd` ; **échoue sur main** (voir §4) |
| Catalogue canonique | `packages/types/src/catalog.ts` | 9 pôles / 56 modules / 244 sous-modules |
| Couverture fonctionnelle | `FUNCTIONAL-COVERAGE-V4.csv` | rôles/tables par sous-module |
| Matrices arch-027 | `docs/arch-027/02,05,07,08-*.md` | rôles, sous-modules, permissions, modules activables |
| Migrations Supabase | `supabase/migrations/*.sql` | routes rôles (ex. R13 `20261207000001`), RLS, RBAC |

**Ancien script §35.7 :** recherché dans tout l'arbre Git suivi et dans l'historique
(`git log --all -- scripts/audit-blueprint-certification.mjs`, ajouts en `b3be5fd`).
Aucun script historique §35.7 distinct n'a été retrouvé. Le script v1 existant requiert
l'en-tête `### 35.7 Registre des 4 380 contrôles`, absent du master sur main (qui contient
§35.3) : **il ne peut pas être présenté comme l'outil des anciens tests qualitatifs.**

---

## 2. Corrections réellement apportées (cette mission)

Aucune valeur métier inventée. Seules des résolutions sourcées du dépôt ont été reportées :

1. **§31.5 — Permissions (217 lignes) :** la mention générique « voir section J » est remplacée
   par les codes de permission extraits des fiches §D/§J des écrans hôtes de chaque ligne
   (avec mention `[CIBLE]` lorsque la fiche les marque comme cibles — jamais présentées
   comme existantes). Source : fiches A–K §09/§10, cohérent avec §14.7.
2. **§31.5 — Données (114 lignes « détail en 17.2.17+ ») :** remplacées par les tables nommées
   en §12 / fiches §J, rattachées à leur contrat §17 (`table (§17)`) lorsque le contrat
   existe ; sinon mention explicite « sans contrat §17 — À DÉCIDER ».
3. **§31.5 — Rôles (24 lignes) :** « À préciser » remplacé par
   `À DÉCIDER — PROPRIÉTAIRE (rôle non défini en §12, FUNCTIONAL-COVERAGE-V4.csv, arch-027/05)`
   — vérifié : aucune de ces trois sources ne définit ces rôles.
4. **§31.5 — Circuit PED-ADM-05 :** « Rentrée (N+1) — À DÉCIDER — PROPRIÉTAIRE
   (aucun CIRC-* en §16) ».
5. **En-tête du master :** branche/statut mis à jour (main, mission 100) — l'ancien en-tête
   pointait encore vers la branche/PR de la mission 022.
6. **Cohérence éditoriale :** le second en-titre dupliqué `### 09.4 …` renommé `### 09.5 …`
   (aucune référence à `09.5` n'existait ; doublon confirmé par l'audit global).
7. **Nouveau script reproductible versionné** `scripts/audit-blueprint-certification-v2.mjs`
   + sorties `docs/blueprint-audit-100/{B05-MATRICE-REVISEE.csv, B04-4380-CONTROLES.csv,
   B06-RESOLUTION.csv, audit-global.json}`. La matrice B05 d'origine n'est pas écrasée :
   la version révisée est un fichier séparé, avec méthode et preuve par ligne.

Modifications préexistantes locales préservées, non touchées par cette mission :
`apps/web/playwright.config.ts` (M), `apps/web/tests/recipe-school-opening.spec.ts` (??),
`docs/SMS-BLUEPRINT-CERTIFICATION-026-RESULTATS.md` (??). Aucun push direct sur `main`.

---

## 3. Contrôles exécutés et résultats (recalcul indépendant)

Commande complète :

```bash
node --check scripts/audit-blueprint-certification.mjs
node --check scripts/audit-blueprint-certification-v2.mjs
node scripts/audit-blueprint-certification-v2.mjs docs/MADRASSAOS-MASTER-BLUEPRINT.md docs/lot-05/B05-MATRICE-AUDIT-ROLES-023.csv docs/blueprint-audit-100
git diff --check
node --test scripts/check-v2.mjs
pnpm test
```

### 3.1 B05 — Rôles (1 080 = 27 × 40) — revue documentaire §35.2

Chaque ligne `NOT TESTED` d'origine a été rapprochée de sa section de fiche, avec critères
explicites par type de section (mission, responsabilités énumérées, route résolue
§09/§10, entités §17 nommées littéralement ou en langage métier, wireframes distincts
non dupliqués, KPI avec formule, circuits résolus §16 par ID ou par nom, permissions
§38 résolues après expansion des notations `read/write`, scénarios positif+négatif…).
`PASS` = preuve précise par ligne dans `B05-MATRICE-REVISEE.csv` ; présence de texte seule
ne suffit jamais.

| Statut v2 | Nombre |
|---|---:|
| PASS (155 conservés + 770 nouvellement prouvés) | 1 003 |
| FAIL | 0 |
| NOT TESTED | 77 |

Détail des 77 restants — §§17/18 sans entité nommée (2+10), §20 inventaires sans route ni
écrans résolus (24), §38 nomenclature non résolue (17), §§34/35/36 circuits non cités (22),
§06 (0 après alias — voir CSV), §§10/21/23/33 résiduels. Le détail par ligne est dans la
matrice révisée (`audit_problems`).

### 3.2 B04 — Écrans (146 × 30 = 4 380)

Structure §35.3 revérifiée : 146 écrans distincts, aucun doublon. Chaque contrôle
Q1–Q30 est défini explicitement (mapping §35.3 : A=Q1–Q7, B=Q8–Q9, C=Q10–Q12, D=Q13–Q14,
E=Q15–Q17, F=Q18–Q19, G=Q20, H=Q21, I=Q22–Q23, J=Q24–Q26, K=Q27, Q28–Q30 références/
sources/traçabilité dev) et rattaché à une preuve **spécifique** extraite de la fiche
(`B04-4380-CONTROLES.csv` : section, longueur, route). Validation documentaire uniquement —
elle ne prouve pas l'exécution historique des anciens tests qualitatifs (§35.7 introuvable).

| Statut documentaire v2 | Nombre |
|---|---:|
| PASS documentaire | 4 308 |
| NOT TESTED | 72 |

Répartition des 72 : Q30 = 62 (route cible absente du code `apps/web/src/**/page.tsx` —
traçabilité développement, à traiter en phase dev), Q19 = 6 (filtres/pagination non
explicités), Q11 = 2, Q09 = 1, Q10 = 1. Détail par écran dans le CSV B04.

### 3.3 B06 — Traçabilité §31.5 (244 sous-modules)

| Axe | Résolu (source citée) | À DÉCIDER / partiel |
|---|---:|---:|
| Rôles explicites (§12) | 220 | 24 |
| Permissions (codes §D/§J fiches hôtes) | 244 | 0 |
| Données rattachées §17 | 228 | 16 |
| Circuits identifiés §16 | 243 | 1 |

Les 16 données partielles concernent toutes la même table `school_hr_employees`
(sous-modules HR-EMP-01..04, HR-WRK-01..04, HR-PAYR-01..04, HR-HRD-01..04) : elle n'existe
que dans le blueprint (§12/interne), ni en §17 (qui définit `hr_employees_contracts_leaves`
en 17.2.40), ni dans les migrations ou le code du dépôt (recherche exhaustive).

### 3.4 Audit global de cohérence

Recalculés par script : 27 rôles, 146 écrans, 244 sous-modules (§12), 45 entités (§17.2),
20 circuits CIRC-01..20, 100 routes présentes dans le code, en-têtes dupliqués : **0 après
correction** (le doublon `09.4` est corrigé), parcours §19 numérotés 1,2,3,5–13 (**4 manquant**),
numérotation §16.6 dupliquée (Circuit 5 et Circuit 6 portent tous deux `### 16.6` — anomalie
éditoriale laissée en l'état pour ne pas casser les références croisées, à traiter par décision),
structure §31.5 complète (Exigence/Espace/Pôle/Module présents).

### 3.5 Validations exécutées

| Commande | Résultat |
|---|---|
| `node --check scripts/audit-blueprint-certification.mjs` | PASS (syntaxe) |
| `node scripts/audit-blueprint-certification.mjs …` (v1) | **ÉCHEC exit 1** — en-tête `### 35.7` absent du master sur main (§35.3) |
| `node --check scripts/audit-blueprint-certification-v2.mjs` | PASS |
| `node scripts/audit-blueprint-certification-v2.mjs …` | PASS (exit 0, JSON ci-dessus) |
| `git diff --check` | PASS |
| `node --test scripts/check-v2.mjs` | PASS 3/3 |
| `pnpm test` | PASS (exit 0 ; sortie web : 30 fichiers / 180 tests passés) |
| `pnpm typecheck`, `pnpm lint`, `pnpm build:web` | NOT RUN — corrections limitées à la documentation et à un script d'audit Node autonome ; aucun code applicatif modifié. À exécuter en CI sur la PR de cette branche. |

---

## 4. Éléments encore FAIL ou NOT TESTED

- **B05 : 77 NOT TESTED** (détail par ligne dans `B05-MATRICE-REVISEE.csv`) — contenus réels
  mais incomplets au regard des critères §35.2 (périmètres sans entité nommée, inventaires §20
  sans routes/écrans résolus, mentions de circuits sans correspondance §16, §38 non résolu).
- **B04 : 72 NOT TESTED** documentaires (dont 62 = traçabilité dev Q30, phase ultérieure).
- **B06 : 24 rôles + 16 données + 1 circuit** non résolus (voir §5).
- **Cohérence :** parcours §19 n°4 absent ; numérotation §16.6 dupliquée.
- **FAIL : 0** démontré par la revue v2 (aucune contradiction prouvée n'a été masquée ;
  les écarts de nomenclature §38 sont classés NOT TESTED, pas FAIL, faute de source tranchante).

---

## 5. Décisions métier restantes — `À DÉCIDER — PROPRIÉTAIRE`

Aucune n'a été inventée. Pour chacune : emplacement, manque exact, options étayées par les
sources, conséquences, question unique.

### D1 — Rôles des 24 sous-modules sans rôle explicite
- **Emplacement :** §12 (rubriques rôles génériques « Selon les politiques RLS du pôle »),
  §31.5 lignes concernées : PED-ORI-01..04, COM-SRV-02, COM-SRV-04, LOG-FAC-03,
  PIL-REP-01/03/04, PIL-OBJ-01/03, PIL-RSK-01/02/04, DOC-API-01..05, SEC-BCP-01..04.
- **Preuves d'absence :** §12 générique ; `FUNCTIONAL-COVERAGE-V4.csv` : `roles_authorises =
  "Selon les politiques RLS du pôle"` ; `docs/arch-027/05-MATRICE-244-SOUSMODULES.md` : aucune
  colonne rôle pour ces lignes.
- **Options étayées :** (a) rattacher chaque sous-module aux rôles de son pôle déjà définis
  en §12 pour les sous-modules voisins du même module (ex. PED-ORI → rôles PED) ;
  (b) créer des écrans dédiés en phase 02 avec fiches A–K nommant les rôles (les lignes
  §31.5 pointent déjà vers des « hôtes provisoires » BP-SCH-057/014/051/001, BP-SA1-015).
- **Conséquences :** (a) traçabilité immédiate mais risque de sur-autorisation RLS ;
  (b) spécification complète mais reporte la permission à la phase dev.
- **Question unique :** pour chaque famille (ORI, SRV, FAC, REP/OBJ/RSK, API, BCP), quels
  rôles R01–R27 sont initiateur/lecteur/modificateur/validateur ?

### D2 — Table `school_hr_employees` sans contrat §17 (16 sous-modules HR)
- **Emplacement :** §12 Données des HR-* ; §31.5 lignes HR-EMP/WRK/PAYR/HRD ;
  §17 contient `hr_employees_contracts_leaves` (17.2.40), aucune table `school_hr_employees`
  dans les migrations/code (recherche dépôt complète).
- **Options :** (a) aliaser `school_hr_employees` → `hr_employees_contracts_leaves` (§17.2.40),
  une seule entité RH ; (b) créer un contrat §17 dédié pour une table distincte.
- **Conséquences :** (a) cohérence immédiate, peut masquer des champs contrats/congés/paie
  distincts ; (b) fidélité si deux tables existent réellement en base cible, au prix d'un
  nouveau contrat à rédiger depuis le schéma.
- **Question unique :** `school_hr_employees` et `hr_employees_contracts_leaves` désignent-ils
  la même entité ?

### D3 — Circuit « Rentrée (N+1) » sans identifiant (PED-ADM-05)
- **Emplacement :** §12 PED-ADM-05 « Circuit : Rentrée (N+1) » ; §31.5 idem ;
  §16 ne définit que CIRC-01..20, aucun ne porte ce nom (recherche `git log -S` incluse).
- **Options :** (a) créer CIRC-21 en §16 pour la rentrée N+1 (réinscriptions, bascule d'année) ;
  (b) rattacher PED-ADM-05 à un circuit existant (ex. CIRC-02 Admission, dont il est proche métier).
- **Conséquences :** (a) traçabilité propre, nouveau circuit à spécifier (étapes/acteurs) ;
  (b) aucun nouveau circuit, mais confusion possible avec l'admission initiale.
- **Question unique :** la rentrée N+1 est-elle un circuit autonome (nouveau CIRC) ou une étape
  du circuit Admission ?

### D4 — Nomenclature des permissions §38 vs §14.7/fiches (17 rôles)
- **Emplacement :** §05 §38 des rôles R10–R27 (codes expansés non retrouvés en §14.7 ni dans
  les fiches §D : ex. `school.classes.write`, `school.finance.fees.read`,
  `portal.parent.invoices.read`) contre §14.7 régénérée depuis §D (ex. `finance.read`,
  `parent.children.read`).
- **Options :** (a) §38 fait foi : aligner §14.7/fiches sur les codes `school.*`/`portal.*` ;
  (b) §D/§14.7 fait foi : réécrire §38 avec les codes canoniques par bouton ;
  (c) table de correspondance explicite entre les deux nomenclatures.
- **Conséquences :** toute option touche la matrice d'autorisation réelle (phase dev :
  `role_permissions`, RLS) — un mauvais choix crée des refus ou des accès indus.
- **Question unique :** quelle nomenclature de codes de permission est canonique ?

### D5 — Inventaires §20 et périmètres §§17/18 incomplets (B05 résiduel)
- **Emplacement :** fiches rôles §05, sections 20 (27), 17/18 (12), 34–36 (27), 10/21/23/33 (7).
- **Manque :** routes/écrans résolus (§20), entités §17 nommées (§§17/18), circuits §16 cités.
- **Options :** compléter ces sections depuis §09 (inventaire écrans) et §17 (entités) —
  travail rédactionnel de reporting, sans décision métier nouvelle, **ou** les laisser en
  NOT TESTED jusqu'à la phase dev.
- **Question unique :** faut-il compléter §20/§§17–18 dès maintenant par génération sourcée
  depuis §09/§17 ? *(Recommandation de l'audit : oui, c'est mécanique et sans invention.)*

### D6 — Éléments éditoriaux (parcours n°4, §16.6 dupliqué)
- §19 énumère les parcours 1,2,3,5–13 : **le parcours 4 est absent** des sources.
  Question : parcours supprimé, renumérotation, ou contenu à (re)créer ?
- §16.6 porte deux circuits (5 et 6). Question : renuméroter §16.7+ (avec mise à jour de
  toutes les références) ou conserver avec mention « 16.6bis » ?

### D7 — Traçabilité développement (B04 Q30, 62 écrans)
- Routes cibles de 62 écrans absentes de `apps/web/src/**/page.tsx`. C'est un écart de
  **développement**, pas de blueprint : les routes sont spécifiées comme cibles en §09/§10.
- **Question unique :** confirmer que ces 62 routes restent des cibles de phase dev
  (recommandé) plutôt que de retirer les écrans du périmètre certifié.

---

## 6. Fichiers modifiés par cette mission

| Fichier | Nature |
|---|---|
| `docs/MADRASSAOS-MASTER-BLUEPRINT.md` | §31.5 résolu depuis §12/§17/fiches §D§J ; en-tête ; `09.4`→`09.5` (2ᵉ occurrence) |
| `scripts/audit-blueprint-certification-v2.mjs` | **nouveau** script d'audit reproductible (B04+B05+B06+cohérence) |
| `docs/blueprint-audit-100/B05-MATRICE-REVISEE.csv` | **nouveau** — 1 080 lignes avec statut v2, méthode, preuve |
| `docs/blueprint-audit-100/B04-4380-CONTROLES.csv` | **nouveau** — 4 380 contrôles Q1–Q30 par écran, preuves spécifiques |
| `docs/blueprint-audit-100/B06-RESOLUTION.csv` | **nouveau** — résolution des 244 lignes §31.5 avec sources |
| `docs/blueprint-audit-100/audit-global.json` | **nouveau** — compteurs et SHA-256 du master |
| `docs/SMS-BLUEPRINT-CERTIFICATION-100-RAPPORT.md` | **ce rapport** |

Inchangés (préservés) : modifications locales antérieures `apps/web/playwright.config.ts`,
`apps/web/tests/recipe-school-opening.spec.ts`, `docs/SMS-BLUEPRINT-CERTIFICATION-026-RESULTATS.md`.

---

## 7. Reproduction

```bash
# Depuis la racine du dépôt, sur cette branche :
node --check scripts/audit-blueprint-certification-v2.mjs
node scripts/audit-blueprint-certification-v2.mjs \
  docs/MADRASSAOS-MASTER-BLUEPRINT.md \
  docs/lot-05/B05-MATRICE-AUDIT-ROLES-023.csv \
  docs/blueprint-audit-100
node --test scripts/check-v2.mjs
pnpm test
git diff --check
```

Sorties attendues : `audit-global.json` (B05 1003/0/77, B04 4308/72, B06 rôles 220+24,
permissions 244, données 228+16, circuit 243+1), CSV régénérés à l'identique.

---

## Addendum 2026-12-19 — Suite D5, vérification D7, D2 lecture seule (le verdict reste NO GO)

### D5 exécutée — complétion sourcée des §20 et §§17/18
36 sections de rôles complétées **depuis les sources existantes uniquement** (§09 inventaire,
fiches §J/§G) : entités §17 des écrans §19 ajoutées aux §§17/18 concernés ; sous-écrans
(routes §09 sous les routes §19, ou modales §G des fiches feuilles) ajoutés aux §20.
Aucun contenu inventé : chaque ajout cite sa source dans le texte même.

### Corrections de méthode du script v2 (défauts relevés)
- **Q05 circulaire corrigée** : la route doit désormais figurer dans l'inventaire §09.2
  (source indépendante de la fiche §10 elle-même).
- **Q29 resserrée** : exige au moins une table mappée à une entité §17 (avant : simple présence).
- **Q30 séparé documentaire/dev** : critère B04 = route définie en §09.2 (documentaire) ;
  la présence exacte dans le code est portée en preuve (`code_exact`) et traitée en D7.
- **Circuits §§34–36** : correspondance par mots-clés significatifs majoritaires (§16),
  plus de simple présence d'un mot.
- **Titres d'écrans §20** : seuls les titres distinctifs (≥12 caractères, hors « Tableau de bord ») comptent.
- **Extraction §K** : correction du bug `\Z` (fin de chaîne Python ≠ JavaScript) qui sous-notait 6 fiches dashboards.

### Résultats après D5 + corrections de méthode
| Lot | Avant | Après |
|---|---|---|
| B05 | 1 003 PASS / 0 FAIL / 77 NOT TESTED | **1 038 PASS / 0 FAIL / 42 NOT TESTED** |
| B04 | 4 308 PASS doc / 72 NOT TESTED | **4 370 PASS doc / 10 NOT TESTED** (Q19×6, Q11×2, Q09×1, Q10×1) |
| B06 | rôles 220+24, données 228+16, circuit 243+1 | inchangé (D1–D4 toujours À DÉCIDER) |

Résidus B05 (42) : §38 nomenclature (17, décision D4), §§34/35/36 circuits non cités (17),
§20 (1), §§10/21/23/33 (7). Détail par ligne dans `B05-MATRICE-REVISEE.csv` régénéré.

### D7 — Vérification documentaire des routes (blueprint ≠ réalisation)
Fichier généré : `docs/blueprint-audit-100/D7-ROUTES.csv` (146 écrans).

| Catégorie | Nombre |
|---|---:|
| Routes définies au blueprint (inventaire §09.2 **et** fiche §10) | **146/146** |
| … dont route exacte présente dans le code (`apps/web/src/**/page.tsx`) | 84 |
| … dont route cible non encore développée (phase dev ultérieure) | 62 |

**Distinction maintenue :** une route « définie au blueprint, absente du code » est une
spécification **cible** légitime — elle ne bloque pas la certification documentaire et ne
doit jamais être présentée comme implémentée. La réalisation des 62 routes relève du
développement page par page, étape ultérieure séparée. La décision D7 résiduelle est donc
uniquement la **confirmation propriétaire** que ces 62 routes restent des cibles de phase dev.

### D2 — Vérification en lecture seule (Supabase DEV + migrations)
Aucune écriture effectuée. Résultats :
- **Migrations :** `public.hr_employees` créée en `20261129171117_v3_03…` (l.226), référencée
  par lot12 (`20261207000012/13`). **Aucune occurrence** de `school_hr_employees` ni de
  `hr_employees_contracts_leaves` dans `supabase/migrations/` ni dans le code.
- **Supabase DEV (REST, clé anon, GET limit=1) :**
  `school_hr_employees` → 404 PGRST205 (table absente du schéma) ;
  `hr_employees_contracts_leaves` → 404 PGRST205 (absente comme table physique) ;
  `hr_employees` → 401/42501 « permission denied » (**table présente**, RLS/grants actifs).
- **Conclusion factuelle :** la table physique réelle est `hr_employees` ;
  `hr_employees_contracts_leaves` (§17.2.40) est un nom de contrat fonctionnel regroupant
  employés/contrats/congés ; `school_hr_employees` (§12, 16 sous-modules HR) ne correspond
  à aucun objet des sources. **La décision D2 reste au propriétaire** (aliaser §12 vers
  §17.2.40/`hr_employees`, ou créer un contrat dédié) — non tranchée ici.

### D1, D3, D4 — inchangées
Toujours `À DÉCIDER — PROPRIÉTAIRE`, avec sources et conséquences inchangées (§5).
Aucune règle métier n'a été modifiée dans cette suite.

---

## Verdict final

**NO GO — BLUEPRINT NON CERTIFIÉ À 100 %.**

42 contrôles B05 et 10 contrôles B04 restent `NOT TESTED` (après suite D5/D7 ci-dessus) ;
24 rôles, 16 données, 1 circuit et la nomenclature des permissions (§38 vs §14.7) exigent
des décisions du propriétaire qu'aucune source du dépôt ne tranche. Aucun élément manquant
n'a été inventé. Dès que les décisions D1–D4 (et D6, confirmation D7) seront prises et
reportées depuis leurs sources, l'audit v2 pourra être relancé et le verdict
`BLUEPRINT 100 % — CERTIFIÉ` prononcé si tous les compteurs passent à zéro NOT TESTED bloquant.

*La certification du blueprint ne préjuge ni du développement des pages, ni de l'achèvement
Supabase, ni de la recette applicative — étapes ultérieures, à mener séparément.*
