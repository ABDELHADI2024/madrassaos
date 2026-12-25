# Finance

<!--ID:DIR-07-->
<!--NAV:Pages du propriétaire-->

`/school/finance` (budget du directeur)

Quelles enveloppes puis-je engager, quels écarts suivre, et que transmettre à l’Owner ou au responsable financier ?

## Définition et objectif

Pilotage budgétaire du directeur dans les enveloppes déléguées par l’Owner : budgets de l’école, dépenses préparées et validées dans les bornes, écarts suivis avec R12. La facturation des familles et la caisse restent à la fonction finance.

## Parcours et présentation

Budgets par enveloppe avec consommé et restant, dépenses en attente dans la borne, écarts datés.

Recherche et ordre • Écart décroissant, échéance.

Informations à afficher • Enveloppe, budget, consommé, restant, dépenses, écarts.

Téléphone • Cartes par enveloppe.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle éhoue |
|---|---|---|---|
| Enveloppe | Oui | Budgets ouverts de l’école | Enveloppe close refusée |
| Montant | Oui | ≤ restant de l’enveloppe dans la borne déléguée | Dépassement : transmission à l’Owner |
| Justification | Oui | Objet et pièces | Dépense non justifiée refusée |
| Devise | Lecture | Celle de l’enveloppe | Mélange refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer une dépense | Crée la demande dans l’enveloppe | Pièces jointes exigées selon le seuil |
| Valider dans la borne | Engage l’enveloppe si la séparation l’autorise | Jamais sa propre demande sensible |
| Transmettre à l’Owner | Dossier complet au-delà de la borne | Aucun engagement |
| Exporter le budget | État daté par enveloppe | Droit d’export financier |

## Règle de décision

Le directeur engage dans les enveloppes et bornes nommées par l’Owner ; tout dépassement est une transmission, jamais un dépassement silencieux. Les écritures restent celles de la fonction finance.

Habilitation • Budgets et dépenses bornées ; facturation et encaissement : R12 ou Owner exerçant.

Destinataires • R12 sur les engagements ; Owner sur les dépassements et écarts majeurs.

## Permissions, cumul et délégations

Les bornes sont affichées avant chaque validation ; le cumul finance ne supprime pas la séparation demandeur/valideur.

## Validation directe et par email

Validation dans la borne selon le canal configuré de l’école ; au-delà, visa de l’Owner.

## Variantes selon la taille

Petite école : budget tenu avec l’Owner. Grande école : enveloppes par service, directeur arbitre les écarts.

## Exemple de travail

Enveloppe « sorties scolaires » : budget 60 000 MAD, consommé 41 500 MAD, dépense de 12 000 MAD validée dans la borne ; une seconde de 9 000 MAD dépasserait le restant utile et part à l’Owner.

## Erreurs, notifications, historique et mobile

Enveloppe épuisée : blocage nommé avec le restant. Notifications au R12 et à l’Owner selon les seuils. Historique des engagements. Mobile : cartes par enveloppe.

## Contrôles de recette

1. Dépasser l’enveloppe : transmission obligatoire, aucun engagement.
2. Valider sa propre dépense sensible : refus de séparation.
3. Reste d’enveloppe égal au relu après validation.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-01 · Pilotage quotidien
- DIR-08 · Familles et communication

---

