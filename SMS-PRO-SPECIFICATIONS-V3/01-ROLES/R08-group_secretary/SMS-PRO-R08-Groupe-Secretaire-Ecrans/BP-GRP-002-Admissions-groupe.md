# Admissions groupe

BP-GRP-002 · Espace groupe / Admissions

`/group/admissions`

Quels dossiers coordonnés attendent quelle école, avec quelle référence et quelle échéance de réponse ?

## Définition et objectif

Suivi des demandes familiales coordonnées par le groupe : volumes par école et références de coordination, sans accès aux dossiers nominatifs des écoles ni à leurs décisions.

## Parcours et présentation

Tableau des dossiers coordonnés par école concernée avec état de transmission et de réponse, volumes d’admissions agrégés.

Recherche et ordre • Échéance de réponse croissante.

Informations à afficher • École, référence groupe, état, échéance, volumes.

Téléphone • Cartes par dossier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Référence groupe | Oui | Unique, rapprochée des références locales | Doublon signalé avant création |
| Écoles concernées | Oui | Au moins une école rattachée | Inconnue refusée |
| Pièces transmises | Selon demande | Liste des pièces, jamais le dossier complet de l’école | Pièce d’une autre famille refusée en rapprochement |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Transmettre / relancer | Achemine ou relance vers le service local | Référence conservée ; relance sans doublon |
| Voir les volumes | Agrégats de l’école | Aucun nominatif |
| Exporter CSV | Agrégats consentis sans nominatif | CONDITIONNEL (voir arbitrages) ; lignes confirmées |
| Archiver la correspondance | Classe demande, transmission et réponse | Décision locale jointe par référence seulement |

## Règle de décision

La réponse d’une école est transcrite par sa référence et sa date ; R08 ne la modifie pas et n’annonce jamais une décision que l’école n’a pas rendue.

Habilitation • Enregistrer, transmettre, relancer, archiver les correspondances ; décider une admission : INTERDIT.

Destinataires • Services admissions locaux ; famille via l’école ; R02/R06 sur les blocages.

## Permissions, cumul et délégations

Coordination sans accès nominatif ; le cumul local R15 s’exerce en contexte école.

## Validation directe et par email

NON APPLICABLE — transmission tracée ; les décisions locales suivent leurs circuits.

## Variantes selon la taille

École unique : ses dossiers coordonnés. Grand groupe : multi-écoles rapprochés par famille sans fusion des dossiers locaux.

## Exemple de travail

DEMANDE-2027-0142 transmise à DEMO1 le 05/01 et à DEMO2 le 06/01 ; réponse DEMO1 le 09/01 transcrite par référence, DEMO2 relancée le 12/01.

## Erreurs, notifications, historique et mobile

Réponse absente à l’échéance : relance tracée, jamais décision supposée. Pièce en doublon rapprochée. Notifications aux services et archivage complet. Mobile : cartes par dossier.

## Contrôles de recette

1. Doublon de demande : même référence rendue, aucun second dossier.
2. Réponse locale transcrite sans modification du libellé de décision.
3. Export sans nom de candidat ni pièce nominative.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-011 · Export CSV groupe

---

