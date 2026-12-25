# Élèves et classes

<!--ID:DIR-04-->
<!--NAV:Pages du propriétaire-->

`/school/students`

Quel est l’effectif réel par classe, et quelles inscriptions confirmer ou corriger ?

## Définition et objectif

Registre des élèves inscrits et des classes : inscriptions confirmées après décision d’admission, affectations, changements de classe tracés, passages et redoublements préparés par la pédagogie et validés selon les règles.

## Parcours et présentation

Registre par classe avec effectifs et capacités, fiches élèves selon habilitation, mouvements datés.

Recherche et ordre • Classe, nom (selon habilitation).

Informations à afficher • Classe, effectif, capacité, mouvements, états d’inscription.

Téléphone • Cartes par classe.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe d’affectation | Oui | Classe avec capacité | Capacité dépassée : refus ou dérogation motivée selon la règle |
| Motif de mouvement | Oui | Changement, passage, redoublement | Mouvement non motivé impossible |
| Date d’effet | Oui | JJ/MM/AAAA | Rétroactivité silencieuse refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Confirmer l’inscription | Inscrit l’élève accepté dans sa classe | Décision d’admission exigée |
| Changer de classe | Déplace avec motif daté | Capacité revérifiée des deux côtés |
| Valider passages et redoublements | Applique les décisions préparées | Listes confirmées au récapitulatif |
| Exporter le registre | État daté filtré | Droit d’export, périmètre confirmé |

## Règle de décision

Un élève accepté n’est inscrit qu’à la confirmation ; un mouvement ne réécrit jamais l’historique d’affectation passé.

Habilitation • Confirmer et mouvoir : le directeur ; préparer : admissions et R11.

Destinataires • Élève et famille concernés via l’école ; finance sur les effets tarifaires ; enseignants des classes touchées.

## Permissions, cumul et délégations

Les dossiers nominatifs suivent les habilitations des fonctions exercées ; la vue de groupe ne donne aucun accès individuel (voir R02).

## Validation directe et par email

Mouvements structurants selon la configuration de l’école ; inscription courante directe après décision.

## Variantes selon la taille

Petite école : mouvements directs par le directeur. Grande école : passages préparés par cycle, validés en lot récapitulé.

## Exemple de travail

Changement de classe motivé pour 2 élèves entre 6e A (32/30, dérogation) et 6e B (27/30) : capacités revérifiées, historique conservé des deux côtés.

## Erreurs, notifications, historique et mobile

Capacité dépassée sans règle de dérogation : refus. Notifications aux classes et familles concernées. Mobile : cartes par classe.

## Contrôles de recette

1. Inscrire sans décision d’admission : refus.
2. Mouvement avec capacité pleine des deux côtés : blocage nommé.
3. Passage en lot : récapitulatif relu avant application.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-02 · Admissions
- DIR-05 · Vie scolaire et discipline

---

