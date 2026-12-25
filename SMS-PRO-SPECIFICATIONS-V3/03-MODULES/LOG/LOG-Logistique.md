# LOG — Logistique et services (7 modules, 30 sous-modules)

## LOG-CAN · Cantine

### LOG-CAN-01 Menus et régimes
- **Définition** : menus publiés avec régimes proposés et restrictions déclarées du service. **Initiateur** : R23.
- **Actions** : publier daté, afficher les régimes du jour au service. **Règle** : aucun contenu médical au-delà du déclaré.
- **Exemple** : menu du 12/01 avec option sans gluten. **Acceptation** : régime visible au seul besoin du service.

### LOG-CAN-02 Réservations de repas
- **Définition** : inscriptions par date/service dans les capacités. **Initiateur** : familles/R23 selon la règle.
- **Actions** : confirmer, annuler motivé avant le service. **Règle** : capacité jamais dépassée en silence.
- **Exemple** : 210 réservations confirmées pour le 12/01. **Acceptation** : annulation du matin exclue du décompte.

### LOG-CAN-03 Pointage de consommation
- **Définition** : passages pointés horodatés au service. **Initiateur** : cuisine/R23.
- **Actions** : pointer, contrepointer motivé le jour même. **Règle** : second pointage bloqué.
- **Exemple** : passage de 12 h 05 pointé une seule fois. **Acceptation** : doublon refusé avec le premier horodatage.

### LOG-CAN-04 Facturation cantine
- **Définition** : décomptes transmis à la finance pour émission. **Initiateur** : R23 (transmission) ; R12 (émission).
- **Actions** : transmettre les repas servis confirmés. **Règle** : réservé non consommé jamais facturé par ce canal.
- **Exemple** : 208 repas transmis, factures par la finance. **Acceptation** : parent voit son service consommé.

## LOG-TRN · Transport scolaire

### LOG-TRN-01 Lignes et arrêts
- **Définition** : lignes ordonnées par arrêts avec horaires aller/retour. **Initiateur** : R22.
- **Actions** : créer, publier versionné, informer les familles. **Règle** : ordre des arrêts sans doublon.
- **Exemple** : ligne Nord publiée avec 6 arrêts datés. **Acceptation** : ancienne version retrouvée.

### LOG-TRN-02 Affectation élèves
- **Définition** : places confirmées ou listes d’attente datées par ligne. **Initiateur** : R22.
- **Actions** : affecter dans les capacités, communiquer les horaires. **Règle** : capacité jamais dépassée.
- **Exemple** : 31 affectés sur 32 places, 1 en attente. **Acceptation** : finance reçoit les seuls confirmés.

### LOG-TRN-03 Chauffeurs et véhicules
- **Définition** : ressources de trajet avec capacités et disponibilités. **Initiateur** : R22.
- **Actions** : suivre les affectations quotidiennes et remplacements. **Règle** : véhicule/chauffeur indisponible nommé avant départ.
- **Exemple** : véhicule 32 places affecté à la ligne Nord. **Acceptation** : dépassement refusé à l’affectation.

### LOG-TRN-04 Pointage montée-descente
- **Définition** : événements horodatés par élève et trajet. **Initiateur** : chauffeur/R22.
- **Actions** : pointer, rapprocher les manquants. **Règle** : manquant = alerte, jamais absence déduite.
- **Exemple** : pointage manquant de 7 h 41 traité avec le chauffeur. **Acceptation** : correction motivée conservée.

### LOG-TRN-05 Incidents de trajet
- **Définition** : incidents datés instruits et notifiés aux familles concernées. **Initiateur** : chauffeur/R22.
- **Actions** : enregistrer, instruire, transmettre. **Règle** : familles concernées seulement,
sans diffusion élargie.
- **Exemple** : retard de ligne notifié aux seuls abonnés. **Acceptation** : dossier daté au journal.

## LOG-LIB · Bibliothèque et CDI

### LOG-LIB-01 Catalogue et exemplaires
- **Définition** : notices et exemplaires à codes uniques. **Initiateur** : R24.
- **Actions** : cataloguer, coder les exemplaires. **Règle** : code unique par exemplaire.
- **Exemple** : EX-000412 du « Petit Prince ». **Acceptation** : doublon de code refusé.

