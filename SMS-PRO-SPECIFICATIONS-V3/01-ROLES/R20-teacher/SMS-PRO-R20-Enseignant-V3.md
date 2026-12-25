# Enseignant

R20 · teacher · Espace portail · Version 3 pour examen

L’enseignant prépare et dispense ses cours dans ses classes et matières affectées : emploi du temps du jour, appel de présence, cahier de texte et contenus, devoirs créés et corrigés, évaluations et notes saisies puis soumises à la validation pédagogique, communication autorisée avec les familles de ses élèves. Hors classe affectée ou période verrouillée, la saisie est interdite.

## Identité du rôle

| Élément | Définition pour R20 |
|---|---|
| Numéro et identifiant | R20 · `teacher` |
| Espace | Portail (`/portal/teacher`) |
| Objectif principal | Enseigner ses classes affectées avec des traces exactes : appel, contenus, devoirs, notes soumises |
| Supérieur éventuel | Directeur pédagogique (R11) |
| Collaborateurs | Surveillant général (présences), secrétaire, autres enseignants de la classe |
| Relations externes | Élèves de ses classes ; parents via la messagerie autorisée |

## Responsabilités

- **Principales** : préparer et dispenser cours, cahier de texte et ressources de ses classes ; prendre les présences aux créneaux affectés ; créer devoirs et contenus, suivre les rendus et corriger avec retours ; saisir évaluations et notes (distinguer absence et zéro), soumettre les séries à la validation ; communiquer dans ses conversations autorisées ; signaler les incidents de classe au surveillant général.
- **Secondaires** : conseils de classe (appréciations), remplacement ponctuel tracé quand il est désigné remplaçant.
- **Cumulable** avec un rôle local (R11, surveillant) : contextes séparés ; ses notes comme enseignant ne sont pas validées par lui-même en contexte R11 sans le visa prévu.
- **Interdits** : valider seul ses notes pour publication, accéder aux élèves hors classes affectées, accéder aux finances complètes, gérer la RH, saisir en période verrouillée.

## Cycle de vie du rôle

Affectation aux classes et matières par le directeur pédagogique ; activation seulement avec au moins une affectation ; fin d’affectation = perte immédiate des classes concernées (ses saisies passées restent au journal) ; suspension/révocation par l’autorité de nomination.

## Première connexion

Arrivée sur le tableau de bord enseignant : classes du jour et emploi du temps, devoirs à corriger, notes à saisir, messages non lus, absences non signalées de ses créneaux.

## Navigation complète

Tableau de bord, Mes classes, Emploi du temps enseignant, Appel et présences, Devoirs et contenus, Cahier de texte, Évaluations et notes, Messagerie enseignant, Mes documents, Mon profil.

## Organisation selon la taille de l’école

- **Petite école** : l’enseignant tient plusieurs matières et classes ; mêmes frontières d’affectation.
- **École moyenne** : classes spécialisées par matière.
- **Grande école** : remplacements fréquents tracés, corrections en file par échéance.

## Le cas filé DEMO1

Youssef, enseignant de mathématiques en 6e A et 5e B : il crée l’évaluation du chapitre 3 pour la 6e A, saisit les notes en distinguant une absence d’un zéro, soumet la série au directeur pédagogique ; après validation et publication, chaque élève reçoit son résultat individuel. Un devoir rendu en retard est corrigé avec retour daté ; l’élève hors classe tenté en saisie est refusé.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Mes classes et emploi du temps | AUTORISÉ (affectées) | NON APPLICABLE | INTERDIT | INTERDIT | INTERDIT | CONDITIONNEL (sa classe) |
| Appel et présences | AUTORISÉ | Appeler : AUTORISÉ | CONDITIONNEL (avant consolidation du jour) | Confirmer son appel : AUTORISÉ | INTERDIT | CONDITIONNEL (sa classe) |
| Cahier de texte et contenus | AUTORISÉ | AUTORISÉ | CONDITIONNEL (séances de ses classes) | Publier un contenu : AUTORISÉ | Retirer avant séance : CONDITIONNEL | CONDITIONNEL |
| Devoirs et corrections | AUTORISÉ | Créer : AUTORISÉ | CONDITIONNEL (avant échéance de rendu) | Corriger : AUTORISÉ | Annuler un devoir non rendu : CONDITIONNEL | CONDITIONNEL |
| Évaluations et notes | AUTORISÉ | Saisir : AUTORISÉ | CONDITIONNEL (avant soumission) | Soumettre : AUTORISÉ ; valider seul : INTERDIT | INTERDIT | CONDITIONNEL (ses séries) |
| Messagerie autorisée | AUTORISÉ (ses conversations) | Écrire : AUTORISÉ | CONDITIONNEL | INTERDIT | Archiver : CONDITIONNEL | INTERDIT |
| Documents personnels | AUTORISÉ | AUTORISÉ | AUTORISÉ | NON APPLICABLE | AUTORISÉ | AUTORISÉ (les siens) |
| Élèves hors classes, finances, RH | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

