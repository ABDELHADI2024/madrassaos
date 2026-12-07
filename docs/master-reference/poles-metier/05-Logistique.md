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

Sources supplémentaires : logistics/infirmary/page.tsx, activities/page.tsx, facilities/page.tsx, logistics/page.tsx, workspace/actions.ts, workspace/page.tsx, catalogue TS, matrice historique, REF003/004. Même baseline et grille ; aucune nouvelle interrogation DEV ni recette.

| N° | ID | Libellé | État | Score |
|---:|---|---|---|---:|
| 16 | LOG-HLT-03 | Plans d'accueil individualisés | Maquette | 16 % |
| 17 | LOG-HLT-04 | Stock de médicaments | Maquette | 18 % |
| 18 | LOG-HLT-05 | Habilitations sanitaires | Maquette | 14 % |
| 19 | LOG-ACT-01 | Clubs et ateliers | Absent | 0 % |
| 20 | LOG-ACT-02 | Garderie et étude surveillée | Absent | 0 % |
| 21 | LOG-ACT-03 | Inscriptions et présences | Absent | 0 % |
| 22 | LOG-ACT-04 | Tarifs des activités | Partiel | 13 % |
| 23 | LOG-AST-01 | Matériel et mobilier | Maquette | 16 % |
| 24 | LOG-AST-02 | Affectation des actifs | Maquette | 12 % |
| 25 | LOG-AST-03 | Maintenance et réparations | Maquette | 16 % |
| 26 | LOG-AST-04 | Amortissements et sorties | Absent | 0 % |
| 27 | LOG-FAC-01 | Salles et réservations | Partiel | 47 % |
| 28 | LOG-FAC-02 | Maintenance bâtiments | Maquette | 12 % |
| 29 | LOG-FAC-03 | Incidents de sécurité | Absent | 0 % |
| 30 | LOG-FAC-04 | Visiteurs et accès physiques | Absent | 0 % |

### 16. LOG-HLT-03 — Plans d'accueil individualisés

