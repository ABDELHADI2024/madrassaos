# Autopsie complète — MadrassaOS / SMS PRO

**Date de l’état observé : 3 décembre 2026**  
**Dépôt :** `ABDELHADI2024/madrassaos`  
**Branche examinée :** `dev/supabase-live-baseline-integration`  
**Environnement de données :** Supabase DEV `sms-pro-dev` (`jnqxiggbzpbrbuydvlwf`)

## 1. Conclusion lisible

Le projet possède une base technique réelle : application web Next.js, application mobile Expo, PostgreSQL/Supabase avec RLS, catalogue fonctionnel, actions serveur et migrations. La CI du dépôt a déjà validé le typage, les tests unitaires présents, ESLint, le build web et l’export JavaScript Android.

Cela **ne prouve pas que le produit est prêt pour une école réelle**. L’état est **NO GO production** : les recettes d’accès multi-écoles avec utilisateurs authentifiés ne sont pas démontrées, des portails affichent encore des données fictives, des parcours renvoient vers des pages absentes, le contrôle des modules commerciaux est mal associé à plusieurs routes, et le code source ne permet pas de reproduire à l’identique les migrations actuellement appliquées sur DEV.

Ce rapport est une autopsie, pas une correction. **Aucun code applicatif et aucune donnée/schéma DEV n’ont été modifiés pour produire ces constats.** La migration proposée par Kilo `20261203020000_v4_restore_rls_policies.sql` n’est ni sur cette branche ni appliquée à DEV ; elle n’est donc pas traitée comme une correction validée.

### Les trois constats les plus importants

1. **Risque de mauvais accès commercial aux espaces.** Plusieurs routes sont contrôlées par le mauvais code M01–M14. Selon les options souscrites par une école, l’application peut autoriser un espace non inclus ou bloquer le bon espace.
2. **Fonctions affichées ≠ fonctions livrées.** Le tableau fonctionnel versionné contient 244 lignes : 159 « interface uniquement », 24 « implémenté non testé », 61 « non implémenté ». Il n’apporte donc pas de preuve que les 244 fonctions soient opérationnelles.
3. **DEV et Git ne racontent pas le même historique.** DEV annonce 97 migrations appliquées, alors que la branche a 74 fichiers SQL ; 23 versions appliquées n’ont pas leur fichier source correspondant. Cette dérive empêche de reconstruire proprement l’environnement.

## 2. Périmètre, méthode et niveau de preuve

L’examen croise le code du dépôt sur la branche indiquée, les documents de couverture/statut et des lectures SQL de Supabase DEV. Les constats sont étiquetés selon leur provenance :

- **Code** : constat visible dans le dépôt ; cela ne prouve pas que le parcours a marché en navigateur.
- **DEV** : constat lu dans la base distante au moment de l’audit.
- **CI** : exécution automatisée rapportée par GitHub Actions.
- **À démontrer** : exige des comptes d’école authentifiés, des données de test isolées et une recette réellement exécutée.

Les données Auth de DEV sont limitées : **4 utilisateurs Auth, 2 établissements, 0 ligne dans `memberships` et 0 dans `school_memberships`, 20 lignes de rôles d’établissement (10 par école), 1 compte super administrateur actif**. Les propriétaires peuvent aussi être déterminés par `schools.owner_user_id`. En revanche, la présence de rôles précréés ne remplace pas des affiliations de comptes réelles pour tester enseignant, parent, élève, personnel et gestionnaire financier.

La recette HTTP authentifiée demeure bloquée tant que les quatre secrets `SMS_HTTP_TEST_*` ne sont pas configurés dans GitHub. Le dernier workflow observé est vert, mais son étape HTTP authentifiée a été **ignorée**. La recette E2E Playwright multi-rôles et multi-écoles n’est pas exécutée par ce workflow.

## 3. Carte du produit

### Applications et socle