La validation des séries par la direction pédagogique suit les canaux configurés de l’école ; la soumission de l’enseignant est directe dans l’écran. Appel, contenus et corrections courants : directs et horodatés.

## Décision, exécution et notification

Créer une évaluation → saisir en distinguant absence et zéro → soumettre la série → validation R11 → publication individuelle aux élèves concernés. Une correction après soumission rouvre la série en nouvelle version avant validation.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R20

- Remplacement : un enseignant remplaçant reçoit une affectation ponctuelle datée créant exactement les mêmes frontières (classes, matières, créneaux) ; la fin de l’affectation retire l’accès.
- Les parents du portail R26 voient les résultats publiés seulement ; l’enseignant ne publie jamais directement à un parent une note non validée.

## Origine et suivi

Blueprint §05-R20, §09 ; V2 fiche « Enseignant » et parcours « Évaluer une classe ». Suivi V3 : R20 produit pour examen après R25 dans l’enchaînement documentaire (ordre de mission : R20 avant R21, contenu inchangé).

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé évaluation |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucun accès groupe |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages ENS ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Tableau enseignant |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de soumission |
| 19 Calculs | Barèmes et distinction absence/zéro |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Deux interrupteurs ; rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Séries soumises et versions |
| 28 Exports | Ses classes seulement |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Tableau enseignant, classes et agenda

<!--ID:ENS-01-->
<!--NAV:Pages enseignant-->

`/portal/teacher`

Quelles classes aujourd’hui, quels devoirs à corriger et quelles notes à saisir avant l’échéance ?

## Définition et objectif

Point de départ quotidien : emploi du temps du jour dans ses classes affectées, fils de corrections et de saisies, messages non lus, absences non signalées de ses créneaux.

## Parcours et présentation

Cartes classes du jour avec matières et salles, files devoirs à corriger et notes à saisir par échéance, messages récents.

Recherche et ordre • Horaire croissant ; files par échéance.

Informations à afficher • Mes classes, présences du jour, devoirs à corriger, notes à saisir, messages non lus.

Téléphone • Cartes par classe et créneau.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe / créneau | Lecture | Affectations en vigueur | Classe retirée : absente des choix |
| Remplacement | Si désigné | Affectation ponctuelle datée | Hors date : accès refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une classe | Élèves, contenus, devoirs de la classe | Affectée seulement |
| Aller à l’appel | Appel du créneau | Créneau de son emploi du temps |
| Voir les corrections | File des rendus par devoir | Échéances affichées |

## Règle de décision

Un élève hors classe ou une période verrouillée interdit la saisie partout dans le portail.

Habilitation • Ses classes et matières affectées seulement.

Destinataires • Interne ; élèves et parents seulement via publications et messages autorisés.

## Permissions, cumul et délégations

Le remplacement crée une affectation datée aux mêmes frontières ; la fin de l’affectation coupe l’accès.

## Validation directe et par email

NON APPLICABLE — consultation ; les soumissions suivent leurs pages.

## Variantes selon la taille

Petite école : l’enseignant tient tout son emploi du temps. Grande école : remplacements fréquents tracés.

## Exemple de travail

Mardi : 6e A mathématiques à 8 h, 5e B à 10 h ; 14 rendus à corriger pour jeudi, série de notes à saisir pour vendredi ; un message parent non lu dans sa conversation de 6e A.

