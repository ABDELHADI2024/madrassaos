# REF-005-B2 — Pédagogie et vie scolaire (60 sous-modules)

Baseline code : 5d7b64ca2335783ccb6a86538803104a47a1b38b. Sources : packages/types/src/catalog.ts, matrice historique 14-MATRICE-244-SOUSMODULES.md, pages/actions et migrations Git citées, snapshots DEV REF003/004. Aucun nouvel accès DEV ni test exécuté. Publication documentaire seulement.

Grille identique B1 : UI/20, logique/30, persistance compatible/25, autorisation/15, recette/10 (0 partout). Maquette plafonnée à 20 ; fondation seule non assimilée à parcours. Scores estimés, non certification.

## Bloc 1/3 — Sous-modules 1 à 20

| N° | ID | Libellé | État réel | Score |
|---:|---|---|---|---:|
| 1 | PED-ADM-01 | Formulaires de candidature | Partiel | 73 % |
| 2 | PED-ADM-02 | Pièces et dossiers | Partiel | 24 % |
| 3 | PED-ADM-03 | Listes d'attente | Partiel | 52 % |
| 4 | PED-ADM-04 | Décisions d'admission | Partiel | 78 % |
| 5 | PED-ADM-05 | Réinscriptions | Partiel | 36 % |
| 6 | PED-STU-01 | Dossier élève | Partiel | 69 % |
| 7 | PED-STU-02 | Responsables légaux | Partiel | 40 % |
| 8 | PED-STU-03 | Contacts et autorisations de sortie | Partiel | 10 % |
| 9 | PED-STU-04 | Relations fratrie | Partiel | 13 % |
| 10 | PED-STU-05 | Transferts sécurisés | Absent | 0 % |
| 11 | PED-STU-06 | Consentements | Absent | 0 % |
| 12 | PED-CLS-01 | Niveaux et filières | Partiel | 33 % |
| 13 | PED-CLS-02 | Classes et groupes | Partiel | 66 % |
| 14 | PED-CLS-03 | Affectation des élèves | Partiel | 66 % |
| 15 | PED-CLS-04 | Passage et redoublement | Partiel | 28 % |
| 16 | PED-CLS-05 | Changement de classe | Partiel | 64 % |
| 17 | PED-CUR-01 | Référentiels par pays | Absent | 0 % |
| 18 | PED-CUR-02 | Matières et coefficients | Partiel | 66 % |
| 19 | PED-CUR-03 | Progressions pédagogiques | Maquette | 18 % |
| 20 | PED-CUR-04 | Objectifs d'apprentissage | Maquette | 18 % |

Moyenne bloc : 37.70 %. Aucun PASS E2E.

### 1. PED-ADM-01 — Formulaires de candidature

- Module : PED-ADM ; statut TS : implemented ; historique : CODE_VERIFIED ; route : /school/admissions.
- Objectif métier : Formulaires de candidature dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Partiel ; **73 %** (UI 18/20, logique 23/30, persistance 22/25, autorisation 10/15, recette 0/10).
- Code inspecté : admissions/page.tsx + actions.ts createAdmission : formulaire interne, Zod, INSERT, filtre école/année, erreur de lecture visible. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : admissions ; index unique candidat/année/téléphone hors converted ; RLS 3–5. Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction/secrétariat/admissions selon habilitation ; famille seulement candidature propre si futur portail. Interrupteurs directs : 'M02' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Pas de candidature publique démontrée, téléphone peu validé, email absent formulaire, pagination 200, contrôle explicite rôle et année à tester.
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; dossier élève et classes.
- Pièces jointes : aucune obligation identifiée, à arbitrer.
- Notifications cibles : Candidature créée; accusé de réception à définir.
- Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Créer candidature valide, doublon refusé, année/école étrangère refusée. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

### 2. PED-ADM-02 — Pièces et dossiers