- **Web** : Next.js 15, App Router, Server Actions.
- **Mobile** : Expo / React Native, connexion Supabase, stockage de session via SecureStore, choix d’établissement, interface FR/AR/EN et RTL.
- **Domaine** : logique TypeScript séparée pour gouvernance, pédagogie, finance, Massar et SaaS.
- **Base** : Supabase PostgreSQL ; 95 tables publiques observées, toutes avec RLS activée.
- **Fichiers** : stockage Supabase avec buckets publics pour logos/ressources de marque et buckets privés pour imports et documents scolaires.
- **Fonctions Edge** : aucune listée dans le projet au moment de l’examen.
- **Intégrations externes métier** : aucun connecteur actif vérifié pour SMS, email, paiement ou API Massar.

La présence d’un écran, d’une route ou d’une action serveur ne prouve ni son raccordement de bout en bout, ni son autorisation correcte, ni son fonctionnement dans un vrai compte.

### Les neuf pôles et couverture enregistrée

| Pôle | Périmètre | Modules annoncés | Lignes fonctionnelles | Interface uniquement | Implémenté, non testé | Non implémenté |
|---|---|---:|---:|---:|---:|---:|
| GOV | Gouvernance et administration | 6 | 26 | 19 | 5 | 2 |
| PED | Pédagogie et vie scolaire | 13 | 60 | 35 | 10 | 15 |
| FIN | Finance scolaire et comptabilité | 7 | 31 | 23 | 0 | 8 |
| COM | Communication et portails | 7 | 29 | 23 | 0 | 6 |
| LOG | Logistique et services | 7 | 30 | 21 | 0 | 9 |
| HR | Ressources humaines | 4 | 16 | 8 | 0 | 8 |
| PIL | Direction et pilotage | 4 | 17 | 14 | 1 | 2 |
| DOC | Documents et intégrations | 4 | 17 | 3 | 8 | 6 |
| SEC | Sécurité et traçabilité | 4 | 18 | 13 | 0 | 5 |
| **Total du CSV** | **9 pôles** | **56** | **244** | **159** | **24** | **61** |

Lecture importante : « interface uniquement » signifie que l’interface est recensée mais que le comportement métier n’est pas établi par cette matrice. « Implémenté, non testé » ne signifie pas « validé ». Le référentiel ne contient pas de statut de recette réelle PASS par sous-fonction.

Le document `PROJECT-STATUS.md` est périmé : il décrit 92 tables, 0 utilisateur Auth et 8 fonctions anon SECURITY DEFINER. La lecture DEV actuelle donne respectivement **95**, **4** et **3**. Un autre rapport de progression daté du 2 décembre répète le nombre de 0 utilisateur Auth. Les rapports doivent être datés et reliés à une preuve/exécution précise.

### Les 56 modules annoncés

- **GOV (6)** : organigramme/fonctions, nominations/délégations, autorisations/validations, structure établissement, gouvernance de groupe, tâches/processus.
- **PED (13)** : admissions/inscriptions, élèves/familles, classes/scolarité, programmes/matières, emplois du temps, présences/retards, devoirs/cahier de texte, notes/bulletins, compétences, examens, apprentissage numérique, discipline/valorisation, orientation/accompagnement.
- **FIN (7)** : tarifs/frais, facturation scolaire, encaissements, impayés/relances, caisse/trésorerie, comptabilité générale, budgets/achats.
- **COM (7)** : portail parents, portail élèves, portail enseignants, messagerie, notifications multicanales, agenda/événements, enquêtes/sondages.
- **LOG (7)** : cantine, transport, bibliothèque/CDI, infirmerie/santé, activités/garderie, inventaire/équipements, locaux/sécurité physique.
- **HR (4)** : dossiers du personnel, temps/absences, paie, développement RH.
- **PIL (4)** : tableaux de bord, rapports/exports, objectifs/qualité, risques/conformité.
- **DOC (4)** : gestion documentaire, échanges Massar, connecteurs/API, import/migration.
- **SEC (4)** : identités/accès, audit/preuves, confidentialité, continuité/sauvegardes.

