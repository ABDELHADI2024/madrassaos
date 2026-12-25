# FIN — Finance scolaire et comptabilité (7 modules, 31 sous-modules)

Exemples chiffrés fictifs en MAD (école DEMO1) ; tous les seuils et tarifs sont configurables par l’école et ne définissent aucun tarif réel.

## FIN-FEE · Tarifs et frais

### FIN-FEE-01 Grilles tarifaires
- **Définition** : grilles versionnées par année/niveau/classe. **Initiateur** : R12 ; publication selon les seuils.
- **Actions** : brouillon, simulation, publication datée. **Règle** : grille publiée jamais réécrite.
- **Exemple** : scolarité 2027-2028 publiée le 01/12/2026. **Acceptation** : ancienne grille retrouvée à l’identique.

### FIN-FEE-02 Frais d'inscription
- **Définition** : frais d’admission/réinscription par cycle. **Initiateur** : R12, déclenchés par les admissions.
- **Actions** : rattacher aux inscriptions confirmées seulement. **Règle** : refus d’admission = aucun frais définitif.
- **Exemple** : 1 500 MAD portés sur les factures des admis seulement. **Acceptation** : refusés sans ligne de frais.

### FIN-FEE-03 Mensualités et échéanciers
- **Définition** : découpage des montants annuels en échéances datées. **Initiateur** : R12.
- **Actions** : générer avec contrôle de somme. **Règle** : échéancier incohérent refusé avec l’écart.
- **Exemple** : 24 000 MAD = 3 × 8 000 MAD datées. **Acceptation** : somme vérifiée avant émission.

### FIN-FEE-04 Bourses et remises
- **Définition** : réductions datées fondées sur une décision source. **Initiateur** : direction/Owner (décision), R12 (application).
- **Actions** : appliquer par famille/élève avec ordre affiché. **Règle** : sans décision datée, aucune réduction.
- **Exemple** : bourse 25 % décidée, appliquée en ligne visible. **Acceptation** : simulateur concordant avec la facture.

### FIN-FEE-05 Règles de fratrie
- **Définition** : réductions entre enfants inscrits selon un ordre documenté. **Initiateur** : R12 avec liens fratrie vérifiés (PED-STU-04).
- **Actions** : simuler par famille, jamais double application. **Règle** : ordre figé affiché (ex. bourse puis fratrie).
- **Exemple** : famille Haddad, −10 % sur le second après bourse sur le premier. **Acceptation** : total simulé = total facturé.

## FIN-INV · Facturation scolaire

### FIN-INV-01 Factures par élève
- **Définition** : pièces de créances par élève ou famille selon la règle. **Initiateur** : R12.
- **Actions** : préparer, émettre (référence unique), envoyer. **Règle** : même période même objet déjà facturé = avoir, pas seconde facture.
- **Exemple** : F-2026-1187 de 31 500 MAD. **Acceptation** : émission doublon bloquée avec la pièce existante.

### FIN-INV-02 Avoirs et corrections
- **Définition** : pièces liées négatives corrigeant les émises. **Initiateur** : R12.
- **Actions** : créer l’avoir motivé, valider selon seuil. **Règle** : l’originale ne se supprime ni ne se modifie.
- **Exemple** : avoir 1 500 MAD sur trop-perçu, solde recalculé. **Acceptation** : solde = total − avoirs − encaissements nets.

### FIN-INV-03 Échéanciers
- **Définition** : échéances de paiement rattachées aux factures. **Initiateur** : R12 (grilles/admissions).
- **Actions** : générer, suivre l’échu/à venir. **Règle** : échéance antérieure à l’émission refusée.
- **Exemple** : échéance du 05/02/2027 sur F-2026-1187. **Acceptation** : impayés calculés sur l’échu seulement.

### FIN-INV-04 Documents et reçus
- **Définition** : documents familiaux (factures, reçus, avoirs) téléchargeables. **Initiateur** : finance ; destinataires : familles liées.
- **Actions** : générer le PDF de la version émise, réémettre un reçu sans nouvel encaissement. **Règle** : aucun reçu pour un encaissement non confirmé.
- **Exemple** : reçu du paiement de 20 000 MAD réémis à la demande. **Acceptation** : PDF identique à l’émission.

## FIN-PAY · Encaissements

### FIN-PAY-01 Espèces et chèques
- **Définition** : encaissements de guichet sur caisse ouverte avec références. **Initiateur** : R12/caissier habilité.
- **Actions** : saisir, imputer, justifier la caisse du jour. **Règle** : caisse fermée = encaissement espèces impossible tant qu’elle n’est pas ouverte.
- **Exemple** : espèces de 3 250 MAD imputés avec reçu. **Acceptation** : journal de caisse concordant.