- Module : PED-ADM ; statut TS : implemented ; historique : CODE_VERIFIED ; route : /school/admissions.
- Objectif métier : Pièces et dossiers dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Partiel ; **24 %** (UI 4/20, logique 7/30, persistance 10/25, autorisation 3/15, recette 0/10).
- Code inspecté : admissions/actions.ts parse documents_checklist JSON ; page lit checklist mais aucun champ fichier ni éditeur checklist identifié. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : admissions.documents_checklist ; school_documents et school_document_grants génériques. Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction/secrétariat/admissions selon habilitation ; famille seulement candidature propre si futur portail. Interrupteurs directs : 'M02' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Checklist éditable, pièces privées, validation type/taille, droits et téléchargement signé ; JSON invalide silencieusement remplacé par [].
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; dossier élève et classes.
- Pièces jointes : justificatifs privés à spécifier, Storage et droits par entité.
- Notifications cibles : Pièces manquantes et dossier complet.
- Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Joindre pièce, contrôler accès parent A/B, refuser type interdit. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

### 3. PED-ADM-03 — Listes d'attente

- Module : PED-ADM ; statut TS : partial ; historique : PARTIAL ; route : /school/admissions.
- Objectif métier : Listes d'attente dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Partiel ; **52 %** (UI 13/20, logique 12/30, persistance 20/25, autorisation 7/15, recette 0/10).
- Code inspecté : admissions/page.tsx bouton waitlist ; updateAdmissionStatus écrit stage waitlist. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : admissions.stage ; RLS 3–5. Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction/secrétariat/admissions selon habilitation ; famille seulement candidature propre si futur portail. Interrupteurs directs : 'M02' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Pas de rang, capacité, priorité, historique ni promotion automatique démontrés ; transitions serveur à borner.
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; dossier élève et classes.
- Pièces jointes : aucune obligation identifiée, à arbitrer.
- Notifications cibles : Changement de rang/statut.
- Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Mettre en attente, promouvoir selon règle, empêcher modification non autorisée. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

### 4. PED-ADM-04 — Décisions d'admission

- Module : PED-ADM ; statut TS : implemented ; historique : CODE_VERIFIED ; route : /school/admissions.
- Objectif métier : Décisions d'admission dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Partiel ; **78 %** (UI 18/20, logique 25/30, persistance 23/25, autorisation 12/15, recette 0/10).
- Code inspecté : admissions/page.tsx boutons décision et conversion ; actions.ts updateAdmissionStatus et enrollAdmittedStudent ; migrations 20261202103000 et 20261202181413. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : sms_convert_admission SECDEF, admissions, students, enrollments, guardians, student_guardians ; M02 et six rôles vérifiés dans SQL Git. Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction/secrétariat/admissions selon habilitation ; famille seulement candidature propre si futur portail. Interrupteurs directs : 'M02' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Conversion atomique et retry cohérent présents ; vérifier defaults relationship/is_financial_responsible/enrolled_at, doublons guardian, capacité, décisions hors converted non bornées, audit et notification.
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; dossier élève et classes.
- Pièces jointes : aucune obligation identifiée, à arbitrer.
- Notifications cibles : Décision et confirmation inscription.
- Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Accepter puis convertir, retry sans doublon, rollback sur erreur, rôle/tenant refusés. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

### 5. PED-ADM-05 — Réinscriptions

- Module : PED-ADM ; statut TS : implemented ; historique : PARTIAL ; route : /school/academics/rollover.
- Objectif métier : Réinscriptions dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Partiel ; **36 %** (UI 8/20, logique 10/30, persistance 12/25, autorisation 6/15, recette 0/10).
- Code inspecté : route academics/rollover absente ; year-transition/page.tsx prépare N+1 ; admissions/enrollments/page.tsx et createEnrollment/bulkEnrollStudents. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : academic_years, enrollments, student_enrollments ; v1_enroll_student. Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction/secrétariat/admissions selon habilitation ; famille seulement candidature propre si futur portail. Interrupteurs directs : 'M02' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Pas assistant réinscription, sélection massive UI non démontrée, double modèle annuel à unifier, contrôle capacité et clôture.
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; dossier élève et classes.
- Pièces jointes : aucune obligation identifiée, à arbitrer.
- Notifications cibles : Invitation et confirmation réinscription.
- Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Réinscrire élève existant N+1 sans nouveau dossier ni mutation N. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

### 6. PED-STU-01 — Dossier élève

