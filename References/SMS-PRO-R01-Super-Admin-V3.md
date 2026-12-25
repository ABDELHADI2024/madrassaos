# Super Admin


R01 · super_admin · Espace plateforme · Version 3 pour examen

Une personne pilote deux interfaces. INT1 suit la relation commerciale et l’argent versé à SMS PRO. INT2 transforme les engagements en services et en accès pour une école identifiée. Le responsable peut passer de l’une à l’autre en gardant le contexte du client.

## Première connexion

1. Vérifier l’identité, le mandat plateforme et les contrôles de connexion exigés. Un rôle Owner, même sur plusieurs écoles, ne donne aucun droit plateforme.
2. Ouvrir /platform. Afficher la période, la devise, les anomalies, les renouvellements et les tickets. Une plateforme vide propose « Créer un prospect » ou « Créer une école » selon les droits.
3. Le sélecteur INT1 / INT2 conserve le client choisi et signale l’école active. Si le client possède plusieurs écoles, faire choisir le code exact. À défaut, ouvrir la liste filtrée, jamais une école au hasard.
4. « Mes rôles » ne présente que les mandats personnels valides. Quitter la plateforme pour agir comme Owner impose une affectation distincte et un changement de contexte journalisé. Retour ou déconnexion ne doit pas réafficher les données de la session précédente.

## Le cas DEMO1 à suivre dans les 27 écrans

1. INT1 · Créer le prospect, préparer l’offre et identifier le payeur. Si le contrat exige une école, créer sa fiche en préparation dans INT2 puis revenir à l’accord par sa référence.
2. INT1 · Faire accepter la version de 12 000 MAD, programmer la période, émettre une facture et imputer 4 000 MAD. Le reste dû est de 8 000 MAD. Après un avoir de 1 000 MAD, le solde est de 7 000 MAD. Ces montants fictifs ne définissent aucun tarif.
3. INT2 · Vérifier l’école, son Owner, les modules inclus et la couverture. Choisir la remise directe ou par email. Donner au titulaire la possibilité de confirmer la prise en charge sans ouvrir les portails des familles.
4. INT2 · Contrôler les prérequis internes puis ouvrir séparément les portails. L’Owner organise les postes, les nominations et les délégations dans son établissement. Le Super Admin ne nomme pas le comptable ou les enseignants à sa place.
5. Support · Retrouver une invitation échouée dans INT2, traiter le ticket dans INT1, réémettre un lien autorisé dans INT2 et confirmer la résolution dans INT1. Le journal réunit les références des opérations sans contenir le lien.

## Trois tailles d’organisation

- Petite école. Le même Owner peut être contact commercial, payeur et responsable opérationnel. Réutiliser son identité et distinguer ses responsabilités. Ne pas imposer un recrutement pour ouvrir la gestion interne.
- Grande école. Le signataire, le payeur, le titulaire et le demandeur du support peuvent être quatre personnes. Avant chaque transmission, afficher le destinataire et la raison de son accès.
- Groupe scolaire. Distinguer le client payeur du groupe et les écoles bénéficiaires. Ne pas compter une facture commune plusieurs fois. Vérifier la couverture école par école. Le rattachement et le consentement au partage restent séparés du contrat commercial.

## Ce que le Super Admin ne peut pas faire

- Consulter les dossiers médicaux, modifier les notes, enregistrer la présence des élèves ou décider une admission au seul titre du mandat plateforme.
- Se connecter en tant que titulaire en utilisant ses secrets. Une intervention autorisée reste attribuée à son auteur réel, limitée à l’objet et à la durée accordés.
- Déléguer son accès global à un Owner, se donner une seconde signature sous un autre rôle, effacer une trace ou valider une opération après le retrait de ses droits.
- Confondre l’ajout d’une offre, la décision d’activer un module et la permission individuelle d’en faire usage.

## Entrée et sortie de fonction


L’attribution du mandat plateforme est une décision réservée à l’autorité de la plateforme. Documenter le titulaire, l’autorité qui décide, les capacités et les dates. Lors du départ, désigner un responsable de reprise, transférer les demandes ouvertes, couper les sessions visées et préserver l’historique. Interdire de retirer le dernier accès d’administration sans solution de relève validée.

## Menus et repères permanents


INT1 • Tableau de bord, Prospects, Accords, Abonnements, Factures, Encaissements, Offres, Support, Paramètres.

INT2 • Établissements, Création, Groupes, Modules, Utilisateurs et accès, Historique, Paramètres. La fiche école réunit Vue d’ensemble, Propriétaire, Ouverture, Modules, Facturation et Support. Les entrées transversales donnent accès aux vues filtrées et aux onglets concernés. Aucun chemin supplémentaire n’est présumé.

Barre supérieure • sélecteur d’interface, contexte, recherche limitée aux droits, notifications, profil et déconnexion. Les indicateurs et les dates précisent leur période. Le taux de départ proposé est le nombre de clients actifs au début perdus sur la période divisé par le nombre actif au début. Si la base est nulle, afficher « Non calculable ».

---

# Droits et décisions


Les capacités ci-dessous sont des règles proposées pour R01. « Selon droit » signifie que le rôle actif doit posséder la permission précise sur l’objet. Aucune case ne donne implicitement accès aux données scolaires individuelles.

## Matrice des opérations

| Objet | Lire | Créer ou modifier | Décider | Supprimer ou retirer | Exporter |
|---|---|---|---|---|---|
| Prospects | Portefeuille | Avant conversion | Convertir | Brouillon isolé | CSV filtré |
| Accords | Versions | Brouillon, avenant | Selon mandat et signature | Résilier avec preuve | Version autorisée |
| Abonnements | Périodes | Nouveau terme | Confirmer la couverture | Suspendre avec motif | Liste filtrée |
| Factures | Pièces SaaS | Avant émission | Émettre, approuver un avoir | Avoir lié après émission | PDF ou CSV |
| Encaissements | Journal | Saisir et rapprocher | Confirmer selon mandat | Contrepasser | Journal filtré |
| Offres | Catalogue | Nouvelle version | Publier | Retirer de la vente | Selon droit |
| Support | Tickets habilités | Réponse et note | Résoudre | Clôturer sans effacer | Métadonnées |
| Écoles | Fiche plateforme | Identité, préparation | Ouvrir ou suspendre | Aucune purge ordinaire | Liste filtrée |
| Owner | Mandat et remise | Désigner ou remplacer | Activer selon politique | Révoquer le mandat visé | Aucun secret |
| Modules | Droits et dépendances | Préparer la sélection | Appliquer si couvert | Désactiver avec contrôle | Comparatif autorisé |
| Paramètres | Valeurs non secrètes | Version proposée | Confirmer la portée | Restaurer par version | Selon droit |
| Journal | Preuves filtrées | Aucune réécriture | Aucune décision | Interdit | Extrait masqué |

## Deux interrupteurs par opération

| Email | Directe | Conséquence |
|---|---|---|
| Oui | Oui | Le décideur choisit un canal. Une seule décision est acceptée. |
| Oui | Non | Le destinataire vérifie son identité puis confirme la version reçue. |
| Non | Oui | La personne habilitée confirme dans SMS PRO sans attendre un email. |
| Non | Non | Refuser la règle si le visa est obligatoire. |

Un clic sur un email ne vaut jamais décision. Montrer l’objet, sa version, la portée et les conséquences. Le valideur choisit Approuver, Refuser avec motif ou Demander un complément. Un nouveau lien remplace l’ancien. Toute modification significative invalide la demande précédente.

Le choix du canal ne change ni le décideur ni la séparation des responsabilités. Si une seconde signature est obligatoire, un opérateur seul conserve le dossier en attente. Un suppléant doit être habilité sur le même périmètre.

## Décision, exécution et notification

1. Enregistrer une référence unique et une version. Contrôler à nouveau les droits au moment de l’action, y compris depuis un lien direct.
2. Après accord, distinguer « Approuvé », « À exécuter » et « Exécuté ». En cas de panne, reprendre la même opération sans dupliquer pièce, compte, mandat ou paiement.
3. L’envoi est suivi séparément. Si la décision réussit et que le message échoue, réessayer la notification uniquement. Si le contenu change, demander un nouveau visa.
4. Journaliser acteur, fonction, établissement, heure, origine, avant et après autorisés, motif, canal, version, décision et résultat. Conserver l’identité de l’auteur même si son mandat prend fin.

## Exemple de délégation limitée au support


Un opérateur habilité doit traiter le ticket de DEMO1 avant vendredi. Le mandat précise l’école, le ticket, les actions de lecture et de réponse, l’heure de fin et le motif. Il exclut le transfert de propriété, l’encaissement et l’export. Le mandat ne crée pas de nouveau rôle permanent.
- Avant validation, vérifier que l’opérateur ne peut rien faire au titre du mandat en attente.
- Après accord, contrôler la réponse au ticket autorisé, puis refuser la fiche de facturation et le ticket d’une autre école.
- À l’échéance ou à la révocation, faire échouer l’envoi d’un brouillon encore ouvert. Conserver les réponses déjà envoyées et réaffecter le travail restant.

---

# Règles de lecture et de recette


Ce dossier décrit uniquement le fonctionnement attendu. Les écrans reprennent les identifiants et chemins du cahier maître. Les exemples, arbitrages de cohérence, exigences d’ergonomie et scénarios précisent la conception proposée. Les essais sont à exécuter lors de la recette du produit.

## Contrat commun aux 27 écrans

- Contexte. Garder le nom et le code visibles. Un retour de fiche retrouve recherche, tri et page. Une recherche réinitialise la pagination. Départager les égalités par référence stable.
- Listes. Filtrer avant de paginer. Préciser le nombre de résultats, permettre Suivant et Précédent. Un export reprend tout le filtre autorisé et affiche le nombre de lignes avant confirmation. Une vue sans export explicite n’en propose aucun.
- État vide. Distinguer première utilisation, filtre sans correspondance, accès refusé et erreur technique. Proposer respectivement l’action autorisée, Réinitialiser, le contact compétent ou Réessayer.
- Formulaires. Afficher les champs requis et les formats près des contrôles. Contrôler à la saisie puis à la confirmation. En cas d’erreur, conserver les données non sensibles, indiquer le premier champ fautif et permettre la correction. Fermer un panneau modifié demande confirmation.
- Accessibilité. Parcours clavier, focus ramené au bouton d’origine, libellés lisibles, états exprimés par texte et pas uniquement par couleur. Sur téléphone, basculer les lignes en cartes et maintenir visibles le retour et l’action principale sans masquer les erreurs.
- Préservation des données. Les champs calculés ou verrouillés sont contrôlés par le système. Un identifiant de facture ou d’école ne se modifie pas en changeant le lien. Une opération sensible nécessite un récapitulatif et un motif lorsque prévu.

