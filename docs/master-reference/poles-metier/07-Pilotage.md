# REF-005-B7 — Pilotage et aide à la décision

Baseline source 5d7b64ca2335783ccb6a86538803104a47a1b38b. Snapshot DEV REF003/004 ; aucune nouvelle interrogation. Grille UI20/logique30/persistance25/sécurité15/recette10 ; aucun test exécuté. Scores estimés, non certification. Pilotage transversal, pas de switch commercial propre ; chaque métrique hérite des modules sources et permissions.

## Bloc 1/2 — Sous-modules 1 à 9

| N° | ID | Libellé | État | Score |
|---:|---|---|---|---:|
| 1 | PIL-DAS-01 | Effectifs et admissions | Partiel | 54 % |
| 2 | PIL-DAS-02 | Réussite et résultats | Partiel | 34 % |
| 3 | PIL-DAS-03 | Absentéisme | Partiel | 40 % |
| 4 | PIL-DAS-04 | Indicateurs financiers | Partiel | 56 % |
| 5 | PIL-DAS-05 | Indicateurs RH | Partiel | 15 % |
| 6 | PIL-REP-01 | Rapports personnalisés | Absent | 0 % |
| 7 | PIL-REP-02 | Exports CSV et Excel | Partiel | 42 % |
| 8 | PIL-REP-03 | Rapports PDF | Absent | 0 % |
| 9 | PIL-REP-04 | Planification de diffusion | Absent | 0 % |

### 1. PIL-DAS-01 — Effectifs et admissions

- Catalogue : implemented ; route /school/dashboard ; historique : CODE_VERIFIED.
- Objectif : Effectifs et admissions, données vérifiables et périmètre explicite.
- État : Partiel ; **54 %** (UI 16/20, logique 13/30, persistance 18/25, sécurité 7/15, recette 0/10).
- Preuves : dashboard/page.tsx count students et classes par school_id, sans année ni statut ; libellé Élèves inscrits alors que students inclut potentiellement non-inscrits ; aucun KPI admissions ; liens vers admissions/classes ; erreurs distinguées du zéro.
- Données et dépendances : students, classes, admissions, enrollments et student_enrollments ; deux modèles inscription à réconcilier (REF003/B2).
- Permissions cibles : direction/propriétaire habilité, service selon mandat et métrique ; groupe agrégats des écoles rattachées autorisées, plateforme indicateurs SaaS seulement par défaut ; parent/élève données propres via portail, enseignant classes affectées ; aucun accès transversal implicite. Activation des modules sources, RLS et contrôle serveur.
- Règles et tâches : Définir effectif actif distinct par inscription canonique école/année/date, statut et classe ; admissions par étape et cohorte, conversion acceptés/inscrits avec dénominateur explicite ; distinguer flux et stock.
- Documents : rapport effectifs minimisé ; permissions, rétention, traçabilité ; flux dédié non démontré sauf génération XLSX de démonstration.
- Notifications : seuil effectif ; cible, pas de raccordement démontré.
- Web : Partiel. Android/iOS : aucun parcours pilotage complet démontré ; App.tsx compteurs élèves/présences/factures adjacents selon REF002.
- Recette cible : Deux années, élève retiré et doublon historique, admission convertie, école B, zéro réel et erreur ; comparer agrégats à jeu de référence. Non exécutée.
- LOTS : 06,07,02, 03/14/15/16 transversaux.

### 2. PIL-DAS-02 — Réussite et résultats

- Catalogue : implemented ; route /school/dashboard ; historique : CODE_VERIFIED.
- Objectif : Réussite et résultats, données vérifiables et périmètre explicite.
- État : Partiel ; **34 %** (UI 10/20, logique 5/30, persistance 13/25, sécurité 6/15, recette 0/10).
- Preuves : dashboard count evaluations par école uniquement ; badge Barème C05 statique ; aucun calcul notes/réussite ; grades/page.tsx adjacent, anomalies de génération REF005-B2.
- Données et dépendances : evaluations, grade_entries, grades, report_card_snapshots ; cohérence modèle notes et bulletins à corriger.
- Permissions cibles : direction/propriétaire habilité, service selon mandat et métrique ; groupe agrégats des écoles rattachées autorisées, plateforme indicateurs SaaS seulement par défaut ; parent/élève données propres via portail, enseignant classes affectées ; aucun accès transversal implicite. Activation des modules sources, RLS et contrôle serveur.
- Règles et tâches : Définir moyenne pondérée par matière, période et barème, taux réussite selon seuil validé, population éligible, notes manquantes et absences distinctes ; résultats publiés vs brouillons ; comparaison cohortes sans exposer élèves.
- Documents : rapport résultats agrégé ; permissions, rétention, traçabilité ; flux dédié non démontré sauf génération XLSX de démonstration.
- Notifications : résultats publiés ; cible, pas de raccordement démontré.
- Web : Partiel. Android/iOS : aucun parcours pilotage complet démontré ; App.tsx compteurs élèves/présences/factures adjacents selon REF002.
- Recette cible : Notes pondérées, absence, non évalué, zéro, bulletin brouillon, seuil exact, deux écoles/années ; comparaison calcul indépendant. Non exécutée.
- LOTS : 07,06, 03/14/15/16 transversaux.

### 3. PIL-DAS-03 — Absentéisme

