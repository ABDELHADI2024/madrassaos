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


## Sources complémentaires REF003 et REF004

- [Base de données](04-BASE-DE-DONNEES.md) : eff479436d9c2de837330c2ca1ccb1f9c2a0e936
- [Sécurité RLS](05-SECURITE-RLS.md) : 63a476bbc383a426943d44f67be4a29d52ac521b

| ID source | Priorité | Constat et action source | Source |
|---|---|---|---|
| DB-REF-01 | P0 | 23 versions DEV seules, 2 Git seules — comparer statements et définitions effectives, sauvegarde, réconciliation revue ; ne pas réparer l'historique à l'aveugle | [rapport](04-BASE-DE-DONNEES.md) |
| DB-REF-02 | P0 | Double adhésion — modèle canonique validé, tests de parité des droits et isolation inter-écoles | [rapport](04-BASE-DE-DONNEES.md) |
| DB-REF-03 | P0 | RPC facture accessible anon — revue des helpers, moindre privilège, tests HTTP négatifs et concurrence | [rapport](04-BASE-DE-DONNEES.md) |
| DB-REF-04 | P0 | Finance SaaS/scolaire et caisse — vérifier atomicité, idempotence, soldes et migration caisse manquante ; tests authentifiés | [rapport](04-BASE-DE-DONNEES.md) |
| DB-REF-05 | P1 | 186 FK sans couverture — mesurer et indexer selon charge, vérifier plans | [rapport](04-BASE-DE-DONNEES.md) |
| DB-REF-06 | P1 | 25 search_path public — revue des corps, qualification et droits CREATE, tests | [rapport](04-BASE-DE-DONNEES.md) |
| DB-REF-07 | P1 | Double modèle SaaS — rapprochement financier et bascule contrôlée | [rapport](04-BASE-DE-DONNEES.md) |
| DB-REF-08 | P1 | Prospection publique — validation, anti-abus, tests | [rapport](04-BASE-DE-DONNEES.md) |
| DB-REF-09 | P2 | 3 paires d'index — vérifier dépendances puis retirer uniquement les index inutiles | [rapport](04-BASE-DE-DONNEES.md) |
| DB-REF-10 | P2 | Branding public — vérifier contrat de publication et minimisation | [rapport](04-BASE-DE-DONNEES.md) |
| DB-REF-11 | P3 | Documentation et conventions — nomenclature, dictionnaire des données, automatiser contrôle drift et inventaire | [rapport](04-BASE-DE-DONNEES.md) |
| SEC-REF-01 | P0 | Risque — Autorité hybride et adhésions vides — memberships, school_memberships, school_roles, role_permissions; v4_user_roles, has_school_membership — Cartographier les consommateurs, choisir référentiel canonique, migrer sans perte des droits/dates; tester révocation et absence de membership | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-02 | P0 | Risque — Élévation de privilèges et délégations — delegations, memberships, role_permissions, school_roles, v4_school_responsibilities; v4_has_role — Interdire auto-attribution, droits supérieurs, cascade; contrôler mandant, mandat, expiration, révocation et audit | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-03 | P0 | Risque — Autorité plateforme et profil — platform_admins, profiles, user_profiles; is_platform_admin, is_super_admin; school-context.ts, session-view.ts — Aligner les sources d'autorité, protéger champs privilégiés, vérifier MFA et audit; tester profil modifié et admin révoqué | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-04 | P0 | Risque — Contexte école ambigu — school-context.ts, session-view.ts; schools — Exiger school_id explicite pour mutation, refuser sélection invalide, revalider droits côté serveur; tester A/B et onglets concurrents | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-05 | P0 | Risque partiellement mitigé — Écritures financières directes — fee_class_prices, fee_types, invoices, payments, school_fee_schedules; school_invoices, school_payments, school_cash_registers — Grants table INSERT/UPDATE/DELETE absents sur cinq tables vérifiées; vérifier grants colonne et autres tables, imposer RPC atomiques et tests HTTP négatifs | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-06 | P0 | Confirmé (grant) — RPC facture anon et surcharge — sms_create_school_invoice OID 23697 vs 23135 — Révoquer EXECUTE anon/PUBLIC sur signature six paramètres après cartographie; conserver contrôle auth.uid, M05, tenant; arbitrer school_admin et surcharge; tester refus | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-07 | P0 | Risque — Finance SaaS vs scolaire — platform_billing_documents, platform_plans/subscriptions, saas_invoices/payments/subscriptions; v4_saas_subscriptions_scope — Choisir modèle SaaS canonique, séparer écritures et droits; tester DELETE owner et absence de droit finance scolaire sur SaaS | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-08 | P0 | Risque — Mutations académiques et approbations — academic_years, approval_requests — Restreindre DELETE et transitions, protéger année active et séparation demandeur/approbateur; tester membre simple | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-09 | P0 | Risque — Fonctions privilégiées — 77 SECURITY DEFINER, 70 EXECUTE authenticated, propriétaires privilégiés — Revue de flux par signature, dépendances, contrôle identité/tenant avant effet, grants minimaux, tests négatifs; distinguer triggers/helpers/RPC | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-10 | P0 | Risque — Confidentialité documents — storage.objects v4_school_docs_read, v3_school_docs_write; school_documents, school_document_grants, attendance_justifications — Vérifier lecture staff/teacher à l'échelle école, imposer relation dossier et catégorie, cohérence chemin/tenant, expiration des grants; tester documents RH/élèves étrangers | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-11 | P1 | Manquant — Groupe scolaire — school_groups, /group/page.tsx — Construire adhésions groupe indépendantes, rattachement consenti, agrégats, délégation explicite; tester groupe sans mandat | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-12 | P1 | Confirmé (état DEV) — Matrice granulaire non peuplée — role_permissions, memberships, school_memberships, delegations, v4_school_responsibilities — Définir scopes et seed contrôlé après validation; ne pas assimiler tables vides à absence de droits | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-13 | P1 | Risque — Module souscrit vs permission — module-guard.ts; M01/M14; v4_module_enabled — Contrôler abonnement et permission séparément sur chaque action; tester module désactivé et accès direct | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-14 | P1 | Risque — Invitations et métadonnées — auth/continue/page.tsx, saas_invitation_send_reservations; saas_manage_owner_invitation — Ne jamais autoriser via user_metadata; valider identité, cible, expiration, usage unique et transitions serveur | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-15 | P1 | Risque — Affectations enseignants et mutations pédagogiques — v4_teacher_can, class_subject_coefficients, homework_assignments, timetable_slots, classes, memberships — Valider école/classe/matière et dates; arbitrer liste matières vide, homeroom et affectations historiques; restreindre DELETE | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-16 | P1 | Risque — Relations famille et élève — is_parent_of_student, is_student_self, student_guardians, guardian_relationships, students — Unifier liens actifs, vérifier révocation sur les trois branches OR et cohérence tenant; tester parent A/B et élève | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-17 | P1 | Risque — Messages — messages, v3_messages_access — Limiter lecture/effacement aux participants et droits de modération; tester tiers école | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-18 | P1 | Risque — Prospects publics — v3_submit_saas_prospect — Valider champs, taille, anti-abus, limitation débit et journalisation sans données sensibles | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-19 | P1 | Confirmé — Mots de passe compromis — Supabase Auth advisor — Activer protection selon offre, vérifier configuration et tests; MFA pour rôles sensibles | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-20 | P1 | Non vérifié — Auth, sessions et Data API — Dashboard Auth/Data API; SSR cookies, SecureStore — Vérifier JWT, refresh, MFA, révocation, confirmations, rate limits, schémas exposés; tests HTTP sans mutation réelle | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-21 | P1 | Risque — search_path et privilèges complémentaires — 25 SECDEF search_path public (REF003), vues, grants colonnes/séquences/default ACL — Durcir chemins, qualifier objets, vérifier pg_temp, security_invoker et droits hérités | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-22 | P1 | Risque — Storage public et chemins — logos, school-assets, madrassaos-branding; legacy guards, v3_branding_upload — Limiter public aux assets autorisés, vérifier UUID chemin, permissions cumulées, MIME réel, taille, upsert et suppression | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-23 | P2 | À arbitrer — Catalogues globaux — legal_articles, modules, platform_plans — Valider publication intentionnelle et absence de données privées; conserver lecture globale si légitime | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-24 | P2 | À arbitrer — Branding public — v3_branding_public — Minimiser données, vérifier école active et publication intentionnelle; conserver anon si justifié | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-25 | P2 | À vérifier — Compteurs RLS sans politique — school_credit_counters, school_invoice_counters — Conserver deny-by-default si RPC seules; vérifier grants et accès effectif | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-26 | P2 | Confirmé — Extension vector dans public — extension vector — Évaluer déplacement vers schéma dédié et dépendances avant migration | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-27 | P2 | Risque UX — Routes et refus d'accès — session-view.ts, auth/continue/page.tsx, module-guard.ts — Harmoniser routes et messages, éviter fuite de contexte, tester navigation multi-rôle | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-28 | P1 | Manquant / non vérifié — Couverture pièces jointes — school-documents, massar-imports; justificatifs, devoirs, messages, avatars, RH — Inventorier usages et droits par catégorie; pas de bucket dédié obligatoire; liens signés courts et tests de révocation | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-29 | P3 | Dette documentaire — Traçabilité et critères d'analyse — REF004 A–E, rapports, 359 politiques — Uniformiser identifiants, distinguer preuves et hypothèses, conserver snapshot et tests de non-régression | [rapport](05-SECURITE-RLS.md) |
| SEC-REF-30 | P1 | Non vérifié — Recette de sécurité — RLS/RPC/Storage/Auth/PostgREST, toutes routes et Server Actions — Exécuter matrice JWT avec fixtures isolées, preuves de refus et absence d'effets; revue complète des chemins SECDEF | [rapport](05-SECURITE-RLS.md) |

