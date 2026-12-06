# 05 — Logistique — REF-005-B5

Baseline 5d7b64ca2335783ccb6a86538803104a47a1b38b. Branche docs/madrassaos-master-reference. Bloc 1/2 : 15/30. Sources : catalogue TS, matrice historique, apps/web/src/app/school/logistics/{page.tsx,actions.ts,canteen,transport,library,infirmary}/page.tsx (page et actions à la racine), migration 20261129171117_v3_03_attendance_finance_logistics_docs.sql, migrations services_communication, REF003/004 snapshot DEV, REF002 mobile. Grille UI20/logique30/persistance25/sécurité15/recette10 ; maquette plafonnée 20, absence 0. Aucun test ou nouvelle lecture DEV.

## Bloc 1/2 — Sous-modules 1 à 15

| N° | ID | Libellé | État | Score |
|---:|---|---|---|---:|
| 1 | LOG-CAN-01 | Menus et régimes | Partiel | 28 % |
| 2 | LOG-CAN-02 | Réservations de repas | Partiel | 28 % |
| 3 | LOG-CAN-03 | Pointage de consommation | Partiel | 24 % |
| 4 | LOG-CAN-04 | Facturation cantine | Partiel | 17 % |
| 5 | LOG-TRN-01 | Lignes et arrêts | Partiel | 30 % |
| 6 | LOG-TRN-02 | Affectation élèves | Partiel | 42 % |
| 7 | LOG-TRN-03 | Chauffeurs et véhicules | Partiel | 21 % |
| 8 | LOG-TRN-04 | Pointage montée-descente | Partiel | 10 % |
| 9 | LOG-TRN-05 | Incidents de trajet | Absent | 0 % |
| 10 | LOG-LIB-01 | Catalogue et exemplaires | Partiel | 28 % |
| 11 | LOG-LIB-02 | Prêts et retours | Partiel | 23 % |
| 12 | LOG-LIB-03 | Codes-barres | Absent | 0 % |
| 13 | LOG-LIB-04 | Réservations et relances | Partiel | 11 % |
| 14 | LOG-HLT-01 | Contacts d'urgence | Maquette | 16 % |
| 15 | LOG-HLT-02 | Passages et soins | Maquette | 16 % |

### 1. LOG-CAN-01 — Menus et régimes

- Catalogue : implemented ; route /school/logistics/canteen. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Menus et régimes, service scolaire isolé par établissement et droits.
- Score : **28 %** (UI 0/20, logique 10/30, persistance 12/25, sécurité 6/15, recette 0/10).
- Preuve code : canteen/page.tsx alias du dashboard fictif ; createCanteenMenu valide date/titre/capacity mais insère allergens et capacity absents ; items NOT NULL omis, défaut non vérifié.
- Données et sécurité : canteen_menus unique school_id/menu_date, items jsonb ; RLS 63–65 M08. Snapshot historique ; aucune preuve de droits effectifs.
- Espaces/rôles : agent cantine habilité, direction, parent lié pour réservation, finance pour facture ; groupe agrégats non sensibles par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Menus datés, ingrédients et allergènes validés, publication, régimes individuels minimisés, capacité par service ; contrat canonique et gestion erreurs.
- Dépendances : M01, M08, M05 si facturation, identité, tenant, droits, année si applicable.
- Pièces jointes : documents justificatifs privés selon besoin, contrôle MIME/taille et droits objet ; non raccordés.
- Notifications : événement métier autorisé, canal selon préférences, pas de données sensibles dans push ; non démontrées.
- Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant.
- Recette cible : Créer menu, modifier, publier, refuser doublon et autre école ; vérifier allergènes autorisés. Non exécutée.
- LOTS : 12,02,03, 14/15/16 transversaux.

### 2. LOG-CAN-02 — Réservations de repas