#### Défaut de cohérence du catalogue

Le fichier `packages/types/src/catalog.ts` annonce 244 sous-modules. La somme des sous-comptages indiqués par pôle vaut **242** (PED indique 58 alors que le CSV en contient 60) et le tableau `SUBMODULE_CATALOG` n’a que **227 entrées** : **17 entrées fonctionnelles n’ont pas de définition canonique**. Les familles concernées sont GOV-APR, PED-ADM, PED-CUR, PED-CMP, PED-LMS, PED-ORI, FIN-FEE, FIN-DUN, FIN-BUD, COM-NTF, LOG-HLT, PIL-OBJ, DOC-API, DOC-MIG et SEC-AUD. Il faut réaligner catalogue, CSV, routes et statut avant d’utiliser le catalogue comme source produit ou commerciale.

### Commutateurs d’abonnement M01–M14

M01 Élèves/familles ; M02 Admissions/inscriptions ; M03 Pédagogie/notes ; M04 Présences/vie scolaire ; M05 Paiement ; M06 Communication ; M07 Transport ; M08 Cantine ; M09 Bibliothèque ; M10 Activités ; M11 Import/Export Massar ; M12 RH ; M13 Documents/attestations ; M14 Portails parents/élèves.

Dans `apps/web/src/lib/module-guard.ts`, plusieurs correspondances route → commutateur sont décalées :

| Route | Code actuellement affecté | Code attendu d’après le catalogue |
|---|---:|---:|
| `/school/admissions` | M04 | M02 |
| `/school/attendance` et `/school/discipline` | M05 | M04 |
| `/school/grades` | M06 | M03 |
| `/school/finance` | M07 | M05 |
| `/school/hr` | M08 | M12 |
| `/school/logistics` | M09 | M07/M08/M09/M10 selon la sous-route |
| `/school/communication` | M10 | M06 |
| `/school/documents` | M11 | M13 |
| `/school/massar` | M12 | M11 |

Les trois routes pédagogiques `academics`, `homework`, `year-transition` utilisent M03. Ce défaut est **confirmé dans le code**. La matrice exacte d’accès effectif de chaque école reste à établir par test authentifié après correction.

## 4. Rôles, espaces et autorisations

### Rôles de plateforme

Le code déclare sept profils de plateforme : `super_admin`, `tech_admin`, `client_manager`, `billing_manager`, `support_agent`, `sales_rep`, `auditor`. Un seul compte plateforme actif a été observé en DEV, avec le rôle `super_admin`.

Les actions plateforme appellent un garde `requirePlatformAdmin()` et les contrôles DB `is_platform_admin()` / `is_super_admin()`. Le compte super administrateur doit être testé contre chaque opération de création d’établissement, abonnement, facture SaaS, prospect, contrat, conversion et invitation propriétaire. La simple existence des 7 types n’établit pas que leurs permissions distinctes soient finalisées.

### Rôles d’établissement

Les dix codes créés par défaut sont : `owner`, `director`, `pedagogic_director`, `school_admin`, `secretary`, `finance`, `teacher`, `staff`, `parent`, `student`. Certaines politiques mentionnent aussi `admissions`, qui n’est pas dans ces dix rôles semés ; cette capacité ne peut donc pas être attribuée via le jeu initial sans mécanisme complémentaire.

Les fonctions de rôles calculent les accès directs via le propriétaire de l’école et les affiliations, puis ajoutent les délégations actives sans délégation transitive. Le contrôle est principalement défendu par RLS et par des RPC ciblées. Il faut toutefois valider en vrai :

- deux écoles A et B, avec utilisateurs de chacune ;
- un utilisateur membre de deux écoles ;
- propriétaire, direction, finance, secrétariat, enseignant, parent et élève ;
- rôle suspendu, délégation expirée/révoquée et établissement suspendu ;
- lecture, insertion, modification, suppression et appel RPC, sur chaque famille de données ;
- pièces jointes privées et URL signées.