- Catalogue : implemented ; route /school/dashboard ; historique : CODE_VERIFIED.
- Objectif : Absentéisme, données vérifiables et périmètre explicite.
- État : Partiel ; **40 %** (UI 12/20, logique 7/30, persistance 15/25, sécurité 6/15, recette 0/10).
- Preuves : dashboard count attendance_justifications status pending par école ; aucun taux d'absence ni retard ; groupe attendanceRate fictif ; parcours attendance adjacent REF005-B2.
- Données et dépendances : attendance_records, attendance_justifications, timetable_slots, enrollments ; attendance historique à réconcilier.
- Permissions cibles : direction/propriétaire habilité, service selon mandat et métrique ; groupe agrégats des écoles rattachées autorisées, plateforme indicateurs SaaS seulement par défaut ; parent/élève données propres via portail, enseignant classes affectées ; aucun accès transversal implicite. Activation des modules sources, RLS et contrôle serveur.
- Règles et tâches : Dénominateur séances attendues ou journées selon définition explicite ; distinguer absent, late, excused, non saisi ; période, classe, année ; éviter double comptage séance/journée ; file justificatifs séparée.
- Documents : rapport assiduité ; permissions, rétention, traçabilité ; flux dédié non démontré sauf génération XLSX de démonstration.
- Notifications : seuil absence ; cible, pas de raccordement démontré.
- Web : Partiel. Android/iOS : aucun parcours pilotage complet démontré ; App.tsx compteurs élèves/présences/factures adjacents selon REF002.
- Recette cible : Séance non saisie, absence justifiée, retard, élève non inscrit, jour férié, changement de classe, deux écoles ; vérifier taux et couverture. Non exécutée.
- LOTS : 07,11,06, 03/14/15/16 transversaux.

### 4. PIL-DAS-04 — Indicateurs financiers

- Catalogue : implemented ; route /school/dashboard ; historique : CODE_VERIFIED.
- Objectif : Indicateurs financiers, données vérifiables et périmètre explicite.
- État : Partiel ; **56 %** (UI 16/20, logique 16/30, persistance 17/25, sécurité 7/15, recette 0/10).
- Preuves : dashboard somme school_invoices paid_cents et total_cents par école, sans année/statut/période ni pagination explicite ; platform somme saas_invoices paid_cents séparément ; erreurs école affichées, plateforme ignore erreurs ; formatMoneyCents défaut MAD.
- Données et dépendances : school_invoices, school_payments, invoices/payments historiques, saas_invoices/saas_payments ; REF005-B3 et REF003/004.
- Permissions cibles : direction/propriétaire habilité, service selon mandat et métrique ; groupe agrégats des écoles rattachées autorisées, plateforme indicateurs SaaS seulement par défaut ; parent/élève données propres via portail, enseignant classes affectées ; aucun accès transversal implicite. Activation des modules sources, RLS et contrôle serveur.
- Règles et tâches : Agrégats SQL tenant/année/période, factures valides et avoirs, encaissements selon date paiement, solde, impayés échus, taux recouvrement défini, rapprochement ; pas de mélange SaaS/école/paie ni de devises ; DH visible.
- Documents : rapport financier DH ; permissions, rétention, traçabilité ; flux dédié non démontré sauf génération XLSX de démonstration.
- Notifications : écart recouvrement ; cible, pas de raccordement démontré.
- Web : Partiel. Android/iOS : aucun parcours pilotage complet démontré ; App.tsx compteurs élèves/présences/factures adjacents selon REF002.
- Recette cible : Facture annulée, paiement partiel, avoir, remboursement, > limite API, deux années, devise distincte, accès finance refusé ; rapprochement exact centimes. Non exécutée.
- LOTS : 08,04,02, 03/14/15/16 transversaux.

### 5. PIL-DAS-05 — Indicateurs RH

- Catalogue : partial ; route /school/dashboard ; historique : PARTIAL.
- Objectif : Indicateurs RH, données vérifiables et périmètre explicite.
- État : Partiel ; **15 %** (UI 0/20, logique 3/30, persistance 8/25, sécurité 4/15, recette 0/10).
- Preuves : dashboard aucune requête hr_employees/hr_leaves ; aucune carte RH ; pages RH adjacentes avec incompatibilités REF005-B6 ; aucune paie réelle.
- Données et dépendances : hr_employees, hr_leaves ; contrat/temps/paie dédiés absents du snapshot.
- Permissions cibles : direction/propriétaire habilité, service selon mandat et métrique ; groupe agrégats des écoles rattachées autorisées, plateforme indicateurs SaaS seulement par défaut ; parent/élève données propres via portail, enseignant classes affectées ; aucun accès transversal implicite. Activation des modules sources, RLS et contrôle serveur.
- Règles et tâches : Effectifs actifs, équivalent temps plein, absences, postes vacants, rotation, masse salariale seulement après moteur fiable ; accès agrégé minimal, suppression petites cellules selon règle validée.
- Documents : rapport RH confidentiel ; permissions, rétention, traçabilité ; flux dédié non démontré sauf génération XLSX de démonstration.
- Notifications : alerte RH agrégée ; cible, pas de raccordement démontré.
- Web : Partiel. Android/iOS : aucun parcours pilotage complet démontré ; App.tsx compteurs élèves/présences/factures adjacents selon REF002.
- Recette cible : Salarié sorti, contrat partiel, congé, donnée inconnue, petite équipe, rôle sans droit RH, M12 désactivé. Non exécutée.
- LOTS : 12,06,03, 03/14/15/16 transversaux.

### 6. PIL-REP-01 — Rapports personnalisés

