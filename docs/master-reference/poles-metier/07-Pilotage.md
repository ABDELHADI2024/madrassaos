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

En attente.
