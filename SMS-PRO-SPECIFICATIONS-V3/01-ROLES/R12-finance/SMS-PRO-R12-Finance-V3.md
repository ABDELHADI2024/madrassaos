# Responsable financier

R12 · finance · Espace établissement · Version 3 pour examen

Le responsable financier tient l’argent de l’école : grilles tarifaires et frais, réductions, bourses et fratries, factures et avoirs, encaissements de toutes natures, impayés et relances, caisse et rapprochements, dépenses et budgets, comptabilité et clôtures. Il encaisse et comptabilise sans jamais valider sa propre demande sensible, et ne touche aucune donnée pédagogique individuelle.

## Identité du rôle

| Élément | Définition pour R12 |
|---|---|
| Numéro et identifiant | R12 · `finance` |
| Espace | Établissement (`/school/finance`) |
| Objectif principal | Des créances exactes, des encaissements rapprochés une seule fois, une caisse équilibrée et des états arrêtables |
| Supérieur éventuel | Directeur (R10) pour l’opérationnel ; Owner pour les seuils et arrêtés |
| Collaborateurs | Secrétaire (R14), admissions (R15), directeur, Owner, comptable externe via exports autorisés |
| Personnes supervisées | Caissier opérationnel le cas échéant |
| Relations externes | Familles (factures, reçus, relances), banques et prestataires de paiement via les connecteurs configurés |

## Responsabilités

- **Principales** : maintenir grilles tarifaires par niveau/classe et frais annexes ; appliquer réductions, bourses et règles de fratrie datées ; émettre les factures et corrections par avoirs liés ; enregistrer les encaissements (espèces, chèques, virements, paiement en ligne) avec imputation exacte et blocage des doublons de référence ; suivre les impayés, relancer selon les campagnes configurées et proposer des plans d’apurement ; ouvrir et clôturer la caisse, rapprocher les mouvements ; préparer dépenses et budgets ; tenir la comptabilité et les clôtures avec exports comptables.
- **Secondaires** : transmission mensuelle au groupe des agrégats consentis (R05) ; circulation des pièces justificatives.
- **Cumulable** avec directeur ou secrétaire : séparation demandeur/valideur toujours applicable ; jamais d’auto-validation d’une dépense sensible.
- **Interdits** : modifier une archive comptable clôturée, encaisser deux fois la même référence, payer sa propre demande, consulter les notes nominatives, exporter une paie nominative hors habilitation conjointe.

## Cycle de vie du rôle

Nomination par l’Owner ou le directeur ; activation directe ou email ; plafonds et délégations de caisse datés ; suspension immédiate possible (la caisse en cours est reprise par un autre habilité avec comptage contradictoire tracé) ; révocation avec transmission des rapprochements ouverts.

## Première connexion

Arrivée sur `/school/finance` : facturé, encaissé, impayés, taux de recouvrement, solde de caisse, factures du jour, relances à envoyer. Une caisse non ouverte est nommée comme telle avant tout encaissement en espèces.

## Navigation complète

Tableau de bord financier, Tarifs et frais scolaires, Factures scolaires, Paiements et encaissements, Caisses, Dépenses, Budgets, Comptabilité générale, Paie du personnel (jointure limitée, voir page dédiée).

## Organisation selon la taille de l’école

- **Petite école** : l’Owner ou le directeur-secrétaire exerce la finance de bout en bout, avec les mêmes règles de doublon et de séparation.
- **École moyenne** : R12 tient facturation et caisse ; le directeur valide les dépenses dans les enveloppes.
- **Grande école** : caissiers par site, rapprochements quotidiens, comptabilité arrêtée par période avec R05 en consolidation.

## Le cas filé DEMO1

