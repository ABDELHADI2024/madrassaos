# REF-005-B6 — Ressources humaines

Baseline source : 5d7b64ca2335783ccb6a86538803104a47a1b38b. Snapshot DEV : REF003/004, 95 tables, aucune nouvelle interrogation. Branche documentaire uniquement. Grille UI20/logique30/persistance25/sécurité15/recette10 ; aucun test exécuté, maquette plafonnée à 20, absent 0. Scores estimés, non certification. Activation M12 indépendante selon catalogue.

## Bloc 1/2 — Sous-modules 1 à 8

| N° | ID | Libellé | État | Score |
|---:|---|---|---|---:|
| 1 | HR-EMP-01 | Identité et pièces RH | Partiel | 47 % |
| 2 | HR-EMP-02 | Contrats et avenants | Partiel | 24 % |
| 3 | HR-EMP-03 | Qualifications | Maquette | 16 % |
| 4 | HR-EMP-04 | Historique professionnel | Maquette | 16 % |
| 5 | HR-WRK-01 | Plannings et heures | Partiel | 28 % |
| 6 | HR-WRK-02 | Congés et absences | Partiel | 50 % |
| 7 | HR-WRK-03 | Remplacements | Absent | 0 % |
| 8 | HR-WRK-04 | Heures supplémentaires | Absent | 0 % |

### 1. HR-EMP-01 — Identité et pièces RH

- Catalogue : implemented ; route /school/hr. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Identité et pièces RH pour chaque établissement, sans confusion entre compte et relation de travail.
- Score : **47 %** (UI 15/20, logique 12/30, persistance 14/25, sécurité 6/15, recette 0/10).
- Preuve : hr/page.tsx SELECT compatible, liste et formulaire ; employees/page.tsx alias ; createEmployee/updateEmployee Zod mais employee_number/hire_date/status absents SQL, employee_code/job_title/hired_on attendus ; formulaire employee_code, job_title, contrat majuscule, sans date ; update non câblé dans page.
- Données : hr_employees unique school_id/employee_code, user_id FK profiles ; teachers.user_id FK auth.users ; school_documents polymorphe, aucun upload RH raccordé.
- Permissions cibles : gestionnaire RH habilité, direction selon mandat, salarié accès propre, responsable hiérarchique selon périmètre, finance uniquement données nécessaires à paie ; groupe agrégats par défaut, plateforme aucun accès RH automatique. M12 et tenant obligatoires. RLS actuelle 149–154 à revoir.
- Règles et tâches : Créer dossier canonique, matricule unique par école, identité et pièces privées, liaison explicite compte/enseignant sans octroi automatique de droits, statut et départ historisés.
- Pièces jointes : identité, diplômes et pièces administratives ; bucket privé school-documents à évaluer, grants objet, MIME/taille, rétention, accès minimal ; aucun upload RH démontré.
- Notifications : événements et échéances aux seuls acteurs autorisés, sans motif médical ni salaire dans push ; non raccordées.
- Web : Partiel. Android/iOS : parcours dédié non démontré.
- Recette cible : Créer employé fictif, doublon refusé, modifier, vérifier persistance F5, lier compte autorisé, refuser lecture autre école et téléchargement non autorisé. Non exécutée.
- LOTS : 12,03,13,06, 14/15/16 transversaux.

### 2. HR-EMP-02 — Contrats et avenants

- Catalogue : partial ; route /school/hr. État réel : Partiel. Historique : PARTIAL.
- Objectif : Contrats et avenants pour chaque établissement, sans confusion entre compte et relation de travail.
- Score : **24 %** (UI 8/20, logique 5/30, persistance 7/25, sécurité 4/15, recette 0/10).
- Preuve : Formulaire contrat CDI/CDD/Vacataire incompatible enum cdi/cdd/vacataire/stage ; updateEmployee écrase attributs, aucun avenant/version.
- Données : hr_employees.contract_type et hired_on seulement ; pas de table contrat/avenant dédiée.
- Permissions cibles : gestionnaire RH habilité, direction selon mandat, salarié accès propre, responsable hiérarchique selon périmètre, finance uniquement données nécessaires à paie ; groupe agrégats par défaut, plateforme aucun accès RH automatique. M12 et tenant obligatoires. RLS actuelle 149–154 à revoir.
- Règles et tâches : Contrat daté, type normalisé, début/fin, avenants versionnés, approbation, document signé privé, alertes échéance ; règles marocaines à valider.
- Pièces jointes : contrat et avenants signés ; bucket privé school-documents à évaluer, grants objet, MIME/taille, rétention, accès minimal ; aucun upload RH démontré.
- Notifications : événements et échéances aux seuls acteurs autorisés, sans motif médical ni salaire dans push ; non raccordées.
- Web : Partiel. Android/iOS : parcours dédié non démontré.
- Recette cible : Créer CDD fictif, renouveler par avenant, conserver original, refuser chevauchement interdit selon règle validée. Non exécutée.
- LOTS : 12,13,08, 14/15/16 transversaux.

