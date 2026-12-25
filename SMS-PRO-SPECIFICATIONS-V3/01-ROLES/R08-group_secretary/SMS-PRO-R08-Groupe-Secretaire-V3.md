# Secrétaire du groupe

R08 · group_secretary · Espace groupe scolaire · Version 3 pour examen

Le secrétaire du groupe tient la correspondance et la coordination administrative : il enregistre les demandes familiales et leurs écoles concernées, les achemine vers les services locaux, suit les réponses, prépare les dossiers de rattachement transmis au propriétaire et publie les annonces courantes après vérification des destinataires. Il ne décide ni un rattachement, ni une admission, ni une politique ; il prépare, transmet et archive avec références.

## Identité du rôle

| Élément | Définition pour R08 |
|---|---|
| Numéro et identifiant | R08 · `group_secretary` |
| Espace | Groupe scolaire (`/group`) |
| Objectif principal | Coordination et traçabilité des échanges entre le groupe, les écoles et les familles : dossiers suivis, correspondances archivées, rendez-vous et transmissions sans perte ni doublon |
| Supérieur éventuel | Propriétaire du groupe (R02) ; coordination quotidienne avec R03 |
| Collaborateurs | Secrétaires et admissions des écoles (R14, R15), directeur du groupe (R03), responsable administratif (R06) |
| Relations externes | Familles pour les demandes coordonnées (réponse transmise par l’école concernée) |

## Responsabilités

- **Principales** : enregistrer chaque demande reçue au groupe avec sa référence, les écoles concernées et le demandeur ; acheminer vers les admissions locales et suivre leur réponse jusqu’à information de la famille par l’école ; préparer les demandes de rattachement (motif, portée proposée) transmises à R02 pour décision ; publier les annonces courantes après récapitulatif des destinataires ; archiver les correspondances avec leurs références.
- **Secondaires** : rendez-vous de coordination entre écoles transmis aux agendas concernés ; rappels d’échéances (rattachements expirants, dossiers en attente).
- **Cumulable** avec un secrétariat local (R14) : contextes séparés ; un dossier de groupe ne donne aucun accès aux dossiers locaux au-delà de la correspondance transmise.
- **Interdits** : décider un rattachement (droits `group.links.request/decide` réservés à R02 dans ce dossier — voir arbitrages), accéder aux finances, gérer les mandats, publier une politique commune, décider une admission, modifier une donnée d’école.

## Cycle de vie du rôle

Attribution par R02 ; activation directe ou email ; suspension et révocation par R02 — les dossiers en cours sont réaffectés avec leur référence et leur historique de transmission ; les champs obligatoires (référence du dossier, écoles concernées, destinataire de transmission) restent exigés à chaque acheminement.

## Première connexion

Arrivée sur le tableau de bord administratif : dossiers en attente de réponse locale, rattachements en attente de décision de R02, annonces à publier, correspondances non archivées. « Mes rôles » distingue le contexte groupe des contextes locaux.

## Navigation complète

Tableau de bord groupe, Admissions groupe (suivi des dossiers coordonnés), Communication groupe, Politiques communes (lecture), Export CSV groupe (admissions agrégées, voir arbitrages).

## Organisation selon la taille du groupe

- **Groupe d’une seule école** : coordination entre le groupe et cette école, souvent en cumul avec son secrétariat local — deux contextes, deux traces.
- **Groupe moyen** : dossiers multi-écoles coordonnés avec R06.
- **Grand groupe** : file unique des demandes avec échéances, préparation des rattachements en série pour R02.

## Le cas filé Horizon Démonstration