Grille 2026-2027 (exemples fictifs) : inscription 1 500 MAD, scolarité annuelle 24 000 MAD payable en 3 échéances de 8 000 MAD, cantine optionnelle. Famille Haddad, 2 enfants : fratrie −10 % sur le second, bourse 25 % sur la scolarité du premier selon décision datée. Facture F-2026-1187 de la famille : 31 500 MAD après réductions ; encaissement partiel de 20 000 MAD par virement (référence bancaire …4821), solde 11 500 MAD, reçu émis ; un second clic sur la même référence est bloqué. Avoir de 1 500 MAD pour un trop-perçu d’inscription porté au grand livre, solde ramené à 10 000 MAD. Plan d’apurement sur 2 mois pour le solde, relance programmée au 05 du mois.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Grilles tarifaires et frais | AUTORISÉ | AUTORISÉ | CONDITIONNEL (nouvelle version datée) | Publier : SUR VALIDATION selon les seuils | INTERDIT une grille publiée | AUTORISÉ |
| Factures scolaires | AUTORISÉ | AUTORISÉ (brouillon) | CONDITIONNEL (avant émission) | Émettre : AUTORISÉ | Après émission : avoir lié seulement | AUTORISÉ |
| Avoirs et corrections | AUTORISÉ | AUTORISÉ | CONDITIONNEL (brouillon) | Valider : CONDITIONNEL (hors demande propre si sensible) | INTERDIT après validation | AUTORISÉ |
| Encaissements | AUTORISÉ | AUTORISÉ | CONDITIONNEL (avant rapprochement) | Confirmer le rapprochement : AUTORISÉ | Contrepasser avec motif : CONDITIONNEL | AUTORISÉ |
| Impayés, relances, plans | AUTORISÉ | Relances : AUTORISÉ (campagnes) | Plans : CONDITIONNEL (accord) | Accorder un plan : SUR VALIDATION selon seuil | Annuler une relance programmée : AUTORISÉ | AUTORISÉ |
| Caisse et rapprochements | AUTORISÉ | Mouvements : AUTORISÉ | CONDITIONNEL (avant clôture du jour) | Clôturer la journée : AUTORISÉ | Contrepasser : CONDITIONNEL | AUTORISÉ |
| Dépenses et budgets | AUTORISÉ | Préparer : AUTORISÉ | CONDITIONNEL | Valider : CONDITIONNEL (enveloppe et séparation) | INTERDIT après paiement | AUTORISÉ |
| Comptabilité et clôtures | AUTORISÉ | Écritures : AUTORISÉ | CONDITIONNEL (période ouverte) | Arrêter une période : SUR VALIDATION | Période close : INTERDIT | AUTORISÉ (export comptable) |
| Paie du personnel | CONDITIONNEL (états et variables jointes, voir page) | Variables : CONDITIONNEL (avec RH) | CONDITIONNEL | Valider le paiement : SUR VALIDATION conjointe | INTERDIT | CONDITIONNEL (habilitation paie) |
| Données pédagogiques individuelles | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Émission d’une facture en masse, validation d’un avoir sensible, accord d’un plan d’apurement au-delà du seuil, arrêté de période : canaux configurés par l’école. L’encaissement courant confirmé dans la page n’est pas un visa ; son rapprochement est tracé.

## Décision, exécution et notification

Référence unique par pièce (facture, avoir, encaissement, écriture) ; états Brouillon → Émis/Enregistré → Confirmé → Rapproché → Clôturé ; correction par pièce liée, jamais par réécriture ; reprise après panne sans doublon d’encaissement ; journal complet.

## Règles de calcul (exemples fictifs configurables)

- Total d’une facture = somme des lignes (quantité × prix unitaire − remise ligne) + taxes éventuelles selon le paramétrage de l’école, arrondi à la précision de la devise.
- Solde = total émis − avoirs validés − encaissements nets imputés, par famille et devise. Un trop-perçu ne devient pas un solde négatif silencieux : blocage de l’imputation excédentaire et traitement séparé (avoir ou remboursement).
- Fratrie et bourses : pourcentages datés appliqués dans un ordre fixe documenté à l’écran (exemple : bourse, puis fratrie), jamais deux fois la même réduction.
- Taux de recouvrement = encaissé confirmé / facturé échu sur la période ; base nulle : « Non calculable ».

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R12

- Paie : l’écran BP-SCH-045 figure dans le périmètre finance des sources alors que les variables relèvent de la RH (R16). V3 tranche : R16 saisit les variables, R12 contrôle et paie dans le circuit joint décrit en page Paie ; validation conjointe pour les montants sensibles. Décision propriétaire souhaitée sur les seuils.
- Seuils de validation (avoirs, plans, arrêtés) : valeurs configurables par l’école, jamais codées en dur dans les exemples.

## Origine et suivi

Blueprint §05-R12, §09 ; V2 fiche « Responsable financier » et parcours « Encaisser un règlement partiel ». Suivi V3 : R12 produit pour examen après R11.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemples chiffrés MAD par page |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Agrégats consentis vers R05 |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages FIN ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Tableau financier (formules) |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations d’émission/validation |
| 19 Calculs | Factures, soldes, fratrie, recouvrement |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Deux interrupteurs ; rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires (familles, groupe) |
| 25 Notifications | Reçus et relances |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Pièces liées et clôtures |
| 28 Exports | Exports comptables et états |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Tableau financier

<!--ID:FIN-00-->
<!--NAV:Pages finance-->