## Erreurs, notifications, historique et mobile

Classe retirée en cours d’année : disparaît des files dès l’actualisation. Notifications de rendus et de rappels de saisie. Mobile : cartes par créneau.

## Contrôles de recette

1. Classe hors affectation par URL : refus sans aucun élève affiché.
2. Fin de remplacement à minuit : accès coupé au créneau suivant.
3. Files égales aux échéances réelles des devoirs et séries.
4. Rejouer les cinq essais communs.


---

# Champs obligatoires, facultatifs et conditionnels


Cette section documente, pour chaque formulaire de l ecran de Enseignant (teacher), les champs classes par nature de saisie :

- O = Obligatoire : le formulaire ne peut etre soumis sans ce champ.

- F = Facultatif : le champ peut etre laisse vide.

- C = Conditionnel : obligatoire uniquement dans certaines situations precisees.


## Note

| Champ | Nature | Regle |
|---|---|---|

| Eleve | Obligatoire | Saisie requise avant soumission |

| Matiere | Obligatoire | Saisie requise avant soumission |

| Evaluation | Obligatoire | Saisie requise avant soumission |

| Valeur | Obligatoire | Saisie requise avant soumission |

| Periode | Obligatoire | Saisie requise avant soumission |

| Commentaire | Facultatif | Saisie optionnelle |



## Devoir

| Champ | Nature | Regle |
|---|---|---|

| Titre | Obligatoire | Saisie requise avant soumission |

| Classe | Obligatoire | Saisie requise avant soumission |

| Date de rendu | Obligatoire | Saisie requise avant soumission |

| Description | Obligatoire | Saisie requise avant soumission |

| Piece jointe | Facultatif | Saisie optionnelle |



## Presence

| Champ | Nature | Regle |
|---|---|---|

| Eleve | Obligatoire | Saisie requise avant soumission |

| Date | Obligatoire | Saisie requise avant soumission |

| Statut | Obligatoire | Saisie requise avant soumission |

| Justificatif | Facultatif | Saisie optionnelle |



## Seance

| Champ | Nature | Regle |
|---|---|---|

| Matiere | Obligatoire | Saisie requise avant soumission |

| Classe | Obligatoire | Saisie requise avant soumission |

| Date | Obligatoire | Saisie requise avant soumission |

| Heure | Obligatoire | Saisie requise avant soumission |

| Contenu | Facultatif | Saisie optionnelle |




## Regle de saisie commune

Un champ obligatoire manquant bloque la soumission et affiche une erreur pres du champ concerne, sans effacer les autres saisies. Le premier champ fautif est indique par le focus et un libelle derreur explicite.


Champs conditionnels : leur obligatoire ou facultatif depend de la valeur dun autre champ du meme formulaire (exemple : reference bancaire obligatoire si le mode de paiement est Virement).

## Continuer vers

- ENS-02 · Appel et cahier de texte
- ENS-03 · Devoirs et contenus

---

# Appel et cahier de texte

<!--ID:ENS-02-->
<!--NAV:Pages enseignant-->

`/portal/teacher/attendance` · Cahier de texte

Qui est présent à ce créneau, et que s’est-il passé dans la séance pour la classe suivante ?

## Définition et objectif

Appel des présences de ses créneaux et cahier de texte par séance : contenus dispensés, devoirs annoncés, incidents de classe signalés au surveillant général.

## Parcours et présentation

Liste d’appel par classe et créneau, séance de cahier de texte avec contenu et pièces, historique par classe.

Recherche et ordre • Créneau croissant ; classe pour l’historique.

Informations à afficher • Classe, créneau, états, retard/absence justifiée déclarée, contenu de séance, pièces.

Téléphone • Appel tactile par élève ; séance en une colonne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| État par élève | Oui | Présent, retard, absent | État inconnu refusé |
| Motif déclaré | Si retard/absence connue | Texte court de la justification communiquée | Vide accepté seulement comme « non communiqué » nommé |
| Contenu de séance | Oui pour clore | Thème, activités, pièces | Séance vide signalée |
| Incident de classe | Si applicable | Faits datés transmis au R18 | Décision jamais prise ici |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Valider l’appel | Confirme les présences du créneau | Classe affectée et créneau en cours ou rattrapage tracé |
| Corriger un état | Avant consolidation du jour, avec motif | Après transmission R18 : complément seulement |
| Remplir le cahier de texte | Consigne la séance et ses pièces | Visible aux élèves et parents de la classe selon la règle |
| Signaler un incident | Transmet au surveillant général | Aucune sanction décidée ici |