## Consolidation par chantier

297 entrées sources (256 métier + 41 DB/RLS) rattachées une fois chacune à 50 chantiers. Ce sont des regroupements de travaux, pas 50 bugs uniques prouvés. Priorité chantier = priorité maximale des sources, conservatrice ; aucune baisse automatique. Les priorités mixtes P2/P3 des lignes finance restent P2. Les 3 lignes DOC-P1/P2/P3 sont des phases et non des anomalies. GOV-R1/R2 sont des paragraphes composites. Les catégories automatiques ci-dessous sont indicatives, non preuves d'exploitation.

| Priorité | Entrées brutes | Chantiers |
|---|---:|---:|
| P0 | 123 | 40 |
| P1 | 143 | 9 |
| P2 | 29 | 0 |
| P3 | 2 | 1 |

| ID | Priorité | LOT principal | LOTS associés | Chantier | Sources | Critère d'acceptation cible |
|---|---|---|---|---|---|---|
| EC-001 | P0 | 02 | 01,16 | Drift et migration | DB-REF-01 | Comparer statements, sauvegarde restaurée et parité schéma sans perte |
| EC-002 | P0 | 03 | 02,06,16 | Autorité canonique et permissions | GOV-R1, SEC1-05, SEC1-06, SEC1-07, SEC1-08, SEC-REF-01, SEC-REF-02, SEC-REF-12, DB-REF-02 | Parité droits, aucune auto-attribution, révocation et atomicité |
| EC-003 | P0 | 03 | 02,04,16 | Autorité plateforme et invitations | SEC1-04, SEC-REF-03, SEC-REF-14, DOC2-08 | Admin révoqué refusé, metadata non autoritative, invitation unique |
| EC-004 | P0 | 03 | 02,06,09,10,15,16 | Contexte tenant et activation | SEC1-09, SEC1-10, SEC1-11, SEC1-12, SEC1-22, SEC-REF-04, SEC-REF-13, SEC-REF-27, DOC1-03, LOG1-09 | JWT A/B, contexte invalide et module désactivé refusés, cache purgé |
| EC-005 | P0 | 02 | 03,16 | SECDEF, grants et RLS | SEC-REF-09, SEC-REF-21, DB-REF-06, SEC-REF-25, SEC-REF-26 | Revue signatures, droits minimaux, refus anon et accès compteurs |
| EC-006 | P0 | 02 | 03,15,16 | Auth MFA et sessions | SEC1-01, SEC1-02, SEC1-03, SEC1-13, SEC1-21, SEC-REF-19, SEC-REF-20 | AAL2 serveur, récupération, révocation et erreurs sûres |
| EC-007 | P0 | 08 | 02,16 | Écritures financières et RPC facture | FIN1-05, FIN1-07, SEC-REF-05, SEC-REF-06, DB-REF-03 | Refus HTTP direct, RPC atomique, signatures non ambiguës |
| EC-008 | P0 | 04 | 02,08,16 | SaaS canonique séparé | SEC-REF-07, DB-REF-07, PIL1-04 | Factures et abonnements rapprochés, agrégats devise, droits séparés |
| EC-009 | P0 | 06 | 02,03,07,16 | Années et approbations | SEC-REF-08, SEC1-17, SEC1-18, PED-R4, PED-R20 | Année protégée, approbateur distinct, rollover et historique |
| EC-010 | P0 | 13 | 02,03,09,10,11,12,15,16 | Fichiers privés | SEC-REF-10, SEC-REF-28, DOC1-01, DOC1-02, DOC1-04, DOC1-05, DOC1-07, DOC1-08, DOC1-09, COM2-01, RH2-12 | Upload réel, validation contenu, nettoyage, lien signé, révocation A/B |
| EC-011 | P1 | 05 | 03,04,16 | Groupe réel | SEC-REF-11, PIL1-09 | Rattachement consenti, mandat et agrégats autorisés |
| EC-012 | P0 | 06 | 03,07,08,09,10,16 | Inscriptions et familles | PED-R1, PED-R3, SEC-REF-16, PIL1-05 | Inscription annuelle canonique, révocation toutes branches parent |
| EC-013 | P0 | 06 | 07,13,16 | Admissions | PED-R2, PED-R5, PED-R8 | Conversion idempotente, rollback, transitions et capacité |
| EC-014 | P0 | 07 | 10,16 | Appel et justificatifs | PED-R11, PED-R14, PED-R15, COM1-02, COM1-10 | Appel journalier/séance, clé correcte, décision autorisée |
| EC-015 | P0 | 07 | 09,10,13,16 | Devoirs et LMS | PED-R16, PED-R21, PED-R27, COM1-03, COM1-04, COM1-06 | Créer publier rendre corriger avec fichier privé et droits classe |
| EC-016 | P0 | 07 | 09,10,16 | Notes et bulletins | PED-R7, PED-R9, PED-R10, PED-R12, PED-R17, PED-R18, COM1-05 | Calcul pondéré, mapping SQL, note zéro, visa et publication |
| EC-017 | P1 | 07 | 06,10,16 | Planning examens compétences | PED-R6, PED-R13, PED-R23, PED-R24, SEC-REF-15 | Conflits horaires refusés, affectations datées, données persistantes |
| EC-018 | P0 | 07 | 02,10,16 | Discipline et orientation | PED-R22, PED-R25, PED-R26 | Accès limité, historique et recours, mineurs protégés |
| EC-019 | P0 | 08 | 06,14,16 | Tarifs échéances avoirs paiements | FIN1-01, FIN1-02, FIN1-03, FIN1-04, FIN1-06, FIN1-08, FIN1-09, FIN1-13 | 500 DH = 50000 centimes, échéances par élève, overdue encaissable, reverse idempotent |
| EC-020 | P0 | 08 | 02,16 | Caisse et dépenses | DB-REF-04, FIN2-01, FIN2-02, FIN2-03, FIN2-04, FIN2-05 | Concurrence clôture/encaissement, mouvements et contrepassations équilibrés |
| EC-021 | P0 | 08 | 12,13,16 | Comptabilité et budgets | FIN2-06, FIN2-07, FIN2-08, FIN2-10, FIN1-10 | Écritures persistantes, rapprochement et validation expert |
| EC-022 | P0 | 09 | 03,06,07,08,15,16 | Portail parent | COM1-01, COM1-12 | Enfants liés uniquement, contexte explicite et demandes persistantes |
| EC-023 | P1 | 10 | 03,07,15,16 | Portails enseignant élève | COM1-09, COM1-11 | Affectations école année classe et refus hors périmètre |
| EC-024 | P0 | 11 | 02,09,10,13,16 | Messagerie annonces | COM1-07, COM1-08, COM2-11, SEC-REF-17 | Participants et audience contrôlés, modération autorisée |
| EC-025 | P0 | 11 | 02,13,15,16 | Notifications outbox | COM2-02, COM2-03, COM2-04, COM2-05, COM2-06, COM2-07, PED-R19, FIN1-11, DOC2-06, DOC2-07 | Événement unique, audience, journal immuable, retries et reçus |
| EC-026 | P1 | 11 | 06,12,16 | Calendrier événements enquêtes | COM2-08, COM2-09, COM2-10, PIL2-09 | Calendrier, inscriptions, consentements et anonymat |
| EC-027 | P0 | 12 | 06,08,16 | Cantine | LOG1-02, LOG1-03, LOG1-05, LOG1-11 | Menu réservation consommation capacité et facture sans doublon |
| EC-028 | P0 | 12 | 06,16 | Transport | LOG1-04, LOG1-06 | Lignes et affectations canoniques, pointage réel et capacité |
| EC-029 | P0 | 12 | 16 | Bibliothèque | LOG1-07, LOG1-08, LOG1-12 | Prêt retour atomiques, stock exact, concurrence |
| EC-030 | P0 | 12 | 02,13,16 | Santé | LOG1-10, LOG2-01, LOG2-02, LOG2-03 | Rôles santé, consentement, stock et visites, validation professionnelle |
| EC-031 | P0 | 12 | 06,08,16 | Activités garderie | LOG2-04, LOG2-05, LOG2-06, LOG2-07 | Inscription capacité présence retrait autorisé et tarifs |
| EC-032 | P0 | 12 | 06,08,16 | Patrimoine salles visiteurs | LOG2-08, LOG2-09, LOG2-10, LOG2-11, LOG2-12, LOG2-13 | Inventaire maintenance réservation sans conflit et confidentialité |
| EC-033 | P0 | 12 | 02,03,13,16 | RH contrats temps | RH1-01, RH1-02, RH1-03, RH1-04, RH1-05, RH1-06, RH1-07, RH1-08, RH1-09, RH1-10 | Contrats versionnés, congés validés, tenant et confidentialité |
| EC-034 | P0 | 12 | 08,13,16 | Paie et développement RH | RH2-01, RH2-02, RH2-03, RH2-04, RH2-05, RH2-06, RH2-07, RH2-08, RH2-09, RH2-10, RH2-11 | Barèmes validés, clôture atomique, bulletins privés, recrutement réel |
| EC-035 | P0 | 06 | 04,05,07,08,12,16 | KPI fiables | PIL1-01, PIL1-02, PIL1-03, PIL1-06, PIL1-07, PIL1-08, PIL1-14 | KPI année statut tenant, agrégats complets, zéro distinct erreur |
| EC-036 | P1 | 13 | 06,16 | Rapports exports diffusion | PIL1-10, PIL1-11, PIL1-12, PIL1-13, PIL1-17 | Exports autorisés, typage PDF et planification |
| EC-037 | P0 | 06 | 03,11,16 | Tâches objectifs qualité | GOV-R2, PIL2-03, PIL2-04, PIL2-05, PIL2-06, PIL2-07, PIL2-08, PIL2-12, PIL2-14 | Assignation tenant, transitions, preuves, escalade et efficacité |
| EC-038 | P0 | 06 | 02,11,13,16 | Risques incidents conformité | PIL2-01, PIL2-02, PIL2-10, PIL2-11, PIL2-13 | Registre confidentiel et référentiel pays validé |
| EC-039 | P0 | 13 | 02,06,16 | Massar imports | DOC1-06, DOC1-13, DOC1-14, DOC1-15, DOC1-16, DOC1-17, DOC1-18, DOC1-20, DOC2-04, DOC2-05, DOC2-11, DOC2-12, DOC2-13, DOC2-14, DOC2-15, DOC2-17 | Format autorisé, preview réelle, collisions, commit idempotent et rejets |
| EC-040 | P1 | 13 | 02,16 | Attestations PDF signatures | DOC1-10, DOC1-11, DOC1-12 | Modèle versionné, PDF réel et validation approuvée |
| EC-041 | P0 | 13 | 02,08,16 | API webhooks paiement externe | DOC1-19, DOC2-01, DOC2-02, DOC2-03, DOC2-09, DOC2-10, DOC2-16 | Webhook signé, inbox durable, secrets serveur et rejeu sans double paiement |
| EC-042 | P1 | 04 | 02,13,14,16 | Prospection et branding public | DB-REF-08, DB-REF-10, SEC-REF-18, SEC-REF-22, SEC-REF-23, SEC-REF-24 | Anti-abus, minimisation, école active et publication intentionnelle |
| EC-043 | P0 | 02 | 03,13,16 | Confidentialité et consentements | SEC2-01, SEC2-02, SEC2-03, SEC2-04, SEC2-05, SEC2-06, SEC2-07, SEC2-08, SEC2-09, SEC2-10, SEC2-21, SEC2-22 | Classification, révocation, gel légal, demandes et suppression après validation locale |
| EC-044 | P0 | 02 | 03,16 | Audit et alertes | SEC1-14, SEC1-15, SEC1-16, SEC1-19, SEC1-20 | Journal serveur fiable, acteur décision export et alerte réelle |
| EC-045 | P0 | 16 | 02,03,15 | Recette authentifiée CI | SEC2-16, SEC2-17, SEC-REF-30 | CI échoue si fixtures absentes, positif exige ligne, négatifs sans effet |
| EC-046 | P0 | 16 | 02,04,13 | Sauvegarde restauration continuité | SEC2-11, SEC2-12, SEC2-13, SEC2-14, SEC2-15, SEC2-18, SEC2-19, SEC2-20, SEC2-23 | Restauration isolée DB Auth Storage, RPO RTO mesurés et exercice |
| EC-047 | P1 | 02 | 16 | Index performance | DB-REF-05, DB-REF-09 | Mesurer plans et charge, retirer doublons seulement après vérification |
| EC-048 | P0 | 14 | 01,06,07,08,09,10,11,12,13,15,16 | Horizon DH routes erreurs | FIN1-14, FIN2-09, FIN2-11, COM1-14, COM2-12, LOG1-01, LOG1-13, LOG1-15, LOG2-14, RH1-12, RH1-13, RH2-13, RH2-14, PIL1-15, PIL1-16, PIL2-15, PIL2-16, DOC1-21, DOC1-22, DOC2-18 | Cartes alphabétiques DH FR AR EN RTL, états vides, pagination, accessibilité, aucun succès fictif |
| EC-049 | P1 | 15 | 09,10,11,13,14,16 | Mobile transversal | PED-R28, FIN1-12, COM1-13, LOG1-14, LOG2-15, RH1-11 | Android iOS réels, session contexte, fichiers privés et notifications |
| EC-050 | P3 | 01 | 16 | Référentiel traçabilité | DB-REF-11, SEC-REF-29 | Catalogue selon preuves, conventions et liens commit/test |