`/school/finance`

Quel est le recouvrement du mois, quels impayés relancer et la caisse est-elle équilibrée ?

## Définition et objectif

Synthèse du jour : facturé, encaissé, impayés échus, taux de recouvrement, solde de caisse, factures et relances en attente.

## Parcours et présentation

Cartes par devise, file des impayés échus, état de caisse du jour.

Recherche et ordre • Échéance des impayés croissante.

Informations à afficher • Facturé, encaissé, impayés, recouvrement, caisse, alertes.

Téléphone • Cartes empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Bornes incluses | Incohérente refusée |
| Devise | Oui | Une par total | Mixte refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir les impayés | Liste échue même période | Relance préparée depuis la liste |
| Ouvrir la caisse | État du jour | Caisse non ouverte nommée |
| Exporter la synthèse | État daté par devise | Droit d’export financier |

## Règle de décision

Recouvrement = encaissé confirmé / facturé échu ; les montants provisoires sont marqués.

Habilitation • Lire la synthèse financière de l’école.

Destinataires • Interne ; familles uniquement via leurs factures et reçus.

## Permissions, cumul et délégations

Le cumul avec direction ne change ni les seuils ni la séparation.

## Validation directe et par email

NON APPLICABLE — lecture de synthèse.

## Variantes selon la taille

Petite école : synthèse quotidienne de l’Owner-financier. Grande école : synthèses par site avant consolidation.

## Exemple de travail

Novembre 2026 : facturé échu 812 000 MAD, encaissé 690 000 MAD, recouvrement 85,0 %, 23 familles en impayé échus en volume.

## Erreurs, notifications, historique et mobile

Source indisponible : dernier arrêté horodaté. Alertes de caisse basse selon seuils. Mobile : cartes.

## Contrôles de recette

1. Base échue nulle : « Non calculable ».
2. Caisse fermée : encaissement espèces proposé vers l’ouverture, jamais en fraude.
3. Carte impayés = liste concordante.
4. Rejouer les cinq essais communs.


---

# Champs obligatoires, facultatifs et conditionnels


Cette section documente, pour chaque formulaire de l ecran de Responsable financier (finance), les champs classes par nature de saisie :

- O = Obligatoire : le formulaire ne peut etre soumis sans ce champ.

- F = Facultatif : le champ peut etre laisse vide.

- C = Conditionnel : obligatoire uniquement dans certaines situations precisees.


## Grilles tarifaires

| Champ | Nature | Regle |
|---|---|---|

| Niveau/Classe | Obligatoire | Saisie requise avant soumission |

| Libellé | Obligatoire | Saisie requise avant soumission |

| Montant | Obligatoire | Saisie requise avant soumission |

| Devise | Obligatoire | Saisie requise avant soumission |

| Date d application | Obligatoire | Saisie requise avant soumission |

| Reduction fratrie | Facultatif | Saisie optionnelle |

| Bourse | Facultatif | Saisie optionnelle |



## Facture scolaire

| Champ | Nature | Regle |
|---|---|---|

| Reference | Obligatoire | Saisie requise avant soumission |

| Eleve/famille | Obligatoire | Saisie requise avant soumission |

| Annee scolaire | Obligatoire | Saisie requise avant soumission |

| Lignes | Obligatoire | Saisie requise avant soumission |

| Montant total | Obligatoire | Saisie requise avant soumission |

| Echeance | Obligatoire | Saisie requise avant soumission |

| Avoir lie | Facultatif | Saisie optionnelle |



## Encaissement

| Champ | Nature | Regle |
|---|---|---|

| Reference unique | Obligatoire | Saisie requise avant soumission |

| Montant | Obligatoire | Saisie requise avant soumission |

| Mode de paiement | Obligatoire | Saisie requise avant soumission |

| Date | Obligatoire | Saisie requise avant soumission |

| Facture imputee | Obligatoire | Saisie requise avant soumission |

| Reference bancaire | Facultatif | Saisie optionnelle |



## Caisse

| Champ | Nature | Regle |
|---|---|---|

| Solde ouverture | Obligatoire | Saisie requise avant soumission |

| Mouvement | Obligatoire | Saisie requise avant soumission |

| Montant | Obligatoire | Saisie requise avant soumission |

| Justificatif | Facultatif | Saisie optionnelle |

| Cloture du jour | Obligatoire | Saisie requise avant soumission |



## Depense

| Champ | Nature | Regle |
|---|---|---|

| Libelle | Obligatoire | Saisie requise avant soumission |

