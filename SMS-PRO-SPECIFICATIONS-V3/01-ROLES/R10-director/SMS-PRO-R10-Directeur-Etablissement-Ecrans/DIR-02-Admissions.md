# Admissions

<!--ID:DIR-02-->
<!--NAV:Pages du propriétaire-->

`/school/admissions`

Le dossier est-il complet, la place existe-t-elle encore, et quelle décision datée rendre à la famille ?

## Définition et objectif

Décision des candidatures complètes transmises par les admissions (R15) et le secrétariat (R14) : accepter, refuser avec motif, inscrire en liste d’attente ordonnée. La décision déclenche l’inscription, l’information de la finance et l’accueil en classe.

## Parcours et présentation

File des dossiers complets avec places restantes par classe en temps réel, détail du dossier et de ses pièces, historique des demandes de complément.

Recherche et ordre • Date de complétude croissante, équité de file.

Informations à afficher • Candidat (selon habilitation), classe demandée, pièces, places, décisions antérieures de fratrie.

Téléphone • Cartes dossier avec place et décision principales.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Décision | Oui | Acceptée, refusée, liste d’attente | Décision hors liste refusée |
| Classe d’affectation | Oui si acceptée | Classe avec place revérifiée au clic | Place pourvue entre-temps : refus avec la place suivante proposée |
| Motif de refus | Oui si refus | 10 à 1 000 caractères | Refus non motivé impossible |
| Rang de liste d’attente | Calculé | Ordre de complétude daté | Jamais réordonné en silence |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Accepter | Attribue la place et déclenche l’inscription | Place revérifiée ; double clic = même attribution |
| Refuser | Clôt avec motif transmis à la famille via l’école | Notification aux admissions |
| Mettre en attente | Classe dans la liste datée | Rang affiché à la famille selon la règle de l’école |
| Demander un complément | Renvoie au service émetteur avec les pièces manquantes nommées | Le dossier sort de la file de décision |

## Règle de décision

Seul un dossier complet est décidable. L’attribution d’une place est atomique : deux décisions simultanées ne pourvoient jamais la même dernière place. Une fratrie n’ouvre aucun droit automatique hors la règle configurée de l’école.

Habilitation • Décider : le directeur (ou l’Owner exerçant) ; préparer : R15/R14.

Destinataires • Famille via l’école, admissions, finance (frais à facturer), classe d’accueil.

## Permissions, cumul et délégations

La décision peut être déléguée par l’Owner dans une borne datée ; le délégataire ne décide jamais ses propres dossiers familiaux en conflit déclaré selon la règle de l’école.

## Validation directe et par email

Décision selon le canal configuré de l’école ; première décision valable par version du dossier.

## Variantes selon la taille

Petite école : le directeur-enseignant décide peu de dossiers. Grande école : file par cycle, délégations par campagne.

## Exemple de travail

141 candidatures pour 96 places : 88 acceptations jusqu’à la dernière place de 6e B, 12 en attente numérotée, 11 refus pour pièces manquantes après un complément resté sans réponse à l’échéance.

## Erreurs, notifications, historique et mobile

Place pourvue entre l’ouverture et le clic : refus expliqué, proposition de la classe suivante ou de la liste d’attente, saisie conservée. Notifications à la famille et aux services. Historique complet des décisions. Mobile : décision en panneau avec place revérifiée affichée.

## Contrôles de recette

1. Double acceptation simultanée sur la dernière place : une seule attribution.
2. Décision sur dossier incomplet : refus avec les pièces manquantes nommées.
3. Refus sans motif : impossible à enregistrer.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-04 · Élèves et classes
- DIR-05 · Vie scolaire et discipline

---

