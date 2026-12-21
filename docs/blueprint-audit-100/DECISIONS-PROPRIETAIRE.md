# Décisions propriétaire — certification du blueprint MadrassaOS

État vérifié le 19 décembre 2026. Document rattaché à la PR #46 (`docs/blueprint-certification-100`).

- HEAD vérifié avant cette mise à jour : `67a52300851e6d48f10192076ce97105adc89bd9` (branche `docs/blueprint-certification-100`, PR #46 ouverte, non fusionnée, base `main` = `7dc38451e2cff584c302e979933dd869bb47fbf1`).
- HEAD de la PR #46 : `cdda14130e4bb4b66250e3d973f0ba6cce4b0fb5` (ancêtre de `67a5230` ; le HEAD local contient 1 commit supplémentaire de règles v2.7).
- Commit des sources réellement analysées par les artefacts courants : `67a52300851e6d48f10192076ce97105adc89bd9`.
- SHA-256 du fichier maître analysé : `a3b6f3882b04cce98621d1974cc99f842dfd7d7615ca751c8a0a3e8f38534bdb` (40 741 lignes).
- Les artefacts B04/B05/B06/D7 et `audit-global.json` ont été régénérés depuis ce HEAD, réclassifiés par `scripts/classify-b04-not-tested.mjs`, découpés par `scripts/split-b04-artifacts.mjs` et validés par `scripts/verify-b04-artifacts.mjs` (exit 0). Les deux exécutions de l’audit ont produit des sorties identiques octet par octet (déterminisme vérifié).
- Ce document ne modifie aucune règle métier. Les options ci-dessous sont des choix à confirmer ou des constats documentés, pas des recommandations implicites.

## D1 — Rôles de 24 sous-modules

**Question au propriétaire :** pour chacun des 24 sous-modules ci-dessous, quels rôles peuvent initier, lire, modifier et valider ? Indiquer explicitement « aucun » quand une action n’est pas autorisée.

**Sous-modules :** `PED-ORI-01`, `PED-ORI-02`, `PED-ORI-03`, `PED-ORI-04`, `COM-SRV-02`, `COM-SRV-04`, `LOG-FAC-03`, `PIL-REP-01`, `PIL-REP-03`, `PIL-REP-04`, `PIL-OBJ-01`, `PIL-OBJ-03`, `PIL-RSK-01`, `PIL-RSK-02`, `PIL-RSK-04`, `DOC-API-01`, `DOC-API-02`, `DOC-API-03`, `DOC-API-04`, `DOC-API-05`, `SEC-BCP-01`, `SEC-BCP-02`, `SEC-BCP-03`, `SEC-BCP-04`.

**Sources examinées :** blueprint §§09, 12, 31.5; `catalogue/FUNCTIONAL-COVERAGE-V4.csv`; `docs/arch-027/02-MATRICE-27-ROLES.md`, `05-MATRICE-244-SOUSMODULES.md`, `07-MATRICE-PERMISSIONS.md`; les lignes correspondantes de B06. Les matrices consultées donnent des rôles généraux, un inventaire ou des règles de pôle, mais ne définissent pas l’affectation pour ces sous-modules.

**Options étayées :** le propriétaire peut définir les actions par rôle pour chacun, ou confirmer une matrice canonique existante en donnant sa référence. Les rôles d’un sous-module voisin ne constituent pas une preuve.

**Risque et manque :** affecter un rôle par proximité pourrait accorder ou retirer un accès métier. Il manque la matrice canonique d’accès par action et sous-module.

## D2 — Entités RH

**Question au propriétaire :** `school_hr_employees` désigne-t-elle la table `hr_employees` décrite par le schéma, une vue/agrégat de `hr_employees`, `hr_contracts` et `hr_leaves`, ou une entité métier distincte ? Quelle est la référence contractuelle canonique §17.2.40 ?

**Sources examinées :** blueprint §§12 et 17.2.40; migrations et fichiers de schéma disponibles; `apps/web/src/app/school/hr/actions.ts`; types et fonctions de domaine RH présents dans le commit source. Le code d’action écrit dans `hr_employees`, utilise `hr_leaves` et un contrôle `hr.manage`; les migrations définissent physiquement `hr_employees`, `hr_contracts`, `hr_leaves`. Les sources consultées n’établissent pas une équivalence explicite avec le libellé blueprint `school_hr_employees` ni avec l’agrégat §17.2.40.

**Options étayées :** identité avec `hr_employees`; agrégat logique de plusieurs tables physiques; entité distincte. Aucune option n’est privilégiée par la preuve actuelle.

**Risque et manque :** une équivalence supposée pourrait fausser le contrat de données, les liens et les droits. Il manque une déclaration explicite d’identité/agrégation et le schéma métier attendu. Aucune écriture ni migration Supabase n’a été effectuée.

## D3 — Circuit « Rentrée N+1 »

**Question au propriétaire :** le parcours de rentrée N+1 doit-il être un circuit autonome, ou une étape de `CIRC-02` ? Si autonome, quelle définition de circuit et quels acteurs/étapes doivent être documentés ?

**Sources examinées :** blueprint §§12, 16 et 19; `docs/arch-027/09-CIRCUITS-INTER-ROLES.md`; entrées B06 et D7. §12/§31.5 nomment « Rentrée (N+1) »; le catalogue §16 consulté contient 20 circuits et n’identifie pas explicitement ce parcours comme circuit autonome ou étape de `CIRC-02`. Le parcours est documenté, mais son rattachement métier n’est pas démontré.

**Options étayées :** circuit autonome à définir par le propriétaire; rattachement à `CIRC-02` à confirmer; autre rattachement si une source canonique est fournie.

**Risque et manque :** choisir sans preuve créerait ou modifierait un workflow métier. Il manque le rattachement et la séquence/les acteurs validés.

## D4 — Nomenclature des permissions

**Question au propriétaire :** quelle source fait autorité pour les codes de permission — §38, §14.7 et les fiches d’écran, ou une table de correspondance formelle entre ces nomenclatures ?

**Sources examinées :** blueprint §§14.7 et 38, fiches D/J, B05/B06 et code de contrôle d’accès disponible, notamment `packages/domain/src/rbac.ts` et l’action RH. Le code contient des noms comme `hr.manage`; il constitue une preuve d’usage applicatif, mais ne tranche pas la nomenclature documentaire canonique.

**Options étayées :** choisir explicitement §38; choisir §14.7/fiches; publier une correspondance versionnée entre elles. Les sources ne choisissent pas entre ces options.

**Risque et manque :** certifier des codes sans référentiel unique peut produire des droits contradictoires. En attendant, B06 compte 244 permissions extraites et 0 certifiée.

## D6 — Parcours §19 n°4 et doublon §16.6

**Question au propriétaire :** quel est le contenu et le numéro voulu pour l’entrée absente §19 n°4, et quel identifiant/numéro doit porter le doublon constaté en §16.6 ?

**Sources examinées :** listes et renvois §§16, 19; fiches et historique Git disponibles jusqu’au commit source. La numérotation de §19 saute le n°4; §16.6 comporte un doublon. Aucune source consultée ne fournit le contenu métier manquant ni une cible de renumérotation certaine avec toutes les références traçables.

**Options étayées :** fournir le parcours manquant et corriger ensuite les renvois; ou confirmer que le n°4 doit rester réservé et préciser la correction du doublon. Pas de renumérotation automatique effectuée.

**Risque et manque :** renuméroter peut casser des références croisées; inventer le parcours créerait du contenu métier. Il manque la décision sur l’entrée attendue et les identifiants canoniques.

## D7 — 56 routes cibles de développement

**Question au propriétaire :** confirmez-vous que les 56 routes documentées sans fichier de route exact dans l’arbre Git restent dans le périmètre de développement ? Pour toute route équivalente, quelle route parente/alias est officiellement équivalente ?

**Sources examinées :** 146 routes/fiches du blueprint, §09.2, fiches associées, arbre Git au commit source et CSV `D7-ROUTES.csv`. Le calcul trouve 90 chemins exacts présents et 56 chemins documentés sans chemin exact. L’audit n’établit pas qu’un composant d’une autre route est une équivalence fonctionnelle; il ne teste pas le comportement des pages.

**Options étayées :** conserver les 56 comme cibles de développement; documenter des équivalences explicites route par route si le propriétaire en confirme la relation; retirer une cible uniquement après décision et mise à jour des sources canoniques.

**Risque et manque :** assimiler présence de fichier à fonctionnalité testée masquerait du développement/recette restant. Manquent la confirmation de périmètre et, le cas échéant, la table d’équivalence.

## D9 — Lignes de données B06 sans contrat §17

**Question au propriétaire :** pour les identifiants listés ci-dessous, quelle est la correspondance métier canonique et lesquels nécessitent réellement un contrat §17 ? Fournir une source de schéma métier pour chaque contrat à créer.

**Constat de comptage (mis à jour) :** les 47 lignes B06 initialement sans contrat §17 sont devenues **38 lignes** après ajout des contrats §17.2.46–§17.2.56 pour les 11 tables disposant d'un `CREATE TABLE` en migrations (`canteen_menus`, `canteen_reservations`, `grade_entries`, `guardian_relationships`, `homework_assignments`, `hr_contracts`, `hr_employees`, `hr_leaves`, `parent_authorizations`, `school_fee_schedules`, `school_scholarships` — colonnes/contraintes/relations copiées du bloc SQL source, cycle de vie marqué non défini lorsque la source ne le définit pas). Restent sans contrat : 9 identifiants snake_case sans `CREATE TABLE` ni occurrence applicative (`admission_documents`, `admission_forms`, `canteen_consumption`, `canteen_diets`, `school_discounts`, `school_posts`, `school_services`, `school_sibling_rules`, `waiting_lists`) et les mentions génériques héritées de §12 (`messages`, `admissions`). L’existence d’une table physique ne suffit pas à établir son identité métier complète (D2 inchangée pour RH).

| Identifiant cité dans B06 | Constat dans les sources SQL disponibles |
|---|---|
| `admissions` | `CREATE TABLE` trouvé |
| `canteen_menus` | `CREATE TABLE` trouvé |
| `canteen_reservations` | `CREATE TABLE` trouvé |
| `grade_entries` | `CREATE TABLE` trouvé |
| `guardian_relationships` | `CREATE TABLE` trouvé |
| `homework_assignments` | `CREATE TABLE` trouvé |
| `hr_contracts` | `CREATE TABLE` trouvé; l’identité métier RH reste D2 |
| `hr_employees` | `CREATE TABLE` trouvé; l’identité métier RH reste D2 |
| `hr_leaves` | `CREATE TABLE` trouvé; l’identité métier RH reste D2 |
| `messages` | table physique trouvée; lien exact avec « messages / notifications » non établi |
| `parent_authorizations` | `CREATE TABLE` trouvé |
| `school_fee_schedules` | `CREATE TABLE` trouvé |
| `school_scholarships` | `CREATE TABLE` trouvé |
| `admission_documents` | aucun `CREATE TABLE` trouvé dans 186 fichiers SQL/baseline analysés |
| `admission_forms` | aucun trouvé dans les mêmes sources |
| `canteen_consumption` | aucun trouvé |
| `canteen_diets` | aucun trouvé |
| `school_discounts` | aucun trouvé |
| `school_posts` | aucun trouvé |
| `school_services` | aucun trouvé |
| `school_sibling_rules` | aucun trouvé |
| `waiting_lists` | aucun trouvé |

**Options étayées :** corriger un renvoi §17 si le propriétaire confirme un contrat existant; documenter un contrat à partir d’une source métier validée; ou garder l’élément sans contrat certifié jusqu’à ce que son schéma/rôle métier soit défini. Les neuf absences SQL peuvent aussi être des vues, noms fonctionnels, tables créées ailleurs ou éléments prévus; les sources consultées ne permettent pas de choisir.

**Risque et manque :** fabriquer des champs, contraintes, règles ou permissions à partir du nom d’un identifiant produirait un contrat inventé. Il manque la correspondance entre chaque ligne de sous-module, l’entité canonique et la source métier/schéma faisant autorité. Les 16 lignes RH explicitement `A_DECIDER` restent distinctes de ces 47 lignes.

**Vérification complémentaire (audit tiers en lecture seule, clone complet, 2026-12-19) :** le script v2.3 scannait `supabase/baseline` et `supabase/live-baseline` de façon non récursive et ignorait donc silencieusement `supabase/live-baseline/patches/` (16 fichiers `.sql` supplémentaires). Une recherche élargie — `grep` récursif sur `patches/` puis sur l’intégralité de `supabase/`, `apps/` et `packages/` — ne trouve aucune occurrence des 9 identifiants sans `CREATE TABLE` (`admission_documents`, `admission_forms`, `canteen_consumption`, `canteen_diets`, `school_discounts`, `school_posts`, `school_services`, `school_sibling_rules`, `waiting_lists`), ni comme table, ni comme vue, ni comme usage applicatif. Le constat D9 ci-dessus est donc confirmé, pas affaibli. Le script a néanmoins été corrigé en v2.4 (scan SQL récursif via `listSqlFilesRecursive`) par robustesse méthodologique pour les audits futurs ; le recalcul avec ce correctif produit exactement le même ensemble de 143 tables de migration et les mêmes verdicts B04/B05/B06/D7 (vérifié par exécution réelle, diff octet par octet des CSV).

## Contrôles réexaminés, sans décision propriétaire

- **D5 :** complétions sourcées appliquées (sections §§17/18 restantes complétées depuis les fiches §J des écrans §19 ; insertions §20 filtrées par autorisation §09.2). Les 182 références BP connues sont autorisées selon §09.2. Le critère §20 v2.6 compare l'ensemble des sous-routes §09.2 (descendantes strictes des routes §19) : 11 lignes §20 passent désormais ; les 16 restantes sont `NOT_TESTED` (inventaire partiel) — exhaustivité non prouvée, aucun rattachement inventé.
- **D8 :** les six contradictions de routes des fiches concernées sont alignées sur §09.2; les lignes B05 correspondantes conservent leurs preuves explicites. Aucun changement de source métier depuis `67a5230…` n’a été observé dans les commits vérifiés.

## Résultat d’audit associé

Les artefacts associés au HEAD `67a52300851e6d48f10192076ce97105adc89bd9` (SHA-256 master `a3b6f388…`) indiquent :
- **B04** : 3 420 `PASS_DOCUMENTAIRE`, 343 `NON_APPLICABLE`, 617 `NOT_TESTED`, 0 `FAIL` (4 380 totaux) ;
- **B05** : 261 `PASS_DOCUMENTAIRE`, 46 `PASS_HERITAGE`, 746 `NOT_TESTED`, 0 `FAIL`, 27 `A_DECIDER` (1 080 totaux) ;
- **B06** : 244 sous-modules ; rôles 220 résolus / 24 à décider (D1) ; permissions 244 extraites / 0 certifiée (D4) ; données 190 avec contrat §17 / 38 sans contrat / 16 à décider ; circuits 243 identifiés / 1 à décider (D3) ;
- **D7** : 146 écrans ; 90 routes exactes présentes dans le code ; 56 routes cibles de développement (à confirmer par le propriétaire).

Ce sont des résultats documentaires, pas une certification du fonctionnement applicatif.

Aucune opération Supabase n’a été faite. Le vérificateur `scripts/verify-b04-artifacts.mjs` passe (exit 0). Les tests unitaires passent (29/29). `git diff --check` passe. Les fichiers non suivis hors périmètre (`apps/web/playwright.config.ts`, `apps/web/tests/recipe-school-opening.spec.ts`, `docs/SMS-BLUEPRINT-CERTIFICATION-026-RESULTATS.md`) sont préservés et non commités.

**Verdict : NO GO.** Les décisions D1–D4, D6, D7 et D9, ainsi que les contrôles `NOT_TESTED`, restent à résoudre avec des preuves canoniques ou les réponses du propriétaire.
