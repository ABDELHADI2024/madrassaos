# REF-005-B9 — Pôle Sécurité

Projet MadrassaOS / SMS PRO. Source figée 5d7b64ca2335783ccb6a86538803104a47a1b38b. Branche documentaire docs/madrassaos-master-reference. Sources : packages/types/src/catalog.ts, matrice historique 244, code ciblé, snapshots REF003/004. Aucun accès DEV nouveau, aucune exécution de test, aucun changement applicatif ou SQL. Scores estimés UI20 + logique30 + persistance25 + autorisation15 + recette10 (0 faute de preuve nouvelle), maquette plafonnée 20. Une fondation réelle ne certifie pas le parcours. Priorités proposées, non incidents confirmés.

## Bloc 1/2 — Sous-modules 1 à 9

| N° | ID | Libellé | État | Score |
|---:|---|---|---|---:|
| 1 | SEC-IAM-01 | Authentification | Partiel | 70 % |
| 2 | SEC-IAM-02 | Rôles par établissement | Partiel | 45 % |
| 3 | SEC-IAM-03 | Permissions granulaires | Maquette | 20 % |
| 4 | SEC-IAM-04 | Accès multi-écoles | Partiel | 50 % |
| 5 | SEC-IAM-05 | Sessions et révocation | Partiel | 43 % |
| 6 | SEC-AUD-01 | Journal des actions | Maquette | 20 % |
| 7 | SEC-AUD-02 | Historique des validations | Partiel | 39 % |
| 8 | SEC-AUD-03 | Exports d'audit | Maquette | 5 % |
| 9 | SEC-AUD-04 | Alertes de sécurité | Maquette | 13 % |

### 1. SEC-IAM-01 — Authentification

- Catalogue : implemented ; route /auth/login. Matrice historique : CODE_VERIFIED.
- Objectif : Authentification réel, contrôlé, traçable et vérifiable.
- État : Partiel ; **70 %** (UI 17/20, logique 24/30, persistance 20/25, autorisation 9/15, recette 0/10).
- Preuves source : auth/login/page.tsx : signInWithPassword, redirection continue, erreur brute, message MFA sans challenge. callback/route.ts : verifyOtp invite, exchangeCodeForSession PKCE, getUser, allowlist next, UUID école, Cache-Control no-store. set-password/actions.ts : min 8, confirmation, updateUser, allowlist. Mobile App.tsx : login réel.
- Données et dépendances : Supabase Auth, profiles, invitations, cookies SSR, SecureStore mobile (REF002). Advisor REF004 : protection mots de passe compromis désactivée ; paramètres MFA/rate limit non vérifiés.
- Espaces et permissions cibles : tous acteurs authentifiés ; MFA renforcée plateforme, propriétaires et fonctions sensibles.
- Règles et tâches : Activer et vérifier MFA pour rôles sensibles, assurance AAL2 côté serveur, récupération sécurisée, messages génériques, limitation tentatives, expiration/rejeu invitation, configuration redirect allowlist, journalisation sans secrets.
- Pièces jointes : aucune pièce d'identité imposée ; preuve technique expurgée.
- Notifications : connexion inhabituelle/récupération ; livraison non démontrée.
- Web : Partiel. Android/iOS : login réel dans source, recette appareil non exécutée.
- Recette cible : Connexion valide/invalide, invitation expirée/rejouée, callback externe refusé, MFA absent/valide, récupération, logout et accès direct, Android/iOS. Non exécutée.
- LOTS : 02,03,04,15 ; 14/15/16 transversaux. Priorité P0.

### 2. SEC-IAM-02 — Rôles par établissement

- Catalogue : implemented ; route /school/governance/org. Matrice historique : PARTIAL.
- Objectif : Rôles par établissement réel, contrôlé, traçable et vérifiable.
- État : Partiel ; **45 %** (UI 12/20, logique 14/30, persistance 12/25, autorisation 7/15, recette 0/10).
- Preuves source : roles/page.tsx lit school_roles avec name,is_system,is_active,revision absents du snapshot ; formulaires create/update/deleteRole. school-context.ts et session-view.ts utilisent sources différentes pour admin ; rôles système et affectations existants mais cohérence non démontrée.
- Données et dépendances : school_roles : label,origin,route,is_sensitive ; memberships : FK composite role_id/school_id, assigned_class_ids/assigned_subject_ids ; school_memberships historique ; REF004 20 rôles, 0 memberships et 0 school_memberships au snapshot.
- Espaces et permissions cibles : propriétaire et gestionnaire habilité local ; plateforme administration SaaS distincte ; groupe mandaté.
- Règles et tâches : Aligner schéma/actions, canoniser affectations après mapping, protéger rôles système, gestion atomique et auditée, propriétaire local distinct du groupe et plateforme, vérifier délégations et révocation.
- Pièces jointes : mandat/justificatif privé si nécessaire.
- Notifications : changement affectation ; livraison non démontrée.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; administration web prioritaire, mobile selon droits.
- Recette cible : Création rôle local, rôle système non modifiable, rôle école B refusé, retrait effectif, propriétaire/finance/enseignant, concurrence et rollback. Non exécutée.
- LOTS : 02,03,06 ; 14/15/16 transversaux. Priorité P0.

### 3. SEC-IAM-03 — Permissions granulaires

- Catalogue : implemented ; route /school/governance/permissions. Matrice historique : PARTIAL.
- Objectif : Permissions granulaires réel, contrôlé, traçable et vérifiable.
- État : Maquette ; **20 %** (UI 7/20, logique 5/30, persistance 5/25, autorisation 3/15, recette 0/10).
- Preuves source : permissions/page.tsx : mockPermissions et mockRolePermissions, codes fictifs director_general/accountant etc. governance/actions.ts : JSON.parse, suppression puis insertion non atomique, erreurs ignorées. session-view.ts ne charge pas role_permissions ; module-guard contrôle abonnement, pas permission individuelle.
- Données et dépendances : role_permissions : role_id,permission_code,scope_rule NOT NULL ; 0 lignes snapshot REF004 ; défaut scope_rule non vérifié. Helpers historiques/v4 divergents ; politiques sensibles à requalifier.
- Espaces et permissions cibles : administrateur habilité ; utilisateur consulte droits propres ; contrôle serveur de chaque action.
- Règles et tâches : Catalogue canonique action/ressource/scope, refus par défaut, décision serveur et RLS cohérentes, scope classe/matière/enfant, transaction versionnée, audit, contrôle délégation et permissions effectives.
- Pièces jointes : matrice versionnée et preuve de décision.
- Notifications : changement droits sensibles ; livraison non démontrée.
- Web : Maquette. Android/iOS : parcours dédié non démontré ; administration web prioritaire, mobile selon droits.
- Recette cible : Droit absent, lecture seule, classe B, parent autre enfant, rôle local, module désactivé, modification concurrente, rollback, révocation. Non exécutée.
- LOTS : 02,03 ; 14/15/16 transversaux. Priorité P0.

