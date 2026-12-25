# Rattachements écoles


BP-GRP-009 · Espace groupe / Rattachements

`/group/links`

Quelle école est rattachée, sur quelle portée consentie, et que remonte-t-elle exactement au groupe ?

## Définition et objectif

Registre des rattachements entre le groupe et les écoles : demande motivée, portée par domaine, consentement de l’Owner de l’école, durée, état (en attente, actif, refusé, révoqué, expiré) et historique. Le rattachement ne fusionne ni les écoles ni les comptes : il autorise seulement la remontée des agrégats prévus, aux personnes nommées dans les mandats.

## Parcours et présentation

Tableau des rattachements avec école, Owner, portée, consentement et état ; bouton « Demander rattachement » en haut à droite ; détail d’un rattachement avec les domaines consentis, refusés et la date d’effet.

Recherche et ordre • État, échéance / demandes en attente en tête.

Informations à afficher • École, propriétaire, portée, consentement, état, dates.

Téléphone • Carte par école : nom, état et portée résumée.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Oui | Référence parmi les écoles connues de la plateforme | École inconnue ou déjà rattachée : refus avec le motif |
| Domaines demandés | Oui | Effectifs, présences, admissions, finances, pédagogie, RH — au moins un | Aucun domaine : « Sélectionnez au moins un domaine » |
| Durée | Oui | Date de début et date de fin incluses ou reconduction explicite | Fin antérieure au début : refus |
| Motif de la demande | Oui | 10 à 1 000 caractères | « Le motif de la demande est requis » |
| Portée consentie | Réponse de l’Owner | Domaines acceptés, refusés et conditions | Consentement partiel : seuls les domaines acceptés deviennent actifs |
| Preuve de consentement | À l’activation | Décision datée de l’Owner, canal utilisé, version de la portée | Consentement absent ou périmé : activation refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Demander rattachement | Crée la demande et la transmet à l’Owner de l’école | Exige `group.links.request` ; aucune donnée ne remonte avant le consentement |
| Accepter rattachement | Active le rattachement sur la portée consentie | Exige `group.links.decide` et la preuve du consentement en vigueur ; confirmation avec résumé de portée |
| Rejeter rattachement | Clôt la demande avec motif et conserve la réponse | L’école reste indépendante ; aucune relance automatique |
| Modifier la portée | Propose une nouvelle portée à l’Owner | Toute extension exige un nouveau consentement ; toute réduction prend effet à la confirmation |
| Révoquer rattachement | Termine la remontée et purge les consolidations futures de l’école | Motif obligatoire ; les exports déjà émis restent tels quels au journal |

## Règle de décision

Sans consentement explicite de l’Owner de l’école, aucune donnée ne remonte — ni en ligne, ni en total, ni en export. Un consentement partiel active exactement les domaines acceptés. Le retrait du consentement ou la révocation du rattachement arrête les remontées dès la décision enregistrée, retire l’école des diffusions programmées et fait échouer les liens mémorisés ; les données déjà consolidées et exportées ne sont pas réécrites, mais leur origine reste traçable.

Habilitation • Demander : `group.links.request` ; décider : `group.links.decide` pour R02 ; consentir : l’Owner de l’école dans son contexte.

Destinataires • L’Owner de l’école à la demande, à la décision et à toute modification de portée ; les responsables de groupe couverts à l’activation effective.

## Permissions, cumul et délégations

R02 demande et décide côté groupe ; il ne consent jamais à la place d’un Owner, même s’il cumule ce rôle localement : dans ce cas, la demande et le consentement sont deux décisions tracées, exercées dans deux contextes distincts de « Mes rôles ». Il ne devient pas propriétaire de l’école rattachée et n’accède pas à ses dossiers individuels.

## Validation directe et par email

Le consentement de l’Owner suit les deux interrupteurs configurés pour cette opération : directe dans SMS PRO ou lien personnel par email, selon la politique. La première décision valable clôture la demande pour la version présentée ; une refonte de la portée crée une nouvelle version à consentir. Refus de l’Owner : la demande est close, l’école reste indépendante et le refus est conservé.

## Exemple de travail

Karim demande à Atlas Démonstration un rattachement « effectifs + finances » pour 12 mois. L’Owner d’Atlas accepte les effectifs et refuse les finances, avec le motif « autonomie tarifaire ». Le rattachement s’active sur les effectifs seuls : Atlas apparaît dans les effectifs du groupe, jamais en finance, et son refus financier reste visible au détail du rattachement.

## Variantes selon la taille

Groupe d’une seule école : le rattachement et le consentement peuvent porter sur la même personne physique, avec deux traces contextuelles distinctes. Grand groupe : chaque école garde sa portée propre et un refus partiel ne bloque pas les autres rattachements.

## Erreurs, notifications, historique et mobile

École déjà rattachée : la demande est refusée et propose d’ouvrir le rattachement existant. Consentement expiré avant activation : nouvelle demande requise, aucun rattachement implicite. Notifications : Owner à chaque étape, responsables de groupe à l’activation, propriétaire du groupe au refus ou au retrait. Historique complet des consentements conservé. Mobile : cartes par école, détail en panneau plein écran.

## Contrôles de recette

1. Faire refuser le volet finances par un Owner : vérifier qu’aucun montant de cette école n’apparaît ni en ligne ni en total, et que le refus est au journal.
2. Révoquer un rattachement actif : l’école disparaît du tableau de bord et des exports suivants dès l’actualisation ; un export déjà téléchargé n’est pas modifié ni rappelé.
3. Tenter d’accepter sans preuve de consentement ou avec un consentement sur une ancienne portée : refus, demande conservée en attente d’une nouvelle version.
4. Rejouer les cinq essais communs du dossier.

## Continuer vers

- BP-GRP-008 · Gestion mandats
- BP-GRP-001 · Tableau de bord groupe

---

