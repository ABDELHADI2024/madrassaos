# GOV — Gouvernance et administration (6 modules, 26 sous-modules)

Pôle de la structure : postes, nominations, autorisations et validations, structure de l’établissement, gouvernance de groupe, tâches. Les détails par rôle vivent dans les dossiers R02–R27 ; ce fichier décrit le comportement de chaque sous-module.

## GOV-ORG · Organigramme et fonctions

### GOV-ORG-01 Postes et services
- **Définition** : services et postes de l’organigramme, vacants compris, avec places et rattachements. **Initiateur** : Owner (R09) ; utilisateurs : direction, R13 en préparation.
- **Actions** : créer un service/poste vacant, rattacher, archiver un poste sans dépendance. **Règle** : un poste vacant ne crée aucun compte ni droit.
- **Exemple** : poste « secrétaire » créé vacant le 01/09/2026 avant recrutement. **Acceptation** : poste visible sans titulaire, aucun accès associé.

### GOV-ORG-02 Cumul de fonctions
- **Définition** : règles et visualisation du cumul de postes/rôles d’une même personne. **Initiateur** : Owner ; utilisateurs : la personne en « Mes rôles ».
- **Actions** : déclare les cumuls autorisés, détecte les conflits (double signature). **Règle** : le cumul ne crée jamais le droit de se valider soi-même.
- **Exemple** : Ahmed directeur + enseignant, deux contextes séparés. **Acceptation** : conflit de séparation bloqué avec le motif.

### GOV-ORG-03 Affectations et rattachements
- **Définition** : lien daté d’une personne à un service/école/site. **Initiateur** : Owner/R13 ; utilisateurs : la personne affectée.
- **Actions** : affecter, transférer (avec dates), terminer. **Règle** : une affectation terminée retire les droits du seul périmètre concerné.
- **Exemple** : transfert de site au 01/01/2027 avec historique conservé. **Acceptation** : droits recalculés à la date, sans toucher aux autres affectations.

### GOV-ORG-04 Historique organisationnel
- **Définition** : journal des postes, titulaires et affectations passés. **Initiateur** : système ; utilisateurs : Owner, direction, auditeur.
- **Actions** : consulter en lecture seule par période. **Règle** : l’historique ne se réécrit pas ; une correction est une nouvelle entrée datée.
- **Exemple** : titulaire d’un poste en 2025 retrouvé avec ses dates exactes. **Acceptation** : aucune modification possible par URL.

## GOV-NOM · Nominations et délégations

### GOV-NOM-01 Nomination des responsables
- **Définition** : lien daté personne→poste avec rôle lié proposé. **Initiateur** : Owner ; utilisateurs : titulaire, secrétariat.
- **Actions** : nommer (personne identifiée), remplacer daté, terminer. **Règle** : une nomination approuvée ne rend pas utilisable un compte suspendu.
- **Exemple** : nomination du directeur le 01/09/2026 (fiche atelier V2). **Acceptation** : conflit de titulaire unique affiché avant confirmation.

### GOV-NOM-02 Délégations temporaires
- **Définition** : transmission bornée d’un droit (domaine, actions, dates, plafond). **Initiateur** : détenteur du droit ; bénéficiaire distinct actif.
- **Actions** : vérifier (simulation), soumettre, activer par visa. **Règle** : jamais plus large que les droits transmissibles du délégant ; sous-délégation désactivée par défaut.
- **Exemple** : délégation dépenses < 10 000 MAD du 01/10 au 15/10 (bornes 9 999/10 000 testées). **Acceptation** : cas limites conformes au simulateur.

### GOV-NOM-03 Révocation et expiration
- **Définition** : fin anticipée ou naturelle des délégations et mandats. **Initiateur** : délégant/Owner ; système à l’échéance.
- **Actions** : suspendre, révoquer avec motif, recalculer immédiatement. **Règle** : les décisions déjà exécutées restent au journal ; les brouillons du bénéficiaire deviennent irréalisables.
- **Exemple** : révocation le 08/10 pendant une consultation — validation refusée. **Acceptation** : session ouverte du bénéficiaire mise à jour sans donnée résiduelle.

