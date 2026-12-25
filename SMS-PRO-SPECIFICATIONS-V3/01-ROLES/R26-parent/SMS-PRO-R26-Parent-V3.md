# Parent

R26 · parent · Espace portail · Version 3 pour examen

Le parent suit la scolarité de ses enfants liés et vérifiés : résultats et bulletins publiés, emplois du temps, devoirs, présences et justificatifs, discipline notifiée, factures et paiements avec reçus, transport et cantine, autorisations à donner, documents, rendez-vous et messages avec l’école. Il ne voit que ses enfants, dans les écoles des liens actifs, et ne modifie ni note ni présence.

## Identité du rôle

| Élément | Définition pour R26 |
|---|---|
| Numéro et identifiant | R26 · `parent` |
| Espace | Portail (`/portal/parent`) |
| Objectif principal | Suivre et accompagner ses enfants avec des informations publiées exactes, sans jamais voir un autre enfant |
| Supérieur éventuel | Aucun ; interlocuteurs : enseignants des enfants, secrétaire, surveillant général |
| Collaborateurs | Familles liées aux mêmes enfants selon les liens vérifiés |
| Relations externes | Écoles des enfants liés, uniquement |

## Responsabilités

- **Principales** : consulter les données publiées de ses enfants (résultats, bulletins, présences, emplois du temps, ressources, devoirs, transport, cantine) ; payer les factures de ses enfants et retrouver ses reçus ; donner ou refuser les autorisations parentales demandées pour ses enfants ; justifier les absences quand l’école le demande au parent ; communiquer avec l’école dans ses conversations ; tenir ses coordonnées et préférences à jour.
- **Interdits** : accéder aux données d’autres familles, modifier notes ou présences, accéder aux établissements hors de ses liens, usurper le portail d’un enfant (l’élève a son propre compte), décider une admission.

## Cycle de vie du rôle

Compte créé par l’établissement lors de l’inscription de l’enfant, lié à un ou plusieurs élèves vérifiés ; activation avec au moins un lien actif ; suspension ou fin des liens si tous les enfants quittent l’école ou si le lienExpire — l’accès cesse alors sans divulgation des données passées au-delà des documents déjà remis ; révocation par l’établissement selon la procédure de l’école.

## Première connexion

Arrivée sur le tableau de bord parent : choix de l’enfant en tête quand plusieurs liens existent, résultats récents publiés, présences du jour, factures à payer, messages non lus, autorisations en attente. Sans enfant lié vérifié, aucun contenu scolaire ne s’affiche : seul le message d’attente de vérification du lien est visible.

## Navigation complète

Tableau de bord, Mes enfants, Emploi du temps enfant, Cours et ressources, Devoirs de l’enfant, Notes et résultats, Bulletins scolaires, Absences et retards, Discipline enfant, Finance et factures famille, Autorisations parentales, Transport scolaire enfant, Cantine enfant, Santé scolaire enfant (partagée), Documents famille, Messagerie parent, Agenda et événements, Notifications parent, Mon profil parent.

## Organisation selon le nombre d’enfants et d’écoles

- **Un enfant, une école** : parcours simple, contexte unique.
- **Plusieurs enfants** : sélecteur d’enfant permanent ; les pages se lisent toujours pour l’enfant sélectionné, jamais mélangées.
- **Plusieurs établissements** : chaque école forme un contexte distinct dans le même compte ; changer d’enfant peut changer d’école — les factures et messages restent cloisonnés par école et par enfant.

## Le cas filé Famille Haddad

