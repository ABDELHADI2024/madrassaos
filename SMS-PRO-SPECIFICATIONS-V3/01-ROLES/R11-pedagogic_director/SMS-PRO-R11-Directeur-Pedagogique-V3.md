# Directeur pédagogique

R11 · pedagogic_director · Espace établissement · Version 3 pour examen

Le directeur pédagogique construit la structure d’apprentissage de l’école : années, cycles, niveaux, filières, classes, matières et coefficients, programmes, affectation des enseignants, emplois du temps sans conflit, évaluations, examens, notes et compétences, bulletins validés puis publiés aux portails concernés. Il ne touche ni aux finances complètes ni aux dossiers RH.

## Identité du rôle

| Élément | Définition pour R11 |
|---|---|
| Numéro et identifiant | R11 · `pedagogic_director` |
| Espace | Établissement (`/school/academics`) |
| Objectif principal | Garantir une organisation pédagogique cohérente et des résultats publiés fiables, du programme à la délibération |
| Supérieur éventuel | Directeur d’établissement (R10) ; nomination par l’Owner |
| Collaborateurs | Enseignants (R20), surveillant général (R18), secrétaire (R14), admissions (R15) |
| Personnes supervisées | Enseignants dans leurs affectations et séries publiées |
| Relations externes | Familles via les bulletins publiés ; responsable pédagogique du groupe (R04) pour les plans |

## Responsabilités

- **Principales** : maintenir années, cycles, niveaux, filières, classes et capacités ; définir matières, coefficients et programmes ; affecter les enseignants aux classes et matières ; valider les emplois du temps sans conflit (enseignant, classe, salle) ; superviser évaluations, examens et notes ; vérifier complétude et calculs, renvoyer les écarts aux enseignants, faire valider la version consolidée selon le circuit et publier ; préparer conseils de classe, passages et redoublements avec R10.
- **Secondaires** : suivi des devoirs et du cahier de texte en synthèse, compétences par cycle.
- **Cumulable** avec enseignant : ses propres classes restent en contexte enseignant ; il ne valide pas ses propres séries en double casquette sans la trace des deux contextes.
- **Interdits** : accéder aux données financières complètes, gérer les dossiers RH nominatifs, publier une série incomplète, modifier une note d’enseignant à sa place (renvoi avec motif), dépasser les seuils de publication fixés par l’école.

## Cycle de vie du rôle

Nomination par l’Owner (ou le directeur selon la règle de l’école) avec cycles couverts ; activation du contexte ; modification des cycles par nouvelle version ; suspension/révocation par l’autorité de nomination avec transmission des séries en validation ; les champs obligatoires (coefficients, dates d’évaluation, motifs de retour) restent exigés.

## Première connexion

Arrivée sur `/school/academics` : classes sans matière affectée, emplois du temps en conflit, évaluations en retard, séries incomplètes, matières sans enseignant. Les écrans vides nomment le service manquant au lieu d’afficher des zéros.

## Navigation complète

Tableau de bord pédagogique, Classes, Matières, Programmes scolaires, Évaluations, Examens, Emplois du temps, Années scolaires, Compétences, Notes et bulletins, Devoirs (suivi), Élèves (registre pédagogique), Rentrée et passage d’année, Import/Export Massar (notes).

## Organisation selon la taille de l’école

- **Petite école** : le R11 est souvent aussi enseignant principal ; il prépare et valide en deux contextes tracés.
- **École moyenne** : il coordonne les enseignants et les séries par cycle.
- **Grande école** : validation par cycle déléguée, arbitrage central sur les anomalies et les emplois du temps.

## Le cas filé DEMO1

