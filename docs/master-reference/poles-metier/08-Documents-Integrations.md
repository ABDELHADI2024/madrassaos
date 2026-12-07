# REF-005-B8 — Documents et intégrations

Baseline source : 5d7b64ca2335783ccb6a86538803104a47a1b38b. Branche documentaire : docs/madrassaos-master-reference. Audit statique, snapshots REF003/004, aucune nouvelle lecture DEV ni test exécuté. Grille UI20/logique30/persistance25/sécurité15/recette10 ; maquette plafonnée20, fondation partielle explicitée. Catalogue 17 sous-modules, bloc 1 neuf. Historique matrice : six CODE_VERIFIED (DMS01/03 et MSS01–04), un PARTIAL DMS02, deux NOT_IMPLEMENTED DMS04/API01 ; labels historiques ne sont pas preuves E2E.

## Bloc 1/2 — Sous-modules 1 à 9

| N° | ID | Libellé | État | Score |
|---:|---|---|---|---:|
| 1 | DOC-DMS-01 | Modèles et attestations | Partiel | 20 % |
| 2 | DOC-DMS-02 | Génération PDF | Partiel | 7 % |
| 3 | DOC-DMS-03 | Archivage et versionnage | Partiel | 53 % |
| 4 | DOC-DMS-04 | Signatures et validations | Partiel | 15 % |
| 5 | DOC-MSS-01 | Import élèves Excel | Maquette | 20 % |
| 6 | DOC-MSS-02 | Export notes Excel | Maquette | 8 % |
| 7 | DOC-MSS-03 | Contrôle et rapprochement | Maquette | 19 % |
| 8 | DOC-MSS-04 | Historique des imports | Partiel | 22 % |
| 9 | DOC-API-01 | API autorisées | Absent | 0 % |

### 1. DOC-DMS-01 — Modèles et attestations

- Catalogue : implemented ; route /school/documents.
- Objectif : Modèles et attestations avec données réelles, périmètre explicite et preuve.
- État : Partiel ; **20 %** (UI 5/20, logique 4/30, persistance 7/25, sécurité 4/15, recette 0/10).
- Preuves : La page documents enregistre un nom et une catégorie, pas de modèle, variables, moteur d'attestation ni numéro d'émission. Fondation documentaire réelle mais non générateur.
- Données/dépendances : school_documents, students, enrollments, schools, school_document_grants.
- Permissions cibles : propriétaire/direction et agents habilités par catégorie ; famille/élève uniquement documents propres autorisés ; enseignant uniquement documents nécessaires à mission ; groupe agrégats ou mandat explicite ; plateforme SaaS distincte, accès support exceptionnel audité.
- Règles et tâches : Créer modèles versionnés FR/AR/EN, variables autorisées, prévisualisation, numéro unique école/type/année, validation et émission immuable ; distinguer certificat de scolarité, attestation inscription, radiation, travail et reçu financier.
- Pièces jointes : modèle et document émis ; accès privé, rétention validée.
- Notifications : attestation disponible ; non démontrées pour ce parcours.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; consultation et téléchargement autorisés, imports massifs web prioritaire proposé.
- Recette cible : Générer attestation pour élève inscrit, refuser école B, vérifier année, caractères arabes, numéro concurrent, modèle obsolète, annulation et réédition. Non exécutée.
- LOTS : 06,13,14, 15/16 transversaux.

### 2. DOC-DMS-02 — Génération PDF

- Catalogue : partial ; route /school/documents.
- Objectif : Génération PDF avec données réelles, périmètre explicite et preuve.
- État : Partiel ; **7 %** (UI 0/20, logique 0/30, persistance 5/25, sécurité 2/15, recette 0/10).
- Preuves : registerDocument initialise mime_type application/pdf mais ne génère aucun octet PDF. package web sans bibliothèque PDF dédiée ; aucun chemin PDF dédié dans arbre. report_card_snapshots fournit données adjacentes, génération bulletin déjà auditée B2.
- Données/dépendances : school_documents, report_card_snapshots, factures scolaires ; pas de moteur PDF démontré.
- Permissions cibles : propriétaire/direction et agents habilités par catégorie ; famille/élève uniquement documents propres autorisés ; enseignant uniquement documents nécessaires à mission ; groupe agrégats ou mandat explicite ; plateforme SaaS distincte, accès support exceptionnel audité.
- Règles et tâches : Génération serveur à partir snapshot validé, pagination A4, polices arabes et RTL, logos école, montants affichés DH, stockage privé, hash du fichier, version du modèle, téléchargement autorisé.
- Pièces jointes : PDF final et snapshot ; accès privé, rétention validée.
- Notifications : génération réussie/échouée ; non démontrées pour ce parcours.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; consultation et téléchargement autorisés, imports massifs web prioritaire proposé.
- Recette cible : PDF non vide et lisible, texte arabe, plusieurs pages, total DH exact, téléchargement interdit école B, stabilité du snapshot. Non exécutée.
- LOTS : 07,08,13,14, 15/16 transversaux.

### 3. DOC-DMS-03 — Archivage et versionnage

- Catalogue : implemented ; route /school/documents.
- Objectif : Archivage et versionnage avec données réelles, périmètre explicite et preuve.
- État : Partiel ; **53 %** (UI 14/20, logique 15/30, persistance 18/25, sécurité 6/15, recette 0/10).
- Preuves : registerDocument upload réel dans school-documents puis insert métadonnées ; fichier facultatif, taille zéro et chemin aléatoire même sans upload ; owner_entity_id jamais envoyé ; aucun téléchargement/versionnage/suppression dans UI ; erreur liste ignorée.
- Données/dépendances : school_documents (11 colonnes), school_document_grants (9 colonnes), bucket privé 20 MiB ; pas de version/hash/unique storage_path dans inventaire REF003.
- Permissions cibles : propriétaire/direction et agents habilités par catégorie ; famille/élève uniquement documents propres autorisés ; enseignant uniquement documents nécessaires à mission ; groupe agrégats ou mandat explicite ; plateforme SaaS distincte, accès support exceptionnel audité.
- Règles et tâches : Fichier obligatoire, validation taille/type/contenu, chemin opaque, contexte école strict, lien entité vérifié, upload staging puis finalisation idempotente et nettoyage compensatoire, versions immuables, liens signés courts, rétention validée.
- Pièces jointes : fichier original et versions ; accès privé, rétention validée.
- Notifications : nouvelle version autorisée ; non démontrées pour ce parcours.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; consultation et téléchargement autorisés, imports massifs web prioritaire proposé.
- Recette cible : Sans fichier refusé, upload puis insert échoué, retry, fichier interdit, lien élève valide, parent autorisé, révocation, accès direct enseignant non habilité, version précédente. Non exécutée.
- LOTS : 02,03,13, 15/16 transversaux.