## Règle de décision

L’appel manifeste la présence constatée par l’enseignant au créneau ; les justificatifs familiaux sont statués par le surveillant général, pas par l’enseignant.

Habilitation • Appeler et consigner ses créneaux seulement.

Destinataires • Surveillant général sur les absences/incidents ; classe concernée sur le cahier de texte publié.

## Permissions, cumul et délégations

Le remplaçant appelle avec son affectation ponctuelle ; ses saisies sont attribuées à son identité réelle.

## Validation directe et par visa du contenu

Appel direct horodaté ; le cahier de texte est visible selon la règle de publication de l’école.

## Variantes selon la taille

Petite école : appel et cahier du même enseignant-titulaire. Grande école : remplacements fréquents tracés par créneau.

## Exemple de travail

6e A 8 h : 24 présents, 1 retard (motif « bus »), 1 absent (motif non communiqué) ; cahier de texte « fractions — exercices 1 à 4 » publié à la classe et aux parents liés.

## Erreurs, notifications, historique et mobile

État corrigé après consolidation : complément tracé, jamais d’écrasement. Notifications d’absence au R18. Historique des séances. Mobile : appel en une main.

## Contrôles de recette

1. Appeler une classe non affectée : refus complet.
2. Corriger un absent en retard après transmission : complément daté, original conservé.
3. Cahier de texte d’une séance future publié par anticipation erronée : refus par la date du créneau.
4. Rejouer les cinq essais communs.

## Continuer vers

- ENS-03 · Devoirs et contenus
- ENS-04 · Évaluations et notes

---

# Devoirs et contenus

<!--ID:ENS-03-->
<!--NAV:Pages enseignant-->

`/portal/teacher/homework`

Quel devoir est publié, qui a rendu, et quelles corrections restent à rendre aux élèves ?

## Définition et objectif

Création des devoirs et contenus par classe affectée : consignes, échéances, pièces, suivi des rendus, corrections avec retours individualisés publiés aux élèves concernés.

## Parcours et présentation

Liste des devoirs par classe avec états de rendu, détail d’un devoir avec rendus et corrections, historique.

Recherche et ordre • Échéance croissante ; classe.

Informations à afficher • Classe, devoir, échéance, rendus, corrections, retours.

Téléphone • Cartes par devoir ; correction en une colonne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe et matière | Oui | Affectées de l’enseignant | Hors affectation refusé |
| Consigne | Oui | Texte et pièces autorisées | Vide refusée |
| Échéance | Oui | Date/heure futures à la création | Passée refusée hors rattrapage |
| Rendu élève | Lecture | Fichier déposé par l’élève | Retard nommé, jamais masqué |
| Correction | À la correction | Note éventuelle du barème et retour | Retour vide si correction publiée refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Créer un devoir | Publie la consigne à la classe | Aucun élève hors classe destinataire |
| Voir les rendus | Liste des dépôts datés | Retards nommés |
| Corriger et retourner | Publie le retour à l’élève concerné | Note seulement si le barème du devoir le prévoit |
| Prolonger une échéance | Nouvelle date tracée pour la classe ou un élève nommé | Historique conservé |

## Règle de décision

Un devoir n’est visible que par les élèves de la classe affectée ; la correction est publiée à l’élève destinataire seulement.

Habilitation • Créer et corriger dans ses classes et matières.

Destinataires • Élèves de la classe pour consignes ; chaque élève pour son retour.

## Permissions, cumul et délégations

Les contenus partagés entre enseignants restent dans leurs classes ; aucun accès aux classes d’un collègue sans affectation.

## Validation directe et par email

Publication de consigne directe tracée ; les notes éventuelles du devoir suivent le circuit des évaluations quand elles comptent pour la moyenne.

## Variantes selon la taille

