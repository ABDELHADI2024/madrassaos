# Directeur d’établissement

R10 · director · Espace établissement · Version 3 pour examen

Le directeur pilote l’école au quotidien sous l’autorité de l’Owner : organisation, personnel, admissions décidées, élèves et classes, vie scolaire, relations avec les familles, pilotage pédagogique suivi avec le directeur pédagogique et responsabilités financières autorisées. Il décide dans son périmètre nommé ; il ne transfère pas la propriété, ne modifie pas l’abonnement SaaS et ne s’attribue aucun mandat.

## Identité du rôle

| Élément | Définition pour R10 |
|---|---|
| Numéro et identifiant | R10 · `director` |
| Espace | Établissement (`/school/dashboard`) |
| Objectif principal | Faire fonctionner l’école chaque jour : décider les admissions complètes, superviser résultats et présences, coordonner les services, gérer le budget autorisé |
| Supérieur éventuel | Propriétaire de l’établissement (R09) |
| Collaborateurs | Directeur pédagogique (R11), finance (R12), administrateur scolaire (R13), secrétaire (R14), admissions (R15), RH (R16), communication (R17), surveillant général (R18) |
| Personnes supervisées | Responsables de service de l’école dans leurs fonctions nommées |
| Relations externes | Familles (décisions et réunions), Owner du groupe pour les consolidations consenties via l’Owner |

## Responsabilités

- **Principales** : piloter l’opérationnel (emplois du temps publiés, remplacements, incidents) ; décider les admissions sur dossiers complets (accepter, refuser motivé, liste d’attente) ; valider les résultats publiés et les décisions de présence escaladées ; superviser la vie scolaire et la discipline dans les circuits prévus ; relayer et suivre les plans financiers autorisés (budget de l’école dans les enveloppes) ; représenter la direction auprès des familles.
- **Secondaires** : synthèse d’activité pour l’Owner, arbitrages de première ligne entre services.
- **Cumulable** avec une fonction professionnelle (enseignant, finance, secrétaire) : contextes séparés ; jamais valideur de sa propre demande sensible.
- **Interdits** : modifier l’abonnement SaaS, transférer la propriété, décider une admission sur dossier incomplet, attribuer la dernière place à deux dossiers simultanément, accéder aux éléments de paie nominatifs sans habilitation, contourner une séparation par un second rôle.

## Cycle de vie du rôle

Nomination par l’Owner à un poste identifié (dates, supérieur) ; activation du contexte selon la politique de l’école ; modification par nouvelle version du mandat ; suspension/révocation par l’Owner avec réaffectation des décisions en attente ; fin ordinaire à l’échéance avec transmission des dossiers ouverts. Les champs obligatoires (motif de refus, dates de décision) restent exigés en toute circonstance.

## Première connexion

Arrivée sur le tableau de bord opérationnel : effectifs, admissions à décider, alertes de résultat et d’assiduité, impayés en volume, tâches urgentes. Sans délégation ni nomination complète, les files vides nomment les services concernés au lieu d’afficher des zéros.

## Navigation complète

Tableau de bord, Classes, Matières, Évaluations, Notes, Présences, Admissions, Élèves, Communication, Finance (lecture et budget autorisé), RH (lecture agrégée et dossiers selon habilitation), Logistique, Gouvernance (lecture de son organigramme). Les modules désactivés masquent leurs entrées avec le motif.

## Organisation selon la taille de l’école

- **Petite école** : le directeur est souvent l’Owner lui-même en contexte distinct, ou un collaborateur unique secondant l’Owner-secrétaire-financier.
- **École moyenne** : le directeur décide les admissions et supervise R11/R12/R18.
- **Grande école** : décision par délégation bornée des services ; le directeur arbitre les escalades et lit les synthèses.

## Le cas filé DEMO1

