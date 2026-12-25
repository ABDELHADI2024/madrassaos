# Responsable administratif du groupe

R06 · group_administration · Espace groupe scolaire · Version 3 pour examen

Le responsable administratif du groupe prépare la rentrée à l’échelle du groupe : il recense les capacités, les dossiers incomplets et les besoins en personnel, fait compléter les manques par les services locaux, et transmet à la direction une liste datée des points bloquants avec responsables. Il publie les annonces administratives et exporte les états d’admissions et de RH consentis ; il ne décide aucune admission nominative et n’accède à aucune donnée financière.

## Identité du rôle

| Élément | Définition pour R06 |
|---|---|
| Numéro et identifiant | R06 · `group_administration` |
| Espace | Groupe scolaire (`/group`) |
| Objectif principal | Consolider l’administration : admissions agrégées, RH agrégée, communication administrative, points bloquants de rentrée suivis avec les écoles |
| Supérieur éventuel | Propriétaire du groupe (R02) ; coordination avec R03 |
| Collaborateurs | Responsables admissions (R15) et RH (R16) des écoles, secrétaire du groupe (R08), directeurs locaux |
| Relations externes | Families via les secrétariats des écoles (aucun contact direct hors mandat) |

## Responsabilités

- **Principales** : lire admissions et RH agrégés consentis ; recenser capacités, dossiers incomplets et besoins en personnel par école ; relancer les services locaux pour compléter les manques avec échéances ; transmettre la liste des points bloquants (responsable, date) à R03/R02 ; publier les annonces administratives de groupe ; exporter admissions et RH agrégés.
- **Secondaires** : suivi des échéances de contrats en agrégats, préparation des rentrées et passages d’année à l’échelle du groupe.
- **Cumulable** avec un rôle local administratif (R13–R16) : contextes séparés ; un transfert de candidature entre écoles conserve son origine et exige l’accord prévu côté école destinataire.
- **Interdits** : gérer les mandats, publier une politique commune, demander ou décider un rattachement, accéder aux finances, consulter une fiche salariale ou un dossier nominatif d’admission au titre du groupe.

## Cycle de vie du rôle

Attribution par R02 sur les domaines admissions et RH consentis ; activation directe ou email ; suspension/révocation par R02 — les relances en cours sont réaffectées à R08 ou au successeur ; champs obligatoires (école, échéance, responsable local) exigés pour chaque point bloquant créé.

## Première connexion

Arrivée sur le tableau de bord restreint à l’administratif : admissions en cours, dossiers incomplets signalés, annonces récentes, échéances de contrats en agrégats. Les écoles sans remontée sont nommées « non renseignées ».

## Navigation complète

Tableau de bord groupe, Admissions groupe, RH groupe, Communication groupe, Politiques communes (lecture), Export CSV groupe (admissions, RH). Aucun accès Finance, mandats, rattachements en décision, pédagogie détaillée.

## Organisation selon la taille du groupe

- **Groupe d’une seule école** : préparation de sa rentrée, souvent en cumul avec le rôle local correspondant — traces distinctes.
- **Groupe moyen** : recensement comparé des capacités et des manques.
- **Grand groupe** : liste de points bloquants priorisée par échéance, instruite avec R08.

## Le cas filé Horizon Démonstration