- Module : PED-STU ; statut TS : implemented ; historique : PARTIAL ; route : /school/students.
- Objectif métier : Dossier élève dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Partiel ; **69 %** (UI 18/20, logique 20/30, persistance 22/25, autorisation 9/15, recette 0/10).
- Code inspecté : students/page.tsx liste/recherche/création ; students/actions.ts createStudent Zod, matricule généré, INSERT ; workspace/actions.ts CRUD adjacent. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : students ; v1_create_student ; RLS 300–311. Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction/secrétariat habilité ; parent lié uniquement ses enfants ; enseignant périmètre assigné. Interrupteurs directs : 'M01' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Dossier détaillé, édition dédiée, historique, documents, pagination 300, recherche PostgREST à échapper ; aligner matricule/student_number et workspace.
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; liens responsables et inscription.
- Pièces jointes : justificatifs privés à spécifier, Storage et droits par entité.
- Notifications cibles : Création/modification sensible.
- Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Créer, rechercher, modifier, recharger, date future refusée et isolation. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

### 7. PED-STU-02 — Responsables légaux

- Module : PED-STU ; statut TS : implemented ; historique : PARTIAL ; route : /school/students.
- Objectif métier : Responsables légaux dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Partiel ; **40 %** (UI 6/20, logique 12/30, persistance 15/25, autorisation 7/15, recette 0/10).
- Code inspecté : students/page.tsx compte student_guardians ; conversion admission crée guardian et lien ; pas gestion dédiée dans page. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : guardians, student_guardians, guardian_relationships ; v1_link_guardian, is_parent_of_student ; RLS 140–141,297–299. Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction/secrétariat habilité ; parent lié uniquement ses enfants ; enseignant périmètre assigné. Interrupteurs directs : 'M01' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Unifier lien légal et lien Auth, invitation/activation, responsable financier, modification et révocation ; vérifier defaults du RPC.
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; liens responsables et inscription.
- Pièces jointes : aucune obligation identifiée, à arbitrer.
- Notifications cibles : Invitation et modification de lien.
- Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Lier deux responsables, révoquer un lien, parent A ne voit pas B. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

### 8. PED-STU-03 — Contacts et autorisations de sortie

- Module : PED-STU ; statut TS : implemented ; historique : PARTIAL ; route : /school/students.
- Objectif métier : Contacts et autorisations de sortie dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Partiel ; **10 %** (UI 0/20, logique 3/30, persistance 5/25, autorisation 2/15, recette 0/10).
- Code inspecté : students/page.tsx ne propose ni contacts ni autorisation de sortie ; admissions collecte téléphone. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : guardians.phone/email, students.parent_phone/email ; pas table dédiée autorisation recensée. Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction/secrétariat habilité ; parent lié uniquement ses enfants ; enseignant périmètre assigné. Interrupteurs directs : 'M01' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Contacts d'urgence, personnes autorisées, durée, justificatif, révocation et contrôle sortie.
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; liens responsables et inscription.
- Pièces jointes : justificatifs privés à spécifier, Storage et droits par entité.
- Notifications cibles : Changement autorisation et sortie.
- Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Autorisation valide puis expirée/refusée ; accès limité. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

### 9. PED-STU-04 — Relations fratrie

- Module : PED-STU ; statut TS : implemented ; historique : PARTIAL ; route : /school/students.
- Objectif métier : Relations fratrie dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Partiel ; **13 %** (UI 0/20, logique 3/30, persistance 8/25, autorisation 2/15, recette 0/10).
- Code inspecté : students/page.tsx ne présente pas fratrie ; liens guardian communs permettent une dérivation à concevoir. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : student_guardians, guardian_relationships. Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction/secrétariat habilité ; parent lié uniquement ses enfants ; enseignant périmètre assigné. Interrupteurs directs : 'M01' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Déduire fratrie sans confondre tuteur commun et lien biologique ; gérer familles recomposées et droits distincts.
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; liens responsables et inscription.
- Pièces jointes : aucune obligation identifiée, à arbitrer.
- Notifications cibles : Lien familial modifié si nécessaire.
- Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Deux enfants liés au même parent, aucun accès aux autres enfants. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

### 10. PED-STU-05 — Transferts sécurisés