Pour le T1 2026-2027, R11 vérifie la série de 6e A : 2 évaluations manquantes en mathématiques et un coefficient erroné en histoire-géographie sont renvoyés à l’enseignante avec motifs ; la version corrigée est revalidée, puis le directeur publie les bulletins aux seuls élèves et parents concernés. Une correction ultérieure d’une note produit une v2 tracée, la v1 publiée restant consultable au journal.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Années, cycles, classes | AUTORISÉ | AUTORISÉ | CONDITIONNEL (avant ouverture de l’année) | Ouvrir selon la règle : CONDITIONNEL | Archiver une structure non ouverte : CONDITIONNEL | AUTORISÉ |
| Matières, coefficients, programmes | AUTORISÉ | AUTORISÉ | CONDITIONNEL (version datée) | Publier le référentiel : CONDITIONNEL | INTERDIT (versionning) | AUTORISÉ |
| Affectations enseignants | AUTORISÉ | AUTORISÉ | AUTORISÉ (daté) | VALIDER les emplois du temps : AUTORISÉ | Réaffecter : AUTORISÉ | AUTORISÉ |
| Emplois du temps | AUTORISÉ | AUTORISÉ | CONDITIONNEL (republication versionnée) | Publier sans conflit : AUTORISÉ | INTERDIT une version publiée | AUTORISÉ |
| Évaluations et examens | AUTORISÉ | AUTORISÉ | CONDITIONNEL (avant publication) | Valider les séries : AUTORISÉ | INTERDIT après publication | AUTORISÉ |
| Notes et bulletins | AUTORISÉ | INTERDIT (saisie aux enseignants) | Renvoyer en correction : AUTORISÉ | Valider la version consolidée : AUTORISÉ | INTERDIT | AUTORISÉ (publiés) |
| Compétences et devoirs (suivi) | AUTORISÉ | Référentiels : AUTORISÉ | CONDITIONNEL | Valider les référentiels : AUTORISÉ | INTERDIT | AUTORISÉ |
| Élèves (registre pédagogique) | AUTORISÉ | INTERDIT | CONDITIONNEL (affectations tracées) | Valider passages : CONDITIONNEL | INTERDIT | CONDITIONNEL |
| Finance et RH nominatifs | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Publication des bulletins, ouverture d’année, validation d’un emploi du temps structurant : canaux configurés par l’école (directe ou email), une seule décision par version. Le renvoi en correction à un enseignant n’est pas un visa : c’est une transmission tracée dans l’écran.

## Décision, exécution et notification

Série validée ≠ publiée : les états restent distincts. Une correction après publication crée une nouvelle version ; les portails basculent ensemble sur la version validée. Journal : auteur, contexte exercé, classe, période, motifs de retour, destinataires.

## Calculs de référence

Moyenne d’une matière = somme des notes publiées pondérées par leurs coefficients d’évaluation, divisée par la somme des coefficients des évaluations présentes au barème, à la précision configurée (exemple fictif : 2 décimales). Moyenne générale = pondération par les coefficients de matières. Une évaluation manquante ne vaut jamais zéro : la série est incomplète et nommée.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R11

- Orientation (ARB-01 à 04) : R11 définit le cadre ; conduite des entretiens déléguée aux enseignants principaux et au surveillant général dans leurs périmètres.
- Massar : l’import/export suit DOC-MSS ; aucune écriture externe sans aperçu et rapprochement (voir page dédiée du dossier).

## Origine et suivi

Blueprint §05-R11, §09 ; V2 fiche « Directeur pédagogique ». Suivi V3 : R11 produit pour examen après R10.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé bulletin |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Indicateurs publiés vers R04 |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages PED ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Organisation et bilans |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de publication |
| 19 Calculs | Moyennes pondérées ; conflits d’emploi du temps |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Deux interrupteurs ; rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Versions de bulletins |
| 28 Exports | Exports publiés seulement |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Organisation pédagogique

<!--ID:PED-01-->
<!--NAV:Pages pédagogiques-->

`/school/academics` (années, classes, matières)

La structure est-elle cohérente — cycles, classes, matières, coefficients — avant d’y affecter élèves et enseignants ?

## Définition et objectif

Construction de la structure : année scolaire, cycles et niveaux, filières, classes avec capacités, matières et coefficients, programmes par niveau. Toute modification après ouverture passe par une version datée.

## Parcours et présentation

Étapes année → cycles → classes → matières/coefficients → programmes, avec contrôles de cohérence en continu.

Recherche et ordre • Étapes par dépendance / anomalies en tête.

Informations à afficher • Année, cycles, classes, capacités, matières, coefficients, programmes.