Préparation de la rentrée 2027-2028 : DEMO1 déclare 96 places en 6e pour 141 candidatures et 18 dossiers incomplets ; DEMO2 déclare 2 postes enseignants vacants. R06 relance les admissions de DEMO1 (échéance 20/01/2027) et la RH de DEMO2, puis transmet à Karim et au directeur du groupe la liste des points bloquants avec responsables et dates. Aucune candidature n’a été transférée sans accord de l’école d’origine.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Tableau de bord groupe | AUTORISÉ (vues administratives) | NON APPLICABLE | INTERDIT | NON APPLICABLE | INTERDIT | CONDITIONNEL (admissions/RH) |
| Admissions groupe | AUTORISÉ (agrégats) | INTERDIT | INTERDIT | INTERDIT | INTERDIT | AUTORISÉ (consenti) |
| RH groupe | AUTORISÉ (agrégats) | INTERDIT | INTERDIT | INTERDIT | INTERDIT | AUTORISÉ (sans données individuelles) |
| Communication groupe | AUTORISÉ | AUTORISÉ | CONDITIONNEL (brouillon) | Publier : AUTORISÉ après récapitulatif | Archiver ses brouillons : AUTORISÉ | NON APPLICABLE |
| Politiques communes | AUTORISÉ | INTERDIT | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |
| Finance groupe | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |
| Mandats et rattachements | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |
| Journal d’audit | AUTORISÉ (ses actions) | INTERDIT | INTERDIT | NON APPLICABLE | INTERDIT | NON APPLICABLE |

## Deux interrupteurs par opération

Aucune validation métier propre à R06 (pas de politique, pas de mandat, pas de rattachement). Les transmissions à R02/R03 (points bloquants) sont des demandes tracées, pas des visas au sens des deux canaux ; l’export est confirmé dans la page.

## Décision, exécution et notification

Chaque point bloquant reçoit une référence, un responsable local nommé, une échéance et un état (ouvert, en réponse, résolu, transmis à la direction). Les relances sont journalisées ; une réponse locale ne modifie la consolidation qu’après sa propre validation côté école.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R06

Aucun arbitrage nouveau ; les transferts de candidatures entre écoles restent soumis à l’accord de l’école d’origine et de destination (circuit admissions côté école).

## Origine et suivi

Blueprint §05-R06, §09 ; V2 fiche « Responsable administratif du groupe ». Suivi V3 : R06 produit pour examen après R05.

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
| 10 Pages | Les 6 fiches suivantes |
| 11 Présentation | Parcours des fiches |
| 12 Indicateurs | BP-GRP-001 vues administratives |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations par action |
| 19 Calculs | Règles de rentrée et d’agrégation |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation des fiches |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Journal et points bloquants |
| 28 Exports | BP-GRP-011 admissions/RH |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Tableau de bord groupe

BP-GRP-001 · Espace groupe / Pilotage

`/group`

Quels dossiers incomplets, quelles capacités et quelles échéances administratives bloquent la rentrée ?

## Définition et objectif

Vue administrative du pilotage : admissions en cours, dossiers incomplets par école, besoins en personnel, annonces récentes, points bloquants datés.

## Parcours et présentation

Cartes admissions/RH, tableau des écoles, file des points bloquants avec responsable local et échéance.

Recherche et ordre • Échéance croissante des points bloquants.

Informations à afficher • Établissements, admissions en cours, effectif personnel, annonces récentes.

Téléphone • Cartes empilées datées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Consentement admissions/RH | Hors domaine : absente |
| Période de rentrée | Oui | Campagne en cours | Close : lecture seule signalée |
| Responsable local | Pour un point bloquant | Personne identifiée côté école | Sans responsable : point non transmissible |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir les admissions | Détail agrégé même période | Aucun dossier nominatif |
| Créer un point bloquant | Demande datée au service local | Référence créée, notification au service |
| Exporter | États admissions/RH | Droit du domaine à l’écran d’export |

## Règle de décision

Un point bloquant sans responsable local nommé ni échéance n’est pas transmis : il reste en préparation chez R06.

Habilitation • Lecture et préparation administratives ; aucune validation métier.

Destinataires • Services locaux sur leurs points ; R03/R02 sur la liste transmise.

## Permissions, cumul et délégations

Périmètre administratif consenti seulement ; le cumul local ne rend aucun dossier individuel visible en contexte groupe.

## Validation directe et par email

NON APPLICABLE — préparation et consultation ; les réponses locales sont validées côté école.

## Variantes selon la taille

École unique : sa préparation de rentrée. Grand groupe : points bloquants priorisés et transmis en liste unique.

## Exemple de travail