- Catalogue : implemented ; route /school/logistics/canteen. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Réservations de repas, service scolaire isolé par établissement et droits.
- Score : **28 %** (UI 0/20, logique 10/30, persistance 12/25, sécurité 6/15, recette 0/10).
- Preuve code : createCanteenReservation upsert menu_id/student_id/consumed ; schéma service_date/status, conflit student_id/service_date ; route reservations absente.
- Données et sécurité : canteen_reservations ; RLS 71–73 M08 ; student_canteen_subscriptions. Snapshot historique ; aucune preuve de droits effectifs.
- Espaces/rôles : agent cantine habilité, direction, parent lié pour réservation, finance pour facture ; groupe agrégats non sensibles par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Réservation par date/service, délai annulation, capacité atomique, droit parent/enfant, statut et abonnement, pas de reset consommation.
- Dépendances : M01, M08, M05 si facturation, identité, tenant, droits, année si applicable.
- Pièces jointes : documents liés si nécessaire, pas d'upload obligatoire pour opération simple.
- Notifications : événement métier autorisé, canal selon préférences, pas de données sensibles dans push ; non démontrées.
- Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant.
- Recette cible : Deux demandes concurrentes dernière place, doublon, annulation, enfant autre école refusé. Non exécutée.
- LOTS : 12,09,02, 14/15/16 transversaux.

### 3. LOG-CAN-03 — Pointage de consommation

- Catalogue : implemented ; route /school/logistics/canteen. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Pointage de consommation, service scolaire isolé par établissement et droits.
- Score : **24 %** (UI 0/20, logique 8/30, persistance 10/25, sécurité 6/15, recette 0/10).
- Preuve code : recordConsumption update consumed et filtre menu_id inexistants ; pas de contrôle nombre lignes ; booléen tout autre texte devient false.
- Données et sécurité : canteen_attendance unique student_id/meal_date/meal_type ; recorded_by, status ; canteen_reservations. Snapshot historique ; aucune preuve de droits effectifs.
- Espaces/rôles : agent cantine habilité, direction, parent lié pour réservation, finance pour facture ; groupe agrégats non sensibles par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Pointage horodaté par agent habilité, état servi/absent/excusé, correction auditée, rapprochement réservation et consommation.
- Dépendances : M01, M08, M05 si facturation, identité, tenant, droits, année si applicable.
- Pièces jointes : documents liés si nécessaire, pas d'upload obligatoire pour opération simple.
- Notifications : événement métier autorisé, canal selon préférences, pas de données sensibles dans push ; non démontrées.
- Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant.
- Recette cible : Pointer repas, répétition idempotente, corriger avec motif, refuser élève non autorisé. Non exécutée.
- LOTS : 12,03,02, 14/15/16 transversaux.

### 4. LOG-CAN-04 — Facturation cantine

- Catalogue : partial ; route /school/logistics/canteen. État réel : Partiel. Historique : PARTIAL.
- Objectif : Facturation cantine, service scolaire isolé par établissement et droits.
- Score : **17 %** (UI 0/20, logique 3/30, persistance 10/25, sécurité 4/15, recette 0/10).
- Preuve code : Aucun parcours facture cantine raccordé ; plans prix et abonnements existent ; migration finance fee_type canteen.
- Données et sécurité : canteen_plans, student_canteen_subscriptions, school_invoices, school_payments ; LOT08. Snapshot historique ; aucune preuve de droits effectifs.
- Espaces/rôles : agent cantine habilité, direction, parent lié pour réservation, finance pour facture ; groupe agrégats non sensibles par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Tarif forfait/repas selon contrat, période, exonération, annulation, facture atomique et reçu, DH affiché, éviter double facturation.
- Dépendances : M01, M08, M05 si facturation, identité, tenant, droits, année si applicable.
- Pièces jointes : documents liés si nécessaire, pas d'upload obligatoire pour opération simple.
- Notifications : événement métier autorisé, canal selon préférences, pas de données sensibles dans push ; non démontrées.
- Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant.
- Recette cible : Abonnement fictif 300 DH, facture unique, paiement partiel, annulation auditée. Non exécutée.
- LOTS : 08,12, 14/15/16 transversaux.

