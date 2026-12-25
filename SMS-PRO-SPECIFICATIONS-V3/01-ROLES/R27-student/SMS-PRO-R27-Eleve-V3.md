# Élève

R27 · student · Espace portail · Version 3 pour examen

L’élève suit sa propre scolarité : son emploi du temps, ses matières et enseignants, le cahier de texte et les ressources de ses classes, ses devoirs à rendre avec preuves de dépôt, les corrections retournées, ses résultats et bulletins publiés, son assiduité et sa discipline notifiée, la bibliothèque, le transport et la cantine de son service, ses demandes autorisées et ses messages avec l’école.

## Identité du rôle

| Élément | Définition pour R27 |
|---|---|
| Numéro et identifiant | R27 · `student` |
| Espace | Portail (`/portal/student`) |
| Objectif principal | Savoir quoi faire aujourd’hui, rendre ses travaux avec preuve, et lire ses résultats publiés — ses données seulement |
| Supérieur éventuel | Aucun ; interlocuteurs : enseignants, surveillant, bibliothécaire |
| Relations externes | Aucune hors l’école |

## Responsabilités

- **Principales** : consulter son emploi du temps, ses matières et le cahier de texte de ses classes ; rendre ses devoirs dans les échéances avec fichiers relus avant confirmation ; consulter les corrections retournées et ses résultats publiés ; suivre sa présence et les notifications qui le concernent ; utiliser la bibliothèque, le transport et la cantine de son service ; formuler les demandes autorisées aux bons rôles.
- **Interdits** : accéder aux données d’autres élèves, modifier ses notes ou présences, déposer hors échéance sans la mention de retard prévue, décider quoi que ce soit sur les services, payer des factures (acte parental), usurper le compte parent.

## Cycle de vie du rôle

Compte créé par l’établissement lors de l’inscription, lié à sa fiche élève ; activation avec une classe inscrite ; suspension à la désinscription ou fin de scolarité dans l’école — le portail cesse alors, les documents déjà remis à l’élève restent les siens hors produit.

## Première connexion

Arrivée sur le tableau de bord élève : devoirs à rendre par échéance, emploi du jour, résultats récents publiés, notifications non lues, changements d’emploi du temps signalés.

## Navigation complète

Tableau de bord, Mes matières, Emploi du temps élève, Cours et ressources, Cahier de texte, Devoirs élève, Évaluations élève, Notes et résultats, Bulletins, Assiduité, Discipline, Bibliothèque, Transport, Cantine, Mes demandes, Messagerie, Agenda, Notifications, Mon profil.

## Organisation selon la situation de l’élève

- **Un élève, une école** : contexte unique.
- **Changement de classe ou d’école** : les pages se rechargent sur la nouvelle affectation ; les devoirs des anciennes classes closent avec leur historique.
- **Âge et autonomie variables** : les demandes autorisées et la lecture des messages suivent les règles configurées par l’école, jamais déduites du seul rôle.

## Le cas filé Adam

Adam, 6e A à DEMO1, ouvre son devoir de fractions pour le 16/01/2027, joint son fichier, relit puis confirme le dépôt : preuve de remise horodatée reçue. Le lendemain, la correction de son enseignante est publiée sur son rendu seul. Son bulletin T1 publié est lisible en PDF ; ses parents le voient dans leur portail, lui ne voit jamais leurs factures ni leurs messages.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Mon emploi du temps, matières, cahier de texte | AUTORISÉ (mes classes) | NON APPLICABLE | NON APPLICABLE | NON APPLICABLE | INTERDIT | NON APPLICABLE |
| Cours et ressources | AUTORISÉ (mis à disposition) | NON APPLICABLE | NON APPLICABLE | NON APPLICABLE | INTERDIT | CONDITIONNEL (documents mis à disposition) |
| Devoirs et dépôts | AUTORISÉ (mes devoirs) | Déposer : AUTORISÉ | Son brouillon avant dépôt : AUTORISÉ | Confirmer un dépôt : AUTORISÉ | Retirer avant échéance selon la règle : CONDITIONNEL | NON APPLICABLE |
| Évaluations, notes, bulletins publiés | AUTORISÉ (publiés) | INTERDIT | INTERDIT | INTERDIT | INTERDIT | AUTORISÉ (mon bulletin) |
| Assiduité et discipline notifiées | AUTORISÉ (notifiées) | Répondre selon la procédure : CONDITIONNEL | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |
| Bibliothèque | AUTORISÉ (catalogue) | Réserver/emprunter selon la règle : CONDITIONNEL | CONDITIONNEL | INTERDIT | Annuler sa réservation : CONDITIONNEL | NON APPLICABLE |
| Transport et cantine | AUTORISÉ (mon service) | Demander selon la règle : CONDITIONNEL | CONDITIONNEL | INTERDIT | INTERDIT | NON APPLICABLE |
| Demandes autorisées | AUTORISÉ | Formuler : AUTORISÉ | Suivre : CONDITIONNEL | INTERDIT | Retirer avant traitement : CONDITIONNEL | NON APPLICABLE |
| Messages et agenda | AUTORISÉ (mes conversations) | Écrire : AUTORISÉ | CONDITIONNEL | INTERDIT | Archiver ses copies : CONDITIONNEL | INTERDIT |
| Autres élèves, finances familiales | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