### 4. SEC-IAM-04 — Accès multi-écoles

- Catalogue : implemented ; route /select-context. Matrice historique : PARTIAL.
- Objectif : Accès multi-écoles réel, contrôlé, traçable et vérifiable.
- État : Partiel ; **50 %** (UI 11/20, logique 17/30, persistance 15/25, autorisation 7/15, recette 0/10).
- Preuves source : Route catalogue /select-context absente (404 source, arbre confirme). school-context.ts choisit première école si ID invalide ; session-view.ts première école par nom ; middleware contrôle module seulement si école trouvée. Mobile App.tsx sélecteur école réel, fallback visuel première école et requêtes par activeSchoolId.
- Données et dépendances : schools, memberships, school_memberships, school_groups ; REF004 0 groupes et affectations au snapshot ; RLS et helpers existants, isolation non testée.
- Espaces et permissions cibles : tous acteurs selon affectations actives ; groupe mandaté ; famille uniquement enfants liés.
- Règles et tâches : Sélecteur explicite espace/école/année/rôle, refuser contexte invalide pour mutation, recalcul droits, vider cache et requêtes anciennes, pas d'union de privilèges entre écoles, groupe mandaté, parent multi-école.
- Pièces jointes : mandat groupe privé si nécessaire.
- Notifications : retrait accès ; livraison non démontrée.
- Web : Partiel. Android/iOS : sélecteur école présent, isolation non certifiée.
- Recette cible : Utilisateur plateforme/groupe/école A, école B sans mandat, changement rôle, URL forgée, contexte révoqué, cache mobile, deux onglets, changement année. Non exécutée.
- LOTS : 02,03,05,09,15 ; 14/15/16 transversaux. Priorité P0.

### 5. SEC-IAM-05 — Sessions et révocation

- Catalogue : implemented ; route /school/governance/audit. Matrice historique : PARTIAL.
- Objectif : Sessions et révocation réel, contrôlé, traçable et vérifiable.
- État : Partiel ; **43 %** (UI 8/20, logique 15/30, persistance 14/25, autorisation 6/15, recette 0/10).
- Preuves source : middleware.ts getUser et cookies SSR ; mobile getSession/onAuthStateChange/signOut, reset écoles et activeSchoolId au logout. Route catalogue audit ne contient pas gestion sessions. governance/actions.ts revokeDelegation change status seulement, sans revoked_by ; pas de preuve révocation Auth multi-device.
- Données et dépendances : Supabase Auth sessions, memberships/status, delegations/status/ends_at/revoked_by. REF004 paramètres durée JWT et Auth non vérifiés.
- Espaces et permissions cibles : utilisateur ses sessions ; administrateur révocation limitée à son périmètre selon procédure.
- Règles et tâches : Inventaire sessions utilisateur, révocation individuelle/globale autorisée, contrôle droits DB à chaque action, durée JWT et refresh maîtrisés, réauthentification sensible, purge caches et données locales, distinguer retrait rôle et déconnexion.
- Pièces jointes : rapport révocation expurgé.
- Notifications : révocation session ; livraison non démontrée.
- Web : Partiel. Android/iOS : session/logout présents, révocation distante non démontrée.
- Recette cible : Logout F5, retour navigateur, refresh expiré, révocation sur autre appareil, JWT encore valide après retrait rôle, délégation expirée, perte réseau, changement compte. Non exécutée.
- LOTS : 02,03,15 ; 14/15/16 transversaux. Priorité P0.

### 6. SEC-AUD-01 — Journal des actions

- Catalogue : implemented ; route /school/governance/audit. Matrice historique : PARTIAL.
- Objectif : Journal des actions réel, contrôlé, traçable et vérifiable.
- État : Maquette ; **20 %** (UI 6/20, logique 6/30, persistance 5/25, autorisation 3/15, recette 0/10).
- Preuves source : audit/page.tsx affiche mockAuditLogs, filtres locaux, titre journal immuable non prouvé. RPC financières et migrations audited membership/platform/grades constituent fondations ; REF004 politique INSERT audit_logs acteur auth.uid, contenu potentiellement déclaratif.
- Données et dépendances : audit_logs : domain,school_id,actor_user_id,action_code,entity_type,entity_id,metadata,created_at ; index école/date. school_membership_audit et v1/v2 platform audit existent.
- Espaces et permissions cibles : auditeur habilité lecture locale ; plateforme journal SaaS distinct ; aucun agent ordinaire ne modifie les traces.
- Règles et tâches : Raccorder lecture paginée par tenant, générer événements serveur transactionnels, interdire écriture client arbitraire, append-only pour rôles courants, journaliser échecs séparément, corrélation, redaction, rétention.
- Pièces jointes : preuve d'audit privée si nécessaire.
- Notifications : événement critique ; livraison non démontrée.
- Web : Maquette. Android/iOS : parcours dédié non démontré ; administration web prioritaire, mobile selon droits.
- Recette cible : Action métier et audit atomiques, tentative falsification, UPDATE/DELETE refusés, lecture école B, pagination, erreur transaction, absence secrets. Non exécutée.
- LOTS : 02,03,16 ; 14/15/16 transversaux. Priorité P0.

### 7. SEC-AUD-02 — Historique des validations