- Catalogue : planned ; route aucune. État réel : Maquette. Historique : NOT_IMPLEMENTED.
- Objectif : Plans d'accueil individualisés, service scolaire isolé par établissement.
- Score : **16 %** (UI 16/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : mockHealthPlans ; onglet PAI/PAP/PPS, filtres et protocole fictif, signatures booléennes simulées.
- Données et sécurité : Aucune table plan santé ; school_documents et guardians fondations non raccordées. Snapshot historique ; droits effectifs non testés.
- Espaces et permissions cibles : personnel santé habilité, famille selon mandat, direction uniquement nécessité ; groupe agrégats non sensibles par défaut, plateforme distincte.
- Règles et tâches : Plan individuel versionné, validité, consentements, validation professionnelle locale, consignes minimales par rôle, retrait et renouvellement.
- Dépendances : M01 si élèves, activation santé à arbitrer, tenant, droits, année/période si applicable.
- Documents : documents santé privés et accès minimal ; stockage privé, droits objet, MIME/taille, rétention à valider ; non raccordés.
- Notifications : événements métier, échéances ou incidents selon consentement et habilitation ; aucune donnée sensible dans push ; non démontrées.
- Web : Maquette. Android/iOS : parcours dédié non démontré.
- Recette cible : Créer plan fictif, signer avec acteurs distincts, expirer, révoquer accès, vérifier aucune donnée clinique dans push. Non exécutée.
- LOTS : 12,03,13, 14/15/16 transversaux.

### 17. LOG-HLT-04 — Stock de médicaments

- Catalogue : planned ; route aucune. État réel : Maquette. Historique : NOT_IMPLEMENTED.
- Objectif : Stock de médicaments, service scolaire isolé par établissement.
- Score : **18 %** (UI 16/20, logique 2/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : mockMedicationStock ; calcul local seuil critique/faible, alertes expiration codées en dur ; bouton Nouvelle entrée sans action.
- Données et sécurité : Aucune table stock médical ou mouvement dédiée. Snapshot historique ; droits effectifs non testés.
- Espaces et permissions cibles : personnel santé habilité, famille selon mandat, direction uniquement nécessité ; groupe agrégats non sensibles par défaut, plateforme distincte.
- Règles et tâches : Lots, expiration, unités, entrées/sorties auditées, seuils, inventaire et droits santé ; aucune prescription automatique.
- Dépendances : M01 si élèves, activation santé à arbitrer, tenant, droits, année/période si applicable.
- Documents : documents santé privés et accès minimal ; stockage privé, droits objet, MIME/taille, rétention à valider ; non raccordés.
- Notifications : événements métier, échéances ou incidents selon consentement et habilitation ; aucune donnée sensible dans push ; non démontrées.
- Web : Maquette. Android/iOS : parcours dédié non démontré.
- Recette cible : Entrée lot fictif, sortie autorisée, refuser stock négatif et lot expiré, rapprochement inventaire. Non exécutée.
- LOTS : 12,02,03, 14/15/16 transversaux.

### 18. LOG-HLT-05 — Habilitations sanitaires

- Catalogue : planned ; route aucune. État réel : Maquette. Historique : NOT_IMPLEMENTED.
- Objectif : Habilitations sanitaires, service scolaire isolé par établissement.
- Score : **14 %** (UI 14/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : Onglet Alertes & Habilitations : taux vaccination et certificats statiques, pas de calcul sur données persistées.
- Données et sécurité : hr_employees et school_documents fondations, aucune table habilitation sanitaire dédiée. Snapshot historique ; droits effectifs non testés.
- Espaces et permissions cibles : personnel santé habilité, famille selon mandat, direction uniquement nécessité ; groupe agrégats non sensibles par défaut, plateforme distincte.
- Règles et tâches : Certificats, échéances, validation responsable, alertes calculées, confidentialité et adaptation réglementaire marocaine.
- Dépendances : M01 si élèves, activation santé à arbitrer, tenant, droits, année/période si applicable.
- Documents : documents santé privés et accès minimal ; stockage privé, droits objet, MIME/taille, rétention à valider ; non raccordés.
- Notifications : événements métier, échéances ou incidents selon consentement et habilitation ; aucune donnée sensible dans push ; non démontrées.
- Web : Maquette. Android/iOS : parcours dédié non démontré.
- Recette cible : Enregistrer certificat fictif, échéance calculée, renouveler, refuser accès non habilité. Non exécutée.
- LOTS : 12,13,03, 14/15/16 transversaux.

### 19. LOG-ACT-01 — Clubs et ateliers

- Catalogue : implemented ; route /school/logistics/activities. État réel : Absent. Historique : CODE_VERIFIED.
- Objectif : Clubs et ateliers, service scolaire isolé par établissement.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : activities/page.tsx réexporte dashboard générique ; aucune action activités dans logistics/actions.ts.
- Données et sécurité : Aucune table activité/club dédiée dans REF003. Snapshot historique ; droits effectifs non testés.
- Espaces et permissions cibles : responsable activités, animateur affecté, parent lié, finance pour tarifs ; groupe agrégats non sensibles par défaut, plateforme distincte.
- Règles et tâches : Catalogue activités, responsable, créneaux, capacité, âge, lieu, publication M10, annulation.
- Dépendances : M01 si élèves, M10, M05 si facturation, tenant, droits, année/période si applicable.
- Documents : autorisations parentales et justificatifs selon activité ; stockage privé, droits objet, MIME/taille, rétention à valider ; non raccordés.
- Notifications : événements métier, échéances ou incidents selon consentement et habilitation ; aucune donnée sensible dans push ; non démontrées.
- Web : Absent. Android/iOS : parcours dédié non démontré.
- Recette cible : Créer club fictif, publier, filtrer école, désactiver M10 et refuser mutation. Non exécutée.
- LOTS : 12,02,03, 14/15/16 transversaux.

### 20. LOG-ACT-02 — Garderie et étude surveillée

- Catalogue : implemented ; route /school/logistics/activities. État réel : Absent. Historique : CODE_VERIFIED.
- Objectif : Garderie et étude surveillée, service scolaire isolé par établissement.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : Aucun écran ou action garderie/étude spécifique dans routes inspectées.
- Données et sécurité : rooms, timetable_slots, students fondations non raccordées. Snapshot historique ; droits effectifs non testés.
- Espaces et permissions cibles : responsable activités, animateur affecté, parent lié, finance pour tarifs ; groupe agrégats non sensibles par défaut, plateforme distincte.
- Règles et tâches : Sessions datées, horaires, capacité, personnel, autorisation de retrait et journal arrivée/départ.
- Dépendances : M01 si élèves, M10, M05 si facturation, tenant, droits, année/période si applicable.
- Documents : autorisations parentales et justificatifs selon activité ; stockage privé, droits objet, MIME/taille, rétention à valider ; non raccordés.
- Notifications : événements métier, échéances ou incidents selon consentement et habilitation ; aucune donnée sensible dans push ; non démontrées.
- Web : Absent. Android/iOS : parcours dédié non démontré.
- Recette cible : Créer session, affecter personnel, refuser retrait non autorisé, contrôler capacité. Non exécutée.
- LOTS : 12,06,03, 14/15/16 transversaux.

### 21. LOG-ACT-03 — Inscriptions et présences

- Catalogue : implemented ; route /school/logistics/activities. État réel : Absent. Historique : CODE_VERIFIED.
- Objectif : Inscriptions et présences, service scolaire isolé par établissement.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : Aucune action inscription/présence activité ; ne pas confondre attendance scolaire et présence activité.
- Données et sécurité : enrollments et attendance_records génériques scolaires, aucune relation activité. Snapshot historique ; droits effectifs non testés.
- Espaces et permissions cibles : responsable activités, animateur affecté, parent lié, finance pour tarifs ; groupe agrégats non sensibles par défaut, plateforme distincte.
- Règles et tâches : Inscription parent autorisé, consentement, capacité atomique, liste attente, présence par session et annulation.
- Dépendances : M01 si élèves, M10, M05 si facturation, tenant, droits, année/période si applicable.
- Documents : autorisations parentales et justificatifs selon activité ; stockage privé, droits objet, MIME/taille, rétention à valider ; non raccordés.
- Notifications : événements métier, échéances ou incidents selon consentement et habilitation ; aucune donnée sensible dans push ; non démontrées.
- Web : Absent. Android/iOS : parcours dédié non démontré.
- Recette cible : Dernière place concurrente, doublon, pointage idempotent, autre école refusée. Non exécutée.
- LOTS : 12,09,02, 14/15/16 transversaux.

### 22. LOG-ACT-04 — Tarifs des activités

- Catalogue : partial ; route /school/logistics/activities. État réel : Partiel. Historique : PARTIAL.
- Objectif : Tarifs des activités, service scolaire isolé par établissement.
- Score : **13 %** (UI 0/20, logique 3/30, persistance 7/25, sécurité 3/15, recette 0/10).
- Preuve code : Aucun formulaire tarif activité ; migration finance fee_type activity, fondation non raccordée.
- Données et sécurité : school_fee_schedules, school_invoices, school_payments ; aucune liaison activité dédiée. Snapshot historique ; droits effectifs non testés.
- Espaces et permissions cibles : responsable activités, animateur affecté, parent lié, finance pour tarifs ; groupe agrégats non sensibles par défaut, plateforme distincte.
- Règles et tâches : Tarif par activité/période, remise, annulation, facturation atomique, affichage DH et reçu.
- Dépendances : M01 si élèves, M10, M05 si facturation, tenant, droits, année/période si applicable.
- Documents : autorisations parentales et justificatifs selon activité ; stockage privé, droits objet, MIME/taille, rétention à valider ; non raccordés.
- Notifications : événements métier, échéances ou incidents selon consentement et habilitation ; aucune donnée sensible dans push ; non démontrées.
- Web : Partiel. Android/iOS : parcours dédié non démontré.
- Recette cible : Activité fictive 200 DH, facture unique, annulation et remboursement selon règles. Non exécutée.
- LOTS : 12,08, 14/15/16 transversaux.

### 23. LOG-AST-01 — Matériel et mobilier

- Catalogue : partial ; route /school/logistics/facilities. État réel : Maquette. Historique : PARTIAL.
- Objectif : Matériel et mobilier, service scolaire isolé par établissement.
- Score : **16 %** (UI 16/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : facilities/page.tsx mockAssets, filtre nom/catégorie, bouton Nouvel équipement sans action ; valeur affichée MAD.
- Données et sécurité : Aucune table actif/inventaire dédiée ; rooms et school_documents adjacents. Snapshot historique ; droits effectifs non testés.
- Espaces et permissions cibles : gestionnaire patrimoine, responsable affectataire, finance pour coûts et approbation ; groupe agrégats non sensibles par défaut, plateforme distincte.
- Règles et tâches : Inventaire identifié, catégorie, série, état, acquisition, valeur DH, justificatif et historique.
- Dépendances : M01 si élèves, activation patrimoine/infrastructures à arbitrer, tenant, droits, année/période si applicable.
- Documents : factures, certificats, rapports ou autorisations selon opération ; stockage privé, droits objet, MIME/taille, rétention à valider ; non raccordés.
- Notifications : événements métier, échéances ou incidents selon consentement et habilitation ; aucune donnée sensible dans push ; non démontrées.
- Web : Maquette. Android/iOS : parcours dédié non démontré.
- Recette cible : Créer actif fictif, refuser identifiant doublon, modifier état, exporter inventaire autorisé. Non exécutée.
- LOTS : 12,13,08, 14/15/16 transversaux.

### 24. LOG-AST-02 — Affectation des actifs

- Catalogue : partial ; route /school/logistics/facilities. État réel : Maquette. Historique : PARTIAL.
- Objectif : Affectation des actifs, service scolaire isolé par établissement.
- Score : **12 %** (UI 12/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : mockAssets.assignedTo, buildingId, room ; affectation texte statique sans mutation.
- Données et sécurité : rooms et hr_employees fondations, aucune relation actif-affectation. Snapshot historique ; droits effectifs non testés.
- Espaces et permissions cibles : gestionnaire patrimoine, responsable affectataire, finance pour coûts et approbation ; groupe agrégats non sensibles par défaut, plateforme distincte.
- Règles et tâches : Affectation datée à salle/personne/service, transfert et restitution, responsabilité et historique.
- Dépendances : M01 si élèves, activation patrimoine/infrastructures à arbitrer, tenant, droits, année/période si applicable.
- Documents : factures, certificats, rapports ou autorisations selon opération ; stockage privé, droits objet, MIME/taille, rétention à valider ; non raccordés.
- Notifications : événements métier, échéances ou incidents selon consentement et habilitation ; aucune donnée sensible dans push ; non démontrées.
- Web : Maquette. Android/iOS : parcours dédié non démontré.
- Recette cible : Affecter actif, transférer, restituer, empêcher affectations actives incompatibles. Non exécutée.
- LOTS : 12,03, 14/15/16 transversaux.

### 25. LOG-AST-03 — Maintenance et réparations

- Catalogue : partial ; route /school/logistics/facilities. État réel : Maquette. Historique : PARTIAL.
- Objectif : Maintenance et réparations, service scolaire isolé par établissement.
- Score : **16 %** (UI 16/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : mockMaintenance, filtre statut, bouton Nouvelle intervention sans action ; coût MAD.
- Données et sécurité : school_tasks, school_expenses et school_documents génériques non raccordés. Snapshot historique ; droits effectifs non testés.
- Espaces et permissions cibles : gestionnaire patrimoine, responsable affectataire, finance pour coûts et approbation ; groupe agrégats non sensibles par défaut, plateforme distincte.
- Règles et tâches : Intervention préventive/corrective, planning, prestataire, coût DH, preuve, clôture et historique.
- Dépendances : M01 si élèves, activation patrimoine/infrastructures à arbitrer, tenant, droits, année/période si applicable.
- Documents : factures, certificats, rapports ou autorisations selon opération ; stockage privé, droits objet, MIME/taille, rétention à valider ; non raccordés.
- Notifications : événements métier, échéances ou incidents selon consentement et habilitation ; aucune donnée sensible dans push ; non démontrées.
- Web : Maquette. Android/iOS : parcours dédié non démontré.
- Recette cible : Créer intervention, changer statut, joindre preuve privée, rapprocher dépense sans doublon. Non exécutée.
- LOTS : 12,08,13, 14/15/16 transversaux.

### 26. LOG-AST-04 — Amortissements et sorties

- Catalogue : planned ; route aucune. État réel : Absent. Historique : NOT_IMPLEMENTED.
- Objectif : Amortissements et sorties, service scolaire isolé par établissement.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : mockAssets.purchaseDate/value seulement ; aucun calcul amortissement ni sortie.
- Données et sécurité : school_expenses fondation comptable, aucune table immobilisation dédiée. Snapshot historique ; droits effectifs non testés.
- Espaces et permissions cibles : gestionnaire patrimoine, responsable affectataire, finance pour coûts et approbation ; groupe agrégats non sensibles par défaut, plateforme distincte.
- Règles et tâches : Politique comptable à valider, durée et méthode, valeur résiduelle, sortie approuvée, journal et DH.
- Dépendances : M01 si élèves, activation patrimoine/infrastructures à arbitrer, tenant, droits, année/période si applicable.
- Documents : factures, certificats, rapports ou autorisations selon opération ; stockage privé, droits objet, MIME/taille, rétention à valider ; non raccordés.
- Notifications : événements métier, échéances ou incidents selon consentement et habilitation ; aucune donnée sensible dans push ; non démontrées.
- Web : Absent. Android/iOS : parcours dédié non démontré.
- Recette cible : Calcul sur actif fictif selon règle validée, sortie unique, audit et rapprochement. Non exécutée.
- LOTS : 12,08, 14/15/16 transversaux.

### 27. LOG-FAC-01 — Salles et réservations

- Catalogue : implemented ; route /school/logistics/facilities. État réel : Partiel. Historique : PARTIAL.
- Objectif : Salles et réservations, service scolaire isolé par établissement.
- Score : **47 %** (UI 16/20, logique 10/30, persistance 12/25, sécurité 9/15, recette 0/10).
- Preuve code : facilities/page.tsx génère trois salles par bâtiment mock avec prochaines réservations fixes ; bouton Nouvelle réservation sans action ; workspace/actions.ts CRUD room distinct mais INSERT/UPDATE utilisent code absent de rooms et INSERT omet type NOT NULL (défaut non vérifié).
- Données et sécurité : rooms id/school_id/name/capacity/type ; timetable_slots.room_id ; RLS 210–219, aucune table réservation dédiée. Snapshot historique ; droits effectifs non testés.
- Espaces et permissions cibles : responsable infrastructures, agent habilité, enseignant pour demande salle, direction pour validation ; groupe agrégats non sensibles par défaut, plateforme distincte.
- Règles et tâches : Réutiliser rooms canonique, site/bâtiment, réservation par intervalle, conflit avec emploi du temps, capacité et droits ; ne pas supprimer salle utilisée.
- Dépendances : M01 si élèves, activation patrimoine/infrastructures à arbitrer, tenant, droits, année/période si applicable.
- Documents : factures, certificats, rapports ou autorisations selon opération ; stockage privé, droits objet, MIME/taille, rétention à valider ; non raccordés.
- Notifications : événements métier, échéances ou incidents selon consentement et habilitation ; aucune donnée sensible dans push ; non démontrées.
- Web : Partiel. Android/iOS : parcours dédié non démontré.
- Recette cible : Créer salle, réserver créneau, refuser chevauchement concurrent, vérifier emploi du temps et isolation. Non exécutée.
- LOTS : 12,07,02, 14/15/16 transversaux.

### 28. LOG-FAC-02 — Maintenance bâtiments

- Catalogue : partial ; route /school/logistics/facilities. État réel : Maquette. Historique : PARTIAL.
- Objectif : Maintenance bâtiments, service scolaire isolé par établissement.
- Score : **12 %** (UI 12/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : mockBuildings.condition et mockMaintenance lié assetId ; aucune intervention bâtiment persistée.
- Données et sécurité : school_tasks, school_expenses génériques ; aucune table bâtiment dédiée. Snapshot historique ; droits effectifs non testés.
- Espaces et permissions cibles : responsable infrastructures, agent habilité, enseignant pour demande salle, direction pour validation ; groupe agrégats non sensibles par défaut, plateforme distincte.
- Règles et tâches : Site/bâtiment canonique, inspections, maintenance préventive, indisponibilité salle, prestataire, coût DH.
- Dépendances : M01 si élèves, activation patrimoine/infrastructures à arbitrer, tenant, droits, année/période si applicable.
- Documents : factures, certificats, rapports ou autorisations selon opération ; stockage privé, droits objet, MIME/taille, rétention à valider ; non raccordés.
- Notifications : événements métier, échéances ou incidents selon consentement et habilitation ; aucune donnée sensible dans push ; non démontrées.
- Web : Maquette. Android/iOS : parcours dédié non démontré.
- Recette cible : Créer intervention bâtiment, bloquer salle indisponible, clôturer avec preuve. Non exécutée.
- LOTS : 12,07,13, 14/15/16 transversaux.

### 29. LOG-FAC-03 — Incidents de sécurité

- Catalogue : planned ; route aucune. État réel : Absent. Historique : NOT_IMPLEMENTED.
- Objectif : Incidents de sécurité, service scolaire isolé par établissement.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : Aucun onglet incident sécurité ou action dédiée dans facilities/logistics.
- Données et sécurité : school_tasks, audit_logs, notifications_log génériques non raccordés. Snapshot historique ; droits effectifs non testés.
- Espaces et permissions cibles : responsable infrastructures, agent habilité, enseignant pour demande salle, direction pour validation ; groupe agrégats non sensibles par défaut, plateforme distincte.
- Règles et tâches : Incident structuré, gravité, responsable, escalade, accès restreint, preuve et clôture ; distinguer incident physique et cybersécurité.
- Dépendances : M01 si élèves, activation patrimoine/infrastructures à arbitrer, tenant, droits, année/période si applicable.
- Documents : factures, certificats, rapports ou autorisations selon opération ; stockage privé, droits objet, MIME/taille, rétention à valider ; non raccordés.
- Notifications : événements métier, échéances ou incidents selon consentement et habilitation ; aucune donnée sensible dans push ; non démontrées.
- Web : Absent. Android/iOS : parcours dédié non démontré.
- Recette cible : Déclarer incident fictif, notifier acteur autorisé, clôturer et auditer. Non exécutée.
- LOTS : 12,11,13, 14/15/16 transversaux.

### 30. LOG-FAC-04 — Visiteurs et accès physiques

- Catalogue : partial ; route /school/logistics/facilities. État réel : Absent. Historique : PARTIAL.
- Objectif : Visiteurs et accès physiques, service scolaire isolé par établissement.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : Aucun onglet visiteurs ni journal accès dans facilities ; aucun parcours dédié identifié.
- Données et sécurité : Aucune table visiteurs/badges/accès dans snapshot. Snapshot historique ; droits effectifs non testés.
- Espaces et permissions cibles : responsable infrastructures, agent habilité, enseignant pour demande salle, direction pour validation ; groupe agrégats non sensibles par défaut, plateforme distincte.
- Règles et tâches : Registre minimal, motif, hôte, entrée/sortie, badge, durée conservation, accès agent habilité ; pas de biométrie par défaut.
- Dépendances : M01 si élèves, activation patrimoine/infrastructures à arbitrer, tenant, droits, année/période si applicable.
- Documents : factures, certificats, rapports ou autorisations selon opération ; stockage privé, droits objet, MIME/taille, rétention à valider ; non raccordés.
- Notifications : événements métier, échéances ou incidents selon consentement et habilitation ; aucune donnée sensible dans push ; non démontrées.
- Web : Absent. Android/iOS : parcours dédié non démontré.
- Recette cible : Enregistrer visite fictive, sortie, badge expiré refusé, purge selon politique validée. Non exécutée.
- LOTS : 12,03,13, 14/15/16 transversaux.

## Registre des écarts Bloc 2

| ID | Priorité | Constat et action |
|---|---|---|
| LOG2-01 | P0 | Plans santé fictifs ; aucun backend ni contrôle consentement/accès démontré. |
| LOG2-02 | P0 | Stock médical fictif, alertes expiration statiques ; ne pas utiliser en exploitation. |
| LOG2-03 | P1 | Habilitations et taux sanitaires fictifs ; validation locale et calcul réel requis. |
| LOG2-04 | P0 | Activités M10 : alias dashboard, aucun modèle dédié dans snapshot ni actions spécifiques. |
| LOG2-05 | P0 | Garderie : aucun registre arrivée/départ ou autorisation de retrait dédié. |
| LOG2-06 | P0 | Inscriptions/présences activité absentes ; capacité atomique et isolation à construire. |
| LOG2-07 | P1 | Tarifs activités non raccordés à finance, éviter double facturation. |
| LOG2-08 | P1 | Inventaire et affectations fictifs, aucun historique persistant. |
| LOG2-09 | P1 | Maintenance équipement/bâtiment fictive, aucune liaison dépenses ou indisponibilité. |
| LOG2-10 | P1 | Amortissement et sortie absents, règles comptables à valider. |
| LOG2-11 | P0 | CRUD salles code absent/type omis ; réservations salles fictives, risque de conflit avec timetable_slots ; transaction à construire. |
| LOG2-12 | P0 | Incidents physiques et visiteurs absents ; contrôle accès et confidentialité à construire. |
| LOG2-13 | P1 | Activations santé/patrimoine/infrastructures non dédiées ; arbitrage produit. |
| LOG2-14 | P2 | facilities/page.tsx affiche MAD pour valeur et coût ; remplacer affichage par DH partout, conserver code ISO interne si nécessaire. |
| LOG2-15 | P1 | Pièces jointes, notifications et mobile non raccordés ; tests et UX Horizon nécessaires. |

## Consolidation finale REF-005-B5

| Module | Fiches | Score moyen |
|---|---:|---:|
| LOG-CAN | 4 | 24.25 % |
| LOG-TRN | 5 | 20.60 % |
| LOG-LIB | 4 | 15.50 % |
| LOG-HLT | 5 | 16.00 % |
| LOG-ACT | 4 | 3.25 % |
| LOG-AST | 4 | 11.00 % |
| LOG-FAC | 4 | 14.75 % |
| Total | 30 | 15.27 % |

- Bloc 1 : 19.60 % ; Bloc 2 : 10.93 %.
- États : 13 partiels, 9 maquettes, 8 absents ; aucun PASS E2E.
- Registre consolidé : 30 entrées, 17 P0, 11 P1, 2 P2 (priorités proposées, pas des exploits démontrés).
- Couverture 30/30, globale 176/244 (72,13 %), 5/9 pôles clôturés.
- Convention utilisateur : tous montants visibles en DH, y compris actifs, maintenance, tarifs, factures, exports et mobile ; conserver ISO MAD dans stockage/intégration si nécessaire, aucune conversion numérique par changement de libellé.

### Plan LOT 12 proposé (phases, pas nouveaux LOTS)

| Phase | Travaux et critères |
|---|---|
| 12-A | Inventaire consommateurs et données, sauvegarde, arbitrage modèles transport, activations et rôles ; aucune suppression sans migration validée. |
| 12-B | Contrats SQL/actions cantine, menus/régimes, réservation/consommation atomiques, tests capacité et tenant. |
| 12-C | Transport canonique, arrêts, véhicules/chauffeurs, affectations et pointage, incidents et notifications. |
| 12-D | Bibliothèque exemplaires, prêts/retours atomiques, codes-barres, réservations/relances. |
| 12-E | Santé : validation locale, consentement, confidentialité, contacts, visites, plans, stock et habilitations ; sécurité avant données réelles. |
| 12-F | Activités M10, garderie, inscriptions/présences, capacité, autorisation retrait et finance DH. |
| 12-G | Patrimoine, inventaire, affectations, maintenance, sorties et amortissements selon arbitrage comptable. |
| 12-H | Sites/bâtiments/salles canoniques, réservation sans conflit, maintenance, incidents et visiteurs. |
| 12-I | Interconnexions LOT06/07/08/09/11/13, documents privés, notifications, design Horizon et cartes alphabétiques, mobile LOT15. |
| 12-J | Recette LOT16 : rôles, tenant A/B, activation, concurrence, idempotence, erreurs, audit, Web/Android/iOS ; preuves et GO explicite. |

### Limites et verdict

Aucune modification du code ou de Supabase, aucune nouvelle lecture DEV, aucun test authentifié ni mobile. Les absences sont constatées dans les sources ciblées et l'inventaire historique, pas une preuve universelle d'absence dans toute version. Les scores sont estimations de maturité, pas taux de réussite. Les modèles cibles, activations, rôles, règles santé et comptables sont proposés et nécessitent arbitrage. Le bloc 1 est conservé textuellement. Clôture documentaire 30/30 ; verdict production NO GO.