NON APPLICABLE aux actes de l’élève : déposer un devoir et formuler une demande sont des actes directs tracés, pas des visas. Les décisions de l’école sur ses demandes suivent leurs propres canaux.

## Décision, exécution et notification

Ouvrir la consigne publiée et vérifier l’échéance ; joindre son travail, relire puis confirmer le dépôt ; recevoir une preuve de remise et consulter le retour publié par l’enseignant. Un fichier refusé laisse le devoir en brouillon et indique le motif.

## Distinction élève / parent (explicite)

- L’élève voit ses contenus **en cours** : devoirs à rendre, corrections retournées sur ses rendus seuls, messages de ses enseignants. Il ne voit ni les factures, ni les autorisations parentales, ni la messagerie des parents.
- Le parent (R26) voit les données **publiées** et les actes familiaux (paiements, autorisations, justificatifs). Il ne dépose pas les devoirs et ne lit pas les messages de l’élève.
- Les deux comptes sont personnels et liés séparément à la fiche de l’élève : aucun ne supplée l’autre.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette », avec la règle portail élève : tout changement de classe ou d’école vide l’affichage précédent et recharge le nouveau contexte.

## Arbitrages propres à R27

- Le périmètre des demandes autonomes (sorties, bibliothèque, services) et de la messagerie suit la configuration de l’école par âge/classe quand elle est définie ; à défaut, la règle prudente s’applique : demande transmise au rôle compétent, jamais d’effet automatique.

## Origine et suivi

Blueprint §05-R27, §09 ; V2 fiche « Élève » et parcours « Rendre un devoir ». Suivi V3 : R27 produit pour examen après R26 ; clôture des rôles.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé Adam |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucun accès groupe |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages STU ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Accueil élève |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de dépôt |
| 19 Calculs | Échéances et retards nommés |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Preuves de dépôt |
| 28 Exports | Mon bulletin seulement |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Accueil élève

<!--ID:STU-01-->
<!--NAV:Pages élève-->

`/portal/student`

Que dois-je rendre, quel est mon emploi du jour et qu’est-ce qui vient d’être publié pour moi ?

## Définition et objectif

Synthèse du jour de l’élève : devoirs à rendre par échéance, emploi du jour, résultats récents publiés, notifications non lues, changements d’emploi du temps.

## Parcours et présentation

Cartes devoirs/résultats/notifications, emploi du jour en liste, alertes de retard de rendu.

Recherche et ordre • Échéance croissante.

Informations à afficher • Mes devoirs à rendre, mon emploi du jour, mes résultats récents, mes notifications.

Téléphone • Cartes empilées, échéances en tête.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe en vigueur | Lecture | Affectation de l’élève | Changement de classe : contexte rechargé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir un devoir | Consigne et dépôt | Mes classes seulement |
| Voir mon emploi du jour | Créneaux et salles publiés | Version en vigueur |
| Lire une notification | Détail de l’annonce publiée | Mes notifications seulement |

## Règle de décision

Les alertes nomment l’échéance exacte ; un devoir en retard reste visible comme tel jusqu’à son rendu ou sa clôture par l’enseignant.

Habilitation • Ses données seulement.

Destinataires • Interne à son compte ; l’école reçoit ses dépôts et demandes.

## Permissions, cumul et délégations

Aucun accès aux données d’autres élèves ni aux factures familiales.

## Validation directe et par email

NON APPLICABLE — consultation et actes directs tracés.

## Variantes selon la taille

Petite école : emploi simple. Grande école : changements de salle et remplacements signalés en tête.

## Exemple de travail

