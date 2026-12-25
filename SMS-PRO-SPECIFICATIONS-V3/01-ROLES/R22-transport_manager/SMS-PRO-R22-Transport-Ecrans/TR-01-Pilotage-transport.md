# Pilotage transport

<!--ID:TR-01-->
<!--NAV:Pages transport-->

`/school/logistics/transport`

Quelles lignes tournent aujourd’hui, qui est pointé, et quel incident ou pointage manquant suivre ?

## Définition et objectif

Vue du jour : lignes et véhicules en service, élèves transportés, chauffeurs actifs, incidents, pointages en attente ou manquants.

## Parcours et présentation

Cartes par ligne avec capacité restante, file des pointages manquants, incidents ouverts.

Recherche et ordre • Horaire de départ croissant.

Informations à afficher • Lignes, élèves transportés, chauffeurs, incidents, pointages.

Téléphone • Cartes par ligne, pointage en deux touches.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Ligne / sens | Lecture | Aller et retour datés | Sens absent nommé |
| Véhicule | Lecture | Affecté du jour | Sans véhicule : alerte |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une ligne | Arrêts, affectés, pointages | Capacité affichée |
| Traiter un pointage manquant | Relance chauffeur puis famille selon la procédure | Jamais d’écriture rétroactive silencieuse |
| Enregistrer un incident | Dossier daté transmis | Familles concernées informées |

## Règle de décision

Un pointage manquant est une alerte à traiter, pas une absence déduite : seul le chauffeur ou le responsable confirme la montée réelle.

Habilitation • Piloter le transport de l’école.

Destinataires • Chauffeurs et familles concernées selon les écrans.

## Permissions, cumul et délégations

Capacité des véhicules comme borne dure.

## Validation directe et par email

NON APPLICABLE — pilotage quotidien horodaté.

## Variantes selon la taille

Petite école : une ligne suivie par l’Owner. Grande école : lignes par secteur.

## Exemple de travail

À 7 h 41, pointage manquant pour un élève de la ligne Nord : chauffeur joint, élève en fait absent ce jour-là, pointage corrigé avec motif et horodatage conservés.

## Erreurs, notifications, historique et mobile

Pointage manquant visible jusqu’à traitement. Notifications aux chauffeurs et familles. Historique des trajets. Mobile : pointage rapide.

## Contrôles de recette

1. Pointage manquant non transformé en absence automatique.
2. Capacité restante exacte après chaque affectation.
3. Incident transmis aux familles concernées seulement.
4. Rejouer les cinq essais communs.

## Continuer vers

- TR-02 · Lignes, affectations et pointages

---