| Montant | Obligatoire | Saisie requise avant soumission |

| Categorie | Obligatoire | Saisie requise avant soumission |

| Justificatif | Obligatoire | Saisie requise avant soumission |

| Validation (C selon seuil) | Conditionnel | Saisie requise selon le contexte metier |




## Regle de saisie commune

Un champ obligatoire manquant bloque la soumission et affiche une erreur pres du champ concerne, sans effacer les autres saisies. Le premier champ fautif est indique par le focus et un libelle derreur explicite.


Champs conditionnels : leur obligatoire ou facultatif depend de la valeur dun autre champ du meme formulaire (exemple : reference bancaire obligatoire si le mode de paiement est Virement).

## Continuer vers

- FIN-02 · Facturation
- FIN-04 · Impayés et relances

---

# Tarifs et frais

<!--ID:FIN-01-->
<!--NAV:Pages finance-->

`/school/finance/fees`

Quelles grilles, réductions, bourses et fratries s’appliquent à cette famille cette année ?

## Définition et objectif

Construction des grilles par niveau ou classe : frais d’inscription, scolarité et échéanciers, frais annexes (cantine, transport, activités), réductions et bourses datées, règles de fratrie.

## Parcours et présentation

Grilles versionnées par année, simulateur par famille avec détail des réductions appliquées dans l’ordre documenté.

Recherche et ordre • Année, niveau / versions à venir en tête.

Informations à afficher • Grille, ligne, montant, échéance, remise, source de la décision.

Téléphone • Cartes par grille.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Grille | Oui | Année + niveau/classe | Niveau inconnu refusé |
| Prix unitaire | Oui | MAD, 2 décimales, ≥ 0 | Prix négatif refusé |
| Échéancier | Oui si scolarité | Dates et montants sommant au total | Somme incohérente refusée avec l’écart |
| Réduction / bourse | Si applicable | Pourcentage ou montant, dates, décision source | Sans décision datée : refus |
| Fratrie | Configurable | Rang et pourcentage, ordre d’application affiché | Double application bloquée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouvelle grille | Brouillon versionné pour l’année | Année publiée inchangée |
| Simuler une famille | Détail ligne par ligne avant émission | Aucune écriture |
| Publier la grille | Rend la version opposable aux nouvelles factures | Visa selon seuil ; effet daté |
| Exporter | Grilles et décisions datées | Droit d’export financier |

## Règle de décision

Ordre d’application affiché (exemple fictif : frais d’inscription, scolarité, bourse, fratrie, annexes) ; le simulateur montre chaque ligne. Une grille publiée ne se réécrit pas : nouvelle version pour la période suivante.

Habilitation • Établir et publier les grilles selon les seuils de l’école.

Destinataires • Familles sur leurs montants via factures ; direction sur les publications.

## Permissions, cumul et délégations

La publication d’une grille est un visa structurant : jamais l’auteur seul si la séparation l’exige.

## Validation directe et par email

Publication selon le canal configuré ; simulation sans effet.

## Variantes selon la taille

Petite école : grille unique par niveau. Grande école : grilles par site et filière, versions par année.

## Exemple de travail

Famille Haddad : scolarité 24 000 MAD, bourse 25 % (−6 000 MAD) sur le premier enfant, fratrie −10 % sur le second (−2 400 MAD de scolarité), inscription 1 500 MAD × 2 — détail ligne par ligne au simulateur, total 31 500 MAD hors annexes.

## Erreurs, notifications, historique et mobile

Échéancier incohérent nommé avec l’écart. Historique des grilles et décisions conservé. Mobile : cartes par grille.

## Contrôles de recette

1. Échéances ne sommant pas au total : refus avec l’écart chiffré.
2. Bourse sans décision datée : impossible à appliquer.
3. Grille publiée modifiée : nouvelle version exigée.
4. Rejouer les cinq essais communs.

## Continuer vers

- FIN-02 · Facturation

---

# Facturation

<!--ID:FIN-02-->
<!--NAV:Pages finance-->

`/school/finance/invoices`

Que doit cette famille, au titre de quelles lignes, avec quel solde après avoirs et paiements ?

## Définition et objectif

Émission et suivi des factures scolaires par élève ou par famille selon la règle de l’école : lignes de grille, réductions appliquées, avoirs liés, échéances, documents et reçus.

## Parcours et présentation

Registre des factures filtré par famille, statut et échéance ; détail avec lignes, imputations et avoirs ; émission en brouillon puis émission figée.

Recherche et ordre • Échéance croissante, retard décroissant.

Informations à afficher • Numéro, famille, lignes, total, avoirs, encaissé, solde, échéance, statut.

