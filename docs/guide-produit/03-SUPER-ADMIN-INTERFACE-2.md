# Super Admin — Interface 2

**Rôle : Super Admin**
**Interface : Interface 2 (`/platform/schools`)**

Lorsqu'il se connecte, il trouve :
- Le formulaire « Nouvel Établissement (brouillon) ».
- La liste « Établissements & Activations M01–M14 » avec filtre par statut (Tous, Brouillon, Essai, Actif, Suspendu, Archivé) et bouton « Filtrer ».
- Pour chaque école : son statut, son groupe de rattachement, les cases M01–M14, et les boutons « Lier », « Vérifier & activer », « Enregistrer modules M01–M14 », « Préparer l'invitation propriétaire ».
- Sur l'École Démonstration uniquement : « Approuver l'ouverture (démo) » et « Créer le compte (démo, avec mot de passe) ».

Lorsqu'il clique sur « Vérifier & activer » :
- Le système vérifie l'accord commercial et active l'école (essai ou abonnement payé selon le plan).

Lorsqu'il clique sur « Préparer l'invitation propriétaire » :
- Un formulaire demande Prénom, Nom, Email ; l'invitation est préparée pour le futur propriétaire, qui la recevra et définira son mot de passe (parcours `/auth/owner-invitation` → page d'acceptation, corrigé pendant la recette).

Lorsqu'il clique sur « Créer le compte (démo, avec mot de passe) » (École Démonstration seulement) :
- Il crée un compte de recette avec rôle et mot de passe initial (c'est ainsi que les 11 comptes école de démonstration ont été créés).

Capture : `../autopsie-fonctionnelle/captures/pages/platform-schools.png`