À 8 h : devoir de fractions pour aujourd’hui encore à rendre, emploi du jour avec salle changée en mathématiques, résultat publié d’hier en notification.

## Erreurs, notifications, historique et mobile

Changement d’emploi du temps signalé avec l’ancienne et la nouvelle version datées. Historique des preuves conservé. Mobile : cartes par échéance.

## Contrôles de recette

1. Devoir d’une autre classe cherché dans ses files : absent.
2. Changement de classe : anciennes files closes, nouveau contexte complet.
3. Retard nommé jusqu’au dépôt ou à la clôture.
4. Rejouer les cinq essais communs.


---

# Champs obligatoires, facultatifs et conditionnels


Cette section documente, pour chaque formulaire de l ecran de Eleve (student), les champs classes par nature de saisie :

- O = Obligatoire : le formulaire ne peut etre soumis sans ce champ.

- F = Facultatif : le champ peut etre laisse vide.

- C = Conditionnel : obligatoire uniquement dans certaines situations precisees.


## Devoir a rendre

| Champ | Nature | Regle |
|---|---|---|

| Matiere | Obligatoire | Saisie requise avant soumission |

| Date limite | Obligatoire | Saisie requise avant soumission |

| Travail | Obligatoire | Saisie requise avant soumission |

| Piece jointe | Facultatif | Saisie optionnelle |



## Absence justifiee

| Champ | Nature | Regle |
|---|---|---|

| Date | Obligatoire | Saisie requise avant soumission |

| Motif | Obligatoire | Saisie requise avant soumission |

| Justificatif | Obligatoire | Saisie requise avant soumission |



## Profil eleve

| Champ | Nature | Regle |
|---|---|---|

| Nom | Obligatoire | Saisie requise avant soumission |

| Classe | Obligatoire | Saisie requise avant soumission |

| Preferences | Facultatif | Saisie optionnelle |




## Regle de saisie commune

Un champ obligatoire manquant bloque la soumission et affiche une erreur pres du champ concerne, sans effacer les autres saisies. Le premier champ fautif est indique par le focus et un libelle derreur explicite.


Champs conditionnels : leur obligatoire ou facultatif depend de la valeur dun autre champ du meme formulaire (exemple : reference bancaire obligatoire si le mode de paiement est Virement).

## Continuer vers

- STU-02 · Matières, emploi du temps et cahier de texte

---

# Matières, emploi du temps et cahier de texte

<!--ID:STU-02-->
<!--NAV:Pages élève-->

Mes matières · Emploi du temps · Cours et ressources · Cahier de texte

Quelles sont mes matières, mes créneaux et les contenus de mes séances ?

## Définition et objectif

Lecture de sa scolarité en cours : matières et enseignants de ses classes, emploi du temps publié, cahier de texte des séances tenues, cours et ressources mis à disposition par ses enseignants.

## Parcours et présentation

Matières par classe avec enseignants, emploi hebdomadaire en liste journalière sur mobile, cahier de texte par séance, ressources par matière.

Recherche et ordre • Jour croissant ; matière.

Informations à afficher • Matières, enseignants, créneaux, salles, contenus de séances, ressources.

Téléphone • Emploi du temps en liste par jour.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe en vigueur | Lecture | Affectation de l’élève | Ancienne classe archivée nommée |
| Séance du cahier | Lecture | Publiée par l’enseignant | Non publiée : absente |

## Boutons et effets

| Commande | Effet | Conditions et effets |
|---|---|---|
| Ouvrir une séance | Contenu et pièces du cahier de texte | Classes de l’élève seulement |
| Télécharger une ressource | Document mis à disposition | Droits de la classe |
| Voir un changement | Ancienne et nouvelle version datées | Signalé en notification |

## Règle de décision

Seuls les contenus publiés de ses séances sont visibles ; un brouillon d’enseignant ou une autre classe n’apparaissent jamais.

Habilitation • Lire ses classes seulement.

Destinataires • Aucun envoi à la consultation.

## Permissions, cumul et délégations

Lecture seule ; les dépôts vivent en page Devoirs.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

Petite école : cahier simple multi-matières. Grande école : ressources par matière et changements fréquents signalés.

## Exemple de travail

Séance du 13/01 en mathématiques : « fractions — exercices 1 à 4 », ressource jointe téléchargée ; la séance de l’après-midi en histoire est publiée à 17 h et apparaît alors seulement.

## Erreurs, notifications, historique et mobile

Changement de salle publié avec sa date. Historique des séances de sa classe. Mobile : liste par jour.

## Contrôles de recette