### 5. LOG-TRN-01 — Lignes et arrêts

- Catalogue : implemented ; route /school/logistics/transport. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Lignes et arrêts, service scolaire isolé par établissement et droits.
- Score : **30 %** (UI 0/20, logique 10/30, persistance 14/25, sécurité 6/15, recette 0/10).
- Preuve code : transport/page.tsx alias ; createTransportRoute écrit name/driver_user_id absents, label requis omis ; aucun CRUD arrêts.
- Données et sécurité : transport_routes, bus_lines, bus_stops ; RLS 342–344 M07. Snapshot historique ; aucune preuve de droits effectifs.
- Espaces/rôles : responsable transport et agent/chauffeur sur trajet attribué, parent lié pour suivi ; groupe agrégats non sensibles par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Réconcilier deux modèles, arrêts ordonnés, horaires, trajet aller/retour, capacité, état actif et historique.
- Dépendances : M01, M07, identité, tenant, droits, année si applicable.
- Pièces jointes : documents liés si nécessaire, pas d'upload obligatoire pour opération simple.
- Notifications : événement métier autorisé, canal selon préférences, pas de données sensibles dans push ; non démontrées.
- Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant.
- Recette cible : Créer ligne et arrêts, refuser code doublon et arrêt autre école, modifier ordre. Non exécutée.
- LOTS : 12,02, 14/15/16 transversaux.

### 6. LOG-TRN-02 — Affectation élèves

- Catalogue : implemented ; route /school/logistics/transport. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Affectation élèves, service scolaire isolé par établissement et droits.
- Score : **42 %** (UI 0/20, logique 17/30, persistance 19/25, sécurité 6/15, recette 0/10).
- Preuve code : createTransportEnrollment upsert route_id/student_id/stop_name compatible, active omis défaut à confirmer ; aucun contrôle capacité ou cohérence FK explicite ; route enrollments absente.
- Données et sécurité : transport_enrollments unique route_id/student_id ; bus_assignments ; RLS 339–341 M07. Snapshot historique ; aucune preuve de droits effectifs.
- Espaces/rôles : responsable transport et agent/chauffeur sur trajet attribué, parent lié pour suivi ; groupe agrégats non sensibles par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Affectation datée, arrêt réel, sens, capacité atomique, année et inscription active, transfert et désactivation.
- Dépendances : M01, M07, identité, tenant, droits, année si applicable.
- Pièces jointes : documents liés si nécessaire, pas d'upload obligatoire pour opération simple.
- Notifications : événement métier autorisé, canal selon préférences, pas de données sensibles dans push ; non démontrées.
- Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant.
- Recette cible : Dernière place concurrente, doublon, changement ligne, FK croisée refusée. Non exécutée.
- LOTS : 12,02,06, 14/15/16 transversaux.

### 7. LOG-TRN-03 — Chauffeurs et véhicules

- Catalogue : implemented ; route /school/logistics/transport. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Chauffeurs et véhicules, service scolaire isolé par établissement et droits.
- Score : **21 %** (UI 0/20, logique 6/30, persistance 10/25, sécurité 5/15, recette 0/10).
- Preuve code : createTransportRoute valide plaque et driver_user_id mais DB driver_name ; pas de registre véhicule/chauffeur dédié.
- Données et sécurité : transport_routes driver_name/vehicle_plate/capacity, bus_lines driver_phone, hr_employees fondation. Snapshot historique ; aucune preuve de droits effectifs.
- Espaces/rôles : responsable transport et agent/chauffeur sur trajet attribué, parent lié pour suivi ; groupe agrégats non sensibles par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Référentiel véhicule/chauffeur, habilitations, assurance, validité, remplacement, accès limité aux données personnelles.
- Dépendances : M01, M07, identité, tenant, droits, année si applicable.
- Pièces jointes : documents justificatifs privés selon besoin, contrôle MIME/taille et droits objet ; non raccordés.
- Notifications : événement métier autorisé, canal selon préférences, pas de données sensibles dans push ; non démontrées.
- Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant.
- Recette cible : Affecter chauffeur habilité et véhicule valide, refuser expiré et conflit horaire. Non exécutée.
- LOTS : 12,03, 14/15/16 transversaux.