Une famille candidate à DEMO1 et DEMO2 pour deux enfants écrit au groupe. Nadia (R08) enregistre la référence DEMANDE-2027-0142 avec les deux écoles, transmet à chaque admissions locale, rapproche un doublon de pièce jointe sur le dossier initial, suit les deux réponses et archive la correspondance complète. Les décisions d’admission restent aux écoles ; Nadia n’a rien décidé.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Tableau de bord groupe | AUTORISÉ (vues administratives) | NON APPLICABLE | INTERDIT | NON APPLICABLE | INTERDIT | CONDITIONNEL (admissions agrégées) |
| Admissions groupe | AUTORISÉ (suivi coordonné) | Dossiers de coordination : enregistrer | CONDITIONNEL (suivi, jamais la décision locale) | INTERDIT | INTERDIT | CONDITIONNEL (agrégats consentis, sans nominatif) |
| Communication groupe | AUTORISÉ | AUTORISÉ | CONDITIONNEL (brouillon) | Publier : CONDITIONNEL (annonces courantes, destinataires vérifiés) | Archiver ses brouillons : AUTORISÉ | NON APPLICABLE |
| Politiques communes | AUTORISÉ | INTERDIT | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |
| Rattachements écoles | AUTORISÉ (lecture) | Préparer les demandes : AUTORISÉ | CONDITIONNEL (préparation non transmise) | INTERDIT (décision : R02) | INTERDIT | NON APPLICABLE |
| Finance, RH détaillée, mandats | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |
| Journal d’audit | AUTORISÉ (ses transmissions) | INTERDIT | INTERDIT | NON APPLICABLE | INTERDIT | NON APPLICABLE |

## Deux interrupteurs par opération

R08 ne reçoit aucun visa métier : les décisions préparées (rattachement, politique) sont transmises à R02 qui décide selon le canal configuré. La publication d’une annonce courante est directe après récapitulatif ; une annonce engageant une décision est transmise au décideur compétent.

## Décision, exécution et notification

Chaque dossier coordonné garde une référence unique du groupe rattachée aux références locales ; un doublon est rapproché du dossier initial, jamais créé en second dossier silencieux. Les transmissions, réponses et archivages sont journalisés avec destinataires et dates.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R08

- La fiche source mentionne « décider un rattachement » parmi les raccourcis de R08 tout en excluant les droits `links.request/decide` : V3 tranche pour la préparation et la transmission, décision réservée à R02 après consentement de l’Owner. Décision propriétaire souhaitée si une délégation de demande est voulue.
- L’export admissions de R08 n’apparaît pas dans sa liste de droits de référence mais figure parmi les acteurs de l’écran source : V3 l’accorde en CONDITIONNEL sur les agrégats consentis sans nominatif, tracé comme proposition à confirmer.

## Origine et suivi

Blueprint §05-R08, §09 ; V2 fiche « Secrétaire du groupe ». Suivi V3 : R08 produit pour examen après R07 ; clôture de l’espace groupe (R02–R08).

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de fiche |
| 02 Utilité | Décision attendue par fiche |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé |
| 06 Petite école | Variantes des fiches |
| 07 Grande école | Variantes des fiches |
| 08 Groupe | Tout le dossier |
| 09 Menu | Navigation complète |
| 10 Pages | Les 5 fiches suivantes |
| 11 Présentation | Parcours des fiches |
| 12 Indicateurs | BP-GRP-001 vues administratives |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations par action |
| 19 Calculs | Rapprochement des doublons |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Correspondances archivées |
| 28 Exports | BP-GRP-011 admissions agrégées |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Tableau de bord groupe

BP-GRP-001 · Espace groupe / Pilotage

`/group`

Quels dossiers attendent une réponse locale, quelles demandes attendent R02 et quelles annonces restent à publier ?

## Définition et objectif

Vue de coordination de R08 : dossiers transmis en attente, rattachements préparés en attente de décision, annonces courantes, correspondances à archiver.

## Parcours et présentation

Files par état (à transmettre, en attente de réponse, à archiver, à publier), indicateurs d’admissions agrégés.

Recherche et ordre • Échéance croissante, référence.

Informations à afficher • Établissements, admissions en cours, annonces récentes, rattachements en attente.

Téléphone • Cartes par dossier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Référence de dossier | Oui pour enregistrer | Référence groupe unique | Doublon rapproché, jamais second dossier |
| Écoles concernées | Oui | Rattachements actifs | École inconnue refusée |
| Échéance de suivi | Oui | Date future ou aujourd’hui | Passée refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Enregistrer une demande | Crée la référence et prépare la transmission | Écoles nommées obligatoires |
| Transmettre | Achemine au service local compétent avec la référence | Aucune décision attachée |
| Préparer un rattachement | Dossier complet pour R02 | Aucun effet tant que R02 n’a pas décidé |
| Publier une annonce | Formulaire de communication | Récapitulatif des destinataires |