## Cinq essais transversaux à rejouer sur chaque écran

1. Depuis une session sans le droit requis, tenter la consultation ou l’action directe. Attendre un refus sans divulgation ni écriture.
2. Changer d’école ou de mandat avec un panneau ouvert. Revenir par le lien précédent. Vérifier le contexte et les permissions avant affichage ou sauvegarde.
3. Tester double clic, panne puis reprise. Vérifier une seule écriture ou, en lecture, une seule liste cohérente.
4. Essayer une liste vide puis un filtre sans résultat, ou une fiche inexistante. Le message doit permettre une reprise et ne pas afficher les données du dossier précédent.
5. Sur téléphone puis au clavier, ouvrir la fiche, provoquer une erreur, la corriger et revenir. Contrôler le focus, les libellés, la trace utile et les destinataires.

## Arbitrages proposés pour R01

- Autoriser la fiche école en préparation avant signature pour éviter une dépendance circulaire entre accord et établissement. Cette fiche ne donne aucun droit opérationnel.
- Permettre zéro module en préparation. Avant ouverture, exiger les modules nécessaires au service convenu. Distinguer les 14 lots d’activation du référentiel et les 56 modules fonctionnels. Ne pas déduire de correspondance automatique.
- Créer les factures et les règlements dans INT1. L’onglet INT2 renvoie à ces pièces. Une facture définitive se corrige par une pièce liée.
- Séparer la décision d’ouvrir l’école, l’activation du titulaire et les accès aux familles. Aucun canal de remise ne peut contourner une approbation obligatoire.
- Les modalités exactes du double contrôle, le délai des liens et la politique de grâce sont à confirmer avant mise en œuvre. Les 24 arbitrages du catalogue global restent suivis séparément.

## Origine et suivi


Référentiel du projet ABDELHADI2024/madrassaos • docs/MADRASSAOS-MASTER-BLUEPRINT.md, sections 03, 05 et 09. Références BP-SA1-001 à 015 et BP-SA2-001 à 012. Les précisions proposées dans R01 sont soumises à l’examen du propriétaire du projet.

Suivi V3 • R01 et 27 écrans livrés pour examen, soit 28 fiches sur 262. Les pages de méthode ne sont pas comptées à nouveau. Aucune validation définitive présumée. Les 26 rôles suivants restent à reprendre.



## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Mission et question en tête de fiche |
| 02 Utilité | Décision attendue et risque évité |
| 03 Acteurs | Matrice R01 et habilitation de chaque écran |
| 04 Prérequis | Mandat valide, contexte et règle de décision |
| 05 Exemple | Cas de travail par écran |
| 06 Petite école | Mission, scénario du titulaire unique |
| 07 Grande école | Mission, séparation des contacts et décideurs |
| 08 Groupe | Mission et consentement INT2-03 |
| 09 Menu | Chemin et rubrique de chaque fiche |
| 10 Pages | 27 références et destinations de sortie |
| 11 Présentation | Organisation de la vue et des panneaux |
| 12 Indicateurs | Pilotage et règles de calcul par domaine |
| 13 Colonnes | Informations à afficher, y compris sur les fiches de détail |
| 14 Recherche | Filtres et ordre propres à chaque écran, pagination commune aux listes |
| 15 Formulaires | Champs, formats et sources. Une vue de consultation ne crée pas de formulaire d’écriture |
| 16 Obligations | Colonne Requis, champs conditionnels et valeurs calculées |
| 17 Boutons | Commande et résultat attendu |
| 18 Panneaux | Ouverture, validation, abandon et gestion de saisie |
| 19 Calculs | Règles de décision et cas chiffrés si montant applicable |
| 20 Permissions | Matrice des opérations, portée et refus |
| 21 Cumul | Changement de mandat et interdiction de double signature |
| 22 Validation | Deux canaux, absence de validation pour une lecture simple |
| 23 Circuit | Chronologie DEMO1 et enchaînements par écran |
| 24 Relations | Passage de la plateforme à l’Owner et au groupe |
| 25 Notifications | Destinataires par écran, envoi et reprise |
| 26 Erreurs | Message par champ et cas de refus ou de reprise |
| 27 Historique | Règles communes et historique INT2-08 |
| 28 Exports | Matrice et contrôles avant export. Aucun export implicite |
| 29 Mobile | Présentation spécifique et essais au clavier |
| 30 Recette | Trois contrôles propres par écran et cinq essais communs |

---

# Tableau de bord SaaS


BP-SA1-001  ·  INT1  /  Pilotage

/platform

Où faut-il intervenir aujourd’hui ?

## Parcours et présentation


Période, devise et portefeuille en haut. Cartes de synthèse, puis deux files distinctes pour les renouvellements et les incidents.

Recherche et ordre • Période, devise, offre / urgences en tête.

Informations à afficher • Période, clients, contrats, revenus, renouvellements.

Téléphone • Cartes empilées, variation et date de mesure visibles.

## Champs et contrôles


Période / intervalle inclusif selon le fuseau de la plateforme. Comparaison avec un intervalle de même longueur.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Du / au | La fin doit suivre ou égaler le début |
| Devise | Oui | Sélection unique par total | Séparer les montants de devises différentes |
| Portefeuille | Non | Client ou école | Vérifier le périmètre |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Actualiser | Conserver les filtres et indiquer la dernière lecture réussie. |
| Filtrer | Appliquer à toutes les cartes. |
| Ouvrir | Transmettre les filtres à la liste. |
| Voir tous | Lever seulement la limite de lignes. |
| Précédent et Suivant | Conserver le tri. |

## Règle de décision


Écoles actives = écoles distinctes actives à la date de fin. Revenus encaissés = paiements confirmés de la période moins remboursements confirmés de la période, par devise. Afficher « Non renseigné » si une source ne répond pas.

Habilitation • Lecture consolidée, export séparé sans pièces.

Destinataires • Interne. Aucun email à la simple consultation.

## Exemple de travail


DEMO1 a une facture de 12 000 MAD et un encaissement de 4 000 MAD. La carte Encaissements indique 4 000, la créance ouverte 8 000.

## Contrôles de recette

1. Cliquer sur les 8 000 ouvre la liste correspondante. Un paiement annulé ne gonfle pas les recettes.
2. Une source indisponible garde son dernier horodatage. Aucune relance automatique ne part sur ce constat.
3. Distinguer les encaissements SaaS des frais payés par les familles.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-008 · Liste des factures SaaS
- BP-SA1-010 · Liste des encaissements SaaS
- BP-SA1-013 · Tickets support
- BP-SA2-001 · Liste des établissements

---

# Liste des prospects


BP-SA1-002  ·  INT1  /  Commercial

/platform/prospects

Quel prospect contacter et qui assure la prochaine relance ?

## Parcours et présentation


Compteurs par étape, recherche, liste avec prochaine action puis tiroir de création.

Recherche et ordre • Nom, ville, origine, étape / relance la plus proche.

Informations à afficher • Organisation, contact, origine, étape, prochaine relance.

Téléphone • Nom, contact et rappel, bouton d’appel si permis.

## Champs et contrôles


Ajouter une source de contact, un responsable et une date de relance. Afficher « Non attribué » si aucun responsable n’est choisi.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom de l'établissement | Oui | 2-120 caractères | « Le nom de l'établissement est requis (2 à 120 caractères) » / « Cet établissement existe déjà » |
| Email du contact principal | Oui | format email | « L'email de contact est invalide » / « Cet email est déjà utilisé par un autre prospect » |
| Téléphone de l'établissement | Non | numéro international avec indicatif | « Le numéro de téléphone est invalide » |
| Ville | Non | 2-80 caractères | « La ville est invalide » |
| Statut du prospect | Calculé | Déduit des décisions et événements | Transition non autorisée |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Créer un prospect | Ouvrir sans écrire. |
| Vérifier | Présenter les correspondances possibles. |
| Enregistrer | Attribuer une référence. |
| Voir la fiche | Conserver la liste. |
| Exporter CSV | Reprendre le filtre, hors notes privées. |

## Règle de décision


Comparer les noms normalisés, l’email et le téléphone. Une adresse partagée par deux campus déclenche une vérification, jamais une fusion automatique.

Habilitation • Création commerciale, export des contacts selon droit.

Destinataires • Responsable commercial lors de l’attribution.

## Exemple de travail


Une école de Casablanca souhaite une démonstration. L’opérateur consigne le contact, la ville et la prochaine relance.

## Contrôles de recette

1. Retrouver le prospect par email après rechargement et dans la file du responsable.
2. Sur homonymie, proposer « Ouvrir le dossier » ou « Créer séparément » avec justification. Aucun compte Owner n’est envoyé.
3. Proposer une correspondance en cas de prospect déjà connu.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-003 · Fiche prospect
- BP-SA1-004 · Liste des accords commerciaux

---

# Fiche prospect


BP-SA1-003  ·  INT1  /  Commercial

/platform/prospects/[id]

Faut-il poursuivre, convertir ou classer cette opportunité ?

## Parcours et présentation


Identité et statut, historique des échanges, prochaine action, accords et lien école.

Recherche et ordre • Journal par date, auteur et type / plus récent en tête.

Informations à afficher • Identité, interlocuteurs, besoins, échanges, offre.

Téléphone • Identité et prochaine action avant la chronologie.

## Champs et contrôles


Notes internes invisibles au client. Lors du classement, demander une raison. Pour une conversion, indiquer l’école existante ou le code proposé.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom établissement | Oui | Input texte · Texte | « Nom d'établissement invalide » |
| Contact | Oui | Input texte · Texte | « Nom du contact invalide » |
| Email | Oui | Input email · Email | « Email invalide » |
| Téléphone | Non | Input téléphone · Téléphone | « Téléphone invalide » |
| Ville | Non | Input texte · Texte | « Ville invalide » |
| Pays | Non | Select · Énuméré | « Code pays invalide » |
| Valeur estimée | Non | Input numérique · Décimal (MAD) | « Valeur estimée invalide » |
| Statut | Calculé | Déduit des décisions et événements | Transition non autorisée |
| Notes | Non | Textarea · Texte | « Notes invalides » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Modifier | Ouvrir la version en cours. |
| Convertir en école | Rechercher un établissement avant INT2. |
| Créer un accord | Transmettre le prospect. |
| Classer | Conserver l’historique. |
| Supprimer | Seulement un brouillon sans dépendance avec confirmation. |

