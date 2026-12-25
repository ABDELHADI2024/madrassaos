# Communication groupe


BP-GRP-003 · Espace groupe / Communication

`/group/communication`

Quelle annonce le groupe publie-t-il, à quelles écoles, et combien de personnes la recevront-elles dans chaque école ?

## Définition et objectif

Registre et publication des annonces de groupe : le propriétaire du groupe (et, selon leurs mandats, R03 à R06 et R08) prépare une annonce, choisit les écoles cibles parmi les rattachements actifs, vérifie le nombre de destinataires par école, puis publie. La publication de groupe ne remplace jamais une communication d’école aux familles d’une école précise.

## Parcours et présentation

Liste des annonces avec écoles cibles, canal, date et résultat d’envoi ; bouton « Nouvelle annonce » en haut à droite ouvrant le formulaire ; détail d’une annonce avec le compte de destinataires par école et l’état d’acheminement.

Recherche et ordre • Date de publication, priorité, état / annonces programmées en tête.

Informations à afficher • Annonce, écoles cibles, canal, date, résultat, nombre de destinataires par école.

Téléphone • Titre, écoles cibles et état d’envoi en carte ; le formulaire en une colonne.

## Champs et contrôles

Introduction du formulaire : le titre et le contenu sont obligatoires ; les écoles cibles sont pré-cochées sur les rattachements actifs mais chaque retrait est explicite ; le nombre de destinataires par école est calculé et affiché avant toute publication.

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre de l’annonce | Oui | Texte, 4 à 160 caractères | « Le titre de l’annonce est requis (4 à 160 caractères) » |
| Contenu de l’annonce | Oui | Zone de texte, 10 à 5 000 caractères | « Le contenu de l’annonce est requis (10 à 5 000 caractères) » |
| Écoles cibles | Oui | Sélection multiple parmi les rattachements actifs, au moins une | « Sélectionnez au moins un établissement du groupe » |
| Canal | Oui | Annonce dans le portail concerné, email si configuré | Canal indisponible pour une école : école signalée avant envoi |
| Priorité | Oui | Basse, Normale, Haute, Urgente ; défaut Normale | « La priorité sélectionnée n’est pas valide » |
| Date de publication | Non | JJ/MM/AAAA, à partir d’aujourd’hui ; défaut aujourd’hui | « La date de publication est antérieure à aujourd’hui » |
| Pièce jointe | Non | Document du groupe selon la politique d’école du destinataire | Pièce d’une école hors cible refusée |

Champs calculés : nombre de destinataires par école cible, total, écoles exclues du mandat et motif. Ces valeurs ne sont pas saisissables.

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouvelle annonce | Ouvre le formulaire sans rien écrire | Exige `group.communication.create` ; visible selon le droit |
| Publier | Affiche le récapitulatif (écoles, destinataires par école, canal, date) puis émet l’annonce | Exige `group.communication.publish` ; refusé si une école cible a quitté le groupe depuis le chargement |
| Enregistrer brouillon | Conserve l’annonce non publiée, modifiable par son auteur | Un brouillon ne part jamais ; il n’apparaît pas dans les portails |
| Voir annonce | Ouvre le détail et l’état d’acheminement par école | Lecture seule pour tous les rôles de groupe concernés |
| Archiver | Retire l’annonce des listes courantes sans la supprimer | Exige le droit d’archivage du titulaire sur ses annonces ; confirmation obligatoire ; historique conservé |

## Règle de décision

Publier fige le libellé, la liste des écoles et le nombre de destinataires affichés au récapitulatif. Si le contenu change après publication, on publie une nouvelle annonce liée, on ne réécrit pas l’ancienne. Une école retirée du groupe entre l’ouverture du formulaire et le clic Publier bloque la publication et impose de rouvrir le récapitulatif.

Habilitation • Créer (`group.communication.create`), publier (`group.communication.publish`), archiver sur ses annonces : trois droits distincts ; R02 les détient dans son mandat.

Destinataires • Les responsables des écoles cibles après publication effective ; les échecs d’envoi reviennent à l’auteur et au secrétaire du groupe.

## Permissions, cumul et délégations

R02 peut créer, publier et archiver ses annonces de groupe. Il ne peut pas publier dans le portail d’une école en tant que cette école, ni modifier une annonce publiée par un autre responsable de groupe : il peut l’archiver avec motif si son mandat le prévoit. Une délégation de publication bornée à une campagne précise reste possible, avec journal du canal utilisé.

## Validation directe et par email

La publication est une action directe confirmée dans la page (récapitulatif lu, nombre de destinataires vu). Aucun visa par email n’est requis pour une annonce ordinaire du groupe ; si la politique du groupe impose un visa pour les annonces urgentes, la fiche de la politique concernée s’applique et la publication attend l’accord avant envoi.

## Exemple de travail

Annonce « Rentrée anticipée des classes préparatoires le 01/09/2027 » : DEMO1 compte 412 destinataires familles, DEMO2 268. Le récapitulatif affiche ces deux nombres ; l’école Atlas, non rattachée, n’apparaît nulle part. Après publication, DEMO1 accuse réception le jour même, DEMO2 signale un échec d’email pour 3 adresses : l’auteur voit l’échec par école et peut relancer l’envoi de ces 3 adresses sans republier l’annonce.

## Variantes selon la taille

Groupe d’une seule école : l’annonce vise l’unique école rattachée et le récapitulatif ne compte que ses destinataires. Grand groupe : le nombre par école est vérifié école par école et un retrait en cours de rédaction bloque la publication.

## Erreurs, notifications, historique et mobile

Échec d’envoi par école : état « Échec partiel » avec le détail, jamais de fausse confirmation globale. Double clic sur Publier : une seule annonce et un seul envoi. Notifications : responsables des écoles cibles à la publication, auteur en cas d’échec, secrétaire du groupe en copie de synthèse. Historique : annonce, auteur, canal, écoles, nombres et résultats conservés après archivage. Mobile : formulaire en une colonne, récapitulatif avant le bouton Publier toujours visible en fin de page.

## Contrôles de recette

1. Retirer une école cible pendant la rédaction : Publier refuse et rouvre le récapitulatif avec l’école marquée retirée ; le texte saisi est conservé.
2. Publier avec un titre de 3 caractères : refus au champ, brouillon conservé, aucun envoi.
3. Simuler un échec sur une école : l’annonce reste publiée pour les autres, l’échec est visible par école et relançable sans doublon.
4. Rejouer les cinq essais communs du dossier.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-011 · Export CSV groupe

---