## Traçabilité inverse

| Source | Chantier | Nature indicative |
|---|---|---|
| GOV-R1 | EC-002 | Écart à qualifier |
| GOV-R2 | EC-037 | Maquette |
| PED-R1 | EC-012 | Risque / preuve manquante |
| PED-R2 | EC-013 | Risque / preuve manquante |
| PED-R3 | EC-012 | Écart à qualifier |
| PED-R4 | EC-009 | Absence / incompatibilité |
| PED-R5 | EC-013 | Maquette |
| PED-R6 | EC-017 | Risque / preuve manquante |
| PED-R7 | EC-016 | Risque / preuve manquante |
| PED-R8 | EC-013 | Risque / preuve manquante |
| PED-R9 | EC-016 | Risque / preuve manquante |
| PED-R10 | EC-016 | Risque / preuve manquante |
| PED-R11 | EC-014 | Écart à qualifier |
| PED-R12 | EC-016 | Risque / preuve manquante |
| PED-R13 | EC-017 | Écart à qualifier |
| PED-R14 | EC-014 | Écart à qualifier |
| PED-R15 | EC-014 | Écart à qualifier |
| PED-R16 | EC-015 | Risque / preuve manquante |
| PED-R17 | EC-016 | Écart à qualifier |
| PED-R18 | EC-016 | Absence / incompatibilité |
| PED-R19 | EC-025 | Risque / preuve manquante |
| PED-R20 | EC-009 | Risque / preuve manquante |
| PED-R21 | EC-015 | Écart à qualifier |
| PED-R22 | EC-018 | Écart à qualifier |
| PED-R23 | EC-017 | Maquette |
| PED-R24 | EC-017 | Absence / incompatibilité |
| PED-R25 | EC-018 | Risque / preuve manquante |
| PED-R26 | EC-018 | Écart à qualifier |
| PED-R27 | EC-015 | Écart à qualifier |
| PED-R28 | EC-049 | Écart à qualifier |
| FIN1-01 | EC-019 | Absence / incompatibilité |
| FIN1-02 | EC-019 | Écart à qualifier |
| FIN1-03 | EC-019 | Écart à qualifier |
| FIN1-04 | EC-019 | Écart à qualifier |
| FIN1-05 | EC-007 | Écart à qualifier |
| FIN1-06 | EC-019 | Écart à qualifier |
| FIN1-07 | EC-007 | Écart à qualifier |
| FIN1-08 | EC-019 | Écart à qualifier |
| FIN1-09 | EC-019 | Risque / preuve manquante |
| FIN1-10 | EC-021 | Écart à qualifier |
| FIN1-11 | EC-025 | Écart à qualifier |
| FIN1-12 | EC-049 | Risque / preuve manquante |
| FIN1-13 | EC-019 | Écart à qualifier |
| FIN1-14 | EC-048 | Écart à qualifier |
| FIN2-01 | EC-020 | Absence / incompatibilité |
| FIN2-02 | EC-020 | Risque / preuve manquante |
| FIN2-03 | EC-020 | Risque / preuve manquante |
| FIN2-04 | EC-020 | Risque / preuve manquante |
| FIN2-05 | EC-020 | Risque / preuve manquante |
| FIN2-06 | EC-021 | Maquette |
| FIN2-07 | EC-021 | Écart à qualifier |
| FIN2-08 | EC-021 | Écart à qualifier |
| FIN2-09 | EC-048 | Écart à qualifier |
| FIN2-10 | EC-021 | Écart à qualifier |
| FIN2-11 | EC-048 | Écart à qualifier |
| COM1-01 | EC-022 | Maquette |
| COM1-02 | EC-014 | Absence / incompatibilité |
| COM1-03 | EC-015 | Absence / incompatibilité |
| COM1-04 | EC-015 | Absence / incompatibilité |
| COM1-05 | EC-016 | Écart à qualifier |
| COM1-06 | EC-015 | Écart à qualifier |
| COM1-07 | EC-024 | Absence / incompatibilité |
| COM1-08 | EC-024 | Écart à qualifier |
| COM1-09 | EC-023 | Écart à qualifier |
| COM1-10 | EC-014 | Absence / incompatibilité |
| COM1-11 | EC-023 | Écart à qualifier |
| COM1-12 | EC-022 | Absence / incompatibilité |
| COM1-13 | EC-049 | Écart à qualifier |
| COM1-14 | EC-048 | Écart à qualifier |
| COM2-01 | EC-010 | Écart à qualifier |
| COM2-02 | EC-025 | Absence / incompatibilité |
| COM2-03 | EC-025 | Absence / incompatibilité |
| COM2-04 | EC-025 | Écart à qualifier |
| COM2-05 | EC-025 | Écart à qualifier |
| COM2-06 | EC-025 | Écart à qualifier |
| COM2-07 | EC-025 | Absence / incompatibilité |
| COM2-08 | EC-026 | Absence / incompatibilité |
| COM2-09 | EC-026 | Maquette |
| COM2-10 | EC-026 | Absence / incompatibilité |
| COM2-11 | EC-024 | Risque / preuve manquante |
| COM2-12 | EC-048 | Écart à qualifier |
| LOG1-01 | EC-048 | Maquette |
| LOG1-02 | EC-027 | Absence / incompatibilité |
| LOG1-03 | EC-027 | Absence / incompatibilité |
| LOG1-04 | EC-028 | Absence / incompatibilité |
| LOG1-05 | EC-027 | Risque / preuve manquante |
| LOG1-06 | EC-028 | Écart à qualifier |
| LOG1-07 | EC-029 | Écart à qualifier |
| LOG1-08 | EC-029 | Écart à qualifier |
| LOG1-09 | EC-004 | Écart à qualifier |
| LOG1-10 | EC-030 | Maquette |
| LOG1-11 | EC-027 | Écart à qualifier |
| LOG1-12 | EC-029 | Absence / incompatibilité |
| LOG1-13 | EC-048 | Absence / incompatibilité |
| LOG1-14 | EC-049 | Écart à qualifier |
| LOG1-15 | EC-048 | Maquette |
| LOG2-01 | EC-030 | Maquette |
| LOG2-02 | EC-030 | Maquette |
| LOG2-03 | EC-030 | Maquette |
| LOG2-04 | EC-031 | Écart à qualifier |
| LOG2-05 | EC-031 | Écart à qualifier |
| LOG2-06 | EC-031 | Absence / incompatibilité |
| LOG2-07 | EC-031 | Écart à qualifier |
| LOG2-08 | EC-032 | Maquette |
| LOG2-09 | EC-032 | Écart à qualifier |
| LOG2-10 | EC-032 | Absence / incompatibilité |
| LOG2-11 | EC-032 | Risque / preuve manquante |
| LOG2-12 | EC-032 | Absence / incompatibilité |
| LOG2-13 | EC-032 | Écart à qualifier |
| LOG2-14 | EC-048 | Écart à qualifier |
| LOG2-15 | EC-049 | Écart à qualifier |
| RH1-01 | EC-033 | Écart à qualifier |
| RH1-02 | EC-033 | Écart à qualifier |
| RH1-03 | EC-033 | Écart à qualifier |
| RH1-04 | EC-033 | Risque / preuve manquante |
| RH1-05 | EC-033 | Écart à qualifier |
| RH1-06 | EC-033 | Écart à qualifier |
| RH1-07 | EC-033 | Écart à qualifier |
| RH1-08 | EC-033 | Écart à qualifier |
| RH1-09 | EC-033 | Écart à qualifier |
| RH1-10 | EC-033 | Absence / incompatibilité |
| RH1-11 | EC-049 | Écart à qualifier |
| RH1-12 | EC-048 | Écart à qualifier |
| RH1-13 | EC-048 | Risque / preuve manquante |
| RH2-01 | EC-034 | Écart à qualifier |
| RH2-02 | EC-034 | Écart à qualifier |
| RH2-03 | EC-034 | Écart à qualifier |
| RH2-04 | EC-034 | Écart à qualifier |
| RH2-05 | EC-034 | Écart à qualifier |
| RH2-06 | EC-034 | Maquette |
| RH2-07 | EC-034 | Écart à qualifier |
| RH2-08 | EC-034 | Maquette |
| RH2-09 | EC-034 | Écart à qualifier |
| RH2-10 | EC-034 | Absence / incompatibilité |
| RH2-11 | EC-034 | Écart à qualifier |
| RH2-12 | EC-010 | Écart à qualifier |
| RH2-13 | EC-048 | Écart à qualifier |
| RH2-14 | EC-048 | Écart à qualifier |
| PIL1-01 | EC-035 | Écart à qualifier |
| PIL1-02 | EC-035 | Risque / preuve manquante |
| PIL1-03 | EC-035 | Risque / preuve manquante |
| PIL1-04 | EC-008 | Risque / preuve manquante |
| PIL1-05 | EC-012 | Écart à qualifier |
| PIL1-06 | EC-035 | Écart à qualifier |
| PIL1-07 | EC-035 | Absence / incompatibilité |
| PIL1-08 | EC-035 | Absence / incompatibilité |
| PIL1-09 | EC-011 | Maquette |
| PIL1-10 | EC-036 | Absence / incompatibilité |
| PIL1-11 | EC-036 | Écart à qualifier |
| PIL1-12 | EC-036 | Écart à qualifier |
| PIL1-13 | EC-036 | Absence / incompatibilité |
| PIL1-14 | EC-035 | Écart à qualifier |
| PIL1-15 | EC-048 | Écart à qualifier |
| PIL1-16 | EC-048 | Écart à qualifier |
| PIL1-17 | EC-036 | Écart à qualifier |
| PIL2-01 | EC-038 | Maquette |
| PIL2-02 | EC-038 | Risque / preuve manquante |
| PIL2-03 | EC-037 | Écart à qualifier |
| PIL2-04 | EC-037 | Écart à qualifier |
| PIL2-05 | EC-037 | Écart à qualifier |
| PIL2-06 | EC-037 | Écart à qualifier |
| PIL2-07 | EC-037 | Écart à qualifier |
| PIL2-08 | EC-037 | Absence / incompatibilité |
| PIL2-09 | EC-026 | Écart à qualifier |
| PIL2-10 | EC-038 | Risque / preuve manquante |
| PIL2-11 | EC-038 | Écart à qualifier |
| PIL2-12 | EC-037 | Écart à qualifier |
| PIL2-13 | EC-038 | Absence / incompatibilité |
| PIL2-14 | EC-037 | Écart à qualifier |
| PIL2-15 | EC-048 | Écart à qualifier |
| PIL2-16 | EC-048 | Écart à qualifier |
| DOC1-01 | EC-010 | Écart à qualifier |
| DOC1-02 | EC-010 | Écart à qualifier |
| DOC1-03 | EC-004 | Écart à qualifier |
| DOC1-04 | EC-010 | Risque / preuve manquante |
| DOC1-05 | EC-010 | Risque / preuve manquante |
| DOC1-06 | EC-039 | Maquette |
| DOC1-07 | EC-010 | Absence / incompatibilité |
| DOC1-08 | EC-010 | Risque / preuve manquante |
| DOC1-09 | EC-010 | Écart à qualifier |
| DOC1-10 | EC-040 | Absence / incompatibilité |
| DOC1-11 | EC-040 | Absence / incompatibilité |
| DOC1-12 | EC-040 | Écart à qualifier |
| DOC1-13 | EC-039 | Absence / incompatibilité |
| DOC1-14 | EC-039 | Absence / incompatibilité |
| DOC1-15 | EC-039 | Écart à qualifier |
| DOC1-16 | EC-039 | Absence / incompatibilité |
| DOC1-17 | EC-039 | Écart à qualifier |
| DOC1-18 | EC-039 | Écart à qualifier |
| DOC1-19 | EC-041 | Risque / preuve manquante |
| DOC1-20 | EC-039 | Écart à qualifier |
| DOC1-21 | EC-048 | Écart à qualifier |
| DOC1-22 | EC-048 | Écart à qualifier |
| DOC2-01 | EC-041 | Absence / incompatibilité |
| DOC2-02 | EC-041 | Écart à qualifier |
| DOC2-03 | EC-041 | Risque / preuve manquante |
| DOC2-04 | EC-039 | Absence / incompatibilité |
| DOC2-05 | EC-039 | Écart à qualifier |
| DOC2-06 | EC-025 | Absence / incompatibilité |
| DOC2-07 | EC-025 | Écart à qualifier |
| DOC2-08 | EC-003 | Risque / preuve manquante |
| DOC2-09 | EC-041 | Absence / incompatibilité |
| DOC2-10 | EC-041 | Risque / preuve manquante |
| DOC2-11 | EC-039 | Absence / incompatibilité |
| DOC2-12 | EC-039 | Absence / incompatibilité |
| DOC2-13 | EC-039 | Risque / preuve manquante |
| DOC2-14 | EC-039 | Absence / incompatibilité |
| DOC2-15 | EC-039 | Risque / preuve manquante |
| DOC2-16 | EC-041 | Écart à qualifier |
| DOC2-17 | EC-039 | Écart à qualifier |
| DOC2-18 | EC-048 | Risque / preuve manquante |
| SEC1-01 | EC-006 | Risque / preuve manquante |
| SEC1-02 | EC-006 | Écart à qualifier |
| SEC1-03 | EC-006 | Risque / preuve manquante |
| SEC1-04 | EC-003 | Écart à qualifier |
| SEC1-05 | EC-002 | Écart à qualifier |
| SEC1-06 | EC-002 | Écart à qualifier |
| SEC1-07 | EC-002 | Écart à qualifier |
| SEC1-08 | EC-002 | Écart à qualifier |
| SEC1-09 | EC-004 | Écart à qualifier |
| SEC1-10 | EC-004 | Écart à qualifier |
| SEC1-11 | EC-004 | Absence / incompatibilité |
| SEC1-12 | EC-004 | Écart à qualifier |
| SEC1-13 | EC-006 | Risque / preuve manquante |
| SEC1-14 | EC-044 | Écart à qualifier |
| SEC1-15 | EC-044 | Risque / preuve manquante |
| SEC1-16 | EC-044 | Maquette |
| SEC1-17 | EC-009 | Écart à qualifier |
| SEC1-18 | EC-009 | Écart à qualifier |
| SEC1-19 | EC-044 | Écart à qualifier |
| SEC1-20 | EC-044 | Risque / preuve manquante |
| SEC1-21 | EC-006 | Écart à qualifier |
| SEC1-22 | EC-004 | Écart à qualifier |
| SEC2-01 | EC-043 | Écart à qualifier |
| SEC2-02 | EC-043 | Maquette |
| SEC2-03 | EC-043 | Écart à qualifier |
| SEC2-04 | EC-043 | Maquette |
| SEC2-05 | EC-043 | Risque / preuve manquante |
| SEC2-06 | EC-043 | Maquette |
| SEC2-07 | EC-043 | Écart à qualifier |
| SEC2-08 | EC-043 | Écart à qualifier |
| SEC2-09 | EC-043 | Maquette |
| SEC2-10 | EC-043 | Risque / preuve manquante |
| SEC2-11 | EC-046 | Risque / preuve manquante |
| SEC2-12 | EC-046 | Absence / incompatibilité |
| SEC2-13 | EC-046 | Écart à qualifier |
| SEC2-14 | EC-046 | Risque / preuve manquante |
| SEC2-15 | EC-046 | Écart à qualifier |
| SEC2-16 | EC-045 | Écart à qualifier |
| SEC2-17 | EC-045 | Écart à qualifier |
| SEC2-18 | EC-046 | Risque / preuve manquante |
| SEC2-19 | EC-046 | Absence / incompatibilité |
| SEC2-20 | EC-046 | Risque / preuve manquante |
| SEC2-21 | EC-043 | Écart à qualifier |
| SEC2-22 | EC-043 | Écart à qualifier |
| SEC2-23 | EC-046 | Écart à qualifier |
| DB-REF-01 | EC-001 | Écart à qualifier |
| DB-REF-02 | EC-002 | Écart à qualifier |
| DB-REF-03 | EC-007 | Écart à qualifier |
| DB-REF-04 | EC-020 | Écart à qualifier |
| DB-REF-05 | EC-047 | Écart à qualifier |
| DB-REF-06 | EC-005 | Écart à qualifier |
| DB-REF-07 | EC-008 | Écart à qualifier |
| DB-REF-08 | EC-042 | Écart à qualifier |
| DB-REF-09 | EC-047 | Écart à qualifier |
| DB-REF-10 | EC-042 | Écart à qualifier |
| DB-REF-11 | EC-050 | Écart à qualifier |
| SEC-REF-01 | EC-002 | Risque / preuve manquante |
| SEC-REF-02 | EC-002 | Risque / preuve manquante |
| SEC-REF-03 | EC-003 | Risque / preuve manquante |
| SEC-REF-04 | EC-004 | Risque / preuve manquante |
| SEC-REF-05 | EC-007 | Risque / preuve manquante |
| SEC-REF-06 | EC-007 | Constat snapshot |
| SEC-REF-07 | EC-008 | Risque / preuve manquante |
| SEC-REF-08 | EC-009 | Risque / preuve manquante |
| SEC-REF-09 | EC-005 | Risque / preuve manquante |
| SEC-REF-10 | EC-010 | Risque / preuve manquante |
| SEC-REF-11 | EC-011 | Écart à qualifier |
| SEC-REF-12 | EC-002 | Constat snapshot |
| SEC-REF-13 | EC-004 | Risque / preuve manquante |
| SEC-REF-14 | EC-003 | Risque / preuve manquante |
| SEC-REF-15 | EC-017 | Risque / preuve manquante |
| SEC-REF-16 | EC-012 | Risque / preuve manquante |
| SEC-REF-17 | EC-024 | Risque / preuve manquante |
| SEC-REF-18 | EC-042 | Risque / preuve manquante |
| SEC-REF-19 | EC-006 | Constat snapshot |
| SEC-REF-20 | EC-006 | Risque / preuve manquante |
| SEC-REF-21 | EC-005 | Risque / preuve manquante |
| SEC-REF-22 | EC-042 | Risque / preuve manquante |
| SEC-REF-23 | EC-042 | Écart à qualifier |
| SEC-REF-24 | EC-042 | Écart à qualifier |
| SEC-REF-25 | EC-005 | Risque / preuve manquante |
| SEC-REF-26 | EC-005 | Constat snapshot |
| SEC-REF-27 | EC-004 | Risque / preuve manquante |
| SEC-REF-28 | EC-010 | Risque / preuve manquante |
| SEC-REF-29 | EC-050 | Écart à qualifier |
| SEC-REF-30 | EC-045 | Risque / preuve manquante |