1. Cahier de texte d’une autre classe par URL : refus.
2. Séance non publiée invisible jusqu’à publication.
3. Ressource retirée par l’enseignant : mention datée, plus de téléchargement.
4. Rejouer les cinq essais communs.

## Continuer vers

- STU-03 · Devoirs et corrections

---

# Devoirs et corrections

<!--ID:STU-03-->
<!--NAV:Pages élève-->

`/portal/student/homework`

Que dois-je rendre, mon fichier est-il accepté, et qu’a corrigé mon enseignant ?

## Définition et objectif

Cycle complet du devoir côté élève : consignes publiées avec échéances, dépôt de fichier relu avant confirmation avec preuve horodatée, corrections et retours publiés par l’enseignant sur son seul rendu.

## Parcours et présentation

Devoirs par échéance et état (à rendre, rendu, en retard, corrigé, clos), dépôt guidé avec relecture, historique des preuves.

Recherche et ordre • Échéance croissante.

Informations à afficher • Devoir, consigne, échéance, état, preuve de dépôt, correction et retour publiés.

Téléphone • Dépôt par sélecteur de fichier, preuve toujours visible après envoi.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Fichier déposé | Oui pour rendre | Types et taille acceptés par l’enseignant | « Fichier refusé » avec le motif, devoir en brouillon |
| Confirmation de dépôt | Oui | Relecture puis confirmation explicite | Sans confirmation : aucun dépôt enregistré |
| Message au devoir | Non | Texte court joint au rendu | Vide accepté |
| Échéance dépassée | Lecture | Retard nommé automatiquement | Jamais masqué |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir la consigne | Texte, pièces et échéance | Mes devoirs seulement |
| Joindre puis relire | Prévisualise le fichier avant envoi | Aucune transmission avant confirmation |
| Confirmer le dépôt | Enregistre la preuve horodatée | Double clic = même preuve rendue |
| Voir la correction | Retour et note éventuelle publiés | Mon rendu seulement |

## Règle de décision

Ouvrir la consigne publiée et vérifier l’échéance ; joindre son travail, relire puis confirmer le dépôt ; recevoir une preuve de remise et consulter le retour publié. Un fichier refusé laisse le devoir en brouillon et indique le motif.

Habilitation • Rendre ses devoirs seulement.

Destinataires • Enseignant du devoir à chaque dépôt confirmé ; élève aux corrections publiées.

## Permissions, cumul et délégations

Aucun dépôt pour un autre élève ; le parent ne peut pas déposer à sa place.

## Validation directe et par email

NON APPLICABLE — dépôt direct tracé ; les corrections sont publiées par l’enseignant.

## Variantes selon la taille

Petite école : devoirs multi-matières du même enseignant. Grande école : files par matière et échéances rapprochées.

## Exemple de travail

Devoir de fractions : fichier joint à 19 h 02, relu, confirmé à 19 h 03 avec preuve ; fichier d’une première tentative refusé pour taille conservé en brouillon avec le motif, corrigé puis déposé.

## Erreurs, notifications, historique et mobile

Fichier refusé : devoir en brouillon, motif exact, aucun dépôt partiel. Notifications de correction publiée. Historique des preuves. Mobile : dépôt guidé en trois étapes visibles.

## Contrôles de recette

1. Fichier trop lourd : refus nommé, brouillon conservé.
2. Confirmer deux fois : une seule preuve horodatée.
3. Correction d’un camarade cherchée : inaccessible.
4. Rejouer les cinq essais communs.

## Continuer vers

- STU-04 · Résultats, assiduité et discipline

---

# Résultats, assiduité et discipline

<!--ID:STU-04-->
<!--NAV:Pages élève-->

Évaluations · Notes et résultats · Bulletins · Assiduité · Discipline

Quels résultats publiés me concernent, quelles absences et notifications me sont propres ?

## Définition et objectif

Lecture de ses résultats publiés (évaluations, notes, bulletins), de son assiduité statuée et des notifications disciplinaires qui le concernent, avec les voies de réponse prévues par l’école.

## Parcours et présentation

Résultats par matière et période publiés seulement, bulletins en PDF, assiduité du mois avec statuts, notifications disciplinaires datées.

Recherche et ordre • Période décroissante.

Informations à afficher • Évaluations publiées, notes, bulletins, absences et retards statués, discipline notifiée.

