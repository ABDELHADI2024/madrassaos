# Surveillant

R19 · surveillant · Espace établissement · Version 3 pour examen

Le surveillant est l’œil du terrain dans son secteur affecté et ses classes autorisées : il fait l’appel quand il est désigné, note retards et absences avec l’heure et le motif communiqué, signale les incidents, puis transmet tout au surveillant général. Il ne statue sur rien seul : valider une absence ou un incident exige l’approbation du surveillant général.

## Identité du rôle

| Élément | Définition pour R19 |
|---|---|
| Numéro et identifiant | R19 · `surveillant` |
| Espace | Établissement (`/school/attendance`) |
| Objectif principal | Des signalements exacts, datés et transmis dans le secteur affecté |
| Supérieur éventuel | Surveillant général (R18) ou directeur |
| Collaborateurs | Enseignants des classes affectées, secrétaire, agents de sécurité |
| Relations externes | Élèves sur le terrain ; familles jamais destinataires directs des signalements |

## Responsabilités

- **Principales** : prendre les présences des classes affectées aux créneaux désignés ; surveiller cours, entrées/sorties et récréations de son secteur ; signaler absences, retards et incidents au surveillant général avec heure et motif communiqué.
- **Secondaires** : listes d’absences du jour de ses classes pour préparer l’accueil.
- **Cumulable** avec surveillant général (R19 + R18) : les signalements comme R19 et les décisions comme R18 restent deux étapes tracées.
- **Interdits** : valider seul une absence ou un incident, accéder aux classes hors affectation, accéder aux finances, modifier les notes, décider une sanction.

## Cycle de vie du rôle

Affectation par le surveillant général ou le directeur (secteur, classes, créneaux, dates) ; suspension/révocation par la même autorité — les signalements en attente sont transmis tels quels ; champs obligatoires (heure, motif communiqué, créneau) exigés à chaque signalement.

## Première connexion

Arrivée sur ses présences : classes affectées du jour, absences à signaler, signalements en attente de traitement par le R18.

## Navigation complète

Tableau de bord, Présences (appel et signalements). Aucun autre module métier.

## Organisation selon la taille de l’école

- **Petite école** : un surveillant unique, souvent aussi surveillant général en cumul tracé.
- **École moyenne** : secteurs par niveau.
- **Grande école** : secteurs et créneaux multiples, coordination du R18.

## Le cas filé DEMO1

À 8 h 02, un élève de 6e B arrive en retard dans le secteur de Nadia (surveillante). Elle choisit son secteur, la classe et le créneau, note 8 h 02 et le motif communiqué (« bus en retard »), puis transmet au surveillant général. Le suivi de présence affiche le retard en attente de traitement ; un second signalement du même créneau par l’enseignant est rapproché du premier au lieu de créer un doublon.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Présences des classes affectées | AUTORISÉ | Appel : AUTORISÉ | CONDITIONNEL (correction tracée avant transmission) | INTERDIT | INTERDIT | CONDITIONNEL (ses classes) |
| Absences et retards | AUTORISÉ (ses classes) | Signaler : AUTORISÉ | CONDITIONNEL (avant traitement R18) | INTERDIT (R18 statue) | INTERDIT | CONDITIONNEL |
| Incidents signalés | AUTORISÉ (les siens) | Signaler : AUTORISÉ | CONDITIONNEL (avant instruction) | INTERDIT | INTERDIT | INTERDIT |
| Autres classes et domaines | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

NON APPLICABLE aux signalements de terrain : transmettre n’est pas un visa. Les décisions du surveillant général suivent leurs canaux propres.

## Décision, exécution et notification

Signalement horodaté, sectorisé, transmis ; le traitement par R18 est visible en état (reçu, instruit, statué) sans que le surveillant modifie la décision.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R19

La liste des classes affectées est la frontière dure du rôle : hors affectation, consultation et signalement sont refusés, y compris par URL directe.

## Origine et suivi

Blueprint §05-R19, §09 ; V2 fiche « Surveillant » et parcours « Signaler un retard ». Suivi V3 : R19 produit pour examen après R18.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé retard |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucun accès groupe |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages SURV ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Secteur du jour |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de transmission |
| 19 Calculs | Rapprochement des doublons |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Signalements horodatés |
| 28 Exports | Présences de ses classes seulement |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Secteur du jour

<!--ID:SURV-01-->
<!--NAV:Pages surveillant-->

`/school/attendance`

Quelles classes et quels créneaux sont les miens aujourd’hui, et que reste-t-il à signaler ?

## Définition et objectif

Point de départ du surveillant : ses classes affectées et créneaux du jour, absences détectées, signalements en attente de traitement par le surveillant général.

## Parcours et présentation

Cartes par créneau et classe de son secteur, alertes d’appel manquant et d’absence sans signalement.

Recherche et ordre • Horaire croissant.

Informations à afficher • Classes affectées, absences du jour, signalements en attente.

