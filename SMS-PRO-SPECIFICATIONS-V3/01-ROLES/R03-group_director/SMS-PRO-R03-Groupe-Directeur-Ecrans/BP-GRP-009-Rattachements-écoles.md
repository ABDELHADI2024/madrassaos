# Rattachements écoles

BP-GRP-009 · Espace groupe / Rattachements

`/group/links`

Quelles écoles sont rattachées, sur quelle portée, en lecture pour préparer le pilotage ?

## Définition et objectif

Lecture du registre des rattachements : écoles, Owners, portées consenties, états et échéances. R03 ne demande, n’accepte, ne rejette ni ne révoque aucun rattachement ; il signale au propriétaire les échéances et les blocages de remontée.

## Parcours et présentation

Tableau des rattachements avec portée par domaine et état ; détail en lecture seule.

Recherche et ordre • Échéance croissante, état.

Informations à afficher • École, propriétaire, portée, consentement, état.

Téléphone • Cartes école/état/portée.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non (filtre) | Rattachements connus | École jamais rattachée : aucun résultat |
| État | Non | Active, en attente, retirée, expirée | État invalide refusé |
| Période | Non | Intervalle d’effet | Bornes incohérentes refusées |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir le détail | Portée, consentement, dates, historique | Lecture seule pour R03 |
| Filtrer | Restreint le registre | Aucune écriture |
| Signaler une échéance | Transmet l’alerte à R02 avec la référence | Aucune modification du rattachement |

Les commandes Demander / Accepter / Rejeter / Révoquer sont absentes pour R03 : leur présence par URL directe donne un refus explicite.

## Règle de décision

Le registre lu est celui des consentements en vigueur ou historiques ; une école en attente de consentement ne remonte rien et apparaît comme telle.

Habilitation • `group.links.read` seulement.

Destinataires • R02 sur les signalements ; aucun envoi à l’école depuis cette vue.

## Permissions, cumul et délégations

Lecture bornée au mandat de R03. Le consentement reste à l’Owner ; la décision, à R02.

## Validation directe et par email

NON APPLICABLE — lecture seule.

## Variantes selon la taille

École unique : son rattachement et son échéance. Grand groupe : portées comparées par domaine entre écoles.

## Exemple de travail

Atlas : effectifs consentis, finances refusées, échéance au 31/08/2027. R03 lit cette portée, pilote les effectifs, et signale l’échéance à Karim 30 jours avant.

## Erreurs, notifications, historique et mobile

Aucun rattachement : état vide avec la prochaine étape (transmettre à R02). Historique conservé après retrait. Mobile : cartes.

## Contrôles de recette

1. Tenter Demander par URL : refus, aucun rattachement créé.
2. Portée partielle respectée dans les totaux lus ailleurs.
3. Échéance signalée : R02 destinataire tracé.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-007 · Politiques communes

---

