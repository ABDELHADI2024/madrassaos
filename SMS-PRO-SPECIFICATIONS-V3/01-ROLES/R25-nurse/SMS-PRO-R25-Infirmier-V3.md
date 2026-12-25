# Infirmier

R25 · nurse · Espace établissement · Version 3 pour examen

L’infirmier tient le dossier de santé des élèves dans le logiciel, sous habilitation sanitaire valide : contacts d’urgence vérifiés, passages et soins consignés en confidentialité, plans d’accueil individualisés suivis, stock de médicaments tracé par mouvements. Le produit décrit le fonctionnement logiciel et documentaire ; il n’invente aucun protocole médical et ne pose aucun diagnostic.

## Identité du rôle

| Élément | Définition pour R25 |
|---|---|
| Numéro et identifiant | R25 · `nurse` |
| Espace | Établissement (`/school/logistics/infirmary`) |
| Objectif principal | Des passages tracés, des contacts d’urgence à jour, des PAI suivis — dans la confidentialité la plus stricte du produit |
| Supérieur éventuel | Directeur (R10) pour l’organisation ; habilitation sanitaire indépendante pour le contenu clinique |
| Collaborateurs | Surveillant général (transmissions d’élèves), secrétaire (contacts), familles, services de santé externes via les familles |
| Relations externes | Familles et personnels de santé extérieurs uniquement par les transmissions prévues au dossier |

## Responsabilités

- **Principales** : vérifier identité de l’élève et personnes habilitées à être contactées ; consigner passages et soins dans le dossier confidentiel ; transmettre uniquement le message nécessaire au destinataire nommé ; suivre les PAI et leurs échéances ; tenir le stock de médicaments par entrées/sorties datées ; maintenir les habilitations sanitaires à jour.
- **Interdits** : poser un diagnostic médical (réservé au médecin), laisser le contenu clinique visible sans habilitation santé, accéder aux finances complètes, gérer notes et RH, communiquer un dossier de santé à un destinataire non habilité.

## Cycle de vie du rôle

Nomination par le directeur avec habilitation sanitaire valide exigée à l’activation ; suspension immédiate à l’expiration de l’habilitation ou sur décision ; les passages en cours sont transmis à l’infirmier suivant habilité, jamais laissés sans responsable nommé.

## Première connexion

Arrivée sur l’infirmerie : passages du jour, urgences ouvertes, PAI actifs et échéances, stock bas, contacts d’urgence manquants. Aucun contenu clinique n’est affiché dans les listes au-delà du besoin immédiat.

## Navigation complète

Tableau de bord, Infirmerie (urgences, passages et soins, PAI, médicaments, habilitations).

## Organisation selon la taille de l’école

- **Petite école** : infirmier à temps partiel ou fonction exercée par une personne habilitée désignée.
- **École moyenne** : infirmerie dédiée, PAI suivis par cycle.
- **Grande école** : plusieurs sites avec dossiers cloisonnés par école.

## Le cas filé DEMO1

Un élève se présente à 10 h 15 avec un mal de tête. L’infirmier vérifie son identité et les personnes habilitées à être contactées, consigne le passage dans le dossier confidentiel, transmet uniquement le message nécessaire à la famille (contact d’urgence vérifié), programme le suivi du lendemain et trace le destinataire de la communication. Le personnel sans habilitation santé ne voit que « passage à l’infirmerie — suivi en cours », jamais le contenu clinique.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Contacts d’urgence | AUTORISÉ (habilité santé) | Mettre à jour : AUTORISÉ (vérifié) | AUTORISÉ (daté) | Valider un contact : selon la règle | INTERDIT (remplacer daté) | INTERDIT |
| Passages et soins consignés | AUTORISÉ (habilité santé) | Consigner : AUTORISÉ | CONDITIONNEL (correction tracée) | Clore un passage : AUTORISÉ | INTERDIT | INTERDIT |
| Plans d’accueil individualisés | AUTORISÉ (habilité santé) | Tenir : AUTORISÉ (d’après pièce transmise) | CONDITIONNEL (nouvelles versions) | Activer un PAI : selon la règle de l’école | INTERDIT (archiver à échéance) | INTERDIT |
| Stock de médicaments | AUTORISÉ | Mouvements : AUTORISÉ | CONDITIONNEL (inventaire) | Valider une sortie sensible : selon la règle | INTERDIT | CONDITIONNEL (états de stock) |
| Habilitations sanitaires | AUTORISÉ (siennes) | Déclarer : AUTORISÉ | CONDITIONNEL | INTERDIT (autorité externe) | INTERDIT | NON APPLICABLE |
| Hors santé (finances, notes, RH) | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |
| Personnel sans habilitation santé | INTERDIT sur le contenu clinique | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Aucun visa métier général dans le produit : les activations de PAI et les transmissions structurantes suivent la règle configurée de l’école quand elle existe. La consignation d’un passage est directe, horodatée et confidentielle.

## Décision, exécution et notification