Sara, responsable légale de Adam (DEMO1, 6e) et Lina (DEMO2, seconde), se connecte une fois : « Mes rôles » parent liste deux contextes école. Pour Adam, elle répond à une autorisation de sortie (objet, date et pièces lus, consentement donné avec accusé), justifie une absence du 14/01 avec la pièce demandée, et paie un solde de 10 000 MAD dont elle télécharge le reçu. Pour Lina, elle consulte un bulletin publié de DEMO2. Aucune page ne mélange les deux enfants ; un lien de DEMO1 ouvert en contexte Lina refuse l’accès.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Mes enfants et liens | AUTORISÉ (liés vérifiés) | NON APPLICABLE | Ses coordonnées : AUTORISÉ | NON APPLICABLE | INTERDIT | NON APPLICABLE |
| Emploi du temps, ressources, devoirs | AUTORISÉ (publiés) | NON APPLICABLE | NON APPLICABLE | NON APPLICABLE | INTERDIT | CONDITIONNEL (documents de ses enfants) |
| Notes et bulletins publiés | AUTORISÉ | INTERDIT | INTERDIT | INTERDIT | INTERDIT | AUTORISÉ (le bulletin de son enfant) |
| Absences et justificatifs | AUTORISÉ | Justifier : AUTORISÉ | CONDITIONNEL (avant statut) | INTERDIT (l’école statue) | INTERDIT | NON APPLICABLE |
| Discipline notifiée | AUTORISÉ (notifiée) | Répondre/contester selon la procédure : CONDITIONNEL | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |
| Factures et paiements | AUTORISÉ | Payer : AUTORISÉ | NON APPLICABLE | Confirmer un paiement en ligne : AUTORISÉ | INTERDIT | AUTORISÉ (ses factures et reçus) |
| Autorisations parentales | AUTORISÉ | Donner/refuser : AUTORISÉ | Modifier avant échéance : CONDITIONNEL | Consentir : AUTORISÉ (son acte) | Retirer avant effet : CONDITIONNEL | NON APPLICABLE |
| Transport et cantine | AUTORISÉ | Demander/annuler selon la règle : CONDITIONNEL | CONDITIONNEL | INTERDIT | INTERDIT | NON APPLICABLE |
| Santé partagée | CONDITIONNEL (informations transmises à la famille) | Déclarer/mettre à jour selon la procédure | CONDITIONNEL | INTERDIT | INTERDIT | INTERDIT |
| Documents, messages, rendez-vous | AUTORISÉ | Écrire/demander : AUTORISÉ | CONDITIONNEL (ses messages) | INTERDIT | Archiver ses copies : CONDITIONNEL | CONDITIONNEL |
| Autres enfants ou écoles hors lien | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Les autorisations parentales sont l’acte propre du parent : la demande de l’école précise son canal selon la configuration (réponse directe dans le portail ou lien personnel) ; l’école ne peut pas consentir à sa place. Les paiements en ligne confirment dans la page du prestataire configuré et reviennent avec leur preuve ; un paiement en échec ne solde rien et peut être retenté sans doublon.

## Décision, exécution et notification

Choisir l’enfant, lire l’objet, la date et les pièces ; accepter ou refuser avec le mode autorisé et confirmer son identité ; recevoir un accusé. Le responsable de l’activité voit la décision pour cet enfant seulement.

## Distinction parent / élève (explicite)

- Le parent voit les données **publiées** de ses enfants : bulletins publiés, absences statuées, factures familiales. Il ne voit ni les notes en cours de saisie, ni les brouillons, ni les conversations de l’élève avec ses enseignants.
- L’élève (R27) voit ses propres contenus en cours (devoirs à rendre, corrections retournées), dépose ses travaux et adresse ses demandes. Le parent ne dépose pas à sa place et ne lit pas ses messages d’élève.
- Les deux comptes sont personnels : l’Owner ou un enseignant ne peut pas « ouvrir » le portail parent ou élève à leur place ; seuls les liens vérifiés de la personne connectée commandent l’accès.
- Une autorisation parentale engage le responsable légal ; une demande d’élève (transport, cantine, sortie) reste une demande soumise à l’école ou au parent selon la règle.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette », avec la règle portail : tout changement d’enfant ou d’école recharge intégralement le contexte et vide l’affichage précédent.

## Arbitrages propres à R26

- Santé partagée : seules les informations que l’école a transmises à la famille (passage signalé, PAI côté famille) sont visibles ; le dossier clinique de l’infirmerie n’est pas exposé au portail parent.
- Âge d’activation du compte élève et périmètre des demandes autonomes : paramètres de l’école, jamais déduits du seul rôle.

## Origine et suivi

Blueprint §05-R26, §09 ; V2 fiche « Parent » et parcours « Répondre à une autorisation ». Suivi V3 : R26 produit pour examen après R20.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé famille Haddad |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Écoles multiples cloisonnées |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages PAR ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Accueil parent |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations d’autorisation et de paiement |
| 19 Calculs | Soldes de factures |
| 20 Permissions | Matrice |
| 21 Cumul | Plusieurs enfants/écoles ; sélecteur |
| 22 Validation | Autorisations et paiements |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Accusés et reçus |
| 28 Exports | Bulletins et factures de ses enfants |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Accueil parent et Mes enfants