Téléphone • Cartes par créneau, signalement en deux touches.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Secteur / classe | Lecture | Affectation en vigueur | Hors affectation : absent des choix |
| Créneau | Oui pour signaler | Créneaux du jour de ses classes | Hors créneau refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Appeler une présence | Ouvre l’appel de la classe | Classe affectée seulement |
| Signaler un retard/une absence | Formulaire de signalement | Heure et motif exigés |
| Signaler un incident | Formulaire transmis au R18 | Faits datés |
| Voir le suivi | État de traitement par R18 | Lecture seule |

## Règle de décision

Le surveillant signale ; il ne statue jamais. Tout signalement part au surveillant général avec son contexte complet.

Habilitation • Lire et signaler dans ses classes affectées seulement.

Destinataires • Surveillant général à chaque transmission ; enseignants concernés en copie d’information selon la règle.

## Permissions, cumul et délégations

Frontière dure : classes affectées et créneaux désignés.

## Validation directe et par email

NON APPLICABLE — transmission de terrain.

## Variantes selon la taille

Petite école : toutes les classes du surveillant unique. Grande école : secteur et créneaux restreints.

## Exemple de travail

À 8 h, secteur cour B : 6e B et 5e A à appeler, un retard signalé à 8 h 02 en attente de traitement, un incident de récréation transmis à 10 h 15.

## Erreurs, notifications, historique et mobile

Appel manquant visible jusqu’à saisie. Notifications au R18 à chaque transmission. Historique de ses signalements consultable. Mobile : signalement rapide par carte.

## Contrôles de recette

1. Appeler une classe hors affectation : refus.
2. Signalement transmis : état « en attente » visible sans modification possible du statut.
3. Créneau passé sans appel : alerte nommée.
4. Rejouer les cinq essais communs.

## Continuer vers

- SURV-02 · Appel et signalements

---

# Appel et signalements

<!--ID:SURV-02-->
<!--NAV:Pages surveillant-->

`/school/attendance`

Qui est présent, qui est en retard ou absent, et que transmettre au surveillant général maintenant ?

## Définition et objectif

Saisie des présences pour les classes affectées et formulation des signalements (retard, absence, incident) avec heure, motif communiqué et secteur, transmis au surveillant général pour instruction.

## Parcours et présentation

Liste d’appel par classe avec états par élève, formulaire de signalement rapide, file de ses transmissions et de leurs états.

Recherche et ordre • Ordre de la classe, horaire.

Informations à afficher • Classe, créneau, états, heure, motif communiqué, transmissions.

Téléphone • Liste d’appel tactile par élève.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe et créneau | Oui | Affectation en vigueur | Hors affectation refusé |
| État par élève | Oui | Présent, retard, absent | État hors liste refusé |
| Heure d’arrivée | Si retard | HH:MM du créneau | Incohérente signalée |
| Motif communiqué | Si retard/absence/incident | Texte court de la justification orale ou des faits | Vide refusé pour un incident |
| Secteur | Calculé | Affectation du surveillant | Jamais saisi librement |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Valider l’appel | Transmet la présence de la classe | Classe affectée seulement |
| Signaler | Envoie retard, absence ou incident horodaté | R18 destinataire unique |
| Corriger avant traitement | Modifie son signalement non encore instruit | Après instruction : complément seulement |
| Voir l’absence du jour | Liste de ses classes | Lecture seule |

## Règle de décision

Choisir son secteur, la classe et le créneau ; noter l’heure et le motif communiqué puis transmettre au surveillant général. Un second signalement du même créneau est rapproché du premier, jamais dupliqué.

Habilitation • Appeler et signaler dans ses classes ; valider seul une absence ou un incident : INTERDIT.

Destinataires • Surveillant général sur chaque transmission ; enseignant de la classe informé selon la règle.

## Permissions, cumul et délégations

Aucun pouvoir de validation ; le cumul R18 traite ses signalements en contexte général séparé.

## Validation directe et par email

NON APPLICABLE — signalement tracé, décision au R18.

## Variantes selon la taille

Petite école : appels de toutes les classes par le surveillant unique. Grande école : créneaux courts par secteur.

## Exemple de travail

Retard de 8 h 02 en 6e B (motif « bus ») transmis à 8 h 03 ; le signalement de l’enseignant pour le même créneau est rapproché du premier avec les deux sources conservées.

## Erreurs, notifications, historique et mobile

Doublon rapproché nommé. Heure incohérente avec le créneau signalée avant envoi. Historique des transmissions. Mobile : appel tactile, signalement en moins d’une minute.

## Contrôles de recette

1. Valider une absence par R19 seul : impossible, bouton absent et refus par URL.
2. Double signalement même créneau : rapprochement avec les deux sources.
3. Corriger après instruction R18 : complément seulement, décision intacte.
4. Rejouer les cinq essais communs.

## Continuer vers

- SURV-01 · Secteur du jour

---

# Annexe — Écrans du surveillant et points de vue R19

<!--ID:SURV-ANNEXE-->
<!--NAV:Pages surveillant-->

| Code | Écran | Point de vue Surveillant |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page SURV-01 ; ses classes seulement |
| BP-SCH-012 | Présences et absences | Page SURV-02 ; appel et signalements |
| BP-SCH-018 | Discipline et vie scolaire | Signalements transmis uniquement, aucune décision |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.