- Catalogue : implemented ; route /school/governance/audit. Matrice historique : PARTIAL.
- Objectif : Historique des validations réel, contrôlé, traçable et vérifiable.
- État : Partiel ; **39 %** (UI 9/20, logique 12/30, persistance 12/25, autorisation 6/15, recette 0/10).
- Preuves source : audit/page.tsx mockValidations. approvals/page.tsx lit approval_requests et décide par UPDATE filtré id/school/neq requester ; pas de filtre pending, decision non validée (autre valeur devient rejected), pas de vérification explicite approbateur habilité ni nombre de lignes. UI affiche boutons seulement pending et non demandeur.
- Données et dépendances : approval_requests : requester/approver/executor, status, payload, dates. REF004 v3_approval_requests_access ALL large membership, efficacité avec autres politiques/grants à vérifier.
- Espaces et permissions cibles : demandeur, approbateur habilité et exécutant distincts selon règle métier.
- Règles et tâches : Machine états atomique, permission approbateur spécifique, séparation demandeur/approbateur/exécutant selon criticité, verrou ou CAS pending, payload immuable, exécution autorisée et audit, résultat zéro ligne traité.
- Pièces jointes : justificatif métier privé selon action.
- Notifications : demande/décision/exécution ; livraison non démontrée.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; administration web prioritaire, mobile selon droits.
- Recette cible : Auto-approbation refusée, membre non habilité, décision invalide, double décision concurrente, demande déjà décidée, exécution avant approbation, école B, zéro ligne. Non exécutée.
- LOTS : 02,03,06,08 ; 14/15/16 transversaux. Priorité P0.

### 8. SEC-AUD-03 — Exports d'audit