<!--ID:PAR-01-->
<!--NAV:Pages parent-->

`/portal/parent` · `/portal/parent/children`

Quels enfants, quelles écoles, et qu’y a-t-il de nouveau pour l’enfant sélectionné aujourd’hui ?

## Définition et objectif

Point de départ familial multi-enfants et multi-écoles : sélecteur d’enfant permanent, synthèse de l’enfant sélectionné (résultats récents publiés, présence du jour, factures à payer, autorisations en attente, messages non lus). Changer d’enfant recharge tout le contexte.

## Parcours et présentation

Sélecteur d’enfant en tête avec école de chaque lien, cartes de synthèse de l’enfant sélectionné, alertes datées.

Recherche et ordre • Enfant sélectionné d’abord ; aucun mélange inter-enfants.

Informations à afficher • Mes enfants, résultats récents publiés, présences du jour, factures à payer, messages non lus, autorisations en attente.

Téléphone • Sélecteur en pastilles, cartes empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Enfant sélectionné | Oui si plusieurs liens | Liens vérifiés actifs | Lien expiré : absent des choix avec mention |
| École du lien | Lecture | École de l’enfant | Hors lien : aucun accès |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Changer d’enfant | Recharge intégralement le contexte | Brouillon parental en cours proposé à l’enregistrement |
| Ouvrir un bulletin | Document publié de l’enfant sélectionné | Publié seulement |
| Payer une facture | Parcours de paiement de la famille | Solde revérifié au clic |
| Répondre à une autorisation | Page des autorisations de l’enfant | Pièces lues avant décision |

## Règle de décision

Un autre enfant ou un lien familial expiré ne doit pas être accessible : le sélecteur ne propose que les liens vérifiés actifs, et un lien mémorisé d’un enfant retiré refuse l’accès sans donnée.

Habilitation • Ses enfants liés vérifiés uniquement.

Destinataires • Interne au compte parent ; l’école reçoit ses actes (paiements, autorisations, messages).

## Permissions, cumul et délégations

Plusieurs écoles = plusieurs contextes cloisonnés dans le même compte ; aucun croisement de données entre fratries au-delà des factures familiales prévues par l’école.

## Validation directe et par email

NON APPLICABLE — consultation ; les actes suivent leurs pages.

## Variantes selon la taille

Un enfant : contexte unique. Plusieurs enfants/écoles : sélecteur et rechargements complets.

## Exemple de travail

Sara sélectionne Adam (DEMO1) : présence du jour, facture de 10 000 MAD à payer, autorisation de sortie en attente. Elle bascule sur Lina (DEMO2) : tout l’écran change d’école, aucun chiffre d’Adam ne subsiste.

## Erreurs, notifications, historique et mobile

Lien retiré pendant la session : contexte vidé avec le motif. Alertes par enfant et par école. Historique des accusés conservé. Mobile : sélecteur compact, cartes.

## Contrôles de recette

1. Changer d’enfant avec un message en brouillon : sauvegarde proposée, aucun envoi mélangé.
2. Ouvrir par URL l’enfant d’une fratrie retirée : refus sans donnée.
3. Cartes = mêmes chiffres que les pages détaillées de l’enfant sélectionné.
4. Rejouer les cinq essais communs.


---

# Champs obligatoires, facultatifs et conditionnels


Cette section documente, pour chaque formulaire de l ecran de Parent (parent), les champs classes par nature de saisie :

- O = Obligatoire : le formulaire ne peut etre soumis sans ce champ.

- F = Facultatif : le champ peut etre laisse vide.

- C = Conditionnel : obligatoire uniquement dans certaines situations precisees.


## Autorisation

| Champ | Nature | Regle |
|---|---|---|

| Enfant | Obligatoire | Saisie requise avant soumission |

| Activite | Obligatoire | Saisie requise avant soumission |

| Date | Obligatoire | Saisie requise avant soumission |

| Signature | Obligatoire | Saisie requise avant soumission |

| Commentaire | Facultatif | Saisie optionnelle |



## Paiement

| Champ | Nature | Regle |
|---|---|---|