18 dossiers incomplets à DEMO1 (pièces manquantes) : point bloquant daté au 20/01/2027 vers les admissions de DEMO1, transmis à la direction dans la liste de rentrée.

## Erreurs, notifications, historique et mobile

École non renseignée nommée, jamais zéro. Notifications aux services locaux et à la direction. Historique des points conservé. Mobile : cartes.

## Contrôles de recette

1. Point sans responsable : transmission impossible, préparation conservée.
2. Réponse locale reçue : consolidation mise à jour à sa validation côté école.
3. Export égal au filtre affiché.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-002 · Admissions groupe
- BP-GRP-005 · RH groupe

---

# Admissions groupe

BP-GRP-002 · Espace groupe / Admissions

`/group/admissions`

Quelles capacités, candidatures et pièces manquantes par école pour boucler la rentrée ?

## Définition et objectif

Agrégats d’admissions consentis pour la préparation des rentrées : capacités, candidatures, admis, dossiers incomplets en volume. Les dossiers nominatifs et les décisions restent dans les écoles.

## Parcours et présentation

Tableau école × niveau avec volumes de dossiers incomplets, filtres statut et campagne.

Recherche et ordre • Dossiers incomplets décroissants.

Informations à afficher • École, niveau, capacité, candidatures, admis, places, incomplets.

Téléphone • Cartes par école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Consentement admissions | Hors domaine absente |
| Niveau | Non | Déclaré | Non enseigné signalé |
| Statut / complétude | Non | Volumes par statut, incomplets comptés | Statut invalide refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir détail | Agrégats de l’école | Aucun nom de candidat |
| Exporter CSV | Volumes filtrés | Droit d’export admissions ; lignes confirmées |
| Filtrer par statut | Volumes du statut | Pagination réinitialisée |

## Règle de décision

Un transfert de candidature entre écoles conserve l’école d’origine dans le volume et exige l’accord des deux écoles avant tout comptage côté destination.

Habilitation • Lire et exporter les agrégats consentis.

Destinataires • Services admissions locaux sur les relances ; direction sur la liste de rentrée.

## Permissions, cumul et délégations

Aucune décision d’admission au titre du groupe ; le cumul local s’exerce en contexte école.

## Validation directe et par email

NON APPLICABLE — consultation et export confirmé dans la page.

## Variantes selon la taille

École unique : sa campagne. Grand groupe : incomplets et tensions comparés par niveau commun.

## Exemple de travail

DEMO1 6e : 96 places, 141 candidatures, 18 dossiers incomplets en volume. Aucun nom n’apparaît à l’écran de groupe.

## Erreurs, notifications, historique et mobile

Campagne non ouverte : mention dédiée. Relances tracées vers les services. Exports journalisés. Mobile : cartes.

## Contrôles de recette

1. Export sans aucun nom ni identifiant de candidat (fichier témoin).
2. Transfert sans accord : volume inchangé côté destination.
3. École hors domaine : exclue et nommée.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-011 · Export CSV groupe

---

# Communication groupe

BP-GRP-003 · Espace groupe / Communication

`/group/communication`

Quelle annonce administrative de rentrée publier, à quelles écoles et à quels destinataires comptés ?

## Définition et objectif

Annonces administratives du groupe (calendriers de rentrée, campagnes de dossiers, échéances communes) avec récapitulatif des destinataires par école.

## Parcours et présentation

Liste, formulaire, récapitulatif, détail d’acheminement.

Recherche et ordre • Date, priorité, état.

Informations à afficher • Annonce, écoles cibles, canal, date, résultat.

Téléphone • Cartes ; formulaire en une colonne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre | Oui | 4 à 160 caractères | « Le titre de l’annonce est requis (4 à 160 caractères) » |
| Contenu | Oui | 10 à 5 000 caractères | « Le contenu de l’annonce est requis (10 à 5 000 caractères) » |
| Écoles cibles | Oui | Rattachements actifs | Aucune cible refusée |
| Destinataires | Calculé | Par école avant envoi | Cible retirée : blocage |
| Date / priorité | Oui | Futur ou aujourd’hui | Valeurs invalides refusées |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouvelle annonce | Formulaire sans écrire | Droit de création |
| Publier | Récapitulatif lu puis émission | Droit de publication |
| Brouillon | Conserve sans publier | Jamais visible |
| Voir annonce | Détail et résultats | Lecture seule |