### 8. LOG-TRN-04 — Pointage montée-descente

- Catalogue : implemented ; route /school/logistics/transport. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Pointage montée-descente, service scolaire isolé par établissement et droits.
- Score : **10 %** (UI 0/20, logique 5/30, persistance 2/25, sécurité 3/15, recette 0/10).
- Preuve code : recordBoarding crée school_tasks status done avec texte UUID ; direction cast TS sans validation runtime ; aucune table pointage dédiée.
- Données et sécurité : school_tasks générique, bus_assignments ; aucune preuve de journal trajet. Snapshot historique ; aucune preuve de droits effectifs.
- Espaces/rôles : responsable transport et agent/chauffeur sur trajet attribué, parent lié pour suivi ; groupe agrégats non sensibles par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Journal trajet/date/sens/arrêt/agent, montée puis descente, anomalies et correction auditée, fonctionnement hors ligne à arbitrer.
- Dépendances : M01, M07, identité, tenant, droits, année si applicable.
- Pièces jointes : documents liés si nécessaire, pas d'upload obligatoire pour opération simple.
- Notifications : événement métier autorisé, canal selon préférences, pas de données sensibles dans push ; non démontrées.
- Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant.
- Recette cible : Monter/descendre, doublon, descente sans montée, autre trajet refusé, notification simulée. Non exécutée.
- LOTS : 12,11,15, 14/15/16 transversaux.

### 9. LOG-TRN-05 — Incidents de trajet

- Catalogue : planned ; route aucune. État réel : Absent. Historique : NOT_IMPLEMENTED.
- Objectif : Incidents de trajet, service scolaire isolé par établissement et droits.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : Aucune action ou route incident trajet dédiée identifiée.
- Données et sécurité : school_tasks et notifications_log génériques non raccordés. Snapshot historique ; aucune preuve de droits effectifs.
- Espaces/rôles : responsable transport et agent/chauffeur sur trajet attribué, parent lié pour suivi ; groupe agrégats non sensibles par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Incident horodaté, gravité, responsable, élèves concernés, notification autorisée, preuve privée, clôture.
- Dépendances : M01, M07, identité, tenant, droits, année si applicable.
- Pièces jointes : documents justificatifs privés selon besoin, contrôle MIME/taille et droits objet ; non raccordés.
- Notifications : événement métier autorisé, canal selon préférences, pas de données sensibles dans push ; non démontrées.
- Web : Absent. Android/iOS : parcours dédié non démontré, shell mobile non suffisant.
- Recette cible : Déclarer incident fictif, escalader, notifier destinataire autorisé, clôturer et auditer. Non exécutée.
- LOTS : 12,11,13, 14/15/16 transversaux.

### 10. LOG-LIB-01 — Catalogue et exemplaires

- Catalogue : implemented ; route /school/logistics/library. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Catalogue et exemplaires, service scolaire isolé par établissement et droits.
- Score : **28 %** (UI 0/20, logique 10/30, persistance 12/25, sécurité 6/15, recette 0/10).
- Preuve code : library/page.tsx alias ; createLibraryBook écrit total_copies/available_copies absents, copies_total/copies_available attendus ; author nullable côté action mais NOT NULL DB.
- Données et sécurité : library_books ; RLS 163–165 M09 ; aucune table exemplaire dédiée. Snapshot historique ; aucune preuve de droits effectifs.
- Espaces/rôles : bibliothécaire habilité, emprunteur autorisé, direction pour pilotage ; groupe agrégats non sensibles par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Catalogue ISBN/titre/auteur, exemplaire unique, état et localisation, import, contrôle stock non négatif.
- Dépendances : M01, M09, identité, tenant, droits, année si applicable.
- Pièces jointes : documents liés si nécessaire, pas d'upload obligatoire pour opération simple.
- Notifications : événement métier autorisé, canal selon préférences, pas de données sensibles dans push ; non démontrées.
- Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant.
- Recette cible : Créer titre 3 exemplaires, identifier chacun, refuser stock négatif et accès autre école. Non exécutée.
- LOTS : 12,02,13, 14/15/16 transversaux.

