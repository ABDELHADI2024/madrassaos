# Auditeur du groupe

R07 · group_auditor · Espace groupe scolaire · Version 3 pour examen

L’auditeur du groupe lit tout, ne modifie rien et n’exporte que le journal d’audit. Il vérifie qu’une action enregistrée correspond au mandat valable à sa date, signale les anomalies au propriétaire du groupe et conserve les preuves sans jamais pouvoir les réécrire. Toute tentative de modification d’une pièce auditée est refusée, y compris la sienne.

## Identité du rôle

| Élément | Définition pour R07 |
|---|---|
| Numéro et identifiant | R07 · `group_auditor` |
| Espace | Groupe scolaire (`/group/audit`) |
| Objectif principal | Contrôler la conformité des actions du groupe : journaux, mandats à date, consentements, exports ; rapporter les anomalies sans décider à la place des responsables |
| Supérieur éventuel | Propriétaire du groupe (R02) pour le mandat ; indépendance fonctionnelle dans les constats |
| Collaborateurs | Propriétaire du groupe, directeur du groupe, responsables de domaines |
| Personnes supervisées | Aucune |
| Relations externes | Contrôleurs externes uniquement via les exports d’audit autorisés par R02 |

## Responsabilités

- **Principales** : lire le journal d’audit du groupe et les consolidations des domaines dans le périmètre consenti ; comparer chaque action au mandat et au consentement valables à sa date ; qualifier les anomalies (hors mandat, consentement expiré, export injustifié, escalade tentée) ; transmettre le constat au propriétaire du groupe avec les références de preuve ; exporter les extraits d’audit autorisés.
- **Secondaires** : vérifier la présence des traces obligatoires sur les opérations sensibles échantillonnées.
- **Cumulable** avec un rôle local d’audit ? Non recommandé : le cumul avec un rôle opérationnel du même périmètre crée un conflit juge et partie ; s’il est accordé par R02, les zones contrôlées par la personne sont exclues de son périmètre d’audit. Décision à arbitrer par le propriétaire (voir arbitrages).
- **Interdits** : toute écriture (créer, modifier, valider, publier, supprimer, déléguer), gérer un mandat, exporter un domaine métier autre que l’audit, modifier ou purger une preuve, alerter directement une école au lieu de R02 quand le constat engage une sanction.

## Cycle de vie du rôle

Attribution par R02 avec périmètre d’écoles et de domaines explicités ; activation directe ou email ; suspension immédiate par R02 — les constats en cours restent transmis tels quels ; révocation par R02. Les champs obligatoires d’un constat (références, période, mandat de référence) restent exigés même en urgence.

## Première connexion

Arrivée sur le tableau de bord en lecture : actions auditées sur la période, anomalies ouvertes, exports récents, alertes de conformité. Aucun bouton d’écriture métier n’est visible ; les liens directs vers des actions refusent avec le motif du droit manquant.

## Navigation complète

Tableau de bord groupe (lecture), Admissions, Communication, Finance, RH, Pédagogie (lecture des agrégats consentis), Politiques communes (lecture), Rattachements écoles (lecture), Journal d’audit groupe, Export CSV groupe (domaine audit uniquement).

## Organisation selon la taille du groupe

- **Groupe d’une seule école** : audit des mêmes décisions, échantillons complets possibles.
- **Groupe moyen** : contrôles par sondage documenté (période, écoles, types d’actions).
- **Grand groupe** : plan de contrôle par domaine et par école, constats transmis sans modification des pièces.

## Le cas filé Horizon Démonstration

