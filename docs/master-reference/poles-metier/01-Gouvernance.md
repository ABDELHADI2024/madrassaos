# REF-005-B1 — Gouvernance et administration (26 sous-modules)

Baseline code 5d7b64ca2335783ccb6a86538803104a47a1b38b. Données : snapshot REF003 (04-BASE-DE-DONNEES.md) et REF004 (05-SECURITE-RLS.md), pas de nouvelle connexion DEV. Analyse statique ciblée, aucun test exécuté. Scores UI/20, logique/30, persistance compatible/25, autorisation/15, recette/10 (0 partout). Les fondations non reliées ne valent pas persistance. Tous les modules GOV ont zéro interrupteur direct ; permissions et abonnement restent indépendants.

## Synthèse

| ID | Libellé | État | Score |
|---|---|---|---:|
| GOV-ORG-01 | Postes et services | Maquette | 18 % |
| GOV-ORG-02 | Cumul de fonctions | Partiel | 33 % |
| GOV-ORG-03 | Affectations et rattachements | Partiel | 35 % |
| GOV-ORG-04 | Historique organisationnel | Maquette | 12 % |
| GOV-NOM-01 | Nomination des responsables | Partiel | 35 % |
| GOV-NOM-02 | Délégations temporaires | Partiel | 38 % |
| GOV-NOM-03 | Révocation et expiration | Partiel | 41 % |
| GOV-NOM-04 | Suppléances | Partiel | 18 % |
| GOV-APR-01 | Catalogue des permissions | Maquette | 18 % |
| GOV-APR-02 | Politiques d'approbation | Partiel | 44 % |
| GOV-APR-03 | Séparation des tâches | Partiel | 50 % |
| GOV-APR-04 | Seuils et exceptions | Partiel | 15 % |
| GOV-APR-05 | Demandes en attente | Partiel | 56 % |
| GOV-EST-01 | Fiche école et identité visuelle | Partiel | 34 % |
| GOV-EST-02 | Sites et bâtiments | Maquette | 18 % |
| GOV-EST-03 | Cycles et niveaux | Partiel | 26 % |
| GOV-EST-04 | Calendrier et années scolaires | Partiel | 42 % |
| GOV-EST-05 | Assistant de rentrée | Partiel | 44 % |
| GOV-GRP-01 | Établissements du groupe | Maquette | 15 % |
| GOV-GRP-02 | Politiques communes | Maquette | 18 % |
| GOV-GRP-03 | Autonomie locale | Maquette | 18 % |
| GOV-GRP-04 | Validations inter-établissements | Absent | 0 % |
| GOV-TSK-01 | Tâches manuelles et automatiques | Partiel | 61 % |
| GOV-TSK-02 | Échéances et escalades | Partiel | 53 % |
| GOV-TSK-03 | Workflows configurables | Absent | 0 % |
| GOV-TSK-04 | Notifications de responsabilité | Partiel | 29 % |

Moyenne non pondérée : 29.65 %. Aucun PASS E2E. Les scores sont des estimations conservatrices et non des mesures de production.

## Fiches individuelles

### GOV-ORG-01 — Postes et services

