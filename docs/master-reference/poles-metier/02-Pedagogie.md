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

Baseline identique au bloc 1. Comparaison avec inventaires DEV REF003/004, sans nouvelle connexion ni test. Scores estimés ; recette 0/10.

| N° | ID | Libellé | État | Score |
|---:|---|---|---|---:|
| 21 | PED-TIM-01 | Créneaux et calendriers | Partiel | 61 % |
| 22 | PED-TIM-02 | Salles et ressources | Partiel | 39 % |
| 23 | PED-TIM-03 | Disponibilités enseignants | Absent | 0 % |
| 24 | PED-TIM-04 | Génération sans conflits | Partiel | 20 % |
| 25 | PED-TIM-05 | Remplacements ponctuels | Absent | 0 % |
| 26 | PED-ATT-01 | Appel enseignant | Partiel | 69 % |
| 27 | PED-ATT-02 | Absences et retards | Partiel | 72 % |
| 28 | PED-ATT-03 | Justificatifs parents | Partiel | 60 % |
| 29 | PED-ATT-04 | Alertes et suivi | Partiel | 28 % |
| 30 | PED-HOM-01 | Leçons du jour | Partiel | 22 % |
| 31 | PED-HOM-02 | Devoirs et échéances | Partiel | 63 % |
| 32 | PED-HOM-03 | Pièces jointes | Partiel | 9 % |
| 33 | PED-HOM-04 | Suivi des rendus | Partiel | 19 % |
| 34 | PED-GRD-01 | Évaluations chiffrées | Partiel | 55 % |
| 35 | PED-GRD-02 | Coefficients et moyennes | Partiel | 38 % |
| 36 | PED-GRD-03 | Appréciations | Partiel | 49 % |
| 37 | PED-GRD-04 | Validation des résultats | Partiel | 26 % |
| 38 | PED-GRD-05 | Publication et PDF | Partiel | 20 % |
| 39 | PED-CMP-01 | Référentiel de compétences | Partiel | 22 % |
| 40 | PED-CMP-02 | Grilles d'évaluation | Partiel | 50 % |

Moyenne : 36.10 %.

### 21. PED-TIM-01 — Créneaux et calendriers

- Statut TS : implemented ; route : /school/academics/timetable ; état réel : Partiel.
- Objectif : Créneaux et calendriers, dans le périmètre école/année/classe autorisé.
- Score : **61 %** (UI 16/20, logique 17/30, persistance 20/25, autorisation 8/15, recette 0/10).
- Code : academics/timetable/page.tsx ; academics/actions.ts create/update/deleteTimetableSlot (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : timetable_slots, classes, academic_years. Politiques REF004 associées par nom de table : 1, 2, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 329, 330, 331, 332, 333, 334, 335, 336, 337, 338 ; pas de preuve d'autorisation effective.
- Rôles cibles : direction/planificateur habilité ; enseignant et famille lecture de leur périmètre. Interrupteur M03 ; dépendances catalogue à respecter.
- Écarts et travaux : Liste et classes filtrées école seulement, enseignant imposé user.id, édition UI non démontrée, suppression sans filtre année ni contrôle ligne.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; enseignants et salles.
- Pièces jointes : pas de besoin obligatoire établi.
- Notifications cibles : changement de planning ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Créer créneau N, vérifier absence en N+1, modifier et supprimer avec droits. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

### 22. PED-TIM-02 — Salles et ressources

- Statut TS : implemented ; route : /school/academics/timetable ; état réel : Partiel.
- Objectif : Salles et ressources, dans le périmètre école/année/classe autorisé.
- Score : **39 %** (UI 10/20, logique 8/30, persistance 15/25, autorisation 6/15, recette 0/10).
- Code : timetable/page.tsx sélection salle existante (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : rooms, timetable_slots.room_id. Politiques REF004 associées par nom de table : 210, 211, 212, 213, 214, 215, 216, 217, 218, 219 ; pas de preuve d'autorisation effective.
- Rôles cibles : direction/planificateur habilité ; enseignant et famille lecture de leur périmètre. Interrupteur M03 ; dépendances catalogue à respecter.
- Écarts et travaux : Pas gestion ressources dédiée démontrée, capacité et disponibilité non contrôlées dans action.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; enseignants et salles.
- Pièces jointes : pas de besoin obligatoire établi.
- Notifications cibles : changement de planning ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Réserver salle, refuser conflit et salle autre école. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

### 23. PED-TIM-03 — Disponibilités enseignants

- Statut TS : partial ; route : /school/academics/timetable ; état réel : Absent.
- Objectif : Disponibilités enseignants, dans le périmètre école/année/classe autorisé.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : timetable/page.tsx enseignant caché user.id ; aucune disponibilité saisie (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : teachers, timetable_slots (fondations). Politiques REF004 associées par nom de table : 322, 323, 324, 325, 326, 327, 328, 329, 330, 331, 332, 333, 334, 335, 336, 337, 338 ; pas de preuve d'autorisation effective.
- Rôles cibles : direction/planificateur habilité ; enseignant et famille lecture de leur périmètre. Interrupteur M03 ; dépendances catalogue à respecter.
- Écarts et travaux : Référentiel disponibilités, exceptions, sélection enseignant et affectations.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; enseignants et salles.
- Pièces jointes : pas de besoin obligatoire établi.
- Notifications cibles : changement de planning ; livraison non vérifiée.
- Web : parcours non démontré ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Déclarer indisponibilité puis refuser créneau. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

### 24. PED-TIM-04 — Génération sans conflits

- Statut TS : implemented ; route : /school/academics/timetable ; état réel : Partiel.
- Objectif : Génération sans conflits, dans le périmètre école/année/classe autorisé.
- Score : **20 %** (UI 3/20, logique 5/30, persistance 8/25, autorisation 4/15, recette 0/10).
- Code : createTimetableSlot INSERT direct, validation format heure (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : timetable_slots ; contraintes de chevauchement non établies par inventaire. Politiques REF004 associées par nom de table : 329, 330, 331, 332, 333, 334, 335, 336, 337, 338 ; pas de preuve d'autorisation effective.
- Rôles cibles : direction/planificateur habilité ; enseignant et famille lecture de leur périmètre. Interrupteur M03 ; dépendances catalogue à respecter.
- Écarts et travaux : Aucun générateur ni contrôle chevauchement dans action ; vérifier contraintes/triggers, concurrence, début avant fin.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; enseignants et salles.
- Pièces jointes : pas de besoin obligatoire établi.
- Notifications cibles : changement de planning ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Générer planning et refuser conflits classe/salle/enseignant concurrents. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

### 25. PED-TIM-05 — Remplacements ponctuels

- Statut TS : planned ; route : aucune ; état réel : Absent.
- Objectif : Remplacements ponctuels, dans le périmètre école/année/classe autorisé.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : aucune route catalogue ni action remplacement identifiée (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : timetable_slots (fondation). Politiques REF004 associées par nom de table : 329, 330, 331, 332, 333, 334, 335, 336, 337, 338 ; pas de preuve d'autorisation effective.
- Rôles cibles : direction/planificateur habilité ; enseignant et famille lecture de leur périmètre. Interrupteur M03 ; dépendances catalogue à respecter.
- Écarts et travaux : Remplacement daté, droits temporaires, historique, notification.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; enseignants et salles.
- Pièces jointes : pas de besoin obligatoire établi.
- Notifications cibles : changement de planning ; livraison non vérifiée.
- Web : parcours non démontré ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Remplacer enseignant une séance sans changer titulaire. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

### 26. PED-ATT-01 — Appel enseignant

- Statut TS : implemented ; route : /school/attendance ; état réel : Partiel.
- Objectif : Appel enseignant, dans le périmètre école/année/classe autorisé.
- Score : **69 %** (UI 17/20, logique 20/30, persistance 22/25, autorisation 10/15, recette 0/10).
- Code : attendance/page.tsx formulaire par élève ; attendance/actions.ts recordAttendance UPSERT (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : attendance_records, enrollments, timetable_slots. Politiques REF004 associées par nom de table : 33, 34, 35, 36, 37, 38, 39, 40, 98, 99, 100, 329, 330, 331, 332, 333, 334, 335, 336, 337, 338 ; pas de preuve d'autorisation effective.
- Rôles cibles : enseignant assigné, secrétariat/direction habilités ; parent lié pour justificatif. Interrupteur M04 ; dépendances catalogue à respecter.
- Écarts et travaux : Créneau nullable DB mais validation UUID rejette null ; liste issue enrollments, vérifier affectations et absence de faux succès.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; créneaux et liens familiaux.
- Pièces jointes : pas de besoin obligatoire établi.
- Notifications cibles : absence/retard et décision justificatif ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Appel séance, réédition, appel sans créneau selon règle, enseignant hors classe refusé. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

### 27. PED-ATT-02 — Absences et retards

- Statut TS : implemented ; route : /school/attendance ; état réel : Partiel.
- Objectif : Absences et retards, dans le périmètre école/année/classe autorisé.
- Score : **72 %** (UI 18/20, logique 22/30, persistance 22/25, autorisation 10/15, recette 0/10).
- Code : attendance/actions.ts statuts present/absent/late/excused, minutes, note, déduplication (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : attendance_records, attendance historique ; unique NULLS NOT DISTINCT. Politiques REF004 associées par nom de table : 17, 18, 19, 20, 21, 22, 23, 24, 33, 34, 35, 36, 37, 38, 39, 40 ; pas de preuve d'autorisation effective.
- Rôles cibles : enseignant assigné, secrétariat/direction habilités ; parent lié pour justificatif. Interrupteur M04 ; dépendances catalogue à respecter.
- Écarts et travaux : Contrôle cohérence date/créneau, minutes max, droits modification et journal ; double modèle présence à cartographier.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; créneaux et liens familiaux.
- Pièces jointes : pas de besoin obligatoire établi.
- Notifications cibles : absence/retard et décision justificatif ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Retard, absence, correction, relecture et refus hors école. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

### 28. PED-ATT-03 — Justificatifs parents

- Statut TS : implemented ; route : /school/attendance ; état réel : Partiel.
- Objectif : Justificatifs parents, dans le périmètre école/année/classe autorisé.
- Score : **60 %** (UI 10/20, logique 20/30, persistance 20/25, autorisation 10/15, recette 0/10).
- Code : attendance/actions.ts submitJustification et reviewJustification RPC ; migration 20261202181413 (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : attendance_justifications, attendance_records, sms_review_attendance_justification. Politiques REF004 associées par nom de table : 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40 ; pas de preuve d'autorisation effective.
- Rôles cibles : enseignant assigné, secrétariat/direction habilités ; parent lié pour justificatif. Interrupteur M04 ; dépendances catalogue à respecter.
- Écarts et travaux : Dépôt parent UI non vérifié, attachment_path texte sans upload démontré ; contrôle responsabilité/M04 dans RPC Git, accès Storage à tester.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; créneaux et liens familiaux.
- Pièces jointes : à prévoir avec Storage privé et contrôle entité.
- Notifications cibles : absence/retard et décision justificatif ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Parent soumet pour enfant, autre parent refusé, revue atomique et rollback. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

### 29. PED-ATT-04 — Alertes et suivi

- Statut TS : partial ; route : /school/attendance ; état réel : Partiel.
- Objectif : Alertes et suivi, dans le périmètre école/année/classe autorisé.
- Score : **28 %** (UI 5/20, logique 8/30, persistance 10/25, autorisation 5/15, recette 0/10).
- Code : attendance/page.tsx suivi et statuts ; RPC retard recensé REF003 (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : notifications_log, attendance_records, sms_notify_late (nom exact à vérifier dans inventaire). Politiques REF004 associées par nom de table : 33, 34, 35, 36, 37, 38, 39, 40, 184, 185, 186, 187, 188, 189, 190 ; pas de preuve d'autorisation effective.
- Rôles cibles : enseignant assigné, secrétariat/direction habilités ; parent lié pour justificatif. Interrupteur M04 ; dépendances catalogue à respecter.
- Écarts et travaux : Aucun déclenchement notification démontré dans recordAttendance ; seuils, anti-doublons, livraison et suivi.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; créneaux et liens familiaux.
- Pièces jointes : pas de besoin obligatoire établi.
- Notifications cibles : absence/retard et décision justificatif ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Retard déclenche une seule alerte au bon parent. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

### 30. PED-HOM-01 — Leçons du jour

- Statut TS : implemented ; route : /school/homework ; état réel : Partiel.
- Objectif : Leçons du jour, dans le périmètre école/année/classe autorisé.
- Score : **22 %** (UI 5/20, logique 5/30, persistance 8/25, autorisation 4/15, recette 0/10).
- Code : homework/page.tsx formulaire devoir générique (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : homework_assignments. Politiques REF004 associées par nom de table : 142, 143, 144, 145, 146 ; pas de preuve d'autorisation effective.
- Rôles cibles : enseignant assigné ; élève et parent liés. Interrupteur M03 ; dépendances catalogue à respecter.
- Écarts et travaux : Pas type leçon ni date pédagogique dédiée, distinction devoir/leçon à construire.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; affectations enseignant et portail.
- Pièces jointes : à prévoir avec Storage privé et contrôle entité.
- Notifications cibles : publication, échéance et correction ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Publier leçon du jour pour classe et consulter côté élève. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

### 31. PED-HOM-02 — Devoirs et échéances

- Statut TS : implemented ; route : /school/homework ; état réel : Partiel.
- Objectif : Devoirs et échéances, dans le périmètre école/année/classe autorisé.
- Score : **63 %** (UI 17/20, logique 18/30, persistance 20/25, autorisation 8/15, recette 0/10).
- Code : homework/page.tsx createHomework INSERT titre, consignes, échéance (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : homework_assignments. Politiques REF004 associées par nom de table : 142, 143, 144, 145, 146 ; pas de preuve d'autorisation effective.
- Rôles cibles : enseignant assigné ; élève et parent liés. Interrupteur M03 ; dépendances catalogue à respecter.
- Écarts et travaux : Pas année explicite dans table, classes non filtrées année, datetime-local sans fuseau explicite, validation serveur limitée.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; affectations enseignant et portail.
- Pièces jointes : à prévoir avec Storage privé et contrôle entité.
- Notifications cibles : publication, échéance et correction ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Créer devoir, vérifier échéance locale et accès classe. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

### 32. PED-HOM-03 — Pièces jointes

- Statut TS : partial ; route : /school/homework ; état réel : Partiel.
- Objectif : Pièces jointes, dans le périmètre école/année/classe autorisé.
- Score : **9 %** (UI 0/20, logique 2/30, persistance 5/25, autorisation 2/15, recette 0/10).
- Code : homework/page.tsx aucun champ fichier ; homework_submissions.attachment_path (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : homework_submissions, school_documents. Politiques REF004 associées par nom de table : 147, 148, 249, 250, 251 ; pas de preuve d'autorisation effective.
- Rôles cibles : enseignant assigné ; élève et parent liés. Interrupteur M03 ; dépendances catalogue à respecter.
- Écarts et travaux : Pas upload devoir ni rendu démontré, Storage privé, MIME/taille, liens signés et révocation.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; affectations enseignant et portail.
- Pièces jointes : à prévoir avec Storage privé et contrôle entité.
- Notifications cibles : publication, échéance et correction ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Téléverser devoir/rendu et refuser lecture hors classe. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

### 33. PED-HOM-04 — Suivi des rendus

- Statut TS : implemented ; route : /school/homework ; état réel : Partiel.
- Objectif : Suivi des rendus, dans le périmètre école/année/classe autorisé.
- Score : **19 %** (UI 0/20, logique 3/30, persistance 12/25, autorisation 4/15, recette 0/10).
- Code : homework/page.tsx ne lit pas homework_submissions (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : homework_submissions unique assignment_id/student_id, teacher_feedback/status. Politiques REF004 associées par nom de table : 147, 148 ; pas de preuve d'autorisation effective.
- Rôles cibles : enseignant assigné ; élève et parent liés. Interrupteur M03 ; dépendances catalogue à respecter.
- Écarts et travaux : Parcours remise, correction, suivi, retards et retour enseignant non démontrés.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; affectations enseignant et portail.
- Pièces jointes : à prévoir avec Storage privé et contrôle entité.
- Notifications cibles : publication, échéance et correction ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Remettre, corriger, relire, refuser autre élève. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

### 34. PED-GRD-01 — Évaluations chiffrées

- Statut TS : implemented ; route : /school/grades ; état réel : Partiel.
- Objectif : Évaluations chiffrées, dans le périmètre école/année/classe autorisé.
- Score : **55 %** (UI 15/20, logique 15/30, persistance 17/25, autorisation 8/15, recette 0/10).
- Code : academics/evaluations/page.tsx ; academics/actions.ts createEvaluation/createGradeEntry ; grades/page.tsx (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : evaluations, grade_entries, grades historique. Politiques REF004 associées par nom de table : 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137 ; pas de preuve d'autorisation effective.
- Rôles cibles : enseignant assigné ; direction habilitée au visa ; famille après publication. Interrupteur M03 ; dépendances catalogue à respecter.
- Écarts et travaux : Route redirect /school/grades/evaluations absente ; checkbox true vs on ; max_score absent formulaire et chaîne vide coercée 0 ; vérifier type obligatoire/default ; sélection élèves école entière.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; évaluations verrouillées et coefficients.
- Pièces jointes : pas de besoin obligatoire établi.
- Notifications cibles : publication après visa ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Créer évaluation formative et chiffrée, saisir note, refuser hors classe. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

### 35. PED-GRD-02 — Coefficients et moyennes

- Statut TS : implemented ; route : /school/grades ; état réel : Partiel.
- Objectif : Coefficients et moyennes, dans le périmètre école/année/classe autorisé.
- Score : **38 %** (UI 8/20, logique 13/30, persistance 12/25, autorisation 5/15, recette 0/10).
- Code : grades/actions.ts computeSubjectAverage/computeGeneralAverage/computeClassRankings (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : class_subject_coefficients, evaluations, grade_entries, report_card_snapshots. Politiques REF004 associées par nom de table : 74, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 126, 127, 128, 129, 130, 131, 132, 205, 206, 207 ; pas de preuve d'autorisation effective.
- Rôles cibles : enseignant assigné ; direction habilitée au visa ; famille après publication. Interrupteur M03 ; dépendances catalogue à respecter.
- Écarts et travaux : Boucle par évaluation au lieu de matière, coefficient répété, pondération à vérifier ; rang N+1 requêtes, inscriptions sans filtre année/école ; INSERT snapshot incompatible.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; évaluations verrouillées et coefficients.
- Pièces jointes : pas de besoin obligatoire établi.
- Notifications cibles : publication après visa ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Deux évaluations matière A et une B, coefficients distincts, absences, ex aequo, résultat attendu. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

### 36. PED-GRD-03 — Appréciations

- Statut TS : implemented ; route : /school/grades ; état réel : Partiel.
- Objectif : Appréciations, dans le périmètre école/année/classe autorisé.
- Score : **49 %** (UI 12/20, logique 12/30, persistance 18/25, autorisation 7/15, recette 0/10).
- Code : grades/page.tsx champ comment ; createGradeEntry (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : grade_entries.comment. Politiques REF004 associées par nom de table : non identifiées dans cette fiche ; pas de preuve d'autorisation effective.
- Rôles cibles : enseignant assigné ; direction habilitée au visa ; famille après publication. Interrupteur M03 ; dépendances catalogue à respecter.
- Écarts et travaux : Appréciation bulletin distincte non démontrée, validation longueur et visibilité famille à définir.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; évaluations verrouillées et coefficients.
- Pièces jointes : pas de besoin obligatoire établi.
- Notifications cibles : publication après visa ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Saisir appréciation, modifier selon droit, vérifier visibilité après publication. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

### 37. PED-GRD-04 — Validation des résultats

- Statut TS : implemented ; route : /school/grades/bulletins ; état réel : Partiel.
- Objectif : Validation des résultats, dans le périmètre école/année/classe autorisé.
- Score : **26 %** (UI 8/20, logique 8/30, persistance 5/25, autorisation 5/15, recette 0/10).
- Code : grades/actions.ts generateReportCard ; academics/actions.ts lockEvaluation (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : report_card_snapshots, evaluations. Politiques REF004 associées par nom de table : 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 205, 206, 207 ; pas de preuve d'autorisation effective.
- Rôles cibles : enseignant assigné ; direction habilitée au visa ; famille après publication. Interrupteur M03 ; dépendances catalogue à respecter.
- Écarts et travaux : Visa et publication confondus à génération ; champs visa incompatibles, route bulletins absente, workflow validation séparé manquant.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; évaluations verrouillées et coefficients.
- Pièces jointes : pas de besoin obligatoire établi.
- Notifications cibles : publication après visa ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Brouillon, visa par rôle habilité, refus modification après visa. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

### 38. PED-GRD-05 — Publication et PDF

- Statut TS : implemented ; route : /school/grades/bulletins ; état réel : Partiel.
- Objectif : Publication et PDF, dans le périmètre école/année/classe autorisé.
- Score : **20 %** (UI 8/20, logique 5/30, persistance 3/25, autorisation 4/15, recette 0/10).
- Code : grades/page.tsx bouton publication ; grades/actions.ts publishReportCard/bulkGenerateReportCards (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : report_card_snapshots. Politiques REF004 associées par nom de table : 205, 206, 207 ; pas de preuve d'autorisation effective.
- Rôles cibles : enseignant assigné ; direction habilitée au visa ; famille après publication. Interrupteur M03 ; dépendances catalogue à respecter.
- Écarts et travaux : published_at absent ; formulaire snapshot_id vs action id ; bulk incrémente succès sans génération ; PDF non démontré.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; évaluations verrouillées et coefficients.
- Pièces jointes : pas de besoin obligatoire établi.
- Notifications cibles : publication après visa ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Publier snapshot signé, générer PDF, vérifier parent et refus faux succès. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

### 39. PED-CMP-01 — Référentiel de compétences

- Statut TS : partial ; route : /school/academics/competencies ; état réel : Partiel.
- Objectif : Référentiel de compétences, dans le périmètre école/année/classe autorisé.
- Score : **22 %** (UI 5/20, logique 5/30, persistance 8/25, autorisation 4/15, recette 0/10).
- Code : academics/competencies/page.tsx addCompetency libellé libre (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : competency_assessments. Politiques REF004 associées par nom de table : 90, 91 ; pas de preuve d'autorisation effective.
- Rôles cibles : enseignant assigné ; direction pédagogique. Interrupteur M03 ; dépendances catalogue à respecter.
- Écarts et travaux : Pas référentiel versionné, année absente, rattachement niveau/classe à construire.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; référentiel pédagogique.
- Pièces jointes : pas de besoin obligatoire établi.
- Notifications cibles : résultat publié ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Créer référentiel, sélectionner compétence et conserver version. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

### 40. PED-CMP-02 — Grilles d'évaluation

- Statut TS : partial ; route : /school/academics/competencies ; état réel : Partiel.
- Objectif : Grilles d'évaluation, dans le périmètre école/année/classe autorisé.
- Score : **50 %** (UI 14/20, logique 12/30, persistance 17/25, autorisation 7/15, recette 0/10).
- Code : academics/competencies/page.tsx formulaire élève/matière/trimestre/niveau, INSERT (chemins relatifs apps/web/src/app/school/).
- Tables/RPC : competency_assessments. Politiques REF004 associées par nom de table : 90, 91 ; pas de preuve d'autorisation effective.
- Rôles cibles : enseignant assigné ; direction pédagogique. Interrupteur M03 ; dépendances catalogue à respecter.
- Écarts et travaux : Pas grille multi-critères, année absente, validation serveur limitée, pas édition ni agrégation démontrées.
- Dépendances : contexte école/année, inscriptions, classes, matières, identité, RLS, audit ; référentiel pédagogique.
- Pièces jointes : pas de besoin obligatoire établi.
- Notifications cibles : résultat publié ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Évaluer grille, recharger, refuser élève hors périmètre. Non exécutée.
- LOTS 07, 02, 03, 14, 16 ; 09/10/15 pour portails/mobile.

## Écarts prioritaires du bloc 2

P0 — incompatibilité directe report_card_snapshots : generateReportCard utilise is_latest (lecture et UPDATE), average_score, rank, content_hash, visa_by_user_id, visa_at, published_at (INSERT), absents du schéma REF003. Colonnes recensées : general_average, class_rank, payload_hash, visa_signed_by, visa_signed_at, is_published_to_family. Ne pas assimiler timestamp de publication à booléen sans règle métier. Génération/publication non compatibles avec ce snapshot. publishReportCard lit id alors que formulaire envoie snapshot_id. Route /school/grades/bulletins absente du tree. bulkGenerateReportCards incrémente success sans appel de génération. Séparer brouillon/visa/publication, transaction versionnée et contrôle ligne affectée. PDF non démontré.

P0 — calcul bulletin : boucle par évaluation, pas par matière, coefficient matière répété ; vérifier pondération et regroupement avec jeux de référence. Requêtes inscriptions/classe et coefficients sans filtre école/année explicite ; RLS et intégrité à tester.

P0 — recordAttendance valide timetable_slot_id même null alors que colonne nullable et UI conditionnelle. Définir appel journalier vs séance. Contrôler appartenance élève/classe/date et rôle. RPC revue justificatif durci dans Git, pas de test live.

P1 — createEvaluation lit max_score absent du formulaire (chaîne vide coercée en 0, positive échoue), checkbox value true mais action compare on ; redirect /school/grades/evaluations absent. Colonne type NOT NULL omise : default à vérifier. Absence max_score confirmée dans page.

P1 — planning : listes école sans année, teacher_user_id caché user.id, pas générateur démontré ; vérifier contraintes de conflits, droits et capacité. Devoirs et compétences sans academic_year_id dans schéma ; année dérivable via classe pour devoirs, pas explicite pour compétences. Pas upload ni suivi des rendus dans page devoirs. Écarts documentés, aucune correction.

### Complément de vérification statique du bloc 2

- P0 — portail enseignant : apps/web/src/app/portal/teacher/actions.ts recordAttendance écrit minutes_late au lieu de late_minutes et utilise onConflict student_id,attendance_date au lieu de student_id,attendance_date,timetable_slot_id (unique NULLS NOT DISTINCT recensé). Page enseignant attendance liste les créneaux sans formulaire. Unifier les actions.
- P0 — portail parent : portal/parent/actions.ts submitAbsenceJustification écrit attendance_id et review_status au lieu de attendance_record_id et status. L'action école utilise les colonnes correctes. Vérifier lien parent et raccordement formulaire.
- P0 — devoirs : portal/teacher/actions.ts createHomework écrit academic_year_id et is_published non recensés ; gradeHomework filtre homework_id et écrit graded_by/graded_at non recensés ; portal/student/actions.ts submitHomework écrit homework_id et utilise cette clé de conflit au lieu de assignment_id. Vérifier status obligatoire/default. Page enseignant sans correction ; page élève sans upload et filtre devoirs par école seulement (RLS à tester).
- P0 — calcul : packages/domain/src/academics.ts attend studentId/evaluationId/specialStatus/maxScore/isFormative (camelCase) ; school/grades/actions.ts transmet directement les lignes SQL snake_case. Sans mapping, calcul incorrect ou vide. Après mapping, regrouper par matière avant moyenne pondérée : notes 10 et 20 poids 1 et 3 donnent 17,5, pas 15. Hash FNV-1a non cryptographique ; replacer JSON.stringify limité aux clés racine peut omettre les clés imbriquées ; generatedAt varie. Ne pas utiliser comme preuve cryptographique de visa.
- P1 — academics/actions.ts updateEvaluation et lockEvaluation écrivent updated_at absent du snapshot ; createGradeEntry transmet comment null alors que Zod accepte string optionnelle, pas null. Routes /school/grades/entries et /school/grades/evaluations absentes. Vérifier note zéro, barème et statut.
- P1 — migration 20261202130000_attendance_late_notifications.sql crée un trigger journalisant le passage à late ; attachement live et livraison SMS/push non vérifiés.
- P1 — complément bloc 1 : helper prepareYearRollover existe dans packages/domain/src/academics.ts mais raccordement non démontré ; classId null pour transferred/withdrawn serait incompatible avec class_id NOT NULL des deux tables annuelles si persisté tel quel. Les fiches du bloc 1 restent inchangées.

Ces écarts sont établis par comparaison statique Git/snapshot REF003, sans nouvelle connexion DEV ni preuve HTTP. Scores des fiches conservés. LOTS 02,03,07,09,10,11,13,14,15,16 selon périmètre.

## Bloc 3/3 — Sous-modules 41 à 60

Baseline et grille identiques aux blocs précédents. Sources ciblées : apps/web/src/app/school/academics/{competencies,exams}/page.tsx, school/discipline/page.tsx, school/homework/page.tsx, portal/student/{page,actions}.tsx/ts, portal/teacher/homework/page.tsx et portal/teacher/actions.ts ; inventaires REF003/004. Aucun test ni nouvelle connexion DEV.

| N° | ID | Libellé | État | Score |
|---:|---|---|---|---:|
| 41 | PED-CMP-03 | Progression individuelle | Partiel | 36 % |
| 42 | PED-CMP-04 | Bilans sans notes | Partiel | 20 % |
| 43 | PED-EXM-01 | Calendrier des épreuves | Maquette | 16 % |
| 44 | PED-EXM-02 | Convocations | Maquette | 14 % |
| 45 | PED-EXM-03 | Placement en salle | Maquette | 15 % |
| 46 | PED-EXM-04 | Anonymat des copies | Maquette | 10 % |
| 47 | PED-EXM-05 | Résultats et procès-verbaux | Maquette | 12 % |
| 48 | PED-LMS-01 | Ressources et vidéos | Absent | 0 % |
| 49 | PED-LMS-02 | Quiz et exercices | Partiel | 24 % |
| 50 | PED-LMS-03 | Dépôt de travaux | Partiel | 30 % |
| 51 | PED-LMS-04 | Correction et feedback | Partiel | 17 % |
| 52 | PED-LMS-05 | Suivi d'apprentissage | Partiel | 17 % |
| 53 | PED-DIS-01 | Incidents et avertissements | Partiel | 59 % |
| 54 | PED-DIS-02 | Sanctions et recours | Partiel | 33 % |
| 55 | PED-DIS-03 | Récompenses et distinctions | Partiel | 36 % |
| 56 | PED-DIS-04 | Suivi éducatif | Partiel | 20 % |
| 57 | PED-ORI-01 | Entretiens et conseils | Absent | 0 % |
| 58 | PED-ORI-02 | Parcours d'orientation | Absent | 0 % |
| 59 | PED-ORI-03 | Accompagnement individualisé | Absent | 0 % |
| 60 | PED-ORI-04 | Suivi des décisions | Absent | 0 % |

Moyenne bloc : 17.95 %. Aucun PASS E2E.

### 41. PED-CMP-03 — Progression individuelle

- Module : PED-CMP ; statut TS : partial ; route : /school/academics/competencies ; état réel : Partiel.
- Historique :  /  PED  /  PED-CMP  /  PED-CMP-03  /  Progression individuelle  /  partial  /  Oui  /  Partielle  /  Partielle  /  Partielle  /  Non  /  PARTIAL  /  ; non assimilé à preuve actuelle.
- Objectif : Progression individuelle, dans le périmètre école/année/classe et acteur autorisés.
- Score : **36 %** (UI 9/20, logique 7/30, persistance 15/25, autorisation 5/15, recette 0/10).
- Code : academics/competencies/page.tsx : liste chronologique réelle mais rendu sans nom élève/matière. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : competency_assessments. Politiques REF004 associées aux tables citées : 90, 91 ; aucune preuve d'autorisation effective.
- Rôles cibles : enseignant assigné ; direction pédagogique ; famille bilan publié. Interrupteur M03 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Historique par élève/matière/année, référentiel stable, comparaison périodes et visualisation.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; référentiel compétences et évaluations.
- Pièces jointes : besoin à arbitrer, aucun upload obligatoire démontré.
- Notifications cibles : bilan publié ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Deux périodes du même élève, progression correcte et refus hors périmètre. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.

### 42. PED-CMP-04 — Bilans sans notes

- Module : PED-CMP ; statut TS : partial ; route : /school/academics/competencies ; état réel : Partiel.
- Historique :  /  PED  /  PED-CMP  /  PED-CMP-04  /  Bilans sans notes  /  partial  /  Oui  /  Partielle  /  Partielle  /  Partielle  /  Non  /  PARTIAL  /  ; non assimilé à preuve actuelle.
- Objectif : Bilans sans notes, dans le périmètre école/année/classe et acteur autorisés.
- Score : **20 %** (UI 5/20, logique 3/30, persistance 8/25, autorisation 4/15, recette 0/10).
- Code : academics/competencies/page.tsx : niveaux qualitatifs et liste, pas bilan agrégé. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : competency_assessments. Politiques REF004 associées aux tables citées : 90, 91 ; aucune preuve d'autorisation effective.
- Rôles cibles : enseignant assigné ; direction pédagogique ; famille bilan publié. Interrupteur M03 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Bilan qualitatif versionné, validation, publication et PDF.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; référentiel compétences et évaluations.
- Pièces jointes : documents privés selon besoin métier, validation type/taille et accès signé ; non démontré.
- Notifications cibles : bilan publié ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Générer bilan sans notes, valider puis publier à famille autorisée. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.

### 43. PED-EXM-01 — Calendrier des épreuves

- Module : PED-EXM ; statut TS : partial ; route : /school/academics/exams ; état réel : Maquette.
- Historique :  /  PED  /  PED-EXM  /  PED-EXM-01  /  Calendrier des épreuves  /  partial  /  Non  /  Partielle  /  Partielle  /  Partielle  /  Non  /  PARTIAL  /  ; non assimilé à preuve actuelle.
- Objectif : Calendrier des épreuves, dans le périmètre école/année/classe et acteur autorisés.
- Score : **16 %** (UI 16/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : academics/exams/page.tsx : mockExams (6), filtres locaux, bouton Nouvelle épreuve sans action. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : aucune table examen dédiée recensée ; evaluations, rooms, timetable_slots fondations. Politiques REF004 associées aux tables citées : 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 329, 330, 331, 332, 333, 334, 335, 336, 337, 338 ; aucune preuve d'autorisation effective.
- Rôles cibles : responsable examens habilité ; surveillant/correcteur périmètre attribué ; direction validation ; famille propre convocation/résultat. Interrupteur M03 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Sessions, épreuves, calendrier, surveillance, conflits, année et tenant.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; salles, planning, évaluations et documents.
- Pièces jointes : besoin à arbitrer, aucun upload obligatoire démontré.
- Notifications cibles : convocation/changement/résultat publié ; livraison non vérifiée.
- Web : maquette à données fictives ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Créer épreuve, recharger, refuser conflit et école étrangère. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.

### 44. PED-EXM-02 — Convocations

- Module : PED-EXM ; statut TS : planned ; route : aucune ; état réel : Maquette.
- Historique :  /  PED  /  PED-EXM  /  PED-EXM-02  /  Convocations  /  planned  /  Non  /  Non  /  Non  /  Non  /  Non  /  NOT_IMPLEMENTED  /  ; non assimilé à preuve actuelle.
- Objectif : Convocations, dans le périmètre école/année/classe et acteur autorisés.
- Score : **14 %** (UI 14/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : academics/exams/page.tsx : mockSummons (5), filtre et bouton Générer sans action. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : aucune table convocation examen dédiée ; students, enrollments, school_documents fondations. Politiques REF004 associées aux tables citées : 98, 99, 100, 249, 250, 251, 300, 301, 302, 303, 304, 305, 306, 307, 308, 309, 310, 311 ; aucune preuve d'autorisation effective.
- Rôles cibles : responsable examens habilité ; surveillant/correcteur périmètre attribué ; direction validation ; famille propre convocation/résultat. Interrupteur M03 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Génération nominative, PDF privé, envoi et statut réel.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; salles, planning, évaluations et documents.
- Pièces jointes : documents privés selon besoin métier, validation type/taille et accès signé ; non démontré.
- Notifications cibles : convocation/changement/résultat publié ; livraison non vérifiée.
- Web : maquette à données fictives ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Générer convocations des inscrits, télécharger propre document. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.

### 45. PED-EXM-03 — Placement en salle

- Module : PED-EXM ; statut TS : planned ; route : aucune ; état réel : Maquette.
- Historique :  /  PED  /  PED-EXM  /  PED-EXM-03  /  Placement en salle  /  planned  /  Non  /  Non  /  Non  /  Non  /  Non  /  NOT_IMPLEMENTED  /  ; non assimilé à preuve actuelle.
- Objectif : Placement en salle, dans le périmètre école/année/classe et acteur autorisés.
- Score : **15 %** (UI 15/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : academics/exams/page.tsx : mockSeating (5), taux calculé sur données fictives. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : rooms, enrollments fondations ; aucune affectation examen dédiée. Politiques REF004 associées aux tables citées : 98, 99, 100, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219 ; aucune preuve d'autorisation effective.
- Rôles cibles : responsable examens habilité ; surveillant/correcteur périmètre attribué ; direction validation ; famille propre convocation/résultat. Interrupteur M03 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Allocation atomique, capacité, place unique, accessibilité et publication.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; salles, planning, évaluations et documents.
- Pièces jointes : besoin à arbitrer, aucun upload obligatoire démontré.
- Notifications cibles : convocation/changement/résultat publié ; livraison non vérifiée.
- Web : maquette à données fictives ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Capacité insuffisante refusée, aucune place double. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.

### 46. PED-EXM-04 — Anonymat des copies

- Module : PED-EXM ; statut TS : planned ; route : aucune ; état réel : Maquette.
- Historique :  /  PED  /  PED-EXM  /  PED-EXM-04  /  Anonymat des copies  /  planned  /  Non  /  Non  /  Non  /  Non  /  Non  /  NOT_IMPLEMENTED  /  ; non assimilé à preuve actuelle.
- Objectif : Anonymat des copies, dans le périmètre école/année/classe et acteur autorisés.
- Score : **10 %** (UI 10/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : academics/exams/page.tsx : étapes textuelles et boutons sans action. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : aucun registre anonymat dédié recensé. Politiques REF004 associées aux tables citées : aucune dédiée identifiée ; aucune preuve d'autorisation effective.
- Rôles cibles : responsable examens habilité ; surveillant/correcteur périmètre attribué ; direction validation ; famille propre convocation/résultat. Interrupteur M03 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Codes uniques opaques, registre séparé, correcteur sans identité, levée auditée.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; salles, planning, évaluations et documents.
- Pièces jointes : documents privés selon besoin métier, validation type/taille et accès signé ; non démontré.
- Notifications cibles : convocation/changement/résultat publié ; livraison non vérifiée.
- Web : maquette à données fictives ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Correcteur ne peut identifier élève, levée réservée et journalisée. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.

### 47. PED-EXM-05 — Résultats et procès-verbaux

- Module : PED-EXM ; statut TS : planned ; route : aucune ; état réel : Maquette.
- Historique :  /  PED  /  PED-EXM  /  PED-EXM-05  /  Résultats et procès-verbaux  /  planned  /  Non  /  Non  /  Non  /  Non  /  Non  /  NOT_IMPLEMENTED  /  ; non assimilé à preuve actuelle.
- Objectif : Résultats et procès-verbaux, dans le périmètre école/année/classe et acteur autorisés.
- Score : **12 %** (UI 12/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : academics/exams/page.tsx : sessions fictives, options PV et bouton PDF sans action. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : evaluations, grade_entries, report_card_snapshots fondations. Politiques REF004 associées aux tables citées : 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 126, 127, 128, 129, 130, 131, 132, 205, 206, 207 ; aucune preuve d'autorisation effective.
- Rôles cibles : responsable examens habilité ; surveillant/correcteur périmètre attribué ; direction validation ; famille propre convocation/résultat. Interrupteur M03 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Résultats validés, PV versionné, signature et publication distinctes.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; salles, planning, évaluations et documents.
- Pièces jointes : documents privés selon besoin métier, validation type/taille et accès signé ; non démontré.
- Notifications cibles : convocation/changement/résultat publié ; livraison non vérifiée.
- Web : maquette à données fictives ; Android/iOS : parcours dédié non vérifié.
- Recette cible : PV conforme aux résultats, refus publication non validée. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.

### 48. PED-LMS-01 — Ressources et vidéos

- Module : PED-LMS ; statut TS : planned ; route : aucune ; état réel : Absent.
- Historique :  /  PED  /  PED-LMS  /  PED-LMS-01  /  Ressources et vidéos  /  planned  /  Non  /  Non  /  Non  /  Non  /  Non  /  NOT_IMPLEMENTED  /  ; non assimilé à preuve actuelle.
- Objectif : Ressources et vidéos, dans le périmètre école/année/classe et acteur autorisés.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : aucune route LMS ressources dédiée identifiée ; homework page sans upload. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : school_documents et grants fondations génériques. Politiques REF004 associées aux tables citées : 249, 250, 251 ; aucune preuve d'autorisation effective.
- Rôles cibles : enseignant assigné ; élève classe propre ; parent enfant lié. Interrupteur M03 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Bibliothèque pédagogique, fichiers privés, vidéo, droits classe et accessibilité.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; classes, devoirs, rendus, documents.
- Pièces jointes : documents privés selon besoin métier, validation type/taille et accès signé ; non démontré.
- Notifications cibles : ressource, échéance, rendu, correction ; livraison non vérifiée.
- Web : parcours non identifié ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Publier ressource, lire classe autorisée, refuser autre école. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.

### 49. PED-LMS-02 — Quiz et exercices

- Module : PED-LMS ; statut TS : partial ; route : /school/homework ; état réel : Partiel.
- Historique :  /  PED  /  PED-LMS  /  PED-LMS-02  /  Quiz et exercices  /  partial  /  Oui  /  Partielle  /  Partielle  /  Partielle  /  Non  /  PARTIAL  /  ; non assimilé à preuve actuelle.
- Objectif : Quiz et exercices, dans le périmètre école/année/classe et acteur autorisés.
- Score : **24 %** (UI 7/20, logique 5/30, persistance 8/25, autorisation 4/15, recette 0/10).
- Code : homework/page.tsx : exercices texte, consignes et échéance ; pas moteur quiz. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : homework_assignments. Politiques REF004 associées aux tables citées : 142, 143, 144, 145, 146 ; aucune preuve d'autorisation effective.
- Rôles cibles : enseignant assigné ; élève classe propre ; parent enfant lié. Interrupteur M03 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Questions, tentatives, correction, barème et feedback ; distinguer devoir libre.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; classes, devoirs, rendus, documents.
- Pièces jointes : besoin à arbitrer, aucun upload obligatoire démontré.
- Notifications cibles : ressource, échéance, rendu, correction ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Quiz avec score reproductible et limite tentatives. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.

### 50. PED-LMS-03 — Dépôt de travaux

- Module : PED-LMS ; statut TS : implemented ; route : /school/homework ; état réel : Partiel.
- Historique :  /  PED  /  PED-LMS  /  PED-LMS-03  /  Dépôt de travaux  /  implemented  /  Oui  /  Oui  /  Oui  /  Oui  /  Oui  /  CODE_VERIFIED  /  ; non assimilé à preuve actuelle.
- Objectif : Dépôt de travaux, dans le périmètre école/année/classe et acteur autorisés.
- Score : **30 %** (UI 10/20, logique 10/30, persistance 5/25, autorisation 5/15, recette 0/10).
- Code : portal/student/page.tsx et actions.ts : formulaire texte et upsert incompatible homework_id. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : homework_submissions. Politiques REF004 associées aux tables citées : 147, 148 ; aucune preuve d'autorisation effective.
- Rôles cibles : enseignant assigné ; élève classe propre ; parent enfant lié. Interrupteur M03 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Utiliser assignment_id, clé unique correcte, statut, upload et vérification inscription.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; classes, devoirs, rendus, documents.
- Pièces jointes : documents privés selon besoin métier, validation type/taille et accès signé ; non démontré.
- Notifications cibles : ressource, échéance, rendu, correction ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Rendre texte/fichier, recharger, refuser devoir autre classe. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.

### 51. PED-LMS-04 — Correction et feedback

- Module : PED-LMS ; statut TS : implemented ; route : /school/homework ; état réel : Partiel.
- Historique :  /  PED  /  PED-LMS  /  PED-LMS-04  /  Correction et feedback  /  implemented  /  Oui  /  Oui  /  Oui  /  Oui  /  Oui  /  CODE_VERIFIED  /  ; non assimilé à preuve actuelle.
- Objectif : Correction et feedback, dans le périmètre école/année/classe et acteur autorisés.
- Score : **17 %** (UI 0/20, logique 8/30, persistance 5/25, autorisation 4/15, recette 0/10).
- Code : portal/teacher/actions.ts gradeHomework : filtre homework_id et écrit graded_by/graded_at absents ; page liste seule. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : homework_submissions.teacher_feedback/status. Politiques REF004 associées aux tables citées : 147, 148 ; aucune preuve d'autorisation effective.
- Rôles cibles : enseignant assigné ; élève classe propre ; parent enfant lié. Interrupteur M03 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Interface correction, schéma compatible, droits enseignant, restitution et historique.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; classes, devoirs, rendus, documents.
- Pièces jointes : documents privés selon besoin métier, validation type/taille et accès signé ; non démontré.
- Notifications cibles : ressource, échéance, rendu, correction ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Corriger rendu puis lire feedback côté élève autorisé. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.

### 52. PED-LMS-05 — Suivi d'apprentissage

- Module : PED-LMS ; statut TS : partial ; route : /school/homework ; état réel : Partiel.
- Historique :  /  PED  /  PED-LMS  /  PED-LMS-05  /  Suivi d'apprentissage  /  partial  /  Oui  /  Partielle  /  Partielle  /  Partielle  /  Non  /  PARTIAL  /  ; non assimilé à preuve actuelle.
- Objectif : Suivi d'apprentissage, dans le périmètre école/année/classe et acteur autorisés.
- Score : **17 %** (UI 4/20, logique 3/30, persistance 7/25, autorisation 3/15, recette 0/10).
- Code : homework/page.tsx et portal/student/page.tsx : listes, pas suivi tentatives ni progression. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : homework_assignments, homework_submissions. Politiques REF004 associées aux tables citées : 142, 143, 144, 145, 146, 147, 148 ; aucune preuve d'autorisation effective.
- Rôles cibles : enseignant assigné ; élève classe propre ; parent enfant lié. Interrupteur M03 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Indicateurs réels par élève, classe, période, rendu/correction ; éviter confusion avec notes.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; classes, devoirs, rendus, documents.
- Pièces jointes : besoin à arbitrer, aucun upload obligatoire démontré.
- Notifications cibles : ressource, échéance, rendu, correction ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Progression calculée depuis rendus persistés. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.

### 53. PED-DIS-01 — Incidents et avertissements

- Module : PED-DIS ; statut TS : partial ; route : /school/attendance ; état réel : Partiel.
- Historique :  /  PED  /  PED-DIS  /  PED-DIS-01  /  Incidents et avertissements  /  partial  /  Oui  /  Partielle  /  Partielle  /  Partielle  /  Non  /  PARTIAL  /  ; non assimilé à preuve actuelle.
- Objectif : Incidents et avertissements, dans le périmètre école/année/classe et acteur autorisés.
- Score : **59 %** (UI 16/20, logique 17/30, persistance 19/25, autorisation 7/15, recette 0/10).
- Code : discipline/page.tsx : formulaire incident/warning, INSERT et liste réelle. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : discipline_events. Politiques REF004 associées aux tables citées : 96, 97 ; aucune preuve d'autorisation effective.
- Rôles cibles : responsable vie scolaire habilité ; direction décision ; famille information autorisée. Interrupteur M04 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Route catalogue attendance différente ; validation serveur, date/année, confidentialité, droits et audit.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; dossier élève, responsables habilités et confidentialité.
- Pièces jointes : documents privés selon besoin métier, validation type/taille et accès signé ; non démontré.
- Notifications cibles : information ou décision autorisée ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Enregistrer incident, vérifier historique et refus hors école. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.

### 54. PED-DIS-02 — Sanctions et recours

- Module : PED-DIS ; statut TS : planned ; route : aucune ; état réel : Partiel.
- Historique :  /  PED  /  PED-DIS  /  PED-DIS-02  /  Sanctions et recours  /  planned  /  Non  /  Non  /  Non  /  Non  /  Non  /  NOT_IMPLEMENTED  /  ; non assimilé à preuve actuelle.
- Objectif : Sanctions et recours, dans le périmètre école/année/classe et acteur autorisés.
- Score : **33 %** (UI 9/20, logique 7/30, persistance 12/25, autorisation 5/15, recette 0/10).
- Code : discipline/page.tsx : option sanction et description, aucun recours. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : discipline_events. Politiques REF004 associées aux tables citées : 96, 97 ; aucune preuve d'autorisation effective.
- Rôles cibles : responsable vie scolaire habilité ; direction décision ; famille information autorisée. Interrupteur M04 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Décision motivée, autorité, notification, recours, délais et révision ; ne pas confondre événement et décision.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; dossier élève, responsables habilités et confidentialité.
- Pièces jointes : documents privés selon besoin métier, validation type/taille et accès signé ; non démontré.
- Notifications cibles : information ou décision autorisée ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Sanction puis recours, décision tracée, accès limité. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.

### 55. PED-DIS-03 — Récompenses et distinctions

- Module : PED-DIS ; statut TS : planned ; route : aucune ; état réel : Partiel.
- Historique :  /  PED  /  PED-DIS  /  PED-DIS-03  /  Récompenses et distinctions  /  planned  /  Non  /  Non  /  Non  /  Non  /  Non  /  NOT_IMPLEMENTED  /  ; non assimilé à preuve actuelle.
- Objectif : Récompenses et distinctions, dans le périmètre école/année/classe et acteur autorisés.
- Score : **36 %** (UI 10/20, logique 8/30, persistance 13/25, autorisation 5/15, recette 0/10).
- Code : discipline/page.tsx : option reward et liste réelle. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : discipline_events. Politiques REF004 associées aux tables citées : 96, 97 ; aucune preuve d'autorisation effective.
- Rôles cibles : responsable vie scolaire habilité ; direction décision ; famille information autorisée. Interrupteur M04 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Typologie distinction, validation, date, visibilité et document éventuel.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; dossier élève, responsables habilités et confidentialité.
- Pièces jointes : besoin à arbitrer, aucun upload obligatoire démontré.
- Notifications cibles : information ou décision autorisée ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Attribuer distinction, vérifier publication autorisée. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.

### 56. PED-DIS-04 — Suivi éducatif

- Module : PED-DIS ; statut TS : planned ; route : aucune ; état réel : Partiel.
- Historique :  /  PED  /  PED-DIS  /  PED-DIS-04  /  Suivi éducatif  /  planned  /  Non  /  Non  /  Non  /  Non  /  Non  /  NOT_IMPLEMENTED  /  ; non assimilé à preuve actuelle.
- Objectif : Suivi éducatif, dans le périmètre école/année/classe et acteur autorisés.
- Score : **20 %** (UI 5/20, logique 3/30, persistance 8/25, autorisation 4/15, recette 0/10).
- Code : discipline/page.tsx : historique événements, pas plan de suivi. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : discipline_events. Politiques REF004 associées aux tables citées : 96, 97 ; aucune preuve d'autorisation effective.
- Rôles cibles : responsable vie scolaire habilité ; direction décision ; famille information autorisée. Interrupteur M04 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Plan éducatif, objectifs, responsable, échéances, entretiens et bilan.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; dossier élève, responsables habilités et confidentialité.
- Pièces jointes : besoin à arbitrer, aucun upload obligatoire démontré.
- Notifications cibles : information ou décision autorisée ; livraison non vérifiée.
- Web : partiel ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Créer plan, réviser objectif, clôturer et tracer. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.

### 57. PED-ORI-01 — Entretiens et conseils

- Module : PED-ORI ; statut TS : planned ; route : aucune ; état réel : Absent.
- Historique :  /  PED  /  PED-ORI  /  PED-ORI-01  /  Entretiens et conseils  /  planned  /  Non  /  Non  /  Non  /  Non  /  Non  /  NOT_IMPLEMENTED  /  ; non assimilé à preuve actuelle.
- Objectif : Entretiens et conseils, dans le périmètre école/année/classe et acteur autorisés.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : aucune route/action orientation dédiée identifiée. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : aucune table dédiée ; students, school_tasks fondations. Politiques REF004 associées aux tables citées : 282, 283, 284, 285, 300, 301, 302, 303, 304, 305, 306, 307, 308, 309, 310, 311 ; aucune preuve d'autorisation effective.
- Rôles cibles : conseiller habilité ; direction validation ; élève/famille selon confidentialité. Interrupteur M04 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Entretien confidentiel, rendez-vous, conseiller, consentement et notes restreintes.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; dossier élève, responsables habilités et confidentialité.
- Pièces jointes : besoin à arbitrer, aucun upload obligatoire démontré.
- Notifications cibles : rendez-vous ou décision autorisée ; livraison non vérifiée.
- Web : parcours non identifié ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Planifier entretien, accès conseiller autorisé uniquement. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.

### 58. PED-ORI-02 — Parcours d'orientation

- Module : PED-ORI ; statut TS : planned ; route : aucune ; état réel : Absent.
- Historique :  /  PED  /  PED-ORI  /  PED-ORI-02  /  Parcours d'orientation  /  planned  /  Non  /  Non  /  Non  /  Non  /  Non  /  NOT_IMPLEMENTED  /  ; non assimilé à preuve actuelle.
- Objectif : Parcours d'orientation, dans le périmètre école/année/classe et acteur autorisés.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : aucune route/action orientation dédiée identifiée. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : aucune table dédiée ; classes, enrollments fondations. Politiques REF004 associées aux tables citées : 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 98, 99, 100 ; aucune preuve d'autorisation effective.
- Rôles cibles : conseiller habilité ; direction validation ; élève/famille selon confidentialité. Interrupteur M04 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Parcours, options, critères et choix versionnés par année.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; dossier élève, responsables habilités et confidentialité.
- Pièces jointes : besoin à arbitrer, aucun upload obligatoire démontré.
- Notifications cibles : rendez-vous ou décision autorisée ; livraison non vérifiée.
- Web : parcours non identifié ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Enregistrer choix, comparer options, valider parcours. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.

### 59. PED-ORI-03 — Accompagnement individualisé

- Module : PED-ORI ; statut TS : planned ; route : aucune ; état réel : Absent.
- Historique :  /  PED  /  PED-ORI  /  PED-ORI-03  /  Accompagnement individualisé  /  planned  /  Non  /  Non  /  Non  /  Non  /  Non  /  NOT_IMPLEMENTED  /  ; non assimilé à preuve actuelle.
- Objectif : Accompagnement individualisé, dans le périmètre école/année/classe et acteur autorisés.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : aucune route/action accompagnement dédiée identifiée. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : aucune table dédiée ; students, competency_assessments fondations. Politiques REF004 associées aux tables citées : 90, 91, 300, 301, 302, 303, 304, 305, 306, 307, 308, 309, 310, 311 ; aucune preuve d'autorisation effective.
- Rôles cibles : conseiller habilité ; direction validation ; élève/famille selon confidentialité. Interrupteur M04 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Plan individuel, objectifs, échéances, responsable et confidentialité.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; dossier élève, responsables habilités et confidentialité.
- Pièces jointes : besoin à arbitrer, aucun upload obligatoire démontré.
- Notifications cibles : rendez-vous ou décision autorisée ; livraison non vérifiée.
- Web : parcours non identifié ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Créer plan, limiter lecture, mesurer progression. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.

### 60. PED-ORI-04 — Suivi des décisions

- Module : PED-ORI ; statut TS : planned ; route : aucune ; état réel : Absent.
- Historique :  /  PED  /  PED-ORI  /  PED-ORI-04  /  Suivi des décisions  /  planned  /  Non  /  Non  /  Non  /  Non  /  Non  /  NOT_IMPLEMENTED  /  ; non assimilé à preuve actuelle.
- Objectif : Suivi des décisions, dans le périmètre école/année/classe et acteur autorisés.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, autorisation 0/15, recette 0/10).
- Code : aucune route/action décision orientation dédiée identifiée. Chemins relatifs apps/web/src/app/ (academics/ et homework/discipline sous school/).
- Tables/RPC : aucune table dédiée ; approval_requests fondation générique. Politiques REF004 associées aux tables citées : 16 ; aucune preuve d'autorisation effective.
- Rôles cibles : conseiller habilité ; direction validation ; élève/famille selon confidentialité. Interrupteur M04 ; dépendances M01 et, pour M03, M02 ; contrôle serveur à vérifier.
- Écarts et travaux : Décision motivée, validation, recours, notification et historique.
- Dépendances : identité, tenant, année, inscriptions, permissions et audit ; dossier élève, responsables habilités et confidentialité.
- Pièces jointes : documents privés selon besoin métier, validation type/taille et accès signé ; non démontré.
- Notifications cibles : rendez-vous ou décision autorisée ; livraison non vérifiée.
- Web : parcours non identifié ; Android/iOS : parcours dédié non vérifié.
- Recette cible : Valider décision, tracer révision et refuser acteur non habilité. Non exécutée.
- LOTS : 07, 02, 03, 14, 16 ; 09/10/11/13/15 selon portail, notifications, documents et mobile.


## Écarts prioritaires du bloc 3

- P0 — LMS : reprendre les incompatibilités de colonnes et clé unique des rendus/corrections déjà documentées au bloc 2 ; ne pas dupliquer le moteur devoirs.
- P0 — Confidentialité : discipline et orientation concernent des données sensibles de mineurs. Les politiques 96/97 et 90/91 ne constituent pas une preuve de droits effectifs. Vérifier séparation des rôles, périmètre élève, publication et accès direct ; aucune fuite démontrée.
- P1 — Examens : cinq onglets maquettes, tableaux mockExams/mockSummons/mockSeating, aucun raccordement Supabase ni action métier identifié. Concevoir sessions, convocations, placement, anonymat, PV et contrôles de concurrence.
- P1 — Compétences : liste réelle mais pas progression individuelle ni bilan structuré, année absente, identité élève/matière non affichée dans liste.
- P1 — Discipline : route réelle /school/discipline, catalogue PED-DIS-01 pointe /school/attendance ; événement sanction/reward possible mais aucun workflow recours ou suivi éducatif. Validation serveur et occurred_at default à vérifier.
- P1 — Orientation : quatre parcours non identifiés ; concevoir modèle confidentiel et règles de décision avant développement.
- P1 — Ressources et quiz : absence moteur dédié ; mutualiser documents privés et devoirs sans assimiler texte libre à quiz.
- P1 — Mobile, PDF, notifications et uploads : aucun parcours dédié validé.

## Clôture documentaire REF-005-B2 — 60/60

| Module | Fiches | Partiel | Maquette | Absent | Moyenne |
|---|---:|---:|---:|---:|---:|
| PED-ADM | 5 | 5 | 0 | 0 | 52.60 % |
| PED-STU | 6 | 4 | 0 | 2 | 22.00 % |
| PED-CLS | 5 | 5 | 0 | 0 | 51.40 % |
| PED-CUR | 4 | 1 | 2 | 1 | 25.50 % |
| PED-TIM | 5 | 3 | 0 | 2 | 24.00 % |
| PED-ATT | 4 | 4 | 0 | 0 | 57.25 % |
| PED-HOM | 4 | 4 | 0 | 0 | 28.25 % |
| PED-GRD | 5 | 5 | 0 | 0 | 37.60 % |
| PED-CMP | 4 | 4 | 0 | 0 | 32.00 % |
| PED-EXM | 5 | 0 | 5 | 0 | 13.40 % |
| PED-LMS | 5 | 4 | 0 | 1 | 17.60 % |
| PED-DIS | 4 | 4 | 0 | 0 | 37.00 % |
| PED-ORI | 4 | 0 | 0 | 4 | 0.00 % |
| TOTAL | 60 | 43 | 7 | 10 | 30.58 % |

Blocs : 1 = 37.70 %, 2 = 36.10 %, 3 = 17.95 %. Moyennes arithmétiques non pondérées des fiches ; scores estimés, aucune certification. Couverture catalogue globale après gouvernance 26 + pédagogie 60 = 86/244 (35,25 %), sous réserve de conservation du document gouvernance.

### Ordre de réalisation recommandé

1. P0 : socle tenant/année, permissions, inscriptions, compatibilité actions/DB et tests négatifs (LOTS 02/03/06).
2. P0 : admissions, appel, justificatifs, devoirs, notes, calculs, bulletins, visa/publication atomiques (LOT 07 et portails 09/10).
3. P1 : planning sans conflits, compétences, examens, LMS, discipline et orientation ; modèles métier avant UI.
4. P1 : documents privés, notifications, UX et mobile (LOTS 11/13/14/15).
5. LOT 16 : recette authentifiée multi-école, tests métier, concurrence, refus d'accès, relecture des preuves et décision GO/NO GO.

Verdict : REF-005-B2 terminé au sens documentaire uniquement. NO GO production. Aucun code ni Supabase modifié. Inventaires DEV historiques, pas de nouvelle requête ni test ; absence signifie non identifié dans les sources ciblées, pas preuve absolue. Les 40 fiches précédentes et leurs scores restent inchangés.