Téléphone • Cartes facture avec solde en premier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Famille / élève | Oui | Fiches liées aux inscriptions | Élève non inscrit refusé |
| Lignes | Au moins une | Grille publiée, quantité, prix, remise | Ligne hors grille refusée |
| Échéance | Oui | ≥ émission | Antérieure refusée |
| Avoir lié | Si correction | Facture d’origine et motif | Avoir sans origine refusé |
| Référence | Lecture | Séquence unique de l’école | Jamais ressaisie |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer | Brouillon avec simulation des réductions | Aucun envoi |
| Émettre | Fige la pièce et sa référence | Doublon de période même famille signalé |
| Créer un avoir | Pièce liée négative motivée | Solde recalculé, origine intacte |
| Envoyer le document | À la famille par le canal choisi | Destinataires vérifiés |
| Exporter | Registre filtré | Droit d’export factures |

## Règle de décision

Solde = total émis − avoirs validés − encaissements nets imputés. Une facture émise ne se supprime pas : elle se corrige par avoir lié. Une période déjà facturée pour la même famille et le même objet appelle un avoir, jamais une seconde facture identique.

Habilitation • Préparer et émettre : R12 ; avoir sensible : séparation selon les seuils.

Destinataires • Famille à l’émission et à chaque avoir ; direction sur les volumes.

## Permissions, cumul et délégations

L’émission en masse est préparée depuis les grilles publiées ; chaque facture reste une pièce référencée.

## Validation directe et par email

Émission courante directe après aperçu ; campagnes et avoirs sensibles selon les canaux configurés.

## Variantes selon la taille

Petite école : factures par trimestre de l’Owner-financier. Grande école : campagnes par niveau avec contrôles avant émission.

## Exemple de travail

Facture F-2026-1187 : 31 500 MAD émis ; avoir AV-2026-041 de 1 500 MAD (trop-perçu inscription) ; encaissement de 20 000 MAD ; solde 10 000 MAD affiché partout à l’identique.

## Erreurs, notifications, historique et mobile

Échéance avant émission refusée. Double émission même période bloquée avec la pièce existante proposée. Notifications à la famille à chaque pièce. Historique complet. Mobile : cartes facture, détail en panneau.

## Contrôles de recette

1. Émettre deux fois la même période : seconde bloquée, première proposée.
2. Avoir : solde recalculé, facture d’origine inchangée.
3. Trop-perçu : imputation excédentaire bloquée, traitement séparé proposé.
4. Rejouer les cinq essais communs.

## Continuer vers

- FIN-03 · Encaissements
- FIN-04 · Impayés et relances

---

# Encaissements

<!--ID:FIN-03-->
<!--NAV:Pages finance-->

`/school/finance/payments`

Comment imputer ce versement à la bonne facture, une seule fois, avec le reçu juste ?

## Définition et objectif

Enregistrement des règlements partiels ou complets de toutes natures (espèces, chèques, virements, paiement en ligne), imputation aux factures, reçus, annulations et remboursements tracés.

## Parcours et présentation

Saisie guidée par famille avec solde avant/après, journal des encaissements rapprochés ou en attente, reçus consultables.

Recherche et ordre • Date décroissante, référence externe.

Informations à afficher • Référence, payeur, facture, moyen, date, montant, solde après.

Téléphone • Saisie en une colonne, solde toujours visible.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Famille / facture | Oui | Facture ouverte avec solde | Facture soldée refusée avec son solde |
| Montant | Oui | > 0, ≤ solde sauf trop-perçu traité séparément | « Le montant dépasse le reste dû » |
| Moyen | Oui | Espèces, chèque, virement, en ligne | Moyen invalide refusé |
| Référence externe | Si virement/chèque/en ligne | Unique dans l’école | « Cette référence est déjà enregistrée » avec la pièce existante |
| Date de valeur | Oui | JJ/MM/AAAA | Future injustifiée refusée selon la règle |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Enregistrer | Impute et calcule le solde après | Double clic = même encaissement rendu |
| Émettre le reçu | Document au payeur avec solde | Aucun reçu pour un encaissement non confirmé |
| Annuler / contrepasser | Écriture inverse motivée | Le solde est recalculé, jamais réécrit |
| Rembourser | Sortie d’argent tracée vers le payeur | Visa selon seuil |
| Exporter le journal | Mouvements rapprochés et en attente séparés | Droit d’export paiements |

## Règle de décision