La directrice nommée par Ahmed reçoit les dossiers complets des admissions de septembre : 141 candidatures pour 96 places en 6e. Elle accepte 88 dossiers, place 12 en liste d’attente dans l’ordre daté et refuse 11 dossiers incomplets avec motifs de pièces manquantes transmis aux admissions pour complément. La dernière place de 6e B n’est attribuée qu’une seule fois malgré deux décisions simultanées ouvertes : la seconde tentative affiche la place déjà pourvue et propose la liste d’attente.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Tableau de bord et pilotage | AUTORISÉ | NON APPLICABLE | INTERDIT | NON APPLICABLE | INTERDIT | CONDITIONNEL (exports d’activité habilités) |
| Classes, matières, organisation | AUTORISÉ | CONDITIONNEL (propositions au R11/Owner) | CONDITIONNEL | Valider la structure : CONDITIONNEL (seuils de l’école) | INTERDIT | AUTORISÉ (listes) |
| Admissions et réinscriptions | AUTORISÉ | INTERDIT | INTERDIT | Décider : AUTORISÉ sur dossier complet | INTERDIT | CONDITIONNEL (décisions datées) |
| Élèves et dossiers | AUTORISÉ | CONDITIONNEL (créations préparées par admissions) | CONDITIONNEL (corrections tracées) | Valider l’inscription après décision : AUTORISÉ | INTERDIT une inscription confirmée | CONDITIONNEL (registres habilités) |
| Résultats et bulletins | AUTORISÉ | INTERDIT | INTERDIT | Valider la publication : AUTORISÉ | INTERDIT | AUTORISÉ (états publiés) |
| Présences et discipline | AUTORISÉ | Signalements : AUTORISÉ | CONDITIONNEL (décisions escaladées) | Sanctions selon le circuit : CONDITIONNEL | INTERDIT | CONDITIONNEL (registres) |
| Finance et budget | AUTORISÉ | Dépenses préparées : CONDITIONNEL | CONDITIONNEL (enveloppes) | Valider dans les enveloppes déléguées : CONDITIONNEL | INTERDIT | CONDITIONNEL (états, jamais détail familial hors finance) |
| RH | AUTORISÉ (agrégats + dossiers selon habilitation) | Besoins : AUTORISÉ | CONDITIONNEL | Congés selon la règle : CONDITIONNEL | INTERDIT | INTERDIT (paie nominative) |
| Communication familles | AUTORISÉ | AUTORISÉ | CONDITIONNEL (avant envoi) | Publier : AUTORISÉ après destinataires vérifiés | Archiver : AUTORISÉ | NON APPLICABLE |
| Gouvernance, mandats, abonnement | AUTORISÉ (son périmètre) | INTERDIT | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |

## Deux interrupteurs par opération

Décisions d’admission, validation de résultats, sanctions escaladées et dépenses hors enveloppe courante suivent les canaux configurés par l’Owner (directe ou email) ; une seule décision valable par version. Consultation et exports confirmés dans la page : hors validation.

## Décision, exécution et notification

Référence et version par décision ; revérification des places, droits et dates au clic ; Approuvé / À exécuter / Exécuté distincts ; refus et liste d’attente motivés ; notifications à la famille via l’école, aux admissions, à la finance et à la classe concernée.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R10

- La dernière place : l’attribution est atomique par référence de place ; deux décisions simultanées ne peuvent pas la pourvoir deux fois (contrôle V2 repris comme règle).
- Le périmètre financier du directeur est celui des enveloppes déléguées par l’Owner ; au-delà, transmission avec préparation complète.

## Origine et suivi

Blueprint §05-R10, §09 ; V2 fiche « Directeur d’établissement ». Suivi V3 : R10 produit pour examen après R09.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de chaque page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé admissions |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Relations groupe via l’Owner ; consolidations |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages DIR ci-dessous + annexe écrans |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Pilotage quotidien (formules) |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de décision |
| 19 Calculs | Places, taux et enveloppes |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Deux interrupteurs ; rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Décisions datées au journal |
| 28 Exports | Boutons Exporter conditionnels |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Pilotage quotidien

<!--ID:DIR-01-->
<!--NAV:Pages du directeur-->

`/school/dashboard`

Qu’est-ce qui demande une décision aujourd’hui — places, résultats, présences, budget, incidents ?

## Définition et objectif

Tableau de bord opérationnel du directeur : files d’admissions à décider, résultats en attente de validation, absences répétées escaladées, enveloppes budgétaires, incidents ouverts. Chaque carte ouvre la liste qui l’explique à période égale.

## Parcours et présentation

Files par urgence datée, cartes effectifs/admissions/résultats/présences/finances en volumes, incidents en cours.

Recherche et ordre • Échéance décroissante / files en tête.

Informations à afficher • Effectifs, admissions à décider, résultats à valider, alertes d’assiduité, impayés en volume, incidents.