R07 vérifie le mandat de Salma (R05) au 10/01/2027 : le journal montre la restriction de DEMO2 le 10/01/2027 à 09:14 par Karim, et un export de Salma le 09/01/2027 incluant encore DEMO2 — conforme, le consentement était alors en vigueur. Un second export du 11/01/2027 incluant DEMO2 aurait été une anomalie ; le fichier du 11/01 ne contient que DEMO1. Le constat « conforme » est transmis à Karim avec les deux références d’export.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Tous les domaines du groupe (agrégats consentis) | AUTORISÉ (lecture) | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |
| Journal d’audit | AUTORISÉ | INTERDIT | INTERDIT | NON APPLICABLE | INTERDIT | AUTORISÉ (extrait masqué, droit distinct) |
| Mandats et rattachements (lecture) | AUTORISÉ | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |
| Constats d’audit | Créer un constat : AUTORISÉ | Modifier son constat non transmis : CONDITIONNEL | INTERDIT | INTERDIT | INTERDIT | Via l’export d’audit seulement |

## Deux interrupteurs par opération

Aucune opération de R07 n’est soumise à visa : il ne décide rien. La transmission d’un constat à R02 est un dépôt tracé, pas une demande de validation. L’export d’audit est confirmé dans la page et journalisé.

## Décision, exécution et notification

Un constat cite : action auditée et sa référence, mandat valable à la date de l’action, consentement applicable, résultat (conforme ou anomalie qualifiée), pièces consultées. R02 décide des suites ; R07 ne corrige rien et ne sanctionne personne.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ». Pour R07, l’essai 1 (refus sans droit) inclut systématiquement la tentative d’écriture par URL directe sur chaque domaine.

## Arbitrages propres à R07

- Cumul avec un rôle opérationnel : proposition d’interdiction sur le même périmètre (voir identité) ; décision propriétaire requise.
- Les fiches sources citent R07 parmi les acteurs d’exports de domaines : V3 tranche — seul l’export d’audit est ouvert à R07 ; les exports métiers restent aux responsables de domaine.

## Origine et suivi

Blueprint §05-R07, §09 ; V2 fiche « Auditeur du groupe ». Suivi V3 : R07 produit pour examen après R06.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de fiche |
| 02 Utilité | Contrôle attendu par fiche |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé mandat |
| 06 Petite école | Variantes des fiches |
| 07 Grande école | Variantes des fiches |
| 08 Groupe | Tout le dossier |
| 09 Menu | Navigation complète |
| 10 Pages | Les 10 fiches suivantes |
| 11 Présentation | Parcours des fiches |
| 12 Indicateurs | BP-GRP-001 lecture audit |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Vues lecture seule signalées |
| 16 Obligations | Champs de filtre et de constat |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Détail d’entrée en lecture seule |
| 19 Calculs | Comparaison mandat à date |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation (aucun visa) |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires des constats |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | BP-GRP-010 cœur du rôle |
| 28 Exports | BP-GRP-011 domaine audit uniquement |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Tableau de bord groupe

BP-GRP-001 · Espace groupe / Pilotage

`/group`

Quelles anomalies, quels exports récents et quelles alertes de conformité suivre sans rien modifier ?

## Définition et objectif

Vue de lecture pour l’audit : indicateurs consolidés en contexte, file des anomalies ouvertes et exports récents à contrôler. Aucun bouton métier n’y est actif pour R07.

## Parcours et présentation

Indicateurs en lecture, tableau des écoles, file des anomalies et des alertes de conformité.

Recherche et ordre • Anomalie d’abord, période.

Informations à afficher • Établissements, actions auditées, anomalies, exports récents.

Téléphone • Cartes empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Bornes incluses | Incohérente refusée |
| École | Non | Rattachements du périmètre d’audit | Hors périmètre : absente |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir le journal | Ouvre BP-GRP-010 filtré | Lecture seule |
| Ouvrir une anomalie | Détail de l’action et du mandat à date | Aucune correction proposée |
| Exporter | Ouvre l’export audit | Domaine métier : refus |

## Règle de décision

Le tableau de bord de groupe n’est pour R07 qu’un contexte ; la preuve se lit au journal.

Habilitation • Lecture seule de tous les domaines consentis.

