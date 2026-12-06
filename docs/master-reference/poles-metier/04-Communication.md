# 04 — Communication — REF-005-B4

Baseline code : 5d7b64ca2335783ccb6a86538803104a47a1b38b. Branche documentaire : docs/madrassaos-master-reference. Bloc 1/2 : 15/29. Sources : catalogue packages/types/src/catalog.ts, matrice historique, pages/actions apps/web/src/app/portal/{parent,student,teacher}, school/communication, REF003 schéma DEV et REF004 RLS historiques, REF002 mobile. Aucun nouveau test ni lecture DEV. Grille UI20/logique30/persistance25/sécurité15/recette10 ; maquette plafonnée 20, absence 0. Scores estimatifs non certification.

## Bloc 1/2 — Sous-modules 1 à 15

| N° | ID | Libellé | État | Score |
|---:|---|---|---|---:|
| 1 | COM-PRT-01 | Tableau de bord enfants | Maquette | 12 % |
| 2 | COM-PRT-02 | Suivi scolaire | Maquette | 20 % |
| 3 | COM-PRT-03 | Factures et paiements | Maquette | 8 % |
| 4 | COM-PRT-04 | Autorisations parentales | Partiel | 17 % |
| 5 | COM-SPO-01 | Emploi du temps | Partiel | 56 % |
| 6 | COM-SPO-02 | Devoirs et ressources | Partiel | 39 % |
| 7 | COM-SPO-03 | Résultats publiés | Partiel | 51 % |
| 8 | COM-SPO-04 | Demandes autorisées | Absent | 0 % |
| 9 | COM-TPO-01 | Classes attribuées | Partiel | 55 % |
| 10 | COM-TPO-02 | Appel et notes | Partiel | 39 % |
| 11 | COM-TPO-03 | Devoirs et contenus | Partiel | 37 % |
| 12 | COM-TPO-04 | Communication autorisée | Partiel | 14 % |
| 13 | COM-MSG-01 | Conversations internes | Partiel | 35 % |
| 14 | COM-MSG-02 | Échanges parents-école | Partiel | 15 % |
| 15 | COM-MSG-03 | Modération et signalement | Absent | 0 % |

### 1. COM-PRT-01 — Tableau de bord enfants