### 4. DOC-DMS-04 — Signatures et validations

- Catalogue : planned ; route aucune.
- Objectif : Signatures et validations avec données réelles, périmètre explicite et preuve.
- État : Partiel ; **15 %** (UI 0/20, logique 4/30, persistance 8/25, sécurité 3/15, recette 0/10).
- Preuves : Pas de signature documentaire dédiée ; approval_requests et visa_signed_by/visa_signed_at sur report_card_snapshots existent ; visa métier ne prouve pas signature cryptographique ou valeur juridique.
- Données/dépendances : approval_requests, report_card_snapshots, audit_logs, school_documents.
- Permissions cibles : propriétaire/direction et agents habilités par catégorie ; famille/élève uniquement documents propres autorisés ; enseignant uniquement documents nécessaires à mission ; groupe agrégats ou mandat explicite ; plateforme SaaS distincte, accès support exceptionnel audité.
- Règles et tâches : Workflow brouillon/revue/validation/émission/révocation, séparation demandeur/approbateur, hash du contenu, identité et date ; signature électronique externe seulement après arbitrage juridique et fournisseur.
- Pièces jointes : preuve validation et signature ; accès privé, rétention validée.
- Notifications : validation requise ; non démontrées pour ce parcours.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; consultation et téléchargement autorisés, imports massifs web prioritaire proposé.
- Recette cible : Auto-validation interdite selon règle, modification après visa refusée, hash altéré, révocation, audit, école B. Non exécutée.
- LOTS : 03,07,13, 15/16 transversaux.

### 5. DOC-MSS-01 — Import élèves Excel

- Catalogue : implemented ; route /school/massar.
- Objectif : Import élèves Excel avec données réelles, périmètre explicite et preuve.
- État : Maquette ; **20 %** (UI 6/20, logique 9/30, persistance 3/25, sécurité 2/15, recette 0/10).
- Preuves : massar/page.tsx previewDemo sur deux lignes fixes ; aucun input fichier, XLSX.read, action commit ni accès DB dans cette page. previewMassarImport pur réel mais démonstration seulement.
- Données/dépendances : massar_import_batches, students, enrollments, bucket massar-imports privé 10 MiB.
- Permissions cibles : direction/agent import-export explicitement habilité M11 ou intégration autorisée ; aucun accès direct famille/élève aux lots globaux ; groupe agrégats ou mandat explicite ; plateforme SaaS distincte, accès support exceptionnel audité.
- Règles et tâches : Parser serveur borné CSV/XLS/XLSX, mapping versionné, validation école/année/classe, preview persistée, approbation, commit transactionnel/idempotent, rejets téléchargeables ; aucun accès API Massar supposé.
- Pièces jointes : fichier source et rejets ; accès privé, rétention validée.
- Notifications : import terminé ; non démontrées pour ce parcours.
- Web : Maquette. Android/iOS : parcours dédié non démontré ; consultation et téléchargement autorisés, imports massifs web prioritaire proposé.
- Recette cible : Fichier réel valide, strict/partiel, doublon, parent divergent, fichier trop gros, année fermée, retry et rollback, école B. Non exécutée.
- LOTS : 06,13, 15/16 transversaux.

### 6. DOC-MSS-02 — Export notes Excel