Destinataires • R02 sur les constats transmis depuis le journal.

## Permissions, cumul et délégations

Aucune écriture ; le cumul opérationnel éventuel est exclu du périmètre contrôlé par la personne (arbitrage).

## Validation directe et par email

NON APPLICABLE — lecture seule.

## Variantes selon la taille

École unique : contrôle exhaustif possible. Grand groupe : sondages documentés.

## Exemple de travail

Alerte « export incluant une école retirée » : le détail montre l’export du 11/01/2027 limité à DEMO1 ; anomalie non retenue, constat transmis.

## Erreurs, notifications, historique et mobile

Accès refusés journalisés. Aucune modification possible. Mobile : cartes.

## Contrôles de recette

1. Bouton métier tenté par URL : refus explicite.
2. Anomalie liée à sa preuve en un clic.
3. Export métier refusé, export audit ouvert.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

# Admissions groupe

BP-GRP-002 · Espace groupe / Admissions

`/group/admissions`

Les volumes d’admissions lus correspondent-ils aux extractions journalisées des écoles consenties ?

## Définition et objectif

Lecture des agrégats d’admissions pour rapprocher les volumes affichés des exports et décisions journalisés. Aucun dossier nominatif n’est consultable.

## Parcours et présentation

Tableau école × niveau en lecture, filtres période et statut.

Recherche et ordre • Écart avec les exports en tête.

Informations à afficher • École, niveau, capacité, candidatures, admis, places.

Téléphone • Cartes par école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Périmètre d’audit | Hors périmètre absente |
| Période | Oui | Bornes incluses | Incohérente refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir détail | Agrégats de l’école | Lecture seule |
| Rapprocher du journal | Ouvre les entrées d’export correspondantes | Aucun export de domaine pour R07 |
| Filtrer | Recalcule les volumes lus | Aucune écriture |

## Règle de décision

Un écart entre volume lu et export journalisé est qualifié par ses références ; R07 ne corrige pas le volume.

Habilitation • Lecture seule ; export admissions : INTERDIT pour R07.

Destinataires • R02 sur les anomalies qualifiées.

## Permissions, cumul et délégations

Lecture seule stricte.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : rapprochement complet. Grand groupe : sondage par école et période documenté.

## Exemple de travail

Volumes DEMO1 de décembre rapprochés de l’export du 05/01/2027 : concordance, constat « conforme » transmis.

## Erreurs, notifications, historique et mobile

École sans consentement : absente, exclusion nommée au constat. Mobile : cartes.

## Contrôles de recette

1. Export admissions par URL : refus.
2. Écart volume/export : référence des deux pièces au constat.
3. Aucun nom de candidat accessible.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

# Communication groupe

BP-GRP-003 · Espace groupe / Communication

`/group/communication`

Les annonces publiées correspondent-elles aux droits de publication et aux destinataires affichés ?

## Définition et objectif

Lecture des annonces du groupe pour contrôler auteur, droit de publication, écoles cibles et résultats d’envoi journalisés. R07 ne crée, ne publie et n’archive rien.

## Parcours et présentation

Liste des annonces en lecture, détail avec destinataires par école et acteur.

Recherche et ordre • Date décroissante.

Informations à afficher • Annonce, écoles cibles, canal, date, résultat, auteur.

Téléphone • Cartes titre/état.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Non | Bornes incluses | Incohérente refusée |
| Auteur | Non | Personnes du groupe | Hors périmètre absent |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir annonce | Détail et acheminement | Lecture seule |
| Rapprocher du journal | Entrées de publication correspondantes | Aucune republication possible |
| Filtrer | Restreint la liste | Aucune écriture |

## Règle de décision

Une annonce dont l’auteur ne détenait pas le droit de publication à la date d’envoi est une anomalie qualifiée transmise à R02.

Habilitation • Lecture seule.

Destinataires • R02 sur les anomalies.

## Permissions, cumul et délégations