## Règle de décision


Nouveau → Qualifié → Proposition → Converti ou Perdu. La conversion conserve la référence commerciale. L’ouverture et l’invitation se traitent ensuite dans INT2.

Habilitation • Conversion commerciale, droit de création INT2 contrôlé séparément.

Destinataires • Responsable du prospect et opérateur chargé de créer l’école.

## Exemple de travail


Le prospect Atlas possède déjà une école en préparation. Choisir son code pour rattacher le dossier.

## Contrôles de recette

1. Deux clics sur Convertir aboutissent à une seule fiche école. Le retour montre le lien et la date de conversion.
2. Si le code correspond à un autre client, interrompre et laisser le prospect intact. Interdire la suppression d’un accord lié.
3. Convertir sans perdre la chronologie des échanges.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-002 · Liste des prospects
- BP-SA1-004 · Liste des accords commerciaux
- BP-SA2-009 · Créer une école

---

# Liste des accords commerciaux


BP-SA1-004  ·  INT1  /  Commercial

/platform/agreements

Quels accords restent à valider ou à renouveler ?

## Parcours et présentation


Volumes par statut, échéances, liste et création latérale. Séparer accords expirés et échéances proches.

Recherche et ordre • Client, échéance, offre, état / terme croissant.

Informations à afficher • Référence, client, offre, montant, début, fin, état.

Téléphone • Client, fin, montant et état sur une carte.

## Champs et contrôles


Filtrer par client, offre, état et fin de contrat. Sélectionner une école en préparation si l’offre exige un établissement identifié.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Libellé de l'accord | Oui | 2-120 caractères | « Le libellé de l'accord est requis (2 à 120 caractères) » / « Cet accord existe déjà pour cet établissement » |
| Établissement | Oui | référence sélectionnée dans la liste autorisée | Choisir une école identifiée, y compris en préparation |
| Offre commerciale | Oui | référence sélectionnée dans la liste autorisée | « L'offre sélectionnée est indisponible » |
| Date de début | Oui | JJ/MM/AAAA | « La date de début est invalide » / « La date de début ne peut pas être antérieure à aujourd'hui » |
| Date de fin | Non | JJ/MM/AAAA | « La date de fin précède le début » |
| Montant annuel | Oui | MAD, 2 décimales, ≥ 0 | « Montant incompatible avec l'accord » / « Le montant doit être positif » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Créer un accord | Préparer les parties et l’offre. |
| Prévisualiser | Montrer prix et durée. |
| Enregistrer | Produire un brouillon. |
| Ouvrir | Afficher la version. |
| Exporter | Séparer les devises. |

## Règle de décision


Une proposition n’ouvre aucun service. Vérifier le chevauchement des contrats couvrant la même école, le même produit et la même période.

Habilitation • Préparation commerciale, extraction des accords autorisés.

Destinataires • Gestionnaire du contrat à la soumission.

## Exemple de travail


DEMO1 choisit une formule annuelle à 12 000 MAD pour la rentrée. L’accord reste en brouillon avant acceptation.

## Contrôles de recette

1. L’accord est visible dans la liste des brouillons et absent des contrats signés et des encaissements.
2. En cas de chevauchement, proposer la fiche existante ou un avenant. Conserver les champs saisis.
3. Isoler les accords arrivant à expiration sur la période choisie.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-003 · Fiche prospect
- BP-SA1-005 · Fiche accord
- BP-SA1-011 · Catalogue des offres

---

# Fiche accord


BP-SA1-005  ·  INT1  /  Commercial

/platform/agreements/[id]

Quelle version engage le client et la plateforme ?

## Parcours et présentation


Résumé des parties, conditions, pièces, visas, versions et abonnements rattachés.

Recherche et ordre • Versions et pièces par date / version active d’abord.

Informations à afficher • Client, version, services, engagement, signature.

Téléphone • Résumé des différences au-dessus de la confirmation.

## Champs et contrôles


Joindre la preuve d’accord, sa date et le représentant habilité. Pour un avenant, préciser le motif, la date d’effet et les valeurs modifiées.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Libellé de l'accord | Oui | 2-120 caractères | « Le libellé de l'accord est requis » / « Cet accord existe déjà » |
| Statut de l'accord | Calculé | Déduit des décisions et événements | Transition non autorisée |
| Montant annuel (MAD) | Oui | MAD, 2 décimales, ≥ 0 | « Montant incompatible avec l'offre liée » |
| Date de fin | Non | JJ/MM/AAAA | « La date de fin précède le début » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Modifier | Limiter au brouillon. |
| Soumettre | Figer la version. |
| Accepter ou refuser | Vérifier le signataire. |
| Créer un avenant | Copier sans écraser. |
| Résilier | Afficher l’impact. |
| Supprimer | Brouillon isolé uniquement. |

## Règle de décision


Brouillon → Soumis → Accepté → En vigueur → Échu ou Résilié. Un avenant en attente n’altère ni la période signée ni une facture émise.

Habilitation • Visa de contrat, export de la version autorisée.

Destinataires • Signataire désigné et gestionnaire à chaque décision.

## Exemple de travail


Le contrat de DEMO1 est signé à 12 000 MAD. Un ajout de 2 000 MAD est proposé pour la période suivante.

## Contrôles de recette

1. Consulter séparément la version signée et la proposition. Une acceptation crée une nouvelle référence de version.
2. Une réponse sur une version remplacée est refusée. Proposer au signataire le nouveau document et tracer le refus.
3. Conserver la version signée lors d’un avenant.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-004 · Liste des accords commerciaux
- BP-SA1-006 · Liste des abonnements
- BP-SA1-007 · Fiche abonnement

---

# Liste des abonnements


BP-SA1-006  ·  INT1  /  Abonnements

/platform/subscriptions

Quelles écoles ont un droit de service à la date choisie ?

## Parcours et présentation


Filtres établissement, offre, état et renouvellement. Liste puis panneau de création.

Recherche et ordre • École, état, période / renouvellement croissant.

Informations à afficher • Client, formule, fréquence, renouvellement, état.

Téléphone • Formule, date de fin, statut et prochain terme.

## Champs et contrôles


Renseigner l’accord source ou le cadre de l’essai. Afficher la date de fin, le tarif et les conditions héritées avant confirmation.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Établissement | Oui | référence sélectionnée dans la liste autorisée | « Sélectionnez un établissement valide » |
| Offre d'abonnement | Oui | référence sélectionnée dans la liste autorisée | « L'offre sélectionnée est indisponible pour cet établissement » |
| Date de début | Oui | JJ/MM/AAAA | « La date de début est invalide » |
| Date de fin | Non | JJ/MM/AAAA | « La date de fin précède le début » |
| Montant de l'abonnement (MAD) | Oui | MAD, 2 décimales, ≥ 0 | « Montant incompatible avec l'offre » |
| Statut de l'abonnement | Calculé | Déduit des décisions et événements | Transition non autorisée |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Créer | Préremplir depuis l’accord. |
| Enregistrer | Vérifier l’unicité. |
| Annuler | Fermer sans création. |
| Voir | Ouvrir la fiche. |
| Réinitialiser | Retirer les filtres. |
| Exporter | Conserver la date de référence. |

## Règle de décision


Distinguer essai, programmé, actif, suspendu et expiré. Une école peut avoir plusieurs périodes successives. Une même couverture ne doit pas être active deux fois.

Habilitation • Gestion d’abonnement, aucun droit automatique de suspension scolaire.

Destinataires • Gestionnaire d’abonnement avant échéance selon règle.

## Exemple de travail


Une école en essai signe un contrat qui commence à la fin de l’essai. La nouvelle période est programmée.

## Contrôles de recette

1. À la date de bascule, une seule couverture s’applique. L’ancienne période reste consultable.
2. S’il manque un accord ou une autorisation d’essai, préciser le prérequis. Ne pas forcer l’ouverture de l’école.
3. Éviter deux abonnements actifs sur le même contrat et la même période.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-005 · Fiche accord
- BP-SA1-007 · Fiche abonnement
- BP-SA2-007 · Onglet Abonnement et factures

---

# Fiche abonnement


BP-SA1-007  ·  INT1  /  Abonnements

/platform/subscriptions/[id]

Comment renouveler sans interrompre ni doubler le service ?

## Parcours et présentation


Période active, prochain terme, offre, droits inclus, historique et factures.

Recherche et ordre • Périodes par date / prochaine puis en vigueur.

Informations à afficher • Accord, modules inclus, montant, prochaine facture.

Téléphone • Prix ancien et nouveau sur deux lignes.

## Champs et contrôles


Choisir la nouvelle période et la version d’offre. Exiger une date et une justification pour toute interruption anticipée.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Établissement | Oui | référence sélectionnée dans la liste autorisée | « Sélectionnez un établissement valide » |
| Offre d'abonnement | Oui | référence sélectionnée dans la liste autorisée | « L'offre sélectionnée est indisponible pour cet établissement » |
| Date de début | Oui | JJ/MM/AAAA | « La date de début est invalide » |
| Date de fin | Non | JJ/MM/AAAA | « La date de fin précède le début » |
| Montant de l'abonnement (MAD) | Oui | MAD, 2 décimales, ≥ 0 | « Montant incompatible avec l'offre » |
| Statut de l'abonnement | Calculé | Déduit des décisions et événements | Transition non autorisée |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Modifier | Corriger un brouillon. |
| Renouveler | Prévisualiser la période suivante. |
| Confirmer | Créer le nouveau terme. |
| Suspendre ou reprendre | Vérifier les conditions. |
| Supprimer | Brouillon non facturé uniquement. |

## Règle de décision


Une période close reste inchangée. L’extension des droits contractuels est distincte de l’activation des modules par école. Un renouvellement ne lève pas une suspension administrative.

Habilitation • Renouvellement et avenant avec visa si écart tarifaire.

Destinataires • Contact de facturation une fois la décision confirmée.

