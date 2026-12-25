# Responsable financier du groupe

R05 · group_finance · Espace groupe scolaire · Version 3 pour examen

Le responsable financier du groupe consolide les encaissements des écoles consenties, rapproche les totaux transmis avec les soldes, demande la justification des écarts aux finances locales et valide les écritures de consolidation du groupe. Il ne facture ni n’encaisse pour une école, ne consulte aucun dossier de famille et ne mélange jamais les devises sans règle de conversion.

## Identité du rôle

| Élément | Définition pour R05 |
|---|---|
| Numéro et identifiant | R05 · `group_finance` |
| Espace | Groupe scolaire (`/group/finance`) |
| Objectif principal | Consolidation financière fiable : facturé, encaissé, impayé et recouvrement par école et par devise ; validation des écritures de consolidation ; dérogations financières bornées |
| Supérieur éventuel | Propriétaire du groupe (R02) |
| Collaborateurs | Responsables financiers des écoles (R12), directeur du groupe (R03), auditeur (R07) |
| Personnes supervisées | Aucun mandat de groupe ; coordination fonctionnelle des R12 sur les rapprochements demandés |
| Relations externes | Owners et R12 des écoles consenties |

## Responsabilités

- **Principales** : lire les consolidations financières consenties par école, période et devise ; rapprocher les totaux transmis avec les soldes déclarés ; exiger la justification des écarts ; valider les écritures de consolidation du groupe qui ne sont pas les siennes ; préparer les dérogations financières dans les bornes déléguées ; exporter les états financiers du domaine.
- **Secondaires** : état daté distinguant montants confirmés et montants à vérifier ; signalement des périodes non clôturées comme provisoires.
- **Cumulable** avec R12 local d’une école : les validations de consolidation de groupe et les écritures d’école restent deux contextes et deux traces distincts.
- **Interdits** : gérer les mandats, publier une politique commune, demander un rattachement, gérer les admissions et la RH, consulter une donnée pédagogique individuelle, valider sa propre écriture, additionner des devises sans règle de conversion.

## Cycle de vie du rôle

Attribution par R02 (écoles et devise ou devises couvertes, dates, plafond de consolidation validable) ; activation directe ou email selon la politique ; suspension et révocation par R02 — les écritures en attente de validation par le titulaire sont réaffectées, jamais validées automatiquement ; les champs obligatoires (période, devise, motif d’écart) restent exigés à chaque consolidation.

## Première connexion

Arrivée sur `/group` restreinte aux finances : facturé, encaissé, impayés, taux de recouvrement, écritures en attente de sa validation, alertes d’impayés. « Mes rôles » distingue le contexte groupe des contextes d’école ; changer de contexte avec un rapprochement en cours propose l’enregistrement du brouillon de travail.

## Navigation complète

Tableau de bord groupe (vues financières), Finance groupe, Politiques communes (lecture et dérogations financières), Export CSV groupe (domaine finance). Aucun écran Admissions, RH, Comunicación ni mandats.

## Organisation selon la taille du groupe

- **Groupe d’une seule école** : consolidation de l’école unique ; la validation de consolidation reste distincte des écritures d’école même si la même personne cumule R05 et R12.
- **Groupe moyen** : rapprochement école par école, écarts instruits avec les R12.
- **Grand groupe** : états par devise et par école, seuils d’écart configurés, validations déléguées bornées en montant.

## Le cas filé Horizon Démonstration

Trimestre clos le 31/12/2026, DEMO1 en MAD : facturé 1 240 000 MAD, encaissé 1 050 000 MAD, impayé 190 000 MAD. Salma (R05) rapproche ces totaux avec le solde déclaré par la finance de DEMO1 : écart de 0 MAD, état confirmé. DEMO2 n’a pas consenti les finances : exclue nommément. Une écriture de consolidation de 190 000 MAD préparée par le directeur du groupe est validée par Salma ; sa propre écriture de régularisation, elle, est validée par Karim.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Tableau de bord groupe | AUTORISÉ (vues financières) | NON APPLICABLE | INTERDIT | NON APPLICABLE | INTERDIT | CONDITIONNEL (domaine finance) |
| Finance groupe | AUTORISÉ (consenti) | Écritures de consolidation : préparer | CONDITIONNEL (brouillon de consolidation) | Valider : CONDITIONNEL (hors demande propre, plafond du mandat) | INTERDIT | AUTORISÉ (consenti) |
| Politiques communes | AUTORISÉ | INTERDIT | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |
| Dérogations financières | AUTORISÉ | Préparer : AUTORISÉ | CONDITIONNEL (bornes) | Accorder : CONDITIONNEL (borne R02) | Retirer dans la borne : CONDITIONNEL | NON APPLICABLE |
| Admissions, RH, pédagogie individuelle | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |
| Mandats et rattachements | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |
| Journal d’audit | AUTORISÉ (ses actions) | INTERDIT | INTERDIT | NON APPLICABLE | INTERDIT | NON APPLICABLE |