Téléphone • Cartes empilées datées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Bornes incluses | Incohérente refusée |
| Classe / cycle | Non | Classes de l’école | Classe close signalée |
| Seuil d’alerte | Configurable | Pourcentage ou volume | Seuil absent : toutes les alertes visibles |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une file | Liste datée même période | Décisions revérifiées au clic |
| Valider une inscription | Confirme après décision | Place revérifiée à l’instant |
| Escalader à l’Owner | Transmet avec préparation complète | Motif obligatoire |
| Exporter l’activité | État daté filtré | Droit d’export du domaine |

## Règle de décision

Aucune file ne présente un zéro pour une donnée non remontée : la source est nommée « non renseignée » avec son service responsable.

Habilitation • Lire et décider dans son périmètre nommé.

Destinataires • Services concernés à chaque décision ; Owner sur les escalades.

## Permissions, cumul et délégations

Le directeur décide ; il ne valide jamais sa propre demande sensible en cumul.

## Validation directe et par email

Les décisions de la file suivent leurs canaux configurés ; la consultation n’en connaît pas.

## Variantes selon la taille

Petite école : files courtes, cumul fréquent avec un service. Grande école : synthèse et escalades seulement.

## Exemple de travail

Au 08/09/2026 : 3 admissions à décider dont 1 place restante en 6e B, 2 classes en attente de validation de résultats, 1 incident ouvert. La double décision sur la dernière place est arbitrée par la référence de place.

## Erreurs, notifications, historique et mobile

Source en panne : file datée du dernier calcul. Notifications aux services à chaque décision. Historique des arbitrages. Mobile : cartes par file.

## Contrôles de recette

1. Deux décisions simultanées sur la dernière place : une seule attribution.
2. Carte cliquée = liste concordante à période égale.
3. Service sans remontée nommé, jamais à zéro.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-02 · Admissions
- DIR-03 · Résultats et bulletins

---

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

# Résultats et bulletins

<!--ID:DIR-03-->
<!--NAV:Pages du propriétaire-->

`/school/grades`

Quelles séries sont prêtes à valider et publier — sans jamais toucher une note saisie par l’enseignant ?

## Définition et objectif

Validation des séries de notes et de la publication des bulletins préparés par la direction pédagogique : complétude, coefficients appliqués, conseils de classe tenus, puis publication aux portails autorisés.

## Parcours et présentation

Files par classe et période : séries incomplètes nommées, anomalies de calcul signalées, publication après validation.

Recherche et ordre • Période, classe / anomalies en tête.

Informations à afficher • Classe, période, complétude, anomalies, base de calcul, état de publication.

Téléphone • Cartes par classe et période.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Série | Oui | Classe et période publiables | Série incomplète nommée ligne par ligne |
| Motif de retour | Oui si retour | Texte au directeur pédagogique | Retour non motivé impossible |
| Publication | Décision | Aux portails des élèves et parents concernés | Classe non validée : publication refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Valider la série | Marque la série validée pour publication | Anomalies bloquantes levées exigées |
| Publier les bulletins | Rend les bulletins visibles aux destinataires habilités | Périmètre de classes confirmé au récapitulatif |
| Renvoyer en correction | Retour daté au R11 avec motifs | Aucune note modifiée par le directeur |
| Exporter les états publiés | États datés filtrés | Droit d’export, publications seulement |

## Règle de décision

Le directeur valide la publication, jamais il ne saisit ni ne corrige une note : toute correction passe par l’enseignant et revalide la série.

Habilitation • Valider et publier : le directeur dans son périmètre ; préparer : R11.

Destinataires • Familles et élèves concernés à la publication ; R11 sur les retours.

## Permissions, cumul et délégations

En petite école, le directeur peut cumuler la direction pédagogique : validation et préparation restent deux étapes tracées distinctement.

## Validation directe et par email

Publication selon le canal configuré de l’école pour cette opération ; une seule publication par version.

## Variantes selon la taille

Petite école : validation directe par le directeur. Grande école : séries par cycle déléguées au R11, arbitrage du directeur sur les anomalies.

## Exemple de travail

Série de 6e A incomplète (2 évaluations manquantes nommées) : retour au R11 ; série de 6e B complète validée et publiée le 20/12/2026 aux portails concernés.

## Erreurs, notifications, historique et mobile

Anomalie de coefficient bloquante tant qu’elle n’est pas corrigée côté pédagogie. Notifications aux familles à la publication seulement. Historique des validations. Mobile : cartes par classe.

## Contrôles de recette