## Règle de décision

Publier fige texte, écoles et nombres ; un correctif donne une nouvelle annonce liée.

Habilitation • Créer et publier les annonces administratives.

Destinataires • Écoles cibles ; auteur en échec partiel.

## Permissions, cumul et délégations

Annonces administratives seulement ; le reste suit les domaines compétents.

## Validation directe et par email

Publication directe après récapitulatif ; visa éventuel selon la politique du groupe.

## Variantes selon la taille

École unique : ses destinataires. Grand groupe : contrôle par école et relances ciblées.

## Exemple de travail

« Dossiers de réinscription à compléter avant le 28/02/2027 » : destinataires comptés par école avant envoi.

## Erreurs, notifications, historique et mobile

Échec par école visible. Double clic sans doublon. Notifications aux cibles. Historique conservé. Mobile : récapitulatif avant Publier.

## Contrôles de recette

1. Cible retirée pendant la rédaction : blocage, texte conservé.
2. Publication avec récapitulatif non lu : impossible, la confirmation exige l’affichage des nombres.
3. Échec partiel relancé sans republier.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe

---

# RH groupe

BP-GRP-005 · Espace groupe / RH

`/group/hr`

Quels besoins en personnel et échéances agrégées suivre pour la rentrée, sans aucune fiche individuelle ?

## Définition et objectif

Agrégats RH consentis : effectifs, postes vacants, besoins déclarés, échéances de contrats en volumes. Aucun dossier salarié, contrat ou élément de paie n’est lisible au groupe.

## Parcours et présentation

Tableau par école et service avec vacants et échéances en volumes.

Recherche et ordre • Vacants et échéances proches en tête.

Informations à afficher • École, effectif, service, poste vacant, période.

Téléphone • Cartes par école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Consentement RH | Hors domaine absente |
| Service | Non | Déclaré | Inconnu : message dédié |
| Période | Oui | Date de référence | Bornes refusées si incohérentes |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Exporter CSV | Agrégats filtrés | Droit d’export RH ; sans noms ni salaires |
| Filtrer | Recalcule vacants et besoins | Conserve la référence |
| Détail école | Agrégats de l’école | Aucun dossier individuel |

## Règle de décision

Les besoins se lisent à date de référence commune ; sinon les dates restent affichées par école et le total instantané est refusé.

Habilitation • Lire et exporter les agrégats.

Destinataires • Services RH locaux sur les besoins relancés ; direction sur la liste de rentrée.

## Permissions, cumul et délégations

Aucun accès aux dossiers ; le cumul RH local reste en contexte école.

## Validation directe et par email

NON APPLICABLE — consultation et export confirmé dans la page.

## Variantes selon la taille

École unique : ses besoins. Grand groupe : comparaison à date commune seulement.

## Exemple de travail

DEMO2 : 2 postes enseignants vacants déclarés en volume, échéance de réponse au 20/01/2027 vers sa RH locale.

## Erreurs, notifications, historique et mobile

École non renseignée exclue et nommée. Exports sans données individuelles vérifiés en recette. Mobile : cartes.

## Contrôles de recette

1. Fichier témoin : aucun nom, salaire ou identifiant.
2. Dates différentes : total instantané refusé.
3. Besoin transmis avec responsable et date ou pas du tout.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-011 · Export CSV groupe

---

# Politiques communes

BP-GRP-007 · Espace groupe / Politiques

`/group/policies`

Quelles règles administratives communes lire pour instruire les points bloquants ?

## Définition et objectif