**RLS activée ne signifie pas isolation démontrée.** L’absence de lignes de memberships rend les recettes classiques non représentatives ; aucune preuve de non-divulgation entre deux écoles n’a été produite dans cet audit.

### Routage et sélection de contexte

Le middleware exige une session pour les pages protégées. Une fois connecté, il ne fait pas une autorisation complète par rôle pour chaque route d’école ; la documentation du code renvoie cette responsabilité à RLS. Il vérifie aussi si un module est activé sur l’une des écoles visibles, pas nécessairement sur l’école sélectionnée. Cela peut donner un résultat différent de l’autorisation attendue selon le contexte actif.

Le contexte d’école sélectionne l’école demandée si elle est accessible, sinon retombe sur la première école visible. La vue de session prend aussi une première école/membership et simplifie un administrateur plateforme en code `platform`. Ces choix doivent être couverts par des tests de changement de contexte, URL directe, compte multi-écoles et navigation après changement d’école.

L’interface masque certaines rubriques plateforme/portail selon le rôle, mais le masquage de navigation n’est pas une barrière de sécurité. La RLS doit rester correcte même si l’utilisateur appelle directement une route, une action serveur ou l’API.

## 5. Portails et parcours concrets

### Portail parent

La page parent actuelle présente des données codées en dur (enfants, notes, frais) et n’effectue pas de lecture Supabase. Elle ne fournit pas un véritable parcours d’accès aux données scolaires du parent. Les actions serveur parent existent mais la page ne les utilise pas et ne propose pas les formulaires attendus (ex. justification d’absence/demande d’autorisation).

Dans une action parent, le contrôle récupère une liste avec `.select(...)`; une liste vide est un tableau truthy en JavaScript, donc `if (!isParent)` ne rejette pas une absence de résultat. La RLS peut encore bloquer la requête suivante, mais le garde applicatif est incorrect et doit être corrigé puis testé.

### Portail enseignant

La page enseignant contient des valeurs d’exemple (classes/compteurs) et n’interroge pas directement la base. Des actions serveur existent pour devoirs, présence, notes et messages, mais les pages correspondantes ne sont pas toutes présentes. Plusieurs actions redirigent vers `/portal/teacher/homework`, `/attendance` ou des chemins similaires pour lesquels aucune page n’a été trouvée dans l’arborescence examinée. Le clic peut donc aboutir à une 404, même si l’action a écrit des données.

### Portail élève

C’est le portail le plus raccordé à la base : les données élève, devoirs, notes et présences sont interrogés sous le compte connecté. Un défaut de formulaire a été repéré : la page envoie `assignment_id`, alors que l’action serveur lit `homework_id`. Cela peut empêcher une remise de devoir. L’action de consultation d’emploi du temps renvoie vers `/portal/student/timetable`, route non présente dans l’arborescence examinée.

### Espaces de gestion de l’école

Le projet contient des espaces de gouvernance, élèves, admissions, pédagogie, présence/vie scolaire, finance, communication, documents/Massar, RH, logistique, rapports/tableaux de bord. Leur degré de raccordement est inégal : certaines pages ont des lectures/actions de base ; d’autres sont de simples écrans ou placeholders.

Sur 72 routes web examinées, 31 pages effectuent un appel Supabase direct. Parmi les pages fonctionnelles sans appel DB direct, dix ne contiennent qu’un placeholder très court :

- communication : messages, notifications, tâches ;
- finance : dépenses ;
- RH : employés, congés ;
- logistique : activités, cantine, bibliothèque, transport.

D’autres pages sans accès DB sont statiques ou prototypes ; il faut comparer chacune avec son sous-module déclaré avant d’annoncer sa disponibilité.

## 6. Actions métier et fonctions serveur

L’inventaire du code recense **85 actions serveur exportées** :

