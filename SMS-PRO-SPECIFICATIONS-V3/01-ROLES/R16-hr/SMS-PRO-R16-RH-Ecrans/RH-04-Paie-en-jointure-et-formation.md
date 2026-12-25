# Paie en jointure et formation

<!--ID:RH-04-->
<!--NAV:Pages RH-->

`/school/hr/payroll` · Carrière, évaluations et formation

Quelles variables transmettre à la finance sans payer deux fois, et quelles formations suivre ?

## Définition et objectif

Préparation de la paie en jointure avec R12 : variables saisies par la RH (présences, heures, primes et retenues justifiées), cutoff daté, transmission contrôlée, bulletins émis par la finance ; évaluations professionnelles et formations consignées avec échéances d’habilitation.

## Parcours et présentation

Périodes de paie par statut (préparation, transmises, cutoff passé, payées par la finance), variables par personne habilitée, formations et évaluations par personne.

Recherche et ordre • Période décroissante.

Informations à afficher • Période, variables, justifications, statut de transmission ; formation, évaluation, échéance.

Téléphone • Cartes par période (montants nominatifs seulement aux habilités).

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Variable | Oui | Type, montant ou durée, justification | Sans justificatif au-delà du seuil refusé |
| Période | Oui | Mois configuré de l’école | Cutoff passé : correction en période suivante |
| Formation | Si applicable | Intitulé, dates, échéance d’habilitation | Expirée = alerte datée |
| Évaluation consignée | Si applicable | Date, auteur manager, synthèse | Aucune appréciation inventée par la RH |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Saisir les variables | Prépare la transmission à R12 | Aucun paiement ici |
| Transmettre et figer | Cutoff de la période pour jointure | Après cutoff : régularisation suivante |
| Consigner une formation | Échéance d’habilitation suivie | Alerte avant expiration |
| Exporter la préparation | État des variables transmises | Habilitation paie conjointe |

## Règle de décision

La RH transmet des éléments justifiés ; la finance contrôle et paie une seule fois par période (référence bloquante, dossier R12). Une correction après cutoff suit la période de régularisation, jamais un second paiement déguisé.

Habilitation • Variables : R16 ; payer : R12 en jointure ; montants nominatifs : habilitation paie des deux côtés.

Destinataires • Finance sur les transmissions ; personnes sur leurs formations et échéances.

## Permissions, cumul et délégations

En petite école, l’Owner cumulant RH et finance garde les deux traces distinctes et le même blocage de double paiement.

## Validation directe et par email

Transmission directe tracée ; le paiement suit la validation conjointe du dossier R12.

## Variantes selon la taille

Petite école : préparation mensuelle simple. Grande école : cutoffs par site, contrôles d’écarts avant transmission.

## Exemple de travail

Variables de novembre transmises le 25/11/2026 (cutoff) : 3 heures supplémentaires justifiées pour une personne ; une correction du 27/11 part en régularisation de décembre, la paie de novembre reste payée une fois par la finance.

## Erreurs, notifications, historique et mobile

Cutoff dépassé nommé avec la période de régularisation. Notifications de transmission à la finance. Historique des variables et formations. Mobile : cartes par période.

## Contrôles de recette

1. Variable après cutoff : régularisation suivante exigée.
2. Seconde transmission de la même période : refus, période déjà figée nommée.
3. Formation expirée : alerte avant l’échéance d’habilitation.
4. Rejouer les cinq essais communs.

## Continuer vers

- RH-00 · Tableau RH

---