Petite école : devoirs de toutes les classes de l’enseignant unique. Grande école : files de corrections par échéance.

## Exemple de travail

Devoir de fractions pour le 16/01/2027 : 24 rendus sur 26, 2 en retard nommés ; corrections publiées élève par élève avec retour écrit et, pour 1 rendu, demande de refaire une partie.

## Erreurs, notifications, historique et mobile

Dépôt élève corrompu signalé à l’enseignant sans correction fantôme. Notifications de rendus. Historique des versions de consignes. Mobile : corrections en cartes.

## Contrôles de recette

1. Publier un devoir à une classe non affectée : refus.
2. Retour publié à un mauvais élève : impossible par construction (destinataire lié au rendu).
3. Prolongation : nouvelle échéance datée, ancienne conservée.
4. Rejouer les cinq essais communs.

## Continuer vers

- ENS-04 · Évaluations et notes

---

# Évaluations et notes

<!--ID:ENS-04-->
<!--NAV:Pages enseignant-->

`/portal/teacher/grades`

Quelles notes saisir, comment distinguer absence et zéro, et quelle série soumettre ?

## Définition et objectif

Saisie des évaluations et notes de ses classes et matières : barèmes respectés, absence distinguée du zéro, séries complètes soumises à la validation du directeur pédagogique avant toute publication.

## Parcours et présentation

Évaluations par classe et période avec barèmes, grille de saisie par élève, état de complétude, soumission de série.

Recherche et ordre • Période, classe, matière.

Informations à afficher • Évaluation, barème, coefficient, notes, absents, complétude, état de soumission.

Téléphone • Grille de saisie simplifiée par élève, complétude toujours visible.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Évaluation | Oui | Classe, matière, date, barème | Hors affectation refusé |
| Note | Oui par élève évalué | Dans le barème | Hors barème refusée au champ |
| Absent à l’évaluation | Distinct du zéro | État « absent » motivé si connu | Zéro par défaut interdit |
| Période | Lecture | Ouverte à la saisie | Verrouillée : saisie interdite nommée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Saisir les notes | Enregistre en brouillon de série | Hors barème bloqué ligne par ligne |
| Marquer un absent | État distinct sans note | Jamais converti en zéro |
| Soumettre la série | Transmet au directeur pédagogique | Complétude vérifiée avant envoi |
| Corriger après retour | Nouvelle version de série | L’ancienne soumission reste au journal |

## Règle de décision

Créer une évaluation pour une classe et une matière affectées ; saisir les notes en distinguant absence et zéro ; soumettre la série à la direction pédagogique. Après validation et publication, chaque élève reçoit son résultat individuel. Valider seul ses notes pour publication est interdit quand le visa est requis.

Habilitation • Saisir et soumettre dans ses classes ; valider : le directeur pédagogique.

Destinataires • Direction pédagogique à la soumission ; élèves et parents liés seulement après publication validée.

## Permissions, cumul et délégations

En cumul R11, la validation de ses propres séries suit la règle de séparation de l’école et reste tracée en deux contextes.

## Validation directe et par email

Soumission directe ; validation R11 selon les canaux configurés de l’école.

## Variantes selon la taille

Petite école : séries courtes soumises au directeur-enseignant lui-même vu sous l’autre contexte. Grande école : soumissions par période et par classe.

## Exemple de travail

Évaluation de mathématiques /20 en 6e A : 24 notes saisies, 1 absent marqué distinctement, 1 zéro réel ; série soumise complète, validée, publiée — chaque élève voit son seul résultat.

## Erreurs, notifications, historique et mobile

Note hors barème refusée sans perdre la grille. Notifications de soumission et de retours. Historique des versions de séries. Mobile : saisie par élève avec complétude visible.

## Contrôles de recette

1. Saisir 21/20 : refus au champ, ligne conservée pour correction.
2. Absent converti en zéro par défaut : impossible par construction.
3. Publier sa série sans validation requise : bouton absent, refus par URL.
4. Rejouer les cinq essais communs.

## Continuer vers

- ENS-01 · Tableau enseignant

---

# Messagerie, documents et profil

<!--ID:ENS-05-->
<!--NAV:Pages enseignant-->