| Domaine | Nombre | Périmètre repéré | À terminer/valider |
|---|---:|---|---|
| Public | 1 | Soumission d’un prospect SaaS | limitation anti-abus, validation et test réel |
| Plateforme | 15 | Écoles, activation, modules, SaaS, contrats, prospects, conversion, invitation propriétaire | recette complète prospect → établissement → paiement → invitation → première connexion |
| Académique | 8 | Emploi du temps, évaluations, notes | droits enseignant/direction, cohérence d’année/classe et recette |
| Admissions | 6 | Candidatures et conversion atomique | doublons, pièces, transitions et recette complète |
| Présences | 3 | Présence et validation | justification, notification et isolation par école |
| Finance | 9 | Frais, bourses, factures, paiements, caisse, dépenses | numérotation, annulation/avoirs, rapprochement caisse, PDF, impayés |
| Gouvernance | 9 | Rôles, permissions, affiliations, délégations | matrice réelle des droits, réconciliation des invitations |
| Notes | 3 | Génération/publication de relevés | validation, publication, PDF et verrouillage |
| RH | 4 | Employés et congés | pages encore placeholders, paie non complète |
| Logistique | 9 | Transport, cantine, bibliothèque | pages encore placeholders et rôles enfants/parents |
| Élèves | 1 | Action élève | vérifier intégrité, doublons et documents |
| Tâches | 2 | Tâches/processus | notification, rôles, parcours complet |
| Workspace | 5 | CRUD générique, année active, déconnexion | revue des permissions et périmètre tenant |
| Parent | 2 | Actions parent | contrôle de rôle corrigé, UI manquante et recette |
| Élève | 2 | Remise/consultation | champ identifiant incohérent, route emploi du temps absente |
| Enseignant | 6 | Devoirs, notes, présence, messages | pages de destination manquantes, recette authentifiée |

Les actions sont du code exécuté côté serveur, pas une preuve de scénario fonctionnel. Les actions financières sensibles ont été recentrées sur des RPC pour paiement/ouverture/clôture caisse dans les changements récents ; elles demandent encore une recette HTTP authentifiée, une validation de l’idempotence et un audit des droits.

## 7. Base de données, sécurité et exploitation

### RLS et fonctions privilégiées

- **DEV : 95 tables publiques ; 95 avec RLS activée.**
- Deux tables de compteurs — `school_credit_counters` et `school_invoice_counters` — n’ont aucune policy RLS. Elles semblent internes ; leur risque réel dépend des privilèges SQL/API accordés. Ce point doit rester « à vérifier avec grants », pas être déclaré fuite sans preuve.
- **210 fonctions publiques**, dont **77 SECURITY DEFINER**. Trois fonctions privilégiées sont exécutables par anon/public : création de facture, lookup public de branding, soumission de prospect. La fonction de facture vérifie l’identité, le rôle et le module dans son corps ; son exposition est donc à examiner avec ses droits et tests, pas à qualifier seule de vulnérabilité. Branding public et capture de prospect peuvent être intentionnels ; la capture prospect doit avoir des protections anti-spam/anti-abus vérifiables.
- Les 77 fonctions ont un `search_path` défini ; 25 utilisent `public`, les autres fréquemment une valeur vide. Il faut contrôler chacune, ses schémas qualifiés et ses grants.
- Les avis Supabase comportent des avertissements de performance/maintenance : initplans RLS, politiques permissives multiples, trois doublons d’index, extension `vector` dans `public`, protection des mots de passe compromis désactivée.
- Aucun problème critique n’a été remonté par la requête d’avis exécutée ; les avertissements ne prouvent pas à eux seuls une fuite. Les tests inter-écoles authentifiés restent indispensables.

### Pièces jointes et stockage

Buckets observés :

- publics : `logos`, `madrassaos-branding`, `school-assets` (images avec limite de taille) ;
- privés : `massar-imports` (CSV/XLSX) et `school-documents` (documents/images).

