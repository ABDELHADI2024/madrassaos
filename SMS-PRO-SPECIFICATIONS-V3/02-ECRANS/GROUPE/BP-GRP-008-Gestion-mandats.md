# Gestion mandats


BP-GRP-008 · Espace groupe / Membres

`/group/members`

Qui détient quel mandat de groupe, sur quelles écoles, dans quels domaines, jusqu’à quand — et que se passe-t-il quand je le retire ?

## Définition et objectif

Registre des mandats des six autres rôles du groupe (R03 à R08) : personne, fonction, écoles couvertes parmi les rattachements consentis, domaines et exports autorisés, dates de début et de fin, suppléant et responsable de la revue. Seul le propriétaire du groupe attribue, restreint, suspend et révoque ces mandats ; le titulaire d’un mandat ne peut pas s’en donner un nouveau ni l’élargir.

## Parcours et présentation

Tableau des membres et mandats, filtres par fonction et par école, bouton « Inviter un membre » en haut à droite, panneau de modification avec comparaison avant/après, confirmation explicite pour toute révocation.

Recherche et ordre • Fin de mandat croissante, fonction / mandats expirant en tête.

Informations à afficher • Membre, fonction, écoles, limites, début, fin, état.

Téléphone • Carte par mandat : personne, fonction, écoles et échéance en premier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Personne | Oui | Compte existant retrouvé ou créé par l’invitation ; jamais un nom libre seul | « Sélectionnez un compte existant ou lancez une invitation » |
| Fonction | Oui | Une des six fonctions R03 à R08 ; `group_owner` jamais attribué ici | Fonction de propriétaire refusée sur cet écran |
| Écoles couvertes | Oui | Au moins une école rattachée dont le domaine est consenti | École sans consentement du domaine : exclue avec motif |
| Domaines et actions | Oui | Lecture, export, préparation, validation selon la fonction | Export sans lecture du domaine : refus de cohérence |
| Début | Oui | JJ/MM/AAAA avec heure du fuseau du groupe | Début passé pour une création : refus |
| Fin | Non | Date incluse ou indéterminée avec date de revue obligatoire | Fin antérieure au début : refus |
| Suppléant | Non | Titulaire d’un mandat compatible sans conflit de validation | Suppléant identique au titulaire : refus |
| Motif | Oui pour suspension/révocation | 10 à 1 000 caractères | « Le motif est requis » |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Inviter un membre | Ouvre l’invitation avec la fonction et la portée pré-remplies | Envoi selon la politique : canal email ou activation directe après vérification ; aucune école hors consentement ne peut être couverte |
| Modifier rôle | Ouvre la comparaison avant/après puis soumet la nouvelle version | Élargissement soumis au visa prévu ; restriction immédiate après confirmation |
| Suspendre | Bloque les droits du mandat sans le supprimer | Motif obligatoire ; recalcul immédiat, y compris sessions ouvertes |
| Révoquer mandat | Termine le mandat, réaffecte les demandes ouvertes, conserve le compte et les éventuels rôles locaux | Confirmation avec résumé d’impact ; jamais sur son propre mandat `group_owner` |
| Voir l’historique | Ouvre les versions du mandat et ses décisions | Lecture seule, traces datées |

## Règle de décision

Un mandat ne couvre jamais une école au-delà du consentement de son Owner ni un domaine au-delà de la portée consentie. Restreindre une école retire immédiatement ses lignes des tableaux et exports du titulaire, arrête les diffusions programmées devenues interdites et fait refuser les liens mémorisés. Révoquer termine le mandat sans supprimer le compte de la personne ni ses autres affectations valides.

Habilitation • `group.members.manage` pour R02 seul sur cet écran ; `group.members.read` pour voir le registre selon les mandats de lecture.

Destinataires • La personne concernée à chaque changement effectif ; son suppléant à la suspension ; les Owners des écoles retirées de la portée.

## Permissions, cumul et délégations

R02 attribue les six fonctions délégables du groupe. Il ne peut pas s’attribuer `group_owner` sur cet écran, ni révoquer le dernier mandat de secours du groupe sans relève validée. Un même titulaire peut cumuler deux mandats de groupe si les fonctions sont compatibles et si la séparation des validations reste possible ; le cumul est affiché dans « Mes rôles » avec les deux portées. Déléguer une décision de mandat à R03 est possible par délégation bornée et datée, jamais pour s’élargir soi-même.

## Validation directe et par email

Attribution et élargissement : visa selon la politique du groupe (directe ou email). Restriction, suspension et révocation urgentes : effet immédiat après confirmation dans l’écran, notification ensuite ; le canal ne retarde jamais une coupure de sécurité.

## Exemple de travail

Salma reçoit le mandat R05 sur DEMO1 et DEMO2, domaines finances en lecture et export, du 01/09/2026 au 31/08/2027. Le 10/01/2027, DEMO2 retire son consentement financier : Karim retire DEMO2 du mandat de Salma. Ses exports suivants ne contiennent que DEMO1 ; un lien mémorisé vers la finance de DEMO2 affiche « École hors mandat ». Salma garde son mandat sur DEMO1 et son compte inchangé.

## Variantes selon la taille

Groupe d’une seule école : les mandats couvrent l’unique école consentie et la revue reste datée. Grand groupe : chaque mandat liste ses écoles et un retrait d’école restreint immédiatement tableaux et exports.

## Erreurs, notifications, historique et mobile

Personne sans compte : l’invitation propose la création ou le rattachement du compte, puis revient au formulaire avec fonction et portée conservées. Mandat déjà révoqué par un autre titulaire : la page affiche le nouvel état et demande une relecture avant toute nouvelle action. Notifications : titulaire et suppléant à chaque effet. Historique : versions, motifs et résultats conservés. Mobile : cartes par mandat, révocation dans un panneau de confirmation en pleine largeur.

## Contrôles de recette

1. Retirer l’école B du mandat d’un responsable finance : l’export restant ne contient que l’école A, et l’ancienne URL vers B refuse sans donnée.
2. Tenter d’attribuer `group_owner` depuis cet écran : refus explicite « Fonction réservée à la constitution du groupe ».
3. Révoquer un mandat pendant que son titulaire a un panneau ouvert : son envoi suivant échoue, ses demandes en attente sont réaffectées, son compte local reste actif.
4. Rejouer les cinq essais communs du dossier.

## Continuer vers

- BP-GRP-009 · Rattachements écoles
- BP-GRP-010 · Journal d’audit groupe

---