### GOV-NOM-04 Suppléances
- **Définition** : désignation d’un remplaçant habilité sur le même périmètre. **Initiateur** : Owner/directeur ; utilisateurs : suppléant, demandeurs.
- **Actions** : désigner, activer à la demande ou à date, retirer. **Règle** : le suppléant ne peut pas être le demandeur de sa propre validation quand la séparation l’exige.
- **Exemple** : suppléante finance désignée avant le congé du titulaire. **Acceptation** : demandes routées sans interruption.

## GOV-APR · Autorisations et validations

### GOV-APR-01 Catalogue des permissions
- **Définition** : référentiel des actions (consulter, créer, modifier, valider, supprimer, exporter, publier, encaisser…) par domaine. **Initiateur** : plateforme/Owner en lecture.
- **Actions** : consulter le catalogue, rattacher chaque case à sa source. **Règle** : aucune action n’est inférée d’une autre (export ≠ lecture).
- **Exemple** : « publier » distinct de « créer » en communication R02. **Acceptation** : case sans source = droit effectif nul.

### GOV-APR-02 Politiques d’approbation
- **Définition** : par opération, visa requis ou non, canaux email/directe, décideur et suppléant. **Initiateur** : Owner/groupe ; utilisateurs : demandeurs et décideurs.
- **Actions** : configurer avec aperçu d’impact, versionner. **Règle** : visa obligatoire ⇒ au moins un canal actif.
- **Exemple** : admissions en validation directe, dépenses sensibles par email. **Acceptation** : deux canaux coupés refusés.

### GOV-APR-03 Séparation des tâches
- **Définition** : interdiction de cumuler demande et validation (et variantes) sur les opérations désignées. **Initiateur** : système selon la politique.
- **Actions** : bloquer la double signature, y compris en cumul de rôles. **Règle** : une personne ne signe jamais deux fois sous deux rôles.
- **Exemple** : dépense préparée par le directeur validée par l’Owner, pas par lui-même en contexte finance. **Acceptation** : auto-validation refusée avec la voie de suppléance.

### GOV-APR-04 Seuils et exceptions
- **Définition** : plafonds par opération (montant, devise, opérateur strict/inclusif) et exceptions motivées datées. **Initiateur** : Owner/direction financière.
- **Actions** : fixer, simuler aux bornes, déroger daté. **Règle** : la borne exacte suit l’opérateur configuré (ex. < 10 000 : 10 000 remonte).
- **Exemple** : seuil de délégation < 10 000 MAD testé à 9 999/10 000. **Acceptation** : simulateur conforme aux trois cas.

### GOV-APR-05 Demandes en attente
- **Définition** : file unique des demandes soumises par état. **Initiateur** : système (soumissions) ; utilisateurs : décideurs désignés.
- **Actions** : examiner, approuver, refuser motivé, demander un complément, exécuter/reprendre. **Règle** : Approuvé ≠ Exécuté ; reprise sans doublon.
- **Exemple** : dépense approuvée en panne à l’exécution reprise une seule fois. **Acceptation** : double clic = même résultat.

## GOV-EST · Structure établissement

### GOV-EST-01 Fiche école et identité visuelle
- **Définition** : identité officielle/commerciale, code stable, logo et affichage portails. **Initiateur** : Owner ; plateforme pour le code/propriété.
- **Actions** : proposer des versions datées, comparer avant/après. **Règle** : le code ne change jamais dans l’interface école.
- **Exemple** : nouveau logo publié aux portails après confirmation. **Acceptation** : anciennes versions retrouvables.

### GOV-EST-02 Sites et bâtiments
- **Définition** : sites, bâtiments, salles et capacités. **Initiateur** : Owner/R13 ; utilisateurs : R11 (affectations), logistique.
- **Actions** : créer sites/salles, gérer capacités. **Règle** : une salle appartient à un seul site ; les conflits de capacité bloquent les publications.
- **Exemple** : salle de 30 places bloquant une classe de 32 en emploi du temps. **Acceptation** : conflit nommé avant publication.

### GOV-EST-03 Cycles et niveaux
- **Définition** : cycles, niveaux, filières du référentiel de l’école. **Initiateur** : R11 ; validation de structure selon la règle.
- **Actions** : versions datées par année. **Règle** : un niveau publié ne se supprime pas en cours d’année.
- **Exemple** : filière ajoutée pour l’année suivante seulement. **Acceptation** : année en cours inchangée.