Il reste à démontrer l’isolation tenant au niveau chemin/policy, les types et tailles réellement acceptés, l’expiration des liens signés, les suppressions et la non-réutilisation d’URL entre écoles. Le contenu et les noms de fichiers ne doivent jamais être traités comme autorisation.

### Dérive de migrations

La branche contient 74 migrations SQL ; DEV indique 97 migrations appliquées. **23 versions présentes en base n’ont pas de fichier correspondant sur la branche :**

`20261202210303`, `20261202210541`, `20261202211432`, `20261202211613`, `20261202211754`, `20261202211817`, `20261202211826`, `20261202212034`, `20261202212049`, `20261202212054`, `20261202212107`, `20261202212128`, `20261202212134`, `20261202212157`, `20261202214329`, `20261202214334`, `20261202214806`, `20261202214954`, `20261202215601`, `20261202220503`, `20261202220653`, `20261202221309`, `20261202222035`.

Aucune migration source de cette branche n’apparaît absente de DEV. Il faut récupérer et examiner les 23 définitions exactes depuis l’historique autorisé, les comparer au schéma réel, puis les remettre dans la source canonique par une procédure traçable. Ne pas fabriquer des fichiers SQL d’après le seul état final de la base.

## 8. Finance et arbitrage caisse

La décision technique déjà enregistrée conserve **une caisse centrale et une seule session ouverte par établissement**. Les tables enregistrent session, auteur et soldes déclarés. Les paiements n’ont pas de `cash_register_id`. La RPC de clôture enregistre le montant déclaré mais ne calcule pas le montant théorique. Le système n’est donc pas encore un rapprochement de caisse comptable.

À faire avant encaissements réels : lier chaque paiement en espèces à la session dans la même transaction, refuser caisse fermée ou appartenant à une autre école, calculer fond initial + entrées cash − sorties cash validées, conserver l’écart signé, protéger les mouvements après clôture, auditer les corrections, tester concurrence/idempotence et traiter l’historique sans inventer de rattachement.

Autres chantiers finance recensés : numérotation des factures, avoirs/annulations, échéanciers, remboursements, génération PDF, impayés/relances, budgets/achats et séparation des tâches.

## 9. Tests, livraison et plateformes

### CI

Le workflow observé est vert pour le typecheck, les tests unitaires existants, ESLint, build de production web, typecheck mobile et export JS Android. Cela valide la compilation et les tests présents sur ce commit, pas tous les usages métier. L’étape HTTP authentifiée a été ignorée faute de secrets. Playwright E2E multi-rôles n’est pas exécuté dans ce workflow.

La matrice des tests doit couvrir les actions HTTP réelles, l’accès d’un parent à son enfant, le changement d’école, la séparation A/B, les permissions refusées et les erreurs de formulaire.

### Mobile

L’application mobile possède une connexion et quelques écrans génériques de tableau de bord, notes, paiements et contexte. La compilation native iOS/Android, les tests sur appareil, la totalité des espaces par rôle, les notifications push et la publication store ne sont pas démontrées. L’export JavaScript Android CI ne vaut pas compilation native.

### Notifications, email, intégrations

La matrice COM signale 23 sous-fonctions « interface uniquement » et 6 non implémentées ; aucun service d’envoi email/SMS/push opérationnel n’a été confirmé. Les notifications en base ne prouvent pas leur livraison. Massar, passerelles de paiement, webhooks et connecteurs email/SMS doivent être traités comme intégrations non démontrées.

## 10. Registre de travail restant, par priorité

### P0 — Bloque la confiance dans le produit et les données