### FIN-PAY-02 Virements
- **Définition** : virements rapprochés par référence bancaire unique. **Initiateur** : R12.
- **Actions** : saisir/importer, rapprocher, bloquer les doublons de référence. **Règle** : même référence = même mouvement rendu.
- **Exemple** : virement …4821 de 20 000 MAD, seconde saisie bloquée. **Acceptation** : un seul mouvement, un seul reçu.

### FIN-PAY-03 Paiement en ligne
- **Définition** : paiements portail via connecteur configuré, avec preuve de retour. **Initiateur** : parent (R26) ; finance rapproche.
- **Actions** : initier, confirmer sur preuve du prestataire. **Règle** : échec = aucun solde réduit, nouvelle tentative sans doublon.
- **Exemple** : paiement du solde 10 000 MAD confirmé, reçu immédiat. **Acceptation** : portails finance et parent concordants le jour même.

### FIN-PAY-04 Affectation des règlements
- **Définition** : imputation des versements aux factures ouvertes de la famille. **Initiateur** : R12/système selon la règle.
- **Actions** : imputer (ordre affiché), laisser en attente si non rapproché. **Règle** : en attente ne réduit pas le solde.
- **Exemple** : acompte de 20 000 MAD imputé, solde 11 500 MAD affiché. **Acceptation** : ordre d’imputation relisible.

### FIN-PAY-05 Annulations et remboursements
- **Définition** : contrepassations et remboursements tracés et visés selon seuils. **Initiateur** : R12 ; validation distincte si sensible.
- **Actions** : contrepasser motivé, rembourser au payeur. **Règle** : le solde revient à l’état antérieur sans réécriture.
- **Exemple** : chèque rejeté contrepassé le lendemain avec motif. **Acceptation** : trace complète des deux écritures.

## FIN-DUN · Impayés et relances

### FIN-DUN-01 Suivi des soldes
- **Définition** : file des échus par ancienneté et famille. **Initiateur** : système/R12.
- **Actions** : filtrer, ouvrir le dossier de relance. **Règle** : seuls les échus sont relançables.
- **Exemple** : 23 familles échues en novembre. **Acceptation** : volumes concordants avec les factures.

### FIN-DUN-02 Relances configurables
- **Définition** : campagnes par canal avec modèles et dates configurés. **Initiateur** : R12.
- **Actions** : préparer, relire les destinataires comptés, envoyer, relancer les seuls échecs. **Règle** : famille non échue jamais destinataire.
- **Exemple** : campagne du 05/02 aux 23 familles échues seulement. **Acceptation** : preuve par destinataire au journal.

### FIN-DUN-03 Plans d'apurement
- **Définition** : échéanciers négociés remplaçant les relances courantes du dossier. **Initiateur** : R12 (proposition), famille (acceptation tracée).
- **Actions** : proposer daté, suivre les échéances, signaler un défaut. **Règle** : somme des échéances = solde exact.
- **Exemple** : 10 000 MAD en 2 × 5 000 MAD acceptés. **Acceptation** : défaut du 05/02 signalé avant nouvelle campagne.

### FIN-DUN-04 Litiges et régularisations
- **Définition** : contestations tracées suspendant les relances du dossier concerné. **Initiateur** : famille/R12.
- **Actions** : consigner le litige et ses pièces, régulariser par avoir si fondé. **Règle** : aucun recouvrement forcé pendant l’instruction configurée.
- **Exemple** : double facturation contestée, avoir émis après vérification. **Acceptation** : relances du dossier suspendues entre-temps.

## FIN-CSH · Caisse et trésorerie

### FIN-CSH-01 Ouverture et clôture de caisse
- **Définition** : comptages d’ouverture/clôture avec écarts expliqués. **Initiateur** : caissier/R12.
- **Actions** : ouvrir (fonds compté), clôturer (écart nommé). **Règle** : écart inexpliqué bloque la clôture.
- **Exemple** : écart −50 MAD justifié par frais joints, journée clôturée. **Acceptation** : comptage = mouvements + écart documenté.

### FIN-CSH-02 Petites dépenses
- **Définition** : dépenses courantes justifiées sur enveloppes. **Initiateur** : services/R12.
- **Actions** : préparer avec justificatifs, valider dans la borne. **Règle** : jamais sa propre validation sensible.
- **Exemple** : fourniture de 850 MAD validée sur petite caisse. **Acceptation** : justificatif joint avant paiement.