- Module : PED-STU ; statut TS : planned ; historique : NOT_IMPLEMENTED ; route : aucune.
- Objectif métier : Transferts sécurisés dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Absent ; **0 %** (UI 0/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code inspecté : aucune route déclarée ; pas parcours transfert dédié identifié. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : enrollments.status transferred et student_enrollments (fondations seulement). Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction/secrétariat habilité ; parent lié uniquement ses enfants ; enseignant périmètre assigné. Interrupteurs directs : 'M01' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Consentement, export/import minimal, autorisation école source/cible, audit, révocation et conservation.
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; liens responsables et inscription.
- Pièces jointes : justificatifs privés à spécifier, Storage et droits par entité.
- Notifications cibles : Demande et décision transfert.
- Web : parcours non démontré ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Transfert autorisé puis refus sans consentement ; historique conservé. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

### 11. PED-STU-06 — Consentements

- Module : PED-STU ; statut TS : implemented ; historique : PARTIAL ; route : /school/students.
- Objectif métier : Consentements dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Absent ; **0 %** (UI 0/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code inspecté : students/page.tsx sans consentement ; aucune action dédiée identifiée. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : aucune table consentements dédiée dans inventaire 95 ; school_documents générique. Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction/secrétariat habilité ; parent lié uniquement ses enfants ; enseignant périmètre assigné. Interrupteurs directs : 'M01' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Consentements versionnés par finalité, preuve, retrait, échéance, droits mineurs.
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; liens responsables et inscription.
- Pièces jointes : justificatifs privés à spécifier, Storage et droits par entité.
- Notifications cibles : Demande et retrait consentement.
- Web : parcours non démontré ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Consentir, retirer, vérifier traitement et preuve. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

### 12. PED-CLS-01 — Niveaux et filières

- Module : PED-CLS ; statut TS : implemented ; historique : CODE_VERIFIED ; route : /school/academics/classes.
- Objectif métier : Niveaux et filières dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Partiel ; **33 %** (UI 8/20, logique 8/30, persistance 12/25, autorisation 5/15, recette 0/10).
- Code inspecté : academics/classes/page.tsx niveau texte libre ; createClass ; workspace/actions.ts. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : classes.level/level_name, academic_years. Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction pédagogique/secrétariat habilité ; enseignant classe assignée en lecture selon droit. Interrupteurs directs : 'M01', 'M02' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Référentiel cycles/niveaux/filières, codes et ordre, validation serveur et cohérence année.
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; élèves, années et matières.
- Pièces jointes : aucune obligation identifiée, à arbitrer.
- Notifications cibles : Aucune notification obligatoire.
- Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Créer niveau puis classe, refuser niveau invalide. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

### 13. PED-CLS-02 — Classes et groupes

- Module : PED-CLS ; statut TS : implemented ; historique : CODE_VERIFIED ; route : /school/academics/classes.
- Objectif métier : Classes et groupes dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Partiel ; **66 %** (UI 17/20, logique 18/30, persistance 22/25, autorisation 9/15, recette 0/10).
- Code inspecté : academics/classes/page.tsx liste et createClass, capacité, filtre année ; workspace/actions.ts CRUD adjacent. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : classes ; FK composite année/école ; RLS 80–89. Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction pédagogique/secrétariat habilité ; enseignant classe assignée en lecture selon droit. Interrupteurs directs : 'M01', 'M02' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Groupes distincts, édition dédiée, validation capacité côté serveur, contrôle doublons et erreurs de lecture.
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; élèves, années et matières.
- Pièces jointes : aucune obligation identifiée, à arbitrer.
- Notifications cibles : Changement classe/groupe.
- Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Créer classe, modifier, refuser capacité invalide et année étrangère. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

### 14. PED-CLS-03 — Affectation des élèves

- Module : PED-CLS ; statut TS : implemented ; historique : CODE_VERIFIED ; route : /school/academics/classes.
- Objectif métier : Affectation des élèves dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Partiel ; **66 %** (UI 16/20, logique 20/30, persistance 20/25, autorisation 10/15, recette 0/10).
- Code inspecté : admissions/enrollments/page.tsx sélection élève/classe, createEnrollment et bulkEnrollStudents ; migration 20261202110000 trigger scope. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : enrollments, student_enrollments, students.class_id ; sms_guard_enrollment_scope, v1_enroll_student ; RLS 98–100. Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction pédagogique/secrétariat habilité ; enseignant classe assignée en lecture selon droit. Interrupteurs directs : 'M01', 'M02' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Double modèle, cohérence classe courante, capacité concurrente, UI bulk non démontrée ; trigger live non vérifié.
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; élèves, années et matières.
- Pièces jointes : aucune obligation identifiée, à arbitrer.
- Notifications cibles : Affectation confirmée.
- Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Affecter élève, doublon et classe hors année refusés, capacité respectée. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

### 15. PED-CLS-04 — Passage et redoublement

- Module : PED-CLS ; statut TS : implemented ; historique : PARTIAL ; route : /school/academics/rollover.
- Objectif métier : Passage et redoublement dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Partiel ; **28 %** (UI 5/20, logique 8/30, persistance 10/25, autorisation 5/15, recette 0/10).
- Code inspecté : route rollover absente ; year-transition prépare/clôture année ; updateEnrollment accepte promoted/retained. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : enrollments.status, academic_years, student_enrollments. Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction pédagogique/secrétariat habilité ; enseignant classe assignée en lecture selon droit. Interrupteurs directs : 'M01', 'M02' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Pas moteur décision passage/redoublement, report notes, validation et inscription N+1 atomique.
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; élèves, années et matières.
- Pièces jointes : aucune obligation identifiée, à arbitrer.
- Notifications cibles : Décision de passage.
- Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Promouvoir/redoubler selon décision, préserver N, rejouer sans doublon. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

### 16. PED-CLS-05 — Changement de classe

- Module : PED-CLS ; statut TS : implemented ; historique : CODE_VERIFIED ; route : /school/academics/classes.
- Objectif métier : Changement de classe dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Partiel ; **64 %** (UI 16/20, logique 18/30, persistance 20/25, autorisation 10/15, recette 0/10).
- Code inspecté : admissions/enrollments/page.tsx updateEnrollment : classe/statut, filtre id/école/année et contrôle ligne modifiée ; trigger scope Git. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : enrollments, students.class_id, student_enrollments ; sms_guard_enrollment_scope. Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction pédagogique/secrétariat habilité ; enseignant classe assignée en lecture selon droit. Interrupteurs directs : 'M01', 'M02' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Historique mutation, capacité, synchronisation autres modèles, impact emploi du temps/notes/finance.
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; élèves, années et matières.
- Pièces jointes : aucune obligation identifiée, à arbitrer.
- Notifications cibles : Changement de classe.
- Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Changer classe même année, refuser autre école/année, historique et droits cohérents. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

### 17. PED-CUR-01 — Référentiels par pays

- Module : PED-CUR ; statut TS : planned ; historique : NOT_IMPLEMENTED ; route : aucune.
- Objectif métier : Référentiels par pays dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Absent ; **0 %** (UI 0/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code inspecté : aucune route déclarée ; programmes page mock ; pas référentiel national dédié identifié. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : subjects, classes (fondations seulement). Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction pédagogique ; enseignant matière/classe assignée selon droit. Interrupteurs directs : 'M03' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Référentiels versionnés pays/cycle/niveau, import Massar configurable, validation locale.
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; classes, matières et évaluations.
- Pièces jointes : aucune obligation identifiée, à arbitrer.
- Notifications cibles : Publication référentiel.
- Web : parcours non démontré ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Importer référentiel, versionner et isoler école. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

### 18. PED-CUR-02 — Matières et coefficients

- Module : PED-CUR ; statut TS : implemented ; historique : CODE_VERIFIED ; route : /school/academics/subjects.
- Objectif métier : Matières et coefficients dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Partiel ; **66 %** (UI 17/20, logique 18/30, persistance 22/25, autorisation 9/15, recette 0/10).
- Code inspecté : academics/subjects/page.tsx createSubject et liste FR/AR/EN, coefficient global ; workspace/actions.ts CRUD adjacent. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : subjects, class_subject_coefficients, class_subjects ; v1_create_subject ; RLS 312–321. Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction pédagogique ; enseignant matière/classe assignée selon droit. Interrupteurs directs : 'M03' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Coefficient par classe non raccordé, validation serveur nombre positif, édition dédiée et cohérence notes/bulletins.
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; classes, matières et évaluations.
- Pièces jointes : aucune obligation identifiée, à arbitrer.
- Notifications cibles : Modification coefficient.
- Web : parcours partiel ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Créer matière, coefficient classe distinct, vérifier calcul et isolation. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

### 19. PED-CUR-03 — Progressions pédagogiques

- Module : PED-CUR ; statut TS : partial ; historique : PARTIAL ; route : /school/academics/programs.
- Objectif métier : Progressions pédagogiques dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Maquette ; **18 %** (UI 15/20, logique 3/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code inspecté : academics/programs/page.tsx mockProgressions, filtres React. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : subjects/classes génériques ; aucune table progression dédiée recensée. Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction pédagogique ; enseignant matière/classe assignée selon droit. Interrupteurs directs : 'M03' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Persistance progression par année/classe/matière, séquences, dates, avancement, droits enseignant.
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; classes, matières et évaluations.
- Pièces jointes : aucune obligation identifiée, à arbitrer.
- Notifications cibles : Échéance progression.
- Web : données fictives ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Créer progression, recharger, enseignant hors classe refusé. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

### 20. PED-CUR-04 — Objectifs d'apprentissage

- Module : PED-CUR ; statut TS : partial ; historique : PARTIAL ; route : /school/academics/programs.
- Objectif métier : Objectifs d'apprentissage dans le contexte école/année autorisé, sans mélanger dossier permanent et inscription annuelle.
- État réel : Maquette ; **18 %** (UI 15/20, logique 3/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code inspecté : academics/programs/page.tsx mockObjectives, filtres React. Chemins pages/actions relatifs à apps/web/src/app/school/ ; migrations dans supabase/migrations/.
- Tables/RPC : subjects, competency_assessments génériques ; aucune table objectifs dédiée recensée. Métadonnées REF003/004, corps SQL Git lorsque cité ; pas de preuve d'exécution live.
- Rôles cibles : owner/direction pédagogique ; enseignant matière/classe assignée selon droit. Interrupteurs directs : 'M03' ; dépendances M01/M02 selon catalogue ; vérifier module et RLS serveur.
- Manques et tâches : Objectifs versionnés, liens progression/évaluation, validation direction et suivi.
- Dépendances : contexte tenant, identité, année scolaire, permissions, audit ; classes, matières et évaluations.
- Pièces jointes : aucune obligation identifiée, à arbitrer.
- Notifications cibles : Publication objectif.
- Web : données fictives ; Android/iOS : aucun parcours dédié de gestion vérifié.
- Recette cible : Créer objectif, associer évaluation, recharger et vérifier droits. Non exécutée.
- LOTS : 06,07 ; 02,03,14,16 transversaux ; 09/10/15 selon exposition portail/mobile.

## Écarts et risques du bloc 1

P0 — double modèle inscriptions : actions et RPC sms_convert_admission écrivent enrollments ; student_enrollments existe avec FK composites et enrolled_on, contre enrolled_at dans enrollments ; students.class_id constitue un troisième pointeur. Ne pas fusionner sans cartographie lecteurs/écrivains et réconciliation des données. Trigger sms_guard_enrollment_scope présent dans migration Git, fonction recensée DEV ; attachement live non vérifié.

P0 — conversion admission : SQL Git durci SECDEF avec search_path vide, contrôle auth/rôle/M02, verrou FOR UPDATE, retry, contrôle classe/année, révocation anon. INSERT student_guardians omet relationship et is_financial_responsible NOT NULL ; enrollments omet enrolled_at NOT NULL. REF003 ne recense pas les defaults : risque conditionnel, pas erreur confirmée. Vérifier defaults/triggers et rollback. Nouveau guardian systématique même si élève existant ; rapprochement et identité Auth non démontrés.

P0 — familles : guardians/student_guardians et guardian_relationships + students.parent_user_id coexistent. Vérifier convergence des liens et droits parent, révocation et isolation. Aucune preuve de doublons de lignes.

P1 — route rollover absente, year-transition ne fait que préparer/clôturer année ; pas réinscription ni promotion complète. P1 — documents checklist sans upload ni édition démontrée, consentements absents, programmes mock. P1 — capacité classe et coefficient numérique validés surtout HTML, contrôle serveur/DB à vérifier ; erreurs SELECT classes/subjects ignorées. P1 — subjects.coefficient global vs class_subject_coefficients : raccordement calcul à vérifier. Les champs principaux des INSERT students/classes/subjects/admissions correspondent aux colonnes REF003 ; ne pas inventer incompatibilité de nom. Champs legacy doublés à harmoniser. P1 — transitions admission autorisent tout statut listé hors converted, pas matrice serveur explicite ; contrôle de capacité et notification non démontrés.

## Bloc 2/3 — Sous-modules 21 à 40

En attente.

## Bloc 3/3 — Sous-modules 41 à 60

En attente.