- Catalogue : implemented ; route /school/massar.
- Objectif : Export notes Excel avec données réelles, périmètre explicite et preuve.
- État : Maquette ; **8 %** (UI 5/20, logique 3/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuves : handleExportXlsx génère réellement un XLSX mais sur sampleStudents/sampleEnrollments, sept colonnes effectifs, exclut explicitement les notes. Aucun export notes réel ni format officiel vérifié.
- Données/dépendances : evaluations, grade_entries, report_card_snapshots, enrollments ; sources à fiabiliser B2.
- Permissions cibles : direction/agent import-export explicitement habilité M11 ou intégration autorisée ; aucun accès direct famille/élève aux lots globaux ; groupe agrégats ou mandat explicite ; plateforme SaaS distincte, accès support exceptionnel audité.
- Règles et tâches : Distinguer export effectifs et notes ; format officiel autorisé/versionné, sélection école/année/classe/matière/période, notes validées, absences et dispenses, typage texte codes, minimisation et audit.
- Pièces jointes : XLSX exporté ; accès privé, rétention validée.
- Notifications : export disponible ; non démontrées pour ce parcours.
- Web : Maquette. Android/iOS : parcours dédié non démontré ; consultation et téléchargement autorisés, imports massifs web prioritaire proposé.
- Recette cible : Vraies notes autorisées, contrôle total lignes, zéro initial code, formule malveillante, absence/dispense, classe étrangère refusée, aucune donnée hors périmètre. Non exécutée.
- LOTS : 07,13, 15/16 transversaux.

### 7. DOC-MSS-03 — Contrôle et rapprochement

- Catalogue : implemented ; route /school/massar.
- Objectif : Contrôle et rapprochement avec données réelles, périmètre explicite et preuve.
- État : Maquette ; **19 %** (UI 6/20, logique 10/30, persistance 0/25, sécurité 3/15, recette 0/10).
- Preuves : previewMassarImport détecte identifiant manquant, doublon sur externalId OU massarCode, champs requis, parent divergent si deux références non vides ; pas de rapprochement DB, contrôle classe réelle, normalisation ou collision secondaire.
- Données/dépendances : students, enrollments, guardians, student_guardians ; map fournie par appelant sans preuve tenant.
- Permissions cibles : direction/agent import-export explicitement habilité M11 ou intégration autorisée ; aucun accès direct famille/élève aux lots globaux ; groupe agrégats ou mandat explicite ; plateforme SaaS distincte, accès support exceptionnel audité.
- Règles et tâches : Index canonique par école, vérifier les deux identifiants indépendamment, conflit si deux élèves, normalisation documentée, parent vide ne doit pas effacer lien, décisions manuelles auditées, revalidation transactionnelle.
- Pièces jointes : rapport de rapprochement ; accès privé, rétention validée.
- Notifications : conflit à traiter ; non démontrées pour ce parcours.
- Web : Maquette. Android/iOS : parcours dédié non démontré ; consultation et téléchargement autorisés, imports massifs web prioritaire proposé.
- Recette cible : Deux externalId distincts même Massar, identifiants contradictoires, parent vide, casse/espaces, classe inconnue, doublon concurrent, strict vide. Non exécutée.
- LOTS : 06,13,02, 15/16 transversaux.

### 8. DOC-MSS-04 — Historique des imports

- Catalogue : implemented ; route /school/massar.
- Objectif : Historique des imports avec données réelles, périmètre explicite et preuve.
- État : Partiel ; **22 %** (UI 0/20, logique 0/30, persistance 17/25, sécurité 5/15, recette 0/10).
- Preuves : Table massar_import_batches réelle, aucune lecture/écriture dans page Massar. Pas de liste historique, détail ligne, hash fichier ni date commit dans inventaire.
- Données/dépendances : massar_import_batches : école, année, mode, statut, compteurs, errors_summary, auteur, date ; RLS 169–171 ; bucket massar-imports.
- Permissions cibles : direction/agent import-export explicitement habilité M11 ou intégration autorisée ; aucun accès direct famille/élève aux lots globaux ; groupe agrégats ou mandat explicite ; plateforme SaaS distincte, accès support exceptionnel audité.
- Règles et tâches : Journal append-only ou transitions contrôlées, hash source, version mapping, résultats par ligne minimisés, acteur, dates, compteurs cohérents, conservation et accès restreint.
- Pièces jointes : source et journal minimisé ; accès privé, rétention validée.
- Notifications : lot terminé/échoué ; non démontrées pour ce parcours.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; consultation et téléchargement autorisés, imports massifs web prioritaire proposé.
- Recette cible : Batch créé puis validé/commis, compteurs exacts, reprise, historique école B refusé, suppression interdite aux rôles non autorisés, fichier source expiré. Non exécutée.
- LOTS : 13,02, 15/16 transversaux.

### 9. DOC-API-01 — API autorisées

- Catalogue : planned ; route aucune.
- Objectif : API autorisées avec données réelles, périmètre explicite et preuve.
- État : Absent ; **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuves : Aucun route handler /api/ dans arbre inspecté, aucun connecteur Massar autorisé identifié ; Supabase PostgREST/RPC et auth callback ne constituent pas API partenaire documentée. Page Massar précise aucune API supposée.
- Données/dépendances : Fondations Supabase et authentification uniquement, aucun contrat partenaire démontré.
- Permissions cibles : direction/agent import-export explicitement habilité M11 ou intégration autorisée ; aucun accès direct famille/élève aux lots globaux ; groupe agrégats ou mandat explicite ; plateforme SaaS distincte, accès support exceptionnel audité.
- Règles et tâches : Inventaire des autorisations officielles, contrat versionné, scopes école/module, identifiants service distincts, secrets serveur, quotas, audit, révocation ; Massar par fichiers tant qu'accès officiel non validé.
- Pièces jointes : contrat et preuve autorisation ; accès privé, rétention validée.
- Notifications : révocation ou incident ; non démontrées pour ce parcours.
- Web : Absent. Android/iOS : parcours dédié non démontré ; consultation et téléchargement autorisés, imports massifs web prioritaire proposé.
- Recette cible : Token expiré/révoqué, scope insuffisant, école B, quota, idempotence, secret absent des clients, contrat versionné. Non exécutée.
- LOTS : 02,03,13, 15/16 transversaux.

## Analyse technique approfondie

### A. Upload et métadonnées

Source apps/web/src/app/school/documents/page.tsx. registerDocument lit school_id, file_name, owner_entity_type, file ; requireSchoolContext(school_id) retourne db/user mais school résolue ignorée. Le contexte peut retomber sur première école accessible (REF004) ; utiliser identifiant résolu strict et refuser incohérence, sans supposer contournement RLS. owner_entity_type libre côté serveur, formulaire quatre catégories school/student/hr/finance, aucun owner_entity_id. Le fichier n'est pas required ; sans fichier, chemin UUID et taille 0 insérés. Upload puis insert sans transaction interservices ni compensation : objet orphelin possible si insert échoue. Aucun contrôle applicatif explicite de taille, type réel, extension, nom, malware ; bucket impose limites déclarées, pas preuve d'inspection contenu. Nom original dans chemin, préférer UUID opaque. Aucun lien signé, téléchargement, version, recherche, pagination, suppression ou grant UI ; erreur de lecture ignorée, erreur brute exposée. Métadonnées school_documents sans FK entité polymorphe, sans unique bucket/path, sans hash/version dans inventaire REF003. Ne pas conclure objets orphelins réels sans inventaire.

### B. Sécurité Storage et métadonnées

Snapshot REF003 tables 66–67,39 ; REF004 politiques 169–171,247–251 et section Storage. school-documents privé 20 MiB PDF/PNG/JPEG/WebP/DOCX ; massar-imports privé 10 MiB CSV/XLS/XLSX. Les limites sont celles du snapshot, pas un test. Storage school-documents INSERT et SELECT autorisent notamment teacher et staff par rôle école ; DELETE owner/director/school_admin ; SELECT parent/élève via métadonnées liées ou grant non expiré. Métadonnées SELECT : plateforme, v4_is_office_staff, uploaded_by, parent/élève lié ; ALL permissive manager incluant staff, restrictive M13. Les politiques Storage et métadonnées ne sont pas équivalentes ; lecture directe Storage par enseignant peut être plus large que besoin métier, à tester, pas fuite démontrée. Grant ALL owner/director/school_admin ou plateforme, FK école et utilisateurs, unique bucket/path/user, pas FK document ; vérifier cohérence école/chemin, autorité du grant, expiration et révocation, liens signés déjà émis. Le parent/élève ne bénéficie pas d'INSERT dans policy Storage observée ; prévoir upload ciblé sans élargir accès global. M13 désactivé : tester Storage indépendamment de garde métadonnées. Massar batch ALL manager inclut staff, SELECT membre école, garde M11 ; Storage massar-imports owner/director/pedagogic_director/school_admin, divergence à tester. Pas de lecture objets ni test HTTP.

### C. Matrice transversale des pièces jointes (cible, non implémentée)

| Espace / parcours | Fichiers nécessaires | Écriture cible | Lecture cible | État constaté ou limite |
|---|---|---|---|---|
| Plateforme SaaS | contrats, justificatifs abonnement, tickets | agents SaaS habilités | client concerné/support mandaté | à auditer bloc2 |
| Groupe | rapports consolidés, mandats | direction groupe | mandat explicite | groupe mock REF002 |
| Admissions | identité, dossier, justificatifs | secrétariat/famille invitée | admissions habilité | checklist sans upload B2 |
| Élèves/familles | dossier, attestations, autorisations | secrétariat/famille ciblée | famille propre/agents | owner_entity_id absent formulaire |
| Enseignant | supports, devoirs, corrections | enseignant affecté | classe/élève concerné | pas de parcours upload démontré |
| Élève | devoir rendu | élève propre | enseignant affecté/élève | attachment_path existe, formulaire sans fichier B2 |
| Parent | justificatif absence, devoir rendu si autorisé | parent lié | vie scolaire/enseignant selon besoin | absence de champ fichier devoirs ; action justification divergente B2 |
| Finance | reçus, factures, justificatifs dépenses | finance habilitée | payeur propre/finance | génération PDF non démontrée |
| RH | contrats, diplômes, congés | RH/salarié propre | RH habilitée/salarié propre | confidentialité spécifique |
| Santé | certificat, protocole médical | personnel santé habilité | besoin strict | pas de partage général |
| Transport/cantine | contrôles, autorisations | service habilité | service/direction | à raccorder |
| Communication | pièces messages | expéditeur autorisé | destinataires | pas de parcours dédié démontré |
| Pilotage | rapports, preuves qualité | responsable/contrôleur | mandat | B7 partiel |
| Massar | source XLSX/CSV, rejets | agent import habilité | même périmètre | bucket réel, page démo |
| Branding | logo | admin autorisé | public si prévu | buckets publics dédiés |

Règles communes : classification, entité et tenant vérifiés, quotas, MIME réel, antivirus/quarantaine selon risque, métadonnées minimisées, chemin opaque, liens signés courts, journal, rétention validée, révocation, suppression compensatoire et sauvegarde. Ne pas multiplier buckets sans besoin ; séparer public branding, privé documentaire, staging import et catégories sensibles selon modèle de menace. Upload mobile avec progression, reprise, annulation, contrôle permission ; pas de données sensibles dans push. Prévoir UX Horizon FR/AR/EN RTL, cartes alphabétiques, états vide/erreur/refus, accessibilité, aperçu et téléchargement. Aucun changement effectué.

### D. Massar : moteur réel, données fictives

Source apps/web/src/app/school/massar/page.tsx : client React, xlsx ^0.18.5, sampleStudents deux, sampleEnrollments deux, previewDemo deux lignes et Map fixe, mode partial fixe. handleExportXlsx appelle formatMinimizedStudentExport puis json_to_sheet/book_new/book_append_sheet/writeFile. Nom fixe MadrassaOS-Export-v1-2026-2027.xlsx, année fixe. Sept colonnes studentId, studentExternalId, massar, name, academicYear, classId, enrollmentStatus ; aucune note. Texte UI revendique typage @ mais aucun format cellule z='@' explicite ; vérifier fichier généré, ne pas confondre type string et format Excel. Aucun input fichier, parse XLSX.read, sélection école/année, appel DB ou commit. Ne pas présenter comme format Massar officiel.

packages/domain/src/massar.ts : neutralizeSpreadsheetCell préfixe apostrophe si premier caractère = + - @ tab CR ; ne traite pas explicitement LF ni espaces avant formule, vérifier CSV et XLSX réels. formatMinimizedStudentExport filtre enrollments par année mais mappe tous students fournis, y compris sans inscription (unassigned), pas filtre école, Map dernier doublon gagne ; contrat appelant et contrôle serveur nécessaires. previewMassarImport prend externalId.trim() || massarCode.trim(), Set sur clé choisie, ajoute avant validation champs, ne détecte pas même Massar avec externalId distinct ; map nommée existingByExternalId mais fallback Massar, pas de vérification indépendante des deux clés. Parent divergent seulement si référence existante et entrante non vides ; parent vide accepté, ne doit pas effacer lien. Mode strict zéro erreur et au moins une valide, partial au moins une valide. Aucun commit ni transaction dans helper. Tests unitaires présents domain.test.ts pour neutralisation, sept colonnes, divergence parent ; non exécutés. Cas supplémentaires : collision secondaire, classe inexistante, année/tenant, parent vide, formule avec espace/LF, taille fichier, retry concurrent, rollback.

Pipeline cible : upload privé staging → parsing borné (limites lignes/cellules/zip, pas exécution macro/formule) → mapping versionné → validation tenant/année/identités → preview persistée → approbation → commit atomique strict ou lots partiels explicitement définis → rapport rejets → historique et audit. Revalider au commit pour éviter changement concurrent. Aucun accès Massar officiel présumé, aucune automatisation de connexion ou scraping.

### E. API autorisées

Arbre source sans route /api/ dédiée ni Edge Functions repérées ; PostgREST/RPC internes et auth callback ne prouvent pas contrat externe. Inventorier fournisseurs, autorisations, scopes, quotas, secrets, rotation, audit, version et révocation ; pas de clé service_role dans client. Webhooks et connecteurs paiement/SMS/email traités bloc2. Maroc prioritaire proposé, formats officiels et obligations juridiques à vérifier. Affichage monétaire DH systématique, code ISO interne MAD conservé si nécessaire pour interopérabilité.

## Registre Bloc 1

| ID | Priorité | Écart |
|---|---|---|
| DOC1-01 | P0 | Métadonnées sans fichier réel |
| DOC1-02 | P0 | Objet orphelin possible après échec insert |
| DOC1-03 | P0 | Contexte école résolu ignoré dans mutation |
| DOC1-04 | P0 | Permissions Storage enseignant/staff potentiellement trop larges |
| DOC1-05 | P0 | Cohérence grant/chemin/tenant et révocation non démontrées |
| DOC1-06 | P0 | Export Massar fictif présenté comme fonctionnalité |
| DOC1-07 | P1 | owner_entity_id absent du formulaire et insert |
| DOC1-08 | P1 | Validation fichier/contenu et quarantaine non démontrées |
| DOC1-09 | P1 | Aucun téléchargement signé ni gestion version |
| DOC1-10 | P1 | Modèles attestations absents |
| DOC1-11 | P1 | Génération PDF absente |
| DOC1-12 | P1 | Signature/validation documentaire non raccordée |
| DOC1-13 | P1 | Import réel et commit absents |
| DOC1-14 | P1 | Export notes absent |
| DOC1-15 | P1 | Collision secondaire Massar non détectée |
| DOC1-16 | P1 | Rapprochement DB et contrôle année/classe absents |
| DOC1-17 | P1 | Historique batch non raccordé |
| DOC1-18 | P1 | Divergence permissions Storage/batch et garde module |
| DOC1-19 | P1 | API partenaire autorisée non démontrée |
| DOC1-20 | P2 | Typage Excel @ revendiqué non explicite |
| DOC1-21 | P2 | Liste documents sans pagination, erreur ignorée |
| DOC1-22 | P2 | Noms de fichiers et erreurs techniques exposés |

Priorités proposées, risques non assimilés à exploits prouvés. 6 P0,13 P1,3 P2.

## Bilan Bloc 1

9/9 fiches, 5 partiels, 3 maquettes, 1 absent, 0 certifié E2E. Score moyen 18.22 %. DMS 23.75 %, MSS 17.25 %, API01 0 %. Couverture pôle 9/17, globale 218/244 (89,34 %) selon suivi précédent. Production NO GO. Aucun code ni Supabase modifié ; aucune nouvelle recette ni validation juridique. Propositions d'architecture à arbitrer.

## Bloc 2/2 — Sous-modules 10 à 17

| N° | ID | Libellé | État | Score |
|---:|---|---|---|---:|
| 10 | DOC-API-02 | Webhooks | Absent | 0 % |
| 11 | DOC-API-03 | Connecteurs paiement | Partiel | 31 % |
| 12 | DOC-API-04 | Connecteurs SMS et e-mail | Partiel | 27 % |
| 13 | DOC-API-05 | Journal d'intégration | Partiel | 17 % |
| 14 | DOC-MIG-01 | Modèles d'import | Maquette | 9 % |
| 15 | DOC-MIG-02 | Prévisualisation et validation | Maquette | 20 % |
| 16 | DOC-MIG-03 | Déduplication | Maquette | 19 % |
| 17 | DOC-MIG-04 | Rejets et corrections | Maquette | 18 % |

### 10. DOC-API-02 — Webhooks

- Catalogue : planned ; route aucune. Matrice historique : NOT_IMPLEMENTED.
- Objectif : Webhooks avec données réelles, contrôle tenant et preuve.
- État : Absent ; **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuves : Aucun handler webhook dédié identifié dans arbre source. auth/callback est un retour authentification, non un webhook fournisseur.
- Données et dépendances : Aucune table webhook dédiée dans inventaire REF003 ; audit_logs générique ne suffit pas.
- Espaces et permissions cibles : administrateur intégration habilité et service serveur à scope limité ; aucune clé fournisseur client ; groupe mandat explicite, plateforme support exceptionnel audité.
- Règles et tâches : Créer inbox durable, signature sur corps brut selon fournisseur, contrôle timestamp/rejeu, identifiant événement unique par compte fournisseur, routage tenant depuis configuration serveur, traitement asynchrone idempotent et quarantaine.
- Pièces jointes : preuve technique expurgée ; stockage privé si nécessaire.
- Notifications : échec/quarantaine ; non démontrées pour ce parcours.
- Web : Absent. Android/iOS : parcours dédié non démontré ; administration web prioritaire, consultation mobile selon droits.
- Recette cible : Signature invalide, événement dupliqué/concurrent, ancien, désordonné, compte inconnu, timeout, retry, panne DB, absence de secret dans logs. Non exécutée.
- LOTS : 02,13, 14/15/16 transversaux. Priorité proposée P0.

### 11. DOC-API-03 — Connecteurs paiement

- Catalogue : planned ; route aucune. Matrice historique : NOT_IMPLEMENTED.
- Objectif : Connecteurs paiement avec données réelles, contrôle tenant et preuve.
- État : Partiel ; **31 %** (UI 4/20, logique 10/30, persistance 12/25, sécurité 5/15, recette 0/10).
- Preuves : finance/actions.ts recordPayment valide method cash/check/transfer/online et appelle sms_record_school_payment ; platform/actions.ts recordSaasPayment appelle saas_record_payment. Aucun checkout, SDK fournisseur ou confirmation externe identifié. online est un mode comptable, pas une preuve d'encaissement.
- Données et dépendances : school_payments : unique école/idempotency_key, invoice_id, amount_cents, status, reference ; saas_payments : unique idempotency_key, currency_code, request_fingerprint. Deux domaines financiers distincts.
- Espaces et permissions cibles : finance école habilitée ; parent/payeur propre pour checkout ; finance SaaS distincte ; groupe mandat explicite, plateforme support exceptionnel audité.
- Règles et tâches : Sélection fournisseur autorisé par école, configuration sandbox/live, intention de paiement liée facture et montant serveur, checkout hébergé, confirmation signée, rapprochement, remboursement et litige contrôlés. Ne jamais enregistrer paiement sur simple retour navigateur. Pas de stockage PAN/CVV.
- Pièces jointes : reçu et rapprochement ; stockage privé si nécessaire.
- Notifications : confirmation après preuve fournisseur ; non démontrées pour ce parcours.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; checkout hébergé et retour contrôlé proposés.
- Recette cible : Montant modifié, paiement en attente, retour falsifié, double webhook, devise incohérente, facture école B, remboursement partiel, rapprochement et distinction SaaS/école. Non exécutée.
- LOTS : 08,13, 14/15/16 transversaux. Priorité proposée P0.

### 12. DOC-API-04 — Connecteurs SMS et e-mail

- Catalogue : planned ; route aucune. Matrice historique : NOT_IMPLEMENTED.
- Objectif : Connecteurs SMS et e-mail avec données réelles, contrôle tenant et preuve.
- État : Partiel ; **27 %** (UI 4/20, logique 10/30, persistance 8/25, sécurité 5/15, recette 0/10).
- Preuves : platform/actions.ts sendOwnerInvitation utilise réserve RPC, SUPABASE_SERVICE_ROLE_KEY serveur, auth.admin.inviteUserByEmail, release en erreur et complete en succès ; état reconciliation required si finalisation échoue. communication/actions.ts sendMessage insère messages uniquement. notifications/page.tsx réexporte ../page. Migration 20261202130000 insère notifications_log sur transition late, sans appel fournisseur.
- Données et dépendances : messages, notifications_log, RPC saas_reserve_invitation_send/saas_release_invitation_send/saas_complete_invitation_send ; invitation Auth distincte du connecteur métier.
- Espaces et permissions cibles : administrateur école configure, agents habilités déclenchent, destinataire propre ; invitation plateforme séparée ; groupe mandat explicite, plateforme support exceptionnel audité.
- Règles et tâches : Adaptateurs SMS/email par école, templates FR/AR/EN, préférences et consentements selon finalité, outbox, quotas/coûts DH, retries bornés, accusés fournisseur, suppression données sensibles, invitation Auth conservée séparément. Aucun fournisseur choisi.
- Pièces jointes : modèle message et preuve livraison minimisée ; stockage privé si nécessaire.
- Notifications : statut livraison ; non démontrées pour ce parcours.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; consultation et préférences proposées.
- Recette cible : Sandbox, destinataire non autorisé, opt-out applicable, doublon, quota, fournisseur indisponible, livraison échouée, invitation envoyée mais finalisation échouée, école B. Non exécutée.
- LOTS : 04,11,13, 14/15/16 transversaux. Priorité proposée P1.

### 13. DOC-API-05 — Journal d'intégration

- Catalogue : planned ; route aucune. Matrice historique : NOT_IMPLEMENTED.
- Objectif : Journal d'intégration avec données réelles, contrôle tenant et preuve.
- État : Partiel ; **17 %** (UI 0/20, logique 4/30, persistance 10/25, sécurité 3/15, recette 0/10).
- Preuves : audit_logs contient domain,school_id,actor_user_id,action_code,entity_type,entity_id,metadata,created_at ; notifications_log contient type/message/read_by sans provider id, canal, statut livraison ou tentative. Réconciliation invitation spécifique ; aucun journal intégration unifié identifié.
- Données et dépendances : audit_logs, notifications_log, massar_import_batches et références paiement ; pas de table dédiée identifiée.
- Espaces et permissions cibles : administrateur intégration habilité et service serveur à scope limité ; aucune clé fournisseur client ; groupe mandat explicite, plateforme support exceptionnel audité.
- Règles et tâches : Journal par tenant et connecteur, correlation_id, événement, statut, tentative, durée, code erreur nettoyé, coût DH, identifiant fournisseur, acteur ; payload sensible exclu, accès lecture limité, rétention et replay contrôlé.
- Pièces jointes : rapport journal expurgé ; stockage privé si nécessaire.
- Notifications : incident connecteur ; non démontrées pour ce parcours.
- Web : Partiel. Android/iOS : parcours dédié non démontré ; administration web prioritaire, consultation mobile selon droits.
- Recette cible : Corrélation bout en bout, erreur masquée, secret absent, replay autorisé, isolation école B, conservation, audit non modifiable par agent courant. Non exécutée.
- LOTS : 02,11,13, 14/15/16 transversaux. Priorité proposée P1.

### 14. DOC-MIG-01 — Modèles d'import

- Catalogue : implemented ; route /school/massar. Matrice historique : CODE_VERIFIED.
- Objectif : Modèles d'import avec données réelles, contrôle tenant et preuve.
- État : Maquette ; **9 %** (UI 4/20, logique 5/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuves : massar/page.tsx exporte sept colonnes effectifs fixes avec XLSX.writeFile ; aucun modèle d'import téléchargeable identifié. MassarImportRowInput définit rowNumber,externalId,massarCode,firstName,lastName,classCode,parentRef ; structure différente de l'export.
- Données et dépendances : Type TS et bucket massar-imports ; pas de registre de modèles identifié.
- Espaces et permissions cibles : direction/agent migration habilité M11, école et année explicites ; aucun accès global famille/élève ; groupe mandat explicite, plateforme support exceptionnel audité.
- Règles et tâches : Modèles CSV/XLSX versionnés par type (élèves, inscriptions, notes selon autorisation), dictionnaire colonnes, exemples fictifs, codes texte, mapping explicite, langues et compatibilité version ; format Massar officiel à vérifier.
- Pièces jointes : modèle XLSX/CSV ; stockage privé si nécessaire.
- Notifications : version modèle ; non démontrées pour ce parcours.
- Web : Maquette. Android/iOS : parcours dédié non démontré ; administration web prioritaire, consultation mobile selon droits.
- Recette cible : Téléchargement modèle vide, aller-retour, accents/arabe, zéros initiaux, colonnes inconnues, version obsolète, absence de données réelles dans exemple. Non exécutée.
- LOTS : 06,07,13, 14/15/16 transversaux. Priorité proposée P1.

### 15. DOC-MIG-02 — Prévisualisation et validation

- Catalogue : implemented ; route /school/massar. Matrice historique : CODE_VERIFIED.
- Objectif : Prévisualisation et validation avec données réelles, contrôle tenant et preuve.
- État : Maquette ; **20 %** (UI 7/20, logique 10/30, persistance 0/25, sécurité 3/15, recette 0/10).
- Preuves : previewDemo utilise deux lignes fixes et mode partial fixe ; previewMassarImport retourne validRows/errors/canCommit, strict exige zéro erreur et au moins une ligne valide. Aucun fichier utilisateur, choix mode, preview persistée ou commit.
- Données et dépendances : massar_import_batches fournit compteurs et errors_summary ; aucun raccordement page.
- Espaces et permissions cibles : direction/agent migration habilité M11, école et année explicites ; aucun accès global famille/élève ; groupe mandat explicite, plateforme support exceptionnel audité.
- Règles et tâches : Parsing serveur borné, sélection tenant/année, mapping, aperçu paginé, erreurs par ligne, diff avant/après, mode strict/partiel explicite, hash fichier et version preview, approbation et revalidation au commit.
- Pièces jointes : source et aperçu ; stockage privé si nécessaire.
- Notifications : validation requise ; non démontrées pour ce parcours.
- Web : Maquette. Android/iOS : parcours dédié non démontré ; administration web prioritaire, consultation mobile selon droits.
- Recette cible : Fichier vide, colonnes invalides, strict avec erreur, partial sans valide, changement données après preview, fichier trop gros, accès école B. Non exécutée.
- LOTS : 06,13, 14/15/16 transversaux. Priorité proposée P1.

### 16. DOC-MIG-03 — Déduplication

- Catalogue : implemented ; route /school/massar. Matrice historique : CODE_VERIFIED.
- Objectif : Déduplication avec données réelles, contrôle tenant et preuve.
- État : Maquette ; **19 %** (UI 3/20, logique 10/30, persistance 3/25, sécurité 3/15, recette 0/10).
- Preuves : Set seenIds sur externalId.trim() || massarCode.trim(), ajouté avant contrôle champs ; Map existante fournie par appelant. Deux externalId différents avec même Massar peuvent passer ; pas de rapprochement réel. Snapshot students : unique school_id/matricule, aucune colonne external_id ou massar_code listée.
- Données et dépendances : students, student_enrollments, enrollments, guardians, student_guardians ; modèle identités externes à arbitrer, aucune preuve de doublons réels.
- Espaces et permissions cibles : direction/agent migration habilité M11, école et année explicites ; aucun accès global famille/élève ; groupe mandat explicite, plateforme support exceptionnel audité.
- Règles et tâches : Identité canonique par école et système source, clés externes indépendantes, collision contradictoire bloquée, rapprochement manuel audité, contrainte DB et transaction, aucun merge automatique par nom, préserver liens famille et historique.
- Pièces jointes : rapport collisions ; stockage privé si nécessaire.
- Notifications : conflit à traiter ; non démontrées pour ce parcours.
- Web : Maquette. Android/iOS : parcours dédié non démontré ; administration web prioritaire, consultation mobile selon droits.
- Recette cible : Même Massar/deux externalId, même externalId/deux Massar, ligne invalide puis valide, espaces, école B, concurrence, retry, parent divergent, aucune fusion silencieuse. Non exécutée.
- LOTS : 02,06,13, 14/15/16 transversaux. Priorité proposée P0.

### 17. DOC-MIG-04 — Rejets et corrections

- Catalogue : implemented ; route /school/massar. Matrice historique : CODE_VERIFIED.
- Objectif : Rejets et corrections avec données réelles, contrôle tenant et preuve.
- État : Maquette ; **18 %** (UI 5/20, logique 8/30, persistance 3/25, sécurité 2/15, recette 0/10).
- Preuves : previewMassarImport retourne rowNumber/code/message ; page affiche erreurs fixes. Codes MISSING_EXTERNAL_ID,DUPLICATE_IN_FILE,MISSING_REQUIRED_FIELDS,DIVERGENT_PARENT_REF. Pas de correction, export rejets, reprise ou commit.
- Données et dépendances : massar_import_batches.errors_summary JSONB ; aucune persistance par ligne démontrée.
- Espaces et permissions cibles : direction/agent migration habilité M11, école et année explicites ; aucun accès global famille/élève ; groupe mandat explicite, plateforme support exceptionnel audité.
- Règles et tâches : Rapport rejets minimisé, correction contrôlée, nouveau preview lié au lot précédent, version et hash, idempotence par ligne, aucun écrasement historique, export sécurisé contre formules, purge selon rétention.
- Pièces jointes : rapport rejets et source corrigée ; stockage privé si nécessaire.
- Notifications : lot corrigé/terminé ; non démontrées pour ce parcours.
- Web : Maquette. Android/iOS : parcours dédié non démontré ; administration web prioritaire, consultation mobile selon droits.
- Recette cible : Correction ligne, retry sans double insertion, rejet persistant, rapport sans données inutiles, formule neutralisée, lot strict rollback, partial compteurs exacts. Non exécutée.
- LOTS : 06,13, 14/15/16 transversaux. Priorité proposée P1.

## Analyse technique Bloc 2

### F. Paiements et webhooks : séparation impérative

Les paiements scolaires et abonnements SaaS sont deux domaines distincts. Le code finance/actions.ts enregistre un paiement via RPC, et platform/actions.ts utilise saas_record_payment. La valeur online n'est pas une confirmation fournisseur. Le snapshot school_payments possède amount_cents, idempotency_key unique par école, method, reference, status, invoice_id, recorded_by, paid_at. saas_payments possède currency_code et request_fingerprint en plus d'une clé unique globale. Ces fondations ne constituent pas une intégration bancaire. Aucun prestataire ni contrat sélectionné. Montants internes en centimes entiers, code ISO MAD pour API si requis, affichage DH.

Flux cible : facture autorisée → intention serveur montant/devise immuables → session fournisseur hébergée → retour navigateur informatif → webhook signé vérifié → inbox durable et déduplication → rapprochement compte/tenant/facture/montant → RPC financier atomique adapté au rôle service → confirmation/reçu. Ne pas réutiliser aveuglément une RPC exigeant auth.uid pour webhook serveur ; définir identité technique minimale et audit. Événements en retard ou désordonnés ne doivent pas régresser un état final. Remboursements, annulations et litiges via écritures contrôlées, jamais suppression silencieuse. Aucun test fournisseur ou HTTP réalisé.

### G. SMS, e-mail et journal

Le seul envoi externe concret identifié ici est l'invitation propriétaire via Supabase Auth admin.inviteUserByEmail dans platform/actions.ts. Réservation RPC avant envoi, release en erreur, complete après succès, état INVITATION_SEND_RECONCILIATION_REQUIRED si finalisation échoue. Cela ne démontre pas livraison réelle ni service SMS/email générique. Aucun email envoyé pendant audit. sendMessage dans communication/actions.ts écrit messages, pas appel fournisseur. notifications/page.tsx réexporte le dashboard. Migration retard crée trigger après insert/update status, écrit notifications_log si nouveau statut late et ancien non late, aucune livraison externe ; attachement live et comportement réel non retestés. notifications_log ne possède ni canal, ni provider_message_id, ni statut livraison, ni destinataire multiple explicite ; read_by unique ne remplace pas accusés individuels.

Architecture proposée : événement métier transactionnel → outbox → worker → adaptateur fournisseur configuré par école → résultat/accusé → journal expurgé. Distinguer notification interne, push mobile, SMS, email transactionnel et marketing. Règles : préférences et consentements selon finalité, quotas, plafonds de dépenses DH, horaires selon criticité, langues FR/AR/EN, pas de données sensibles dans SMS/push, liens courts authentifiés, retry borné avec backoff, déduplication par événement/destinataire/canal, dead-letter, rotation secrets. Pas de fournisseur choisi, ni validation juridique ou tarifaire. Journal append-only pour événements techniques, accès restreint, redaction des secrets, rétention validée, correlation_id et rapprochement ; audit_logs générique n'est pas une preuve de journal fiable.

### H. Migration : contrat et intégrité

Le type MassarImportRowInput et les sept colonnes d'export effectifs ne constituent pas un modèle d'import interchangeable. Créer contrats versionnés et mapping explicite ; ne pas présumer format officiel Massar. Le snapshot students ne liste ni external_id ni massar_code, alors que type Student et helper Massar les utilisent ; arbitrer table d'identités externes ou colonnes canoniques après analyse des consommateurs, contraintes et données. Ne pas créer de doublons de schéma sans décision. students.school_id nullable dans snapshot et unique école/matricule : vérifier nullabilité et isolation avant migration. Aucune fusion réelle exécutée. La fonction previewMassarImport ajoute la clé à seenIds avant validation champs ; une première ligne invalide peut bloquer une suivante valide. Définir politique déterministe de conflit et correction. Le parent vide accepté ne doit pas supprimer un lien existant. Les identifiants contradictoires exigent revue humaine, jamais rapprochement par nom seul. Vérifier classe, année, école et droits au commit.

Pipeline cible : modèle versionné → fichier privé staging → parsing borné → mapping → normalisation → validation → déduplication fichier et DB → aperçu persisté → approbation → revalidation → transaction stricte ou traitement partiel explicitement défini → rapport rejets → correction dans nouveau lot lié → historique. Identité de lot et ligne stable, hash fichier, compteurs cohérents, aucune écriture silencieuse. Mode strict tout ou rien ; mode partiel transaction par unité métier cohérente et rapport exact. Préserver relations famille/élève, inscriptions et historique. Tests unitaires présents mais non exécutés, aucun import réel effectué.

### I. Configuration et activation par établissement

Proposition à arbitrer : paramètres par école et connecteur, activation selon module/abonnement, environnement test/live séparé, état configuré/testé/actif/suspendu, scopes et compte fournisseur, secrets en coffre serveur et non dans paramètres publics, plafonds, audit et révocation. Groupe ne reçoit pas automatiquement secrets ou accès aux transactions individuelles ; mandat explicite. Plateforme gère catalogue fournisseurs et support sans mélanger finance SaaS et école. M11 pour Massar, M13 documents, M05 finance, M06 communication ; contrôle serveur et RLS/Storage cohérents. Aucun nouveau module commercial imposé. UI Horizon : cartes alphabétiques, états vide/erreur/permission, FR/AR/EN RTL, accessibilité, coûts DH. Mobile unique multi-rôle : paiement et consultation selon droits, upload/reprise ; configuration fournisseurs et imports massifs web prioritaire proposé.

## Registre Bloc 2

| ID | Priorité | Écart |
|---|---|---|
| DOC2-01 | P0 | Webhook signé et inbox durable absents |
| DOC2-02 | P0 | Mode online ne prouve pas encaissement externe |
| DOC2-03 | P0 | Rapprochement fournisseur/facture/tenant non démontré |
| DOC2-04 | P0 | Identités externes Massar absentes du schéma students inventorié |
| DOC2-05 | P0 | Collision secondaire et concurrence non maîtrisées |
| DOC2-06 | P1 | Connecteur SMS/email métier absent |
| DOC2-07 | P1 | Livraison et accusés non tracés |
| DOC2-08 | P1 | Réconciliation invitation à tester |
| DOC2-09 | P1 | Journal intégration unifié absent |
| DOC2-10 | P1 | Configuration et secrets par école non démontrés |
| DOC2-11 | P1 | Modèles import versionnés absents |
| DOC2-12 | P1 | Aperçu réel et validation persistée absents |
| DOC2-13 | P1 | Commit strict/partiel et idempotence non démontrés |
| DOC2-14 | P1 | Correction et reprise des rejets absentes |
| DOC2-15 | P1 | Format officiel et autorisations Massar non vérifiés |
| DOC2-16 | P1 | Quotas, consentements et rétention à définir |
| DOC2-17 | P2 | Ligne invalide réserve clé avant validation |
| DOC2-18 | P2 | UX états intégration et mobile non démontrés |

18 écarts, 5 P0, 11 P1, 2 P2 ; priorités proposées, pas 18 incidents prouvés.

## Clôture REF-005-B8 — Consolidation

| Module | Sous-modules | Score moyen |
|---|---:|---:|
| DOC-DMS | 4 | 23.75 % |
| DOC-MSS | 4 | 17.25 % |
| DOC-API | 5 | 15.00 % |
| DOC-MIG | 4 | 16.50 % |
| Total | 17 | 17.94 % |

Bloc 1 : 18.22 %. Bloc 2 : 17.63 %. 8 partiels, 7 maquettes, 2 absents, 0 certifié E2E. Catalogue historique : 10 implemented, 1 partial, 6 planned ; matrice 10 CODE_VERIFIED, 1 PARTIAL, 6 NOT_IMPLEMENTED. Ces labels ne sont pas preuves de fonctionnement. 40 écarts consolidés (11 P0,24 P1,5 P2), sans prétendre 40 causes racines distinctes ; recoupements entre blocs à dédupliquer REF005-C/D.

### Feuille de route consolidée

| Phase | Travaux | LOT |
|---|---|---|
| DOC-A/B | RLS, Storage, intégrité métadonnées, identités externes | 02/03/13 |
| DOC-C/G | Service documentaire commun et raccordement espaces | 06/09/10/11/12/13 |
| DOC-H/K | Modèles, PDF, versions, validation | 07/08/13 |
| DOC-L/O | Import réel, rapprochement, export et historique | 06/07/13 |
| DOC-P1 | Contrats API autorisés, configuration, secrets | 02/03/13 |
| DOC-P2 | Inbox webhook, idempotence et journal | 02/13 |
| DOC-P3 | Paiement fournisseur et rapprochement | 08/13 |
| DOC-P4 | Outbox SMS/email et livraison | 04/11/13 |
| DOC-P5 | Modèles migration, preview, correction et reprise | 06/13 |
| DOC-Q/R/S | Horizon, mobile, recette et sécurité | 14/15/16 |

Ordre proposé : sécurité et identité avant import/checkout ; contrat fournisseur avant intégration ; preuve de recette avant activation. Aucun nouveau LOT principal. Recette transversale obligatoire : école A/B, groupe mandaté, parent multi-école, enseignant affecté/non affecté, module désactivé, accès anon, service technique, retry/concurrence, révocation, restauration et données fictives exclues des écrans réels.

### Verdict et limites

17/17 fiches documentées, 4/4 modules, 2/2 blocs. Couverture globale selon suivi 226/244 = 92,62 %, 8/9 pôles. Audit statique sur SHA 5d7b64ca2335783ccb6a86538803104a47a1b38b, snapshots REF003/004 ; aucune nouvelle interrogation DEV, aucun test exécuté, aucun envoi SMS/email, aucun paiement, aucun import, aucun changement code/Supabase. Fournisseurs, formats officiels, signature juridique, rétention et architecture cible à arbitrer. Score documentaire 100 % du pôle, maturité estimée 17.94 %, production NO GO. Prochaine mission REF-005-B9 Sécurité, 18 sous-modules.