Passage → consignation → transmission minimale nécessaire → suivi programmé → clôture. Chaque destinataire d’une communication de santé est tracé nommément ; le contenu transmis est le minimum nécessaire à la situation.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette », avec une règle de confidentialité renforcée : sur chaque écran, une session sans habilitation santé voit des états neutres (« passage en cours ») sans aucun contenu clinique, y compris par URL directe.

## Arbitrages propres à R25

Aucun protocole médical n’est défini par ce dossier. Les durées de conservation et les seuils d’alerte de stock sont des paramètres de l’école.

## Origine et suivi

Blueprint §05-R25, §09 ; V2 fiche « Infirmier » et parcours « Assurer le suivi d’un passage ». Suivi V3 : R25 produit pour examen après R24.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé passage |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucun accès groupe |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages INF ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Infirmerie du jour |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de transmission |
| 19 Calculs | Seuils de stock et échéances PAI |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires nommés tracés |
| 25 Notifications | Transmissions minimales tracées |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Dossiers confidentiels versionnés |
| 28 Exports | États de stock seulement |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Infirmerie du jour

<!--ID:INF-01-->
<!--NAV:Pages infirmerie-->

`/school/logistics/infirmary`

Qui est passé, quelles urgences suivent, quels PAI et stocks demandent une action ?

## Définition et objectif

Pilotage confidentiel du jour : passages en cours, urgences ouvertes, PAI actifs et échéances, stock bas, contacts d’urgence manquants — affichés au seul niveau nécessaire par rôle.

## Parcours et présentation

Files par état (en cours, à transmettre, suivi programmé), alertes d’échéance et de stock, contacts manquants nommés.

Recherche et ordre • Heure croissante pour les passages ; urgence d’abord.

Informations à afficher • Passages du jour, urgences, PAI actifs, stock, alertes.

Téléphone • Cartes par passage, contenu clinique jamais en liste.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Habilitation santé | Oui pour ouvrir | Valide et non expirée | Expirée : accès clinique refusé, états neutres seuls |
| Élève passé | Oui pour consigner | Identité vérifiée | Non identifié : passage non consignable nominativement dans le produit (procédure de l’école hors produit) |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir un passage | Dossier confidentiel de l’élève | Habilitation santé exigée |
| Transmettre le nécessaire | Message minimal au destinataire nommé | Destinataire tracé |
| Programmer un suivi | Échéance dans le dossier | Visible au seul habilité |
| Voir les stocks bas | Mouvements récents | Commande selon la règle de l’école |

## Règle de décision

Vérifier l’identité de l’élève et les personnes habilitées à être contactées avant toute consignation nominative.

Habilitation • Contenu clinique : habilitation santé valide uniquement.

Destinataires • Familles et services nommés, au minimum nécessaire, tracés.

## Permissions, cumul et délégations

Aucun cumul ne donne le contenu clinique sans l’habilitation santé.

## Validation directe et par email

NON APPLICABLE — consignation directe confidentielle.

## Variantes selon la taille

Petite école : infirmerie à temps partiel du désigné habilité. Grande école : sites cloisonnés.

## Exemple de travail

10 h 15 : passage mal de tête consigné, famille jointe au numéro vérifié, suivi programmé le lendemain ; les enseignants ne voient que « sorti pour l’infirmerie, suivi en cours ».

## Erreurs, notifications, historique et mobile

Habilitation expirée : fermetures des contenus avec transmission au suivant habilité. Historique confidentiel conservé. Mobile : états neutres en liste, détail sur demande habilitée.

## Contrôles de recette

1. Session sans habilitation santé : aucun contenu clinique par URL directe.
2. Passage consigné : destinataire de la transmission nommé au dossier.
3. PAI expirant sous 7 jours en alerte datée.
4. Rejouer les cinq essais communs.


---

# Champs obligatoires, facultatifs et conditionnels


Cette section documente, pour chaque formulaire de l ecran de Infirmier (nurse), les champs classes par nature de saisie :

- O = Obligatoire : le formulaire ne peut etre soumis sans ce champ.

- F = Facultatif : le champ peut etre laisse vide.

- C = Conditionnel : obligatoire uniquement dans certaines situations precisees.


## Visite infirmerie

| Champ | Nature | Regle |
|---|---|---|

| Eleve | Obligatoire | Saisie requise avant soumission |

| Date | Obligatoire | Saisie requise avant soumission |

| Motif | Obligatoire | Saisie requise avant soumission |

| Constat | Obligatoire | Saisie requise avant soumission |

| Traitement | Facultatif | Saisie optionnelle |

| Contact famille | Facultatif | Saisie optionnelle |



## Medicament

| Champ | Nature | Regle |
|---|---|---|

| Eleve | Obligatoire | Saisie requise avant soumission |

| Produit | Obligatoire | Saisie requise avant soumission |

| Posologie | Obligatoire | Saisie requise avant soumission |

| Date | Obligatoire | Saisie requise avant soumission |