Un versement en attente de rapprochement ne réduit pas le solde familial. La même référence externe ne peut pas être encaissée deux fois : la recherche propose le mouvement existant. Un paiement partiel de 20 000 MAD sur 31 500 MAD laisse 11 500 MAD, puis l’avoir de 1 500 MAD ramène le solde à 10 000 MAD.

Habilitation • Encaisser : R12 ou caissier habilité ; contrepasser et rembourser : seuils et séparation.

Destinataires • Payeur avec son reçu ; famille sur son solde dans son portail si activé.

## Permissions, cumul et délégations

Le caissier encaisse sans pouvoir valider ses propres contrepassations sensibles.

## Validation directe et par email

Encaissement confirmé dans la page ; remboursements et contrepassations sensibles selon les canaux configurés.

## Variantes selon la taille

Petite école : encaissements de l’Owner-caissier unique avec mêmes contrôles de doublon. Grande école : caisse par site, rapprochements quotidiens.

## Exemple de travail

Virement de 20 000 MAD (réf. …4821) déjà saisi en espèces par erreur : la seconde saisie est bloquée par la référence, le mouvement existant est proposé, un seul reçu subsiste.

## Erreurs, notifications, historique et mobile

Référence en doublon nommée avec la pièce. Reçu réémissible sans nouvel encaissement. Historique complet. Mobile : saisie guidée, erreurs près des champs.

## Contrôles de recette

1. Même référence deux fois : un seul encaissement, un seul reçu, soldes concordants.
2. Montant supérieur au solde : blocage avec le reste dû exact.
3. Contrepassation : solde revenu à l’état antérieur, trace conservée.
4. Rejouer les cinq essais communs.

## Continuer vers

- FIN-02 · Facturation
- FIN-05 · Caisse, dépenses et budgets

---

# Impayés et relances

<!--ID:FIN-04-->
<!--NAV:Pages finance-->

`/school/finance` (file impayés)

Qui relancer, quand, avec quel plan d’apurement — sans jamais écrire à une mauvaise famille ?

## Définition et objectif

Suivi des soldes échus : campagnes de relance configurables par canal, plans d’apurement datés avec échéances, litiges tracés. Les relances partent aux seules familles concernées, avec leurs montants exacts.

## Parcours et présentation

File des impayés échus par ancienneté, campagnes programmées, plans en cours avec prochaines échéances.

Recherche et ordre • Retard décroissant, montant.

Informations à afficher • Famille, facture, solde, retard, dernière relance, plan éventuel.

Téléphone • Cartes impayé avec solde et retard.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Campagne | Oui pour relancer | Canal, modèle, dates configurés | Canal sans consentement famille signalé |
| Plan d’apurement | Si accord | Échéances sommant au solde, dates futures | Somme incohérente refusée avec l’écart |
| Motif de litige | Si litige | Texte et pièces | Litige sans pièce accepté seulement comme déclaration datée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Relancer | Envoie aux seules familles échues du filtre | Aperçu des destinataires comptés avant envoi |
| Proposer un plan | Échéancier daté à la famille | Acceptation tracée avant effet sur le solde |
| Suspendre une relance | Arrête les campagnes du dossier | Litige ou plan en cours |
| Exporter les impayés | Liste datée filtrée | Droit d’export financier |

## Règle de décision

Un plan d’apurement accepté remplace les relances courantes par ses propres échéances ; un défaut sur une échéance du plan est signalé avant toute nouvelle relance globale. Les montants relancés sont ceux du solde à la date d’envoi, jamais recalculés en silence après préparation.

Habilitation • Relancer : R12 ; accorder un plan au-delà du seuil : visa.

Destinataires • Familles concernées nommément ; direction sur les volumes et plans majeurs.

## Permissions, cumul et délégations

Les campagnes sont préparées par R12 ; les plans sensibles suivent les seuils de l’école.

## Validation directe et par email

Relances directes après récapitulatif ; plans au-delà du seuil selon les canaux configurés. L’acceptation familiale du plan est tracée par son canal propre.

## Variantes selon la taille

Petite école : relances manuelles de l’Owner. Grande école : campagnes par ancienneté avec plans par famille.

## Exemple de travail

Solde de 10 000 MAD : plan accepté en 2 échéances de 5 000 MAD les 05/02/2027 et 05/03/2027 ; relance globale suspendue pour ce dossier ; défaut le 05/02 signalé avec reprise du solde intact.

## Erreurs, notifications, historique et mobile

Mauvaise famille en destinataires : aperçu nominatif avant envoi obligatoire. Échecs d’envoi par destinataire relançables. Historique des relances et plans. Mobile : cartes impayés.

## Contrôles de recette