### 11. LOG-LIB-02 — Prêts et retours

- Catalogue : implemented ; route /school/logistics/library. État réel : Partiel. Historique : CODE_VERIFIED.
- Objectif : Prêts et retours, service scolaire isolé par établissement et droits.
- Score : **23 %** (UI 0/20, logique 8/30, persistance 10/25, sécurité 5/15, recette 0/10).
- Preuve code : createLibraryLoan lit available_copies absent, insère student_id/due_on absents ; décrémente même si insert échoue ; returnLibraryBook fixe available_copies=1 et ne vérifie pas retour antérieur ; opérations séparées.
- Données et sécurité : library_loans borrower_profile_id/due_date, returned_at ; library_books copies_available ; RLS 166–168 M09. Snapshot historique ; aucune preuve de droits effectifs.
- Espaces/rôles : bibliothécaire habilité, emprunteur autorisé, direction pour pilotage ; groupe agrégats non sensibles par défaut, plateforme SaaS distincte.
- Règles métier et tâches : RPC atomique prêt/retour, verrou stock, emprunteur autorisé, échéance, idempotence, exemplaire et historique, aucune mutation si erreur.
- Dépendances : M01, M09, identité, tenant, droits, année si applicable.
- Pièces jointes : documents liés si nécessaire, pas d'upload obligatoire pour opération simple.
- Notifications : événement métier autorisé, canal selon préférences, pas de données sensibles dans push ; non démontrées.
- Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant.
- Recette cible : Dernier exemplaire concurrent, échec insert sans décrément, retour double sans incrément, stock initial 3 restauré. Non exécutée.
- LOTS : 12,02, 14/15/16 transversaux.

### 12. LOG-LIB-03 — Codes-barres

- Catalogue : planned ; route aucune. État réel : Absent. Historique : NOT_IMPLEMENTED.
- Objectif : Codes-barres, service scolaire isolé par établissement et droits.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : Aucun lecteur, générateur ou identifiant code-barres exemplaire identifié.
- Données et sécurité : library_books.isbn identifie titre/édition, pas exemplaire. Snapshot historique ; aucune preuve de droits effectifs.
- Espaces/rôles : bibliothécaire habilité, emprunteur autorisé, direction pour pilotage ; groupe agrégats non sensibles par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Identifiant exemplaire unique, impression étiquette, scan caméra ou lecteur, saisie alternative.
- Dépendances : M01, M09, identité, tenant, droits, année si applicable.
- Pièces jointes : documents liés si nécessaire, pas d'upload obligatoire pour opération simple.
- Notifications : événement métier autorisé, canal selon préférences, pas de données sensibles dans push ; non démontrées.
- Web : Absent. Android/iOS : parcours dédié non démontré, shell mobile non suffisant.
- Recette cible : Scanner deux exemplaires même ISBN, refuser code dupliqué, prêt/retour exact. Non exécutée.
- LOTS : 12,15, 14/15/16 transversaux.

### 13. LOG-LIB-04 — Réservations et relances