1. Réconcilier les 23 migrations divergentes entre DEV et Git ; fixer le processus pour qu’aucun changement SQL ne reste hors source.
2. Corriger le mapping route → abonnement M01–M14 et le rendre spécifique à la sous-route logistique ; ajouter des tests déterministes.
3. Corriger les incohérences catalogue/CSV/routes : 227 vs 244, compte PED 58 vs 60, 17 définitions absentes.
4. Configurer les secrets de test dédiés et exécuter HTTP authentifié ; établir deux écoles de recette et prouver qu’A ne lit ni ne modifie B.
5. Corriger les trois défauts de parcours confirmés : portail parent fictif/garde parent erroné ; champ `assignment_id`/`homework_id` ; destinations enseignant et emploi du temps élève absentes.
6. Rafraîchir `PROJECT-STATUS.md` et les rapports associés à partir de preuves datées ; remplacer les chiffres périmés.

### P1 — Accès, finances et parcours scolaires critiques

7. Auditer les 77 fonctions SECURITY DEFINER : grants, search_path, contrôle d’identité, tenant, module, rôle, erreurs ; décider explicitement du niveau anon des trois fonctions.
8. Tester la matrice complète de rôles, délégations, comptes suspendus, utilisateurs multi-écoles et routes directes.
9. Terminer la caisse : liaison paiement/session, solde théorique, écarts, verrouillage après clôture, audit et tests de concurrence.
10. Recetter admissions → conversion → élève, présence → justificatif → validation, évaluations → notes → validation/publication/bulletin.
11. Vérifier numérotation, avoirs, remboursements, factures PDF, impayés et relances par scénarios réels.

### P2 — Compléter les pôles métier

12. Remplacer les placeholders messages, notifications, tâches, dépenses, RH employés/congés et logistique cantine/bibliothèque/transport/activités par des parcours réellement sauvegardés et autorisés.
13. Rendre parent, élève et enseignant réellement dynamiques, avec navigation sans 404, formulaires et pièces jointes sécurisées.
14. Livrer communication email/SMS/push, Massar et intégrations de paiement avec journaux, reprises et gestion des échecs.
15. Compléter budgets/achats, comptabilité, paie, examens, compétences, LMS, orientation/santé, documents signés, API et sauvegarde/restauration testée, selon le catalogue produit validé.

### P3 — Recette et exploitation avant lancement

16. Construire le parcours Super Admin complet : prospect → offre → établissement → abonnement → paiement → invitation → première connexion propriétaire.
17. Finir la recette multi-écoles E2E, tests de charge, audit de sécurité final et restauration à partir d’une sauvegarde.
18. Tester compilation native Android/iOS, appareils, rôles, marque par établissement, push et publication.
19. Écrire la documentation utilisateur et support, ainsi que procédures d’incident, sauvegarde, restauration et déploiement.
20. Définir un tableau de bord de couverture où chaque fonction a une preuve : code lié, test automatisé, résultat daté et statut clair.

## 11. Décision finale

**État : NO GO production, GO pour un programme de correction et de recette ordonné.**

La priorité immédiate n’est pas d’ajouter des écrans au hasard : il faut d’abord restaurer la vérité de la source des migrations, réparer la barrière d’abonnement et rendre possible une vraie recette authentifiée multi-écoles. Ensuite viennent les parcours élèves/parents/enseignants, la finance sûre et les intégrations. Tant que ces preuves ne sont pas obtenues, le nombre de tables, d’actions ou d’écrans ne doit pas être présenté comme un niveau de complétude du produit.

### Références internes principales

- `packages/types/src/catalog.ts` — pôles, modules, commutateurs et catalogue de sous-modules.
- `apps/web/src/lib/module-guard.ts` — correspondance routes/modules.
- `apps/web/src/middleware.ts` et `apps/web/src/lib/school-context.ts` — session et contexte d’établissement.
- `docs/decisions/ARBITRAGE-CAISSE-2026-12-03.md` — arbitrage caisse déjà consigné.
- `PROJECT-STATUS.md` — statut projet à actualiser, actuellement périmé.
- `FUNCTIONAL-COVERAGE-V4.csv` — matrice fonctionnelle de 244 lignes.