1. Campagne incluant une famille non échue : exclue au récapitulatif, jamais relancée.
2. Plan dont les échéances ne somment pas au solde : refus avec l’écart.
3. Défaut sur plan : alerte avant nouvelle campagne.
4. Rejouer les cinq essais communs.

## Continuer vers

- FIN-02 · Facturation
- FIN-05 · Caisse, dépenses et budgets

---

# Caisse, dépenses et budgets

<!--ID:FIN-05-->
<!--NAV:Pages finance-->

`/school/finance/cash` · `/school/finance/expenses` · `/school/finance/budgets`

La caisse du jour est-elle équilibrée, les dépenses justifiées dans les enveloppes, les budgets tenus ?

## Définition et objectif

Trésorerie opérationnelle : ouverture et clôture de caisse avec comptage, petites dépenses justifiées, demandes d’achat et commandes fournisseurs, budgets et enveloppes, validation des dépenses par un approbateur distinct du demandeur.

## Parcours et présentation

État de caisse du jour, mouvements justifiés, enveloppes budgétaires avec consommé/restant, file des dépenses à valider.

Recherche et ordre • Date décroissante, enveloppe.

Informations à afficher • Caisse, mouvements, justificatifs, enveloppe, consommé, restant, demandeur, valideur.

Téléphone • Cartes par enveloppe et mouvement.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Ouverture de caisse | Oui pour espèces | Fonds d’ouverture compté | Déjà ouverte : état affiché |
| Mouvement / dépense | Oui | Montant, objet, justificatif | Sans justificatif au-delà du seuil refusé |
| Enveloppe | Oui | Budget ouvert avec restant | Dépassement : transmission au valideur supérieur |
| Fournisseur | Si achat | Fiche fournisseur de l’école | Fournisseur inconnu proposé en création tracée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir / clôturer la caisse | Fige le comptage du jour avec écart éventuel | Écart non expliqué : clôture refusée |
| Enregistrer une dépense | Prépare la demande justifiée | Aucun paiement avant validation |
| Valider une dépense | Engage l’enveloppe | Jamais sa propre demande sensible |
| Rapprocher | Compare mouvements et pièces bancaires | Écarts nommés ligne par ligne |
| Exporter | Journaux et budgets datés | Droit d’export financier |

## Règle de décision

Une dépense valide son enveloppe au moment de la validation (restant revérifié), pas à la préparation. La clôture de caisse compare comptage physique et mouvements : tout écart est expliqué ou la journée reste ouverte en anomalie tracée.

Habilitation • Caisse : caissier/R12 ; valider les dépenses : approbateur distinct selon les enveloppes et seuils.

Destinataires • Demandeur sur la décision ; direction sur les écarts majeurs ; consolidation groupe mensuelle si consentie.

## Permissions, cumul et délégations

Les plafonds de caisse et de validation sont datés et affichés ; le cumul ne supprime pas la séparation.

## Validation directe et par email

Validation de dépense selon les canaux configurés au-delà des seuils ; dans les enveloppes courantes, directe tracée.

## Variantes selon la taille

Petite école : caisse unique de l’Owner. Grande école : caisses par site, rapprochements quotidiens, budgets par service.

## Exemple de travail

Clôture du 15/01/2027 : comptage 12 340 MAD, mouvements attendus 12 390 MAD, écart −50 MAD expliqué par un justificatif de frais bancaires joint ; journée clôturée avec l’écart documenté.

## Erreurs, notifications, historique et mobile

Écart de caisse non expliqué bloquant la clôture. Double validation impossible (même résultat rendu). Historique complet. Mobile : cartes, clôture en panneau guidé.

## Contrôles de recette

1. Clôturer avec écart inexpliqué : refus.
2. Valider sa propre dépense : refus de séparation.
3. Dépasser l’enveloppe entre préparation et validation : blocage au restant réel.
4. Rejouer les cinq essais communs.

## Continuer vers

- FIN-06 · Comptabilité et paie

---

# Comptabilité et paie

<!--ID:FIN-06-->
<!--NAV:Pages finance-->

`/school/finance/accounting` · Paie du personnel (écran joint)

Les journaux sont-ils arrêtés par période, et la paie préparée avec la RH puis payée sans doublon ?

## Définition et objectif

Comptabilité de l’école : plan comptable localisé, journaux, écritures issues des pièces confirmées, bilans et états, exports pour l’expert-comptable, arrêtés de période. La paie y est traitée en jointure : variables de la RH (R16), contrôle et paiement par la finance, bulletins et exports déclaratifs selon les habilitations.

