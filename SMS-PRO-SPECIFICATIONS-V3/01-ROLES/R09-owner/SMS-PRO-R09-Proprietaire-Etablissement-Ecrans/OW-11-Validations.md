# Validations

<!--ID:OW-11-->
<!--NAV:Pages du propriétaire-->

`/school/approvals` · ROUTE CIBLE PROPOSÉE (file des demandes de l’école)

Quelles demandes attendent une décision, qui doit signer, et par quel canal ?

## Définition et objectif

File unique des demandes soumises à visa dans l’école : à examiner, à compléter, refusées, approuvées, à exécuter, exécutées. La page configure aussi, par opération, les deux canaux, les seuils, le décideur et le suppléant.

## Parcours et présentation

Onglets par état, détail de demande avec version et pièces, panneau de configuration des règles par opération.

Recherche et ordre • Échéance de décision croissante / en attente en tête.

Informations à afficher • Demande, demandeur, objet, version, montant le cas échéant, décideur, canal, délais.

Téléphone • Cartes par demande avec action principale visible.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Opération | Oui (configuration) | Liste des opérations soumises à visa | Opération inconnue refusée |
| Email activé / directe activée | Au moins un si visa obligatoire | Deux interrupteurs indépendants | Les deux désactivés : « Une validation obligatoire conserve au moins un canal » |
| Décideur et suppléant | Oui | Personnes habilitées distinctes du demandeur quand la séparation l’exige | Même personne des deux côtés d’une séparation : refus |
| Seuil | Configurable | Montant strict/inclusif et devise si financier | Seuil sans devise refusé |
| Motif de refus / complément | Oui pour ces décisions | Texte daté | Décision non motivée impossible |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Examiner | Ouvre la version exacte soumise | Pièces et historique joints |
| Approuver | Fait passer la demande à « À exécuter » | Droits revérifiés au clic, y compris depuis un lien |
| Refuser | Renvoie au demandeur avec motif | Aucune exécution |
| Demander un complément | Liste les points attendus avec échéance | La version reste figée |
| Exécuter / reprendre | Applique la décision une seule fois | Échec = « À exécuter », reprise sans doublon |
| Configurer un canal | Prévisualise les demandes touchées puis enregistre | Bascule les deux canaux d’une opération obligatoire : refus |

## Règle de décision

Approuvé ne signifie pas exécuté : les trois états restent distincts. Une modification significative invalide la demande précédente et ses liens. Si aucun suppléant n’est disponible pour une séparation obligatoire, la demande reste en attente avec l’indication de qui peut désigner le suppléant.

Habilitation • Décider : le décideur configuré de l’opération ; configurer : l’Owner.

Destinataires • Demandeur à chaque décision ; décideur et suppléant à la soumission ; responsables touchés à l’exécution.

## Permissions, cumul et délégations

L’Owner décide ses demandes réservées ; il ne valide jamais sa propre demande sensible en cumulant les rôles. Une délégation de décision est bornée comme à la page Délégations.

## Validation directe et par email

Cœur de la page : directe dans l’écran ou lien personnel par email selon les interrupteurs de l’opération ; première décision valable seule ; lien ouvert ≠ accord.

## Variantes selon la taille

Petite école : file courte, décideur souvent l’Owner, suppléant désigné dès que quelqu’un est nommé. Grande école : seuils par service et files par domaine.

## Exemple de travail

Dépense de 9 999 MAD sous délégation < 10 000 MAD : validée par la délégataire. Dépense de 10 000 MAD : file de l’Owner, canal directe choisi, décision rendue sans email.

## Erreurs, notifications, historique et mobile

Lien expiré, déjà utilisé ou périmé par une nouvelle version : refus expliqué avec la version en vigueur. Notifications à chaque transition. Historique complet des versions. Mobile : cartes avec décision en panneau.

## Contrôles de recette

1. Désactiver les deux canaux d’une opération obligatoire : refus, configuration précédente conservée.
2. Approuver puis simuler un échec d’exécution : reprise sans doublon de la pièce créée.
3. Double validation sur deux appareils : une seule décision, l’autre rend le même résultat.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-10 · Délégations
- OW-12 · Tâches et échéances

---