Téléphone • Étapes empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Année | Oui | Dates de début/fin incluses, une seule ouverte à la fois par cycle | Chevauchement refusé |
| Cycle / niveau / filière | Oui | Référentiel de l’école | Doublon refusé |
| Classe | Oui | Nom, niveau, capacité > 0 | Capacité nulle refusée |
| Matière et coefficient | Oui | Coefficient > 0 | Coefficient nul ou négatif refusé |
| Programme | Selon niveau | Progression et objectifs | Programme manquant signalé, jamais inventé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer l’année suivante | Copie en brouillon versionné | L’année en cours inchangée |
| Vérifier la cohérence | Liste classes sans matière, matières sans enseignant prévu | Anomalies nommées |
| Publier la structure | Rend la version opposable | Conflits bloquants levés |

## Règle de décision

Un changement de coefficient en cours d’année ne recalcule pas rétroactivement les moyennes publiées : il s’applique à la période suivante par nouvelle version.

Habilitation • Construire et modifier avant ouverture ; ouvrir selon la règle de l’école.

Destinataires • Enseignants des classes concernées à la publication.

## Permissions, cumul et délégations

En petite école, l’Owner-R11 prépare tout seul ; en grande école, R11 propose et le directeur arbitre les capacités.

## Validation directe et par email

Ouverture d’année et publication de structure : confirmation directe avec récapitulatif ; visa email seulement si la politique l’impose.

## Variantes selon la taille

Petite école : structure courte tenue par le R11-enseignant. Grande école : cycles multiples, vérifications par site.

## Exemple de travail

Année 2027-2028 préparée en brouillon : la classe de 6e affiche une capacité de 30 ; une affectation de 32 élèves sera bloquée à la page Affectations.

## Erreurs, notifications, historique et mobile

Matière sans enseignant prévu nommée avant la rentrée. Historique des versions de structure. Mobile : étapes empilées.

## Contrôles de recette

1. Coefficient nul refusé sans perdre la saisie.
2. Copie d’année : source intacte.
3. Changement de coefficient après publication : période suivante seulement.
4. Rejouer les cinq essais communs.

## Continuer vers

- PED-02 · Emplois du temps et affectations
- PED-03 · Évaluations, notes et bulletins

---

# Emplois du temps et affectations

<!--ID:PED-02-->
<!--NAV:Pages pédagogiques-->

`/school/timetable`

Chaque enseignant, classe et salle est-il libre au même moment — et qui remplace une absence ?

## Définition et objectif

Construction des emplois du temps sans conflit d’enseignant, de classe ou de salle ; affectation des enseignants aux classes et matières ; remplacements ponctuels tracés.

## Parcours et présentation

Grille par classe et par enseignant avec conflits surlignés textuellement (pas seulement en couleur), génération assistée puis validation humaine.

Recherche et ordre • Conflits en tête, classe.

Informations à afficher • Créneau, classe, matière, enseignant, salle, conflit éventuel.

Téléphone • Liste des créneaux et conflits en cartes (la grille complète reste desktop).

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Créneau | Oui | Jour et horaires du calendrier | Hors calendrier refusé |
| Enseignant | Oui | Affecté à la matière de la classe | Non affecté : conflit nommé |
| Salle | Selon la matière | Salle du site avec capacité | Capacité insuffisante signalée |
| Remplacement | Si absence | Remplaçant habilité à la matière | Remplaçant non habilité refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Générer sans conflits | Propose une grille respectant les contraintes | Unions de créneaux existants signalées |
| Valider et publier | Rend la grille opposable aux portails concernés | Conflits bloquants levés exigés |
| Affecter un remplaçant | Remplace un créneau daté | Historique du titulaire conservé |
| Exporter | Grilles datées par classe/enseignant | Droit d’export des emplois publiés |

## Règle de décision

Aucun doublon d’enseignant, de classe ou de salle au même créneau dans une version publiée. Un remplacement ne réécrit jamais la grille d’origine.

Habilitation • Construire et valider : R11 ; publier : selon la règle de l’école.

Destinataires • Enseignants et classes concernés ; familles pour les changements publiés.