1. Publier une série incomplète : refus avec les manques nommés.
2. Correction d’une note après validation : revalidation exigée avant republication.
3. Publication limitée aux classes confirmées au récapitulatif.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-06 · Présences et discipline
- DIR-07 · Finance

---

# Élèves et classes

<!--ID:DIR-04-->
<!--NAV:Pages du propriétaire-->

`/school/students`

Quel est l’effectif réel par classe, et quelles inscriptions confirmer ou corriger ?

## Définition et objectif

Registre des élèves inscrits et des classes : inscriptions confirmées après décision d’admission, affectations, changements de classe tracés, passages et redoublements préparés par la pédagogie et validés selon les règles.

## Parcours et présentation

Registre par classe avec effectifs et capacités, fiches élèves selon habilitation, mouvements datés.

Recherche et ordre • Classe, nom (selon habilitation).

Informations à afficher • Classe, effectif, capacité, mouvements, états d’inscription.

Téléphone • Cartes par classe.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe d’affectation | Oui | Classe avec capacité | Capacité dépassée : refus ou dérogation motivée selon la règle |
| Motif de mouvement | Oui | Changement, passage, redoublement | Mouvement non motivé impossible |
| Date d’effet | Oui | JJ/MM/AAAA | Rétroactivité silencieuse refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Confirmer l’inscription | Inscrit l’élève accepté dans sa classe | Décision d’admission exigée |
| Changer de classe | Déplace avec motif daté | Capacité revérifiée des deux côtés |
| Valider passages et redoublements | Applique les décisions préparées | Listes confirmées au récapitulatif |
| Exporter le registre | État daté filtré | Droit d’export, périmètre confirmé |

## Règle de décision

Un élève accepté n’est inscrit qu’à la confirmation ; un mouvement ne réécrit jamais l’historique d’affectation passé.

Habilitation • Confirmer et mouvoir : le directeur ; préparer : admissions et R11.

Destinataires • Élève et famille concernés via l’école ; finance sur les effets tarifaires ; enseignants des classes touchées.

## Permissions, cumul et délégations

Les dossiers nominatifs suivent les habilitations des fonctions exercées ; la vue de groupe ne donne aucun accès individuel (voir R02).

## Validation directe et par email

Mouvements structurants selon la configuration de l’école ; inscription courante directe après décision.

## Variantes selon la taille

Petite école : mouvements directs par le directeur. Grande école : passages préparés par cycle, validés en lot récapitulé.

## Exemple de travail

Changement de classe motivé pour 2 élèves entre 6e A (32/30, dérogation) et 6e B (27/30) : capacités revérifiées, historique conservé des deux côtés.

## Erreurs, notifications, historique et mobile

Capacité dépassée sans règle de dérogation : refus. Notifications aux classes et familles concernées. Mobile : cartes par classe.

## Contrôles de recette

1. Inscrire sans décision d’admission : refus.
2. Mouvement avec capacité pleine des deux côtés : blocage nommé.
3. Passage en lot : récapitulatif relu avant application.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-02 · Admissions
- DIR-05 · Vie scolaire et discipline

---

# Vie scolaire et discipline

<!--ID:DIR-05-->
<!--NAV:Pages du propriétaire-->

`/school/attendance` (escalades)

Quelles absences répétées et quels incidents demandent une décision de direction ?

## Définition et objectif

Escalades de vie scolaire : absences répétées, retards chroniques, incidents et sanctions relevant de la direction après instruction par le surveillant général (R18). Le directeur décide dans le circuit prévu, avec recours tracé.

## Parcours et présentation

File des escalades avec historique de l’élève selon habilitation, rapports des surveillants, décisions antérieures et recours en cours.

Recherche et ordre • Gravité, date / escalades ouvertes en tête.

Informations à afficher • Élève concerné (habilité), faits instruits, pièces, décisions antérieures, délais de recours.

Téléphone • Cartes par escalade.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Décision | Oui | Mesure prévue au règlement de l’école | Mesure hors référentiel refusée |
| Motif | Oui | Faits et pièces cités | Décision non motivée impossible |
| Notification famille | Oui si sanction | Via les canaux autorisés de l’école | Famille non jointe : relance tracée, jamais de décision fictive |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Instruire l’escalade | Complète le dossier avec les services | Pièces manquantes nommées |
| Décider | Rend la mesure datée et motivée | Recours ouvert selon le délai configuré |
| Recevoir un recours | Réexamine avec le dossier complet | Décision révisée versionnée, jamais réécrite |
| Transmettre à l’Owner | Escalade structurante hors compétence | Historique joint |