Aucune publication ni archivage pour R07.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : ses annonces. Grand groupe : sondage par auteur et période.

## Exemple de travail

Annonce du 08/01/2027 publiée par R03 avec droit détenu ; destinataires par école conformes au journal.

## Erreurs, notifications, historique et mobile

Annonce sans trace au journal : anomalie. Mobile : cartes.

## Contrôles de recette

1. Publier une annonce par URL : refus.
2. Auteur sans droit : anomalie référencée.
3. Destinataires affichés = journal.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

# Finance groupe

BP-GRP-004 · Espace groupe / Finance

`/group/finance`

Les consolidations publiées respectent-elles consentements, devises et séparations de validation ?

## Définition et objectif

Lecture des agrégats financiers consentis pour contrôler : école exclue respectée, devise unique par total, écritures validées hors demande propre, périodes provisoires signalées.

## Parcours et présentation

Tableau école/devise en lecture, statuts confirmé/provisoire, file des validations récentes.

Recherche et ordre • Validation récente, écart.

Informations à afficher • École, devise, facturé, encaissé, impayé, statut.

Téléphone • Cartes par école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Bornes incluses | Incohérente refusée |
| Devise | Oui | Une par total lu | Mixte sans règle signalé |
| École | Non | Périmètre d’audit | Hors consentement : absente, exclusion vérifiée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir le détail | Consolidation de l’école en lecture | Aucune validation possible |
| Rapprocher du journal | Validations et exports correspondants | Lecture seule |
| Filtrer | Recalcule les lectures | Aucune écriture |

## Règle de décision

Une écriture validée par son auteur, ou incluant une école sans consentement financier à sa date, est une anomalie ; R07 la transmet, il ne l’annule pas.

Habilitation • Lecture seule ; valider et exporter un domaine : INTERDIT.

Destinataires • R02 sur les anomalies financières qualifiées.

## Permissions, cumul et délégations

Aucun droit d’écriture ; conflit de cumul traité selon l’arbitrage du rôle.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : contrôle exhaustif des validations. Grand groupe : sondage par période et devise.

## Exemple de travail

Validation du 12/01/2027 par Salma d’une consolidation préparée par R03, DEMO1 seule en MAD : conforme aux deux règles.

## Erreurs, notifications, historique et mobile

Période provisoire non signalée dans un export : anomalie. Mobile : cartes.

## Contrôles de recette

1. Validation propre auteur retrouvée au journal : anomalie qualifiée.
2. École exclue présente dans un total : anomalie avec les deux références.
3. Bouton Valider par URL : refus.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

# RH groupe

BP-GRP-005 · Espace groupe / RH

`/group/hr`

Les agrégats RH lus respectent-ils l’absence de données individuelles et les consentements ?

## Définition et objectif

Lecture des volumes RH pour vérifier qu’aucun export de groupe ne contient de donnée individuelle et que les écoles exclues sont respectées.

## Parcours et présentation

Tableau école/service en lecture avec dates de référence.

Recherche et ordre • École, date.

Informations à afficher • École, effectif, service, poste vacant, période.

Téléphone • Cartes par école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Référence commune ou par école | Total instantané comparé aux dates |
| École | Non | Périmètre d’audit | Hors consentement absente |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir détail | Agrégats de l’école | Lecture seule |
| Rapprocher du journal | Exports RH correspondants | Aucun export RH pour R07 |
| Filtrer | Recalcule les lectures | Aucune écriture |

## Règle de décision

Tout nom, salaire ou identifiant dans un fichier de groupe est une anomalie majeure transmise immédiatement à R02.

Habilitation • Lecture seule des agrégats.

Destinataires • R02 sur les anomalies.

## Permissions, cumul et délégations

Aucune écriture ni export RH.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : son fichier témoin. Grand groupe : sondage des exports par période.

## Exemple de travail

Export RH du 05/01/2027 contrôlé : volumes seuls, aucune donnée individuelle ; conforme.