| Facture | Obligatoire | Saisie requise avant soumission |

| Montant | Obligatoire | Saisie requise avant soumission |

| Mode de paiement | Obligatoire | Saisie requise avant soumission |

| Reference | Facultatif | Saisie optionnelle |



## Profil enfant

| Champ | Nature | Regle |
|---|---|---|

| Nom | Obligatoire | Saisie requise avant soumission |

| Classe | Obligatoire | Saisie requise avant soumission |

| Informations medicales | Facultatif | Saisie optionnelle |

| Contact urgence | Obligatoire | Saisie requise avant soumission |




## Regle de saisie commune

Un champ obligatoire manquant bloque la soumission et affiche une erreur pres du champ concerne, sans effacer les autres saisies. Le premier champ fautif est indique par le focus et un libelle derreur explicite.


Champs conditionnels : leur obligatoire ou facultatif depend de la valeur dun autre champ du meme formulaire (exemple : reference bancaire obligatoire si le mode de paiement est Virement).

## Continuer vers

- PAR-02 · Scolarité publiée
- PAR-03 · Présences, famille et services

---

# Scolarité publiée

<!--ID:PAR-02-->
<!--NAV:Pages parent-->

Emploi du temps · Cours et ressources · Devoirs · Notes et résultats · Bulletins

Que l’école a-t-elle publié pour mon enfant — emploi du temps, contenus, devoirs, notes et bulletins ?

## Définition et objectif

Lecture des contenus publiés de l’enfant sélectionné : emploi du temps en vigueur, cours et ressources mis à disposition, devoirs annoncés, notes publiées et bulletins officiels. Rien de non publié n’est visible.

## Parcours et présentation

Emploi du temps hebdomadaire de l’enfant, ressources par matière, devoirs avec échéances, résultats par période et bulletin téléchargeable.

Recherche et ordre • Date croissante ; période pour les résultats.

Informations à afficher • Emploi du temps, ressources, devoirs, notes publiées, bulletins, enseignants des matières.

Téléphone • Emploi du temps en liste journalière ; bulletins en PDF.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Enfant sélectionné | Oui | Lien vérifié actif | Hors lien refusé |
| Période de résultats | Lecture | Publiée seulement | Non publiée : absente, jamais estimée |
| Devoir | Lecture | Consigne et échéance publiées | Retiré par l’enseignant : mention datée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir un bulletin | PDF de la version publiée | Enfant sélectionné seulement |
| Ouvrir une ressource | Contenu mis à disposition de la classe | Droits de la classe de l’enfant |
| Voir un devoir | Consigne et échéance | Le dépôt reste à l’élève |
| Exporter mes documents | Bulletins et factures de l’enfant | Ses liens seulement |

## Règle de décision

Seules les publications validées de l’école sont visibles : une note en saisie, un brouillon de bulletin ou un devoir retiré n’apparaissent jamais.

Habilitation • Lire les publications des enfants liés.

Destinataires • Aucun envoi à la consultation.

## Permissions, cumul et délégations

Lecture seule ; le parent ne dépose pas les devoirs à la place de l’élève.

## Validation directe et par email

NON APPLICABLE — consultation de publiés.

## Variantes selon la taille

Un enfant ou fratrie : même règle par enfant sélectionné, jamais de vue fusionnée des résultats.

## Exemple de travail

Bulletin T1 d’Adam publié le 20/12/2026 : moyennes par matière et appréciations visibles ; la note de l’évaluation du 19/12 encore en validation R11 n’apparaît pas avant sa publication.

## Erreurs, notifications, historique et mobile

Nouvelle version de bulletin : la v2 remplace la v1 à l’écran avec sa date, l’accusé de consultation reste tracé. Notifications de publication. Mobile : emploi du temps en liste, PDF lisible.

## Contrôles de recette

1. Chercher une note non publiée par URL directe : absente sans divulgation.
2. Bulletin v1 puis v2 : seul le publié courant s’affiche, dates conservées.
3. Devoir retiré : mention datée, aucun contenu fantôme.
4. Rejouer les cinq essais communs.

## Continuer vers

- PAR-03 · Présences, famille et services

---

# Présences, famille et services

<!--ID:PAR-03-->
<!--NAV:Pages parent-->

Absences et retards · Discipline · Transport · Cantine · Santé partagée · Documents · Agenda