## Permissions, cumul et délégations

Disponibilités déclarées par les enseignants ; le R11 arbitre les conflits, jamais en supprimant silencieusement un cours.

## Validation directe et par email

Publication directe après récapitulatif des conflits levés ; versioning à chaque republication.

## Variantes selon la taille

Petite école : grilles manuelles simples. Grande école : génération assistée par cycle, validations par niveau.

## Exemple de travail

Conflit détecté : l’enseignant de mathématiques est affecté à 6e A et 5e B le mardi 10 h. La grille n’est pas publiable tant que le conflit n’est pas levé par réaffectation datée.

## Erreurs, notifications, historique et mobile

Conflits nommés texte + couleur. Notifications aux enseignants concernés à la publication et aux remplacements. Historique des versions. Mobile : conflits et créneaux en cartes.

## Contrôles de recette

1. Publier avec un conflit bloquant : refus avec les trois ressources en conflit nommées.
2. Remplacer un enseignant absent : grille d’origine intacte, remplacement daté visible.
3. Double publication de la même version : aucun doublon de créneau côté portails.
4. Rejouer les cinq essais communs.

## Continuer vers

- PED-03 · Évaluations, notes et bulletins
- PED-04 · Examens et compétences

---

# Évaluations, notes et bulletins

<!--ID:PED-03-->
<!--NAV:Pages pédagogiques-->

`/school/grades`

Quelles séries sont complètes et calculables, quelles corrections renvoyer, et quelle version publier ?

## Définition et objectif

Chaîne complète des résultats : évaluations définies, notes saisies par les enseignants (R20), vérification de complétude et des coefficients, renvoi des écarts, validation de la version consolidée, publication des bulletins aux élèves et parents liés.

## Parcours et présentation

Files par classe et période : incomplètes nommées, anomalies de calcul, séries validables ; publication par version avec récapitulatif des classes.

Recherche et ordre • Anomalies en tête, période.

Informations à afficher • Classe, matière, évaluations, complétude, coefficients appliqués, anomalies, état de publication.

Téléphone • Cartes par classe avec complétude en premier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Évaluation | Oui | Type, date, coefficient > 0, barème | Coefficient invalide refusé |
| Note | Saisie enseignant | /20 ou barème du référentiel | Hors barème refusée chez l’enseignant |
| Retour de correction | Oui si renvoi | Motif par ligne ou par série | Renvoi sans motif impossible |
| Version publiée | Calculé | v1, v2… datées | Publication d’une version remplacée refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Vérifier la série | Complétude, barèmes, coefficients | Manques nommés par matière |
| Renvoyer en correction | Retour daté à l’enseignant concerné | Aucune note modifiée par R11 |
| Valider la version | Fige la série consolidée | Anomalies bloquantes levées exigées |
| Publier les bulletins | Rend la version visible aux destinataires habilités | Classes confirmées au récapitulatif |
| Publier un correctif | Nouvelle version suite à correction | v1 conservée au journal, portails basculés ensemble |

## Règle de décision

Moyenne matière pondérée par les coefficients des évaluations présentes au barème ; une évaluation manquante rend la série incomplète, jamais zéro. Une correction après publication produit une nouvelle version tracée ; le directeur (R10) valide la publication selon le circuit de l’école quand la règle l’exige.

Habilitation • Définir et vérifier : R11 ; saisir : R20 ; valider/publier : validation croisée R11/R10 selon la configuration.

Destinataires • Enseignants sur les retours ; élèves et parents liés à la publication ; R10 sur les anomalies.

## Permissions, cumul et délégations

Le R11-enseignant ne valide pas ses propres séries sans la trace des deux contextes et, si la règle l’exige, celle du directeur.

## Validation directe et par email

Validation de série directe dans l’écran ; publication soumise au canal configuré si un visa distinct est prévu.

## Variantes selon la taille

Petite école : séries de quelques classes.validées par le R11 seul. Grande école : validations par cycle, anomalies arbitrées centralement.

## Exemple de travail

6e A T1 : mathématiques incomplète (2 évaluations manquantes) renvoyée avec motifs ; histoire-géographie coefficient corrigé côté référentiel (version datée, période suivante) ; série revalidée puis publiée.

