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

En attente.