- Catalogue : partial ; route /school/reports ; historique : PARTIAL.
- Objectif : Rapports personnalisés, données vérifiables et périmètre explicite.
- État : Absent ; **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuves : catalogue route /school/reports absente de l'arbre source ; aucun constructeur de rapports dédié identifié ; dashboard fixe et export Massar adjacent ne constituent pas un rapport personnalisé.
- Données et dépendances : Aucune table dédiée de définition rapport dans inventaire REF003.
- Permissions cibles : direction/propriétaire habilité, service selon mandat et métrique ; groupe agrégats des écoles rattachées autorisées, plateforme indicateurs SaaS seulement par défaut ; parent/élève données propres via portail, enseignant classes affectées ; aucun accès transversal implicite. Activation des modules sources, RLS et contrôle serveur.
- Règles et tâches : Catalogue de métriques autorisées, dimensions/filtres, modèles enregistrés, prévisualisation, limites volume, contrôle permissions à chaque exécution ; aucune saisie SQL libre.
- Documents : modèle et résultat privé ; permissions, rétention, traçabilité ; flux dédié non démontré sauf génération XLSX de démonstration.
- Notifications : rapport prêt ; cible, pas de raccordement démontré.
- Web : Absent. Android/iOS : aucun parcours pilotage complet démontré ; App.tsx compteurs élèves/présences/factures adjacents selon REF002.
- Recette cible : Créer modèle fictif, enregistrer et réouvrir, modifier filtre, refuser dimension interdite, changement de rôle et école. Non exécutée.
- LOTS : 06,13,02, 03/14/15/16 transversaux.

### 7. PIL-REP-02 — Exports CSV et Excel

- Catalogue : implemented ; route /school/massar ; historique : CODE_VERIFIED.
- Objectif : Exports CSV et Excel, données vérifiables et périmètre explicite.
- État : Partiel ; **42 %** (UI 15/20, logique 19/30, persistance 3/25, sécurité 5/15, recette 0/10).
- Preuves : massar/page.tsx handleExportXlsx appelle formatMinimizedStudentExport puis XLSX.utils.json_to_sheet/book_new/book_append_sheet/writeFile ; sampleStudents/sampleEnrollments fictifs, année et fichier fixes ; aucun CSV dans ce parcours ; tests unitaires source domain.test.ts non exécutés.
- Données et dépendances : students, enrollments ; aucune lecture Supabase dans page export ; helper map enrollment par studentId filtré année, pas école ni statut, dernière inscription gagne, tous students exportés même unassigned.
- Permissions cibles : direction/propriétaire habilité, service selon mandat et métrique ; groupe agrégats des écoles rattachées autorisées, plateforme indicateurs SaaS seulement par défaut ; parent/élève données propres via portail, enseignant classes affectées ; aucun accès transversal implicite. Activation des modules sources, RLS et contrôle serveur.
- Règles et tâches : Exporter données autorisées côté serveur, filtre tenant/année/statut, pagination, CSV UTF-8 et XLSX, types texte explicites pour identifiants, neutralisation formule et tests caractères initiaux/espaces ; minimisation 7 colonnes Massar, pas d'API Massar supposée ; audit et durée de vie.
- Documents : CSV/XLSX minimisé ; permissions, rétention, traçabilité ; flux dédié non démontré sauf génération XLSX de démonstration.
- Notifications : export prêt ; cible, pas de raccordement démontré.
- Web : Partiel. Android/iOS : aucun parcours pilotage complet démontré ; App.tsx compteurs élèves/présences/factures adjacents selon REF002.
- Recette cible : Deux écoles, année différente, inscription multiple, identifiant 00142, formule =/+/−/@/tab/CR, volume élevé, CSV/XLSX relus, droits révoqués. Non exécutée.
- LOTS : 13,06,02, 03/14/15/16 transversaux.

### 8. PIL-REP-03 — Rapports PDF

- Catalogue : partial ; route /school/reports ; historique : PARTIAL.
- Objectif : Rapports PDF, données vérifiables et périmètre explicite.
- État : Absent ; **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuves : /school/reports absent ; aucun générateur PDF de rapport pilotage identifié dans arbre ciblé ; report_card_snapshots ne constitue pas un PDF pilotage ; boutons PDF RH fictifs (B6).
- Données et dépendances : school_documents, school_document_grants et audit_logs fondations adjacentes.
- Permissions cibles : direction/propriétaire habilité, service selon mandat et métrique ; groupe agrégats des écoles rattachées autorisées, plateforme indicateurs SaaS seulement par défaut ; parent/élève données propres via portail, enseignant classes affectées ; aucun accès transversal implicite. Activation des modules sources, RLS et contrôle serveur.
- Règles et tâches : Génération serveur depuis même snapshot que tableau, pagination, en-tête établissement, période, version métriques, FR/AR/EN RTL, DH, stockage privé et accès à la demande.
- Documents : PDF privé ; permissions, rétention, traçabilité ; flux dédié non démontré sauf génération XLSX de démonstration.
- Notifications : PDF prêt ; cible, pas de raccordement démontré.
- Web : Absent. Android/iOS : aucun parcours pilotage complet démontré ; App.tsx compteurs élèves/présences/factures adjacents selon REF002.
- Recette cible : Comparer totaux PDF/tableau, caractères arabes, multipage, téléchargement autre école refusé, révocation, aucun document public. Non exécutée.
- LOTS : 13,14,06, 03/14/15/16 transversaux.

### 9. PIL-REP-04 — Planification de diffusion

- Catalogue : planned ; route aucune ; historique : NOT_IMPLEMENTED.
- Objectif : Planification de diffusion, données vérifiables et périmètre explicite.
- État : Absent ; **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuves : catalogue planned sans route ; aucun planificateur de rapports dédié identifié ; notifications_log et migration notification retard adjacents, pas preuve de scheduler de rapports.
- Données et dépendances : notifications_log, school_documents, audit_logs ; aucune table schedule/run dédiée dans inventaire.
- Permissions cibles : direction/propriétaire habilité, service selon mandat et métrique ; groupe agrégats des écoles rattachées autorisées, plateforme indicateurs SaaS seulement par défaut ; parent/élève données propres via portail, enseignant classes affectées ; aucun accès transversal implicite. Activation des modules sources, RLS et contrôle serveur.
- Règles et tâches : Planification par fuseau Africa/Casablanca, destinataires habilités revalidés à chaque envoi, lien privé expirant, file idempotente, retries, annulation, journal, aucun envoi réel pendant recette.
- Documents : rapport et journal diffusion ; permissions, rétention, traçabilité ; flux dédié non démontré sauf génération XLSX de démonstration.
- Notifications : échec ou disponibilité diffusion ; cible, pas de raccordement démontré.
- Web : Absent. Android/iOS : aucun parcours pilotage complet démontré ; App.tsx compteurs élèves/présences/factures adjacents selon REF002.
- Recette cible : Horaires et changement heure, double déclenchement, destinataire révoqué, erreur/retry, école B, annulation et lien expiré. Non exécutée.
- LOTS : 11,13,16, 03/14/15/16 transversaux.

