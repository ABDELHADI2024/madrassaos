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

| N° | ID | Libellé | État | Score |
|---:|---|---|---|---:|
| 9 | HR-PAYR-01 | Éléments variables | Maquette | 16 % |
| 10 | HR-PAYR-02 | Calcul de paie localisé | Maquette | 15 % |
| 11 | HR-PAYR-03 | Bulletins de salaire | Maquette | 17 % |
| 12 | HR-PAYR-04 | Exports déclaratifs | Maquette | 15 % |
| 13 | HR-HRD-01 | Recrutement | Maquette | 18 % |
| 14 | HR-HRD-02 | Entretiens et évaluations | Maquette | 9 % |
| 15 | HR-HRD-03 | Formation continue | Absent | 0 % |
| 16 | HR-HRD-04 | Suivi des habilitations | Partiel | 12 % |

### 9. HR-PAYR-01 — Éléments variables

- Catalogue : partial ; route /school/hr ; historique : PARTIAL.
- Objectif : Éléments variables dans le périmètre d'un établissement et des mandats explicites.
- État : Maquette ; **16 %** (UI 16/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuves source : payroll/page.tsx : mockPayrollElements ; catégories base, allowance, deduction, social, tax ; fixed/variable/percentage ; filtres locaux, bouton Nouvel élément sans action.
- Données : hr_employees, hr_leaves, school_expenses : fondations seulement ; aucune table éléments de paie dédiée.
- Règles et travaux : Catalogue versionné par établissement et date d'effet, unité, assiette, plafond, signe, éligibilité ; saisie/import des variables approuvées, provenance congés/heures, unicité salarié/période/source ; distinction remboursement et rémunération.
- Permissions cibles : responsable RH habilité, direction selon mandat, finance/paie selon habilitation spécifique, salarié accès à ses propres documents publiés ; groupe agrégats par défaut ; aucun accès plateforme automatique. M12, tenant et contrôle serveur/SQL obligatoires.
- Pièces jointes : justificatifs des variables ; stockage privé, accès minimal, durée de conservation validée, audit téléchargement ; aucun flux dédié démontré.
- Notifications : variable à valider ; non raccordées.
- Web : Maquette. Android/iOS : aucun parcours dédié démontré ; privilégier consultation propre et notifications sécurisées.
- Recette cible : Créer prime fictive, refuser doublon et période close, contrôler montant et approbation, isoler deux écoles. Non exécutée.
- LOTS : 12,08,07, 14/15/16 transversaux.

### 10. HR-PAYR-02 — Calcul de paie localisé

- Catalogue : planned ; route aucune ; historique : NOT_IMPLEMENTED.
- Objectif : Calcul de paie localisé dans le périmètre d'un établissement et des mandats explicites.
- État : Maquette ; **15 %** (UI 15/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuves source : payroll/page.tsx onglet calculation, règles CNSS/AMO/IR/CIMR/mutuelle/syndicat affichées en dur ; bouton Simuler sans handler ; aucun moteur démontré.
- Données : Aucune table règles ou calcul paie dédiée dans REF003 ; contrats et heures du bloc 1 incomplets.
- Règles et travaux : Moteur déterministe en centimes, règles datées et validées par expert marocain, assiettes et plafonds, IR progressif et régularisations selon règles applicables, parts salariales/patronales distinctes, arrondis explicites, prorata, rétroactivité, snapshot des entrées et version des règles ; simulation sans écriture puis calcul validé.
- Permissions cibles : responsable RH habilité, direction selon mandat, finance/paie selon habilitation spécifique, salarié accès à ses propres documents publiés ; groupe agrégats par défaut ; aucun accès plateforme automatique. M12, tenant et contrôle serveur/SQL obligatoires.
- Pièces jointes : référentiel réglementaire et rapport calcul ; stockage privé, accès minimal, durée de conservation validée, audit téléchargement ; aucun flux dédié démontré.
- Notifications : calcul prêt ou erreur ; non raccordées.
- Web : Maquette. Android/iOS : aucun parcours dédié démontré ; privilégier consultation propre et notifications sécurisées.
- Recette cible : Cas de référence expert, seuils et plafonds, entrée/sortie mois, absence, arrondi, changement de règle, répétition identique, concurrence, refus période close. Non exécutée.
- LOTS : 12,08,02, 14/15/16 transversaux.

### 11. HR-PAYR-03 — Bulletins de salaire

- Catalogue : planned ; route aucune ; historique : NOT_IMPLEMENTED.
- Objectif : Bulletins de salaire dans le périmètre d'un établissement et des mandats explicites.
- État : Maquette ; **17 %** (UI 17/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuves source : mockPayslips : base/gross/net/allowances/deductions, status draft/validated/paid/cancelled, dates ; boutons aperçu et téléchargement PDF/ZIP non raccordés.
- Données : school_documents et school_document_grants fondations ; aucune table bulletin dédiée.
- Règles et travaux : Bulletin détaillé par période et salarié, lignes et cumuls, brut/net et contributions, validation distincte, PDF privé, version rectificative sans écrasement, statut payé uniquement après rapprochement financier ; accès salarié propre.
- Permissions cibles : responsable RH habilité, direction selon mandat, finance/paie selon habilitation spécifique, salarié accès à ses propres documents publiés ; groupe agrégats par défaut ; aucun accès plateforme automatique. M12, tenant et contrôle serveur/SQL obligatoires.
- Pièces jointes : bulletin PDF privé ; stockage privé, accès minimal, durée de conservation validée, audit téléchargement ; aucun flux dédié démontré.
- Notifications : bulletin disponible sans montant dans push ; non raccordées.
- Web : Maquette. Android/iOS : aucun parcours dédié démontré ; privilégier consultation propre et notifications sécurisées.
- Recette cible : Générer bulletin fictif, vérifier sommes, PDF DH, accès salarié A, refus B, correction après validation, répétition sans doublon. Non exécutée.
- LOTS : 12,08,13,15, 14/15/16 transversaux.

### 12. HR-PAYR-04 — Exports déclaratifs

- Catalogue : planned ; route aucune ; historique : NOT_IMPLEMENTED.
- Objectif : Exports déclaratifs dans le périmètre d'un établissement et des mandats explicites.
- État : Maquette ; **15 %** (UI 15/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuves source : onglet exports : boutons XML/Excel/PDF/CSV sans action ; intitulés DSF, CNSS, IR, CIMR, livre de paie ; aucune conformité démontrée.
- Données : Aucune table export déclaratif dédiée ; documents privés et audit_logs fondations.
- Règles et travaux : Formats officiels à vérifier par organisme et millésime, génération depuis paie validée, contrôle totaux et identifiants, manifeste/hash, version, journal dépôt/acceptation/rejet, accès habilité, aucune transmission automatique par défaut.
- Permissions cibles : responsable RH habilité, direction selon mandat, finance/paie selon habilitation spécifique, salarié accès à ses propres documents publiés ; groupe agrégats par défaut ; aucun accès plateforme automatique. M12, tenant et contrôle serveur/SQL obligatoires.
- Pièces jointes : fichier déclaratif et accusé ; stockage privé, accès minimal, durée de conservation validée, audit téléchargement ; aucun flux dédié démontré.
- Notifications : échéance et statut dépôt ; non raccordées.
- Web : Maquette. Android/iOS : aucun parcours dédié démontré ; privilégier consultation propre et notifications sécurisées.
- Recette cible : Comparer fichier à schéma officiel validé, vérifier totaux, rejeter identifiant absent, régénération traçable, empêcher export autre école. Non exécutée.
- LOTS : 12,13,08, 14/15/16 transversaux.

### 13. HR-HRD-01 — Recrutement

- Catalogue : partial ; route /school/hr ; historique : PARTIAL.
- Objectif : Recrutement dans le périmètre d'un établissement et des mandats explicites.
- État : Maquette ; **18 %** (UI 18/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuves source : recruitment/page.tsx : mockJobPostings/mockApplications/mockInterviews ; onglets offres/candidatures/entretiens/pipeline ; filtres locaux, boutons Nouvelle offre/Export/Planifier sans handler ; références françaises CAPES/DCG/Fonctionnaire dans exemples à contextualiser.
- Données : Aucune table recrutement dédiée ; hr_employees et school_documents fondations.
- Règles et travaux : Demande de poste approuvée, offre et critères objectifs, candidature et CV privé, étapes et décision tracées, consentement/base légale et rétention, conversion idempotente candidat embauché vers dossier salarié/contrat sans compte ni rôle automatique.
- Permissions cibles : responsable RH habilité, direction selon mandat, finance/paie selon habilitation spécifique, salarié accès à ses propres documents publiés ; groupe agrégats par défaut ; aucun accès plateforme automatique. M12, tenant et contrôle serveur/SQL obligatoires.
- Pièces jointes : CV et dossier candidat ; stockage privé, accès minimal, durée de conservation validée, audit téléchargement ; aucun flux dédié démontré.
- Notifications : convocation et décision ; non raccordées.
- Web : Maquette. Android/iOS : aucun parcours dédié démontré ; privilégier consultation propre et notifications sécurisées.
- Recette cible : Publier offre fictive, candidater, changer étape autorisée, refuser accès tiers, convertir une fois, retirer candidature, appliquer rétention. Non exécutée.
- LOTS : 12,13,03, 14/15/16 transversaux.

### 14. HR-HRD-02 — Entretiens et évaluations

- Catalogue : planned ; route aucune ; historique : NOT_IMPLEMENTED.
- Objectif : Entretiens et évaluations dans le périmètre d'un établissement et des mandats explicites.
- État : Maquette ; **9 %** (UI 9/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuves source : recruitment/page.tsx interface Interview feedback/rating et onglet entretiens de recrutement ; mockPayrollElements mention prime rendement selon évaluation ; aucun parcours entretien annuel salarié démontré.
- Données : Aucune table entretien professionnel/évaluation RH dédiée.
- Règles et travaux : Distinguer entretien candidat et évaluation salarié ; campagne, objectifs, critères transparents, évaluateur habilité, autoévaluation, entretien, validation et droit de réponse ; aucune prime automatique sans règle approuvée.
- Permissions cibles : responsable RH habilité, direction selon mandat, finance/paie selon habilitation spécifique, salarié accès à ses propres documents publiés ; groupe agrégats par défaut ; aucun accès plateforme automatique. M12, tenant et contrôle serveur/SQL obligatoires.
- Pièces jointes : compte rendu confidentiel ; stockage privé, accès minimal, durée de conservation validée, audit téléchargement ; aucun flux dédié démontré.
- Notifications : rappel entretien ; non raccordées.
- Web : Maquette. Android/iOS : aucun parcours dédié démontré ; privilégier consultation propre et notifications sécurisées.
- Recette cible : Planifier entretien salarié, limiter accès hiérarchique, enregistrer objectifs, valider et conserver historique, contester résultat. Non exécutée.
- LOTS : 12,03, 14/15/16 transversaux.

### 15. HR-HRD-03 — Formation continue

- Catalogue : partial ; route /school/hr ; historique : PARTIAL.
- Objectif : Formation continue dans le périmètre d'un établissement et des mandats explicites.
- État : Absent ; **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuves source : Aucune route formation continue dédiée dans arbre ; qualifications/page.tsx maquette de diplômes, pas de gestion de formation démontrée.
- Données : Aucune table formation/session/participation dédiée.
- Règles et travaux : Plan annuel, besoins, budget DH, inscription, présence, évaluation, certificat, échéances et mise à jour qualification après validation.
- Permissions cibles : responsable RH habilité, direction selon mandat, finance/paie selon habilitation spécifique, salarié accès à ses propres documents publiés ; groupe agrégats par défaut ; aucun accès plateforme automatique. M12, tenant et contrôle serveur/SQL obligatoires.
- Pièces jointes : certificat et présence ; stockage privé, accès minimal, durée de conservation validée, audit téléchargement ; aucun flux dédié démontré.
- Notifications : session et certificat ; non raccordées.
- Web : Absent. Android/iOS : aucun parcours dédié démontré ; privilégier consultation propre et notifications sécurisées.
- Recette cible : Créer session fictive, inscrire salarié, contrôler capacité, enregistrer présence et certificat, rapprocher coût et qualification. Non exécutée.
- LOTS : 12,08,13, 14/15/16 transversaux.

### 16. HR-HRD-04 — Suivi des habilitations

- Catalogue : planned ; route aucune ; historique : NOT_IMPLEMENTED.
- Objectif : Suivi des habilitations dans le périmètre d'un établissement et des mandats explicites.
- État : Partiel ; **12 %** (UI 3/20, logique 2/30, persistance 4/25, sécurité 3/15, recette 0/10).
- Preuves source : qualifications/page.tsx maquette de suivi ; référentiel réel memberships/school_roles/role_permissions (REF004) distinct des habilitations professionnelles ; aucune liaison expiration qualification/autorisation démontrée.
- Données : school_roles, memberships, role_permissions, school_documents ; aucune table habilitation professionnelle dédiée.
- Règles et travaux : Distinguer habilitation métier et droit applicatif ; exigence par poste, preuve, validité, renouvellement, révocation contrôlée, notification, blocage affectation si règle approuvée ; pas de privilège automatique.
- Permissions cibles : responsable RH habilité, direction selon mandat, finance/paie selon habilitation spécifique, salarié accès à ses propres documents publiés ; groupe agrégats par défaut ; aucun accès plateforme automatique. M12, tenant et contrôle serveur/SQL obligatoires.
- Pièces jointes : preuve et décision habilitation ; stockage privé, accès minimal, durée de conservation validée, audit téléchargement ; aucun flux dédié démontré.
- Notifications : expiration et renouvellement ; non raccordées.
- Web : Partiel. Android/iOS : aucun parcours dédié démontré ; privilégier consultation propre et notifications sécurisées.
- Recette cible : Expirer certificat fictif, alerter, bloquer affectation concernée, renouveler après contrôle, vérifier aucun changement de rôle implicite. Non exécutée.
- LOTS : 12,03,02,13, 14/15/16 transversaux.

## Consolidation paie et développement RH

### Architecture cible et invariants

Contrat versionné → temps/congés/remplacements approuvés → variables dédupliquées → simulation → calcul reproductible → validation distincte → bulletin immuable → paiement rapproché → déclaration et clôture. Corrections par régularisation/version, jamais écrasement silencieux. Séparer paie école, facturation familles et abonnement SaaS. Comptabiliser les charges et dettes sans créer de paiement scolaire fictif. Une transaction de paie ne doit pas être confondue avec school_payments. Définir les comptes et journaux au LOT08. Utiliser centimes entiers ou décimal exact ; affichage DH partout (web, mobile, PDF, exports lisibles), ISO MAD interne seulement si nécessaire pour interopérabilité. Les formats machine officiels priment sur libellés visuels.

Les interfaces PayrollElement, Payslip et PayrollRun sont locales à la page, pas des contrats de données persistants. Les trois tableaux mock et les statuts affichés ne constituent pas une machine d'état. Les taux et tranches codés en dur ne sont pas certifiés ; ne pas les utiliser en production. Vérifier sources officielles marocaines à la date d'effet, règles CNSS/AMO/IR/CIMR selon régime et applicabilité, formats et échéances DGI/CNSS, avec spécialiste. Aucun barème légal n'est validé dans cette mission. Adapter exemples de recrutement au contexte marocain ; ne pas imposer les diplômes/statuts français des mocks.

### Modèle proposé (non créé)

hr_contracts et hr_contract_amendments (bloc 1) ; hr_payroll_rulesets, hr_payroll_elements, hr_payroll_variables, hr_payroll_runs, hr_payslips, hr_payslip_lines, hr_payroll_disbursements, hr_payroll_exports ; hr_job_postings, hr_applications, hr_interviews, hr_employee_reviews, hr_training_sessions, hr_training_enrollments, hr_professional_clearances. Chaque relation tenant explicite, FK composite lorsque pertinent, dates d'effet, contraintes de statut, unicité métier, RLS et grants minimaux, audit sans données sensibles inutiles. Noms indicatifs à réconcilier avant migration. Pas de données réelles consultées.

### Registre Bloc 2

| ID | Priorité | Écart |
|---|---|---|
| RH2-01 | P0 | Aucun moteur de paie réel démontré |
| RH2-02 | P0 | Barèmes codés en dur non validés et non versionnés |
| RH2-03 | P0 | Aucun contrôle démontré de confidentialité des rémunérations et bulletins |
| RH2-04 | P0 | Pas de validation/clôture atomique ni idempotence paie |
| RH2-05 | P1 | Variables non persistées ni raccordées aux heures/congés |
| RH2-06 | P1 | Bulletins PDF et exports déclaratifs fictifs |
| RH2-07 | P1 | Rapprochement comptable/paiement non raccordé |
| RH2-08 | P1 | Recrutement fictif et conversion salarié absente |
| RH2-09 | P1 | Entretiens professionnels non implémentés |
| RH2-10 | P1 | Formation continue absente |
| RH2-11 | P1 | Habilitations professionnelles non raccordées |
| RH2-12 | P1 | CV, bulletins, justificatifs et rétention non sécurisés de bout en bout |
| RH2-13 | P2 | Affichage MAD dans paie et offres d'emploi ; remplacer par DH |
| RH2-14 | P2 | Exemples recrutement non contextualisés et boutons inertes |

### Feuille de route proposée LOT12

1. Harmoniser UI/Zod/SQL RH, sécuriser RLS et FK tenant, tests JWT.
2. Dossier salarié canonique, contrats et pièces privées, liaison enseignant/compte.
3. Temps, congés, remplacements et variables validées.
4. Moteur paie localisé versionné, cas de référence expert, validation et rapprochement LOT08.
5. Bulletins privés et exports conformes après validation officielle.
6. Recrutement, entretiens, formation et habilitations.
7. UX Horizon, cartes alphabétiques, FR/AR/EN, RTL, DH, accessibilité et mobile.
8. Recette multi-tenant, concurrence, révocation, documents, clôture et reprise.

### Clôture REF-005-B6

| Module | Fiches | Score moyen |
|---|---:|---:|
| HR-EMP | 4/4 | 25.75 % |
| HR-WRK | 4/4 | 19.50 % |
| HR-PAYR | 4/4 | 15.75 % |
| HR-HRD | 4/4 | 9.75 % |
| Total | 16/16 | 17.69 % |

Bloc 2 : 12.75 %. Total : 5 partiels, 8 maquettes, 3 absents, 0 certifié E2E. 27 entrées registre (9 P0, 14 P1, 4 P2), priorités proposées, recoupements possibles. Couverture catalogue 192/244 (78,69 %), 6 pôles sur 9. Les 16 fiches couvrent les IDs canoniques ; aucun test nouveau, aucune interrogation DEV nouvelle, aucun code ni migration modifié. Les constats d'absence portent sur routes et snapshot inventoriés, non preuve d'absence universelle. Scores documentaires estimés selon grille convenue ; la sécurité cible n'est pas une permission existante. Verdict production NO GO. Clôture documentaire B6, pas clôture développement LOT12.