`/portal/teacher/messages` · Mes documents · Mon profil

Quelles conversations sont les miennes, quels documents partagés sont les miens, et que dois-je garder à jour ?

## Définition et objectif

Communications autorisées avec les familles de ses élèves et les collègues, documents et ressources personnels de préparation, profil professionnel et disponibilités déclarées.

## Parcours et présentation

Conversations par classe et famille liée, documents par classe ou personnels, profil avec matières et disponibilités.

Recherche et ordre • Date décroissante pour les messages.

Informations à afficher • Conversation, correspondants autorisés, documents, profil.

Téléphone • Cartes par conversation.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Correspondant | Oui | Famille d’un élève de ses classes ou collègue | Hors classes refusé |
| Pièce jointe | Non | Ressources autorisées pour le destinataire | Pièce d’une autre classe refusée |
| Disponibilité | Si déclarée | Créneaux de l’école | Passée refusée |
| Document personnel | À la création | Personnel ou partagé à la classe nommée | Partage plus large refusé sans droit |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Écrire | Message dans la conversation autorisée | Destinataires liés seulement |
| Joindre une ressource | Pièce pour la classe ou la personne | Droits du destinataire revérifiés |
| Déclarer une disponibilité | Alimente les remplacements | Dates futures |
| Archiver une conversation | Hors fils courants | Historique conservé |

## Règle de décision

Communiquer avec les familles via le portail dans ses conversations liées uniquement ; aucune donnée d’un autre élève ne transite par ces échanges.

Habilitation • Échanger dans ses périmètres affectés seulement.

Destinataires • Correspondants nommés des conversations.

## Permissions, cumul et délégations

Aucun accès aux conversations des collègues ni aux familles hors classes.

## Validation directe et par email

Envois directs tracés ; les contenus engageant la direction suivent leurs visas propres.

## Variantes selon la taille

Petite école : messagerie unique de l’enseignant polyvalent. Grande école : conversations par classe et par matière.

## Exemple de travail

Message à la famille d’un élève de 6e A au sujet d’un devoir manquant : conversation liée à l’élève, aucun autre élève nommé, pièce jointe limitée à la consigne.

## Erreurs, notifications, historique et mobile

Correspondant hors classes refusé avant envoi. Historique des conversations conservé selon les règles de l’école. Mobile : fils en cartes.

## Contrôles de recette

1. Écrire à la famille d’un élève d’une autre classe : refus.
2. Joindre un document d’une autre classe : refusé.
3. Disponibilité passée refusée.
4. Rejouer les cinq essais communs.

## Continuer vers

- ENS-01 · Tableau enseignant

---

# Annexe — Écrans enseignant et points de vue R20

<!--ID:ENS-ANNEXE-->
<!--NAV:Pages enseignant-->

| Code | Écran | Point de vue Enseignant |
|---|---|---|
| BP-PRT-001 | Tableau de bord enseignant | Page ENS-01 |
| BP-PRT-002 | Mes classes | Classes affectées et élèves |
| BP-PRT-003 | Emploi du temps enseignant | Ses créneaux et remplacements datés |
| BP-PRT-004 | Appel et présences | Page ENS-02 |
| BP-PRT-005 | Devoirs et contenus | Page ENS-03 |
| BP-PRT-006 | Évaluations et notes | Page ENS-04 |
| BP-PRT-007 | Messagerie enseignant | Page ENS-05 |
| BP-PRT-008 | Cahier de texte | Page ENS-02 |
| BP-PRT-009 | Mes documents enseignant | Page ENS-05 |
| BP-PRT-010 | Mon profil enseignant | Page ENS-05 |
| BP-SCH-001 | Tableau de bord établissement | Vues de ses classes seulement |
| BP-SCH-002 | Classes | Ses classes affectées |
| BP-SCH-003 | Matières | Ses matières affectées |
| BP-SCH-005 | Évaluations | Ses épreuves créées |
| BP-SCH-009 | Compétences | Référentiels de ses cycles |
| BP-SCH-012 | Présences et absences | Ses appels de créneaux |
| BP-SCH-039 | Notes et bulletins | Ses séries soumises |
| BP-SCH-040 | Devoirs | Ses devoirs publiés |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.