## Erreurs, notifications, historique et mobile

Dates différentes non signalées : anomalie de présentation. Mobile : cartes.

## Contrôles de recette

1. Fichier témoin avec un nom : anomalie majeure rédigée.
2. Export RH par URL : refus.
3. Exclusion d’école respectée dans les totaux lus.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

# Pédagogie groupe

BP-GRP-006 · Espace groupe / Pédagogie

`/group/pedagogy`

Les indicateurs publiés excluent-ils bien le non publié, avec des bases suffisantes ?

## Définition et objectif

Lecture des indicateurs publiés et de leurs bases pour contrôler l’exclusion des brouillons, le respect des seuils et la compatibilité des comparaisons.

## Parcours et présentation

Tableau école/cycle/matière en lecture avec bases et dates.

Recherche et ordre • Période, cycle.

Informations à afficher • École, cycle, matière, période, moyenne, base.

Téléphone • Cartes école/cycle.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Publications datées | Non publié présent : anomalie |
| Seuil de base | Lu | Configuration du groupe | Moyenne sous le seuil publiée : anomalie |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir le détail | Indicateurs et bases | Lecture seule |
| Rapprocher du journal | Publications et exports | Aucun export pédagogie |
| Filtrer | Lectures restreintes | Aucune écriture |

## Règle de décision

Une moyenne incluant du non publié ou sous le seuil sans mention est une anomalie qualifiée.

Habilitation • Lecture seule.

Destinataires • R02 sur les anomalies.

## Permissions, cumul et délégations

Aucune écriture ni export du domaine.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : ses publications. Grand groupe : sondage par cycle et période.

## Exemple de travail

Moyenne DEMO2 T1 recalculée sur publications seulement : conforme à la base affichée de 240 évaluations.

## Erreurs, notifications, historique et mobile

Comparaison de barèmes incompatibles publiée : anomalie. Mobile : cartes.

## Contrôles de recette

1. Brouillon compté dans une moyenne : anomalie avec preuve.
2. Export pédagogie par URL : refus.
3. Seuil non respecté signalé.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

# Politiques communes

BP-GRP-007 · Espace groupe / Politiques

`/group/policies`

Les versions appliquées et dérogations respectent-elles dates d’effet, portées et bornes ?

## Définition et objectif

Lecture des politiques, versions, dérogations et accords journalisés pour vérifier dates d’effet, écoles de portée, bornes déléguées et expirations appliquées.

## Parcours et présentation

Liste des politiques et demandes en lecture, historique daté.

Recherche et ordre • Effet, école.

Informations à afficher • Politique, version, portée, exceptions, dates.

Téléphone • Cartes politique.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période de contrôle | Oui | Bornes incluses | Incohérente refusée |
| École | Non | Périmètre d’audit | Hors portée lue comme anomalie potentielle |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir la politique | Texte, versions, dérogations | Lecture seule |
| Rapprocher du journal | Accords et publications | Aucune décision possible |
| Filtrer | Restreint la lecture | Aucune écriture |

## Règle de décision

Une dérogation accordée hors borne déléguée ou appliquée après son échéance est une anomalie ; R07 la transmet à R02 sans la corriger.

Habilitation • Lecture seule.

Destinataires • R02 sur les anomalies de gouvernance.

## Permissions, cumul et délégations

Aucun droit de publication ni de dérogation.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : ses dérogations. Grand groupe : sondage des accords par délégataire.

## Exemple de travail

Dérogation DEMO1 du 01/10 au 15/10/2026, retour à la règle le 16/10 : conforme au journal.

## Erreurs, notifications, historique et mobile

Version future appliquée par anticipation : anomalie. Mobile : cartes.

## Contrôles de recette

1. Accord hors borne retrouvé : anomalie qualifiée.
2. Publication par un non-titulaire : anomalie.
3. Aucune écriture possible par URL.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

# Rattachements écoles