Comment justifier une absence, suivre transport et cantine, et retrouver les documents de famille ?

## Définition et objectif

Vie quotidienne de l’enfant côté famille : absences et retards avec justificatifs à transmettre, discipline notifiée et réponses possibles, transport (ligne, horaires, incidents notifiés), cantine (menus, réservations, consommations), santé partagée au niveau transmis, documents de famille et rendez-vous.

## Parcours et présentation

Par enfant sélectionné : absences du mois avec statuts, menus et consommations, ligne de transport et incidents, documents reçus, rendez-vous à venir.

Recherche et ordre • Date décroissante.

Informations à afficher • Absences/retards et statuts, discipline notifiée, transport, cantine, santé transmise, documents, agenda.

Téléphone • Cartes par rubrique et par enfant.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Justificatif d’absence | Oui pour justifier | Motif et pièce si exigée | Sans pièce exigée : statut « en attente » nommé |
| Réservation cantine | Selon la règle | Date et régime déclaré | Après le service : refus daté |
| Demande transport | Selon la règle | Arrêt demandé | Capacité : réponse de l’école, jamais automatique |
| Document famille | Lecture | Documents transmis à la famille | Document d’un autre enfant absent |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Justifier une absence | Transmet motif et pièce au surveillant général | Statut ensuite visible |
| Répondre à une notification disciplinaire | Transmet sa réponse selon la procédure | Décision jamais prise ici |
| Demander/annuler un service | Cantine ou transport selon les délais de l’école | Confirmation avec effet daté |
| Télécharger un document | Document de son enfant ou de la famille | Liens vérifiés seulement |

## Règle de décision

Le parent justifie et demande ; l’école statue. Les consommations cantine et les trajets transport pointés sont visibles comme services faits, sans possibilité de les modifier.

Habilitation • Ses enfants liés ; santé partagée limitée aux transmissions de l’école.

Destinataires • Surveillant général sur les justificatifs ; responsable du service sur les demandes ; finance via les consommations confirmées.

## Permissions, cumul et délégations

Aucune modification des présences ni des consommations par le parent.

## Validation directe et par email

Justificatifs et demandes directs tracés ; les réponses de l’école arrivent en notifications.

## Variantes selon la taille

Fratrie : chaque service se pilote par enfant sélectionné ; les factures familiales restent en page Finance.

## Exemple de travail

Absence du 14/01 justifiée avec certificat joint le jour même : statut « justificatif reçu » puis « justifié » après décision du surveillant général ; consommation cantine du 15/01 visible le soir même.

## Erreurs, notifications, historique et mobile

Justificatif incomplet : retour nommé avec la pièce manquante. Notifications à chaque statut. Historique familial conservé. Mobile : cartes par enfant.

## Contrôles de recette

1. Justifier sans pièce exigée : refus nommé, brouillon conservé.
2. Consommation cantine modifiable par le parent : impossible.
3. Document d’un autre enfant par URL : refus sans divulgation.
4. Rejouer les cinq essais communs.

## Continuer vers

- PAR-04 · Finance, autorisations et échanges

---

# Finance, autorisations et échanges

<!--ID:PAR-04-->
<!--NAV:Pages parent-->

Finance et factures · Autorisations · Messagerie · Notifications · Profil

Que dois-je payer, à quoi ai-je consenti, et comment échanger avec l’école de mon enfant ?

## Définition et objectif

Actes familiaux : consultation et paiement des factures des enfants avec reçus, autorisations parentales à donner ou refuser, messagerie avec les enseignants et le secrétariat des enfants liés, notifications et profil.

## Parcours et présentation

Factures par enfant et par école avec soldes, file des autorisations en attente avec pièces, conversations par enfant, notifications datées, profil du responsable légal.

Recherche et ordre • Échéance croissante pour factures et autorisations.

Informations à afficher • Factures, soldes, reçus ; autorisations et échéances ; conversations ; notifications ; profil.