Lecture des politiques communes applicables à l’administration (calendriers, dossiers, documents). R06 ne publie ni ne déroge : ses points bloquants signalent les frictions à R02/R03.

## Parcours et présentation

Liste des politiques et versions avec portées et effets.

Recherche et ordre • Effet croissant.

Informations à afficher • Politique, version, portée, date d’effet.

Téléphone • Cartes politique.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Politique | Oui | Version en vigueur à la date | Future marquée « à venir » |
| Portée | Lu | Écoles et domaines | Hors consentement : école exclue nommée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir la politique | Texte et historique | Lecture seule |
| Signaler une friction | Transmet le point bloquant lié à R02/R03 | Aucune dérogation créée par R06 |

## Règle de décision

La version en vigueur à la date choisie gouverne l’instruction ; une version future ne s’applique pas avant son effet.

Habilitation • Lecture seule des politiques.

Destinataires • R02/R03 sur les frictions signalées.

## Permissions, cumul et délégations

Aucun droit de gestion des politiques ni des dérogations pour R06 dans le contrat de référence ; la correction passe par R02.

## Validation directe et par email

NON APPLICABLE — lecture et signalement tracé.

## Variantes selon la taille

École unique : ses politiques applicables. Grand groupe : portées comparées par domaine.

## Exemple de travail

Politique « pièces de réinscription avant le 28/02 » : les incomplets de DEMO1 sont instruits sous cette version, friction signalée si le délai bloque une classe.

## Erreurs, notifications, historique et mobile

Version future distinguée. Signalements journalisés. Mobile : cartes.

## Contrôles de recette

1. Tentative de publier ou déroger : refus.
2. Version future non appliquée aux volumes lus.
3. Friction transmise avec référence de politique.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe

---

# Export CSV groupe

BP-GRP-011 · Espace groupe / Exports

`/group/export`

Quel état administratif télécharger — admissions ou RH — sur quel périmètre relu ?

## Définition et objectif

Exports des agrégats admissions et RH consentis, avec aperçus, volumes et en-têtes de périmètre. Aucun autre domaine, aucune donnée individuelle.

## Parcours et présentation

Choix du domaine (admissions ou RH), écoles, période, colonnes du domaine, aperçu, récapitulatif.

Recherche et ordre • Domaine, période / aperçus prêts.

Informations à afficher • Période, écoles, colonnes, lignes.

Téléphone • Sections empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaine | Oui | Admissions ou RH pour R06 | Autre domaine absent |
| Écoles | Oui | Consentement du domaine | Retirée : exclue au récapitulatif |
| Période | Oui | Bornes incluses | Incohérente refusée |
| Colonnes | Oui | Celles du domaine | Individuelle refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu données | Premières lignes exactes | Droit de lecture du domaine |
| Exporter CSV | Périmètre recalculé puis téléchargement | Droit d’export du domaine |
| Réinitialiser | Valeurs par défaut | Aucune écriture |

## Règle de décision

Le fichier égale l’aperçu relu ; l’en-tête nomme inclusions et exclusions.

Habilitation • `group.admissions.export`, `group.hr.export` selon le domaine.

Destinataires • Aucun envoi ; exports journalisés.

## Permissions, cumul et délégations

Domaines admissions et RH seulement, dans les consentements.

## Validation directe et par email

NON APPLICABLE — confirmation dans la page.

## Variantes selon la taille

École unique : son état. Grand groupe : exclusions détaillées par école.

## Exemple de travail

Export admissions de rentrée : DEMO1 volumes par niveau, DEMO2 exclue (campagne non ouverte) nommée dans l’en-tête.

## Erreurs, notifications, historique et mobile

Périmètre vide : refus motivé. Échec : aucun fichier partiel. Journal des exports. Mobile : aperçu en cartes.

## Contrôles de recette

1. Domaine finance par URL : refus.
2. Fichier témoin sans données individuelles.
3. Périmètre changé entre aperçu et export relu avant téléchargement.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-002 · Admissions groupe
- BP-GRP-005 · RH groupe