## Exemple de travail


Un abonnement se termine le 31 août. Le suivant débute le 1er septembre. L’opérateur compare les prix et les modules.

## Contrôles de recette

1. Réessayer la confirmation restitue la période déjà créée, avec une seule demande de facturation.
2. Si le tarif de l’offre change entre aperçu et décision, redemander confirmation sur la nouvelle version.
3. Prévisualiser les changements à la prochaine échéance.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-006 · Liste des abonnements
- BP-SA1-008 · Liste des factures SaaS
- BP-SA2-006 · Onglet Modules

---

# Liste des factures SaaS


BP-SA1-008  ·  INT1  /  Facturation SaaS

/platform/invoices

Que doit payer le client de la plateforme ?

## Parcours et présentation


Échéances, impayés, montant restant par devise, liste, aperçu de facture.

Recherche et ordre • Client, échéance, devise, statut / retard décroissant.

Informations à afficher • Numéro, client, date, échéance, total, solde.

Téléphone • N° de pièce, solde et échéance prioritaires.

## Champs et contrôles


Lignes avec prestation, période, quantité, prix unitaire, remise et taxe applicable selon le paramétrage retenu. Déterminer l’échéance à partir de l’accord.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Référence de la facture | Lecture | FACT-AAAA-NNNN | Valeur fournie par le système |
| Établissement facturé | Oui | référence sélectionnée dans la liste autorisée | « Sélectionnez un établissement valide » |
| Abonnement lié | Oui | référence sélectionnée dans la liste autorisée | « L'abonnement n'appartient pas à cet établissement » |
| Date d'émission | Oui | JJ/MM/AAAA | « La date d'émission est invalide » |
| Date d'échéance | Oui | JJ/MM/AAAA | « La date d'échéance précède l'émission » |
| Montant HT | Oui | MAD, 2 décimales, ≥ 0 | « Montant incompatible avec l'abonnement » |
| Statut de la facture | Calculé | Déduit des décisions et événements | Transition non autorisée |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Créer | Reprendre l’abonnement. |
| Calculer | Détailler les lignes. |
| Enregistrer | Conserver le brouillon. |
| Émettre | Figer la pièce. |
| Voir | Ouvrir la facture. |
| Exporter | Restituer les totaux filtrés. |

## Règle de décision


Total par ligne = quantité × prix unitaire − remise + taxe calculée. Somme des lignes arrondies à la précision de la devise. Une période déjà facturée appelle une correction liée.

Habilitation • Émission SaaS et export distincts.

Destinataires • Contact de facturation à l’émission si diffusion demandée.

## Exemple de travail


Un contrat annuel de DEMO1 prévoit 12 000 MAD au total. L’opérateur émet une facture pour cette période.

## Contrôles de recette

1. La référence apparaît une seule fois dans INT1 et dans l’onglet facturation de DEMO1. Aucune facture famille n’est produite.
2. Si l’échéance précède l’émission ou si l’abonnement relève d’une autre école, empêcher l’émission.
3. Montrer séparément factures émises, échues et annulées.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-007 · Fiche abonnement
- BP-SA1-009 · Fiche facture SaaS
- BP-SA2-007 · Onglet Abonnement et factures

---

# Fiche facture SaaS


BP-SA1-009  ·  INT1  /  Facturation SaaS

/platform/invoices/[id]

Quel est le montant encore exigible ?

## Parcours et présentation


Entête, lignes, paiements imputés, avoirs, versions PDF et historique.

Recherche et ordre • Lignes puis imputations par date / plus récente d’abord.

Informations à afficher • Lignes, quantité, tarif, taxes, avoirs, paiements.

Téléphone • Solde et PDF en premier, confirmation du montant en bas.

## Champs et contrôles


Les données émises sont figées. Le panneau de règlement reprend le solde et demande montant, mode, date et référence.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Référence de la facture | Lecture | FACT-AAAA-NNNN | Pièce figée après émission |
| Établissement facturé | Lecture | référence sélectionnée dans la liste autorisée | Pièce figée après émission |
| Abonnement lié | Lecture | référence sélectionnée dans la liste autorisée | Pièce figée après émission |
| Date d'émission | Lecture | JJ/MM/AAAA | Pièce figée après émission |
| Date d'échéance | Lecture | JJ/MM/AAAA | Pièce figée après émission |
| Montant HT (MAD) | Lecture | MAD, 2 décimales, ≥ 0 | Pièce figée après émission |
| Statut de la facture | Lecture | Déduit des décisions et événements | Pièce figée après émission |
| Montant déjà payé | Lecture | MAD, 2 décimales, ≥ 0 | Valeur fournie par le système |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| PDF | Restituer la version émise. |
| Enregistrer paiement | Ouvrir le règlement prérempli. |
| Créer un avoir | Demander motif et lignes. |
| Envoyer | Vérifier le destinataire et la version. |

## Règle de décision


Solde = total émis − avoirs validés − encaissements nets imputés. Distinguer état de règlement et retard. Un remboursement ne doit pas corriger deux fois le même montant.

Habilitation • PDF autorisé, correction par avoir, paiement soumis à droit séparé.

Destinataires • Contact facturation sur envoi explicite ou avoir validé.

## Exemple de travail


12 000 MAD émis, 4 000 MAD reçus puis 1 000 MAD d’avoir. Le solde est de 7 000 MAD.

## Contrôles de recette

1. Un versement de 7 000 clôture la créance. Le PDF d’origine et l’avoir restent consultables.
2. Un trop-perçu ne devient pas un solde négatif silencieux. Bloquer l’imputation excédentaire et demander un traitement séparé.
3. Rapprocher le solde du détail des lignes après correction.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-008 · Liste des factures SaaS
- BP-SA1-010 · Liste des encaissements SaaS
- BP-SA2-007 · Onglet Abonnement et factures

---

# Liste des encaissements SaaS


BP-SA1-010  ·  INT1  /  Encaissements

/platform/payments

Comment rapprocher un versement de sa facture ?

## Parcours et présentation


Journal, filtres de date et de moyen, état de rapprochement et fiche de saisie.

Recherche et ordre • Date, référence, école, moyen / récent en tête.

Informations à afficher • Référence, client, moyen, date, montant, imputation.

Téléphone • Montant et référence visibles avant la confirmation.

## Champs et contrôles


Afficher le payeur, la devise, le solde avant et après, l’origine du versement et la référence externe. Exiger un motif pour toute contre-opération.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Référence de l'encaissement | Lecture | préfixe PAY + séquence | Valeur fournie par le système |
| Établissement payeur | Oui | référence sélectionnée dans la liste autorisée | « Sélectionnez un établissement valide » |
| Facture concernée | Si imputation | référence sélectionnée dans la liste autorisée | « La facture n'appartient pas à cet établissement ou est déjà soldée » |
| Date de l'encaissement | Oui | JJ/MM/AAAA | « La date de l'encaissement est invalide » |
| Montant encaissé | Oui | MAD, 2 décimales, > 0 | « Le montant dépasse le reste dû de la facture » / « Le montant doit être positif » |
| Mode de paiement | Oui | liste · Virement, Chèque, Espèces, Carte bancaire, Prélèvement | « Le mode de paiement sélectionné n'est pas valide » |
| Statut de l'encaissement | Calculé | Déduit des décisions et événements | Transition non autorisée |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Enregistrer un paiement | Choisir la facture. |
| Confirmer | Enregistrer et imputer ensemble. |
| Annuler la saisie | Aucun mouvement. |
| Contrepasser | Créer une écriture inverse autorisée. |
| Voir facture | Ouvrir le détail. |
| Exporter | Totaux par moyen. |

## Règle de décision


Un versement en attente ne réduit pas la créance. Rapprocher par organisme, moyen et référence. Une confirmation reçue deux fois conserve le même identifiant.

Habilitation • Encaissement ou contrepassation selon habilitation, journal exportable.

Destinataires • Payeur après confirmation et opérateur de rapprochement en cas d’écart.

## Exemple de travail


Un virement de 4 000 MAD est importé alors que l’opérateur vient de le saisir manuellement.

## Contrôles de recette

1. La recherche propose le mouvement existant. Un seul reçu est produit. Les indicateurs et le solde concordent.
2. Si le payeur et l’école facturée diffèrent, exiger la justification du tiers payeur ou laisser en rapprochement.
3. Empêcher la réutilisation d’une référence déjà rapprochée.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-009 · Fiche facture SaaS
- BP-SA1-001 · Tableau de bord SaaS

---

# Catalogue des offres


BP-SA1-011  ·  INT1  /  Offres

/platform/plans

Quelles formules peut-on proposer aux nouveaux clients ?

## Parcours et présentation


Catalogue filtré par catégorie, disponibilité, modules et devise. Afficher les contrats liés par formule.

Recherche et ordre • Catégorie, état, devise / nom croissant.

Informations à afficher • Offre, cible, modules, prix, devise, validité.

Téléphone • Cartes par offre avec statut et tarif.

## Champs et contrôles


Le code identifie l’offre. Rendre visible l’écart entre les options incluses et les options payantes. Prévoir une date de commercialisation.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Code de l'offre | Oui | 3-20 caractères alphanumériques | « Ce code d'offre existe déjà » / « Le code doit contenir 3 à 20 caractères alphanumériques » |
| Libellé de l'offre | Oui | 2-120 caractères | « Le libellé de l'offre est requis » |
| Montant annuel (MAD) | Oui | MAD, 2 décimales, ≥ 0 | « Montant incompatible avec la catégorie de l'offre » |
| Catégorie de l'offre | Oui | liste · Découverte, Standard, Premium, Entreprise | « La catégorie sélectionnée n'est pas valide » |
| Modules inclus | À la publication | sélection multiple | « Sélectionnez au moins un module » |
| Offre active | Oui | Oui ou non | Choisir explicitement le statut de commercialisation |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Nouvelle offre | Créer un brouillon. |
| Enregistrer | Contrôler le code. |
| Voir | Ouvrir la version. |
| Activer | Rendre sélectionnable. |
| Désactiver | Retirer des ventes futures après aperçu. |

## Règle de décision


Une désactivation commerciale ne coupe aucun module déjà couvert par un contrat. Les anciennes versions gardent leur identité.

Habilitation • Catalogue, activation sensible, aucune migration automatique.

Destinataires • Équipe commerciale à la publication.

## Exemple de travail