## Rattachement aux 16 LOTS

| LOT | Chantiers principaux | Chantiers associés |
|---|---|---|
| 01 | EC-050 | EC-001, EC-048 |
| 02 | EC-001, EC-005, EC-006, EC-043, EC-044, EC-047 | EC-002, EC-003, EC-004, EC-007, EC-008, EC-009, EC-010, EC-018, EC-020, EC-024, EC-025, EC-030, EC-033, EC-038, EC-039, EC-040, EC-041, EC-042, EC-045, EC-046 |
| 03 | EC-002, EC-003, EC-004 | EC-005, EC-006, EC-009, EC-010, EC-011, EC-012, EC-022, EC-023, EC-033, EC-037, EC-043, EC-044, EC-045 |
| 04 | EC-008, EC-042 | EC-003, EC-011, EC-035, EC-046 |
| 05 | EC-011 | EC-035 |
| 06 | EC-009, EC-012, EC-013, EC-035, EC-037, EC-038 | EC-002, EC-004, EC-017, EC-019, EC-022, EC-026, EC-027, EC-028, EC-031, EC-032, EC-036, EC-039, EC-048 |
| 07 | EC-014, EC-015, EC-016, EC-017, EC-018 | EC-009, EC-012, EC-013, EC-022, EC-023, EC-035, EC-048 |
| 08 | EC-007, EC-019, EC-020, EC-021 | EC-008, EC-012, EC-022, EC-027, EC-031, EC-032, EC-034, EC-035, EC-041, EC-048 |
| 09 | EC-022 | EC-004, EC-010, EC-012, EC-015, EC-016, EC-024, EC-048, EC-049 |
| 10 | EC-023 | EC-004, EC-010, EC-012, EC-014, EC-015, EC-016, EC-017, EC-018, EC-024, EC-048, EC-049 |
| 11 | EC-024, EC-025, EC-026 | EC-010, EC-037, EC-038, EC-048, EC-049 |
| 12 | EC-027, EC-028, EC-029, EC-030, EC-031, EC-032, EC-033, EC-034 | EC-010, EC-021, EC-026, EC-035, EC-048 |
| 13 | EC-010, EC-036, EC-039, EC-040, EC-041 | EC-013, EC-015, EC-021, EC-024, EC-025, EC-030, EC-033, EC-034, EC-038, EC-042, EC-043, EC-046, EC-048, EC-049 |
| 14 | EC-048 | EC-019, EC-042, EC-049 |
| 15 | EC-049 | EC-004, EC-006, EC-010, EC-022, EC-023, EC-025, EC-045, EC-048 |
| 16 | EC-045, EC-046 | EC-001, EC-002, EC-003, EC-004, EC-005, EC-006, EC-007, EC-008, EC-009, EC-010, EC-011, EC-012, EC-013, EC-014, EC-015, EC-016, EC-017, EC-018, EC-019, EC-020, EC-021, EC-022, EC-023, EC-024, EC-025, EC-026, EC-027, EC-028, EC-029, EC-030, EC-031, EC-032, EC-033, EC-034, EC-035, EC-036, EC-037, EC-038, EC-039, EC-040, EC-041, EC-042, EC-043, EC-044, EC-047, EC-048, EC-049, EC-050 |

