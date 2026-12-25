# DOC — Documents et intégrations (4 modules, 17 sous-modules)

## DOC-DMS · Gestion documentaire

### DOC-DMS-01 Modèles et attestations
- **Définition** : modèles actifs de l’école alimentés par les fiches. **Initiateur** : services/R14.
- **Actions** : générer depuis la fiche (aucune donnée libre inventée). **Règle** : modèle indisponible = génération refusée.
- **Exemple** : attestation de scolarité depuis la fiche élève. **Acceptation** : champs issus de la fiche seulement.

### DOC-DMS-02 Génération PDF
- **Définition** : rendus figés des versions validées. **Initiateur** : rôles autorisés.
- **Actions** : générer avec filigrane école/auteur/date sur les officiels. **Règle** : PDF d’une version publiée = cette version.
- **Exemple** : PDF v2 d’un document officiel. **Acceptation** : v1 retrouvable à l’identique.

### DOC-DMS-03 Archivage et versionnage
- **Définition** : versions datées, archivage des usages courants, jamais de suppression des signées. **Initiateur** : auteurs habilités.
- **Actions** : versionner, archiver motivé. **Règle** : un document signé crée une nouvelle version pour corriger.
- **Exemple** : attestation v2 après correction, v1 conservée. **Acceptation** : chaîne de versions complète.

### DOC-DMS-04 Signatures et validations
- **Définition** : signatures des personnes désignées par type de document. **Initiateur** : signataire désigné.
- **Actions** : signer la version figée, tracer auteur et date. **Règle** : tiers non désigné refusé.
- **Exemple** : attestation signée par la direction le 13/01/2027. **Acceptation** : signature liée à la version exacte.

## DOC-MSS · Échanges Massar

### DOC-MSS-01 Import élèves Excel
- **Définition** : imports depuis les modèles de l’école avec aperçu obligatoire. **Initiateur** : R11/administrateur.
- **Actions** : prévisualiser, corriger les rejets, confirmer les seules lignes valides. **Règle** : doublons rapprochés, jamais fusionnés en silence.
- **Exemple** : 116 lignes valides confirmées sur 120, 4 rejets nommés. **Acceptation** : aucune écriture avant aperçu relu.

### DOC-MSS-02 Export notes Excel
- **Définition** : exports des seules notes publiées du périmètre confirmé. **Initiateur** : R11.
- **Actions** : apercevoir les totaux, exporter daté. **Règle** : brouillons exclus par construction.
- **Exemple** : export T1 des publications seulement. **Acceptation** : aucune ligne brouillon dans le fichier témoin.

### DOC-MSS-03 Contrôle et rapprochement
- **Définition** : comparaisons avant/après écriture et rapprochement des identités. **Initiateur** : R11/R13.
- **Actions** : rapprocher les correspondances proposées. **Règle** : correspondance incertaine laissée à trancher nommément.
- **Exemple** : 2 homonymies laissées en rapprochement manuel. **Acceptation** : aucune fusion automatique.

### DOC-MSS-04 Historique des imports
- **Définition** : journal des imports/exports avec lignes, rejets et résultats. **Initiateur** : système.
- **Actions** : consulter par date et opérateur. **Règle** : historique en lecture seule.
- **Exemple** : import du 05/09 retrouvé avec ses 4 rejets. **Acceptation** : aucune modification possible.

## DOC-API · Connecteurs et API (ARB-16 à 20)

### DOC-API-01 API autorisées
- **Définition** : clés techniques créées sur mandat Super Admin, périmètre minimal journalisé (ARB-16).
- **Actions** : créer/révoquer par la plateforme ; l’Owner voit les clés actives sans secrets. **Règle** : jamais de secret affiché ni exporté.
- **Exemple** : clé lecture seule révoquée à la demande de l’Owner. **Acceptation** : appels refusés après révocation immédiate.

### DOC-API-02 Webhooks
- **Définition** : événements signés vers les endpoints déclarés avec réessais bornés (ARB-17).
- **Actions** : déclarer, suivre les échecs au journal. **Règle** : aucun secret ni donnée de santé transportés.
- **Exemple** : événement facture émise livré en 2 tentatives. **Acceptation** : journal des tentatives consultable.

### DOC-API-03 Connecteurs paiement
- **Définition** : passerelles configurées par la plateforme, rapprochement par R12 (ARB-18).
- **Actions** : activer sur mandat, rapprocher les preuves en FIN-PAY. **Règle** : le connecteur ne crée aucune écriture seul.
- **Exemple** : paiement en ligne rapproché par sa référence externe unique. **Acceptation** : doublon de référence bloqué.

### DOC-API-04 Connecteurs SMS et e-mail
- **Définition** : expédition via COM-NTF avec quotas visibles masqués pour R17 (ARB-19).
- **Actions** : suivre les quotas et échecs. **Règle** : coûts signalés avant activation par la plateforme.
- **Exemple** : quota SMS mensuel visible en lecture masquée. **Acceptation** : aucun secret exposé.

### DOC-API-05 Journal d'intégration
- **Définition** : journal technique plateforme, vue école limitée à ses incidents (ARB-20).
- **Actions** : consulter les échecs de son périmètre. **Règle** : jamais de secret dans le journal.
- **Exemple** : échec webhook visible côté école sans charge utile sensible. **Acceptation** : masquage vérifié sur fichier témoin.

## DOC-MIG · Import et migration

### DOC-MIG-01 Modèles d'import
- **Définition** : gabarits de fichiers par domaine avec formats documentés près des champs. **Initiateur** : plateforme/Owner.
- **Actions** : télécharger le modèle, valider le format déposé. **Règle** : format inconnu refusé avant aperçu.
- **Exemple** : modèle élèves v2027 téléchargé depuis l’écran. **Acceptation** : colonnes exactement celles du modèle.

### DOC-MIG-02 Prévisualisation et validation
- **Définition** : aperçus ligne par ligne avant toute écriture. **Initiateur** : opérateur autorisé du domaine.
- **Actions** : valider, corriger, confirmer les seules lignes relues. **Règle** : écriture partielle jamais silencieuse.
- **Exemple** : aperçu de 120 lignes avec 4 rejets nommés. **Acceptation** : confirmation limite aux lignes valides.

### DOC-MIG-03 Déduplication
- **Définition** : rapprochement des doublons probables proposés à trancher. **Initiateur** : système (propositions), opérateur (décision).
- **Actions** : rapprocher ou créer séparément avec justification. **Règle** : jamais de fusion automatique.
- **Exemple** : homonymie tranchée « personnes distinctes » motivée. **Acceptation** : les deux fiches intactes.

### DOC-MIG-04 Rejets et corrections
- **Définition** : motifs ligne par ligne et reprise des corrections. **Initiateur** : système puis opérateur.
- **Actions** : corriger, réimporter les seules lignes reprises. **Règle** : les rejets restent listés jusqu’à résolution ou abandon motivé.
- **Exemple** : 4 dates invalides corrigées en second import. **Acceptation** : historique des deux passages conservé.