- Catalogue : partial ; route /school/logistics/library. État réel : Partiel. Historique : PARTIAL.
- Objectif : Réservations et relances, service scolaire isolé par établissement et droits.
- Score : **11 %** (UI 0/20, logique 3/30, persistance 5/25, sécurité 3/15, recette 0/10).
- Preuve code : library_loans.due_date fondation échéance ; aucune réservation ou relance raccordée.
- Données et sécurité : library_loans, notifications_log ; aucune table réservation bibliothèque dédiée. Snapshot historique ; aucune preuve de droits effectifs.
- Espaces/rôles : bibliothécaire habilité, emprunteur autorisé, direction pour pilotage ; groupe agrégats non sensibles par défaut, plateforme SaaS distincte.
- Règles métier et tâches : File attente, priorité et expiration, relance selon consentement, disponibilité atomique, pénalités éventuelles DH à arbitrer.
- Dépendances : M01, M09, identité, tenant, droits, année si applicable.
- Pièces jointes : documents liés si nécessaire, pas d'upload obligatoire pour opération simple.
- Notifications : événement métier autorisé, canal selon préférences, pas de données sensibles dans push ; non démontrées.
- Web : Partiel. Android/iOS : parcours dédié non démontré, shell mobile non suffisant.
- Recette cible : Réserver titre indisponible, retour déclenche offre unique, expiration et relance simulée. Non exécutée.
- LOTS : 12,11, 14/15/16 transversaux.

### 14. LOG-HLT-01 — Contacts d'urgence