| Prescription | Facultatif | Saisie optionnelle |



## Dossier sante

| Champ | Nature | Regle |
|---|---|---|

| Eleve | Obligatoire | Saisie requise avant soumission |

| Vaccinations | Obligatoire | Saisie requise avant soumission |

| Allergies | Facultatif | Saisie optionnelle |

| Pathologies | Facultatif | Saisie optionnelle |




## Regle de saisie commune

Un champ obligatoire manquant bloque la soumission et affiche une erreur pres du champ concerne, sans effacer les autres saisies. Le premier champ fautif est indique par le focus et un libelle derreur explicite.


Champs conditionnels : leur obligatoire ou facultatif depend de la valeur dun autre champ du meme formulaire (exemple : reference bancaire obligatoire si le mode de paiement est Virement).

## Continuer vers

- INF-02 · Passages, PAI et stock

---

# Passages, PAI et stock

<!--ID:INF-02-->
<!--NAV:Pages infirmerie-->

`/school/logistics/infirmary`

Le passage est-il consigné, le PAI à jour, le stock tracé — sans jamais exposer le clinique au-delà du besoin ?

## Définition et objectif

Exploitation du dossier de santé logiciel : contacts d’urgence vérifiés et datés, passages et soins consignés (sans protocole médical du produit), plans d’accueil individualisés versionnés d’après les pièces transmises, stock de médicaments tenu par mouvements, habilitations sanitaires suivies.

## Parcours et présentation

Dossiers élèves en accès habilité seulement, PAI par échéance, stock par produit avec mouvements, habilitations du personnel soignant.

Recherche et ordre • Échéance PAI croissante ; produit pour le stock.

Informations à afficher • Contact d’urgence, passage horodaté, soin consigné, PAI et version, produit, quantité, mouvement, habilitation et échéance.

Téléphone • Cartes par passage et produit ; contenus cliniques masqués hors détail habilité.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Contact d’urgence | Oui pour transmettre | Personne habilitée nommée, vérifiée le cas échéant | Non vérifiée : transmission bloquée nommée |
| Passage | Oui | Date/heure, motif consigné sobrement, suite | Motif inventé refusé en conception |
| Soin consigné | Si applicable | Acte réalisé et heure, d’après la pratique de l’infirmier | Aucun protocole du produit |
| PAI | Si applicable | Pièce source, version, échéance, consignes du service | PAI sans pièce source signalé comme incomplet |
| Mouvement de stock | Oui | Entrée/sortie datée, quantité | Stock négatif refusé |
| Habilitation | Oui pour soigner | Autorité et échéance | Expirée : consignation bloquée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Enregistrer un passage | Consigne et programme le suivi | Habilitation valide exigée |
| Mettre à jour un contact | Nouvelle vérification datée | L’ancien contact reste à l’historique |
| Activer / réviser un PAI | Versionne les consignes du service | Pièce source jointe |
| Mouvement de stock | Entrée ou sortie tracée | Seuil bas signalé |
| Transmettre | Message minimal au nommé | Destinataire et contenu tracés au dossier |

## Règle de décision

Consigner le passage dans le dossier confidentiel et transmettre uniquement le message nécessaire ; programmer le suivi et tracer le destinataire de la communication.

Habilitation • Contenu clinique réservé aux habilitations santé valides ; personnel sans habilitation : états neutres seulement.

Destinataires • Familles et services nommés, au minimum nécessaire.

## Permissions, cumul et délégations

Aucune délégation de contenu clinique hors habilitation ; les transmissions d’urgence suivent les personnes habilitées du dossier.

## Validation directe et par email

NON APPLICABLE — consignation directe ; les PAI structurants peuvent suivre la règle de l’école si elle est configurée.

## Variantes selon la taille

Petite école : dossier tenu par le désigné habilité. Grande école : PAI par site, stocks par infirmerie.

## Exemple de travail

PAI d’un élève asthmatique (pièce transmise par la famille) versionné avec consignes du service et échéance de révision au 01/03/2027 ; en janvier, alerte d’échéance et stock du produit concerné suivi par mouvements.

## Erreurs, notifications, historique et mobile

Contact d’urgence manquant nommé avant toute transmission nominative. Historique confidentiel des versions. Mobile : masquage par défaut, détail seulement en session habilitée.

## Contrôles de recette

1. Élève sans contact d’urgence vérifié : transmission nominative bloquée avec le motif.
2. Sortie de stock rendant la quantité négative : refusée.
3. Habilitation expirée de l’infirmier : consignation bloquée, transmission au suivant.
4. Rejouer les cinq essais communs.

## Continuer vers

- INF-01 · Infirmerie du jour

---

# Annexe — Écran infirmerie et points de vue R25

<!--ID:INF-ANNEXE-->
<!--NAV:Pages infirmerie-->

| Code | Écran | Point de vue Infirmerie |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page INF-01 ; états neutres hors habilitation |
| BP-SCH-052 | Infirmerie et santé scolaire | Page INF-02 |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.