La formule Essentiel est remplacée par Essentiel Plus. Deux clients sont encore sous l’ancienne formule.

## Contrôles de recette

1. Un nouveau devis propose uniquement les offres commercialisables. Les deux anciens contrats conservent leurs conditions.
2. En cas de code déjà pris, proposer d’ouvrir l’offre existante ou de choisir un autre code.
3. Retirer une offre à la vente sans casser les contrats existants.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-012 · Fiche offre
- BP-SA1-004 · Liste des accords commerciaux

---

# Fiche offre


BP-SA1-012  ·  INT1  /  Offres

/platform/plans/[id]

Quel sera l’impact d’un nouveau prix ou d’une option retirée ?

## Parcours et présentation


Version publiée à gauche, proposition à droite, liste des contrats concernés en dessous.

Recherche et ordre • Version, date, engagement / prochaine version en tête.

Informations à afficher • Nom, version, fréquence, limites, options, tarif.

Téléphone • Résumé des écarts de prix et options.

## Champs et contrôles


Préciser le début d’effet, les prestations, les plafonds et la fréquence. Une nouvelle version doit conserver la référence du produit.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Code de l'offre | Oui | 3-20 caractères alphanumériques | « Ce code d'offre existe déjà » / « Le code doit contenir 3 à 20 caractères alphanumériques » |
| Libellé de l'offre | Oui | 2-120 caractères | « Le libellé de l'offre est requis » |
| Montant annuel (MAD) | Oui | MAD, 2 décimales, ≥ 0 | « Montant incompatible avec la catégorie de l'offre » |
| Catégorie de l'offre | Oui | liste · Découverte, Standard, Premium, Entreprise | « La catégorie sélectionnée n'est pas valide » |
| Modules inclus | À la publication | sélection multiple | « Sélectionnez au moins un module » |
| Offre active | Oui | Oui ou non | Choisir explicitement le statut de commercialisation |
| Description de l'offre | Non | 0-500 caractères | « La description dépasse 500 caractères » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Modifier | Préparer un brouillon de version. |
| Comparer | Isoler les ajouts et retraits. |
| Activer | Publier à la date annoncée. |
| Désactiver | Confirmer la portée. |
| Voir contrats | Reprendre le filtre de version. |

## Règle de décision


Un changement d’offre ne réécrit pas les prix signés. Une migration d’abonnements requiert un accord et une date propres.

Habilitation • Versionnement de l’offre, comparaison imprimable.

Destinataires • Gestionnaires des contrats touchés en cas de migration proposée.

## Exemple de travail


Le tarif passe de 12 000 à 14 000 MAD pour les futurs contrats. DEMO1 conserve ses 12 000 jusqu’au renouvellement convenu.

## Contrôles de recette

1. Comparer l’ancien abonnement et une nouvelle proposition le même jour. Vérifier les deux montants distincts.
2. Si une option obligatoire manque, signaler la dépendance et préserver la dernière version publiée.
3. Vérifier le prix proposé sur un client fictif avant publication.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-011 · Catalogue des offres
- BP-SA1-005 · Fiche accord
- BP-SA1-007 · Fiche abonnement

---

# Tickets support


BP-SA1-013  ·  INT1  /  Support

/platform/support

Quelle demande doit être traitée en premier et par qui ?

## Parcours et présentation


Files non attribuées, urgentes, en attente de réponse et résolues. Afficher priorité, dernier échange et responsable.

Recherche et ordre • Urgence, école, agent, état / urgence puis ancienneté.

Informations à afficher • Référence, client, urgence, responsable, délai, statut.

Téléphone • Priorité et responsable avant aperçu de l’objet.

## Champs et contrôles


Objet synthétique, école, catégorie, urgence, impact et coordonnées professionnelles. Demander le minimum de données utiles.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Établissement émetteur | Oui | référence sélectionnée dans la liste autorisée | « Sélectionnez un établissement valide » |
| Objet du ticket | Oui | 4-160 caractères | « L'objet du ticket est requis (4 à 160 caractères) » |
| Description du problème | Oui | 10-4000 caractères | « La description est requise (10 à 4000 caractères) » |
| Priorité | Oui | liste · Basse, Normale, Haute, Urgente | « La priorité sélectionnée n'est pas valide » |
| Catégorie du ticket | Oui | liste · Question, Incident, Demande d'évolution, Facturation, Autre | « La catégorie sélectionnée n'est pas valide » |
| Statut du ticket | Calculé | Déduit des décisions et événements | Transition non autorisée |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Ouvrir | Lire le fil. |
| Prendre en charge | Réserver le ticket au répondant. |
| Réaffecter | Indiquer la raison. |
| Filtrer | Isoler les attentes client. |
| Exporter | Exclure pièces et texte confidentiel. |

## Règle de décision


L’ordre privilégie l’urgence puis l’ancienneté dans la même priorité. Un ticket ne donne jamais un accès général aux dossiers scolaires.

Habilitation • Support, extraction limitée aux métadonnées autorisées.

Destinataires • Agent assigné lors de la prise en charge, demandeur après réponse.

## Exemple de travail


L’Owner signale une invitation non reçue. L’opérateur vérifie le statut, sans lire de mot de passe.

## Contrôles de recette

1. Le ticket figure dans la file du responsable et dans l’historique de la bonne école.
2. Deux agents prennent le ticket ensemble. Le second voit le premier titulaire et doit demander une réaffectation.
3. Affecter les tickets non attribués sans changer leur date initiale.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-014 · Fiche ticket
- BP-SA2-008 · Onglet Support et historique

---

# Fiche ticket


BP-SA1-014  ·  INT1  /  Support

/platform/support/[id]

Comment résoudre l’incident et informer le client sans exposer les notes internes ?

## Parcours et présentation


Chronologie avec réponses client et notes privées visuellement séparées. Panneau d’impact et de résolution.

Recherche et ordre • Auteur, visibilité, période / dernier échange visible.

Informations à afficher • Objet, historique, pièces, autorisation, solution.

Téléphone • Séparer clairement « Note interne » et « Réponse au client ».

## Champs et contrôles


Le texte de réponse est distinct de la note technique. Préciser le destinataire, la preuve de résolution et la durée d’un éventuel accès autorisé.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Référence du ticket | Lecture | préfixe SUP + séquence | Valeur fournie par le système |
| Établissement émetteur | Oui | référence sélectionnée dans la liste autorisée | « Sélectionnez un établissement valide » |
| Objet du ticket | Oui | 4-160 caractères | « L'objet du ticket est requis (4 à 160 caractères) » |
| Description du problème | Oui | 10-4000 caractères | « La description est requise (10 à 4000 caractères) » |
| Priorité | Oui | liste · Basse, Normale, Haute, Urgente | « La priorité sélectionnée n'est pas valide » |
| Catégorie du ticket | Oui | liste · Question, Incident, Demande d'évolution, Facturation, Autre | « La catégorie sélectionnée n'est pas valide » |
| Statut du ticket | Calculé | Déduit des décisions et événements | Transition non autorisée |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Mettre à jour | Conserver l’historique. |
| Envoyer la réponse | Prévisualiser le contenu visible. |
| Marquer résolu | Retirer l’accès temporaire. |
| Rouvrir | Rattacher le nouvel incident au précédent. |

## Règle de décision


Ouvert → En traitement → Attente du client → Résolu → Clos. L’accès temporaire prend fin dès résolution ou à échéance. La réouverture n’accorde aucun nouveau mandat.

Habilitation • Réponse publique et note interne séparées, aucun export intégral par défaut.

Destinataires • Demandeur pour réponse publique, agent pour note interne.

## Exemple de travail


Après correction du contact, un nouveau lien est envoyé depuis INT2. Le ticket contient la référence de l’envoi, jamais son secret.

## Contrôles de recette

1. L’Owner reçoit uniquement la réponse publique. La note interne est absente de son fil et de ses pièces.
2. Si la livraison échoue, garder le message en échec, proposer une relance ciblée et éviter une fausse confirmation.
3. Fermer l’accès temporaire au support à la fin de l’intervention.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-013 · Tickets support
- BP-SA2-004 · Onglet Propriétaire et accès
- BP-SA2-008 · Onglet Support et historique

---

# Paramètres plateforme


BP-SA1-015  ·  INT1  /  Paramètres

/platform/settings

Quelles valeurs la plateforme propose-t-elle aux nouvelles écoles ?

## Parcours et présentation


Rubriques identité, langue, devise, notifications, accès et validation. Comparaison avant et après en bas de page.

Recherche et ordre • Rubrique et portée / changements non enregistrés en premier.

Informations à afficher • Paramètre, périmètre, valeur, auteur, date.

Téléphone • Résumé des impacts et liste des valeurs modifiées avant confirmation.

## Champs et contrôles


Par opération, définir si un accord est requis, les deux canaux disponibles, le décideur et le suppléant. Séparer valeurs initiales et règles imposées.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom de la plateforme | Oui | 2-120 caractères | « Le nom de la plateforme est requis » |
| Email de contact plateforme | Oui | format email | « L'email de contact est invalide » |
| Téléphone de contact plateforme | Non | format E.164 | « Le numéro de téléphone est invalide » |
| Locale par défaut | Oui | liste · fr, ar, en | « La locale sélectionnée n'est pas disponible » |
| Devise par défaut | Oui | liste · MAD, EUR, USD | « La devise sélectionnée n'est pas valide » |
| Modules activés par défaut | Non | sélection multiple | Vérifier la cohérence de la sélection |
| Durée d'essai (jours) | Si email | 1 à 90 jours, 7 proposés, à confirmer | « La durée d'essai doit être comprise entre 0 et 365 jours » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Prévisualiser | Lister les écoles touchées. |
| Enregistrer | Valider le périmètre et la version. |
| Annuler | Conserver la configuration en vigueur. |
| Restaurer | Préparer une nouvelle version à partir d’une ancienne. |

## Règle de décision


Une valeur par défaut s’applique aux nouvelles configurations. Toute propagation à des écoles ouvertes exige une sélection explicite. Une validation obligatoire conserve au moins un canal.

Habilitation • Configuration globale réservée, aucune valeur secrète exportée.

Destinataires • Responsables concernés si leur politique change.

## Exemple de travail


Le Super Admin active le choix direct ou email pour les nouvelles invitations. Une école existante garde sa règle locale autorisée.

## Contrôles de recette