## Deux interrupteurs par opération

Validation d’écriture de consolidation et accord de dérogation hors borne : canaux email/directe selon la politique du groupe, une seule décision valable, revérification des droits et du plafond au moment de l’action. Lecture et export confirmé dans la page : hors validation.

## Décision, exécution et notification

Référence unique par écriture de consolidation ; états Préparée → En validation → Validée ou Refusée → Publiée au tableau de bord ; un échec d’exécution laisse l’écriture « À exécuter » sans doublon ; journal avec auteur, rôle, école, devise, montants avant/après, motif et destinataires.

## Règles monétaires

Un total par devise uniquement. Une consolidation multi-devises exige une règle de conversion configurée (taux, source, date) validée par R02 ; à défaut, refus explicite. Une période non clôturée est marquée provisoire dans chaque état qui l’utilise.

---

# Règles de lecture et de recette

Contrat commun et cinq essais transversaux : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R05

- La validation de consolidation par R05 est bornée par un plafond configurable du mandat (montant et devise) : au-delà, transmission à R02. La valeur du plafond est une décision du propriétaire du groupe, pas un tarif du produit.
- R02 et R05 partagent `group.finance.validate` avec la même règle de séparation : jamais sur sa propre demande.

## Origine et suivi

Blueprint §05-R05, §09 ; V2 fiche « Responsable financier du groupe ». Suivi V3 : R05 produit pour examen après R04.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de fiche |
| 02 Utilité | Décision attendue par fiche |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé chiffré |
| 06 Petite école | Variantes des fiches |
| 07 Grande école | Variantes des fiches |
| 08 Groupe | Tout le dossier |
| 09 Menu | Navigation complète |
| 10 Pages | Les 4 fiches BP-GRP suivantes |
| 11 Présentation | Parcours des fiches |
| 12 Indicateurs | BP-GRP-004 ; taux de recouvrement |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de validation |
| 19 Calculs | Règles monétaires et impayé |
| 20 Permissions | Matrice ; rubrique Permissions |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Deux interrupteurs ; rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Journal ; écritures validées |
| 28 Exports | BP-GRP-011 (domaine finance) |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Tableau de bord groupe

BP-GRP-001 · Espace groupe / Pilotage

`/group`

Quels sont le facturé, l’encaissé et l’impayé par école et par devise, et quelles écritures attendent ma validation ?

## Définition et objectif

Vue financière du pilotage pour R05 : indicateurs par école consentie, écritures de consolidation en attente, écarts à instruire. Aucune écriture d’école ne se valide ici.

## Parcours et présentation

Cartes facturé/encaissé/impayé par devise, tableau par école, file des écritures en attente et des écarts.

Recherche et ordre • Écart décroissant, échéance de validation.

Informations à afficher • Facturé total, encaissé total, impayés, taux de recouvrement, rattachements financiers.

Téléphone • Cartes par devise et école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Clôturée ou provisoire signalée | Non clôturée : mention provisoire obligatoire |
| Devise | Oui | Une par total | Multi-devises sans règle : refus |
| École | Non | Consentement finance | Hors domaine : absente |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir la finance | Détail même période et devise | Consentement requis |
| Valider une écriture | File des consolidations en attente | Hors demande propre ; plafond du mandat |
| Exporter | Export finance | Droit du domaine |

## Règle de décision

Taux de recouvrement = encaissé confirmé / facturé confirmé sur la période, par école et devise ; base nulle : « Non calculable ».

Habilitation • Lecture financière consentie ; validation bornée en file dédiée.

Destinataires • Interne ; alertes d’impayés selon la politique.

## Permissions, cumul et délégations

Le cumul R12 local ne rend aucune écriture d’école validable en contexte groupe.

## Validation directe et par email

Consultation hors validation ; les validations ouvertes suivent la politique du groupe.

## Variantes selon la taille

École unique : ses devises et périodes. Grand groupe : écarts triés et écoles exclues nommées.

## Exemple de travail

DEMO1 T1 : 1 240 000 MAD facturés, 1 050 000 MAD encaissés, recouvrement 84,7 %. DEMO2 exclue (non consenti).

## Erreurs, notifications, historique et mobile

Période provisoire marquée partout. Notifications d’écarts selon seuils. Historique des validations. Mobile : cartes.

## Contrôles de recette

1. Base de facturé nulle : « Non calculable », jamais 0 %.
2. Période non clôturée : mention provisoire sur cartes et exports.
3. Sa propre écriture en file : validation refusée avec le motif.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-004 · Finance groupe
- BP-GRP-011 · Export CSV groupe

---

# Finance groupe

BP-GRP-004 · Espace groupe / Finance

`/group/finance`

Comment rapprocher les totaux de chaque école, instruire les écarts et valider les consolidations dans le plafond de mon mandat ?

## Définition et objectif

Écran de travail de R05 : consolidations par école, période et devise ; rapprochement avec les soldes déclarés ; justification des écarts avec les R12 ; préparation et validation des écritures de consolidation du groupe.

## Parcours et présentation

Tableau des consolidations avec statut confirmé/provisoire, écart avec le solde déclaré et justification attendue ; file des écritures de consolidation préparées, en validation, validées.

Recherche et ordre • Écart décroissant, statut.

Informations à afficher • École, devise, facturé, encaissé, impayé, écart, statut de période.

Téléphone • Cartes par école, écart en tête.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | JJ/MM/AAAA bornes incluses | Fin avant début refusée |
| Devise | Oui | Une par consolidation | Multi-devises sans règle de conversion refusée |
| Écriture de consolidation : libellé | Oui | 4 à 160 caractères | Libellé requis |
| Montant de consolidation | Oui | Décimal > 0 dans la devise, ≤ plafond du mandat pour valider | Au-delà du plafond : transmission à R02 |
| Justification d’écart | Oui si écart | 10 à 1 000 caractères | « La justification de l’écart est requise » |
| Motif de refus | Oui si refus | 10 à 1 000 caractères | Refus non motivé impossible |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer une consolidation | Crée l’écriture en brouillon référencée | Aucun effet sur les totaux tant qu’elle n’est pas validée |
| Valider écriture | Valide et publie la consolidation au tableau de bord | Hors demande propre ; ≤ plafond ; confirmation avec motif si écart |
| Refuser | Renvoie l’écriture avec motif au préparateur | L’écriture reste consultable, jamais supprimée |
| Demander une justification | Transmet l’écart au R12 de l’école | Réponse versée au rapprochement, datée |
| Exporter CSV | États confirmés et provisoires distingués | Droit d’export finance ; périmètre confirmé |

## Règle de décision

Impayé = facturé confirmé − encaissements confirmés − avoirs validés, par école et devise, période provisoire signalée. Valider une consolidation fige le chiffre de groupe ; elle ne corrige aucune écriture d’école, qui se corrige dans l’école par R12.

Habilitation • Lire et exporter ; préparer et valider les consolidations dans le plafond, hors demande propre.

Destinataires • R12 de l’école sur les écarts demandés ; R02 au-delà du plafond et sur les refus ; Owner touché après validation publiée.

## Permissions, cumul et délégations

R05 valide les consolidations d’autrui dans son plafond. R02 valide les siennes et celles au-delà du plafond de R05. Le cumul R12 ne change ni le plafond ni la séparation.

## Validation directe et par email

Validation selon la configuration du groupe (directe ou email). Préparer et exporter sont des actions confirmées dans la page, pas des visas.

## Variantes selon la taille

École unique : consolidation d’une devise et d’une école. Grand groupe : rapprochements par école, seuils d’écart et plafonds par mandat.

## Exemple de travail

Écart de 12 500 MAD entre encaissé transmis (1 050 000 MAD) et solde déclaré (1 037 500 MAD) : Salma demande la justification au R12, reçoit « chèque en attente de compensation, référence … », verse la réponse au rapprochement et valide la consolidation à 1 050 000 MAD confirmés avec l’écart justifié joint.

## Erreurs, notifications, historique et mobile

École sans remontée : ligne « Données indisponibles » exclue des totaux. Double validation : second clic = même résultat. Notifications : R12 sur écarts, préparateur sur refus, R02 au-delà du plafond. Historique complet des écritures. Mobile : cartes, validation en panneau avec motif.

## Contrôles de recette

1. Valider au montant égal au plafond et un centime au-dessus : le premier passe, le second part à R02.
2. Valider sa propre écriture : refus de séparation.
3. Période non clôturée : état provisoire sur l’écriture, le tableau et l’export.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-007 · Politiques communes
- BP-GRP-011 · Export CSV groupe

---

# Politiques communes

BP-GRP-007 · Espace groupe / Politiques

`/group/policies`

Quelles règles financières communes lire, et quelles dérogations bornées traiter ?

## Définition et objectif

Lecture des politiques communes (dont financières) et gestion des dérogations financières locales dans les bornes déléguées par R02. R05 ne publie aucune politique.

## Parcours et présentation

Politiques en vigueur et versions, demandes de dérogation financière par école avec montants bornés.

Recherche et ordre • Demandes en attente en tête.

Informations à afficher • Politique, version, portée, dates, demandes.

Téléphone • Cartes politique/demande.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Oui (dérogation) | Portée de la politique | Hors portée refusé |
| Montant concerné | Oui si financier | Décimal dans la devise de l’école, ≤ borne déléguée | Au-delà : transmission à R02 |
| Dates | Oui | Incluses | Incohérentes refusées |
| Motif | Oui | 10 à 1 000 caractères | Motif requis |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir la politique | Texte et versions | Lecture seule |
| Préparer / accorder une dérogation | Décision dans la borne déléguée | Hors borne : transmission à R02 |
| Refuser | Refus motivé | Notification à l’école |
| Transmettre un projet financier | Projet à R02 | Aucun effet avant publication |

## Règle de décision

La dérogation ne vaut que pour l’école, le montant maximal et les dates nommés ; au-delà du montant ou de la date, la règle commune reprend.

Habilitation • Lire ; dérogations financières bornées ; publier : INTERDIT.

Destinataires • École concernée ; R02 sur les transmissions.

## Permissions, cumul et délégations

Borne (montant, devise, durée) affichée avant chaque accord ; le cumul local ne modifie pas la borne de groupe.

## Validation directe et par email

Accord de borne : directe confirmée. Hors borne : visa R02 selon le canal configuré.

## Variantes selon la taille

École unique : ses dérogations. Grand groupe : bornes par devise et file de transmissions.

## Exemple de travail

Borne : 50 000 MAD maximum, 30 jours. Une dérogation de 45 000 MAD sur 20 jours est accordée ; une de 80 000 MAD part à Karim.

## Erreurs, notifications, historique et mobile

Montant hors borne nommé au refus de l’accord local. Expiration automatique. Notifications aux écoles et à R02. Historique complet. Mobile : cartes.

## Contrôles de recette

1. Dérogation égale à la borne : accordée ; au-dessus : transmission.
2. Dépassement de montant en cours de dérogation : retour à la règle commune signalé, jamais d’extension silencieuse.
3. Publication tentée par R05 : refus.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-004 · Finance groupe

---

# Export CSV groupe

BP-GRP-011 · Espace groupe / Exports

`/group/export`

Quel état financier télécharger, confirmé ou provisoire, sur quel périmètre relu ?

## Définition et objectif

Export des consolidations financières par école et devise, avec statuts confirmé/provisoire et en-tête de périmètre. Domaine finance uniquement pour R05.

## Parcours et présentation

Domaine finance, écoles consenties, période, colonnes facturé/encaissé/impayé/écart/statut, aperçu, récapitulatif.

Recherche et ordre • Période, devise / aperçus prêts.

Informations à afficher • Période, écoles, devise, colonnes, lignes, statuts.

Téléphone • Sections empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaine | Oui | Finance pour R05 | Autre domaine absent des choix |
| Période | Oui | Bornes incluses | Incohérente refusée |
| Devise | Oui | Une par fichier de totaux | Mixte sans règle refusé |
| Écoles | Oui | Consentement finance | Retirée : exclue au récapitulatif |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu données | Lignes du périmètre exact avec statuts | Droit de lecture finance |
| Exporter CSV | Périmètre recalculé, lignes confirmées, téléchargement | Droit d’export finance |
| Réinitialiser | Valeurs par défaut | Aucune écriture |

## Règle de décision

Le fichier égale l’aperçu relu ; chaque ligne porte son statut confirmé ou provisoire ; l’en-tête nomme les exclusions.

Habilitation • `group.finance.export` seulement.

Destinataires • Aucun envoi ; export journalisé.

## Permissions, cumul et délégations

Aucun autre domaine. Le cumul R12 relève du contexte école pour les exports d’école.

## Validation directe et par email

NON APPLICABLE — confirmation dans la page.

## Variantes selon la taille

École unique : son état. Grand groupe : exclusions par école et par devise nommées.

## Exemple de travail

Export T1 MAD : DEMO1 confirmé 1 240 000 / 1 050 000 / 190 000 ; DEMO2 exclue (non consenti) dans l’en-tête.

## Erreurs, notifications, historique et mobile

Périmètre vide : refus motivé. Échec : aucun fichier partiel. Journal des exports. Mobile : aperçu en cartes.

## Contrôles de recette

1. Statut provisoire présent sur les lignes non clôturées du fichier.
2. Retrait de consentement entre aperçu et export : exclusion récitée avant téléchargement.
3. Autre domaine par URL : refus.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-004 · Finance groupe