- Catalogue : partial ; route /school/governance/audit. Matrice historique : PARTIAL.
- Objectif : Exports d'audit réel, contrôlé, traçable et vérifiable.
- État : Maquette ; **5 %** (UI 5/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Preuves source : audit/page.tsx bouton Export CSV sans onClick ni formAction ; données mock. Helper Massar neutralizeSpreadsheetCell existe ailleurs mais non raccordé audit.
- Données et dépendances : audit_logs et autres journaux réels non reliés à export.
- Espaces et permissions cibles : auditeur habilité export limité à son périmètre.
- Règles et tâches : Export serveur autorisé, filtres et périmètre, pagination/limites, CSV neutralisé, métadonnées et identifiant export, journal de téléchargement, fichier privé à expiration, données minimisées.
- Pièces jointes : export privé temporaire.
- Notifications : export sensible ; livraison non démontrée.
- Web : Maquette. Android/iOS : parcours dédié non démontré ; administration web prioritaire, mobile selon droits.
- Recette cible : Bouton réel, export filtré, injection formule, utilisateur non habilité, école B, volume, expiration URL, trace export. Non exécutée.
- LOTS : 02,13,16 ; 14/15/16 transversaux. Priorité P1.

### 9. SEC-AUD-04 — Alertes de sécurité

- Catalogue : planned ; route aucune. Matrice historique : NOT_IMPLEMENTED.
- Objectif : Alertes de sécurité réel, contrôlé, traçable et vérifiable.
- État : Maquette ; **13 %** (UI 10/20, logique 3/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Preuves source : security/page.tsx contient mockAlerts (7 exemples), filtres locaux, catégories et statuts ; aucune preuve collecte/détection réelle. Route non déclarée au catalogue pour SEC-AUD-04, mais page de maquette existe.
- Données et dépendances : audit_logs et journaux Auth comme sources potentielles ; aucune table dédiée alertes identifiée dans REF003. Advisor sécurité n'est pas centre incidents applicatif.
- Espaces et permissions cibles : responsable sécurité habilité ; support plateforme exceptionnel et audité.
- Règles et tâches : Collecte minimale, règles détectant échecs auth/élévation/refus inter-tenant/export anormal, déduplication et seuils, assignation, acquittement, résolution, escalade, notification sécurisée, contrôle faux positifs.
- Pièces jointes : preuve incident expurgée.
- Notifications : alerte/escalade ; livraison non démontrée.
- Web : Maquette. Android/iOS : parcours dédié non démontré ; administration web prioritaire, mobile selon droits.
- Recette cible : Événement synthétique, seuil, doublon, faux positif, accès limité, notification sans secret, incident résolu, absence données fictives. Non exécutée.
- LOTS : 02,11,16 ; 14/15/16 transversaux. Priorité P1.

## Analyse transversale

### A. Authentification, assurance et session

Le login utilise Supabase Auth réel, pas un compte fictif. La présence du texte MFA ne démontre ni enrôlement ni challenge ni contrôle AAL2. Le callback distingue invitation OTP et PKCE, vérifie getUser, restreint next et valide school_id comme UUID ; ce dernier contrôle ne prouve pas l'autorisation sur l'école. setPasswordAction exige utilisateur connecté et mot de passe de huit caractères minimum ; la politique Auth effective reste à vérifier. Les tests callback et set-password existent, non exécutés ici. La protection mots de passe compromis était signalée désactivée dans REF004. Ne pas exposer erreur brute ou token ; récupération et limitation tentatives à vérifier. Exiger assurance renforcée pour opérations sensibles après arbitrage politique et parcours récupération.

Session Auth et droit métier sont distincts : un JWT valide ne doit pas permettre une action après retrait d'affectation. Révocation refresh token et expiration access token à vérifier dans environnement contrôlé ; ne pas promettre invalidation instantanée de tous JWT. Mobile : stockage sécurisé selon REF002, getSession/onAuthStateChange, signOut ; tester purge de données, requêtes en vol et cache après changement compte/école. Ne pas stocker secrets fournisseur ou service_role côté client.

### B. Autorisation multi-tenant

Modèle cible proposé : identité authentifiée → espace explicite → école/année/rôle effectifs → module actif → permission action/ressource → scope → RLS/RPC → audit. Refus par défaut ; un abonnement ne confère aucun droit individuel. Le middleware laisse passer certaines situations sans école cible trouvée et délègue autorisation à RLS. requireSchoolContext retombe sur première école si ID inconnu ; session-view choisit première école et rôle. Ces comportements sont des risques de confusion, pas preuve d'accès inter-tenant. requireSchoolContext reconnaît profile.role super_admin en plus de platform_admins actif, session-view utilise RPC is_platform_admin ; harmoniser la source d'autorité et tester révocation. Ne pas supprimer school_memberships avant mapping des consommateurs et équivalence des droits. Le snapshot REF004 compte 20 school_roles, 0 role_permissions, 0 memberships, 0 school_memberships, 0 delegations, 0 school_groups ; ce constat historique ne prouve pas état actuel ni absence d'accès owner direct.

Rôles cibles : plateforme admin SaaS, groupe mandaté, propriétaire local, direction, finance, administration, enseignant affecté, parent lié, élève propre. Pas d'union de droits entre contextes ; le groupe ne devient pas automatiquement propriétaire local. Scope classe/matière et enfant vérifié côté DB ; module désactivé refusé côté action même si URL directe. Délégation datée, révocable, limitée aux droits effectifs, pas de cascade par défaut. Les politiques et fonctions REF004 doivent être retestées en HTTP authentifié avant certification.

### C. Audit et validation

L'écran audit présente des données fictives alors que les tables existent. L'affirmation journal immuable dans UI ne constitue pas preuve. La politique INSERT audit_logs décrite REF004 permet potentiellement à un client de déclarer contenu d'événement sous son identité ; vérifier grants effectifs et autres politiques, puis privilégier événements générés par serveur. Pour une action réussie, événement dans même transaction ; pour échec, canal séparé fiable sans secrets. Lecture paginée, périmètre école et domaine, journalisation des exports, rétention et minimisation. Ne pas afficher IP ou données personnelles au-delà du besoin. Les traces de plateforme et d'école doivent être distinguées.

Le parcours approvals possède une lecture et une action réelles, mais la séparation des tâches est partielle. Le filtre neq requester ne garantit pas approbateur autorisé ni transition pending. Proposer RPC atomique vérifiant contexte, rôle, statut, payload, séparation des acteurs et résultat exact ; aucune approbation silencieuse si zéro ligne. Exécution métier séparée, idempotente et liée à décision. Vérifier politiques restrictives et permissives combinées avant conclure à une faille exploitable.

### D. Alertes et exploitation

La page governance/security est une maquette, y compris les exemples de détournement de session, accès sensible et incidents. Ne pas présenter ces exemples comme incidents réels. Concevoir collecte proportionnée, règles documentées, corrélation, seuils, déduplication, assignation, résolution et escalade. Les notifications ne contiennent pas de secrets ni données élèves inutiles. Séparer audit métier, événements Auth, alertes sécurité et incidents opérationnels. Les références juridiques fictives dans la page security seront étudiées au Bloc 2 ; aucune durée de conservation n'est validée ici.

### E. Matrice de recette minimale (non exécutée)

| Acteur / scénario | Attendu |
|---|---|
| anon | Refus des ressources privées et RPC sensibles |
| plateforme admin actif / révoqué | Autorité SaaS contrôlée ; retrait effectif |
| groupe avec / sans mandat | Agrégats autorisés ; accès individuel selon mandat |
| propriétaire école A | Gestion locale, aucun accès école B sans droit |
| finance | Opérations financières autorisées, autres domaines refusés |
| enseignant affecté / non affecté | Scope classe/matière exact |
| parent multi-école | Enfants liés seulement, contexte explicite |
| élève | Données propres seulement |
| délégation expirée | Refus même avec session Auth valide |
| module désactivé | Refus UI, action et API selon contrat |
| approbation concurrente | Une seule transition valide, trace exacte |
| export et audit | Périmètre, intégrité, confidentialité, journalisation |
| Android/iOS | Changement contexte, logout, cache, révocation |

## Registre Bloc 1

| ID | Priorité | Écart |
|---|---|---|
| SEC1-01 | P0 | MFA affichée mais challenge et AAL2 non démontrés |
| SEC1-02 | P1 | Protection mots de passe compromis signalée désactivée |
| SEC1-03 | P1 | Récupération, rate limit et paramètres Auth non vérifiés |
| SEC1-04 | P0 | Divergence autorité plateforme profile/RPC |
| SEC1-05 | P0 | Schéma school_roles incompatible avec page CRUD |
| SEC1-06 | P0 | Deux modèles affectations à réconcilier |
| SEC1-07 | P0 | Matrice permissions fictive et aucune ligne au snapshot |
| SEC1-08 | P0 | Remplacement permissions non atomique et erreurs ignorées |
| SEC1-09 | P0 | Abonnement confondu avec contrôle d'autorisation si utilisé seul |
| SEC1-10 | P0 | Fallback contexte invalide et première école |
| SEC1-11 | P1 | Route /select-context absente |
| SEC1-12 | P0 | Révocation effective des droits avec JWT valide non testée |
| SEC1-13 | P1 | Gestion sessions multi-appareils non démontrée |
| SEC1-14 | P1 | revoked_by non renseigné par action revokeDelegation |
| SEC1-15 | P0 | Audit client potentiellement déclaratif, intégrité à vérifier |
| SEC1-16 | P1 | Journal audit et historique validations fictifs |
| SEC1-17 | P0 | Décision approbation sans filtre pending ni contrôle explicite habilitation |
| SEC1-18 | P1 | Décision invalide et zéro ligne non traités |
| SEC1-19 | P1 | Export CSV sans action |
| SEC1-20 | P1 | Alertes sécurité fictives, collecte non démontrée |
| SEC1-21 | P2 | Erreurs Auth brutes et messages à harmoniser |
| SEC1-22 | P1 | Purge cache et requêtes mobiles après changement contexte non testées |

22 entrées : 11 P0, 10 P1, 1 P2. Risques et écarts, non 22 vulnérabilités prouvées. Recoupements REF004 et pôles précédents à consolider REF005-C/D.

## Bilan intermédiaire

9/18 fiches, 2 modules traités sur 4. Moyenne SEC-IAM 45.60 %, SEC-AUD 19.25 %, Bloc 1 33.89 %. 5 partiels, 4 maquettes, 0 certifié E2E. Couverture globale 235/244 = 96,31 %. Production NO GO ; scores non certification. Propositions de MFA, rôles, architecture et priorités à arbitrer, aucun changement appliqué.

## Bloc 2/2 — Sous-modules 10 à 18

Sources supplémentaires : apps/web/src/app/school/governance/privacy/page.tsx, security/page.tsx, students/page.tsx, students/actions.ts ; supabase/live-baseline/RESTORE-AUDIT.md, DEV-SETUP.md, restore-dev-v2.sql ; reports/BASELINE-DEV-INTEGRATION-20261203.md ; .github/workflows/supabase-integration.yml ; scripts/test-supabase-authenticated-http.mjs ; arbre source et snapshots REF003/004. Aucun nouveau test ni accès DEV.

| N° | ID | Libellé | État | Score |
|---:|---|---|---|---:|
| 10 | SEC-PRV-01 | Classification des données | Maquette | 19 % |
| 11 | SEC-PRV-02 | Consentements et finalités | Maquette | 18 % |
| 12 | SEC-PRV-03 | Rétention et suppression | Maquette | 15 % |
| 13 | SEC-PRV-04 | Droits des personnes | Maquette | 15 % |
| 14 | SEC-PRV-05 | Accès aux données sensibles | Partiel | 51 % |
| 15 | SEC-BCP-01 | Sauvegardes | Partiel | 21 % |
| 16 | SEC-BCP-02 | Restauration testée | Partiel | 29 % |
| 17 | SEC-BCP-03 | Disponibilité et incidents | Partiel | 14 % |
| 18 | SEC-BCP-04 | Plan de continuité | Absent | 0 % |

### 10. SEC-PRV-01 — Classification des données

- Catalogue : partial ; route aucune. Historique : PARTIAL.
- Objectif : Classification des données opérationnel, vérifiable, limité au périmètre autorisé.
- État : Maquette ; **19 %** (UI 12/20, logique 4/30, persistance 0/25, autorisation 3/15, recette 0/10).
- Preuves : privacy/page.tsx : mockClassifications, quatre niveaux public/internal/confidential/restricted ; exigences chiffrement et MFA déclaratives, aucun moteur de classification raccordé.
- Données et dépendances : REF003 : 95 tables ; REF004 : RLS, buckets publics/privés ; aucune table dédiée classification identifiée.
- Espaces et rôles cibles : responsable données plateforme et établissement, gestionnaire habilité local.
- Règles et tâches : Inventorier champs, fichiers, exports et caches ; classer par finalité et risque ; responsable, accès, durée, traitement et révision versionnés ; publication publique sur liste blanche.
- Pièces jointes : registre classification versionné.
- Notifications : changement classification sensible ; livraison non démontrée.
- Web : Maquette. Android/iOS : aucun parcours dédié certifié ; respect des droits, minimisation et purge cache à vérifier.
- Recette cible : Classer dossier élève, bulletin, facture, santé, logo ; empêcher publication d'un fichier restreint ; vérifier export et cache. Non exécutée.
- LOTS : 02,03,13,14 ; 14/15/16 transversaux. Priorité P0.

### 11. SEC-PRV-02 — Consentements et finalités

- Catalogue : implemented ; route /school/students. Historique : PARTIAL.
- Objectif : Consentements et finalités opérationnel, vérifiable, limité au périmètre autorisé.
- État : Maquette ; **18 %** (UI 11/20, logique 4/30, persistance 0/25, autorisation 3/15, recette 0/10).
- Preuves : privacy/page.tsx : mockConsents, cinq exemples et retrait fictif ; students/page.tsx et students/actions.ts : création réelle élève, aucun champ consentement ou finalité dans parcours inspecté.
- Données et dépendances : students, guardians, student_guardians, guardian_relationships ; aucune table dédiée consentements identifiée dans REF003.
- Espaces et rôles cibles : personne concernée ou représentant vérifié, gestionnaire habilité.
- Règles et tâches : Séparer base juridique et consentement ; version notice, preuve, représentant autorisé, finalité, retrait et propagation ; ne pas conditionner scolarité aux usages facultatifs ; vérifier autorité parentale.
- Pièces jointes : preuve de consentement privée et notice versionnée.
- Notifications : confirmation/retrait ; livraison non démontrée.
- Web : Maquette. Android/iOS : aucun parcours dédié certifié ; respect des droits, minimisation et purge cache à vérifier.
- Recette cible : Consentement photo distinct, refus sans blocage inscription, retrait et arrêt diffusion, représentant non autorisé refusé, historique versionné. Non exécutée.
- LOTS : 02,06,09,11,13 ; 14/15/16 transversaux. Priorité P0.

### 12. SEC-PRV-03 — Rétention et suppression

- Catalogue : planned ; route aucune. Historique : NOT_IMPLEMENTED.
- Objectif : Rétention et suppression opérationnel, vérifiable, limité au périmètre autorisé.
- État : Maquette ; **15 %** (UI 12/20, logique 3/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Preuves : privacy/page.tsx : mockRetentionSchedule et mockDeletionLogs ; security/page.tsx : mockRetentionPolicies ; dates, durées et hashes fictifs. Références juridiques françaises/RGPD non validées pour Maroc.
- Données et dépendances : FK et cascades REF003 ; Storage REF004 ; aucun moteur de rétention dédié identifié. Suppression des données de recette historique ne constitue pas politique de conservation.
- Espaces et rôles cibles : responsable traitement, juridique et exécutant habilité distinct selon criticité.
- Règles et tâches : Politique par catégorie et événement, validation juridique locale, gel légal, simulation dry-run, double contrôle, purge DB/Storage/cache, anonymisation vérifiable, journal sans contenu supprimé, traitement des sauvegardes et réapplication après restauration.
- Pièces jointes : rapport dry-run et preuve de purge expurgée.
- Notifications : échéance et échec purge ; livraison non démontrée.
- Web : Maquette. Android/iOS : aucun parcours dédié certifié ; respect des droits, minimisation et purge cache à vérifier.
- Recette cible : Échéance atteinte, gel légal, suppression partielle, reprise idempotente, fichier orphelin, restauration sans réactivation de données supprimées. Non exécutée.
- LOTS : 02,08,13,16 ; 14/15/16 transversaux. Priorité P0.

### 13. SEC-PRV-04 — Droits des personnes

- Catalogue : planned ; route aucune. Historique : NOT_IMPLEMENTED.
- Objectif : Droits des personnes opérationnel, vérifiable, limité au périmètre autorisé.
- État : Maquette ; **15 %** (UI 12/20, logique 3/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Preuves : privacy/page.tsx : mockDataSubjectRights avec isImplemented true pour sept droits ; security/page.tsx : mockDataSubjectRequests, cinq demandes fictives. Aucun workflow persistant démontré.
- Données et dépendances : profiles, students, guardians, school_documents, audit_logs ; aucune table dédiée demandes de droits identifiée dans REF003.
- Espaces et rôles cibles : personne concernée/représentant, responsable traitement et référent confidentialité.
- Règles et tâches : Créer dossier de demande, identité et représentation vérifiées, périmètre, échéance juridiquement validée, décision motivée, export expurgé des tiers, rectification contrôlée, clôture et audit. Ne pas promettre effacement absolu.
- Pièces jointes : justificatif de représentation si nécessaire, export privé.
- Notifications : accusé réception, échéance et décision ; livraison non démontrée.
- Web : Maquette. Android/iOS : aucun parcours dédié certifié ; respect des droits, minimisation et purge cache à vérifier.
- Recette cible : Parent autorisé/non autorisé, demande multi-école, données de tiers masquées, rectification, exception légale, téléchargement expiré, délai et escalade. Non exécutée.
- LOTS : 02,03,09,13,16 ; 14/15/16 transversaux. Priorité P1.

### 14. SEC-PRV-05 — Accès aux données sensibles

- Catalogue : implemented ; route /school/governance/permissions. Historique : PARTIAL.
- Objectif : Accès aux données sensibles opérationnel, vérifiable, limité au périmètre autorisé.
- État : Partiel ; **51 %** (UI 10/20, logique 15/30, persistance 17/25, autorisation 9/15, recette 0/10).
- Preuves : permissions/page.tsx matrice fictive ; security/page.tsx mockSensitiveAccess ; protections réelles dans RLS et RPC REF004. v4_teacher_can, is_student_self et helpers parent constituent fondations, pas preuve d'accès minimal universel.
- Données et dépendances : 359 politiques publiques, 77 SECDEF dans snapshot REF004 ; cinq buckets dont school-documents privé ; trois chemins historiques de rattachement parent ; grants financiers limités.
- Espaces et rôles cibles : acteurs métier selon besoin, support exceptionnel mandaté et audité.
- Règles et tâches : Matrice par champ et opération, moindre privilège, accès santé nominatif, séparation finance/RH/pédagogie, support exceptionnel justifié, liens signés courts, audit des lectures sensibles via chemin contrôlé ; tests négatifs.
- Pièces jointes : preuve d'autorisation et journal expurgé.
- Notifications : accès exceptionnel et anomalie ; livraison non démontrée.
- Web : Partiel. Android/iOS : aucun parcours dédié certifié ; respect des droits, minimisation et purge cache à vérifier.
- Recette cible : Parent autre enfant, enseignant autre classe, finance sans accès santé, support sans mandat, URL fichier autre école, révocation parent sur tous chemins. Non exécutée.
- LOTS : 02,03,08,09,12,13 ; 14/15/16 transversaux. Priorité P0.

### 15. SEC-BCP-01 — Sauvegardes

- Catalogue : partial ; route /school/settings/backup. Historique : PARTIAL.
- Objectif : Sauvegardes opérationnel, vérifiable, limité au périmètre autorisé.
- État : Partiel ; **21 %** (UI 0/20, logique 8/30, persistance 10/25, autorisation 3/15, recette 0/10).
- Preuves : Route /school/settings/backup absente de l'arbre ; live-baseline/01 à 11 SQL et restore-dev-v2.sql sont extractions de schéma. RESTORE-AUDIT.md précise pas un dump certifié.
- Données et dépendances : Supabase DB, Auth, Storage, configuration et secrets à traiter séparément ; plan fournisseur, fréquence, PITR et rétention non vérifiés.
- Espaces et rôles cibles : opérateur plateforme habilité, propriétaire école pour export logique limité.
- Règles et tâches : Inventaire sauvegardes, chiffrement, séparation des accès et environnements, copie indépendante si autorisée, vérification checksum/manifeste, surveillance des échecs, politique rétention et procédure export école distincte.
- Pièces jointes : manifeste et rapport intégrité privés.
- Notifications : échec ou retard sauvegarde ; livraison non démontrée.
- Web : Partiel. Android/iOS : aucun parcours dédié certifié ; résilience et communication incident à vérifier, administration technique web prioritaire.
- Recette cible : Sauvegarde synthétique, manifeste complet, contrôle intégrité, échec détecté, accès non autorisé refusé, vérification couverture fichiers/Auth. Non exécutée.
- LOTS : 02,16 ; 14/15/16 transversaux. Priorité P0.

### 16. SEC-BCP-02 — Restauration testée

- Catalogue : partial ; route /school/settings/backup. Historique : PARTIAL.
- Objectif : Restauration testée opérationnel, vérifiable, limité au périmètre autorisé.
- État : Partiel ; **29 %** (UI 0/20, logique 13/30, persistance 12/25, autorisation 4/15, recette 0/10).
- Preuves : RESTORE-AUDIT.md : NO GO temporaire et aucune restauration à cette étape ; restore-dev-v2.sql schéma seul ; BASELINE-DEV-INTEGRATION-20261203.md rapporte application migrations et tests RPC, pas restauration complète de données et fichiers.
- Données et dépendances : Historique reconstruction DEV, extensions, enums, tables, fonctions, contraintes, index, triggers, RLS, ACL et Storage ; données/Auth/secrets/cron exclus du plan historique.
- Espaces et rôles cibles : opérateur restauration distinct du valideur, responsables métier pour recette.
- Règles et tâches : Exercice isolé avec données synthétiques, restauration DB et fichiers cohérents, stratégie Auth et secrets, neutraliser effets externes, comparer comptes/checksums, tests RLS, mesure RPO/RTO, rapport et décision avant bascule.
- Pièces jointes : rapport restauration et résultats tests privés.
- Notifications : résultat exercice et échec ; livraison non démontrée.
- Web : Partiel. Android/iOS : aucun parcours dédié certifié ; résilience et communication incident à vérifier, administration technique web prioritaire.
- Recette cible : Restauration point choisi, intégrité FK, fichiers et liens, identité et droits, finance équilibrée, suppression antérieure réappliquée, rollback, mesure durée. Non exécutée.
- LOTS : 02,16 ; 14/15/16 transversaux. Priorité P0.

### 17. SEC-BCP-03 — Disponibilité et incidents

- Catalogue : planned ; route aucune. Historique : NOT_IMPLEMENTED.
- Objectif : Disponibilité et incidents opérationnel, vérifiable, limité au périmètre autorisé.
- État : Partiel ; **14 %** (UI 5/20, logique 7/30, persistance 0/25, autorisation 2/15, recette 0/10).
- Preuves : security/page.tsx alertes fictives ; workflow supabase-integration.yml typecheck/test/lint/build et mobile ; script HTTP lecture deux tables finance, étape ignorée avec succès si quatre secrets absents ; aucune supervision production continue démontrée.
- Données et dépendances : CI et audit_logs fondations ; pas de registre incidents dédié identifié REF003 ; pas de preuve SLA/SLO, astreinte ou alertes uptime.
- Espaces et rôles cibles : exploitation plateforme et référent établissement, statut limité pour utilisateurs.
- Règles et tâches : Sondes synthétiques sans données personnelles, métriques erreurs/latence/disponibilité, alertes et astreinte, runbook, statut incident, communication, post-mortem ; CI doit distinguer SKIP et PASS, fixtures positives non vides.
- Pièces jointes : rapport incident et post-mortem expurgés.
- Notifications : incident, escalade, rétablissement ; livraison non démontrée.
- Web : Partiel. Android/iOS : aucun parcours dédié certifié ; résilience et communication incident à vérifier, administration technique web prioritaire.
- Recette cible : Panne DB simulée, erreur Auth, indisponibilité Storage, alerte reçue, escalade, rétablissement, preuve SLO, CI sans secrets bloquée pour gate sécurité. Non exécutée.
- LOTS : 02,04,16 ; 14/15/16 transversaux. Priorité P0.

### 18. SEC-BCP-04 — Plan de continuité

- Catalogue : planned ; route aucune. Historique : NOT_IMPLEMENTED.
- Objectif : Plan de continuité opérationnel, vérifiable, limité au périmètre autorisé.
- État : Absent ; **0 %** (UI 0/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Preuves : Aucun plan de continuité opérationnel identifié dans arbre et documents ciblés ; RESTORE-AUDIT.md plan technique provisoire de schéma DEV uniquement.
- Données et dépendances : Dépendances Web, mobile, Supabase Auth/DB/Storage, hébergement, DNS, fournisseurs SMS/email/paiement et Massar ; disponibilité contractuelle non vérifiée.
- Espaces et rôles cibles : direction plateforme et établissement, responsables métier et suppléants.
- Règles et tâches : BIA, responsables et suppléants, RPO/RTO approuvés, procédures dégradées présence/finance, reprise et réconciliation, communication, exercice périodique, retour normal et revue.
- Pièces jointes : plan et compte rendu exercice privés.
- Notifications : activation plan et retour normal ; livraison non démontrée.
- Web : Absent. Android/iOS : aucun parcours dédié certifié ; résilience et communication incident à vérifier, administration technique web prioritaire.
- Recette cible : Exercice panne prolongée, indisponibilité fournisseur, perte accès admin, reprise finance sans doublon, présence réconciliée, communication école et rapport. Non exécutée.
- LOTS : 04,16 ; 14/15/16 transversaux. Priorité P0.

## Analyse transversale — Bloc 2

### F. Classification et confidentialité par conception

| Niveau proposé | Exemples | Contrôle cible |
|---|---|---|
| Public | Logo approuvé, présentation commerciale | Liste blanche de publication |
| Interne | Procédures, planning non nominatif | Personnel autorisé |
| Confidentiel | Identité élèves, notes, factures, contrats | Tenant, rôle, scope, minimisation, audit |
| Restreint | Santé, justificatifs médicaux, secrets, données bancaires | Accès nominatif, besoin strict, protection renforcée, audit contrôlé |

Ne pas confondre niveau interne de risque et catégorie juridique de données sensibles. Données mineurs protégées par conception ; biométrie non activée par défaut. Aucun chiffrement bout-en-bout n'est certifié par le texte de maquette. Inventorier traitements, finalités, destinataires, sous-traitants, pays, flux, durée, responsable et mesures ; séparer données métier école et données SaaS plateforme. Un administrateur plateforme ne reçoit pas automatiquement accès illimité aux dossiers scolaires. Groupe : agrégats par défaut, données individuelles sous mandat. Les cinq buckets REF004 incluent trois publics et deux privés ; vérifier contenu autorisé, chemins et droits effectifs avant upload. Un bucket public ne doit contenir aucun justificatif confidentiel. Ne pas journaliser tokens, mots de passe ou contenu médical inutile.

### G. Cadre marocain à valider

Référentiel de travail : loi marocaine 09-08 et CNDP ; qualification du responsable de traitement et du sous-traitant par finalité, information des personnes, base juridique, proportionnalité, sécurité, droits d'accès/rectification/opposition selon conditions, formalités déclaratives ou autorisations selon traitement, transferts hors Maroc à qualifier. Le snapshot DEV est en région européenne selon REF003 ; cela justifie une analyse des transferts, pas une conclusion automatique de conformité ou d'illégalité. Examiner aussi hébergement, support, EAS, SMS, email, paiement et Massar. Les obligations sectorielles école, travail, comptabilité et santé doivent être validées par juriste marocain et interlocuteur CNDP compétent. Le RGPD peut être pertinent selon son champ territorial, mais ne doit pas être appliqué automatiquement comme droit marocain. Les durées 2/3/5/10 ans, délais d'un mois, références françaises et statuts isImplemented de la maquette ne sont pas des règles validées. Aucune consultation juridique ou vérification réglementaire externe effectuée dans cette mission ; aucune certification de conformité.

### H. Cycle de vie des données et droits

Collecte minimale → information et base juridique documentées → usage limité → contrôle des destinataires → conservation selon événement et règle validée → gel si obligation → suppression/anonymisation vérifiée → preuve minimale. Consentement facultatif distinct des traitements nécessaires ; retrait arrête les traitements concernés sans effacer automatiquement les obligations légales. Vérifier représentation du mineur et changement de situation. Demande de droit : réception, vérification identité proportionnée, scope, recherche des données et tiers, décision motivée, réponse sécurisée, clôture. Délais configurables après validation juridique. Aucun export global sans filtrage tenant. Purge : simulation, validation, exécution idempotente, contrôle FK et Storage, reprise partielle, audit sans contenu supprimé ; sauvegardes expirent selon politique et restauration réapplique suppressions/gel pertinents. Un hash fictif ou même un hash réel seul ne prouve pas effacement.

### I. Sauvegardes et restauration

Distinguer quatre objets : sauvegarde DB, fichiers Storage, identité Auth, configuration/secret et dépendances. Une extraction DDL n'est pas un backup complet ; métadonnées Storage ne sont pas les octets des objets. Les scripts historiques excluent données métier, Auth, Vault et cron ; ne pas exécuter sur production. Les rapports historiques de migrations et RPC ne certifient pas restauration intégrale. Vérifier plan Supabase, fréquence, PITR, durée, accès et disponibilité réelle ; aucune hypothèse de couverture fournisseur n'est validée. Export école limité à son tenant, distinct du backup infrastructure. Prévoir manifeste, intégrité, chiffrement, stockage séparé autorisé, accès minimal, suivi échecs, rotation et test de restauration.

Exercice cible : autorisation et environnement isolé → données synthétiques et point de récupération → restauration DB/Storage et stratégie Auth → neutralisation email/SMS/webhooks/cron → vérification schéma, grants, RLS, intégrité, fichiers, comptes, finance → mesure perte de données et durée → décision GO/NO GO et destruction contrôlée environnement de test. Ne jamais écraser SOURCE ou DEV actif pour exercice sans autorisation. RPO = perte maximale admissible ; RTO = délai maximal de reprise. Hypothèses de discussion, non engagements : RPO 1h/RTO 4h pour finance, présence et identité ; RPO 24h/RTO 24h pour reporting non critique. Faisabilité et coût à mesurer ; aucune valeur approuvée.

### J. Disponibilité et continuité

Le workflow CI déclenche tests/build sur branche DEV ; les quatre secrets HTTP absents provoquent notice puis exit 0. Un pipeline vert peut donc ne pas prouver isolation authentifiée. Le script vérifie deux tables financières, accepte une liste propre vide (every sur tableau vide), exige zéro ligne autre école ; prévoir fixtures positives connues et négatives existantes, matrice rôles et mutations séparées. Aucun test exécuté ici. Proposer gate sécurité distinguant PASS/FAIL/SKIP, preuve horodatée et versionnée.

Supervision cible : sondes Web/Auth/DB/Storage et intégrations, métriques erreurs/latence, alertes, responsables et suppléants, journal incidents, communication et post-mortem. BIA par activité, dépendances, seuils et procédures dégradées ; présence hors service avec saisie minimale contrôlée et réconciliation ; finance sans double encaissement, références uniques et contrôle caisse ; aucun contournement des droits ni stockage local non protégé. Reprise progressive, validation métier, retour normal, exercice et mise à jour. Pas de promesse SLA ni disponibilité sans mesure et contrat.

## Registre Bloc 2

| ID | Priorité | Écart |
|---|---|---|
| SEC2-01 | P0 | Classification non persistée et non appliquée |
| SEC2-02 | P0 | Consentements fictifs et absence de preuve de représentation |
| SEC2-03 | P0 | Retrait de consentement non propagé |
| SEC2-04 | P0 | Durées et bases légales de maquette non validées au Maroc |
| SEC2-05 | P0 | Suppression automatisée et gel légal non démontrés |
| SEC2-06 | P1 | Hashes et journaux de suppression fictifs |
| SEC2-07 | P1 | Droits marqués implémentés sans workflow démontré |
| SEC2-08 | P1 | Demandes individuelles fictives et échéances non validées |
| SEC2-09 | P0 | Accès sensibles et journal de lecture fictifs |
| SEC2-10 | P0 | Périmètres parent/enseignant/support à tester |
| SEC2-11 | P0 | Couverture et configuration sauvegardes non vérifiées |
| SEC2-12 | P1 | Route backup absente |
| SEC2-13 | P0 | Extraction schéma non équivalente à sauvegarde complète |
| SEC2-14 | P0 | Restauration intégrale non démontrée |
| SEC2-15 | P0 | RPO/RTO non mesurés ni approuvés |
| SEC2-16 | P0 | CI HTTP peut être ignorée avec succès |
| SEC2-17 | P1 | Test HTTP positif accepte zéro ligne propre |
| SEC2-18 | P0 | Supervision production et escalade non démontrées |
| SEC2-19 | P0 | Plan de continuité métier absent du périmètre inspecté |
| SEC2-20 | P1 | Procédures dégradées et réconciliation non démontrées |
| SEC2-21 | P0 | Formalités CNDP et transferts internationaux à qualifier |
| SEC2-22 | P1 | Restauration et réapplication des suppressions à concevoir |
| SEC2-23 | P1 | Dépendances fournisseurs et engagements non inventoriés contractuellement |

23 entrées : 15 P0, 8 P1. Risques et écarts, pas vulnérabilités exploitées. Dédupliquer avec Bloc 1 et REF004 en REF005-C/D.

## Clôture REF-005-B9

| Module | Fiches | Maturité moyenne |
|---|---:|---:|
| SEC-IAM | 5 | 45.60 % |
| SEC-AUD | 4 | 19.25 % |
| SEC-PRV | 5 | 23.60 % |
| SEC-BCP | 4 | 16.00 % |
| Total | 18 | 27.06 % |

Bloc 1 : 33.89 %. Bloc 2 : 20.22 %. Total : 9 partiels, 8 maquettes, 1 absent, 0 certifié E2E. 45 entrées de registre brutes, recoupements possibles. 18/18 fiches ; couverture catalogue globale 244/244 (100 % documentaire, pas maturité produit). Les 16 LOTS sont conservés. Priorités : LOT02/03 sécurité et droits, LOT13 documents et confidentialité, LOT16 restauration/recette/production ; autres LOTS selon fiches. REF005-C/D/E restent à consolider. Aucun changement code, migrations, permissions, Auth, Storage ou données. Limites : source figée, snapshots historiques, aucune interrogation live nouvelle, aucune vérification juridique externe, aucun test ni restauration ; scores et architecture cible estimatifs. Verdict documentaire GO ; production NO GO.