BP-GRP-009 · Espace groupe / Rattachements

`/group/links`

Chaque rattachement actif repose-t-il sur un consentement en vigueur de la portée exacte ?

## Définition et objectif

Lecture des rattachements, portées consenties, refus et révocations pour vérifier la correspondance entre consentement, activation et remontées réelles.

## Parcours et présentation

Registre en lecture avec détail des consentements datés et des domaines.

Recherche et ordre • État, échéance, école.

Informations à afficher • École, propriétaire, portée, consentement, état.

Téléphone • Cartes école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Registre du périmètre | Jamais rattachée : aucun résultat |
| Période | Non | Effets des rattachements | Bornes incohérentes refusées |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir le détail | Consentements, portée, historique | Lecture seule |
| Rapprocher du journal | Décisions d’activation et de retrait | Aucune décision possible |
| Filtrer | Restreint le registre | Aucune écriture |

## Règle de décision

Une remontée sur un domaine refusé ou après retrait du consentement est une anomalie majeure ; la preuve cite le consentement et la remontée datés.

Habilitation • Lecture seule.

Destinataires • R02 immédiatement sur les anomalies de consentement.

## Permissions, cumul et délégations

Aucun droit de demande ni de décision.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : son consentement. Grand groupe : contrôle par école et domaine.

## Exemple de travail

Atlas : effectifs consentis, finances refusées ; aucune ligne financière d’Atlas dans les consolidations contrôlées : conforme.

## Erreurs, notifications, historique et mobile

Consentement expiré activé : anomalie. Historique conservé. Mobile : cartes.

## Contrôles de recette

1. Activation sans consentement en vigueur : anomalie majeure.
2. Retrait non appliqué aux exports suivants : anomalie datée.
3. Aucune action de rattachement possible par URL.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

# Journal d’audit groupe

BP-GRP-010 · Espace groupe / Audit

`/group/audit`

Chaque action sensible retrouve-t-elle son auteur, son rôle, son mandat, sa version et son résultat ?

## Définition et objectif

Écran principal de R07 : consultation et export masqué du journal du groupe, rédaction des constats transmis à R02. Le journal est en lecture seule pour tous, auditeur compris.

## Parcours et présentation

Filtres période, auteur, fonction exercée, école, type ; chronologie récente en tête ; détail d’entrée avec avant/après autorisés ; panneau de constat lié à une ou plusieurs entrées.

Recherche et ordre • Date décroissante.

Informations à afficher • Auteur, mandat, heure, objet, résultat, canal, version.

Téléphone • Chronologie en cartes, filtres en panneau.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Non | Bornes incluses | Fin avant début refusée |
| Auteur / fonction | Non | Personnes et rôles du groupe | Hors périmètre absent des choix |
| École / type | Non | Rattachements et types d’événements | Valeur invalide refusée |
| Constat : référence d’entrée | Oui pour transmettre | Entrée existante du périmètre | Entrée introuvable : constat impossible |
| Constat : qualification | Oui | Conforme, anomalie, hors mandat, consentement, export | Qualification libre seule refusée sans référence |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir détail | Preuve complète en lecture seule | Secrets et liens jamais affichés |
| Exporter audit | Extrait CSV masqué du filtre | Droit distinct ; lignes et masquage confirmés avant téléchargement |
| Rédiger un constat | Lie les entrées, qualifie, transmet à R02 | Aucune modification des entrées ; transmission tracée |
| Filtrer / Réinitialiser | Chronologie demandée | Aucune écriture sur le journal |

## Règle de décision

Comparer l’action au mandat valable à sa date : école couverte, domaine consenti, plafond et dates respectés, auteur distinct du demandeur quand la séparation l’exige. Le constat tranche « conforme » ou « anomalie » avec preuves ; il ne sanctionne pas.

Habilitation • Lire (`group.audit.read`), exporter l’audit (`group.audit.export`), transmettre des constats. Aucune autre écriture.