## Erreurs, notifications, historique et mobile

Manques et anomalies nommés ligne par ligne. Notifications aux enseignants et, à la publication, aux portails concernés seulement. Historique des versions. Mobile : cartes par classe.

## Contrôles de recette

1. Valider une série incomplète : refus avec les manques.
2. Note hors barème chez l’enseignant : refusée à la source.
3. Correction après publication : v2 publiée, v1 retrouvée au journal.
4. Rejouer les cinq essais communs.

## Continuer vers

- PED-04 · Examens et compétences
- PED-05 · Rentrée, passage d’année et Massar

---

# Examens et compétences

<!--ID:PED-04-->
<!--NAV:Pages pédagogiques-->

`/school/academics/exams` · `/school/academics/competencies`

Le calendrier d’examens est-il cohérent, et les compétences suivies sans notes quand le cycle l’exige ?

## Définition et objectif

Examens (calendrier, convocations, placement en salle, résultats et procès-verbaux) et compétences (référentiels, grilles, progression individuelle, bilans sans notes pour les cycles concernés).

## Parcours et présentation

Calendrier des épreuves par classe, convocations nominatives aux seuls concernés, résultats après validation ; référentiels de compétences par cycle.

Recherche et ordre • Date d’épreuve croissante.

Informations à afficher • Épreuve, date, salle, convoqués, résultats validés ; compétence, niveau, progression.

Téléphone • Cartes par épreuve.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Épreuve | Oui | Classe(s), matière, date, durée | Chevauchement de salle refusé |
| Convocation | Calculée | Élèves des classes concernées | Classe hors épreuve exclue |
| Compétence | Oui (référentiel) | Code, cycle, descripteur | Doublon de code refusé |
| Résultat d’examen | Après validation | Version datée | Publication partielle refusée hors règle |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Planifier | Crée l’épreuve et réserve les salles | Conflits nommés |
| Convoquer | Émet les convocations des classes concernées | Aucun élève hors classe |
| Valider les résultats | Fige le procès-verbal de l’épreuve | Corrections par nouvelle version |
| Publier les bilans de compétences | Rend les bilans des cycles sans notes | Cycles chiffrés exclus par construction |

## Règle de décision

Un résultat d’examen publié ne se réécrit pas : correction = nouvelle version du procès-verbal, notifiée aux concernés.

Habilitation • Planifier et valider : R11 ; surveiller : rôles de vie scolaire selon affectation.

Destinataires • Élèves convoqués, enseignants, portails concernés à la publication des résultats.

## Permissions, cumul et délégations

L’anonymat des copies, quand il est configuré, est levé seulement au moment de la saisie des notes par les personnes habilitées au décodage.

## Validation directe et par email

Validation des résultats directe avec récapitulatif ; publication selon la configuration de l’école.

## Variantes selon la taille

Petite école : poche d’examens simple. Grande école : placements par salle et vagues par cycle.

## Exemple de travail

Examen de mathématiques de 6e le 15/01/2027 : 2 salles réservées sans chevauchement, 58 convoqués des deux classes, procès-verbal validé en v1.

## Erreurs, notifications, historique et mobile

Salle en double bloquante. Notifications aux convoqués et enseignants. Historique des versions. Mobile : cartes par épreuve.

## Contrôles de recette

1. Chevauchement de salle refusé.
2. Convocation d’un élève hors classe impossible.
3. Correction de résultat : v2 datée, v1 retrouvée.
4. Rejouer les cinq essais communs.

## Continuer vers

- PED-03 · Évaluations, notes et bulletins

---

# Rentrée, passage d’année et Massar

<!--ID:PED-05-->
<!--NAV:Pages pédagogiques-->

`/school/academics/years` · Import/Export Massar

La rentrée et le passage d’année sont-ils préparés sans perdre les affectations, et les échanges Massar sont-ils rapprochés avant écriture ?

## Définition et objectif

Ouverture de la nouvelle année (copie contrôlée de la structure), décisions de passage et redoublement préparées avec les conseils de classe, et échanges Massar : import des élèves, export des notes, contrôle et rapprochement avant toute écriture.