## Règle de décision

Le directeur décide sur dossier instruit ; les signalements de terrain (R19/R18) ne sont jamais des décisions. Un recours rouvre l’instruction, pas la sanction en silence.

Habilitation • Décider les escalades dans son périmètre ; sanctionner selon le référentiel de l’école.

Destinataires • Famille et élève concernés, surveillant général, Owner sur les cas structurants.

## Permissions, cumul et délégations

Le directeur ne statue pas sur un incident qu’il a lui-même signalé comme témoin sans l’avis du surveillant général joint au dossier.

## Validation directe et par email

Décision directe dans l’écran avec notification ; recours selon les canaux de l’école.

## Variantes selon la taille

Petite école : le directeur instruit souvent seul avec le surveillant. Grande école : file instruite par R18, décisions du directeur.

## Exemple de travail

Absences répétées d’un élève sur 3 semaines : justificatifs incomplets, entretien famille tracé, mesure décidée avec suivi daté ; recours reçu et instruction révisée versionnée.

## Erreurs, notifications, historique et mobile

Dossier sans pièces d’instruction : décision impossible. Recours dans le délai : réexamen obligatoire tracé. Mobile : cartes par escalade.

## Contrôles de recette

1. Décider sans instruction jointe : refus.
2. Recours dans le délai : dossier rouvert, sanction antérieure conservée au journal.
3. Mesure hors référentiel refusée.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-06 · Présences et discipline
- DIR-08 · Familles et communication

---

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

# Finance

<!--ID:DIR-07-->
<!--NAV:Pages du propriétaire-->

`/school/finance` (budget du directeur)

Quelles enveloppes puis-je engager, quels écarts suivre, et que transmettre à l’Owner ou au responsable financier ?

## Définition et objectif

Pilotage budgétaire du directeur dans les enveloppes déléguées par l’Owner : budgets de l’école, dépenses préparées et validées dans les bornes, écarts suivis avec R12. La facturation des familles et la caisse restent à la fonction finance.

## Parcours et présentation

Budgets par enveloppe avec consommé et restant, dépenses en attente dans la borne, écarts datés.

Recherche et ordre • Écart décroissant, échéance.

Informations à afficher • Enveloppe, budget, consommé, restant, dépenses, écarts.

Téléphone • Cartes par enveloppe.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle éhoue |
|---|---|---|---|
| Enveloppe | Oui | Budgets ouverts de l’école | Enveloppe close refusée |
| Montant | Oui | ≤ restant de l’enveloppe dans la borne déléguée | Dépassement : transmission à l’Owner |
| Justification | Oui | Objet et pièces | Dépense non justifiée refusée |
| Devise | Lecture | Celle de l’enveloppe | Mélange refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer une dépense | Crée la demande dans l’enveloppe | Pièces jointes exigées selon le seuil |
| Valider dans la borne | Engage l’enveloppe si la séparation l’autorise | Jamais sa propre demande sensible |
| Transmettre à l’Owner | Dossier complet au-delà de la borne | Aucun engagement |
| Exporter le budget | État daté par enveloppe | Droit d’export financier |

## Règle de décision

Le directeur engage dans les enveloppes et bornes nommées par l’Owner ; tout dépassement est une transmission, jamais un dépassement silencieux. Les écritures restent celles de la fonction finance.

Habilitation • Budgets et dépenses bornées ; facturation et encaissement : R12 ou Owner exerçant.

Destinataires • R12 sur les engagements ; Owner sur les dépassements et écarts majeurs.

## Permissions, cumul et délégations

Les bornes sont affichées avant chaque validation ; le cumul finance ne supprime pas la séparation demandeur/valideur.

## Validation directe et par email

Validation dans la borne selon le canal configuré de l’école ; au-delà, visa de l’Owner.

## Variantes selon la taille

Petite école : budget tenu avec l’Owner. Grande école : enveloppes par service, directeur arbitre les écarts.

## Exemple de travail

Enveloppe « sorties scolaires » : budget 60 000 MAD, consommé 41 500 MAD, dépense de 12 000 MAD validée dans la borne ; une seconde de 9 000 MAD dépasserait le restant utile et part à l’Owner.

## Erreurs, notifications, historique et mobile

Enveloppe épuisée : blocage nommé avec le restant. Notifications au R12 et à l’Owner selon les seuils. Historique des engagements. Mobile : cartes par enveloppe.