## Analyse transversale des tableaux de bord

### Établissement

school/dashboard/page.tsx : requireSchoolContext(q.school), force-dynamic, six requêtes Promise.all : students count exact head, classes count exact head, evaluations count exact head, attendance_justifications count exact head status pending, school_invoices total_cents/paid_cents, audit_logs id/action_code/entity_type/created_at cinq derniers. Toutes filtrent school_id, aucune academic_year_id ou période. L'année active est affichée mais ne pilote pas les agrégats. Les erreurs sont distinguées par tiret ou message ; une réponse vide sous RLS peut toutefois être interprétée comme zéro. Les cartes KPI sont des div sans drill-down ; accès rapides séparés, non alphabétiques. Pas de tendances, filtres de période, comparaisons ou fraîcheur explicite. Le module-guard map ne contient ni dashboard ni reports ; vérifier permissions de chaque métrique, pas seulement accès page. Les données sont accessibles selon RLS, pas preuve de droit métier suffisant. Le contexte sélectionne une école accessible et peut retomber sur première école (REF004) ; rendre sélection explicite pour exports.

### Plateforme SaaS

platform/page.tsx vérifie auth.getUser et RPC is_platform_admin, huit lectures (schools, saas_plans, saas_subscriptions, saas_invoices, saas_prospects, saas_support_tickets, saas_commercial_agreements, saas_owner_invitations). Quatre KPI : activeSchools status active OU is_active, trialSubs status trial sans dates, totalSaasPaidCents somme paid_cents, openTickets open/in_progress. Erreurs de requêtes non récupérées ; risque faux zéro. Pas de pagination explicite ni période. L'OR peut compter un statut contradictoire ; définir source canonique. Le formulaire accepte MAD/EUR/USD, agrégat ne sélectionne pas devise ; risque somme de devises incompatibles si données multidevises. Vérifier modèle et politique commerciale avant agrégation, ne jamais relabelliser EUR/USD en DH. Séparer finance SaaS, scolaire et paie.

### Groupe

group/page.tsx : tableau statique de deux écoles, effectifs 420/315, assiduité 96,4/94,8 %, identifiant G001 en dur ; aucune requête ni contrôle local de rôle ; protection ancêtre non vérifiée. Ne pas considérer ces valeurs comme données réelles. Consolidation cible par rattachements et mandats datés, agrégats pondérés sur numérateurs/dénominateurs, pas moyenne simple de taux, accès nominatif seulement mandat explicite. Aucune donnée réelle de groupe consultée.

### Exactitude et performances

Les sommes JS sur SELECT sans pagination explicite peuvent être tronquées par limite PostgREST ; seuil effectif non vérifié. Préférer agrégats SQL sécurisés, pagination stable pour détails, index mesurés par EXPLAIN sur données de test, snapshots cohérents ou horodatage de fraîcheur. Ne pas confondre zéro, indisponible, non autorisé, module désactivé et donnée non renseignée. Dictionnaire KPI versionné : ID, définition, numérateur/dénominateur, unité, population, statut, période, fuseau, source canonique, permission, fréquence, règle de données manquantes et preuve. Les fonctions de lecture doivent respecter RLS/grants, éviter SECDEF sans nécessité ; pas de SQL libre depuis UI. Aucun test de charge effectué.

### Export Massar : vrai mécanisme, fausses données

packages/domain/src/massar.ts neutralizeSpreadsheetCell préfixe apostrophe si premier caractère =,+,-,@,tab,CR. formatMinimizedStudentExport retourne exactement sept champs studentId, studentExternalId, massar, name, academicYear, classId, enrollmentStatus ; map année seulement, pas tenant, pas filtre statut, tous élèves exportés. L'appelant doit garantir périmètre ; ajouter tests inter-écoles et doublons. La page annonce typage texte @ mais ne configure pas explicitement format de cellule ; vérifier fichier réel et conservation zéros initiaux. Les tests source domain.test.ts couvrent neutralisation/7 colonnes et parent divergent ; non exécutés. previewMassarImport est un aperçu sur échantillon, pas import réel. Aucun accès API Massar supposé.

### Convention DH et design

packages/ui/src/utils.ts formatMoneyCents(cents,currency='MAD',locale='fr-MA') utilise Intl.NumberFormat currency ; fallback affiche code. Le rendu DH n'est pas garanti explicitement. Centraliser affichage DH pour dirham, garder code ISO interne, respecter devises étrangères si autorisées ; ne pas ajouter deux unités. Horizon, cartes alphabétiques par espace, FR/AR/EN, RTL, accessibilité, responsive, états chargement/erreur/absence/permission et drill-down autorisé. Aucune correction applicative effectuée.

## Registre Bloc 1

