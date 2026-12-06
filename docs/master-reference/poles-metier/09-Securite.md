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

En attente.