### 3. HR-EMP-03 — Qualifications

- Catalogue : planned ; route aucune. État réel : Maquette. Historique : NOT_IMPLEMENTED.
- Objectif : Qualifications pour chaque établissement, sans confusion entre compte et relation de travail.
- Score : **16 %** (UI 16/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve : qualifications/page.tsx mockQualifications et mockEmployeeQualifications, filtres locaux, boutons Nouvelle qualification/Ajouter qualification/FileText sans action démontrée.
- Données : Aucune table qualification dédiée ; school_documents et hr_employees fondations.
- Permissions cibles : gestionnaire RH habilité, direction selon mandat, salarié accès propre, responsable hiérarchique selon périmètre, finance uniquement données nécessaires à paie ; groupe agrégats par défaut, plateforme aucun accès RH automatique. M12 et tenant obligatoires. RLS actuelle 149–154 à revoir.
- Règles et tâches : Référentiel diplômes/certifications, attribution, organisme, preuve, vérification, expiration et accès minimal.
- Pièces jointes : diplômes et certificats ; bucket privé school-documents à évaluer, grants objet, MIME/taille, rétention, accès minimal ; aucun upload RH démontré.
- Notifications : événements et échéances aux seuls acteurs autorisés, sans motif médical ni salaire dans push ; non raccordées.
- Web : Maquette. Android/iOS : parcours dédié non démontré.
- Recette cible : Créer qualification fictive, associer employé, vérifier preuve privée, expirer et notifier responsable. Non exécutée.
- LOTS : 12,13, 14/15/16 transversaux.

### 4. HR-EMP-04 — Historique professionnel

- Catalogue : planned ; route aucune. État réel : Maquette. Historique : NOT_IMPLEMENTED.
- Objectif : Historique professionnel pour chaque établissement, sans confusion entre compte et relation de travail.
- Score : **16 %** (UI 16/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve : career/page.tsx mockCareerHistory, timeline et registre, filtres établissement/contrat ; bouton Nouvelle entrée non raccordé ; Set d'objets ne déduplique pas par employeeId.
- Données : Aucune table carrière dédiée ; hr_employees et teachers fondations.
- Permissions cibles : gestionnaire RH habilité, direction selon mandat, salarié accès propre, responsable hiérarchique selon périmètre, finance uniquement données nécessaires à paie ; groupe agrégats par défaut, plateforme aucun accès RH automatique. M12 et tenant obligatoires. RLS actuelle 149–154 à revoir.
- Règles et tâches : Historique daté postes, contrats, affectations, changements, provenance ; mobilité inter-écoles sous mandat et sans fusion automatique.
- Pièces jointes : décisions de mobilité et affectation ; bucket privé school-documents à évaluer, grants objet, MIME/taille, rétention, accès minimal ; aucun upload RH démontré.
- Notifications : événements et échéances aux seuls acteurs autorisés, sans motif médical ni salaire dans push ; non raccordées.
- Web : Maquette. Android/iOS : parcours dédié non démontré.
- Recette cible : Changer poste, conserver historique, filtrer école, vérifier une seule option par employé, refuser modification rétroactive non autorisée. Non exécutée.
- LOTS : 12,03, 14/15/16 transversaux.

### 5. HR-WRK-01 — Plannings et heures

- Catalogue : partial ; route /school/hr. État réel : Partiel. Historique : PARTIAL.
- Objectif : Plannings et heures pour chaque établissement, sans confusion entre compte et relation de travail.
- Score : **28 %** (UI 4/20, logique 7/30, persistance 12/25, sécurité 5/15, recette 0/10).
- Preuve : Pas de planning RH dédié dans routes inspectées ; emploi du temps pédagogique existant (REF005-B2) ne représente pas heures réellement travaillées.
- Données : timetable_slots teacher_id/teacher_user_id, day_of_week/start_time/end_time, année nullable ; teachers et hr_employees sans FK directe.
- Permissions cibles : gestionnaire RH habilité, direction selon mandat, salarié accès propre, responsable hiérarchique selon périmètre, finance uniquement données nécessaires à paie ; groupe agrégats par défaut, plateforme aucun accès RH automatique. M12 et tenant obligatoires. RLS actuelle 149–154 à revoir.
- Règles et tâches : Planning contractuel et réalisé, pauses, absences, validation heures, calendrier, rapprochement cours sans double comptage.
- Pièces jointes : planning et relevés validés ; bucket privé school-documents à évaluer, grants objet, MIME/taille, rétention, accès minimal ; aucun upload RH démontré.
- Notifications : événements et échéances aux seuls acteurs autorisés, sans motif médical ni salaire dans push ; non raccordées.
- Web : Partiel. Android/iOS : parcours dédié non démontré.
- Recette cible : Créer planning fictif, détecter conflit, comparer heures prévues/réelles, vérifier autre école et période. Non exécutée.
- LOTS : 12,07, 14/15/16 transversaux.

### 6. HR-WRK-02 — Congés et absences

- Catalogue : partial ; route /school/hr. État réel : Partiel. Historique : PARTIAL.
- Objectif : Congés et absences pour chaque établissement, sans confusion entre compte et relation de travail.
- Score : **50 %** (UI 16/20, logique 13/30, persistance 15/25, sécurité 6/15, recette 0/10).
- Preuve : hr/page.tsx liste et formulaires ; createLeave attend leave_type mais UI reason ; SQL reason NOT NULL, leave_type absent ; pas de contrôle dates ordonnées, solde ou chevauchement ; approveLeave cast TS sans validation runtime, pas de filtre pending, pas de contrôle ligne affectée.
- Données : hr_leaves FK employee_id simple, school_id séparé ; approved_by FK profiles ; pas de FK composite tenant dans snapshot ; RLS 152–154.
- Permissions cibles : gestionnaire RH habilité, direction selon mandat, salarié accès propre, responsable hiérarchique selon périmètre, finance uniquement données nécessaires à paie ; groupe agrégats par défaut, plateforme aucun accès RH automatique. M12 et tenant obligatoires. RLS actuelle 149–154 à revoir.
- Règles et tâches : Demande propre salarié, validation hiérarchique, solde, jours ouvrés selon règles validées, justificatif privé, transitions atomiques, absence et remplacement.
- Pièces jointes : justificatifs de congé ou absence ; bucket privé school-documents à évaluer, grants objet, MIME/taille, rétention, accès minimal ; aucun upload RH démontré.
- Notifications : événements et échéances aux seuls acteurs autorisés, sans motif médical ni salaire dans push ; non raccordées.
- Web : Partiel. Android/iOS : parcours dédié non démontré.
- Recette cible : Dates inversées, chevauchement, salarié autre école, statut forgé, double décision concurrente, demande propre et refus lecture tiers. Non exécutée.
- LOTS : 12,02,03,07,13, 14/15/16 transversaux.

### 7. HR-WRK-03 — Remplacements

- Catalogue : planned ; route aucune. État réel : Absent. Historique : NOT_IMPLEMENTED.
- Objectif : Remplacements pour chaque établissement, sans confusion entre compte et relation de travail.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve : Aucun parcours remplacement dédié identifié ; planning enseignant et congés adjacents.
- Données : timetable_slots, teachers, hr_leaves fondations non raccordées.
- Permissions cibles : gestionnaire RH habilité, direction selon mandat, salarié accès propre, responsable hiérarchique selon périmètre, finance uniquement données nécessaires à paie ; groupe agrégats par défaut, plateforme aucun accès RH automatique. M12 et tenant obligatoires. RLS actuelle 149–154 à revoir.
- Règles et tâches : Détecter cours impactés, proposer remplaçant qualifié disponible, validation, historique, notifications et heures.
- Pièces jointes : décision de remplacement ; bucket privé school-documents à évaluer, grants objet, MIME/taille, rétention, accès minimal ; aucun upload RH démontré.
- Notifications : événements et échéances aux seuls acteurs autorisés, sans motif médical ni salaire dans push ; non raccordées.
- Web : Absent. Android/iOS : parcours dédié non démontré.
- Recette cible : Congé approuvé, proposer remplaçant, refuser conflit, notifier classe et enseignant, annuler proprement. Non exécutée.
- LOTS : 12,07,11, 14/15/16 transversaux.

### 8. HR-WRK-04 — Heures supplémentaires

- Catalogue : partial ; route /school/hr. État réel : Absent. Historique : PARTIAL.
- Objectif : Heures supplémentaires pour chaque établissement, sans confusion entre compte et relation de travail.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve : Aucun pointage ni validation heures supplémentaires dédié ; payroll/page.tsx maquette non preuve de calcul.
- Données : Aucune table temps réalisé/heures supplémentaires dédiée ; planning et paie non raccordés.
- Permissions cibles : gestionnaire RH habilité, direction selon mandat, salarié accès propre, responsable hiérarchique selon périmètre, finance uniquement données nécessaires à paie ; groupe agrégats par défaut, plateforme aucun accès RH automatique. M12 et tenant obligatoires. RLS actuelle 149–154 à revoir.
- Règles et tâches : Déclaration datée, approbation distincte, règles de majoration validées localement, verrouillage période et transfert paie DH sans doublon.
- Pièces jointes : relevés d'heures validés ; bucket privé school-documents à évaluer, grants objet, MIME/taille, rétention, accès minimal ; aucun upload RH démontré.
- Notifications : événements et échéances aux seuls acteurs autorisés, sans motif médical ni salaire dans push ; non raccordées.
- Web : Absent. Android/iOS : parcours dédié non démontré.
- Recette cible : Déclarer heures fictives, approuver, refuser doublon et période close, transférer une fois en paie. Non exécutée.
- LOTS : 12,08, 14/15/16 transversaux.

## Analyse transversale

### Contrat formulaire/action/SQL

| Champ | UI | Action | DEV |
|---|---|---|---|
| Matricule | employee_code | employee_number | employee_code NOT NULL |
| Nom | full_name | full_name | full_name NOT NULL |
| Fonction | job_title | omis | job_title NOT NULL |
| Embauche | absent | hire_date | hired_on NOT NULL |
| Contrat | CDI/CDD/Vacataire | cdi/cdd/vacataire/stage | contract_type texte NOT NULL |
| Statut salarié | absent | status active | colonne absente |
| Motif congé | reason | leave_type | reason NOT NULL |

Les validations Zod échouent avant SQL avec les formulaires actuels. Même après correction UI, les noms de colonnes incompatibles bloquent les mutations. Les SELECT de la page correspondent au snapshot, mais les erreurs de lecture ne sont pas affichées ; un échec peut apparaître comme liste vide. updateEmployee et approveLeave ne vérifient pas le nombre de lignes affectées. Aucun test HTTP.

### Sécurité et identité

RLS 149/152 ALL permissive authenticated : plateforme ou has_school_role owner/director/pedagogic_director/school_admin/staff. 150/153 SELECT : plateforme ou has_school_membership. 151/154 restrictive M12 ou plateforme. Risque de lecture de motifs de congés par membres non habilités et de mutation par staff trop large ; vérifier helpers, grants et JWT avant conclusion. M12 ne remplace pas permission RH. hr_leaves.employee_id FK simple et school_id indépendant : cohérence inter-écoles non garantie par les FK inventoriées ; triggers/CHECK non vérifiés. Les actions lisent school_id du formulaire et auth.getUser, sans contrôle explicite de rôle ou module. Pas d'exploit démontré.

hr_employees.user_id -> profiles ; teachers.user_id -> auth.users ; memberships -> school_roles. Proposer hr_employees comme dossier emploi, teachers comme extension pédagogique, compte et habilitations distincts ; mapping et migration après inventaire consommateurs et données. Aucun doublon de lignes prouvé.

### Registre Bloc 1

| ID | Priorité | Écart |
|---|---|---|
| RH1-01 | P0 | Formulaire salarié incompatible Zod et SQL |
| RH1-02 | P0 | Formulaire congé incompatible Zod et SQL |
| RH1-03 | P0 | RLS lecture RH large et staff écriture ; vérifier confidentialité |
| RH1-04 | P0 | Cohérence tenant employé/congé non démontrée |
| RH1-05 | P0 | Approbation sans validation runtime ni état pending ni atomicité |
| RH1-06 | P1 | Dates, soldes, chevauchements et calendrier non contrôlés |
| RH1-07 | P1 | Contrats/avenants non versionnés |
| RH1-08 | P1 | Qualifications et carrière fictives |
| RH1-09 | P1 | Réconciliation employé/enseignant/compte nécessaire |
| RH1-10 | P1 | Planning RH, remplacements et heures supplémentaires absents ou non raccordés |
| RH1-11 | P1 | Pièces privées, notifications et mobile non raccordés |
| RH1-12 | P2 | Erreurs SELECT masquées, alias pages, déduplication carrière |
| RH1-13 | P2 | Affichage MAD dans payroll/page.tsx à remplacer par DH ; taux fiscaux fictifs à vérifier au Bloc 2 |

### Synthèse provisoire

HR-EMP : 25.75 % ; HR-WRK : 19.50 % ; Bloc 1 : 22.63 %. 4 partiels, 2 maquettes, 2 absents ; 0 PASS E2E. Couverture 8/16 RH et 184/244 globale (75,41 %). 13 écarts, 5 P0, 6 P1, 2 P2. Les priorités sont proposées. Tous montants visibles en DH ; code ISO interne conservable. Cartes alphabétiques, Horizon, FR/AR/EN, RTL et accessibilité à vérifier. Aucun code ni Supabase modifié. Aucun nouveau test. Règles droit du travail, conservation et paie marocaines à valider avec professionnels compétents.

## Bloc 2/2 — Sous-modules 9 à 16

En attente.