| ID | Priorité | Écart |
|---|---|---|
| PIL1-01 | P0 | Année affichée mais aucun filtre annuel dashboard |
| PIL1-02 | P0 | Agrégats financiers sans périmètre statut/période et risque troncature |
| PIL1-03 | P0 | Permissions par métrique et export non démontrées |
| PIL1-04 | P0 | Risque agrégation SaaS multidevise et statuts contradictoires |
| PIL1-05 | P1 | Effectifs comptés depuis students, pas inscription canonique |
| PIL1-06 | P1 | Réussite remplacée par nombre évaluations |
| PIL1-07 | P1 | Absentéisme remplacé par file justificatifs |
| PIL1-08 | P1 | Indicateurs RH absents du dashboard |
| PIL1-09 | P1 | Groupe fictif sans consolidation |
| PIL1-10 | P1 | Route rapports absente |
| PIL1-11 | P1 | Export XLSX sur échantillon et CSV non raccordé |
| PIL1-12 | P1 | Helper export sans filtre tenant/statut et ambiguïté inscriptions |
| PIL1-13 | P1 | PDF et diffusion planifiée absents |
| PIL1-14 | P1 | Erreurs plateforme masquées en zéro |
| PIL1-15 | P2 | Convention DH non garantie par formatter |
| PIL1-16 | P2 | Cartes non alphabétiques, pas drill-down ni fraîcheur |
| PIL1-17 | P2 | Typage XLSX annoncé mais non explicitement configuré |

## Synthèse provisoire

PIL-DAS 39.80 % ; PIL-REP 10.50 % ; Bloc 1 26.78 %. 6 partiels, 3 absents, 0 certifié E2E. 17 entrées (4 P0,10 P1,3 P2), priorités proposées. Couverture 9/17 Pilotage, 201/244 globale (82,38 %). Aucun nouveau test, aucune nouvelle interrogation DEV, aucun code ou Supabase modifié. Verdict production NO GO. Les absences sont limitées au périmètre inventorié.

## Bloc 2/2 — Sous-modules 10 à 17

| N° | ID | Libellé | État | Score |
|---:|---|---|---|---:|
| 10 | PIL-OBJ-01 | Objectifs par service | Partiel | 11 % |
| 11 | PIL-OBJ-02 | Plans d'action | Partiel | 53 % |
| 12 | PIL-OBJ-03 | Contrôles qualité | Partiel | 11 % |
| 13 | PIL-OBJ-04 | Enquêtes de satisfaction | Absent | 0 % |
| 14 | PIL-RSK-01 | Registre des risques | Absent | 0 % |
| 15 | PIL-RSK-02 | Incidents et signalements | Partiel | 39 % |
| 16 | PIL-RSK-03 | Actions correctives | Partiel | 42 % |
| 17 | PIL-RSK-04 | Suivi réglementaire par pays | Maquette | 10 % |

### 10. PIL-OBJ-01 — Objectifs par service

- Catalogue : partial ; route /school/reports.
- Objectif : Objectifs par service, suivi vérifiable et responsabilité explicite.
- État : Partiel ; **11 %** (UI 0/20, logique 3/30, persistance 5/25, sécurité 3/15, recette 0/10).
- Preuves : Route /school/reports absente ; dashboard KPI fixes ; school_tasks et organigramme adjacent, aucun objectif chiffré lié à service identifié.
- Données et dépendances : school_tasks, school_roles, audit_logs ; pas de table dédiée objectifs dans REF003.
- Permissions cibles : propriétaire/direction selon mandat, responsable du service concerné, contrôleur habilité ; groupe agrégats autorisés uniquement, plateforme SaaS séparée ; parent/élève/enseignant uniquement signalement ou réponse autorisée et données propres. Aucun droit implicite de consultation des dossiers sensibles.
- Règles et tâches : Définir service, responsable, période, métrique versionnée, baseline, cible, unité, seuil, validation et historique ; distinguer cible et résultat ; pas de score individuel automatique.
- Documents : fiche objectif ; stockage privé, accès, rétention et audit à définir.
- Notifications : écart cible ; cible non démontrée.
- Web : Partiel. Android/iOS : aucun parcours dédié démontré ; prévoir saisie/consultation adaptée au rôle, sans données sensibles dans push.
- Recette cible : Créer objectif, changer période, cible zéro, KPI indisponible, mandat révoqué, école B ; vérifier calcul et historique. Non exécutée.
- LOTS : 06,03, 14/15/16 transversaux.

### 11. PIL-OBJ-02 — Plans d'action

- Catalogue : partial ; route /school/tasks.
- Objectif : Plans d'action, suivi vérifiable et responsabilité explicite.
- État : Partiel ; **53 %** (UI 15/20, logique 15/30, persistance 17/25, sécurité 6/15, recette 0/10).
- Preuves : school/tasks/page.tsx liste 100 tâches école, formulaire titre/description/priorité/échéance ; actions createTask et updateTaskStatus réelles, Zod, auth, filtre id/school, refus état terminal et vérification ligne ; aucun plan parent ni lien objectif, aucun sélecteur assigné malgré champ accepté.
- Données et dépendances : school_tasks : due_date et due_at, assigned_to et assignee_user_id coexistent ; migration 20261202093000_school_tasks_workflows.sql ajoute champs et index, préserve autorisation historique ; communication/actions.ts crée todo, autre parcours open.
- Permissions cibles : propriétaire/direction selon mandat, responsable du service concerné, contrôleur habilité ; groupe agrégats autorisés uniquement, plateforme SaaS séparée ; parent/élève/enseignant uniquement signalement ou réponse autorisée et données propres. Aucun droit implicite de consultation des dossiers sensibles.
- Règles et tâches : Réutiliser moteur tâche canonique, plan multi-actions, jalons, responsable habilité, dépendances, avancement, preuves, validation, dates et fuseau ; transitions explicites et audit.
- Documents : plan et preuves ; stockage privé, accès, rétention et audit à définir.
- Notifications : échéance et blocage ; cible non démontrée.
- Web : Partiel. Android/iOS : aucun parcours dédié démontré ; prévoir saisie/consultation adaptée au rôle, sans données sensibles dans push.
- Recette cible : Plan 3 tâches, assignation hors école refusée, statut terminal, concurrence, échéance locale, dépassement 100 lignes, échec RLS, preuve de clôture. Non exécutée.
- LOTS : 06,11,03, 14/15/16 transversaux.