- Catalogue : implemented ; route /portal/parent. État réel : Maquette. Historique : CODE_VERIFIED.
- Objectif : Tableau de bord enfants, avec contexte établissement, identité et droits explicites.
- Score : **12 %** (UI 12/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : portal/parent/page.tsx children littéral, deux cartes sans session ni requête locale.
- Données et sécurité : students, guardians, student_guardians, guardian_relationships, enrollments ; helper is_parent_of_student REF004. RLS historique non testée ; aucune donnée réelle consultée.
- Espaces/rôles : famille liée, direction et services habilités ; responsable financier distinct du représentant légal ; groupe agrégats seulement par défaut, plateforme SaaS séparée.
- Règles métier et tâches : Lister uniquement liens actifs, regroupement par école, sélection explicite enfant/école, aucun fallback mutation, distinguer responsable financier et légal.
- Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, liens famille actifs.
- Pièces jointes : aucun upload nécessaire au parcours de consultation simple ; documents liés privés si applicable.
- Notifications : événement métier et destinataire autorisé, préférence canal et absence de contenu sensible dans push ; non vérifiées.
- Web : Maquette. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation.
- Recette cible : Parent A deux enfants dans deux écoles ; parent B aucun accès ; révocation effective après F5. Non exécutée.
- LOTS : 09,03,06, 14/15/16 transversaux.

### 2. COM-PRT-02 — Suivi scolaire

- Catalogue : implemented ; route /portal/parent. État réel : Maquette. Historique : CODE_VERIFIED.
- Objectif : Suivi scolaire, avec contexte établissement, identité et droits explicites.
- Score : **20 %** (UI 8/20, logique 4/30, persistance 5/25, sécurité 3/15, recette 0/10).
- Preuve code : Moyennes fixes ; submitAbsenceJustification non raccordée, INSERT attendance_id/review_status incompatibles avec attendance_record_id/status.
- Données et sécurité : attendance_records, attendance_justifications, grade_entries, homework_assignments ; RLS 126–132. RLS historique non testée ; aucune donnée réelle consultée.
- Espaces/rôles : famille liée, direction et services habilités ; responsable financier distinct du représentant légal ; groupe agrégats seulement par défaut, plateforme SaaS séparée.
- Règles métier et tâches : Notes/bulletins publiés et visés, devoirs et corrections, présences, justificatif privé, suivi décision ; corriger contrat et recherche guardian multi-école.
- Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, liens famille actifs.
- Pièces jointes : upload privé à concevoir, MIME/taille, contrôle objet/tenant, URL signée, rétention et audit ; aucun parcours démontré.
- Notifications : événement métier et destinataire autorisé, préférence canal et absence de contenu sensible dans push ; non vérifiées.
- Web : Maquette. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation.
- Recette cible : Publier bulletin puis visibilité parent ; soumettre justificatif et décision ; refuser brouillon et enfant étranger. Non exécutée.
- LOTS : 07,09,13, 14/15/16 transversaux.

### 3. COM-PRT-03 — Factures et paiements

- Catalogue : implemented ; route /portal/parent. État réel : Maquette. Historique : CODE_VERIFIED.
- Objectif : Factures et paiements, avec contexte établissement, identité et droits explicites.
- Score : **8 %** (UI 8/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : balanceCents 0/75000 fixe, formatMoneyCents ; aucun lien facture ni paiement.
- Données et sécurité : school_invoices, school_payments (fondations LOT08). RLS historique non testée ; aucune donnée réelle consultée.
- Espaces/rôles : famille liée, direction et services habilités ; responsable financier distinct du représentant légal ; groupe agrégats seulement par défaut, plateforme SaaS séparée.
- Règles métier et tâches : Solde calculé, échéances, reçus privés, paiement configurable école, affichage DH, droits financiers distincts.
- Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, liens famille actifs.
- Pièces jointes : aucun upload nécessaire au parcours de consultation simple ; documents liés privés si applicable.
- Notifications : événement métier et destinataire autorisé, préférence canal et absence de contenu sensible dans push ; non vérifiées.
- Web : Maquette. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation.
- Recette cible : Facture 750 DH puis paiement 250 DH ; reste 500 DH, reçu et isolation. Non exécutée.
- LOTS : 08,09,13, 14/15/16 transversaux.

### 4. COM-PRT-04 — Autorisations parentales

- Catalogue : implemented ; route /portal/parent. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Autorisations parentales, avec contexte établissement, identité et droits explicites.
- Score : **17 %** (UI 0/20, logique 8/30, persistance 3/25, sécurité 6/15, recette 0/10).
- Preuve code : submitAuthorizationRequest vérifie guardian école et student_guardians ; INSERT messages.student_id absent ; aucun formulaire parent.
- Données et sécurité : guardians, student_guardians, messages ; approval_requests générique non raccordé. RLS historique non testée ; aucune donnée réelle consultée.
- Espaces/rôles : famille liée, direction et services habilités ; responsable financier distinct du représentant légal ; groupe agrégats seulement par défaut, plateforme SaaS séparée.
- Règles métier et tâches : Demande sortie/retrait, personne autorisée, durée, décision, révocation et audit ; ne pas assimiler message à autorisation.
- Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, liens famille actifs.
- Pièces jointes : aucun upload nécessaire au parcours de consultation simple ; documents liés privés si applicable.
- Notifications : événement métier et destinataire autorisé, préférence canal et absence de contenu sensible dans push ; non vérifiées.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation.
- Recette cible : Parent habilité soumet ; direction approuve ; agent vérifie validité ; expiration et refus. Non exécutée.
- LOTS : 03,09,11, 14/15/16 transversaux.

### 5. COM-SPO-01 — Emploi du temps

- Catalogue : implemented ; route /portal/student. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Emploi du temps, avec contexte établissement, identité et droits explicites.
- Score : **56 %** (UI 12/20, logique 16/30, persistance 20/25, sécurité 8/15, recette 0/10).
- Preuve code : portal/student/timetable/page.tsx filtre school_id/class_id après résolution user_id ; pas année ; page principale ne raccorde pas viewTimetable.
- Données et sécurité : students, timetable_slots, classes, subjects, rooms ; RLS 329–338. RLS historique non testée ; aucune donnée réelle consultée.
- Espaces/rôles : élève authentifié sur son dossier, parent selon lien actif, enseignant selon affectation ; groupe agrégats seulement par défaut, plateforme SaaS séparée.
- Règles métier et tâches : Sélection inscription active, année, noms matière/salle/enseignant, grille semaine, changement de classe, accès direct protégé.
- Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, inscription active.
- Pièces jointes : aucun upload nécessaire au parcours de consultation simple ; documents liés privés si applicable.
- Notifications : événement métier et destinataire autorisé, préférence canal et absence de contenu sensible dans push ; non vérifiées.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation.
- Recette cible : Élève voit uniquement planning courant ; autre classe/école refusée HTTP. Non exécutée.
- LOTS : 07,10,14, 14/15/16 transversaux.

### 6. COM-SPO-02 — Devoirs et ressources

- Catalogue : implemented ; route /portal/student. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Devoirs et ressources, avec contexte établissement, identité et droits explicites.
- Score : **39 %** (UI 13/20, logique 10/30, persistance 10/25, sécurité 6/15, recette 0/10).
- Preuve code : portal/student/page.tsx devoirs par école uniquement ; submitHomework upsert homework_id et conflit homework_id,student_id incompatibles assignment_id ; pas upload.
- Données et sécurité : homework_assignments, homework_submissions ; RLS 142–148. RLS historique non testée ; aucune donnée réelle consultée.
- Espaces/rôles : élève authentifié sur son dossier, parent selon lien actif, enseignant selon affectation ; groupe agrégats seulement par défaut, plateforme SaaS séparée.
- Règles métier et tâches : Filtrer classe/année/publication ; vérifier devoir, délai, inscription ; assignment_id canonique ; empêcher modification feedback par élève ; fichiers privés.
- Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, inscription active.
- Pièces jointes : upload privé à concevoir, MIME/taille, contrôle objet/tenant, URL signée, rétention et audit ; aucun parcours démontré.
- Notifications : événement métier et destinataire autorisé, préférence canal et absence de contenu sensible dans push ; non vérifiées.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation.
- Recette cible : Rendre devoir texte et PDF, recharger, corriger ; refuser devoir autre classe et modification feedback. Non exécutée.
- LOTS : 07,10,13, 14/15/16 transversaux.

### 7. COM-SPO-03 — Résultats publiés

- Catalogue : implemented ; route /portal/student. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Résultats publiés, avec contexte établissement, identité et droits explicites.
- Score : **51 %** (UI 12/20, logique 12/30, persistance 20/25, sécurité 7/15, recette 0/10).
- Preuve code : grade_entries filtré student_id, score /20 fixe, aucune jointure publication ; RLS 126/128 permettent self/parent sans état explicite.
- Données et sécurité : grade_entries, evaluations, report_cards si applicable à confirmer ; RLS 126–132. RLS historique non testée ; aucune donnée réelle consultée.
- Espaces/rôles : élève authentifié sur son dossier, parent selon lien actif, enseignant selon affectation ; groupe agrégats seulement par défaut, plateforme SaaS séparée.
- Règles métier et tâches : Séparer brouillon/validé/publié/visé, contrôler publication côté DB, max_score réel, matière/date/terme, pagination.
- Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, inscription active.
- Pièces jointes : aucun upload nécessaire au parcours de consultation simple ; documents liés privés si applicable.
- Notifications : événement métier et destinataire autorisé, préférence canal et absence de contenu sensible dans push ; non vérifiées.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation.
- Recette cible : Brouillon invisible par UI et REST ; publier puis résultat exact sur barème /40. Non exécutée.
- LOTS : 02,07,10, 14/15/16 transversaux.

### 8. COM-SPO-04 — Demandes autorisées

- Catalogue : partial ; route /portal/student. État réel : Absent. Historique : PARTIAL.
- Objectif : Demandes autorisées, avec contexte établissement, identité et droits explicites.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : Aucun formulaire ou action demande élève dédiée ; viewTimetable redirection seulement.
- Données et sécurité : messages et approval_requests fondations non raccordées. RLS historique non testée ; aucune donnée réelle consultée.
- Espaces/rôles : élève authentifié sur son dossier, parent selon lien actif, enseignant selon affectation ; groupe agrégats seulement par défaut, plateforme SaaS séparée.
- Règles métier et tâches : Catalogue demandes autorisées par âge/rôle, validation parent si nécessaire, décision et suivi.
- Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, inscription active.
- Pièces jointes : aucun upload nécessaire au parcours de consultation simple ; documents liés privés si applicable.
- Notifications : événement métier et destinataire autorisé, préférence canal et absence de contenu sensible dans push ; non vérifiées.
- Web : Absent. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation.
- Recette cible : Élève soumet demande autorisée ; type interdit refusé ; décision visible. Non exécutée.
- LOTS : 10,11, 14/15/16 transversaux.

### 9. COM-TPO-01 — Classes attribuées

- Catalogue : implemented ; route /portal/teacher. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Classes attribuées, avec contexte établissement, identité et droits explicites.
- Score : **55 %** (UI 12/20, logique 15/30, persistance 20/25, sécurité 8/15, recette 0/10).
- Preuve code : portal/teacher/page.tsx classes déduites des créneaux teacher_user_id, sans école/année explicite ; UUID affichés, actions texte.
- Données et sécurité : timetable_slots, memberships, class_subject_coefficients ; v4_teacher_can REF004. RLS historique non testée ; aucune donnée réelle consultée.
- Espaces/rôles : enseignant selon classe/matière, direction habilitée ; groupe agrégats seulement par défaut, plateforme SaaS séparée.
- Règles métier et tâches : Référentiel affectations canonique, contexte école/année, classes sans créneau, noms et liens, droits matière.
- Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, affectations actives.
- Pièces jointes : aucun upload nécessaire au parcours de consultation simple ; documents liés privés si applicable.
- Notifications : événement métier et destinataire autorisé, préférence canal et absence de contenu sensible dans push ; non vérifiées.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation.
- Recette cible : Enseignant deux écoles ; bascule sans mélange ; classe affectée sans créneau visible. Non exécutée.
- LOTS : 03,07,10, 14/15/16 transversaux.

### 10. COM-TPO-02 — Appel et notes

- Catalogue : implemented ; route /portal/teacher. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Appel et notes, avec contexte établissement, identité et droits explicites.
- Score : **39 %** (UI 8/20, logique 12/30, persistance 12/25, sécurité 7/15, recette 0/10).
- Preuve code : attendance/page.tsx liste créneaux sans appel ; actions recordAttendance/createEvaluation/enterGrades non raccordées ; route grades absente ; minutes_late vs late_minutes ; JSON.parse non protégé.
- Données et sécurité : attendance_records, evaluations, grade_entries ; RLS 126–132. RLS historique non testée ; aucune donnée réelle consultée.
- Espaces/rôles : enseignant selon classe/matière, direction habilitée ; groupe agrégats seulement par défaut, plateforme SaaS séparée.
- Règles métier et tâches : Appel roster, statut enum, validation barème, droits classe/matière, publication, absence/retard et notifications ; contrat DB et conflit à vérifier.
- Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, affectations actives.
- Pièces jointes : aucun upload nécessaire au parcours de consultation simple ; documents liés privés si applicable.
- Notifications : événement métier et destinataire autorisé, préférence canal et absence de contenu sensible dans push ; non vérifiées.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation.
- Recette cible : Appel réel et notes sauvegardées, erreur JSON gérée, classe étrangère refusée, publication contrôlée. Non exécutée.
- LOTS : 07,10,11, 14/15/16 transversaux.

### 11. COM-TPO-03 — Devoirs et contenus

- Catalogue : implemented ; route /portal/teacher. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Devoirs et contenus, avec contexte établissement, identité et droits explicites.
- Score : **37 %** (UI 10/20, logique 10/30, persistance 10/25, sécurité 7/15, recette 0/10).
- Preuve code : homework/page.tsx liste par teacher_user_id sans école/année ; createHomework envoie academic_year_id/is_published absents ; gradeHomework homework_id/graded_by/graded_at absents ; aucun formulaire.
- Données et sécurité : homework_assignments, homework_submissions ; RLS 142–148. RLS historique non testée ; aucune donnée réelle consultée.
- Espaces/rôles : enseignant selon classe/matière, direction habilitée ; groupe agrégats seulement par défaut, plateforme SaaS séparée.
- Règles métier et tâches : Créer/publier devoir, ressources privées, correction, état rendu, classe/matière/année, notifications et feedback protégé.
- Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, affectations actives.
- Pièces jointes : upload privé à concevoir, MIME/taille, contrôle objet/tenant, URL signée, rétention et audit ; aucun parcours démontré.
- Notifications : événement métier et destinataire autorisé, préférence canal et absence de contenu sensible dans push ; non vérifiées.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation.
- Recette cible : Créer devoir, élève rend, enseignant corrige, parent voit résultat autorisé ; refus autre classe. Non exécutée.
- LOTS : 07,10,13, 14/15/16 transversaux.

### 12. COM-TPO-04 — Communication autorisée

- Catalogue : implemented ; route /portal/teacher. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Communication autorisée, avec contexte établissement, identité et droits explicites.
- Score : **14 %** (UI 0/20, logique 6/30, persistance 5/25, sécurité 3/15, recette 0/10).
- Preuve code : teacher/actions.ts sendMessage sans validation destinataire/longueur, student_id absent messages ; route teacher/messages absente.
- Données et sécurité : messages ; RLS 177–178. RLS historique non testée ; aucune donnée réelle consultée.
- Espaces/rôles : enseignant selon classe/matière, direction habilitée ; groupe agrégats seulement par défaut, plateforme SaaS séparée.
- Règles métier et tâches : Destinataires autorisés selon affectation, pas de contact privé arbitraire, annonce distincte, audit et signalement.
- Dépendances : M01, M14 (portails famille/élève selon périmètre), M03/M04/M05 selon données, droits tenant, identité, année, affectations actives.
- Pièces jointes : upload privé à concevoir, MIME/taille, contrôle objet/tenant, URL signée, rétention et audit ; aucun parcours démontré.
- Notifications : événement métier et destinataire autorisé, préférence canal et absence de contenu sensible dans push ; non vérifiées.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation.
- Recette cible : Enseignant contacte parent de classe ; autre classe/école refusée ; route retour valide. Non exécutée.
- LOTS : 03,10,11, 14/15/16 transversaux.

### 13. COM-MSG-01 — Conversations internes

- Catalogue : implemented ; route /school/communication. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Conversations internes, avec contexte établissement, identité et droits explicites.
- Score : **35 %** (UI 12/20, logique 8/30, persistance 10/25, sécurité 5/15, recette 0/10).
- Preuve code : school/communication/page.tsx liste messages école et formulaire annonce ; action exige recipient_user_id absent et ignore is_announcement ; insert student_id absent ; markMessageRead non raccordée.
- Données et sécurité : messages ; RLS 177–178 ; aucune conversation dédiée démontrée. RLS historique non testée ; aucune donnée réelle consultée.
- Espaces/rôles : participants autorisés, direction/modérateur sur mandat explicite ; groupe agrégats seulement par défaut, plateforme SaaS séparée.
- Règles métier et tâches : Séparer annonce et message privé, audience, fil, participants, lecture, pagination, erreurs ; contrôler tenant et rôle en DB.
- Dépendances : M01, M06 communication, droits tenant, identité, année, audience et participants.
- Pièces jointes : upload privé à concevoir, MIME/taille, contrôle objet/tenant, URL signée, rétention et audit ; aucun parcours démontré.
- Notifications : événement métier et destinataire autorisé, préférence canal et absence de contenu sensible dans push ; non vérifiées.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation.
- Recette cible : Annonce autorisée, message privé, réponse, lecture ; tiers ne lit pas ; pas de faux succès. Non exécutée.
- LOTS : 03,11,13, 14/15/16 transversaux.

### 14. COM-MSG-02 — Échanges parents-école

- Catalogue : implemented ; route /school/communication. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Échanges parents-école, avec contexte établissement, identité et droits explicites.
- Score : **15 %** (UI 0/20, logique 6/30, persistance 5/25, sécurité 4/15, recette 0/10).
- Preuve code : parent submitAuthorizationRequest et teacher sendMessage non raccordées ; pas de boîte parent ; messages sans student_id ; owner destinataire fallback chaîne vide.
- Données et sécurité : messages, guardians, student_guardians ; RLS 177–178. RLS historique non testée ; aucune donnée réelle consultée.
- Espaces/rôles : participants autorisés, direction/modérateur sur mandat explicite ; groupe agrégats seulement par défaut, plateforme SaaS séparée.
- Règles métier et tâches : Canal famille-école par enfant et mandat, destinataires service/enseignant, réponse et historique, notifications, droits après révocation.
- Dépendances : M01, M06 communication, droits tenant, identité, année, audience et participants.
- Pièces jointes : upload privé à concevoir, MIME/taille, contrôle objet/tenant, URL signée, rétention et audit ; aucun parcours démontré.
- Notifications : événement métier et destinataire autorisé, préférence canal et absence de contenu sensible dans push ; non vérifiées.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation.
- Recette cible : Parent A échange école A et B sans mélange ; parent B ne lit pas ; réponse reçue. Non exécutée.
- LOTS : 09,11,13, 14/15/16 transversaux.

### 15. COM-MSG-03 — Modération et signalement

- Catalogue : planned ; route aucune. État réel : Absent. Historique : NOT_IMPLEMENTED.
- Objectif : Modération et signalement, avec contexte établissement, identité et droits explicites.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : Aucune route ou action signalement/modération dans arbre inspecté ; messages ALL ne constitue pas modération.
- Données et sécurité : audit_logs et approval_requests fondations non raccordées. RLS historique non testée ; aucune donnée réelle consultée.
- Espaces/rôles : participants autorisés, direction/modérateur sur mandat explicite ; groupe agrégats seulement par défaut, plateforme SaaS séparée.
- Règles métier et tâches : Signalement, motif, file modérateur habilité, conservation preuves, décision auditée, confidentialité et recours ; pas de lecture générale sans mandat.
- Dépendances : M01, M06 communication, droits tenant, identité, année, audience et participants.
- Pièces jointes : upload privé à concevoir, MIME/taille, contrôle objet/tenant, URL signée, rétention et audit ; aucun parcours démontré.
- Notifications : événement métier et destinataire autorisé, préférence canal et absence de contenu sensible dans push ; non vérifiées.
- Web : Absent. Android/iOS : parcours dédié non démontré ; shell mobile et compteurs ne valent pas implémentation.
- Recette cible : Signaler message, modérateur traite, auteur non autorisé ne supprime preuve, autre école refusée. Non exécutée.
- LOTS : 03,11,16, 14/15/16 transversaux.

## Registre des écarts Bloc 1

| ID | Priorité | Constat et action |
|---|---|---|
| COM1-01 | P0 | Parent entièrement fictif ; remplacer par données autorisées, état vide réel et contexte multi-école/enfant. |
| COM1-02 | P0 | Justification parent : attendance_id/review_status absents du snapshot ; attendance_record_id/status attendus ; guardian .single sans école ; aucune UI. |
| COM1-03 | P0 | Soumission devoir : homework_id absent, assignment_id attendu, conflit unique incompatible ; vérifier statut et upload. |
| COM1-04 | P0 | Création devoir enseignant academic_year_id/is_published absents ; correction homework_id/graded_by/graded_at absents ; définir contrat canonique. |
| COM1-05 | P0 | Notes : requête élève sans publication, RLS 126/128 self/parent sans condition explicite de publication ; tester brouillon via HTTP, contrôler en DB. |
| COM1-06 | P0 | RLS homework_submissions 147/148 : ALL large, aucune restriction spécifique classe/matière ou champs feedback dans inventaire ; tester lecture, update et delete, pas de fuite prouvée. |
| COM1-07 | P0 | Messagerie formulaire annonce sans recipient_user_id obligatoire, action ignore is_announcement, insert student_id absent ; parent et enseignant même incompatibilité. |
| COM1-08 | P0 | Messages RLS 177/178 : ALL, WITH CHECK sender=auth.uid et membership, pas de contrôle destinataire/annonce explicite ; tester mutation/suppression, droits parent et tenant. |
| COM1-09 | P1 | Portails enseignant sans filtre école/année explicite, UUID et actions texte ; contexte explicite et affectations canoniques. |
| COM1-10 | P1 | Appel non raccordé, minutes_late vs late_minutes ; grades/messages teacher routes absentes, JSON.parse non protégé. |
| COM1-11 | P1 | Élève .maybeSingle sans école, devoirs filtrés école seulement, timetable sans année ; RLS 143 classe sans année explicite, 334/335 membership école ; tester droits effectifs. |
| COM1-12 | P1 | Autorisations parentales non structurées, demandes élève et modération absentes ; workflow et preuves. |
| COM1-13 | P1 | Pièces jointes, notifications, mobile et convention DH non raccordés ; pas de stockage public pour preuves sensibles. |
| COM1-14 | P2 | Erreurs lecture ignorées, limites sans pagination, libellés et navigation, états vides et accessibilité. |

## Consolidation intermédiaire

- COM-PRT : 14.25 % (4 fiches).
- COM-SPO : 36.50 % (4 fiches).
- COM-TPO : 36.25 % (4 fiches).
- COM-MSG (partiel) : 16.67 % (3 fiches).
- Bloc 1 : 26.53 %, 10 partiels, 3 maquettes, 2 absents, zéro PASS E2E.
- Couverture globale : 132/244 (54,10 %), Communication 15/29 (51,72 %).
- Décisions cibles proposées : un contexte école/enfant/année explicite, permissions par action et lien actif, publication contrôlée en DB, messages privés séparés des annonces, DH affiché et MAD technique, pièces jointes privées, application mobile unique multi-rôle. Pas de changement applicatif.
- Limites : snapshot historique, pas de test HTTP/SQL, pas de vérification des données ni de tous les layouts ancêtres, aucune preuve d'exploitation des risques RLS. Scores estimés. NO GO production.

## Bloc 2/2 — Sous-modules 16 à 29

Sources complémentaires : apps/web/src/app/school/communication/notifications/page.tsx et page.tsx ; school/logistics/activities/page.tsx et page.tsx ; school/documents/page.tsx ; platform/actions.ts ; apps/mobile/App.tsx, package.json, app.json ; migrations 20260831161051_services_communication_schema.sql, 20260831161504_services_communication_rls_full.sql, 20261202130000_attendance_late_notifications.sql ; REF003/004 historiques. Même grille et baseline. Aucun envoi ni test.

| N° | ID | Libellé | État | Score |
|---:|---|---|---|---:|
| 16 | COM-MSG-04 | Pièces jointes | Partiel | 13 % |
| 17 | COM-NTF-01 | E-mails transactionnels | Partiel | 7 % |
| 18 | COM-NTF-02 | SMS | Absent | 0 % |
| 19 | COM-NTF-03 | Notifications push | Partiel | 12 % |
| 20 | COM-NTF-04 | Préférences et consentements | Absent | 0 % |
| 21 | COM-NTF-05 | Journal d'envoi | Partiel | 29 % |
| 22 | COM-CAL-01 | Calendrier scolaire | Absent | 0 % |
| 23 | COM-CAL-02 | Réunions parents-enseignants | Absent | 0 % |
| 24 | COM-CAL-03 | Sorties et événements | Absent | 0 % |
| 25 | COM-CAL-04 | Inscriptions aux événements | Absent | 0 % |
| 26 | COM-SRV-01 | Questionnaires | Absent | 0 % |
| 27 | COM-SRV-02 | Campagnes et ciblage | Partiel | 13 % |
| 28 | COM-SRV-03 | Résultats agrégés | Absent | 0 % |
| 29 | COM-SRV-04 | Anonymisation | Absent | 0 % |

### 16. COM-MSG-04 — Pièces jointes

- Catalogue : planned ; route aucune. État réel : Partiel. Historique : NOT_IMPLEMENTED.
- Objectif : Pièces jointes, avec contexte établissement, identité, audience et droits explicites.
- Score : **13 %** (UI 0/20, logique 4/30, persistance 6/25, sécurité 3/15, recette 0/10).
- Preuve code : messages ne possède ni attachment_path ni relation fichier ; documents/page.tsx upload school-documents et métadonnées génériques, non raccordé à messagerie.
- Données et sécurité : school_documents, school_document_grants, bucket privé school-documents 20 MiB ; REF004 Storage. Snapshot historique, aucune recette authentifiée.
- Espaces/rôles : direction et service habilité configurent/publient ; famille/élève selon lien et audience, enseignant selon affectation ; groupe agrégats par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Lier pièce à message et participants autorisés, contrôle MIME/taille, scan, URL signée, révocation et nettoyage orphelins ; ne jamais utiliser bucket public.
- Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable.
- Pièces jointes : nécessaires, stockage privé et droits par objet ; non raccordées.
- Notifications : événement métier vers audience autorisée, canal selon préférences ; non démontré.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté.
- Recette cible : Envoyer PDF, destinataire autorisé ouvre, tiers et autre école refusés, fichier trop gros rejeté. Non exécutée.
- LOTS : 11,13, 14/15/16 transversaux.

### 17. COM-NTF-01 — E-mails transactionnels

- Catalogue : planned ; route aucune. État réel : Partiel. Historique : NOT_IMPLEMENTED.
- Objectif : E-mails transactionnels, avec contexte établissement, identité, audience et droits explicites.
- Score : **7 %** (UI 0/20, logique 5/30, persistance 0/25, sécurité 2/15, recette 0/10).
- Preuve code : platform/actions.ts sendOwnerInvitation utilise auth.admin.inviteUserByEmail avec réservation RPC ; flux SaaS distinct, aucun moteur email scolaire démontré.
- Données et sécurité : saas_owner_invitations et saas_invitation_send_reservations uniquement pour invitation ; notifications_log interne. Snapshot historique, aucune recette authentifiée.
- Espaces/rôles : direction et service habilité configurent/publient ; famille/élève selon lien et audience, enseignant selon affectation ; groupe agrégats par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Modèles FR/AR/EN, expéditeur par école, file durable, retries bornés, idempotence, webhook signé, confidentialité, coûts DH ; ne pas réutiliser service admin pour messages ordinaires.
- Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable.
- Pièces jointes : selon besoin métier, aucune pièce sensible dans canal externe par défaut.
- Notifications : fonctionnalité centrale, livraison non démontrée.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté.
- Recette cible : Fournisseur sandbox : événement facture génère un email unique, échec/retry et retour livraison ; aucune adresse réelle. Non exécutée.
- LOTS : 04,11,13, 14/15/16 transversaux.

### 18. COM-NTF-02 — SMS

- Catalogue : planned ; route aucune. État réel : Absent. Historique : NOT_IMPLEMENTED.
- Objectif : SMS, avec contexte établissement, identité, audience et droits explicites.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : Aucun adaptateur SMS, écran de configuration ou worker identifié ; nom SMS PRO et préfixe sms_ des RPC ne prouvent pas un canal SMS.
- Données et sécurité : notifications_log fondation interne non assimilable à SMS. Snapshot historique, aucune recette authentifiée.
- Espaces/rôles : direction et service habilité configurent/publient ; famille/élève selon lien et audience, enseignant selon affectation ; groupe agrégats par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Activation par école, fournisseur et secret serveur, numéro normalisé, consentement, quotas et coûts DH, reçus de livraison, fallback autorisé.
- Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable.
- Pièces jointes : selon besoin métier, aucune pièce sensible dans canal externe par défaut.
- Notifications : fonctionnalité centrale, livraison non démontrée.
- Web : Absent. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté.
- Recette cible : Fournisseur simulé, destinataire autorisé, opt-out applicable, retry sans doublon, quota et coût. Non exécutée.
- LOTS : 11,13, 14/15/16 transversaux.

### 19. COM-NTF-03 — Notifications push

- Catalogue : partial ; route /school/communication. État réel : Partiel. Historique : PARTIAL.
- Objectif : Notifications push, avec contexte établissement, identité, audience et droits explicites.
- Score : **12 %** (UI 0/20, logique 5/30, persistance 5/25, sécurité 2/15, recette 0/10).
- Preuve code : Migration 20261202130000_attendance_late_notifications.sql crée événement interne ; mobile package.json/app.json sans expo-notifications, App.tsx sans enregistrement token ni réception.
- Données et sécurité : notifications_log, trigger sms_notify_attendance_late ; aucun registre appareils dédié dans 95 tables. Snapshot historique, aucune recette authentifiée.
- Espaces/rôles : direction et service habilité configurent/publient ; famille/élève selon lien et audience, enseignant selon affectation ; groupe agrégats par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Tokens par appareil/utilisateur, permissions OS, révocation logout, file et receipts, deep link contexte autorisé, contenu minimal sur écran verrouillé.
- Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable.
- Pièces jointes : selon besoin métier, aucune pièce sensible dans canal externe par défaut.
- Notifications : fonctionnalité centrale, livraison non démontrée.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté.
- Recette cible : Android/iOS réels : autoriser/refuser, recevoir, ouvrir bon contexte, logout et token invalide. Non exécutée.
- LOTS : 11,15, 14/15/16 transversaux.

### 20. COM-NTF-04 — Préférences et consentements

- Catalogue : partial ; route /school/communication. État réel : Absent. Historique : PARTIAL.
- Objectif : Préférences et consentements, avec contexte établissement, identité, audience et droits explicites.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : notifications/page.tsx réexporte communication/page.tsx ; aucun écran préférences, consentement ou action dédiée identifié.
- Données et sécurité : Aucune table dédiée préférences/consentements notifications dans inventaire. Snapshot historique, aucune recette authentifiée.
- Espaces/rôles : direction et service habilité configurent/publient ; famille/élève selon lien et audience, enseignant selon affectation ; groupe agrégats par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Préférences par canal/type/école, consentement versionné et révocable, distinguer communications obligatoires et facultatives, langue et plages horaires.
- Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable.
- Pièces jointes : selon besoin métier, aucune pièce sensible dans canal externe par défaut.
- Notifications : fonctionnalité centrale, livraison non démontrée.
- Web : Absent. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté.
- Recette cible : Désactiver campagne SMS sans bloquer notification obligatoire applicable ; historique et isolation. Non exécutée.
- LOTS : 03,11,13, 14/15/16 transversaux.

### 21. COM-NTF-05 — Journal d'envoi

- Catalogue : partial ; route /school/communication. État réel : Partiel. Historique : PARTIAL.
- Objectif : Journal d'envoi, avec contexte établissement, identité, audience et droits explicites.
- Score : **29 %** (UI 0/20, logique 10/30, persistance 14/25, sécurité 5/15, recette 0/10).
- Preuve code : notifications_log contient événement interne ; trigger retard INSERT/UPDATE status, pas de lecture UI dédiée ni envoi ; read_by unique ne représente pas plusieurs destinataires.
- Données et sécurité : notifications_log(id,school_id,student_id,type,message,read_by,created_at) ; RLS 184–190 ; REF004. Snapshot historique, aucune recette authentifiée.
- Espaces/rôles : direction et service habilité configurent/publient ; famille/élève selon lien et audience, enseignant selon affectation ; groupe agrégats par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Séparer événement, destinataire, tentative et reçu ; journal append-only selon mandat, corrélation et rétention, statut queued/sent/delivered/failed, coût DH.
- Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable.
- Pièces jointes : selon besoin métier, aucune pièce sensible dans canal externe par défaut.
- Notifications : fonctionnalité centrale, livraison non démontrée.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté.
- Recette cible : Retard crée événement ; deux parents ont lectures indépendantes ; retry idempotent, livraison et échec auditables. Non exécutée.
- LOTS : 02,11,13, 14/15/16 transversaux.

### 22. COM-CAL-01 — Calendrier scolaire

- Catalogue : partial ; route /school/communication. État réel : Absent. Historique : PARTIAL.
- Objectif : Calendrier scolaire, avec contexte établissement, identité, audience et droits explicites.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : communication/page.tsx affiche tâches et annonces/messages, aucune grille calendrier ; due_date tâche n'est pas calendrier scolaire.
- Données et sécurité : academic_years et timetable_slots fondations distinctes ; aucune table calendrier événement dédiée. Snapshot historique, aucune recette authentifiée.
- Espaces/rôles : direction et service habilité configurent/publient ; famille/élève selon lien et audience, enseignant selon affectation ; groupe agrégats par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Calendrier école/année, vacances, examens, événements, audiences, fuseau Africa/Casablanca, récurrence, conflits et export.
- Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable.
- Pièces jointes : selon besoin métier, aucune pièce sensible dans canal externe par défaut.
- Notifications : événement métier vers audience autorisée, canal selon préférences ; non démontré.
- Web : Absent. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté.
- Recette cible : Créer événement, afficher par rôle et année, changement horaire, annulation et isolation. Non exécutée.
- LOTS : 06,07,11, 14/15/16 transversaux.

### 23. COM-CAL-02 — Réunions parents-enseignants

- Catalogue : partial ; route /school/communication. État réel : Absent. Historique : PARTIAL.
- Objectif : Réunions parents-enseignants, avec contexte établissement, identité, audience et droits explicites.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : Aucun parcours rendez-vous ; placeholder Réunion parents-professeurs dans formulaire annonce n'est pas réservation.
- Données et sécurité : messages et timetable_slots non raccordés à rendez-vous. Snapshot historique, aucune recette authentifiée.
- Espaces/rôles : direction et service habilité configurent/publient ; famille/élève selon lien et audience, enseignant selon affectation ; groupe agrégats par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Créneaux enseignants, réservation parent/enfant, capacité, prévention double réservation, annulation et rappels.
- Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable.
- Pièces jointes : selon besoin métier, aucune pièce sensible dans canal externe par défaut.
- Notifications : événement métier vers audience autorisée, canal selon préférences ; non démontré.
- Web : Absent. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté.
- Recette cible : Deux parents réservent même créneau simultanément : un seul succès ; annulation libère créneau. Non exécutée.
- LOTS : 09,10,11, 14/15/16 transversaux.

### 24. COM-CAL-03 — Sorties et événements

- Catalogue : partial ; route /school/logistics/activities. État réel : Absent. Historique : PARTIAL.
- Objectif : Sorties et événements, avec contexte établissement, identité, audience et droits explicites.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : logistics/activities/page.tsx réexporte logistics/page.tsx ; quatre cartes fictives transport/cantine/bibliothèque/RH, aucune sortie/événement.
- Données et sécurité : Aucune table événement dédiée ; approval_requests générique non raccordée. Snapshot historique, aucune recette authentifiée.
- Espaces/rôles : direction et service habilité configurent/publient ; famille/élève selon lien et audience, enseignant selon affectation ; groupe agrégats par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Sortie avec dates, encadrement, capacité, autorisation parentale, documents, coût DH et sécurité ; module M10.
- Dépendances : M01/M06, M14 pour portails, M10 activités, identité, tenant, audience, droits et activation ; M13 pour documents si applicable.
- Pièces jointes : nécessaires, stockage privé et droits par objet ; non raccordées.
- Notifications : événement métier vers audience autorisée, canal selon préférences ; non démontré.
- Web : Absent. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté.
- Recette cible : Créer sortie, publier audience, recueillir consentement, annuler et notifier. Non exécutée.
- LOTS : 11,12,13, 14/15/16 transversaux.

### 25. COM-CAL-04 — Inscriptions aux événements

- Catalogue : partial ; route /school/logistics/activities. État réel : Absent. Historique : PARTIAL.
- Objectif : Inscriptions aux événements, avec contexte établissement, identité, audience et droits explicites.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : Même route activités fictive, aucun formulaire inscription ou liste participants.
- Données et sécurité : Aucune table inscription événement dédiée ; enrollments concerne scolarité. Snapshot historique, aucune recette authentifiée.
- Espaces/rôles : direction et service habilité configurent/publient ; famille/élève selon lien et audience, enseignant selon affectation ; groupe agrégats par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Inscription par enfant, capacité atomique, liste attente, consentement, paiement si requis, annulation.
- Dépendances : M01/M06, M14 pour portails, M10 activités, identité, tenant, audience, droits et activation ; M13 pour documents si applicable.
- Pièces jointes : selon besoin métier, aucune pièce sensible dans canal externe par défaut.
- Notifications : événement métier vers audience autorisée, canal selon préférences ; non démontré.
- Web : Absent. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté.
- Recette cible : Dernière place concurrente, refus doublon, parent étranger refusé, remboursement si applicable. Non exécutée.
- LOTS : 08,11,12, 14/15/16 transversaux.

### 26. COM-SRV-01 — Questionnaires

- Catalogue : partial ; route /school/communication. État réel : Absent. Historique : PARTIAL.
- Objectif : Questionnaires, avec contexte établissement, identité, audience et droits explicites.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : Communication générale ne contient ni éditeur questionnaire ni formulaire réponse.
- Données et sécurité : Aucune table questionnaire/question/réponse dédiée. Snapshot historique, aucune recette authentifiée.
- Espaces/rôles : direction et service habilité configurent/publient ; famille/élève selon lien et audience, enseignant selon affectation ; groupe agrégats par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Brouillon/publication, types questions, validation, audience, date limite, réponses uniques, accessibilité FR/AR/EN.
- Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable.
- Pièces jointes : selon besoin métier, aucune pièce sensible dans canal externe par défaut.
- Notifications : événement métier vers audience autorisée, canal selon préférences ; non démontré.
- Web : Absent. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté.
- Recette cible : Créer questionnaire, répondre, empêcher doublon, clôturer et refuser réponse tardive. Non exécutée.
- LOTS : 11,14, 14/15/16 transversaux.

### 27. COM-SRV-02 — Campagnes et ciblage

- Catalogue : planned ; route aucune. État réel : Partiel. Historique : NOT_IMPLEMENTED.
- Objectif : Campagnes et ciblage, avec contexte établissement, identité, audience et droits explicites.
- Score : **13 %** (UI 0/20, logique 4/30, persistance 6/25, sécurité 3/15, recette 0/10).
- Preuve code : Migrations services_communication_schema et RLS définissent announcements/announcement_targets, mais page utilise messages et ne raccorde pas ciblage ; aucun moteur campagne.
- Données et sécurité : announcements target all/classes, announcement_targets school_id/class_id ; RLS 6–15. Snapshot historique, aucune recette authentifiée.
- Espaces/rôles : direction et service habilité configurent/publient ; famille/élève selon lien et audience, enseignant selon affectation ; groupe agrégats par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Audience par école/classe/rôle, aperçu, consentement, planification, approbation, déduplication et quotas ; vérifier FK même école.
- Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable.
- Pièces jointes : selon besoin métier, aucune pièce sensible dans canal externe par défaut.
- Notifications : événement métier vers audience autorisée, canal selon préférences ; non démontré.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté.
- Recette cible : Campagne classe A exclut B et autre école ; parent multi-enfant reçoit selon règle déduplication ; simulation avant envoi. Non exécutée.
- LOTS : 03,11,13, 14/15/16 transversaux.

### 28. COM-SRV-03 — Résultats agrégés

- Catalogue : partial ; route /school/communication. État réel : Absent. Historique : PARTIAL.
- Objectif : Résultats agrégés, avec contexte établissement, identité, audience et droits explicites.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : Aucun écran résultats questionnaire ni agrégation dédiée identifié ; compteurs mobile non pertinents.
- Données et sécurité : Aucune table réponse/questionnaire ni RPC agrégation dédiée identifiée dans inventaire. Snapshot historique, aucune recette authentifiée.
- Espaces/rôles : direction et service habilité configurent/publient ; famille/élève selon lien et audience, enseignant selon affectation ; groupe agrégats par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Agrégats par audience autorisée, seuil minimum, suppression petits groupes, export sans identifiants, groupe agrégats par défaut.
- Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable.
- Pièces jointes : selon besoin métier, aucune pièce sensible dans canal externe par défaut.
- Notifications : événement métier vers audience autorisée, canal selon préférences ; non démontré.
- Web : Absent. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté.
- Recette cible : Calcul sur réponses fictives connues, petit groupe masqué, export sans identifiant. Non exécutée.
- LOTS : 11,16, 14/15/16 transversaux.

### 29. COM-SRV-04 — Anonymisation

- Catalogue : planned ; route aucune. État réel : Absent. Historique : NOT_IMPLEMENTED.
- Objectif : Anonymisation, avec contexte établissement, identité, audience et droits explicites.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : Aucun parcours anonymisation questionnaire ni politique dédiée démontrée ; absence de questionnaire réel.
- Données et sécurité : Aucune structure dédiée ; audit_logs générique ne prouve pas anonymisation. Snapshot historique, aucune recette authentifiée.
- Espaces/rôles : direction et service habilité configurent/publient ; famille/élève selon lien et audience, enseignant selon affectation ; groupe agrégats par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Distinguer anonyme/pseudonyme, minimiser métadonnées, éviter lien réidentifiant, seuils et rétention ; validation juridique locale.
- Dépendances : M01/M06, M14 pour portails, identité, tenant, audience, droits et activation ; M13 pour documents si applicable.
- Pièces jointes : selon besoin métier, aucune pièce sensible dans canal externe par défaut.
- Notifications : événement métier vers audience autorisée, canal selon préférences ; non démontré.
- Web : Absent. Android/iOS : parcours dédié non démontré ; pas de push configuré dans manifest inspecté.
- Recette cible : Vérifier impossibilité de relier réponse anonyme à élève via UI/API/export et métadonnées accessibles. Non exécutée.
- LOTS : 02,11,16, 14/15/16 transversaux.

## Registre des écarts Bloc 2

| ID | Priorité | Constat et action |
|---|---|---|
| COM2-01 | P0 | Pièces jointes messages non raccordées ; contrôler accès objet/participant et révocation. |
| COM2-02 | P1 | Email scolaire et SMS absents ; invitation Auth SaaS distincte ; fournisseur configurable par école. |
| COM2-03 | P1 | Push absent du client mobile, pas de tokens ni reçus ; événement interne ne prouve pas livraison. |
| COM2-04 | P0 | RLS notifications 189/190 autorise membre/rôle école sans destinataire explicite ; tester confidentialité parent/élève/personnel et grants ; aucune fuite prouvée. |
| COM2-05 | P0 | Journal notifications modifiable/supprimable selon politiques 184–186 ; read_by unique, aucun statut livraison ; séparer journal audit et boîte personnelle. |
| COM2-06 | P1 | Trigger retard ne crée pas de nouvelle notification si statut reste late, y compris changement minutes ; retour à late peut créer nouvel événement ; définir correction, idempotence et test concurrence. Attachement trigger DEV non revérifié. |
| COM2-07 | P1 | Préférences/consentements absents ; règles canal, finalité et révocation. |
| COM2-08 | P1 | Calendrier et rendez-vous absents ; contexte année, fuseau et concurrence. |
| COM2-09 | P1 | Activités route alias fictif ; événements/inscriptions/consentements absents. |
| COM2-10 | P1 | Questionnaires, agrégats et anonymisation absents ; concevoir minimisation et seuils. |
| COM2-11 | P0 | Annonces double modèle messages.is_announcement vs announcements/announcement_targets ; FK simples ne prouvent pas cohérence tenant ; RLS 6–15 staff/manager et garde membre, accès famille ciblée non démontré. Réconcilier sans suppression. |
| COM2-12 | P2 | Routes alias, absence pagination et états livraison, accessibilité et localisation. |

## Consolidation finale REF-005-B4

| Module | Nombre | Moyenne |
|---|---:|---:|
| COM-PRT | 4 | 14.25 % |
| COM-SPO | 4 | 36.50 % |
| COM-TPO | 4 | 36.25 % |
| COM-MSG | 4 | 15.75 % |
| COM-NTF | 5 | 9.60 % |
| COM-CAL | 4 | 0.00 % |
| COM-SRV | 4 | 3.25 % |
| Total | 29 | 16.28 % |

- Bloc 1 : 26,53 % ; Bloc 2 : 5.29 %. Moyenne pondérée par fiche, pas par module.
- États : 15 partiels, 3 maquettes, 11 absents, 0 certifiés E2E.
- Registre consolidé : 26 entrées, 12 P0, 12 P1, 2 P2. Priorités estimées.
- Couverture documentaire : 29/29, 7/7 modules ; catalogue global 146/244 (59,84 %), 4/9 pôles.
- Architecture cible proposée : événement métier transactionnel → outbox durable → résolution audience et consentements → boîte interne et adaptateurs email/SMS/push → tentatives idempotentes → reçus fournisseur vérifiés → journal et coûts DH. Pas de contenu sensible dans push/SMS ; lien authentifié et contexte revalidé. Séparer annonces, conversations, demandes, événements et questionnaires. Fournisseurs et activation configurables par école, secrets serveur, budgets et quotas. Aucun envoi réel pendant recette documentaire.
- Matrice droits cible : direction publie selon mandat ; enseignant communique avec classes affectées ; parent accède à enfants liés et demandes autorisées ; élève à son dossier et audience ; groupe agrégats sans données individuelles sauf mandat ; plateforme administre SaaS sans accès automatique au contenu scolaire.
- Ordre proposé : LOT02/03 droits et contrats ; LOT09/10 portails ; LOT11 messages/notifications/événements/questionnaires ; LOT13 fichiers et fournisseurs ; LOT14 UX cartes alphabétiques, DH, FR/AR/EN ; LOT15 mobile ; LOT16 recette HTTP/E2E et appareils réels.
- Limites : aucune nouvelle lecture DEV, aucun test ni envoi, pas de vérification des fournisseurs externes, pas de preuve d'exploitation RLS. Scores et architecture proposés, non certification. NO GO production.
- Clôture documentaire REF-005-B4 ; aucune modification applicative ou Supabase.
