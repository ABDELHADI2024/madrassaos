# Tableau RH

<!--ID:RH-00-->
<!--NAV:Pages RH-->

`/school/hr`

Quels contrats arrivent à échéance, quels congés sont en cours et quels recrutements ouverts suivre ?

## Définition et objectif

Synthèse RH : effectif actif, congés en cours, recrutements ouverts, échéances de contrats et d’habilitations, absences prolongées.

## Parcours et présentation

Cartes datées par échéance, files congés/recrutements/départs préparés.

Recherche et ordre • Échéance croissante.

Informations à afficher • Effectif, congés, recrutements, échéances, alertes.

Téléphone • Cartes empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période de référence | Oui | Date du jour par défaut | Future refusée hors préparation |
| Service | Non | Services de l’école | Inconnu signalé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une échéance | Dossier concerné | Habilitation RH |
| Traiter une demande de congé | Instruction du dossier | Solde revérifié au clic |
| Exporter | Registres habilités datés | Droit d’export RH |

## Règle de décision

Les compteurs sont ceux des dossiers actifs à la date de référence ; un dossier en départ préparé reste visible jusqu’à sa clôture.

Habilitation • Lire les dossiers RH de l’école.

Destinataires • Interne ; personnes concernées sur leurs actes.

## Permissions, cumul et délégations

Aucun accès aux notes d’élèves ni aux finances hors paie jointe.

## Validation directe et par email

NON APPLICABLE — synthèse en lecture.

## Variantes selon la taille

Petite école : synthèse de l’Owner-RH. Grande école : synthèses par site.

## Exemple de travail

Au 15/01/2027 : 42 collaborateurs actifs, 3 congés en cours, 2 recrutements ouverts, 1 contrat et 2 habilitations échéant sous 30 jours.

## Erreurs, notifications, historique et mobile

Échéances nommées avec la personne (habilitée). Notifications aux responsables concernés. Mobile : cartes.

## Contrôles de recette

1. Compteur égal au registre à date égale.
2. Échéance passée visible jusqu’à traitement.
3. Export sans accès aux autres domaines.
4. Rejouer les cinq essais communs.

## Continuer vers

- RH-02 · Dossiers, contrats et qualifications

---