## Règle de décision

Une demande sans école concernée nommée ou sans destinataire local identifiable reste en préparation, jamais transmise au hasard.

Habilitation • Enregistrer, transmettre, préparer, publier les annonces courantes ; décider : INTERDIT.

Destinataires • Services locaux à la transmission ; R02 aux dossiers préparés ; famille via l’école répondante.

## Permissions, cumul et délégations

Coordination seule ; le cumul local ne donne aucun accès supplémentaire au groupe.

## Validation directe et par email

NON APPLICABLE — les décisions préparées sont prises par leurs titulaires selon leurs canaux.

## Variantes selon la taille

École unique : coordination groupe-école. Grand groupe : file unique priorisée par échéance.

## Exemple de travail

DEMANDE-2027-0142 : deux écoles, deux transmissions, une pièce en doublon rapprochée, réponses suivies jusqu’à archivage.

## Erreurs, notifications, historique et mobile

Transmission en échec : dossier conservé avec motif et relance possible. Notifications aux services et à R02. Historique complet. Mobile : cartes par dossier.

## Contrôles de recette

1. Demande sans école : enregistrement refusé.
2. Doublon : rapprochement sur la référence initiale visible.
3. Transmission échouée relancée sans second dossier.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-002 · Admissions groupe
- BP-GRP-003 · Communication groupe

---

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

# Communication groupe

BP-GRP-003 · Espace groupe / Communication

`/group/communication`

Quelle annonce courante publier après vérification des écoles et des destinataires ?

## Définition et objectif

Publication des annonces courantes du groupe (coordination, échéances, informations pratiques) après récapitulatif des destinataires par école. Les annonces engageant une décision sont transmises au décideur compétent.

## Parcours et présentation

Liste, formulaire, récapitulatif, détail d’acheminement et archivage des correspondances liées.

Recherche et ordre • Date, priorité, état.

Informations à afficher • Annonce, écoles cibles, canal, date, résultat.

Téléphone • Cartes ; formulaire en une colonne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre | Oui | 4 à 160 caractères | « Le titre de l’annonce est requis (4 à 160 caractères) » |
| Contenu | Oui | 10 à 5 000 caractères | « Le contenu de l’annonce est requis (10 à 5 000 caractères) » |
| Écoles cibles | Oui | Rattachements actifs | Aucune cible refusée |
| Rendez-vous lié | Non | Date/heure du fuseau du groupe si applicable | Passé refusé |
| Destinataires | Calculé | Par école avant envoi | Cible retirée : blocage |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouvelle annonce | Formulaire sans écrire | Droit de création |
| Publier | Récapitulatif lu puis émission | Annonces courantes seulement |
| Transmettre au décideur | Envoie le dossier à R02/R03 selon le domaine | Aucune publication |
| Archiver | Classe l’annonce et sa correspondance | Historique conservé |

## Règle de décision

Publier fige le texte et les destinataires ; une annonce qui annonce une décision non rendue est transmise, jamais publiée.

Habilitation • Créer et publier les annonces courantes ; archiver ses brouillons et correspondances.

Destinataires • Écoles cibles ; décideur compétent sur les transmissions.

## Permissions, cumul et délégations

Coordination et diffusion courante ; aucune gouvernance.

## Validation directe et par email

Publication directe après récapitulatif ; les décisions transmises suivent les canaux de leurs titulaires.

## Variantes selon la taille

École unique : ses destinataires. Grand groupe : contrôle par école et relances ciblées.

## Exemple de travail

Annonce « Réunion de coordination des secrétariats le 20/01/2027 » publiée aux écoles rattachées avec rendez-vous lié ; accusés archivés.

## Erreurs, notifications, historique et mobile

Échec partiel visible par école. Double clic sans doublon. Correspondances archivées avec l’annonce. Mobile : récapitulatif avant Publier.

## Contrôles de recette

1. Annonce annonçant une décision non rendue : transmission forcée, publication impossible.
2. Cible retirée pendant la rédaction : blocage, texte conservé.
3. Rendez-vous passé refusé.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe

---

# Politiques communes

BP-GRP-007 · Espace groupe / Politiques

`/group/policies`

Quelles règles communes appliquer aux correspondances en cours, en lecture ?

## Définition et objectif

Lecture des politiques pour instruire les dossiers coordonnés (délais, documents, circuits) sous la version en vigueur. R08 ne publie, ne déroge et ne décide rien.

## Parcours et présentation

Liste des politiques et versions applicables aux échanges.

Recherche et ordre • Effet croissant.

Informations à afficher • Politique, version, portée, date d’effet.

Téléphone • Cartes politique.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Politique | Oui | Version à la date du dossier | Future marquée « à venir » |
| Dossier lié | Pour signaler | Référence de coordination | Sans référence : signalement impossible |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir la politique | Texte et versions | Lecture seule |
| Signaler au décideur | Transmet la friction avec référence | Aucune dérogation créée |

## Règle de décision

La version en vigueur à la date de la demande gouverne son instruction ; une version future ne s’applique pas rétroactivement.

Habilitation • Lecture seule.

Destinataires • Décideur compétent sur les frictions signalées.

## Permissions, cumul et délégations

Aucun droit de gestion des politiques.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : ses politiques. Grand groupe : portées par domaine comparées.

## Exemple de travail

Dossier instruit sous la politique « pièces avant le 28/02 » v2 entrée en vigueur le 01/01/2027 ; une demande de décembre reste sous la v1, friction signalée si blocage.

## Erreurs, notifications, historique et mobile

Version future distinguée. Signalements journalisés. Mobile : cartes.

## Contrôles de recette

1. Version future jamais appliquée à un dossier ancien.
2. Tentative de dérogation par R08 : refus.
3. Signalement lié à la référence du dossier.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe

---

# Export CSV groupe

BP-GRP-011 · Espace groupe / Exports

`/group/export`

Quel état de coordination télécharger, en agrégats sans aucun nominatif ?

## Définition et objectif

Export des volumes de coordination et d’admissions agrégées consenties pour les listes de suivi (échéances, écoles, états). Aucun document nominatif, aucun autre domaine.

## Parcours et présentation

Domaine admissions agrégées, écoles, période, état des dossiers coordonnés, aperçu, récapitulatif.

Recherche et ordre • Échéance, état / aperçus prêts.

Informations à afficher • Période, écoles, états, lignes.

Téléphone • Sections empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaine | Oui | Admissions agrégées pour R08 | Autre domaine absent |
| Écoles | Oui | Rattachements actifs | Retirée : exclue au récapitulatif |
| Période | Oui | Bornes incluses | Incohérente refusée |
| Contenu | Contrôlé | Volumes et références de coordination | Nom ou pièce nominative impossible par construction |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu données | Premières lignes du périmètre | Droit de lecture |
| Exporter CSV | Périmètre relu puis téléchargement | CONDITIONNEL (voir arbitrages) ; lignes confirmées |
| Réinitialiser | Valeurs par défaut | Aucune écriture |

## Règle de décision

Le fichier égale l’aperçu relu ; les correspondances nominatives restent dans les dossiers, jamais dans l’export de groupe.

Habilitation • Export conditionnel des agrégats consentis, sans nominatif.

Destinataires • Aucun envoi automatique ; export journalisé.

## Permissions, cumul et délégations

Agrégats seulement ; les dossiers locaux restent en contexte école.

## Validation directe et par email

NON APPLICABLE — confirmation dans la page.

## Variantes selon la taille

École unique : sa liste de suivi. Grand groupe : exclusions détaillées par école.

## Exemple de travail

Liste des dossiers en attente au 15/01/2027 : références de coordination et échéances par école, aucun nom de famille.

## Erreurs, notifications, historique et mobile

Périmètre vide : refus motivé. Échec : aucun fichier partiel. Journal des exports. Mobile : aperçu en cartes.

## Contrôles de recette

1. Fichier témoin : aucune donnée nominative.
2. Domaine finance par URL : refus.
3. Références de coordination égales à l’aperçu relu.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-002 · Admissions groupe
