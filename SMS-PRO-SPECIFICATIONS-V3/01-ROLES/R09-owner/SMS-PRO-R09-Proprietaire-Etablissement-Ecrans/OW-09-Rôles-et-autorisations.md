# Rôles et autorisations

<!--ID:OW-09-->
<!--NAV:Pages du propriétaire-->

`/school/permissions` · ROUTE CIBLE PROPOSÉE (détail par personne)

Quels droits effectifs chaque personne détient-elle, de quelle source, et que changerait une modification ?

## Définition et objectif

Lecture et modification des autorisations par personne et par fonction : chaque action (consulter, créer, modifier, valider, supprimer, exporter, publier, encaisser…) possède sa case, son périmètre et sa source. La comparaison avant/après est obligatoire avant application.

## Parcours et présentation

Sélection d’une personne et d’une affectation, matrice des droits par domaine avec provenance, exceptions séparées, simulation d’impact.

Recherche et ordre • Personne, fonction / droits sans source valable en tête.

Informations à afficher • Module, action, périmètre, source, restriction, dates, décision.

Téléphone • Matrice en cartes par domaine.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Personne / fonction | Oui | Affectation sélectionnée | Sans affectation : droits vides expliqués |
| Actions | Au moins une case lue | Par action, jamais en bloc | Export déduit de la lecture : refus de conception signalé |
| Périmètre | Selon l’action | École, site, classe, service, dossier | Périmètre hors mandat refusé |
| Plafond | Si financier | Montant, devise, opérateur strict/inclusif | Sans devise : refus |
| Justification | Oui pour une exception | 10 à 1 000 caractères | Exception non motivée impossible |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Afficher les droits effectifs | Explique chaque case par sa source | Lecture seule |
| Comparer | Gains et pertes avant validation | Aucune écriture |
| Soumettre | Envoie les changements au décideur prévu | Modification concurrente = relecture exigée |
| Appliquer | Recalcule les accès après accord | Visa selon la règle ; notification à la personne |
| Retirer une exception | Revient aux autres sources valides | Le rôle lui-même est conservé |

## Règle de décision

Un blocage explicite dans le même périmètre prime sur une autorisation générale. Un module désactivé reste bloqué même si la case est cochée. Consulter ne donne jamais modifier, exporter ou supprimer par implication.

Habilitation • Définir les autorisations : Owner ; exercer : la personne selon ses sources effectives.

Destinataires • La personne reçoit le résumé de ses changements, sans données d’autres collaborateurs.

## Permissions, cumul et délégations

Les droits de plusieurs rôles cumulés se composent par source affichée ; la séparation des validations prime sur le cumul. Déléguer ne remplace pas une autorisation durable : la délégation est bornée et datée.

## Validation directe et par email

Attribution ou élargissement sensible : visa selon la configuration. Restriction urgente : effet immédiat après confirmation, notification ensuite.

## Variantes selon la taille

Petite école : l’Owner définit ses propres fonctions exercées sans se créer de comptes. Grande école : exceptions rares et revues datées.

## Exemple de travail

Matrice d’Ahmed sur DEMO1 (ordre Consulter, Créer, Modifier, Valider, Supprimer, Exporter) : Admissions Oui/Oui/Oui/Oui/Non/Oui ; Élèves Oui/Oui/Oui/Non/Non/Oui ; Finance Oui/Non/Non/Oui/Non/Non — exemple local sans effet sur les autres écoles.

## Erreurs, notifications, historique et mobile

Droit indisponible : motif affiché (module coupé, hors mandat, séparation). Historique avant/après conservé. Mobile : matrice en cartes par domaine.

## Contrôles de recette

1. Retirer un droit sur un rôle alors qu’un autre mandat le donne : source restante expliquée à l’écran.
2. Comparer puis annuler : aucun droit modifié.
3. Module coupé : usage refusé malgré la case cochée.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-10 · Délégations
- OW-08 · Comptes utilisateurs

---