Téléphone • Paiement guidé en une colonne ; autorisations avec pièces en premier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Facture | Lecture | Enfant sélectionné, solde exact | Facture d’une autre famille inaccessible |
| Paiement | Oui pour payer | Montant ≤ solde, moyen configuré | Dépassement bloqué sauf trop-perçu prévu |
| Autorisation : décision | Oui | Consentir ou refuser | Sans lecture des pièces : confirmation exigée |
| Message | Oui pour écrire | Conversation liée à l’enfant | Correspondant hors lien refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Payer | Règle le solde ou un acompte selon la règle | Reçu immédiat, solde recalculé |
| Consenter / refuser | Décision datée avec accusé | Première décision valable par version |
| Écrire à l’école | Message dans la conversation de l’enfant | Pièces autorisées seulement |
| Télécharger un reçu | Preuve du paiement | Ses paiements seulement |

## Règle de décision

Choisir l’enfant, lire l’objet, la date et les pièces ; accepter ou refuser avec le mode autorisé en confirmant son identité ; recevoir un accusé. Le responsable de l’activité voit la décision pour cet enfant. Un paiement confirmé en ligne solde la facture une seule fois ; un échec se retente sans doublon.

Habilitation • Payer et consentir pour ses enfants liés seulement.

Destinataires • Finance et école à chaque acte ; accusés au parent.

## Permissions, cumul et délégations

Plusieurs responsables légaux liés au même enfant agissent chacun sous leur identité ; les décisions contradictoires simultanées suivent la règle de l’école (première décision valable affichée aux autres responsables selon leurs liens).

## Validation directe et par email

Autorisation : réponse directe dans le portail ou lien personnel selon la configuration de la demande ; identité confirmée avant l’acte. Paiement : confirmation du prestataire configuré.

## Variantes selon la taille

Un enfant : parcours simple. Fratrie multi-écoles : factures et autorisations cloisonnées par enfant et école.

## Exemple de travail

Solde de 10 000 MAD payé en ligne le 16/01/2027 : reçu téléchargeable, solde à zéro dans le portail et en finance le jour même ; autorisation de sortie du 20/01 consentie après lecture des pièces, accusé reçu par l’école pour Adam seul.

## Erreurs, notifications, historique et mobile

Paiement échoué : facture toujours due, nouvelle tentative sans doublon. Lien expiré sur une autorisation : refus avec la voie de régularisation. Historique des actes conservé. Mobile : paiement et consentement en parcours guidés.

## Contrôles de recette

1. Consentir sans avoir ouvert les pièces : confirmation bloquée jusqu’à lecture.
2. Payer deux fois la même facture : seconde tentative bloquée par le solde nul.
3. Message à une école sans enfant lié : refus.
4. Rejouer les cinq essais communs.

## Continuer vers

- PAR-01 · Accueil parent et Mes enfants

---

# Annexe — Écrans parent et points de vue R26

<!--ID:PAR-ANNEXE-->
<!--NAV:Pages parent-->

| Code | Écran | Point de vue Parent |
|---|---|---|
| BP-PAR-001 | Tableau de bord parent | Page PAR-01 |
| BP-PAR-002 | Mes enfants | Sélecteur et liens vérifiés |
| BP-PAR-003 | Cours et ressources | Page PAR-02 ; publiés seulement |
| BP-PAR-004 | Devoirs de l'enfant | Consignes publiées, dépôt à l’élève |
| BP-PAR-005 | Notes et résultats | Publiés seulement |
| BP-PAR-006 | Bulletins scolaires | Versions publiées |
| BP-PAR-007 | Absences et retards | Page PAR-03 ; justificatifs |
| BP-PAR-008 | Discipline enfant | Notifications et réponses prévues |
| BP-PAR-009 | Finance et factures famille | Page PAR-04 |
| BP-PAR-010 | Autorisations parentales | Page PAR-04 |
| BP-PAR-011 | Transport scolaire enfant | Page PAR-03 |
| BP-PAR-012 | Cantine enfant | Page PAR-03 |
| BP-PAR-013 | Santé scolaire enfant | Partagée seulement (transmissions école) |
| BP-PAR-014 | Documents famille | Page PAR-03 |
| BP-PAR-015 | Messagerie parent | Page PAR-04 |
| BP-PAR-016 | Agenda et événements | Page PAR-03 |
| BP-PAR-017 | Notifications parent | Page PAR-04 |
| BP-PAR-018 | Mon profil parent | Coordonnées et préférences |
| BP-PAR-019 | Emploi du temps enfant | Page PAR-02 |

Les écrans élèves BP-STU relèvent du dossier R27 ; la distinction parent/élève est définie à la page Droits et décisions.
