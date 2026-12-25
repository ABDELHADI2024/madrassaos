# Présences et discipline

<!--ID:DIR-06-->
<!--NAV:Pages du propriétaire-->

`/school/attendance`

Quelles absences et retards répétés suivre, et quelles décisions de présence valider ?

## Définition et objectif

Supervision des présences : volumes et répétitions par classe, justificatifs escaladés, décisions d’excuse ou de non-excuse relevant de la direction. L’appel quotidien reste aux enseignants et surveillants.

## Parcours et présentation

Synthèses par classe et période, répétitions nominatives selon habilitation, file des justificatifs contestés.

Recherche et ordre • Répétition décroissante, période.

Informations à afficher • Classe, volume d’absences/retards, répétitions, justificatifs, décisions.

Téléphone • Cartes par classe.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle éhoue |
|---|---|---|---|
| Période | Oui | Bornes incluses | Incohérente refusée |
| Seuil de répétition | Configurable | Nombre d’événements sur la période | Sans seuil : tout est signalé |
| Décision de justificatif | Oui si contesté | Excusé, non excusé, complément demandé | Décision sans motif refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Valider un justificatif contesté | Tranche avec motif | Historique de l’élève consulté selon habilitation |
| Demander un complément | Renvoie à la famille via l’école | Échéance datée |
| Exporter les registres | États datés par classe | Droit d’export présences |

## Règle de décision

Une absence répétée sans justificatif suit la chaîne école (enseignant/surveillant → surveillant général → famille → décision de direction) ; le directeur ne reconstitue jamais un appel à posteriori.

Habilitation • Décider les contestations escaladées ; lire les synthèses.

Destinataires • Surveillant général et famille concernés selon les décisions.

## Permissions, cumul et délégations

La chaîne de présence reste aux rôles de terrain ; le directeur tranche les escalades.

## Validation directe et par email

NON APPLICABLE — décisions directes tracées dans l’écran ; les notifications aux familles suivent les canaux de l’école.

## Variantes selon la taille

Petite école : le directeur suit lui-même les répétitions. Grande école : synthèses et contestations seulement.

## Exemple de travail

Retards répétés d’un élève (7 en 15 jours) : justificatif demandé, réponse incomplète, non-excuse motivée transmise au surveillant général pour suivi.

## Erreurs, notifications, historique et mobile

Justificatif vague : complément nommé au lieu d’une décision hâtive. Historique complet par élève selon habilitation. Mobile : cartes.

## Contrôles de recette

1. Décider sans motif : impossible.
2. Reconstitution d’appel par la direction : refus, renvoi au circuit.
3. Seuil de répétition appliqué à la période affichée.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-05 · Vie scolaire et discipline

---