1. Créer un brouillon école, vérifier ses valeurs, puis confirmer que l’école témoin n’a pas changé.
2. Refuser de désactiver les deux canaux si l’accord est obligatoire. Afficher l’opération concernée et conserver la configuration précédente.
3. Confirmer l’impact avant d’appliquer une règle globale.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-011 · Catalogue des offres
- BP-SA2-009 · Créer une école
- BP-SA2-011 · Invitation propriétaire

---

# Liste des établissements


BP-SA2-001  ·  INT2  /  Établissements

/platform/schools

Quelle école nécessite une intervention et sur quel point ?

## Parcours et présentation


Barre de recherche, filtres indépendants puis liste. Badges distincts pour l’école, le propriétaire, l’ouverture des portails et le contrat.

Recherche et ordre • Code, groupe, statut, ville / nom puis code.

Informations à afficher • Code, établissement, ville, Owner, état, offre.

Téléphone • Nom, code et statuts dépliables.

## Champs et contrôles


Combiner ville, groupe et états. Les filtres actifs sont visibles et supprimables un par un. Le code distingue les homonymes.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Recherche (nom, code, ville) | Non | 2-120 caractères | « La recherche doit contenir entre 2 et 120 caractères » |
| Statut établissement | Non | Liste filtrée par état | « Ce statut n'est pas valide » |
| Statut invitation propriétaire | Non | Liste filtrée par état | « Ce statut d'invitation n'est pas valide » |
| Statut ouverture | Non | Liste filtrée par état | « Ce statut d'ouverture n'est pas valide » |
| Statut abonnement | Non | Liste filtrée par état | « Ce statut d'abonnement n'est pas valide » |
| Groupe | Non | référence sélectionnée dans la liste autorisée | « Ce groupe n'existe pas » |
| Ville | Non | 2-80 caractères | « La ville est invalide » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Créer une école | Choisir le formulaire court ou guidé. |
| Ouvrir | Transmettre l’identifiant de l’école. |
| Exporter CSV | Contrôler le périmètre. |
| Réinitialiser | Revenir à toutes les écoles autorisées. |

## Règle de décision


Une école active peut avoir ses portails fermés et une invitation en attente. Les statuts doivent rester séparés. La liste ne révèle aucune donnée d’élève.

Habilitation • Lecture du périmètre plateforme, export écoles sans élèves.

Destinataires • Aucun message à la recherche.

## Exemple de travail


Deux écoles nommées Atlas existent dans deux villes. Rechercher par code puis limiter aux invitations expirées.

## Contrôles de recette

1. Ouvrir la bonne fiche, revenir à la même ligne avec les filtres conservés et vérifier le nombre exporté.
2. Si aucun résultat, distinguer « Aucune école créée » de « Aucun résultat pour ces filtres ». Proposer l’action utile.
3. Rendre le motif obligatoire en cas de suspension.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-002 · Fiche établissement
- BP-SA2-009 · Créer une école
- BP-SA2-010 · Assistant création école

---

# Fiche établissement


BP-SA2-002  ·  INT2  /  Établissements

/platform/schools/[id]

Peut-on suspendre ou rétablir l’école sans perdre son historique ?

## Parcours et présentation


Bandeau permanent avec nom, code, statut et actions sensibles. Six onglets partagent le même identifiant d’école.

Recherche et ordre • Onglets et chronologie / dernier changement d’état.

Informations à afficher • Identité, contrat, contacts, accès, ouverture.

Téléphone • Bandeau école fixe, action sensible dans un panneau dédié.

## Champs et contrôles


Motif obligatoire, portée, date d’effet, conséquences sur les sessions et confirmation explicite. Présenter les obstacles à la reprise.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Motif de suspension | Selon action | 10-2000 caractères | « Le motif de suspension est requis (10 à 2000 caractères) » |
| Motif de réactivation | Selon action | 10-2000 caractères | « Le motif de réactivation est requis (10 à 2000 caractères) » |
| Confirmation de suspension | Selon action | case à cocher | « Vous devez confirmer la suspension de l'établissement » |
| Confirmation de réactivation | Selon action | case à cocher | « Vous devez confirmer la réactivation de l'établissement » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Suspendre | Afficher l’impact puis demander le visa applicable. |
| Réactiver | Revérifier contrat, décision et accès. |
| Annuler | Fermer sans écriture. |
| Historique | Ouvrir la preuve. |

## Règle de décision


La suspension coupe les opérations et les accès visés sans supprimer le dossier. La reprise restaure uniquement les droits encore valides. Un paiement ne lève pas une suspension administrative.

Habilitation • Suspension et reprise sous autorisation spécifique.

Destinataires • Owner et support à la suspension ou reprise effective.

## Exemple de travail


DEMO1 est suspendue alors qu’une invitation et un mandat temporaire sont en cours.

## Contrôles de recette

1. L’ancien lien ne permet plus l’ouverture. Une session déjà ouverte ne peut plus écrire. Après reprise, le mandat expiré reste retiré.
2. Si le statut a changé depuis la consultation, présenter le nouvel état et faire confirmer de nouveau. Ne pas notifier deux fois.
3. Vérifier la cohérence des onglets sur une seule école.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-001 · Liste des établissements
- BP-SA2-003 · Onglet Vue d'ensemble
- BP-SA2-004 · Onglet Propriétaire et accès
- BP-SA2-005 · Onglet Préparation et ouverture
- BP-SA2-006 · Onglet Modules
- BP-SA2-007 · Onglet Abonnement et factures
- BP-SA2-008 · Onglet Support et historique

---

# Onglet Vue d'ensemble


BP-SA2-003  ·  INT2  /  Vue d’ensemble

/platform/schools/[id]?tab=overview

Quelle entité est administrée et à quel groupe peut-elle transmettre ses données ?

## Parcours et présentation


Identité officielle, coordonnées, sites, Owner et éventuel rattachement. Aperçu de ce que le groupe recevra.

Recherche et ordre • Identité, sites, groupe / établissements liés par nom.

Informations à afficher • Statut, modules, prochaine échéance, alertes.

Téléphone • Portée partagée lisible avant consentement.

## Champs et contrôles


Séparer raison sociale et nom affiché. Le code reste stable après création. Pour un groupe, préciser les domaines, la durée et la personne qui consent.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom officiel de l'établissement | Oui | 2-120 caractères | « Le nom officiel de l'établissement est requis (2 à 120 caractères) » |
| Nom commercial | Non | 2-120 caractères | « Le nom commercial est invalide » |
| Code établissement | Oui | Majuscules, chiffres, tirets, 3-20 | Code unique de 3 à 20 caractères, tirets autorisés |
| Adresse courte | Oui | minuscules, chiffres, tirets, 3-60 | « Cette adresse courte est déjà utilisée » / « Le slug doit contenir 3 à 60 caractères alphanumériques et tirets » |
| Ville | Non | 2-80 caractères | « La ville est invalide » |
| Adresse | Non | 0-200 caractères | « L'adresse est invalide » |
| Email de contact | Non | format email | « L'email de contact est invalide » |
| Téléphone | Non | format E.164 | « Le numéro de téléphone est invalide » |
| Rattachement au groupe | Non | référence sélectionnée dans la liste autorisée | « Ce groupe n'existe pas » / « L'établissement est déjà rattaché à ce groupe » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Enregistrer | Montrer les champs modifiés. |
| Rattacher au groupe | Créer une proposition. |
| Retirer la proposition | Invalider l’ancien lien. |
| Consulter l’accord | Afficher sa portée. |

## Règle de décision


L’école reste indépendante jusqu’au consentement prévu. Le groupe ne reçoit que les données agrégées prévues par le mandat. Retrait et modification donnent lieu à une nouvelle trace.

Habilitation • Identité modifiable, mandat du groupe distinct.

Destinataires • Owner et propriétaire du groupe pour acceptation ou refus.

## Exemple de travail


Le groupe souhaite les effectifs et les finances. L’Owner accepte uniquement les effectifs. Faire confirmer cette nouvelle portée.

## Contrôles de recette

1. Une fois l’accord finalisé, les effectifs apparaissent dans le groupe. Aucun compte local ni donnée financière ne doit être ajouté.
2. Si l’Owner refuse, conserver la réponse et laisser l’école indépendante. Un changement de nom ne recrée pas l’école.
3. Accéder à la cause de chaque blocage.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-002 · Fiche établissement
- BP-SA2-004 · Onglet Propriétaire et accès
- BP-SA2-008 · Onglet Support et historique

---

# Onglet Propriétaire et accès


BP-SA2-004  ·  INT2  /  Propriétaire et accès

/platform/schools/[id]?tab=owner

Qui représente l’établissement et comment lui remettre l’accès ?

## Parcours et présentation


Titulaire en vigueur, candidat, état de l’identité, historique des remises et bloc des actions sensibles.

Recherche et ordre • Titulaire, invitation, échéance / opération récente.

Informations à afficher • Titulaire, contact vérifié, mode, dates, état.

Téléphone • Distinguer titulaire en place et bénéficiaire proposé.

## Champs et contrôles


Afficher l’identité vérifiée, le mode de remise, l’état et l’échéance. Pour remplacer le titulaire, exiger la décision, la preuve et la date de prise d’effet.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Email du propriétaire | Si email | format email | Vérifier le destinataire avant envoi |
| Nom du propriétaire | Oui | 2-120 caractères | « Le nom du propriétaire est requis (2 à 120 caractères) » |
| Statut de l'invitation | Calculé | Déduit des décisions et événements | Transition non autorisée |
| Date d'expiration de l'invitation | Lecture | JJ/MM/AAAA | Valeur fournie par le système |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Préparer | Rechercher le compte existant. |
| Activer directement | Contrôler le mandat puis rattacher l’identité vérifiée. |
| Envoyer ou renvoyer | Produire un lien personnel. |
| Révoquer | Annuler l’invitation visée. |
| Transférer | Confirmer les deux titulaires. |

## Règle de décision


Une invitation en attente n’attribue pas la propriété. Au transfert, activer le nouveau mandat et retirer l’ancien en une seule opération. Préserver les autres fonctions autorisées.

Habilitation • Attribution sensible, jamais d’export de lien ou de secret.

Destinataires • Nouveau titulaire et sortant selon la décision du transfert.

## Exemple de travail