## Contrôles de recette

1. Dépasser l’enveloppe : transmission obligatoire, aucun engagement.
2. Valider sa propre dépense sensible : refus de séparation.
3. Reste d’enveloppe égal au relu après validation.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-01 · Pilotage quotidien
- DIR-08 · Familles et communication

---

# Familles et communication

<!--ID:DIR-08-->
<!--NAV:Pages du propriétaire-->

`/school/communication`

Quelles décisions et informations les familles reçoivent-elles, par quel canal, avec quelle preuve d’envoi ?

## Définition et objectif

Communication de direction aux familles : décisions d’admission et de résultats, réunions, incidents suivis. Les envois nominatifs sensibles restent dans les conversations autorisées, jamais en liste collective.

## Parcours et présentation

Files de messages et annonces de direction, aperçu des destinataires comptés, suivi des échecs.

Recherche et ordre • Date, priorité, état d’envoi.

Informations à afficher • Objet, destinataires comptés, canal, date, résultat.

Téléphone • Cartes par envoi.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Objet / contenu | Oui | Longueurs par canal | Refus au champ |
| Destinataires | Oui | Groupes nommés ou familles concernées nommément | Liste incluant une donnée individuelle collective refusée |
| Canal | Oui | Portail, email, SMS configurés | Consentement canal absent signalé avant envoi |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Composer | Prépare avec aperçu des destinataires | Aucun envoi |
| Envoyer | Émet après récapitulatif lu | Échec par destinataire visible |
| Relancer un échec | Réessaie les seuls échecs | Aucun doublon chez les déjà joints |
| Archiver | Classe l’envoi et ses accusés | Historique conservé |

## Règle de décision

La preuve d’envoi vaut par destinataire, pas par campagne globale. Une information nominative (décision, résultat, solde) part uniquement au destinataire nommé.

Habilitation • Communiquer au nom de la direction dans son périmètre.

Destinataires • Familles concernées nommément ou groupes affichés au récapitulatif.

## Permissions, cumul et délégations

La communication courante peut être déléguée à R17 ; les décisions de direction restent signées par le directeur.

## Validation directe et par email

Envoi direct après récapitulatif ; les décisions jointes suivent leurs circuits propres.

## Variantes selon la taille

Petite école : le directeur écrit lui-même. Grande école : campagnes préparées par R17, signées par le directeur.

## Exemple de travail

Lettre de rentrée aux familles de 6e : 96 destinataires comptés, 1 échec email relancé, accusé portail complet archivé.

## Erreurs, notifications, historique et mobile

Échec nominatif relançable sans doublon. Consentements canal vérifiés avant envoi. Historique complet. Mobile : récapitulatif avant envoi.

## Contrôles de recette

1. Joindre un relevé individuel à une annonce collective : refus avec l’alternative nominative.
2. Échec email : relance ciblée seulement.
3. Destinataires comptés égaux au récapitulatif relu.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-02 · Admissions
- DIR-05 · Vie scolaire et discipline

---

# Annexe — Les 59 écrans d’établissement et le point de vue Directeur

<!--ID:DIR-ANNEXE-->
<!--NAV:Pages du propriétaire-->

La fiche canonique de chaque écran BP-SCH est produite une seule fois en phase transverse et partagée par tous les rôles de l’école. Le point de vue directeur ci-dessous complète le dossier R09 sans le copier.