### 12. PIL-OBJ-03 — Contrôles qualité

- Catalogue : partial ; route /school/reports.
- Objectif : Contrôles qualité, suivi vérifiable et responsabilité explicite.
- État : Partiel ; **11 %** (UI 0/20, logique 3/30, persistance 5/25, sécurité 3/15, recette 0/10).
- Preuves : Route reports absente ; governance/audit/page.tsx mockAuditLogs et mockValidations ; dashboard audit_logs réel limité 5 ; aucune checklist qualité dédiée.
- Données et dépendances : audit_logs, approval_requests, school_tasks, school_documents ; audit technique distinct du contrôle qualité.
- Permissions cibles : propriétaire/direction selon mandat, responsable du service concerné, contrôleur habilité ; groupe agrégats autorisés uniquement, plateforme SaaS séparée ; parent/élève/enseignant uniquement signalement ou réponse autorisée et données propres. Aucun droit implicite de consultation des dossiers sensibles.
- Règles et tâches : Modèles versionnés, critères, échantillons, résultat conforme/non conforme/non applicable, preuve, contrôleur indépendant, validation, non-conformité liée à action.
- Documents : checklist et preuves ; stockage privé, accès, rétention et audit à définir.
- Notifications : non-conformité ; cible non démontrée.
- Web : Partiel. Android/iOS : aucun parcours dédié démontré ; prévoir saisie/consultation adaptée au rôle, sans données sensibles dans push.
- Recette cible : Checklist versionnée, preuve privée, contrôle incomplet, auto-validation refusée, non-conformité réouverte, école B. Non exécutée.
- LOTS : 06,13,16, 14/15/16 transversaux.

### 13. PIL-OBJ-04 — Enquêtes de satisfaction

- Catalogue : partial ; route /school/communication.
- Objectif : Enquêtes de satisfaction, suivi vérifiable et responsabilité explicite.
- État : Absent ; **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuves : communication/page.tsx messages et tâches, aucune enquête, question, réponse ou campagne dédiée identifiée ; une annonce n'est pas une enquête.
- Données et dépendances : messages et notifications_log adjacents, aucune table dédiée enquête dans REF003.
- Permissions cibles : propriétaire/direction selon mandat, responsable du service concerné, contrôleur habilité ; groupe agrégats autorisés uniquement, plateforme SaaS séparée ; parent/élève/enseignant uniquement signalement ou réponse autorisée et données propres. Aucun droit implicite de consultation des dossiers sensibles.
- Règles et tâches : Campagne, audience, questions versionnées, réponse unique ou anonyme selon choix explicite, confidentialité, consentement si applicable, seuil agrégat, export minimisé ; ne pas promettre anonymat si identifiants conservés.
- Documents : questionnaire et synthèse ; stockage privé, accès, rétention et audit à définir.
- Notifications : invitation et clôture ; cible non démontrée.
- Web : Absent. Android/iOS : aucun parcours dédié démontré ; prévoir saisie/consultation adaptée au rôle, sans données sensibles dans push.
- Recette cible : Invitation révoquée, double réponse, anonymat, faible effectif, clôture, école B, accès résultats selon rôle. Non exécutée.
- LOTS : 11,06,13, 14/15/16 transversaux.

### 14. PIL-RSK-01 — Registre des risques

- Catalogue : partial ; route /school/reports.
- Objectif : Registre des risques, suivi vérifiable et responsabilité explicite.
- État : Absent ; **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuves : Route reports absente ; mockAlerts sécurité ne constitue pas un registre des risques prospectif ; aucune table dédiée identifiée.
- Données et dépendances : audit_logs, school_tasks, school_documents adjacents.
- Permissions cibles : propriétaire/direction selon mandat, responsable du service concerné, contrôleur habilité ; groupe agrégats autorisés uniquement, plateforme SaaS séparée ; parent/élève/enseignant uniquement signalement ou réponse autorisée et données propres. Aucun droit implicite de consultation des dossiers sensibles.
- Règles et tâches : Risque, catégorie, cause, conséquence, probabilité/impact, niveau inhérent/résiduel, contrôle, propriétaire, échéance, acceptation habilitée, revue périodique.
- Documents : fiche risque ; stockage privé, accès, rétention et audit à définir.
- Notifications : risque critique ; cible non démontrée.
- Web : Absent. Android/iOS : aucun parcours dédié démontré ; prévoir saisie/consultation adaptée au rôle, sans données sensibles dans push.
- Recette cible : Matrice bornée, risque critique, contrôle inefficace, révision, acceptation non autorisée, école B. Non exécutée.
- LOTS : 06,02,16, 14/15/16 transversaux.

### 15. PIL-RSK-02 — Incidents et signalements