### LOG-LIB-02 Prêts et retours
- **Définition** : circulation horodatée avec échéances. **Initiateur** : R24 ; lecteur identifié.
- **Actions** : prêter (disponible seulement), retourner, relancer. **Règle** : déjà prêté = refus avec l’échéance.
- **Exemple** : prêt jusqu’au 26/01/2027, retour le 25/01. **Acceptation** : état unique en permanence.

### LOG-LIB-03 Codes-barres
- **Définition** : identifiants scannables des exemplaires. **Initiateur** : R24.
- **Actions** : attribuer, scanner aux prêts/retours/inventaires. **Règle** : code inconnu refusé sans prêt fantôme.
- **Exemple** : scan d’un code inconnu refusé au comptoir. **Acceptation** : aucun prêt créé.

### LOG-LIB-04 Réservations et relances
- **Définition** : files FIFO datées et relances de retard. **Initiateur** : R24/lecteurs selon la règle.
- **Actions** : réserver, avertir au retour, relancer les retards. **Règle** : ordre de file jamais réécrit en silence.
- **Exemple** : premier réservataire averti le jour du retour. **Acceptation** : rang et dates affichés.

## LOG-HLT · Infirmerie et santé

### LOG-HLT-01 Contacts d'urgence
- **Définition** : personnes habilitées à être contactées, vérifiées et datées. **Initiateur** : infirmier/famille par la procédure.
- **Actions** : vérifier, mettre à jour versionné. **Règle** : transmission nominative bloquée sans contact vérifié.
- **Exemple** : contact vérifié le 05/09/2026 joint en urgence. **Acceptation** : ancien contact à l’historique seulement.

### LOG-HLT-02 Passages et soins
- **Définition** : consignations confidentielles horodatées sans protocole du produit. **Initiateur** : infirmier habilité.
- **Actions** : consigner, transmettre le minimum nécessaire, programmer le suivi. **Règle** : contenu clinique réservé aux habilitations santé.
- **Exemple** : passage de 10 h 15 consigné, famille jointe au numéro vérifié. **Acceptation** : états neutres hors habilitation.

### LOG-HLT-03 Plans d'accueil individualisés
- **Définition** : consignes du service versionnées d’après pièces sources. **Initiateur** : infirmier (tenue), famille/médecin (pièces transmises).
- **Actions** : activer selon la règle, réviser daté, alerter à l’échéance. **Règle** : PAI sans pièce source signalé incomplet.
- **Exemple** : PAI asthme révisé au 01/03/2027. **Acceptation** : versions conservées.

### LOG-HLT-04 Stock de médicaments
- **Définition** : mouvements entrées/sorties avec seuils. **Initiateur** : infirmier.
- **Actions** : mouvementer daté, signaler le seuil bas. **Règle** : stock jamais négatif.
- **Exemple** : sortie rendant la quantité négative refusée. **Acceptation** : mouvements tous datés.

### LOG-HLT-05 Habilitations sanitaires
- **Définition** : autorisations et échéances du personnel soignant. **Initiateur** : autorité externe déclarée ; suivi infirmier/direction.
- **Actions** : suivre les échéances, bloquer la consignation si expirée. **Règle** : habilitation expirée = contenu clinique fermé.
- **Exemple** : habilitation expirée, consignation bloquée et transmission au suivant. **Acceptation** : états neutres seuls visibles.

## LOG-ACT · Activités et garderie

### LOG-ACT-01 Clubs et ateliers
- **Définition** : activités proposées avec capacités et encadrants. **Initiateur** : direction/R11.
- **Actions** : publier, ouvrir les inscriptions. **Règle** : capacité nommée avant ouverture.
- **Exemple** : club échecs limité à 20 places. **Acceptation** : inscription 21e en attente datée.

### LOG-ACT-02 Garderie et étude surveillée
- **Définition** : accueils avant/après cours avec présences. **Initiateur** : service désigné.
- **Actions** : inscrire, pointer les présences. **Règle** : présences comme les autres services, sans doublon.
- **Exemple** : étude du soir pointée par classe. **Acceptation** : décompte concordant.