Téléphone • Cartes par matière et période.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Élève | Lecture | Son compte lié | Autre élève inaccessible |
| Période | Lecture | Publiée seulement | En cours de validation : absente nommée « en cours » |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir un bulletin | PDF de la version publiée | Le sien seulement |
| Voir le détail d’une note publiée | Évaluation et barème | Publiée seulement |
| Répondre selon la procédure | Transmet sa réponse prévue | Décision jamais prise ici |
| Exporter mon bulletin | Document personnel | Le sien seulement |

## Règle de décision

Seuls les résultats publiés après validation sont visibles ; une note en saisie ou un bulletin en préparation n’apparaît jamais. Les absences affichent leur statut décidé par l’école.

Habilitation • Lire ses seuls résultats publiés.

Destinataires • Aucun envoi à la consultation ; ses réponses éventuelles partent au rôle compétent.

## Permissions, cumul et délégations

Aucune modification de notes ou de présences possible.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

Petite école : bulletins trimestriels simples. Grande école : périodes et matières détaillées.

## Exemple de travail

Résultat publié de mathématiques /20 avec l’évaluation du chapitre 3 ; le bulletin T1 complet téléchargeable ; absence du 14/01 affichée « justifiée » après décision du surveillant général.

## Erreurs, notifications, historique et mobile

Version corrigée de bulletin : la nouvelle version datée remplace l’ancienne à l’écran. Notifications de publication. Mobile : cartes par matière.

## Contrôles de recette

1. Note en cours de validation invisible jusqu’à publication.
2. Bulletin d’un camarade par URL : refus.
3. Absence affichée avec son statut décidé, jamais modifiable ici.
4. Rejouer les cinq essais communs.

## Continuer vers

- STU-05 · Bibliothèque, services et demandes

---

# Bibliothèque, services et demandes

<!--ID:STU-05-->
<!--NAV:Pages élève-->

Bibliothèque · Transport · Cantine · Mes demandes

Quels livres puis-je emprunter, quel est mon service de transport et de cantine, et quelles demandes puis-je formuler ?

## Définition et objectif

Vie pratique de l’élève : catalogue et emprunts de bibliothèque dans les règles de l’école, ligne de transport et arrêts de son affectation, menus et consommations cantine de son service, demandes autorisées transmises aux bons rôles avec suivi.

## Parcours et présentation

Catalogue cherchable avec états, mon service transport (ligne, arrêt, horaires) et cantine (menus, réservations visibles), demandes par état avec réponses.

Recherche et ordre • Titre pour la bibliothèque ; date pour les services.

Informations à afficher • Ouvrages et mes emprunts, ligne et horaires, menus et consommations, demandes et réponses.

Téléphone • Cartes par service, bibliothèque en recherche simple.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Réservation de livre | Selon la règle | Ouvrage disponible ou en attente | Déjà prêté : attente nommée |
| Demande | Oui pour formuler | Type autorisé, objet, date si applicable | Type non autorisé refusé avec l’alternative |
| Service cantine | Lecture | Réservations faites par la famille ou la règle | Modification selon les droits du portail |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Réserver un ouvrage | Entrée en file datée | Disponible ou attente nommée |
| Voir mes emprunts | Échéances de mes prêts | Les siens seulement |
| Formuler une demande | Transmise au rôle compétent | Réponse suivie dans la demande |
| Voir mon transport | Ligne, arrêt, horaires publiés | Affectation de l’élève seulement |

## Règle de décision

Les demandes de l’élève sont transmises et suivies ; elles ne produisent aucun effet automatique sur les services, qui restent aux rôles compétents et, pour les actes familiaux, au parent.

Habilitation • Lire ses services et formuler ses demandes autorisées.

Destinataires • Bibliothécaire sur les réservations ; rôle compétent sur chaque demande.

## Permissions, cumul et délégations

Aucun accès aux emprunts, trajets ou consommations d’autres élèves.

## Validation directe et par email

NON APPLICABLE — demandes tracées, décisions aux rôles compétents.

## Variantes selon la taille

Petite école : bibliothèque et services simples. Grande école : files de réservation par titre demandé.

## Exemple de travail

Réservation d’un roman prêté jusqu’au 26/01 : entrée en file au rang 2 daté ; à son retour, notification « disponible » et retrait au CDI dans le délai de la règle.

## Erreurs, notifications, historique et mobile

Livre en retard nommé avec l’échéance. Réponses aux demandes visibles dans leur fil. Historique de ses emprunts. Mobile : recherche simple et cartes.

## Contrôles de recette