- Catalogue : partial ; route /school/reports.
- Objectif : Incidents et signalements, suivi vérifiable et responsabilité explicite.
- État : Partiel ; **39 %** (UI 12/20, logique 10/30, persistance 12/25, sécurité 5/15, recette 0/10).
- Preuves : discipline/page.tsx insert discipline_events et liste école, type incident/warning/sanction/reward, gravité low/medium/high ; governance/security/page.tsx mockAlerts ; tickets SaaS séparés ; aucun workflow incident transversal démontré.
- Données et dépendances : discipline_events, saas_support_tickets, audit_logs ; distinguer incident élève, sécurité, santé, technique, réclamation.
- Permissions cibles : propriétaire/direction selon mandat, responsable du service concerné, contrôleur habilité ; groupe agrégats autorisés uniquement, plateforme SaaS séparée ; parent/élève/enseignant uniquement signalement ou réponse autorisée et données propres. Aucun droit implicite de consultation des dossiers sensibles.
- Règles et tâches : Canal confidentiel, classification, triage, responsable, statut, chronologie, preuves privées, escalade et clôture ; séparation des catégories et droits ; pas de diffusion nominative générale.
- Documents : dossier incident confidentiel ; stockage privé, accès, rétention et audit à définir.
- Notifications : triage et escalade ; cible non démontrée.
- Web : Partiel. Android/iOS : aucun parcours dédié démontré ; prévoir saisie/consultation adaptée au rôle, sans données sensibles dans push.
- Recette cible : Signalement confidentiel, incident critique, pièce privée, acteur non habilité, changement école, réouverture, journal et absence de fuite. Non exécutée.
- LOTS : 06,11,02,12, 14/15/16 transversaux.

### 16. PIL-RSK-03 — Actions correctives

- Catalogue : partial ; route /school/tasks.
- Objectif : Actions correctives, suivi vérifiable et responsabilité explicite.
- État : Partiel ; **42 %** (UI 12/20, logique 10/30, persistance 15/25, sécurité 5/15, recette 0/10).
- Preuves : Tâches réelles avec statut done/completed_at et blocked/escalated_at ; pas de lien risque/incident/contrôle, analyse cause, preuve ni vérification efficacité ; timestamp escalated_at ne prouve pas notification.
- Données et dépendances : school_tasks, audit_logs, school_documents ; même moteur que plans d'action.
- Permissions cibles : propriétaire/direction selon mandat, responsable du service concerné, contrôleur habilité ; groupe agrégats autorisés uniquement, plateforme SaaS séparée ; parent/élève/enseignant uniquement signalement ou réponse autorisée et données propres. Aucun droit implicite de consultation des dossiers sensibles.
- Règles et tâches : Correction immédiate distincte action corrective, cause racine, responsable, délai, preuve, vérificateur indépendant, efficacité, réouverture ; clôture tâche ne clôt pas automatiquement incident.
- Documents : preuve correction et efficacité ; stockage privé, accès, rétention et audit à définir.
- Notifications : retard et vérification ; cible non démontrée.
- Web : Partiel. Android/iOS : aucun parcours dédié démontré ; prévoir saisie/consultation adaptée au rôle, sans données sensibles dans push.
- Recette cible : Action terminée sans preuve, vérificateur identique refusé si règle, récidive, réouverture, délai dépassé, accès inter-école. Non exécutée.
- LOTS : 06,11,16, 14/15/16 transversaux.

### 17. PIL-RSK-04 — Suivi réglementaire par pays