## Parcours et présentation

Journaux par période ouverte, écritures avec pièces sources, arrêtés datés ; paie par période avec variables importées de la RH, contrôles d’écarts et bulletins.

Recherche et ordre • Période décroissante, journal.

Informations à afficher • Écriture, compte, débit/crédit, pièce source, période, état ; paie : personne (habilitée), variable, montant, état.

Téléphone • Cartes par écriture et par période de paie.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Écriture | Oui | Compte du plan localisé, montants équilibrés | Déséquilibre refusé avec l’écart |
| Pièce source | Oui | Facture, encaissement, dépense validée | Écriture orpheline refusée |
| Période | Oui | Ouverte pour écrire | Close : écriture refusée, contrepassation par période ouverte |
| Variable de paie | Import RH | Heures, primes, absences datées | Variable sans source RH signalée |
| Arrêté | Décision | Contrôles d’équilibre réussis | Déséquilibre bloquant nommé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Comptabiliser | Écrit la pièce confirmée au journal | Jamais une pièce non confirmée |
| Arrêter la période | Fige les journaux de la période | Déséquilibres levés exigés |
| Exporter pour l’expert-comptable | Fichier du format configuré | Périmètre et période en en-tête |
| Préparer la paie | Rapproche les variables RH | Écarts de présence nommés |
| Valider et payer | Émet les bulletins et le paiement | Validation conjointe au-delà des seuils ; doublon bloqué par référence |

## Règle de décision

Une période arrêtée ne se réécrit jamais : correction par écriture de contrepassation en période ouverte suivante, liée à l’originale. La paie d’une période ne se paie qu’une fois : la même référence de période bloque tout second paiement, y compris après un correctif qui exige une nouvelle période de régularisation.

Habilitation • Comptabiliser et exporter : R12 ; arrêter : visa selon les seuils ; paie nominative : habilitation distincte conjointe RH/finance.

Destinataires • Expert-comptable désigné sur les exports ; salariés sur leurs bulletins ; direction sur les arrêtés.

## Permissions, cumul et délégations

R12 ne saisit pas les variables RH à la place de R16 ; il les contrôle. En petite école, l’Owner cumulant les deux fonctions garde les deux traces distinctes.

## Validation directe et par email

Arrêté de période et paiement de paie : visa selon la configuration (directe ou email) ; comptabilisation courante directe tracée.

## Variantes selon la taille

Petite école : journaux simples arrêtés par l’Owner. Grande école : arrêtés mensuels, exports comptables périodiques vers l’expert-comptable.

## Exemple de travail

Janvier 2027 arrêté le 05/02/2027 : journaux équilibrés, export transmis ; une erreur de 2 000 MAD découverte ensuite est contrepassée en février avec référence à l’écriture de janvier, janvier restant inchangé. Paie de janvier payée une fois (référence PAY-2027-01) ; la tentative de second paiement est bloquée avant tout bulletin doublon.

## Erreurs, notifications, historique et mobile

Écriture déséquilibrée refusée au champ. Période close protégée. Notifications aux salariés sur les bulletins seuls. Historique complet des arrêtés et correctifs. Mobile : états et arrêtés en cartes, saisie comptable complète au desktop.

## Contrôles de recette

1. Écrire en période close : refus, contrepassation proposée en période ouverte.
2. Second paiement de la même période de paie : bloqué par référence.
3. Arrêté avec déséquilibre : refus avec l’écart par journal.
4. Rejouer les cinq essais communs.

## Continuer vers

- FIN-00 · Tableau financier

---

# Annexe — Écrans financiers et points de vue R12

<!--ID:FIN-ANNEXE-->
<!--NAV:Pages finance-->

| Code | Écran | Point de vue Finance |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page FIN-00 ; synthèse financière |
| BP-SCH-013 | Catalogue des services et articles | Articles tarifables des grilles FIN-01 |
| BP-SCH-020 | Tarifs et frais scolaires | Page FIN-01 |
| BP-SCH-021 | Factures scolaires | Page FIN-02 |
| BP-SCH-022 | Paiements et encaissements | Page FIN-03 |
| BP-SCH-023 | Caisses | Page FIN-05 |
| BP-SCH-024 | Dépenses | Page FIN-05 |
| BP-SCH-025 | Budgets | Page FIN-05 |
| BP-SCH-026 | Comptabilité générale | Page FIN-06 |
| BP-SCH-045 | Paie du personnel | Page FIN-06 ; jointure RH/finance, habilitation distincte |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles (R09 à R11 pour le pilotage et la structure, R13 et suivants pour leurs domaines).