1. Emprunter l’exemplaire déjà prêté à un camarade : attente ou refus nommé, jamais de double prêt.
2. Demande vers un rôle incompétent : refus avec le bon destinataire proposé.
3. Consommation cantine d’un autre élève invisible.
4. Rejouer les cinq essais communs.

## Continuer vers

- STU-06 · Messagerie, agenda et profil

---

# Messagerie, agenda et profil

<!--ID:STU-06-->
<!--NAV:Pages élève-->

Messagerie · Agenda · Notifications · Mon profil

Qui puis-je contacter dans l’école, quels événements me concernent, et quel est mon profil visible ?

## Définition et objectif

Échanges autorisés de l’élève (enseignants de ses classes, surveillant, bibliothécaire), agenda de ses événements scolaires, notifications qui le concernent, et profil limité à ses coordonnées déclarées dans le produit.

## Parcours et présentation

Conversations par correspondant autorisé, agenda par date, notifications datées, profil sobre.

Recherche et ordre • Date décroissante.

Informations à afficher • Conversations, événements, notifications, profil.

Téléphone • Cartes par conversation et événement.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Correspondant | Oui | Rôles autorisés de ses classes | Hors périmètre refusé |
| Message | Oui pour écrire | Texte court | Vide refusé |
| Profil | Lecture et corrections déclarées | Coordonnées permises par l’école | Correction sensible renvoyée au secrétariat |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Écrire | Message dans la conversation autorisée | Destinataires de ses classes seulement |
| Ouvrir un événement | Détail et inscription si ouverte | Événements de ses classes |
| Marquer lu | Accuse la notification | Ses notifications seulement |
| Mettre à jour mon profil | Coordonnées permises datées | Le reste au secrétariat |

## Règle de décision

L’élève écrit dans ses conversations liées uniquement ; les messages des parents et de la famille ne transitent pas par son compte.

Habilitation • Ses conversations et son profil seulement.

Destinataires • Correspondants nommés autorisés.

## Permissions, cumul et délégations

Aucun accès à la messagerie parentale ni aux conversations d’autres élèves.

## Validation directe et par email

NON APPLICABLE — échanges directs tracés.

## Variantes selon la taille

Petite école : conversations simples multi-rôles. Grande école : conversations par matière et par service.

## Exemple de travail

Question à son enseignante de mathématiques dans la conversation de la classe, réponse publiée dans le même fil ; badge de notification effacé après lecture.

## Erreurs, notifications, historique et mobile

Correspondant hors de ses classes refusé avant envoi. Historique de ses conversations conservé selon les règles de l’école. Mobile : fils en cartes.

## Contrôles de recette

1. Écrire à un enseignant hors de ses classes : refus.
2. Lire la conversation parentale depuis le compte élève : impossible.
3. Notification marquée lue : état conservé après rechargement.
4. Rejouer les cinq essais communs.

## Continuer vers

- STU-01 · Accueil élève

---

# Annexe — Écrans élève et points de vue R27

<!--ID:STU-ANNEXE-->
<!--NAV:Pages élève-->

| Code | Écran | Point de vue Élève |
|---|---|---|
| BP-STU-001 | Tableau de bord élève | Page STU-01 |
| BP-STU-002 | Mes matières | Page STU-02 |
| BP-STU-003 | Emploi du temps élève | Page STU-02 |
| BP-STU-004 | Cours et ressources élève | Page STU-02 |
| BP-STU-005 | Cahier de texte élève | Page STU-02 |
| BP-STU-006 | Devoirs élève | Page STU-03 |
| BP-STU-007 | Évaluations élève | Page STU-04 |
| BP-STU-008 | Notes et résultats élève | Page STU-04 |
| BP-STU-009 | Bulletins élève | Page STU-04 |
| BP-STU-010 | Assiduité élève | Page STU-04 |
| BP-STU-011 | Discipline élève | Page STU-04 |
| BP-STU-012 | Bibliothèque élève | Page STU-05 |
| BP-STU-013 | Transport élève | Page STU-05 |
| BP-STU-014 | Cantine élève | Page STU-05 |
| BP-STU-015 | Mes demandes élève | Page STU-05 |
| BP-STU-016 | Messagerie élève | Page STU-06 |
| BP-STU-017 | Agenda élève | Page STU-06 |
| BP-STU-018 | Notifications élève | Page STU-06 |
| BP-STU-019 | Mon profil élève | Page STU-06 |

Les écrans parents BP-PAR relèvent du dossier R26 ; la distinction parent/élève est définie à la page Droits et décisions.