- Module : GOV-ORG ; statut catalogue : implemented ; route déclarée : /school/governance/org.
- Objectif : Postes et services dans le périmètre établissement sélectionné.
- État réel : Maquette ; **18 %** (UI 15/20, logique 3/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : org/page.tsx : mockPositions, CRUD useState. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : school_roles (rôles, pas postes/services). Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Créer postes/services persistants distincts des rôles, liens titulaires.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : aucune obligation identifiée ; à arbitrer selon usage ; notifications : à définir selon événement métier.
- Web : interface fictive ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Créer puis recharger, vérifier école B refusée. Test non exécuté.
- LOTS : 03,06 ; 02 sécurité et 16 recette transversaux.

### GOV-ORG-02 — Cumul de fonctions

- Module : GOV-ORG ; statut catalogue : implemented ; route déclarée : /school/governance/org.
- Objectif : Cumul de fonctions dans le périmètre établissement sélectionné.
- État réel : Partiel ; **33 %** (UI 8/20, logique 10/30, persistance 10/25, autorisation 5/15, recette 0/10).
- Code : org mock ; memberships/page.tsx et createMembership. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : memberships, school_roles ; v4_has_role. Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Cumul réel par utilisateur, corriger class_assignments vs assigned_class_ids et name vs label.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : aucune obligation identifiée ; à arbitrer selon usage ; notifications : à définir selon événement métier.
- Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Deux rôles même école, révocation indépendante. Test non exécuté.
- LOTS : 03,06 ; 02 sécurité et 16 recette transversaux.

### GOV-ORG-03 — Affectations et rattachements

- Module : GOV-ORG ; statut catalogue : implemented ; route déclarée : /school/governance/org.
- Objectif : Affectations et rattachements dans le périmètre établissement sélectionné.
- État réel : Partiel ; **35 %** (UI 10/20, logique 10/30, persistance 10/25, autorisation 5/15, recette 0/10).
- Code : memberships/page.tsx, createMembership/updateMembership. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : memberships, classes, subjects ; v4_teacher_can. Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Corriger colonnes et sérialisation multi-select (JSON.parse sur valeur unique), rattachement hiérarchique et dates.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : aucune obligation identifiée ; à arbitrer selon usage ; notifications : à définir selon événement métier.
- Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Affecter deux classes, refuser classe étrangère. Test non exécuté.
- LOTS : 03,06 ; 02 sécurité et 16 recette transversaux.

### GOV-ORG-04 — Historique organisationnel

- Module : GOV-ORG ; statut catalogue : implemented ; route déclarée : /school/governance/audit.
- Objectif : Historique organisationnel dans le périmètre établissement sélectionné.
- État réel : Maquette ; **12 %** (UI 12/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : audit/page.tsx : mockAuditLogs/mockValidations. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : audit_logs. Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Brancher journal réel, filtres, export et événements organisationnels.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : aucune obligation identifiée ; à arbitrer selon usage ; notifications : à définir selon événement métier.
- Web : interface fictive ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Modification visible avec acteur et avant/après. Test non exécuté.
- LOTS : 03,06 ; 02 sécurité et 16 recette transversaux.

### GOV-NOM-01 — Nomination des responsables

- Module : GOV-NOM ; statut catalogue : implemented ; route déclarée : /school/governance/delegations.
- Objectif : Nomination des responsables dans le périmètre établissement sélectionné.
- État réel : Partiel ; **35 %** (UI 10/20, logique 10/30, persistance 10/25, autorisation 5/15, recette 0/10).
- Code : delegations/page.tsx et memberships/actions (governance/actions.ts). Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : memberships, delegations, v4_school_responsibilities. Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Nomination distincte de délégation, validation owner et colonnes compatibles.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : justificatifs éventuels privés, à arbitrer ; notifications : événements de responsabilité et décision à relier.
- Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Nommer responsable puis vérifier droit exact. Test non exécuté.
- LOTS : 03,06 ; 02 sécurité et 16 recette transversaux.

### GOV-NOM-02 — Délégations temporaires

- Module : GOV-NOM ; statut catalogue : implemented ; route déclarée : /school/governance/delegations.
- Objectif : Délégations temporaires dans le périmètre établissement sélectionné.
- État réel : Partiel ; **38 %** (UI 15/20, logique 10/30, persistance 8/25, autorisation 5/15, recette 0/10).
- Code : delegations/page.tsx, createDelegation, approveDelegation non lié au formulaire. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : delegations ; validateDelegationBounds (domain). Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : permissions vs granted_permissions, datetime-local vs z.datetime, activation pending, bornes serveur.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : justificatifs éventuels privés, à arbitrer ; notifications : événements de responsabilité et décision à relier.
- Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Créer, approuver, exercer puis refuser hors période. Test non exécuté.
- LOTS : 03,06 ; 02 sécurité et 16 recette transversaux.

### GOV-NOM-03 — Révocation et expiration

- Module : GOV-NOM ; statut catalogue : implemented ; route déclarée : /school/governance/delegations.
- Objectif : Révocation et expiration dans le périmètre établissement sélectionné.
- État réel : Partiel ; **41 %** (UI 12/20, logique 12/30, persistance 12/25, autorisation 5/15, recette 0/10).
- Code : revokeDelegation ; canPerformAction filtre dates. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : delegations ; revoked_by. Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Tracer révocateur, vérifier expiration effective et absence de droits résiduels.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : justificatifs éventuels privés, à arbitrer ; notifications : événements de responsabilité et décision à relier.
- Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Révoquer actif, vérifier refus immédiat et après expiration. Test non exécuté.
- LOTS : 03,06 ; 02 sécurité et 16 recette transversaux.

### GOV-NOM-04 — Suppléances

- Module : GOV-NOM ; statut catalogue : partial ; route déclarée : /school/governance/delegations.
- Objectif : Suppléances dans le périmètre établissement sélectionné.
- État réel : Partiel ; **18 %** (UI 5/20, logique 5/30, persistance 5/25, autorisation 3/15, recette 0/10).
- Code : delegations/page.tsx : motif remplacement, pas circuit suppléance dédié. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : delegations. Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Définir suppléance, périmètre, retour titulaire, mandat permanent distinct (ends_at NOT NULL).
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : justificatifs éventuels privés, à arbitrer ; notifications : événements de responsabilité et décision à relier.
- Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Remplacement borné sans cascade. Test non exécuté.
- LOTS : 03,06 ; 02 sécurité et 16 recette transversaux.

### GOV-APR-01 — Catalogue des permissions

- Module : GOV-APR ; statut catalogue : implemented ; route déclarée : /school/governance/permissions.
- Objectif : Catalogue des permissions dans le périmètre établissement sélectionné.
- État réel : Maquette ; **18 %** (UI 15/20, logique 3/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : permissions/page.tsx mockPermissions/mockRolePermissions ; roles/page.tsx adjacent. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : school_roles, role_permissions. Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Catalogue réel, scope_rule, droits effectifs, transaction rôle+permissions.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : justificatifs éventuels privés, à arbitrer ; notifications : événements de responsabilité et décision à relier.
- Web : interface fictive ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Modifier permission, vérifier persistance et refus API. Test non exécuté.
- LOTS : 03,06 ; 02 sécurité et 16 recette transversaux.

### GOV-APR-02 — Politiques d'approbation

- Module : GOV-APR ; statut catalogue : implemented ; route déclarée : /school/governance/approvals.
- Objectif : Politiques d'approbation dans le périmètre établissement sélectionné.
- État réel : Partiel ; **44 %** (UI 12/20, logique 12/30, persistance 15/25, autorisation 5/15, recette 0/10).
- Code : approvals/page.tsx decideApproval ; pas éditeur politiques. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : approval_requests. Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Créer règles par opération et transitions, vérifier rôle approbateur et exécution métier.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : justificatifs éventuels privés, à arbitrer ; notifications : événements de responsabilité et décision à relier.
- Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Configurer règle, générer demande, appliquer décision. Test non exécuté.
- LOTS : 03,06 ; 02 sécurité et 16 recette transversaux.

### GOV-APR-03 — Séparation des tâches

- Module : GOV-APR ; statut catalogue : implemented ; route déclarée : /school/governance/approvals.
- Objectif : Séparation des tâches dans le périmètre établissement sélectionné.
- État réel : Partiel ; **50 %** (UI 15/20, logique 15/30, persistance 15/25, autorisation 5/15, recette 0/10).
- Code : decideApproval neq requester ; validateSeparationOfDuties domain. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : approval_requests. Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Contrôle DB des trois acteurs si requis, statut pending dans UPDATE, vérifier ligne modifiée.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : justificatifs éventuels privés, à arbitrer ; notifications : événements de responsabilité et décision à relier.
- Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Auto-approbation refusée, double décision refusée. Test non exécuté.
- LOTS : 03,06 ; 02 sécurité et 16 recette transversaux.

### GOV-APR-04 — Seuils et exceptions

- Module : GOV-APR ; statut catalogue : partial ; route déclarée : /school/governance/approvals.
- Objectif : Seuils et exceptions dans le périmètre établissement sélectionné.
- État réel : Partiel ; **15 %** (UI 5/20, logique 5/30, persistance 5/25, autorisation 0/15, recette 0/10).
- Code : approvals/page.tsx sans seuil configuré. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : approval_requests.payload (fondation). Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Seuils MAD, exceptions motivées, version et approbateur.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : justificatifs éventuels privés, à arbitrer ; notifications : événements de responsabilité et décision à relier.
- Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Montant sous/au-dessus seuil et exception. Test non exécuté.
- LOTS : 03,06 ; 02 sécurité et 16 recette transversaux.

### GOV-APR-05 — Demandes en attente

- Module : GOV-APR ; statut catalogue : implemented ; route déclarée : /school/governance/approvals.
- Objectif : Demandes en attente dans le périmètre établissement sélectionné.
- État réel : Partiel ; **56 %** (UI 18/20, logique 15/30, persistance 18/25, autorisation 5/15, recette 0/10).
- Code : approvals/page.tsx SELECT et formulaire décision. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : approval_requests. Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Filtrer par droit, état pending, validation décision, erreur zéro ligne.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : justificatifs éventuels privés, à arbitrer ; notifications : événements de responsabilité et décision à relier.
- Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Liste réelle, approbateur autorisé, membre simple refusé. Test non exécuté.
- LOTS : 03,06 ; 02 sécurité et 16 recette transversaux.

### GOV-EST-01 — Fiche école et identité visuelle

- Module : GOV-EST ; statut catalogue : implemented ; route déclarée : /school/settings/branding.
- Objectif : Fiche école et identité visuelle dans le périmètre établissement sélectionné.
- État réel : Partiel ; **34 %** (UI 15/20, logique 8/30, persistance 8/25, autorisation 3/15, recette 0/10).
- Code : settings/branding/page.tsx setBranding ; app-provider useState. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : school_branding, schools ; v3_branding_public et migrations draft/publish. Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Relier formulaire aux RPC, upload logo, coordonnées, publication et isolation.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : logo/branding avec validation Storage ; notifications : à définir selon événement métier.
- Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Publier, recharger, vérifier Web/mobile autre école inchangée. Test non exécuté.
- LOTS : 06,07,14 ; 02 sécurité et 16 recette transversaux.

### GOV-EST-02 — Sites et bâtiments

- Module : GOV-EST ; statut catalogue : partial ; route déclarée : /school/logistics/facilities.
- Objectif : Sites et bâtiments dans le périmètre établissement sélectionné.
- État réel : Maquette ; **18 %** (UI 15/20, logique 3/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : logistics/facilities/page.tsx mockSites/mockBuildings. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : Pas de persistance dédiée démontrée. Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Modèle sites/bâtiments/salles, capacité, droits et liens logistique.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : aucune obligation identifiée ; à arbitrer selon usage ; notifications : à définir selon événement métier.
- Web : interface fictive ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Créer bâtiment, recharger, vérifier capacité et tenant. Test non exécuté.
- LOTS : 06,07,14 ; 02 sécurité et 16 recette transversaux.

### GOV-EST-03 — Cycles et niveaux

- Module : GOV-EST ; statut catalogue : implemented ; route déclarée : /school/academics/years.
- Objectif : Cycles et niveaux dans le périmètre établissement sélectionné.
- État réel : Partiel ; **26 %** (UI 5/20, logique 8/30, persistance 10/25, autorisation 3/15, recette 0/10).
- Code : academics/years/page.tsx gère années pas cycles ; workspace/actions.ts classe level_name. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : classes, academic_years. Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Référentiel cycles/niveaux et liens, route dédiée, cohérence année.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : aucune obligation identifiée ; à arbitrer selon usage ; notifications : à définir selon événement métier.
- Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Créer cycle/niveau et affecter classe. Test non exécuté.
- LOTS : 06,07,14 ; 02 sécurité et 16 recette transversaux.

### GOV-EST-04 — Calendrier et années scolaires

- Module : GOV-EST ; statut catalogue : implemented ; route déclarée : /school/academics/years.
- Objectif : Calendrier et années scolaires dans le périmètre établissement sélectionné.
- État réel : Partiel ; **42 %** (UI 15/20, logique 12/30, persistance 10/25, autorisation 5/15, recette 0/10).
- Code : academics/years/page.tsx CRUD, activateYear workspace/actions.ts. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : academic_years ; index unique année active. Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : code/year_control_enabled absents snapshot, name requis ; activation atomique et calendrier.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : aucune obligation identifiée ; à arbitrer selon usage ; notifications : à définir selon événement métier.
- Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Créer/activer, dates invalides refusées, une seule active. Test non exécuté.
- LOTS : 06,07,14 ; 02 sécurité et 16 recette transversaux.

### GOV-EST-05 — Assistant de rentrée

- Module : GOV-EST ; statut catalogue : implemented ; route déclarée : /school/academics/rollover.
- Objectif : Assistant de rentrée dans le périmètre établissement sélectionné.
- État réel : Partiel ; **44 %** (UI 12/20, logique 12/30, persistance 15/25, autorisation 5/15, recette 0/10).
- Code : route rollover absente ; year-transition/page.tsx prepareNextYear/closeAcademicYear. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : academic_years, student_enrollments. Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Assistant complet, réinscriptions, reports, contrôle clôture et reprise.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : aucune obligation identifiée ; à arbitrer selon usage ; notifications : à définir selon événement métier.
- Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Préparer N+1 sans altérer N, clôture avec contrôles. Test non exécuté.
- LOTS : 06,07,14 ; 02 sécurité et 16 recette transversaux.

### GOV-GRP-01 — Établissements du groupe

- Module : GOV-GRP ; statut catalogue : implemented ; route déclarée : /group.
- Objectif : Établissements du groupe dans le périmètre groupe autorisé et écoles rattachées.
- État réel : Maquette ; **15 %** (UI 15/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : group/page.tsx tableau schools en dur. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : school_groups, schools (fondation non reliée). Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : plateforme pour gouvernance groupe, responsable groupe mandaté, owner local pour consentement/dérogation ; isolation et contrôle serveur requis.
- Manques et tâches : Rattachement consenti, rôles groupe, agrégats réels.
- Dépendances : identité, contexte tenant, rôles, audit ; rattachement groupe et consentement.
- Pièces jointes : aucune obligation identifiée ; à arbitrer selon usage ; notifications : à définir selon événement métier.
- Web : interface fictive ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Créer groupe, rattacher A, refuser accès B. Test non exécuté.
- LOTS : 04,05 ; 02 sécurité et 16 recette transversaux.

### GOV-GRP-02 — Politiques communes

- Module : GOV-GRP ; statut catalogue : partial ; route déclarée : /group/policies.
- Objectif : Politiques communes dans le périmètre groupe autorisé et écoles rattachées.
- État réel : Maquette ; **18 %** (UI 15/20, logique 3/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : group/policies/page.tsx mockGroupPolicies. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : school_groups.shared_policies (non relié). Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : plateforme pour gouvernance groupe, responsable groupe mandaté, owner local pour consentement/dérogation ; isolation et contrôle serveur requis.
- Manques et tâches : Versionner et publier politiques, périmètre et audit.
- Dépendances : identité, contexte tenant, rôles, audit ; rattachement groupe et consentement.
- Pièces jointes : aucune obligation identifiée ; à arbitrer selon usage ; notifications : à définir selon événement métier.
- Web : interface fictive ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Publier règle, école rattachée seule la reçoit. Test non exécuté.
- LOTS : 04,05 ; 02 sécurité et 16 recette transversaux.

### GOV-GRP-03 — Autonomie locale

- Module : GOV-GRP ; statut catalogue : partial ; route déclarée : /group/policies.
- Objectif : Autonomie locale dans le périmètre groupe autorisé et écoles rattachées.
- État réel : Maquette ; **18 %** (UI 15/20, logique 3/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : group/policies/page.tsx mockOverrides. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : school_groups.shared_policies (fondation). Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : plateforme pour gouvernance groupe, responsable groupe mandaté, owner local pour consentement/dérogation ; isolation et contrôle serveur requis.
- Manques et tâches : Dérogations locales datées, validation et conflits.
- Dépendances : identité, contexte tenant, rôles, audit ; rattachement groupe et consentement.
- Pièces jointes : aucune obligation identifiée ; à arbitrer selon usage ; notifications : à définir selon événement métier.
- Web : interface fictive ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Dérogation A sans modifier B. Test non exécuté.
- LOTS : 04,05 ; 02 sécurité et 16 recette transversaux.

### GOV-GRP-04 — Validations inter-établissements

- Module : GOV-GRP ; statut catalogue : planned ; route déclarée : aucune.
- Objectif : Validations inter-établissements dans le périmètre groupe autorisé et écoles rattachées.
- État réel : Absent ; **0 %** (UI 0/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : Pas de route déclarée ; aucune implémentation dédiée démontrée. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : approval_requests (fondation générique). Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : plateforme pour gouvernance groupe, responsable groupe mandaté, owner local pour consentement/dérogation ; isolation et contrôle serveur requis.
- Manques et tâches : Workflow inter-écoles, mandat et isolation.
- Dépendances : identité, contexte tenant, rôles, audit ; rattachement groupe et consentement.
- Pièces jointes : aucune obligation identifiée ; à arbitrer selon usage ; notifications : à définir selon événement métier.
- Web : non démontré ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Groupe sans mandat refusé, approbation tracée. Test non exécuté.
- LOTS : 04,05 ; 02 sécurité et 16 recette transversaux.

### GOV-TSK-01 — Tâches manuelles et automatiques

- Module : GOV-TSK ; statut catalogue : implemented ; route déclarée : /school/tasks.
- Objectif : Tâches manuelles et automatiques dans le périmètre établissement sélectionné.
- État réel : Partiel ; **61 %** (UI 18/20, logique 18/30, persistance 20/25, autorisation 5/15, recette 0/10).
- Code : tasks/page.tsx createTask/updateTaskStatus ; communication/actions.ts. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : school_tasks. Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Automatisation non démontrée, harmoniser due_at/due_date et assignee_user_id/assigned_to.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : aucune obligation identifiée ; à arbitrer selon usage ; notifications : événements de responsabilité et décision à relier.
- Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Créer tâche, recharger, transition et tâche auto idempotente. Test non exécuté.
- LOTS : 03,06 ; 02 sécurité et 16 recette transversaux.

### GOV-TSK-02 — Échéances et escalades

- Module : GOV-TSK ; statut catalogue : partial ; route déclarée : /school/tasks.
- Objectif : Échéances et escalades dans le périmètre établissement sélectionné.
- État réel : Partiel ; **53 %** (UI 15/20, logique 15/30, persistance 18/25, autorisation 5/15, recette 0/10).
- Code : tasks/actions.ts due_at, escalated_at si blocked. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : school_tasks, idx_school_tasks_due. Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Planificateur et escalade automatique non démontrés, notifications et timezone.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : aucune obligation identifiée ; à arbitrer selon usage ; notifications : événements de responsabilité et décision à relier.
- Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Échéance dépassée déclenche une seule escalade. Test non exécuté.
- LOTS : 03,06 ; 02 sécurité et 16 recette transversaux.

### GOV-TSK-03 — Workflows configurables

- Module : GOV-TSK ; statut catalogue : planned ; route déclarée : aucune.
- Objectif : Workflows configurables dans le périmètre établissement sélectionné.
- État réel : Absent ; **0 %** (UI 0/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : Pas de route déclarée ; aucune implémentation dédiée démontrée. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : school_tasks/approval_requests (fondations génériques). Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Moteur configurable, version, transitions et audit.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : aucune obligation identifiée ; à arbitrer selon usage ; notifications : événements de responsabilité et décision à relier.
- Web : non démontré ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Configurer workflow, exécuter et refuser transition invalide. Test non exécuté.
- LOTS : 03,06 ; 02 sécurité et 16 recette transversaux.

### GOV-TSK-04 — Notifications de responsabilité

- Module : GOV-TSK ; statut catalogue : partial ; route déclarée : /school/communication.
- Objectif : Notifications de responsabilité dans le périmètre établissement sélectionné.
- État réel : Partiel ; **29 %** (UI 8/20, logique 8/30, persistance 10/25, autorisation 3/15, recette 0/10).
- Code : communication/page.tsx messages/tâches ; notifications/page.tsx réexport. Chemins relatifs à apps/web/src/app/school/governance pour org/audit/roles/memberships/delegations/permissions/approvals ; autres chemins relatifs à apps/web/src/app/school ou group. Helpers domain : packages/domain/src/governance.ts.
- Tables/RPC : messages, school_tasks. Fondations identifiées dans REF003/004, pas de preuve de fonctionnement en session.
- Rôles cibles : owner, direction ou responsable explicitement habilité ; aucun droit global parent/élève ; isolation et contrôle serveur requis.
- Manques et tâches : Déclenchement responsabilité, destinataire, déduplication et statut de livraison.
- Dépendances : identité, contexte tenant, rôles, audit ; référentiel école et permissions.
- Pièces jointes : aucune obligation identifiée ; à arbitrer selon usage ; notifications : événements de responsabilité et décision à relier.
- Web : parcours partiel ; Android/iOS : aucun parcours de gouvernance dédié vérifié.
- Recette cible : Attribuer tâche, notifier uniquement destinataire autorisé. Test non exécuté.
- LOTS : 03,06 ; 02 sécurité et 16 recette transversaux.


## Écarts transversaux prioritaires

P0 : incompatibilités de schéma school_roles (name/is_system/is_active/revision vs label/is_sensitive), memberships (class_assignments/subject_assignments vs assigned_class_ids/assigned_subject_ids), delegations (permissions vs granted_permissions, ends_at NOT NULL), academic_years (code/year_control_enabled non recensés). Ce sont des divergences code/snapshot, pas des erreurs HTTP observées. Vérifier aussi scope_rule, erreurs ignorées et mutations non atomiques de role_permissions, absence de contrôle explicite owner dans actions, RLS approval_requests et delegations (SEC-REF-02/08). P1 : remplacer mocks, corriger routes rollover, unifier tâches et branding, construire groupe et workflow. Aucun changement effectué.