### FIN-CSH-03 Rapprochements
- **Définition** : comparaison caisse/banque/pièces ligne par ligne. **Initiateur** : R12.
- **Actions** : rapprocher, nommer les écarts, les résorber datés. **Règle** : écart ouvert nommé jusqu’à résolution.
- **Exemple** : virement en transit de 2 jours rapproché à réception bancaire. **Acceptation** : zéro écart inexpliqué à la clôture mensuelle.

### FIN-CSH-04 Justificatifs
- **Définition** : conservation des pièces de caisse et de dépenses. **Initiateur** : R12/services.
- **Actions** : joindre, consulter par mouvement. **Règle** : mouvement sans justificatif au-delà du seuil refusé.
- **Exemple** : facture fournisseur jointe à la dépense DEP-0512. **Acceptation** : pièce retrouvée depuis l’écriture.

## FIN-ACC · Comptabilité générale

### FIN-ACC-01 Plan comptable localisé
- **Définition** : comptes configurés du plan de l’école. **Initiateur** : R12/Owner.
- **Actions** : maintenir les comptes actifs. **Règle** : compte inactif refusé aux nouvelles écritures.
- **Exemple** : compte produits de scolarité localisé MAD. **Acceptation** : écritures sur compte fermé refusées.

### FIN-ACC-02 Journaux comptables
- **Définition** : journaux (ventes, encaissements, achats, divers) alimentés par pièces confirmées. **Initiateur** : système/R12.
- **Actions** : passer les écritures, contrôler l’équilibre. **Règle** : aucune pièce non confirmée comptabilisée seule.
- **Exemple** : journée espèces de 12 390 MAD passée au journal. **Acceptation** : débit = crédit par écriture.

### FIN-ACC-03 Écritures et clôtures
- **Définition** : écritures datées et arrêtés de période. **Initiateur** : R12 ; arrêté selon visa.
- **Actions** : écrire en période ouverte, arrêter, contrepasser en période suivante. **Règle** : période arrêtée jamais réécrite.
- **Exemple** : correction de janvier contrepassée en février. **Acceptation** : janvier inchangé, lien conservé.

### FIN-ACC-04 Bilans et états
- **Définition** : états de synthèse par période arrêtée ou provisoire signalée. **Initiateur** : R12/direction.
- **Actions** : produire avec bases et statuts affichés. **Règle** : provisoire toujours marqué.
- **Exemple** : état de janvier arrêté le 05/02. **Acceptation** : totaux concordants avec les journaux.

### FIN-ACC-05 Exports expert-comptable
- **Définition** : fichiers au format configuré avec en-tête de périmètre. **Initiateur** : R12.
- **Actions** : générer pour le destinataire désigné. **Règle** : période et périmètre écrits dans le fichier.
- **Exemple** : export trimestriel transmis à l’expert-comptable désigné. **Acceptation** : intégrité vérifiée par totaux de contrôle.

## FIN-BUD · Budgets et achats

### FIN-BUD-01 Budgets et enveloppes
- **Définition** : enveloppes par service/période avec consommé et restant. **Initiateur** : direction/R12.
- **Actions** : ouvrir les enveloppes, suivre les écarts. **Règle** : engagement au-delà du restant bloqué ou transmis.
- **Exemple** : enveloppe sorties 60 000 MAD, consommé 41 500 MAD. **Acceptation** : restant exact en permanence.

### FIN-BUD-02 Demandes d'achat
- **Définition** : besoins justifiés rattachés aux enveloppes. **Initiateur** : services.
- **Actions** : préparer avec pièces, transmettre à la validation. **Règle** : sans enveloppe nommée, demande irrecevable.
- **Exemple** : demande de matériel de sport justifiée. **Acceptation** : enveloppe et restant affichés avant validation.

### FIN-BUD-03 Fournisseurs et commandes
- **Définition** : fiches fournisseurs et commandes liées aux demandes validées. **Initiateur** : R12/services.
- **Actions** : créer la fiche, passer la commande après validation. **Règle** : commande seulement sur demande validée.
- **Exemple** : commande fournisseur après validation DEP-0512. **Acceptation** : chaîne demande→validation→commande retrouvée.

### FIN-BUD-04 Validation des dépenses
- **Définition** : approbation distincte du demandeur dans les bornes. **Initiateur** : valideur désigné.
- **Actions** : valider/refuser motivé, transmettre au-delà du seuil. **Règle** : restant revérifié à la validation.
- **Exemple** : dépense de 12 000 MAD validée, seconde de 9 000 MAD transmise à l’Owner. **Acceptation** : auto-validation refusée.