## Dépendances et séquencement proposé

- Vague 0 : EC-001, EC-045, EC-046, EC-050 — point de retour, fixtures isolées, CI bloquante et référentiel. Aucun changement DEV avant validation du point de retour.
- Vague 1 : EC-002 à EC-006, EC-009, EC-043, EC-044 — autorité, contexte, RLS, Auth, approbations et audit ; dépend de V0. EC-047 peut être étudié en parallèle, sans suppression.
- Vague 2 : EC-007, EC-008, EC-011 à EC-014, EC-019, EC-020 — référentiels, groupe, admissions, appel et finance ; dépend de V1. EC-012 avant EC-013/014/019 ; EC-007 avant EC-019/020.
- Vague 3 : EC-010, EC-015 à EC-018, EC-022 à EC-026, EC-039 à EC-042 — documents privés, pédagogie, portails, communication et intégrations ; EC-010 avant uploads, EC-012 avant portails, EC-019/020 avant paiement externe.
- Vague 4 : EC-021, EC-027 à EC-038 — services secondaires, RH et pilotage ; dépend des référentiels et contrats finance/documents ; EC-033 avant EC-034, sources métier avant KPI.
- Vague 5 : EC-048/049 et recette finale EC-045/046 — UX/mobile transversaux dès les premières vagues, validation finale après parcours métier. Pas de production tant que P0 applicables ouverts ; modules non prêts désactivés, sans accès direct. Les vagues ne sont pas de nouveaux LOTS.