## Parcours et présentation

Assistant de rentrée et de passage avec listes récapitulatives ; imports avec aperçu, rejets nommés et historique ; exports avec périmètre confirmé.

Recherche et ordre • Étapes de rentrée / rejets en tête.

Informations à afficher • Année cible, décisions de passage, lignes importées/rejetées, exports émis.

Téléphone • Étapes empilées, rejets en cartes.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Décision de passage | Oui par élève concerné | Passage, redoublement, orientation selon les conseils | Décision sans conseil tracé refusée hors règle |
| Fichier d’import | Oui | Format du modèle de l’école | Format invalide refusé avant aperçu |
| Ligne rejetée | À corriger | Motif ligne par ligne | Import partiel sans relecture refusé |
| Export de notes | Oui | Période publiée seulement | Brouillons exclus par construction |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer le passage | Propose les décisions des conseils | Validation du directeur selon la règle |
| Importer (aperçu) | Montre lignes valides et rejetées | Aucune écriture avant confirmation |
| Confirmer l’import | Écrit les seules lignes valides relues | Rapprochement des doublons proposé |
| Exporter vers Massar | Fichier des notes publiées du périmètre | Aperçu et totaux confirmés |

## Règle de décision

Aucune ligne d’import ne s’écrit sans aperçu relu ; un doublon est rapproché, jamais fusionné en silence. Le passage d’année ne réécrit jamais l’année close.

Habilitation • Préparer et importer : R11 ; valider le passage : direction selon la règle ; exporter : droit Massar de l’école.

Destinataires • Conseils de classe et direction sur les listes ; familles concernées par les décisions effectives.

## Permissions, cumul et délégations

Imports délégables en préparation ; la confirmation d’écriture reste au R11 ou à son délégué borné.

## Validation directe et par email

Confirmation directe après aperçu ; les décisions individuelles de passage suivent les canaux de l’école.

## Variantes selon la taille

Petite école : rentrée manuelle courte. Grande école : passages par cycle avec listes récapitulées.

## Exemple de travail

Import Massar de 120 élèves : 116 lignes valides, 4 rejetées (dates invalides nommées) ; confirmation des 116 après relecture, rejets corrigés en second import rapproché.

## Erreurs, notifications, historique et mobile

Rejets ligne par ligne conservés. Notifications aux conseils concernés. Historique des imports/exports. Mobile : étapes et rejets en cartes.

## Contrôles de recette

1. Importer sans aperçu : impossible par construction.
2. Doublon d’élève : rapprochement proposé, aucune fusion silencieuse.
3. Export incluant un brouillon : refus, publications seules.
4. Rejouer les cinq essais communs.

## Continuer vers

- PED-01 · Organisation pédagogique

---

# Annexe — Écrans pédagogiques et points de vue R11

<!--ID:PED-ANNEXE-->
<!--NAV:Pages pédagogiques-->

| Code | Écran | Point de vue Directeur pédagogique |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Vues pédagogiques : séries en retard, matières sans enseignant |
| BP-SCH-002 | Classes | Page PED-01 ; capacités et structure |
| BP-SCH-003 | Matières | Coefficients et référentiels versionnés |
| BP-SCH-004 | Programmes scolaires | Progressions par niveau |
| BP-SCH-005 | Évaluations | Définition des épreuves et barèmes |
| BP-SCH-006 | Examens | Page PED-04 |
| BP-SCH-007 | Emplois du temps | Page PED-02 ; validation sans conflit |
| BP-SCH-008 | Années scolaires | Page PED-05 |
| BP-SCH-009 | Compétences | Page PED-04 ; cycles sans notes |
| BP-SCH-039 | Notes et bulletins | Page PED-03 |
| BP-SCH-040 | Devoirs | Suivi des rendus en synthèse, saisie aux enseignants |
| BP-SCH-055 | Import/Export Massar | Page PED-05 |
| BP-SCH-057 | Élèves | Registre pédagogique et affectations |
| BP-SCH-060 | Rentrée et passage d’année | Page PED-05 |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles ; les points de vue Owner et Directeur y sont décrits (R09, R10).