Ahmed possède déjà un compte Enseignant. Il devient propriétaire d’une autre école. Son compte existant reçoit uniquement le mandat de la nouvelle école.

## Contrôles de recette

1. Un compte unique présente les deux contextes. Les élèves de la première école restent invisibles dans la seconde.
2. Si le nouveau titulaire ne confirme pas à temps, l’ancien reste en place. Révoquer une invitation ne supprime aucun compte.
3. Prévoir le transfert du titulaire sans abandonner une école sans responsable.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-011 · Invitation propriétaire
- BP-SA2-005 · Onglet Préparation et ouverture
- BP-SA2-008 · Onglet Support et historique

---

# Onglet Préparation et ouverture


BP-SA2-005  ·  INT2  /  Préparation et ouverture

/platform/schools/[id]?tab=opening

Que manque-t-il avant l’accès du personnel puis des familles ?

## Parcours et présentation


Deux listes de contrôle distinctes. Pour chaque ligne, afficher l’état, le responsable, la preuve datée et le lien de correction.

Recherche et ordre • Étape, responsable, blocage / obligations non satisfaites en premier.

Informations à afficher • Prérequis, responsable, preuve, résultat, blocage.

Téléphone • Deux boutons séparés pour personnel et familles.

## Champs et contrôles


Contrôles internes proposés • identité, Owner habilité, couverture commerciale ou essai et modules cohérents. Côté familles • année ouverte, liens familiaux contrôlés, portails activés et personnes concernées.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Contrôle | Oui | État et responsable | Prérequis non satisfait |
| Preuve | Selon règle | Référence datée | Pièce manquante ou périmée |
| Complément | Si retour | Texte et échéance | Préciser ce qui doit être corrigé |
| Population | Si portails | Classes et types de liens | Lien familial non vérifié |
| Confirmation | Oui | Résumé des accès ouverts | Confirmer le périmètre |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Demander un complément | Sélectionner les points et leur destinataire. |
| Recontrôler | Lire les justificatifs. |
| Approuver et activer | Ouvrir la gestion interne. |
| Ouvrir aux familles | Confirmer la population et les portails séparément. |

## Règle de décision


Préparation → Complément éventuel → Prête → Ouverte en interne → Portails ouverts selon habilitations. La confirmation de prise en charge de l’Owner et le visa de plateforme sont distincts.

Habilitation • Ouverture interne et ouverture des portails autorisées séparément.

Destinataires • Owner pour les compléments et décisions, familles seulement à la remise de leurs accès.

## Exemple de travail


L’école est prête mais deux élèves n’ont aucun parent vérifié. Demander le complément. Si la politique permet un lot partiel, n’activer que les liens validés.

## Contrôles de recette

1. Le personnel habilité peut préparer l’année avant l’accès familial. Le parent sans lien reste refusé même avec une adresse directe.
2. Si le contrat ou un module nécessaire change pendant la confirmation, annuler l’ouverture et indiquer le contrôle à reprendre.
3. Interdire l’ouverture tant qu’un contrôle obligatoire échoue.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-003 · Onglet Vue d'ensemble
- BP-SA2-004 · Onglet Propriétaire et accès
- BP-SA2-006 · Onglet Modules
- BP-SA2-007 · Onglet Abonnement et factures
- BP-SA2-008 · Onglet Support et historique

---

# Onglet Modules


BP-SA2-006  ·  INT2  /  Modules de l’école

/platform/schools/[id]?tab=modules

Que pourra utiliser cette école après la modification ?

## Parcours et présentation


Liste par domaine avec trois valeurs distinctes pour le droit contractuel, la sélection demandée et la disponibilité effective.

Recherche et ordre • Domaine, contrat, état / changements demandés en premier.

Informations à afficher • Module, droit contractuel, activation, dépendance.

Téléphone • Interrupteurs avec cause du blocage sous chaque ligne.

## Champs et contrôles


Afficher la dépendance de chaque option, son impact sur les rôles et sa justification. Ne pas ajouter silencieusement de prestation facturable.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Modules activés (M01-M14) | Selon étape | Lots M01 à M14 du référentiel | Vérifier les prérequis et la couverture avant ouverture |
| Confirmation de la sélection | Oui | case à cocher | « Vous devez confirmer la sélection des modules » |
| Justification de la modification | Si modification | Libre (255 caractères) | « Justification requise pour la modification des modules » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Cocher | Calculer les prérequis. |
| Décocher | Lister les fonctions dépendantes. |
| Comparer | Montrer le changement net. |
| Enregistrer | Vérifier le contrat et appliquer ensemble. |
| Gérer en détail | Ouvrir la page complète. |

## Règle de décision


Le contrat pose la limite. Le module actif ouvre la possibilité d’un usage, jamais un droit individuel automatique. Un module désactivé conserve ses données et bloque les nouvelles opérations.

Habilitation • Activation technique limitée à la couverture, comparaison exportable sur droit.

Destinataires • Owner et responsables des modules touchés à l’application.

## Exemple de travail


Un Owner demande Admissions. La prestation est incluse dans son offre. Le Super Admin active le module et avertit l’Owner.

## Contrôles de recette

1. Le choix Admissions devient disponible pour les personnes autorisées de DEMO1. L’école témoin reste inchangée.
2. Si la prestation est exclue, proposer un changement commercial. Si une dépendance manque, montrer laquelle et ne rien appliquer partiellement.
3. Avertir avant de couper un module dont dépend un autre.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-012 · Gestion modules
- BP-SA2-007 · Onglet Abonnement et factures
- BP-SA2-005 · Onglet Préparation et ouverture
- BP-SA1-012 · Fiche offre

---

# Onglet Abonnement et factures


BP-SA2-007  ·  INT2  /  Abonnement et factures

/platform/schools/[id]?tab=billing

Pourquoi le service est-il couvert, bientôt échu ou bloqué ?

## Parcours et présentation


Résumé de couverture puis factures de la seule école sélectionnée. Liens vers INT1 et retour à l’onglet.

Recherche et ordre • Période, devise, statut / échéance croissante.

Informations à afficher • Abonnement, échéance, numéro, solde, lien.

Téléphone • Solde et lien vers la facture avant le détail.

## Champs et contrôles


Choisir la période, la devise et le statut. Dates personnalisées obligatoires uniquement pour un intervalle libre. Montants en lecture seule.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Statut de la facture | Non | liste · Tous, Émise, Envoyée, Payée, Partiellement payée, En retard, Annulée | « Ce statut de facture n'est pas valide » |
| Période de facturation | Non | liste · Toutes, Mois courant, Trimestre courant, Année courante, Personnalisée | « Cette période n'est pas valide » |
| Début de période personnalisée | Si période libre | JJ/MM/AAAA | « La date de début de période est invalide » |
| Fin de période personnalisée | Si période libre | JJ/MM/AAAA | « La date de fin précède le début de période » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Voir l’abonnement | Ouvrir le bon terme en INT1. |
| Voir la facture | Conserver le contexte école. |
| Filtrer | Recalculer le total visible. |
| Retour | Retrouver la même période. |

## Règle de décision


L’onglet lit les données commerciales de référence. Il ne crée ni avoir ni encaissement. Afficher « Couverture à vérifier » si la source est indisponible.

Habilitation • Lecture financière uniquement, PDF contrôlé dans INT1.

Destinataires • Aucune notification à la consultation.

## Exemple de travail


Sur 12 000 MAD facturés, 4 000 sont encaissés et 1 000 crédités. L’onglet montre 7 000 de reste à payer.

## Contrôles de recette

1. Après un paiement dans INT1, rafraîchir INT2 et retrouver le même solde. Aucune facture de parent ne doit apparaître.
2. Si une facture appartient à une autre école, refuser l’accès contextualisé et ne divulguer ni titulaire ni montant.
3. Rapprocher le montant avec la facture de l’interface commerciale.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-002 · Fiche établissement
- BP-SA1-007 · Fiche abonnement
- BP-SA1-009 · Fiche facture SaaS

---

# Onglet Support et historique


BP-SA2-008  ·  INT2  /  Support et historique

/platform/schools/[id]?tab=support

Quelle action explique le changement et qui l’a autorisée ?

## Parcours et présentation


Deux vues distinctes pour tickets et journal. Filtrer par période, objet, opérateur et type d’événement.

Recherche et ordre • Auteur, date, type / récent en premier.

Informations à afficher • Ticket, action, opérateur, mandat, date, fin.

Téléphone • Chronologie verticale avec motif et résultat.

## Champs et contrôles


Afficher la référence, l’heure avec fuseau, le rôle actif, la décision, la version et les valeurs avant et après autorisées. Masquer les secrets.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Non | Deux dates | Vérifier les bornes |
| Acteur | Non | Liste habilitée | Auteur hors périmètre |
| Objet | Non | Référence ou type | Référence inaccessible |
| Événement | Non | Décision, accès, envoi, incident | Type invalide |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Voir ticket | Ouvrir le dossier dans INT1. |
| Voir preuve | Déplier l’événement sans l’éditer. |
| Filtrer | Reconstituer une chronologie. |
| Exporter | Uniquement sur droit distinct, avec masquage. |

## Règle de décision


Un ticket décrit une demande. Le journal prouve l’action. La clôture du ticket ne supprime pas la preuve ni ne vaut validation de la modification demandée.

Habilitation • Journal en lecture seule, extraction filtrée et tracée.

Destinataires • Aucun envoi au client à l’ouverture d’une preuve.

## Exemple de travail


L’Owner signale une perte d’accès. La chronologie montre une suspension et son motif. Le support explique la cause sans réactiver seul.

## Contrôles de recette

1. Relier demande, décision et action par leur référence, puis vérifier l’absence de lien secret dans l’export.
2. Si la personne ne peut pas lire une preuve, afficher la restriction sans contenu sensible. Une note interne reste interne.
3. Vérifier la fermeture d’un mandat de support expiré.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-002 · Fiche établissement
- BP-SA1-013 · Tickets support
- BP-SA1-014 · Fiche ticket

---

# Créer une école


BP-SA2-009  ·  INT2  /  Création rapide

/platform/schools/create

Comment réserver une identité d’école sans ouvrir ses accès trop tôt ?

## Parcours et présentation


Formulaire court. Afficher en haut le prospect ou l’accord d’origine. Présenter en bas les étapes qui resteront à accomplir.

Recherche et ordre • Code, nom, ville / correspondances exactes en premier.