## Arbitrages à valider avant implémentation

| Sujet | Proposition à arbitrer | Chantiers |
|---|---|---|
| Modèles historiques | Canonique après inventaire consommateurs et données, migration réversible | EC-001/002/008/012 |
| Groupe | Une école dans un groupe à la fois, consentement et mandat explicites | EC-011 |
| Finance | Centimes internes, DH affiché, caisse immuable après clôture, contrepassation | EC-019/020/021 |
| Pédagogie | Inscription annuelle, pondération par matière, visa et publication | EC-012/016 |
| Fichiers | Catégories privées, droits objet, durée et nettoyage ; bucket dédié non obligatoire | EC-010/040 |
| Massar | Formats et autorisations officiels à vérifier, aucun accès API supposé | EC-039 |
| Fournisseurs | SMS/email/paiement configurables par école, secrets serveur, coûts et consentements | EC-025/041 |
| Santé et paie | Validation professionnelle et locale avant activation | EC-030/034 |
| Confidentialité | Formalités CNDP, rétention et transferts à qualifier avec spécialiste | EC-043 |
| Continuité | RPO/RTO à approuver et exercice réel | EC-046 |

## Critères communs de clôture

Chaque chantier : source et baseline, reproduction ou qualification du risque, correction revue, migration réversible si applicable, tests positifs et négatifs authentifiés, tenant A/B, absence d'effets en cas de refus, concurrence/idempotence si mutation, preuves commit/CI et validation métier. Un risque non reproduit peut être clôturé seulement avec justification et preuves. Les 244 fiches REF005-C restent le référentiel de couverture fonctionnelle, y compris les absences non individualisées dans les registres. D ne prétend pas inventorier chaque bug latent ni remplacer REF006.

## Verdict

REF005-D consolidé documentairement. Aucun nouveau test ni accès DEV, aucune modification applicative ou Supabase. Les regroupements, séquencement, catégories et critères sont proposés, non résultats de recette. REF005-E reste ouvert. Production NO GO.