### LOG-ACT-03 Inscriptions et présences
- **Définition** : inscriptions datées et présences aux activités. **Initiateur** : familles/élèves selon la règle ; service.
- **Actions** : inscrire, annuler motivé, pointer. **Règle** : annulation après séance = justification.
- **Exemple** : annulation le matin libérant la place. **Acceptation** : place réattribuée en file.

### LOG-ACT-04 Tarifs des activités
- **Définition** : prix configurés transmis à la finance. **Initiateur** : direction/finance.
- **Actions** : publier les tarifs via les grilles. **Règle** : facturation par la finance sur services confirmés.
- **Exemple** : tarif club transmis après inscriptions closes. **Acceptation** : aucune facture avant confirmation.

## LOG-AST · Inventaire et équipements

### LOG-AST-01 Matériel et mobilier
- **Définition** : registre des biens avec états et localisations. **Initiateur** : logistique/R13.
- **Actions** : inventorier, signaler l’état. **Règle** : numéro d’inventaire unique par bien.
- **Exemple** : 42 chaises de salle 12 inventoriées. **Acceptation** : doublon de numéro refusé.

### LOG-AST-02 Affectation des actifs
- **Définition** : biens affectés aux salles/services avec dates. **Initiateur** : logistique.
- **Actions** : affecter, transférer daté. **Règle** : un bien, un lieu à la fois.
- **Exemple** : vidéoprojecteur transféré de la salle 3 à la 5. **Acceptation** : historique de lieu conservé.

### LOG-AST-03 Maintenance et réparations
- **Définition** : demandes et interventions tracées. **Initiateur** : services/R21.
- **Actions** : demander, intervenir, réceptionner. **Règle** : réparation réceptionnée par le demandeur.
- **Exemple** : réparation d’éclairage réceptionnée avec photo. **Acceptation** : historique de maintenance retrouvé.

### LOG-AST-04 Amortissements et sorties
- **Définition** : sorties d’actifs et amortissements selon les règles de l’école. **Initiateur** : finance/logistique.
- **Actions** : sortir daté motivé, suivre les valeurs. **Règle** : sortie sans motif refusée.
- **Exemple** : ancien photocopieur sorti avec motif daté. **Acceptation** : valeur et historique conservés.

## LOG-FAC · Locaux et sécurité physique

### LOG-FAC-01 Salles et réservations
- **Définition** : réservations de salles hors emplois du temps. **Initiateur** : services autorisés.
- **Actions** : réserver sans conflit, annuler motivé. **Règle** : double réservation bloquante nommée.
- **Exemple** : salle polyvalente réservée le samedi avec conflit détecté. **Acceptation** : conflit résolu avant confirmation.

### LOG-FAC-02 Maintenance bâtiments
- **Définition** : travaux et interventions sur les bâtiments. **Initiateur** : logistique/R21.
- **Actions** : planifier, réceptionner daté. **Règle** : travaux réceptionnés avant clôture.
- **Exemple** : réparation de toiture réceptionnée avec photos. **Acceptation** : coûts transmis à la finance si configuré.

### LOG-FAC-03 Incidents de sécurité
- **Définition** : incidents physiques déclarés et suivis (recommandation ARB-07 : déclaration terrain, qualification R13, information R10).
- **Actions** : déclarer daté, qualifier, transmettre. **Règle** : aucune suppression ; lecture R07/Owner pour la traçabilité.
- **Exemple** : intrusion signalée à 18 h 40, dossier transmis à la direction le soir même. **Acceptation** : chaîne de transmission tracée.

### LOG-FAC-04 Visiteurs et accès physiques
- **Définition** : entrées de visiteurs déclarées et contrôlées. **Initiateur** : accueil/surveillance.
- **Actions** : enregistrer l’arrivée, la sortie et la personne visitée. **Règle** : visiteur sans hôte nommé refusé en conception.
- **Exemple** : parent convoqué enregistré à l’accueil. **Acceptation** : sortie tracée, aucun accès libre.