Informations à afficher • Nom, code, ville, pays, fuseau, devise.

Téléphone • Une colonne, récapitulatif avant création.

## Champs et contrôles


Nom officiel et code uniques dans leur contexte, adresse courte vérifiée, ville et contact. Compléter pays, devise et fuseau avant ouverture. Groupe facultatif sous réserve de consentement.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom officiel de l'école | Oui | 2-120 caractères | « Le nom officiel de l'école est requis (2 à 120 caractères) » |
| Code établissement | Oui | Majuscules, chiffres, tirets, 3-20 | Code unique de 3 à 20 caractères, tirets autorisés |
| Adresse courte | Oui | minuscules, chiffres, tirets, 3-60 | « Cette adresse courte est déjà utilisée » / « Le slug doit contenir 3 à 60 caractères alphanumériques et tirets » |
| Ville | Non | 2-80 caractères | « La ville est invalide » |
| Email de contact | Non | format email | « L'email de contact est invalide » |
| Rattachement au groupe | Non | référence sélectionnée dans la liste autorisée | « Ce groupe n'existe pas » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Vérifier les doublons | Rechercher les codes et identités proches. |
| Créer l’école | Enregistrer en préparation. |
| Annuler | Revenir au point d’entrée. |
| Passer en mode guidé | Reprendre les saisies. |

## Règle de décision


L’identifiant interne reste stable si le nom change. Créer la fiche ne valide ni l’abonnement ni les portails. Les informations héritées ont une source visible.

Habilitation • Création autorisée, invitation jamais implicite.

Destinataires • Opérateur interne si l’école reste à compléter.

## Exemple de travail


Le prospect DEMO1 est converti avec le code DEMO1-CASA. L’opérateur ne connaît pas encore le titulaire.

## Contrôles de recette

1. La fiche existe une seule fois en préparation. Le bloc Owner affiche « À désigner ». Aucun email ni compte d’élève n’est généré.
2. Si la connexion tombe après confirmation, rechercher la demande par sa référence avant de proposer de recommencer.
3. Refuser un code déjà utilisé sans perdre la saisie.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-010 · Assistant création école
- BP-SA2-002 · Fiche établissement
- BP-SA2-004 · Onglet Propriétaire et accès
- BP-SA1-003 · Fiche prospect

---

# Assistant création école


BP-SA2-010  ·  INT2  /  Assistant de création

/platform/schools/create/wizard

Comment préparer une école en plusieurs séances ?

## Parcours et présentation


Étapes numérotées pour identité, couverture et modules, Owner, puis récapitulatif. Afficher le dernier enregistrement et les éléments non validés.

Recherche et ordre • Étapes par ordre de dépendance / anomalies d’abord.

Informations à afficher • Étape, données saisies, anomalies, récapitulatif.

Téléphone • Progression, retour et sauvegarde du brouillon toujours accessibles.

## Champs et contrôles


Reporter les données du brouillon, marquer les changements depuis la dernière visite et réévaluer les étapes dépendantes après toute modification.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom officiel de l'école (étape 1) | Oui | 2-120 caractères | « Le nom officiel de l'école est requis (2 à 120 caractères) » |
| Code établissement (étape 1) | Oui | Majuscules, chiffres, tirets, 3-20 | Code unique de 3 à 20 caractères, tirets autorisés |
| Adresse courte (étape 1) | Oui | minuscules, chiffres, tirets, 3-60 | « Cette adresse courte est déjà utilisée » |
| Ville (étape 1) | Non | 2-80 caractères | « La ville est invalide » |
| Modules activés (étape 2) | Non | sélection multiple · M01, M02, M03, M04, M05, M06, M07, M08, M09, M10, M11, M12, M13, M14 | Vérifier les dépendances de la sélection |
| Email du propriétaire (étape 3) | Si email | format email | Vérifier le destinataire avant envoi |
| Nom du propriétaire (étape 3) | Oui | 2-120 caractères | « Le nom du propriétaire est requis (2 à 120 caractères) » |
| Confirmation de la création (étape 4) | Oui | case à cocher | « Vous devez confirmer la création de l'école » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Suivant | Contrôler l’étape. |
| Précédent | Garder les champs. |
| Enregistrer et quitter | Reprendre par référence. |
| Finaliser | Créer ou compléter la même école. |
| Abandonner | Confirmer la suppression du seul brouillon isolé. |

## Règle de décision


Les modes court et guidé partagent une référence. Une étape terminée peut redevenir à vérifier si l’offre, le propriétaire ou les modules changent.

Habilitation • Même droit de création que le formulaire court.

Destinataires • Responsable de la prochaine étape après finalisation.

## Exemple de travail


Le Super Admin quitte à l’étape Owner. L’offre change pendant son absence. À la reprise, les options devenues indisponibles sont signalées.

## Contrôles de recette

1. Le résumé montre les valeurs définitives et les points bloquants. Le double clic ne crée ni école ni invitation en double.
2. En cas de modification concurrente, demander une comparaison. Revenir à l’étape fautive sans effacer les autres champs.
3. Reprendre le brouillon au bon écran sans créer une seconde école.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-009 · Créer une école
- BP-SA2-004 · Onglet Propriétaire et accès
- BP-SA2-005 · Onglet Préparation et ouverture
- BP-SA2-012 · Gestion modules

---

# Invitation propriétaire


BP-SA2-011  ·  INT2  /  Remise de l’accès Owner

/platform/schools/[id]/invite

Faut-il envoyer une invitation ou activer directement ?

## Parcours et présentation


Rappel de l’école et du destinataire, choix du canal, aperçu des conséquences et historique de remise.

Recherche et ordre • Historique par émission / lien en vigueur en tête.

Informations à afficher • Owner, adresse, activation, validité, état.

Téléphone • Canal et adresse masquée au-dessus du bouton de confirmation.

## Champs et contrôles


En email, préciser l’adresse vérifiée et la validité. En direct, enregistrer la vérification d’identité et le motif du mode choisi. Ne jamais demander le mot de passe d’un compte existant.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Email du propriétaire | Si email | format email | Vérifier le destinataire avant envoi |
| Nom du propriétaire | Oui | 2-120 caractères | « Le nom du propriétaire est requis (2 à 120 caractères) » |
| Durée d'expiration (jours) | Si email | 1 à 90 jours, 7 proposés, à confirmer | « La durée d'expiration doit être comprise entre 1 et 90 jours » |
| Lien sécurisé de l'invitation | Email | Lien individuel transmis au destinataire | Lien expiré ou déjà utilisé |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Envoyer | Produire une invitation unique. |
| Renvoyer | Invalider la précédente. |
| Révoquer | Fermer le lien non utilisé. |
| Activer directement | Attribuer le mandat après contrôle. |
| Retour | Retrouver la fiche Owner. |

## Règle de décision


Email • le bénéficiaire s’identifie et accepte la bonne école. Direct • aucune boîte mail obligatoire pour la remise, accès initial sécurisé et personnel. Si un visa est requis, choisir le canal ne le remplace pas.

Habilitation • Droit de remise, aucune copie durable du lien dans le journal.

Destinataires • Destinataire désigné en mode email, accusé interne en mode direct.

## Exemple de travail


Ahmed dispose d’un compte vérifié. L’opérateur choisit Direct. Ahmed retrouve DEMO1 après actualisation. Dans un dossier distinct, tester Email avec un lien expiré.

## Contrôles de recette

1. Vérifier qu’une activation directe n’émet pas d’invitation et qu’un lien consommé une fois ne permet aucune nouvelle affectation.
2. Si l’email échoue, conserver l’état « Envoi échoué ». Ne jamais basculer automatiquement en activation directe. Une invitation expirée exige une nouvelle émission.
3. Permettre le choix direct ou email et invalider les anciens liens après renvoi.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-004 · Onglet Propriétaire et accès
- BP-SA2-005 · Onglet Préparation et ouverture
- BP-SA2-008 · Onglet Support et historique

---

# Gestion modules


BP-SA2-012  ·  INT2  /  Configuration détaillée

/platform/schools/[id]/modules

Comment modifier plusieurs options sans introduire une incohérence ?

## Parcours et présentation


Catalogue filtrable, détail de la sélection, dépendances, impacts et synthèse avant confirmation. Afficher le nom de l’école sur chaque étape.

Recherche et ordre • Module, inclus ou exclu, prérequis / conflits d’abord.

Informations à afficher • École, module, plan, dépendance, état effectif.

Téléphone • Liste des ajouts et retraits en deux groupes avant validation.

## Champs et contrôles


Pour chaque ligne, afficher code, intitulé, couverture, état demandé, état effectif et motif de blocage. Distinguer les lots commerciaux des fonctions du catalogue.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Modules activés (M01-M14) | Selon étape | Lots M01 à M14 du référentiel | Vérifier les prérequis et la couverture avant ouverture |
| Confirmation de la sélection | Oui | case à cocher | « Vous devez confirmer la sélection des modules » |
| Justification de la modification | Si modification | Libre (255 caractères) | « Justification requise pour la modification des modules » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Simuler | Calculer les dépendances. |
| Ajouter les prérequis | Demander confirmation du lot. |
| Restaurer la sélection | Annuler les changements locaux. |
| Enregistrer | Appliquer la version contrôlée. |
| Retour | Ouvrir l’onglet Modules. |

## Règle de décision


La page et l’onglet modifient une même sélection. Une école en préparation peut rester sans module. La politique d’ouverture définit les exigences de mise en service. Une désactivation bloque l’usage sans effacement.

Habilitation • Même droit que l’onglet Modules, aucun contournement par le lien direct.

Destinataires • Owner après enregistrement effectif du lot.

## Exemple de travail


Un lot B requiert A. Sélectionner B seul signale A. Retirer A alors que B reste demandé doit bloquer la confirmation. Les lettres illustrent la règle.

## Contrôles de recette

1. Après accord sur A et B, recharger la page puis l’onglet. Les deux affichent les mêmes options et une seule trace de modification.
2. Si le contrat change après la simulation, refuser la sauvegarde devenue obsolète. Montrer le nouvel écart et conserver les choix encore possibles.
3. Vérifier le refus dans les sessions déjà ouvertes après retrait.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-006 · Onglet Modules
- BP-SA2-005 · Onglet Préparation et ouverture
- BP-SA2-007 · Onglet Abonnement et factures
- BP-SA1-012 · Fiche offre