Destinataires • R02 sur chaque constat ; personne d’autre à la simple consultation.

## Permissions, cumul et délégations

Lecture complète du périmètre d’audit ; aucune délégation ne donne un droit d’écriture sur le journal. Le conflit de cumul est traité par exclusion du périmètre contrôlé (arbitrage).

## Validation directe et par email

NON APPLICABLE — aucun visa n’est demandé à R07 et R07 n’en accorde aucun. La transmission du constat est un dépôt tracé.

## Variantes selon la taille

École unique : exhaustivité possible. Grand groupe : plans de contrôle par sondage explicités dans chaque constat.

## Exemple de travail

Le constat du mandat de Salma cite l’entrée de restriction du 10/01/2027 09:14 (R02, canal directe, avant DEMO1+DEMO2, après DEMO1) et les exports des 09/01 et 11/01/2027 : conforme sur les deux dates.

## Erreurs, notifications, historique et mobile

Période sans entrée distincte d’un refus. Tentative de modification d’une entrée : refus journalisé comme alerte. L’export crée sa propre entrée. Mobile : chronologie en cartes, constat en formulaire court.

## Contrôles de recette

1. Modifier une entrée par URL : refus + alerte.
2. Constat sans référence d’entrée : impossible à transmettre.
3. Export masqué : aucun secret, aucune donnée individuelle, en-tête de filtre présent.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-011 · Export CSV groupe
- BP-GRP-001 · Tableau de bord groupe

---

# Export CSV groupe

BP-GRP-011 · Espace groupe / Exports

`/group/export`

Quel extrait d’audit télécharger, masqué, sur quel filtre relu à l’instant ?

## Définition et objectif

Seul domaine exportable par R07 : le journal d’audit, en extrait masqué du filtre choisi, avec en-tête de périmètre. Les exports de domaines métiers restent interdits à l’auditeur.

## Parcours et présentation

Domaine « Audit » verrouillé pour R07, filtres du journal repris, aperçu des premières entrées, récapitulatif des masquages.

Recherche et ordre • Filtre du journal / aperçus prêts.

Informations à afficher • Période, filtres, colonnes masquées, lignes.

Téléphone • Sections empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaine | Oui | Audit pour R07 | Autre domaine absent des choix et refusé par URL |
| Filtres | Non | Ceux du journal | Incohérents refusés |
| Colonnes | Oui | Métadonnées et valeurs autorisées, secrets exclus | Colonne secrète impossible par construction |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu données | Premières entrées du filtre exact | Droit de lecture d’audit |
| Exporter CSV | Extrait masqué téléchargé | Droit d’export d’audit ; aucun fichier partiel en échec |
| Réinitialiser | Filtre par défaut | Aucune écriture |

## Règle de décision

Le fichier égale le filtre relu ; l’en-tête liste filtres, masquages, auteur et date ; l’export lui-même entre au journal.

Habilitation • `group.audit.export` seulement.

Destinataires • Aucun envoi automatique ; usage externe uniquement sur décision de R02 hors produit.

## Permissions, cumul et délégations

Aucun export métier ; le journal reste la seule sortie de contrôle.

## Validation directe et par email

NON APPLICABLE — confirmation dans la page.

## Variantes selon la taille

École unique : extrait complet possible. Grand groupe : filtres par école, auteur et période exigés pour les gros volumes.

## Exemple de travail

Extrait « restrictions de mandats, janvier 2027 » : 4 entrées, aucun secret, en-tête avec filtres et masquages.

## Erreurs, notifications, historique et mobile

Filtre vide : refus motivé, jamais de fichier vide. Échec : trace au journal. Mobile : aperçu en cartes.

## Contrôles de recette

1. Domaine finance choisi par URL : absent et refusé.
2. Fichier témoin : aucun secret ni donnée individuelle.
3. Entrée de l’export retrouvée au journal suivant.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe
