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