- Catalogue : planned ; route aucune.
- Objectif : Suivi réglementaire par pays, suivi vérifiable et responsabilité explicite.
- État : Maquette ; **10 %** (UI 8/20, logique 2/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuves : governance/privacy/page.tsx mockClassifications/mockConsents/mockRetentionSchedule/mockDeletionLogs/mockDataSubjectRights ; security/page.tsx mockRetentionPolicies et références juridiques fictives/non vérifiées ; aucune gestion pays/version réglementaire démontrée.
- Données et dépendances : school_documents et audit_logs adjacents ; aucune table dédiée obligations pays identifiée.
- Permissions cibles : propriétaire/direction selon mandat, responsable du service concerné, contrôleur habilité ; groupe agrégats autorisés uniquement, plateforme SaaS séparée ; parent/élève/enseignant uniquement signalement ou réponse autorisée et données propres. Aucun droit implicite de consultation des dossiers sensibles.
- Règles et tâches : Référentiel pays versionné, source officielle, date effet, applicabilité, responsable, échéance, preuve, validation juridique locale ; Maroc en premier proposé, pas de transposition automatique RGPD ni de suppression automatique depuis maquette.
- Documents : texte officiel et preuve conformité ; stockage privé, accès, rétention et audit à définir.
- Notifications : échéance réglementaire ; cible non démontrée.
- Web : Maquette. Android/iOS : aucun parcours dédié démontré ; prévoir saisie/consultation adaptée au rôle, sans données sensibles dans push.
- Recette cible : Deux pays, règle future, obligation expirée, preuve manquante, validation juridique, suspension suppression en cas de conservation légale. Non exécutée.
- LOTS : 13,02,16, 14/15/16 transversaux.

## Analyse transversale Bloc 2

### Moteur de tâches : réutilisation, pas duplication

Sources : apps/web/src/app/school/tasks/page.tsx, actions.ts ; school/communication/page.tsx, actions.ts ; migration 20261202093000_school_tasks_workflows.sql ; REF003 table 79. Le snapshot confirme coexistence due_date date/due_at timestamptz et assigned_to/assignee_user_id, tous deux FK profiles(id), sans preuve d'appartenance école par cette FK seule. Le parcours communication crée todo, le parcours tâches open ; migration autorise les deux. Le formulaire tâches n'expose pas assignee_user_id ; le serveur accepte UUID fourni. Authentification et RLS ne démontrent pas contrôle métier d'assignation. updateTaskStatus accepte tout état de la liste sauf modification d'une ligne terminale, sans matrice de transitions ; blocked renseigne escalated_at sans mécanisme de notification démontré ; done renseigne completed_at sans preuve. Date datetime-local convertie via Date.parse/new Date sans fuseau explicite. La liste est limitée à 100 sans pagination. Le message erreur de lecture suggère migration même si cause différente et affiche détail SQL ; distinguer erreur, absence et refus. Réconcilier consommateurs, backfill vérifié, compatibilité transitoire, tests avant retrait de colonnes. Ne pas conclure doublons de lignes. Politiques REF004 repérées : #### Politique 282 — school_tasks / sms_task_assignee_select; #### Politique 283 — school_tasks / sms_task_assignee_update; #### Politique 284 — school_tasks / v3_tenant_manager_write; #### Politique 285 — school_tasks / v3_tenant_staff_read. Aucun test HTTP.

### Qualité et risques

Cycle cible : objectif mesurable → contrôle → non-conformité/incident → analyse cause → action → preuve → vérification efficacité → revue. Risque prospectif distinct incident réalisé ; correction immédiate distinct action corrective durable. Proposition de matrice 1–5 probabilité × impact, seuils à valider ; conserver risque inhérent et résiduel, pas de score automatique présenté comme vérité. Ne pas réutiliser discipline_events comme registre universel ni saas_support_tickets comme dossiers élèves. Confidentialité renforcée pour signalements mineurs, santé et RH ; triage humain, accès besoin d'en connaître, rétention validée, pas de données sensibles dans notifications. Les mockAlerts, mockAuditLogs et mockValidations ne sont pas des preuves d'incidents ou d'audit réel.

### Conformité pays

Les maquettes privacy/security contiennent des durées et références juridiques ainsi que isImplemented:true pour droits ; ces déclarations ne prouvent ni application ni conformité. Ne pas appliquer automatiquement les délais fictifs, ni déclencher purge. Prévoir référentiel pays, juridiction, source officielle, version, date effet, périmètre, responsable, preuve et validation juridique. Maroc proposé en premier ; obligations exactes non recherchées dans cette mission documentaire technique. Séparer conformité SaaS et obligations de chaque établissement. Toute automatisation destructive nécessite validation, sauvegarde, exceptions de conservation et journal.

### Design et interconnexions

Horizon : navigation alphabétique des fonctionnalités, filtres école/année/service/période, cartes de synthèse et listes paginées, statuts textuels accessibles, FR/AR/EN RTL, états erreur/vide/non autorisé, pièces jointes privées. Vues objectifs, plans, contrôles, enquêtes, risques, incidents, actions, obligations ; pas de faux chiffres. Réutiliser moteur tâches, documents, notifications, audit, permissions et dictionnaire KPI du bloc 1. Modèles dédiés objectifs/contrôles/enquêtes/risques/incidents/obligations proposés uniquement après étude de réutilisation ; liens typés et intégrité tenant, pas de tables créées. Web direction et mobile selon rôle ; aucune nouvelle implémentation.

## Registre Bloc 2

| ID | Priorité | Écart |
|---|---|---|
| PIL2-01 | P0 | Références et délais juridiques fictifs pouvant être pris pour règles réelles |
| PIL2-02 | P0 | Confidentialité et permissions des signalements non démontrées |
| PIL2-03 | P0 | Assignation tâche hors périmètre non explicitement contrôlée côté action |
| PIL2-04 | P1 | Deux modèles de champs et statuts tâches |
| PIL2-05 | P1 | Pas de plan parent, objectifs ni jalons |
| PIL2-06 | P1 | Transitions tâches insuffisamment encadrées |
| PIL2-07 | P1 | Escalade timestamp sans notification démontrée |
| PIL2-08 | P1 | Contrôles qualité et preuves absents |
| PIL2-09 | P1 | Enquêtes et anonymat non implémentés |
| PIL2-10 | P1 | Registre risques absent |
| PIL2-11 | P1 | Incidents transversaux non raccordés |
| PIL2-12 | P1 | Actions correctives sans cause ni vérification efficacité |
| PIL2-13 | P1 | Référentiel pays versionné absent |
| PIL2-14 | P2 | Fuseau échéance implicite |
| PIL2-15 | P2 | Liste tâches limitée sans pagination |
| PIL2-16 | P2 | Erreur lecture ambiguë et détails techniques affichés |

## Clôture REF-005-B7

| Module | Nombre | Score moyen |
|---|---:|---:|
| PIL-DAS | 5 | 39.80 % |
| PIL-REP | 4 | 10.50 % |
| PIL-OBJ | 4 | 18.75 % |
| PIL-RSK | 4 | 22.75 % |
| Total | 17 | 23.94 % |

Bloc 2 : 20.75 %. Total 11 partiels, 1 maquette, 5 absents, 0 certifié E2E. Registre 33 entrées : 7 P0, 20 P1, 6 P2 ; priorités proposées, risques non assimilés à exploits prouvés. Couverture documentaire 17/17, globale 209/244 (85,66 %), selon suivi précédent. Verdict production NO GO.

### Ordre de réalisation proposé (dans les LOTs existants)

1. LOT 02/03 : périmètres, permissions métriques et signalements, intégrité tenant.
2. LOT 06/07/08/12 : sources canoniques, dictionnaire KPI, agrégats fiables et année.
3. LOT 06/11 : moteur tâches unifié, objectifs, plans, contrôles et actions.
4. LOT 06/11/13 : risques, incidents, enquêtes, preuves et notifications.
5. LOT 13 : rapports, exports, PDF, planification, référentiel pays validé.
6. LOT 04/05 : consolidation SaaS/groupe séparée, mandats.
7. LOT 14/15/16 : UX, mobile, tests multi-tenant, performance, recette et preuve.

Limites : audit statique sur baseline source 5d7b64ca2335783ccb6a86538803104a47a1b38b, réutilisation snapshot REF003/004, aucune nouvelle lecture DEV ni exécution de tests, aucune validation juridique. Aucun code ni Supabase modifié. Scores estimés avec grille convenue, pas de certification. Les propositions de modèle, seuils et ordre sont à arbitrer. Bloc 1 conservé textuellement.