| Code | Écran | Point de vue Directeur |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page DIR-01 ; files de décision opérationnelles |
| BP-SCH-002 | Classes | Effectifs et capacités suivis ; structure avec R11 |
| BP-SCH-003 | Matières | Référentiels relus ; arbitrages d’organisation |
| BP-SCH-004 | Programmes scolaires | Suivi des progressions par les indicateurs |
| BP-SCH-005 | Évaluations | Complétude des séries avant validation |
| BP-SCH-006 | Examens | Calendrier relu ; incidents escaladés |
| BP-SCH-007 | Emplois du temps | Publication relue ; remplacements arbitrés |
| BP-SCH-008 | Années scolaires | Ouverture suivie avec l’Owner |
| BP-SCH-009 | Compétences | Synthèses par cycle seulement |
| BP-SCH-010 | Admissions | Page DIR-02 ; décision sur dossier complet |
| BP-SCH-011 | Réinscriptions | Décisions et exceptions suivies |
| BP-SCH-012 | Présences et absences | Page DIR-06 ; contestations escaladées |
| BP-SCH-013 | Catalogue des services et articles | Tarifs relus avec R12 |
| BP-SCH-014 | Communication et annonces | Page DIR-08 |
| BP-SCH-015 | Messagerie interne | Conversations de direction |
| BP-SCH-016 | Centre de notifications | Alertes opérationnelles de l’école |
| BP-SCH-017 | Tâches de communication | Campagnes de direction suivies |
| BP-SCH-018 | Discipline et vie scolaire | Page DIR-05 ; escalades décidées |
| BP-SCH-019 | Documents et attestations | Documents officiels de direction relus |
| BP-SCH-020 | Tarifs et frais scolaires | Grilles relues ; validation selon seuils |
| BP-SCH-021 | Factures scolaires | Volumes et impayés par les synthèses |
| BP-SCH-022 | Paiements et encaissements | Recouvrement suivi, détail à la finance |
| BP-SCH-023 | Caisses | Écarts relus ; ouverture/fermeture à la finance |
| BP-SCH-024 | Dépenses | Enveloppes de la page DIR-07 |
| BP-SCH-025 | Budgets | Arbitrages d’enveloppes avec l’Owner |
| BP-SCH-026 | Comptabilité générale | États lus ; écritures à la finance |
| BP-SCH-027 | Gouvernance | Organigramme lu ; nomination réservée à l’Owner |
| BP-SCH-028 | Approbations | File du directeur selon les règles |
| BP-SCH-029 | Audit établissement | Propres décisions relues ; journal à l’Owner en synthèse |
| BP-SCH-030 | Délégations | Délégations reçues exercées dans leurs bornes |
| BP-SCH-031 | Fonctionnalités (Modules actifs) | Lecture seule ; demandes via l’Owner |
| BP-SCH-032 | Membres | Registre lu ; gestion à l’Owner/R13 |
| BP-SCH-033 | Organisation | Structure préparée avec R11 |
| BP-SCH-034 | Permissions et attribution des responsabilités | Ses droits effectifs relus ; attribution à l’Owner |
| BP-SCH-035 | Privacy et confidentialité | Règles relues ; habilitations respectées |
| BP-SCH-036 | Rôles de l’établissement | Catalogue lu |
| BP-SCH-037 | Sécurité | Alertes relues ; configuration à l’Owner |
| BP-SCH-038 | Workflows de validation | Règles appliquées ; configuration à l’Owner |
| BP-SCH-039 | Notes et bulletins | Page DIR-03 |
| BP-SCH-040 | Devoirs | Suivi par les indicateurs |
| BP-SCH-041 | Tableau de bord RH | Effectifs et échéances en volumes |
| BP-SCH-042 | Carrière et évolutions | Dossiers selon habilitation |
| BP-SCH-043 | Dossiers du personnel | Lecture selon habilitation |
| BP-SCH-044 | Congés et absences RH | Validations selon la règle de l’école |
| BP-SCH-046 | Qualifications et diplômes | Pièces relues par échéance |
| BP-SCH-047 | Recrutement | Besoins déclarés ; embauche selon R16/Owner |
| BP-SCH-048 | Logistique et équipements | Incidents et besoins arbitrés |
| BP-SCH-049 | Activités parascolaires | Inscriptions relues |
| BP-SCH-050 | Cantine scolaire | Volumes relus |
| BP-SCH-051 | Installations et salles | Capacités et conflits arbitrés |
| BP-SCH-052 | Infirmerie et santé scolaire | Escalades non médicales seulement ; aucun dossier nominatif sans habilitation |
| BP-SCH-053 | Bibliothèque et CDI | Volumes relus |
| BP-SCH-054 | Transport scolaire | Lignes relues ; incidents arbitrés |
| BP-SCH-055 | Import/Export Massar | Imports relus avant validation |
| BP-SCH-056 | Identité visuelle (Branding) | Lecture ; changements via l’Owner |
| BP-SCH-057 | Élèves | Page DIR-04 |
| BP-SCH-058 | Tâches de l’établissement | Tâches de direction suivies |
| BP-SCH-059 | Espace de travail (Workspace) | Missions des services suivies |
| BP-SCH-060 | Rentrée et passage d’année | Passage validé avec l’Owner et R11 |

BP-SCH-045 (Paie du personnel) est absent du périmètre directeur : aucun accès nominatif de paie au titre de ce rôle.
