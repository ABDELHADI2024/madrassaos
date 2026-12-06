# REF-005-D — Collecte des écarts métier

Sources figées par blob SHA. Les identifiants GOV-R et PED-R sont attribués pour la traçabilité ; priorités sources conservées. Les regroupements et critères d'acceptation seront ajoutés après intégration REF003/004.

- [poles-metier/01-Gouvernance.md](poles-metier/01-Gouvernance.md) : c7169e4d28f44937eec0791cc3bbba8dc7d7b781
- [poles-metier/02-Pedagogie.md](poles-metier/02-Pedagogie.md) : 99b0e12c46dff45011b17bb41dc638c5035fd8f0
- [poles-metier/03-Finance.md](poles-metier/03-Finance.md) : f6e887389b5ae67e91e440987de9f56613c82fbb
- [poles-metier/04-Communication.md](poles-metier/04-Communication.md) : c1d41e71e7278cd358c5f95a4bc51d543d5c387b
- [poles-metier/05-Logistique.md](poles-metier/05-Logistique.md) : e6609efadfe893e37de72c9952d6814409abe386
- [poles-metier/06-Ressources-humaines.md](poles-metier/06-Ressources-humaines.md) : 691e86a21c0f32197e7c516b9e6a7a3126c159c6
- [poles-metier/07-Pilotage.md](poles-metier/07-Pilotage.md) : 2939ad90c1e31678bea734a008ada5ef8dbba9ab
- [poles-metier/08-Documents-Integrations.md](poles-metier/08-Documents-Integrations.md) : cc407ca9ee9106c282cb1a2cf25c3fb69f639cb7
- [poles-metier/09-Securite.md](poles-metier/09-Securite.md) : 80942d8822cc48ab9927fecfc641c993e970ec14

## Registre brut métier

| ID source | Priorité source | Constat | Source |
|---|---|---|---|
| GOV-R1 | P0 | incompatibilités de schéma school_roles (name/is_system/is_active/revision vs label/is_sensitive), memberships (class_assignments/subject_assignments vs assigned_class_ids/assigned_subject_ids), delegations (permissions vs granted_permissions, ends_at NOT NULL), academic_years (code/year_control_enabled non recensés). Ce sont des divergences code/snapshot, pas des erreurs HTTP observées. Vérifier aussi scope_rule, erreurs ignorées et mutations non atomiques de role_permissions, absence de contrôle explicite owner dans actions, RLS approval_requests et delegations (SEC-REF-02/08). | [rapport](poles-metier/01-Gouvernance.md) |
| GOV-R2 | P1 | remplacer mocks, corriger routes rollover, unifier tâches et branding, construire groupe et workflow. Aucun changement effectué. | [rapport](poles-metier/01-Gouvernance.md) |
| PED-R1 | P0 | double modèle inscriptions : actions et RPC sms_convert_admission écrivent enrollments ; student_enrollments existe avec FK composites et enrolled_on, contre enrolled_at dans enrollments ; students.class_id constitue un troisième pointeur. Ne pas fusionner sans cartographie lecteurs/écrivains et réconciliation des données. Trigger sms_guard_enrollment_scope présent dans migration Git, fonction recensée DEV ; attachement live non vérifié. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R2 | P0 | conversion admission : SQL Git durci SECDEF avec search_path vide, contrôle auth/rôle/M02, verrou FOR UPDATE, retry, contrôle classe/année, révocation anon. INSERT student_guardians omet relationship et is_financial_responsible NOT NULL ; enrollments omet enrolled_at NOT NULL. REF003 ne recense pas les defaults : risque conditionnel, pas erreur confirmée. Vérifier defaults/triggers et rollback. Nouveau guardian systématique même si élève existant ; rapprochement et identité Auth non démontrés. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R3 | P0 | familles : guardians/student_guardians et guardian_relationships + students.parent_user_id coexistent. Vérifier convergence des liens et droits parent, révocation et isolation. Aucune preuve de doublons de lignes. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R4 | P1 | route rollover absente, year-transition ne fait que préparer/clôturer année ; pas réinscription ni promotion complète. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R5 | P1 | documents checklist sans upload ni édition démontrée, consentements absents, programmes mock. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R6 | P1 | capacité classe et coefficient numérique validés surtout HTML, contrôle serveur/DB à vérifier ; erreurs SELECT classes/subjects ignorées. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R7 | P1 | subjects.coefficient global vs class_subject_coefficients : raccordement calcul à vérifier. Les champs principaux des INSERT students/classes/subjects/admissions correspondent aux colonnes REF003 ; ne pas inventer incompatibilité de nom. Champs legacy doublés à harmoniser. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R8 | P1 | transitions admission autorisent tout statut listé hors converted, pas matrice serveur explicite ; contrôle de capacité et notification non démontrés. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R9 | P0 | incompatibilité directe report_card_snapshots : generateReportCard utilise is_latest (lecture et UPDATE), average_score, rank, content_hash, visa_by_user_id, visa_at, published_at (INSERT), absents du schéma REF003. Colonnes recensées : general_average, class_rank, payload_hash, visa_signed_by, visa_signed_at, is_published_to_family. Ne pas assimiler timestamp de publication à booléen sans règle métier. Génération/publication non compatibles avec ce snapshot. publishReportCard lit id alors que formulaire envoie snapshot_id. Route /school/grades/bulletins absente du tree. bulkGenerateReportCards incrémente success sans appel de génération. Séparer brouillon/visa/publication, transaction versionnée et contrôle ligne affectée. PDF non démontré. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R10 | P0 | calcul bulletin : boucle par évaluation, pas par matière, coefficient matière répété ; vérifier pondération et regroupement avec jeux de référence. Requêtes inscriptions/classe et coefficients sans filtre école/année explicite ; RLS et intégrité à tester. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R11 | P0 | recordAttendance valide timetable_slot_id même null alors que colonne nullable et UI conditionnelle. Définir appel journalier vs séance. Contrôler appartenance élève/classe/date et rôle. RPC revue justificatif durci dans Git, pas de test live. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R12 | P1 | createEvaluation lit max_score absent du formulaire (chaîne vide coercée en 0, positive échoue), checkbox value true mais action compare on ; redirect /school/grades/evaluations absent. Colonne type NOT NULL omise : default à vérifier. Absence max_score confirmée dans page. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R13 | P1 | planning : listes école sans année, teacher_user_id caché user.id, pas générateur démontré ; vérifier contraintes de conflits, droits et capacité. Devoirs et compétences sans academic_year_id dans schéma ; année dérivable via classe pour devoirs, pas explicite pour compétences. Pas upload ni suivi des rendus dans page devoirs. Écarts documentés, aucune correction. ### Complément de vérification statique du bloc 2 | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R14 | P0 | portail enseignant : apps/web/src/app/portal/teacher/actions.ts recordAttendance écrit minutes_late au lieu de late_minutes et utilise onConflict student_id,attendance_date au lieu de student_id,attendance_date,timetable_slot_id (unique NULLS NOT DISTINCT recensé). Page enseignant attendance liste les créneaux sans formulaire. Unifier les actions. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R15 | P0 | portail parent : portal/parent/actions.ts submitAbsenceJustification écrit attendance_id et review_status au lieu de attendance_record_id et status. L'action école utilise les colonnes correctes. Vérifier lien parent et raccordement formulaire. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R16 | P0 | devoirs : portal/teacher/actions.ts createHomework écrit academic_year_id et is_published non recensés ; gradeHomework filtre homework_id et écrit graded_by/graded_at non recensés ; portal/student/actions.ts submitHomework écrit homework_id et utilise cette clé de conflit au lieu de assignment_id. Vérifier status obligatoire/default. Page enseignant sans correction ; page élève sans upload et filtre devoirs par école seulement (RLS à tester). | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R17 | P0 | calcul : packages/domain/src/academics.ts attend studentId/evaluationId/specialStatus/maxScore/isFormative (camelCase) ; school/grades/actions.ts transmet directement les lignes SQL snake_case. Sans mapping, calcul incorrect ou vide. Après mapping, regrouper par matière avant moyenne pondérée : notes 10 et 20 poids 1 et 3 donnent 17,5, pas 15. Hash FNV-1a non cryptographique ; replacer JSON.stringify limité aux clés racine peut omettre les clés imbriquées ; generatedAt varie. Ne pas utiliser comme preuve cryptographique de visa. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R18 | P1 | academics/actions.ts updateEvaluation et lockEvaluation écrivent updated_at absent du snapshot ; createGradeEntry transmet comment null alors que Zod accepte string optionnelle, pas null. Routes /school/grades/entries et /school/grades/evaluations absentes. Vérifier note zéro, barème et statut. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R19 | P1 | migration 20261202130000_attendance_late_notifications.sql crée un trigger journalisant le passage à late ; attachement live et livraison SMS/push non vérifiés. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R20 | P1 | complément bloc 1 : helper prepareYearRollover existe dans packages/domain/src/academics.ts mais raccordement non démontré ; classId null pour transferred/withdrawn serait incompatible avec class_id NOT NULL des deux tables annuelles si persisté tel quel. Les fiches du bloc 1 restent inchangées. Ces écarts sont établis par comparaison statique Git/snapshot REF003, sans nouvelle connexion DEV ni preuve HTTP. Scores des fiches conservés. LOTS 02,03,07,09,10,11,13,14,15,16 selon périmètre. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R21 | P0 | LMS : reprendre les incompatibilités de colonnes et clé unique des rendus/corrections déjà documentées au bloc 2 ; ne pas dupliquer le moteur devoirs. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R22 | P0 | Confidentialité : discipline et orientation concernent des données sensibles de mineurs. Les politiques 96/97 et 90/91 ne constituent pas une preuve de droits effectifs. Vérifier séparation des rôles, périmètre élève, publication et accès direct ; aucune fuite démontrée. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R23 | P1 | Examens : cinq onglets maquettes, tableaux mockExams/mockSummons/mockSeating, aucun raccordement Supabase ni action métier identifié. Concevoir sessions, convocations, placement, anonymat, PV et contrôles de concurrence. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R24 | P1 | Compétences : liste réelle mais pas progression individuelle ni bilan structuré, année absente, identité élève/matière non affichée dans liste. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R25 | P1 | Discipline : route réelle /school/discipline, catalogue PED-DIS-01 pointe /school/attendance ; événement sanction/reward possible mais aucun workflow recours ou suivi éducatif. Validation serveur et occurred_at default à vérifier. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R26 | P1 | Orientation : quatre parcours non identifiés ; concevoir modèle confidentiel et règles de décision avant développement. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R27 | P1 | Ressources et quiz : absence moteur dédié ; mutualiser documents privés et devoirs sans assimiler texte libre à quiz. | [rapport](poles-metier/02-Pedagogie.md) |
| PED-R28 | P1 | Mobile, PDF, notifications et uploads : aucun parcours dédié validé. | [rapport](poles-metier/02-Pedagogie.md) |
| FIN1-01 | P0 | school_fee_schedules SELECT name inexistant (label réel), INSERT omet level_name NOT NULL ; default inconnu. Formulaires affichent MAD mais transmettent centimes sans conversion. 500 MAD saisis deviennent 5 MAD. Corriger UI et contrats. | [rapport](poles-metier/03-Finance.md) |
| FIN1-02 | P0 | sms_generate_schedule_invoices teste fee_schedule_id/installment_no sans student_id ; index unique identique. Un deuxième élève du même niveau ne reçoit pas les échéances déjà générées pour le premier. Concurrence peut produire erreur unique. Corriger clé et logique, vérifier historique avant migration. | [rapport](poles-metier/03-Finance.md) |
| FIN1-03 | P0 | sms_mark_overdue_school_invoices produit overdue mais sms_record_school_payment accepte uniquement issued/partial. Facture échue non encaissable par ce RPC dans snapshot. Tester transition et reverse. | [rapport](poles-metier/03-Finance.md) |
| FIN1-04 | P0 | compteur avoir par école, numéro CR-YYYY-NNNN sans école, index credit_note_number global ; collision conditionnelle entre écoles. Avoir modifie total original et ajoute ligne positive ; définir agrégation et conservation historique. Pas de clé idempotence avoir. | [rapport](poles-metier/03-Finance.md) |
| FIN1-05 | P0 | deux surcharges sms_create_school_invoice, version 6 args default label et EXECUTE anon effectif dans REF004 ; contrôle auth interne présent, pas exploit démontré. Action valide label mais ne le transmet pas. Vérifier résolution PostgREST et révoquer grant inutile après test. | [rapport](poles-metier/03-Finance.md) |
| FIN1-06 | P0 | finance/page.tsx simule encaissement useState et succès sans persistance ; ne pas présenter comme réel. Helper validateSchoolPayment retourne valid=true/isReplay=true sans comparer payload ; handler ne traite pas isReplay. RPC réel compare payload et verrouille. | [rapport](poles-metier/03-Finance.md) |
| FIN1-07 | P0 | modèles fee_types/fee_class_prices/invoices/payments (numeric) et school_fee_schedules/school_invoices/school_payments (centimes) coexistent. SaaS saas_invoices/saas_payments séparés. Cartographier lecteurs/écrivains et réconcilier sans suppression. REF004 grants authenticated sans INSERT/UPDATE/DELETE sur cinq tables protégées ; pas preuve HTTP, autres tables à auditer. | [rapport](poles-metier/03-Finance.md) |
| FIN1-08 | P0 | reverse paiement ne vérifie pas explicitement solde non négatif ni statut initial recorded, remet issued/partial sans échéance ; contraintes CHECK non inventoriées. Aucun remboursement bancaire réel démontré. Snapshot payment sans lien caisse ; migration Git 20261203000000 non réconciliée REF003, traiter bloc 2. | [rapport](poles-metier/03-Finance.md) |
| FIN1-09 | P1 | bourses sans formulaire raccordé, route scholarships absente, application aux factures non démontrée. Tarifs modifiés sans contrôle ligne affectée. Vérifier droits et FK tenant. | [rapport](poles-metier/03-Finance.md) |
| FIN1-10 | P1 | chèques/virements directement recorded, pas rapprochement bancaire ni prestataire en ligne. Référence libre. | [rapport](poles-metier/03-Finance.md) |
| FIN1-11 | P1 | relance finance_due par LIKE numéro dans message, pas garantie unique concurrente ni livraison/configuration. | [rapport](poles-metier/03-Finance.md) |
| FIN1-12 | P1 | PDF/reçus, uploads privés, notifications et mobile non démontrés ; erreurs SELECT non affichées dans pages ciblées. | [rapport](poles-metier/03-Finance.md) |
| FIN1-13 | P1 | génération échéances utilise students.class_id et classe année, pas inscription canonique ; intervalle jours, pas calendrier mensuel ; label écrit dans reason ; remise non appliquée dans corps RPC. | [rapport](poles-metier/03-Finance.md) |
| FIN1-14 | P2 | harmoniser erreurs métier, affichage des montants, routes et terminologie ; P3 documenter conventions de numérotation et unités. | [rapport](poles-metier/03-Finance.md) |
| FIN2-01 | P0 | cash/page.tsx sélectionne et trie created_at absent du snapshot school_cash_registers. Erreur de lecture probable ; année choisie non utilisée dans requête caisse. | [rapport](poles-metier/03-Finance.md) |
| FIN2-02 | P0 | migration Git 20261203000000 non réconciliée avec DEV REF003. Snapshot sans cash_register_id ni theoretical/declared/discrepancy. CREATE OR REPLACE à 8 paramètres ne remplace pas signature 7 ; commentaire final incorrect. Action envoie 7 paramètres, sans registre. Si migration appliquée, trigger exige registre pour cash ; ambiguïté PostgREST ou rejet à tester. | [rapport](poles-metier/03-Finance.md) |
| FIN2-03 | P0 | migration rapprochement ne verrouille pas registre en SELECT avant somme, paiement/trigger ne verrouillent pas registre non plus. Risque de course clôture/encaissement. Rejouer transaction concurrente et adopter ordre commun de verrous. Idempotence vérifie caisse ouverte avant recherche replay et ne compare pas cash_register_id. | [rapport](poles-metier/03-Finance.md) |
| FIN2-04 | P0 | v_cash_out := 0 ; dépenses et remboursements non intégrés. Trigger BEFORE INSERT OR UPDATE bloque modification paiement lié à caisse close, donc reverse après clôture potentiellement impossible. Définir contrepassation dans caisse ouverte et historique immuable ; ne pas réécrire caisse close. | [rapport](poles-metier/03-Finance.md) |
| FIN2-05 | P0 | createExpense et approveExpense directes, montant Number sans validation métier explicite, approbation sans filtre pending ni séparation acteurs. RLS/grants effectifs et contraintes à vérifier ; pas de preuve exploit. Route expenses réexporte faux dashboard. | [rapport](poles-metier/03-Finance.md) |
| FIN2-06 | P0 | comptabilité et budgets maquettes, rapports et badge conformité fictifs ; aucun moteur comptable vérifié. Désactiver actions trompeuses avant production. Définir exigences marocaines avec expert-comptable. | [rapport](poles-metier/03-Finance.md) |
| FIN2-07 | P1 | justificatifs privés non raccordés, pas de rapprochement bancaire, apurement/litige incomplets. | [rapport](poles-metier/03-Finance.md) |
| FIN2-08 | P1 | enveloppes, engagements, commandes, réception et validation non persistés ; seuils affichés non règles métier validées. Calcul taux sans garde allocation zéro, couleur classe Tailwind passée comme backgroundColor ; exemple overrun malgré consommé inférieur à allocation, dates commande avant demande. | [rapport](poles-metier/03-Finance.md) |
| FIN2-09 | P1 | convention DH obligatoire, saisies en centimes à remplacer par saisie DH et conversion exacte ; occurrences techniques MAD autorisées. Tests de non-régression sur tous supports. | [rapport](poles-metier/03-Finance.md) |
| FIN2-10 | P1 | exports comptables et états non raccordés ; formats fiscaux locaux à arbitrer, pas de certification légale. | [rapport](poles-metier/03-Finance.md) |
| FIN2-11 | P2 | ergonomie, erreurs, filtres année, libellés, RTL, accessibilité ; P3 conventions de journal et pièces. | [rapport](poles-metier/03-Finance.md) |
| COM1-01 | P0 | Parent entièrement fictif ; remplacer par données autorisées, état vide réel et contexte multi-école/enfant. | [rapport](poles-metier/04-Communication.md) |
| COM1-02 | P0 | Justification parent : attendance_id/review_status absents du snapshot ; attendance_record_id/status attendus ; guardian .single sans école ; aucune UI. | [rapport](poles-metier/04-Communication.md) |
| COM1-03 | P0 | Soumission devoir : homework_id absent, assignment_id attendu, conflit unique incompatible ; vérifier statut et upload. | [rapport](poles-metier/04-Communication.md) |
| COM1-04 | P0 | Création devoir enseignant academic_year_id/is_published absents ; correction homework_id/graded_by/graded_at absents ; définir contrat canonique. | [rapport](poles-metier/04-Communication.md) |
| COM1-05 | P0 | Notes : requête élève sans publication, RLS 126/128 self/parent sans condition explicite de publication ; tester brouillon via HTTP, contrôler en DB. | [rapport](poles-metier/04-Communication.md) |
| COM1-06 | P0 | RLS homework_submissions 147/148 : ALL large, aucune restriction spécifique classe/matière ou champs feedback dans inventaire ; tester lecture, update et delete, pas de fuite prouvée. | [rapport](poles-metier/04-Communication.md) |
| COM1-07 | P0 | Messagerie formulaire annonce sans recipient_user_id obligatoire, action ignore is_announcement, insert student_id absent ; parent et enseignant même incompatibilité. | [rapport](poles-metier/04-Communication.md) |
| COM1-08 | P0 | Messages RLS 177/178 : ALL, WITH CHECK sender=auth.uid et membership, pas de contrôle destinataire/annonce explicite ; tester mutation/suppression, droits parent et tenant. | [rapport](poles-metier/04-Communication.md) |
| COM1-09 | P1 | Portails enseignant sans filtre école/année explicite, UUID et actions texte ; contexte explicite et affectations canoniques. | [rapport](poles-metier/04-Communication.md) |
| COM1-10 | P1 | Appel non raccordé, minutes_late vs late_minutes ; grades/messages teacher routes absentes, JSON.parse non protégé. | [rapport](poles-metier/04-Communication.md) |
| COM1-11 | P1 | Élève .maybeSingle sans école, devoirs filtrés école seulement, timetable sans année ; RLS 143 classe sans année explicite, 334/335 membership école ; tester droits effectifs. | [rapport](poles-metier/04-Communication.md) |
| COM1-12 | P1 | Autorisations parentales non structurées, demandes élève et modération absentes ; workflow et preuves. | [rapport](poles-metier/04-Communication.md) |
| COM1-13 | P1 | Pièces jointes, notifications, mobile et convention DH non raccordés ; pas de stockage public pour preuves sensibles. | [rapport](poles-metier/04-Communication.md) |
| COM1-14 | P2 | Erreurs lecture ignorées, limites sans pagination, libellés et navigation, états vides et accessibilité. | [rapport](poles-metier/04-Communication.md) |
| COM2-01 | P0 | Pièces jointes messages non raccordées ; contrôler accès objet/participant et révocation. | [rapport](poles-metier/04-Communication.md) |
| COM2-02 | P1 | Email scolaire et SMS absents ; invitation Auth SaaS distincte ; fournisseur configurable par école. | [rapport](poles-metier/04-Communication.md) |
| COM2-03 | P1 | Push absent du client mobile, pas de tokens ni reçus ; événement interne ne prouve pas livraison. | [rapport](poles-metier/04-Communication.md) |
| COM2-04 | P0 | RLS notifications 189/190 autorise membre/rôle école sans destinataire explicite ; tester confidentialité parent/élève/personnel et grants ; aucune fuite prouvée. | [rapport](poles-metier/04-Communication.md) |
| COM2-05 | P0 | Journal notifications modifiable/supprimable selon politiques 184–186 ; read_by unique, aucun statut livraison ; séparer journal audit et boîte personnelle. | [rapport](poles-metier/04-Communication.md) |
| COM2-06 | P1 | Trigger retard ne crée pas de nouvelle notification si statut reste late, y compris changement minutes ; retour à late peut créer nouvel événement ; définir correction, idempotence et test concurrence. Attachement trigger DEV non revérifié. | [rapport](poles-metier/04-Communication.md) |
| COM2-07 | P1 | Préférences/consentements absents ; règles canal, finalité et révocation. | [rapport](poles-metier/04-Communication.md) |
| COM2-08 | P1 | Calendrier et rendez-vous absents ; contexte année, fuseau et concurrence. | [rapport](poles-metier/04-Communication.md) |
| COM2-09 | P1 | Activités route alias fictif ; événements/inscriptions/consentements absents. | [rapport](poles-metier/04-Communication.md) |
| COM2-10 | P1 | Questionnaires, agrégats et anonymisation absents ; concevoir minimisation et seuils. | [rapport](poles-metier/04-Communication.md) |
| COM2-11 | P0 | Annonces double modèle messages.is_announcement vs announcements/announcement_targets ; FK simples ne prouvent pas cohérence tenant ; RLS 6–15 staff/manager et garde membre, accès famille ciblée non démontré. Réconcilier sans suppression. | [rapport](poles-metier/04-Communication.md) |
| COM2-12 | P2 | Routes alias, absence pagination et états livraison, accessibilité et localisation. | [rapport](poles-metier/04-Communication.md) |
| LOG1-01 | P0 | Trois routes cantine/transport/bibliothèque alias dashboard fictif ; aucun formulaire métier raccordé. | [rapport](poles-metier/05-Logistique.md) |
| LOG1-02 | P0 | Menu : allergens/capacity absents, items requis omis ; réconcilier contrat. | [rapport](poles-metier/05-Logistique.md) |
| LOG1-03 | P0 | Réservation/consommation : menu_id/consumed absents, service_date/status attendus ; conflit incompatible. | [rapport](poles-metier/05-Logistique.md) |
| LOG1-04 | P0 | Transport route : name/driver_user_id absents, label requis ; réconcilier modèles bus_* et transport_*. | [rapport](poles-metier/05-Logistique.md) |
| LOG1-05 | P0 | Capacité transport/cantine non démontrée atomique ; FK simples ne garantissent pas cohérence école ; tester concurrence et tenant. | [rapport](poles-metier/05-Logistique.md) |
| LOG1-06 | P0 | Pointage transport simulé par tâche, direction non validée, aucune preuve trajet ; ne pas afficher comme opérationnel. | [rapport](poles-metier/05-Logistique.md) |
| LOG1-07 | P0 | Bibliothèque : total_copies/available_copies vs copies_total/copies_available ; author nullable vs NOT NULL ; student_id/due_on vs borrower_profile_id/due_date. | [rapport](poles-metier/05-Logistique.md) |
| LOG1-08 | P0 | Prêt non atomique, décrément même si insert échoue ; retour fixe stock à 1, absence idempotence et erreur stock ignorée. Défauts latents même après correction colonnes. | [rapport](poles-metier/05-Logistique.md) |
| LOG1-09 | P0 | Actions authentifient mais school_id issu formulaire, pas de garde rôle/module explicite ; RLS 63–73,163–168,339–344 rôle staff et lecture membership larges ; tester droits effectifs et FK croisées. | [rapport](poles-metier/05-Logistique.md) |
| LOG1-10 | P0 | Santé : données fictives dans client, aucun backend ni rôle santé démontré ; ne jamais remplacer mocks par données réelles sans sécurité spécifique et validation professionnelle. | [rapport](poles-metier/05-Logistique.md) |
| LOG1-11 | P1 | Facturation cantine non raccordée ; intégrer finance atomique, DH, éviter doublons. | [rapport](poles-metier/05-Logistique.md) |
| LOG1-12 | P1 | Incidents trajet, codes-barres, réservation bibliothèque et relances incomplets ou absents. | [rapport](poles-metier/05-Logistique.md) |
| LOG1-13 | P1 | Redirections transport/enrollments, canteen/reservations, library/loans absentes de l'arbre ; erreurs et zéro ligne non distingués. | [rapport](poles-metier/05-Logistique.md) |
| LOG1-14 | P1 | Notifications, pièces jointes et parcours mobiles non raccordés ; accès privé et minimisation. | [rapport](poles-metier/05-Logistique.md) |
| LOG1-15 | P2 | Dashboard affiche chiffres et garanties de capacité fictifs ; remplacer par états réels, cartes alphabétiques, FR/AR/EN et accessibilité. | [rapport](poles-metier/05-Logistique.md) |
| LOG2-01 | P0 | Plans santé fictifs ; aucun backend ni contrôle consentement/accès démontré. | [rapport](poles-metier/05-Logistique.md) |
| LOG2-02 | P0 | Stock médical fictif, alertes expiration statiques ; ne pas utiliser en exploitation. | [rapport](poles-metier/05-Logistique.md) |
| LOG2-03 | P1 | Habilitations et taux sanitaires fictifs ; validation locale et calcul réel requis. | [rapport](poles-metier/05-Logistique.md) |
| LOG2-04 | P0 | Activités M10 : alias dashboard, aucun modèle dédié dans snapshot ni actions spécifiques. | [rapport](poles-metier/05-Logistique.md) |
| LOG2-05 | P0 | Garderie : aucun registre arrivée/départ ou autorisation de retrait dédié. | [rapport](poles-metier/05-Logistique.md) |
| LOG2-06 | P0 | Inscriptions/présences activité absentes ; capacité atomique et isolation à construire. | [rapport](poles-metier/05-Logistique.md) |
| LOG2-07 | P1 | Tarifs activités non raccordés à finance, éviter double facturation. | [rapport](poles-metier/05-Logistique.md) |
| LOG2-08 | P1 | Inventaire et affectations fictifs, aucun historique persistant. | [rapport](poles-metier/05-Logistique.md) |
| LOG2-09 | P1 | Maintenance équipement/bâtiment fictive, aucune liaison dépenses ou indisponibilité. | [rapport](poles-metier/05-Logistique.md) |
| LOG2-10 | P1 | Amortissement et sortie absents, règles comptables à valider. | [rapport](poles-metier/05-Logistique.md) |
| LOG2-11 | P0 | CRUD salles code absent/type omis ; réservations salles fictives, risque de conflit avec timetable_slots ; transaction à construire. | [rapport](poles-metier/05-Logistique.md) |
| LOG2-12 | P0 | Incidents physiques et visiteurs absents ; contrôle accès et confidentialité à construire. | [rapport](poles-metier/05-Logistique.md) |
| LOG2-13 | P1 | Activations santé/patrimoine/infrastructures non dédiées ; arbitrage produit. | [rapport](poles-metier/05-Logistique.md) |
| LOG2-14 | P2 | facilities/page.tsx affiche MAD pour valeur et coût ; remplacer affichage par DH partout, conserver code ISO interne si nécessaire. | [rapport](poles-metier/05-Logistique.md) |
| LOG2-15 | P1 | Pièces jointes, notifications et mobile non raccordés ; tests et UX Horizon nécessaires. | [rapport](poles-metier/05-Logistique.md) |
| RH1-01 | P0 | Formulaire salarié incompatible Zod et SQL | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH1-02 | P0 | Formulaire congé incompatible Zod et SQL | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH1-03 | P0 | RLS lecture RH large et staff écriture ; vérifier confidentialité | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH1-04 | P0 | Cohérence tenant employé/congé non démontrée | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH1-05 | P0 | Approbation sans validation runtime ni état pending ni atomicité | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH1-06 | P1 | Dates, soldes, chevauchements et calendrier non contrôlés | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH1-07 | P1 | Contrats/avenants non versionnés | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH1-08 | P1 | Qualifications et carrière fictives | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH1-09 | P1 | Réconciliation employé/enseignant/compte nécessaire | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH1-10 | P1 | Planning RH, remplacements et heures supplémentaires absents ou non raccordés | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH1-11 | P1 | Pièces privées, notifications et mobile non raccordés | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH1-12 | P2 | Erreurs SELECT masquées, alias pages, déduplication carrière | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH1-13 | P2 | Affichage MAD dans payroll/page.tsx à remplacer par DH ; taux fiscaux fictifs à vérifier au Bloc 2 | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH2-01 | P0 | Aucun moteur de paie réel démontré | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH2-02 | P0 | Barèmes codés en dur non validés et non versionnés | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH2-03 | P0 | Aucun contrôle démontré de confidentialité des rémunérations et bulletins | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH2-04 | P0 | Pas de validation/clôture atomique ni idempotence paie | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH2-05 | P1 | Variables non persistées ni raccordées aux heures/congés | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH2-06 | P1 | Bulletins PDF et exports déclaratifs fictifs | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH2-07 | P1 | Rapprochement comptable/paiement non raccordé | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH2-08 | P1 | Recrutement fictif et conversion salarié absente | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH2-09 | P1 | Entretiens professionnels non implémentés | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH2-10 | P1 | Formation continue absente | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH2-11 | P1 | Habilitations professionnelles non raccordées | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH2-12 | P1 | CV, bulletins, justificatifs et rétention non sécurisés de bout en bout | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH2-13 | P2 | Affichage MAD dans paie et offres d'emploi ; remplacer par DH | [rapport](poles-metier/06-Ressources-humaines.md) |
| RH2-14 | P2 | Exemples recrutement non contextualisés et boutons inertes | [rapport](poles-metier/06-Ressources-humaines.md) |
| PIL1-01 | P0 | Année affichée mais aucun filtre annuel dashboard | [rapport](poles-metier/07-Pilotage.md) |
| PIL1-02 | P0 | Agrégats financiers sans périmètre statut/période et risque troncature | [rapport](poles-metier/07-Pilotage.md) |
| PIL1-03 | P0 | Permissions par métrique et export non démontrées | [rapport](poles-metier/07-Pilotage.md) |
| PIL1-04 | P0 | Risque agrégation SaaS multidevise et statuts contradictoires | [rapport](poles-metier/07-Pilotage.md) |
| PIL1-05 | P1 | Effectifs comptés depuis students, pas inscription canonique | [rapport](poles-metier/07-Pilotage.md) |
| PIL1-06 | P1 | Réussite remplacée par nombre évaluations | [rapport](poles-metier/07-Pilotage.md) |
| PIL1-07 | P1 | Absentéisme remplacé par file justificatifs | [rapport](poles-metier/07-Pilotage.md) |
| PIL1-08 | P1 | Indicateurs RH absents du dashboard | [rapport](poles-metier/07-Pilotage.md) |
| PIL1-09 | P1 | Groupe fictif sans consolidation | [rapport](poles-metier/07-Pilotage.md) |
| PIL1-10 | P1 | Route rapports absente | [rapport](poles-metier/07-Pilotage.md) |
| PIL1-11 | P1 | Export XLSX sur échantillon et CSV non raccordé | [rapport](poles-metier/07-Pilotage.md) |
| PIL1-12 | P1 | Helper export sans filtre tenant/statut et ambiguïté inscriptions | [rapport](poles-metier/07-Pilotage.md) |
| PIL1-13 | P1 | PDF et diffusion planifiée absents | [rapport](poles-metier/07-Pilotage.md) |
| PIL1-14 | P1 | Erreurs plateforme masquées en zéro | [rapport](poles-metier/07-Pilotage.md) |
| PIL1-15 | P2 | Convention DH non garantie par formatter | [rapport](poles-metier/07-Pilotage.md) |
| PIL1-16 | P2 | Cartes non alphabétiques, pas drill-down ni fraîcheur | [rapport](poles-metier/07-Pilotage.md) |
| PIL1-17 | P2 | Typage XLSX annoncé mais non explicitement configuré | [rapport](poles-metier/07-Pilotage.md) |
| PIL2-01 | P0 | Références et délais juridiques fictifs pouvant être pris pour règles réelles | [rapport](poles-metier/07-Pilotage.md) |
| PIL2-02 | P0 | Confidentialité et permissions des signalements non démontrées | [rapport](poles-metier/07-Pilotage.md) |
| PIL2-03 | P0 | Assignation tâche hors périmètre non explicitement contrôlée côté action | [rapport](poles-metier/07-Pilotage.md) |
| PIL2-04 | P1 | Deux modèles de champs et statuts tâches | [rapport](poles-metier/07-Pilotage.md) |
| PIL2-05 | P1 | Pas de plan parent, objectifs ni jalons | [rapport](poles-metier/07-Pilotage.md) |
| PIL2-06 | P1 | Transitions tâches insuffisamment encadrées | [rapport](poles-metier/07-Pilotage.md) |
| PIL2-07 | P1 | Escalade timestamp sans notification démontrée | [rapport](poles-metier/07-Pilotage.md) |
| PIL2-08 | P1 | Contrôles qualité et preuves absents | [rapport](poles-metier/07-Pilotage.md) |
| PIL2-09 | P1 | Enquêtes et anonymat non implémentés | [rapport](poles-metier/07-Pilotage.md) |
| PIL2-10 | P1 | Registre risques absent | [rapport](poles-metier/07-Pilotage.md) |
| PIL2-11 | P1 | Incidents transversaux non raccordés | [rapport](poles-metier/07-Pilotage.md) |
| PIL2-12 | P1 | Actions correctives sans cause ni vérification efficacité | [rapport](poles-metier/07-Pilotage.md) |
| PIL2-13 | P1 | Référentiel pays versionné absent | [rapport](poles-metier/07-Pilotage.md) |
| PIL2-14 | P2 | Fuseau échéance implicite | [rapport](poles-metier/07-Pilotage.md) |
| PIL2-15 | P2 | Liste tâches limitée sans pagination | [rapport](poles-metier/07-Pilotage.md) |
| PIL2-16 | P2 | Erreur lecture ambiguë et détails techniques affichés | [rapport](poles-metier/07-Pilotage.md) |
| DOC1-01 | P0 | Métadonnées sans fichier réel | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-02 | P0 | Objet orphelin possible après échec insert | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-03 | P0 | Contexte école résolu ignoré dans mutation | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-04 | P0 | Permissions Storage enseignant/staff potentiellement trop larges | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-05 | P0 | Cohérence grant/chemin/tenant et révocation non démontrées | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-06 | P0 | Export Massar fictif présenté comme fonctionnalité | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-07 | P1 | owner_entity_id absent du formulaire et insert | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-08 | P1 | Validation fichier/contenu et quarantaine non démontrées | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-09 | P1 | Aucun téléchargement signé ni gestion version | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-10 | P1 | Modèles attestations absents | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-11 | P1 | Génération PDF absente | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-12 | P1 | Signature/validation documentaire non raccordée | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-13 | P1 | Import réel et commit absents | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-14 | P1 | Export notes absent | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-15 | P1 | Collision secondaire Massar non détectée | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-16 | P1 | Rapprochement DB et contrôle année/classe absents | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-17 | P1 | Historique batch non raccordé | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-18 | P1 | Divergence permissions Storage/batch et garde module | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-19 | P1 | API partenaire autorisée non démontrée | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-20 | P2 | Typage Excel @ revendiqué non explicite | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-21 | P2 | Liste documents sans pagination, erreur ignorée | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC1-22 | P2 | Noms de fichiers et erreurs techniques exposés | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC2-01 | P0 | Webhook signé et inbox durable absents | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC2-02 | P0 | Mode online ne prouve pas encaissement externe | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC2-03 | P0 | Rapprochement fournisseur/facture/tenant non démontré | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC2-04 | P0 | Identités externes Massar absentes du schéma students inventorié | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC2-05 | P0 | Collision secondaire et concurrence non maîtrisées | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC2-06 | P1 | Connecteur SMS/email métier absent | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC2-07 | P1 | Livraison et accusés non tracés | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC2-08 | P1 | Réconciliation invitation à tester | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC2-09 | P1 | Journal intégration unifié absent | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC2-10 | P1 | Configuration et secrets par école non démontrés | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC2-11 | P1 | Modèles import versionnés absents | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC2-12 | P1 | Aperçu réel et validation persistée absents | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC2-13 | P1 | Commit strict/partiel et idempotence non démontrés | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC2-14 | P1 | Correction et reprise des rejets absentes | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC2-15 | P1 | Format officiel et autorisations Massar non vérifiés | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC2-16 | P1 | Quotas, consentements et rétention à définir | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC2-17 | P2 | Ligne invalide réserve clé avant validation | [rapport](poles-metier/08-Documents-Integrations.md) |
| DOC2-18 | P2 | UX états intégration et mobile non démontrés | [rapport](poles-metier/08-Documents-Integrations.md) |
| SEC1-01 | P0 | MFA affichée mais challenge et AAL2 non démontrés | [rapport](poles-metier/09-Securite.md) |
| SEC1-02 | P1 | Protection mots de passe compromis signalée désactivée | [rapport](poles-metier/09-Securite.md) |
| SEC1-03 | P1 | Récupération, rate limit et paramètres Auth non vérifiés | [rapport](poles-metier/09-Securite.md) |
| SEC1-04 | P0 | Divergence autorité plateforme profile/RPC | [rapport](poles-metier/09-Securite.md) |
| SEC1-05 | P0 | Schéma school_roles incompatible avec page CRUD | [rapport](poles-metier/09-Securite.md) |
| SEC1-06 | P0 | Deux modèles affectations à réconcilier | [rapport](poles-metier/09-Securite.md) |
| SEC1-07 | P0 | Matrice permissions fictive et aucune ligne au snapshot | [rapport](poles-metier/09-Securite.md) |
| SEC1-08 | P0 | Remplacement permissions non atomique et erreurs ignorées | [rapport](poles-metier/09-Securite.md) |
| SEC1-09 | P0 | Abonnement confondu avec contrôle d'autorisation si utilisé seul | [rapport](poles-metier/09-Securite.md) |
| SEC1-10 | P0 | Fallback contexte invalide et première école | [rapport](poles-metier/09-Securite.md) |
| SEC1-11 | P1 | Route /select-context absente | [rapport](poles-metier/09-Securite.md) |
| SEC1-12 | P0 | Révocation effective des droits avec JWT valide non testée | [rapport](poles-metier/09-Securite.md) |
| SEC1-13 | P1 | Gestion sessions multi-appareils non démontrée | [rapport](poles-metier/09-Securite.md) |
| SEC1-14 | P1 | revoked_by non renseigné par action revokeDelegation | [rapport](poles-metier/09-Securite.md) |
| SEC1-15 | P0 | Audit client potentiellement déclaratif, intégrité à vérifier | [rapport](poles-metier/09-Securite.md) |
| SEC1-16 | P1 | Journal audit et historique validations fictifs | [rapport](poles-metier/09-Securite.md) |
| SEC1-17 | P0 | Décision approbation sans filtre pending ni contrôle explicite habilitation | [rapport](poles-metier/09-Securite.md) |
| SEC1-18 | P1 | Décision invalide et zéro ligne non traités | [rapport](poles-metier/09-Securite.md) |
| SEC1-19 | P1 | Export CSV sans action | [rapport](poles-metier/09-Securite.md) |
| SEC1-20 | P1 | Alertes sécurité fictives, collecte non démontrée | [rapport](poles-metier/09-Securite.md) |
| SEC1-21 | P2 | Erreurs Auth brutes et messages à harmoniser | [rapport](poles-metier/09-Securite.md) |
| SEC1-22 | P1 | Purge cache et requêtes mobiles après changement contexte non testées | [rapport](poles-metier/09-Securite.md) |
| SEC2-01 | P0 | Classification non persistée et non appliquée | [rapport](poles-metier/09-Securite.md) |
| SEC2-02 | P0 | Consentements fictifs et absence de preuve de représentation | [rapport](poles-metier/09-Securite.md) |
| SEC2-03 | P0 | Retrait de consentement non propagé | [rapport](poles-metier/09-Securite.md) |
| SEC2-04 | P0 | Durées et bases légales de maquette non validées au Maroc | [rapport](poles-metier/09-Securite.md) |
| SEC2-05 | P0 | Suppression automatisée et gel légal non démontrés | [rapport](poles-metier/09-Securite.md) |
| SEC2-06 | P1 | Hashes et journaux de suppression fictifs | [rapport](poles-metier/09-Securite.md) |
| SEC2-07 | P1 | Droits marqués implémentés sans workflow démontré | [rapport](poles-metier/09-Securite.md) |
| SEC2-08 | P1 | Demandes individuelles fictives et échéances non validées | [rapport](poles-metier/09-Securite.md) |
| SEC2-09 | P0 | Accès sensibles et journal de lecture fictifs | [rapport](poles-metier/09-Securite.md) |
| SEC2-10 | P0 | Périmètres parent/enseignant/support à tester | [rapport](poles-metier/09-Securite.md) |
| SEC2-11 | P0 | Couverture et configuration sauvegardes non vérifiées | [rapport](poles-metier/09-Securite.md) |
| SEC2-12 | P1 | Route backup absente | [rapport](poles-metier/09-Securite.md) |
| SEC2-13 | P0 | Extraction schéma non équivalente à sauvegarde complète | [rapport](poles-metier/09-Securite.md) |
| SEC2-14 | P0 | Restauration intégrale non démontrée | [rapport](poles-metier/09-Securite.md) |
| SEC2-15 | P0 | RPO/RTO non mesurés ni approuvés | [rapport](poles-metier/09-Securite.md) |
| SEC2-16 | P0 | CI HTTP peut être ignorée avec succès | [rapport](poles-metier/09-Securite.md) |
| SEC2-17 | P1 | Test HTTP positif accepte zéro ligne propre | [rapport](poles-metier/09-Securite.md) |
| SEC2-18 | P0 | Supervision production et escalade non démontrées | [rapport](poles-metier/09-Securite.md) |
| SEC2-19 | P0 | Plan de continuité métier absent du périmètre inspecté | [rapport](poles-metier/09-Securite.md) |
| SEC2-20 | P1 | Procédures dégradées et réconciliation non démontrées | [rapport](poles-metier/09-Securite.md) |
| SEC2-21 | P0 | Formalités CNDP et transferts internationaux à qualifier | [rapport](poles-metier/09-Securite.md) |
| SEC2-22 | P1 | Restauration et réapplication des suppressions à concevoir | [rapport](poles-metier/09-Securite.md) |
| SEC2-23 | P1 | Dépendances fournisseurs et engagements non inventoriés contractuellement | [rapport](poles-metier/09-Securite.md) |