### GOV-EST-04 Calendrier et années scolaires
- **Définition** : années (dates), périodes, vacances et jours ouvrés. **Initiateur** : R11/Owner.
- **Actions** : préparer, ouvrir avec contrôles, clore en lecture. **Règle** : une seule année ouverte par cycle ; chevauchements refusés.
- **Exemple** : rentrée préparée en brouillon sans rouvrir l’année close. **Acceptation** : conflits de dates nommés.

### GOV-EST-05 Assistant de rentrée
- **Définition** : parcours guidé année → structure → modules → récapitulatif, repris en brouillon. **Initiateur** : Owner/R11.
- **Actions** : étapes contrôlées, reprise par référence, abandon motivé du seul brouillon. **Règle** : une étape dépendante devient « à vérifier » après modification amont.
- **Exemple** : reprise après changement d’offre (options signalées). **Acceptation** : aucune seconde école créée en reprise.

## GOV-GRP · Gouvernance de groupe

### GOV-GRP-01 Établissements du groupe
- **Définition** : registre des rattachements actifs et historiques. **Initiateur** : R02 ; utilisateurs : R03–R08 selon mandats.
- **Actions** : lire les portées, suivre les échéances. **Règle** : sans consentement, aucune donnée ne remonte.
- **Exemple** : école retirée absente des totaux dès l’actualisation. **Acceptation** : historique conservé avec portée d’époque.

### GOV-GRP-02 Politiques communes
- **Définition** : règles versionnées et datées applicables par portée. **Initiateur** : R02 (publication) ; préparation R03/R04.
- **Actions** : publier (effet futur), versionner, révoquer motivé. **Règle** : l’ancienne version gouverne jusqu’à l’effet.
- **Exemple** : politique bulletins effet 01/10/2026. **Acceptation** : v1 puis v2 aux dates exactes.

### GOV-GRP-03 Autonomie locale
- **Définition** : périmètre des décisions restant à l’école malgré le rattachement. **Initiateur** : propriétaire du groupe (politiques) ; Owners (consentements).
- **Actions** : lire les portées et exclusions nommées. **Règle** : un domaine non consenti n’est jamais consolidé « en creux ».
- **Exemple** : finances d’Atlas exclues et nommées dans les totaux. **Acceptation** : aucune ligne financière de cette école.

### GOV-GRP-04 Validations inter-établissements
- **Définition** : circuits où une décision de groupe traverse deux écoles. **Initiateur** : R02/R03 selon le cas.
- **Actions** : transmettre avec références croisées, jamais de fusion des dossiers locaux. **Règle** : chaque école garde ses pièces et ses décisions.
- **Exemple** : plan d’action inter-écoles suivi en consolidations seulement. **Acceptation** : dossiers locaux inchangés.

## GOV-TSK · Tâches et processus

### GOV-TSK-01 Tâches manuelles et automatiques
- **Définition** : travaux attribués (personne, échéance, pièces) sans aucun droit nouveau. **Initiateur** : tout responsable ; exécution par la personne désignée.
- **Actions** : créer, démarrer, signaler un blocage, transmettre pour réception. **Règle** : la réception appartient au demandeur.
- **Exemple** : mission technique avec preuve photo réceptionnée. **Acceptation** : auto-clôture impossible.

### GOV-TSK-02 Échéances et escalades
- **Définition** : rappels et escalades datées des tâches ouvertes. **Initiateur** : système selon la configuration.
- **Actions** : alerter, réaffecter motivé, conserver l’échéance initiale. **Règle** : l’escalade ne masque jamais le retard.
- **Exemple** : tâche échue en tête de file jusqu’à réception. **Acceptation** : historique complet visible.

### GOV-TSK-03 Workflows configurables
- **Définition** : enchaînements d’étapes configurables par opération. **Initiateur** : Owner/R13 dans les règles imposées.
- **Actions** : prévisualiser l’impact, versionner. **Règle** : jamais de workflow rendant un visa obligatoire impossible.
- **Exemple** : circuit admission prévisualisé avant activation. **Acceptation** : demandes en cours non cassées par le changement.

### GOV-TSK-04 Notifications de responsabilité
- **Définition** : information des responsables à chaque changement d’état qui les concerne. **Initiateur** : système.
- **Actions** : notifier demandeur, exécutant, décideur selon l’événement. **Règle** : notification ≠ décision ; échec d’envoi suivi séparément.
- **Exemple** : décideur notifié à la soumission, demandeur à la décision. **Acceptation** : accusés tracés par destinataire.