- Catalogue : planned ; route aucune. État réel : Maquette. Historique : NOT_IMPLEMENTED.
- Objectif : Contacts d'urgence, service scolaire isolé par établissement et droits.
- Score : **16 %** (UI 16/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : infirmary/page.tsx mockEmergencyContacts, filtre local et bouton Nouveau contact sans action ; données santé fictives dans bundle client.
- Données et sécurité : guardians, student_guardians fondations contact ; aucune table santé dédiée. Snapshot historique ; aucune preuve de droits effectifs.
- Espaces/rôles : personnel santé explicitement habilité, famille selon droits et nécessité ; aucun accès santé automatique pour enseignant ou direction ; groupe agrégats non sensibles par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Contacts urgence vérifiés et ordonnés, distinguer autorisation retrait, alertes minimales, accès santé dédié et audit, validation locale.
- Dépendances : M01, activation santé à arbitrer (aucun switch dédié parmi les 14), identité, tenant, droits, année si applicable.
- Pièces jointes : documents justificatifs privés selon besoin, contrôle MIME/taille et droits objet ; non raccordés.
- Notifications : événement métier autorisé, canal selon préférences, pas de données sensibles dans push ; non démontrées.
- Web : Maquette. Android/iOS : parcours dédié non démontré, shell mobile non suffisant.
- Recette cible : Créer contact fictif, modifier et révoquer, accès infirmier autorisé et refus personnel non habilité. Non exécutée.
- LOTS : 12,03,02, 14/15/16 transversaux.

### 15. LOG-HLT-02 — Passages et soins

- Catalogue : planned ; route aucune. État réel : Maquette. Historique : NOT_IMPLEMENTED.
- Objectif : Passages et soins, service scolaire isolé par établissement et droits.
- Score : **16 %** (UI 16/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : infirmary/page.tsx mockVisits, filtres recherche/issue et bouton Nouvelle visite sans action ; aucune persistance.
- Données et sécurité : Aucune table visite/soin dédiée dans 95 tables ; school_documents générique. Snapshot historique ; aucune preuve de droits effectifs.
- Espaces/rôles : personnel santé explicitement habilité, famille selon droits et nécessité ; aucun accès santé automatique pour enseignant ou direction ; groupe agrégats non sensibles par défaut, plateforme SaaS distincte.
- Règles métier et tâches : Journal soins saisi par professionnel habilité, consentement et confidentialité, suivi et correction auditée ; aucun protocole clinique automatique.
- Dépendances : M01, activation santé à arbitrer (aucun switch dédié parmi les 14), identité, tenant, droits, année si applicable.
- Pièces jointes : documents justificatifs privés selon besoin, contrôle MIME/taille et droits objet ; non raccordés.
- Notifications : événement métier autorisé, canal selon préférences, pas de données sensibles dans push ; non démontrées.
- Web : Maquette. Android/iOS : parcours dédié non démontré, shell mobile non suffisant.
- Recette cible : Créer visite fictive, suivi, accès restreint, export autorisé et refus autre école. Non exécutée.
- LOTS : 12,03,13, 14/15/16 transversaux.

## Registre des écarts Bloc 1

| ID | Priorité | Constat et action |
|---|---|---|
| LOG1-01 | P0 | Trois routes cantine/transport/bibliothèque alias dashboard fictif ; aucun formulaire métier raccordé. |
| LOG1-02 | P0 | Menu : allergens/capacity absents, items requis omis ; réconcilier contrat. |
| LOG1-03 | P0 | Réservation/consommation : menu_id/consumed absents, service_date/status attendus ; conflit incompatible. |
| LOG1-04 | P0 | Transport route : name/driver_user_id absents, label requis ; réconcilier modèles bus_* et transport_*. |
| LOG1-05 | P0 | Capacité transport/cantine non démontrée atomique ; FK simples ne garantissent pas cohérence école ; tester concurrence et tenant. |
| LOG1-06 | P0 | Pointage transport simulé par tâche, direction non validée, aucune preuve trajet ; ne pas afficher comme opérationnel. |
| LOG1-07 | P0 | Bibliothèque : total_copies/available_copies vs copies_total/copies_available ; author nullable vs NOT NULL ; student_id/due_on vs borrower_profile_id/due_date. |
| LOG1-08 | P0 | Prêt non atomique, décrément même si insert échoue ; retour fixe stock à 1, absence idempotence et erreur stock ignorée. Défauts latents même après correction colonnes. |
| LOG1-09 | P0 | Actions authentifient mais school_id issu formulaire, pas de garde rôle/module explicite ; RLS 63–73,163–168,339–344 rôle staff et lecture membership larges ; tester droits effectifs et FK croisées. |
| LOG1-10 | P0 | Santé : données fictives dans client, aucun backend ni rôle santé démontré ; ne jamais remplacer mocks par données réelles sans sécurité spécifique et validation professionnelle. |
| LOG1-11 | P1 | Facturation cantine non raccordée ; intégrer finance atomique, DH, éviter doublons. |
| LOG1-12 | P1 | Incidents trajet, codes-barres, réservation bibliothèque et relances incomplets ou absents. |
| LOG1-13 | P1 | Redirections transport/enrollments, canteen/reservations, library/loans absentes de l'arbre ; erreurs et zéro ligne non distingués. |
| LOG1-14 | P1 | Notifications, pièces jointes et parcours mobiles non raccordés ; accès privé et minimisation. |
| LOG1-15 | P2 | Dashboard affiche chiffres et garanties de capacité fictifs ; remplacer par états réels, cartes alphabétiques, FR/AR/EN et accessibilité. |

## Consolidation intermédiaire

- LOG-CAN : 24.25 % (4 fiches).
- LOG-TRN : 20.60 % (5 fiches).
- LOG-LIB : 15.50 % (4 fiches).
- LOG-HLT (partiel) : 16.00 % (2 fiches).
- Bloc 1 : 19.60 %, 11 partiels, 2 maquettes, 2 absents, zéro PASS E2E.
- Registre : 15 entrées, 10 P0, 4 P1, 1 P2.
- Couverture globale 161/244 (65,98 %), Logistique 15/30 (50 %).
- Décisions proposées : réconcilier modèles sans suppression avant inventaire consommateurs/données ; capacité et stock transactionnels ; santé séparée avec droits minimaux et validation locale ; DH affiché, M07/M08/M09 activables, santé activation à arbitrer ; aucune modification applicative.
- Limites : snapshot historique, aucun test HTTP/SQL, aucune donnée réelle ni vérification de tous les layouts/consommateurs ; défauts statiques et risques RLS non exploités. Scores estimés, NO GO production.

## Bloc 2/2 — Sous-modules 16 à 30

En attente.
