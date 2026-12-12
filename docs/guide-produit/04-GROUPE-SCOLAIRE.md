# Groupe scolaire

**Qui y accède** : les 5 rôles groupe (Propriétaire du groupe, Directeur groupe, Finance groupe, Pédagogie groupe, Auditeur groupe), par l'URL directe `/group` (pas encore dans le menu de gauche — manque signalé).

Lorsqu'un membre du groupe se connecte et ouvre `/group`, il trouve :
- « Gouvernance de Groupe Scolaire » et les indicateurs consolidés : établissements rattachés, effectif total élèves, taux d'assiduité, recouvrement scolaire.
- Le bouton « Politiques communes & Dérogations ».
- La liste des demandes de rattachement et des membres du groupe.

Pendant la recette, l'École Démonstration a été rattachée au « Groupe Démonstration » : la page affiche **1 établissement, 1 élève, 4 000 MAD recouvrés (100 %)** — chiffres réels de l'école.

Lorsqu'il clique sur « Politiques communes & Dérogations » (`/group/policies`) :
- Il trouve le formulaire « Ajouter / Modifier une politique groupe » (clé, valeur) et les dérogations par école.
- Il peut publier une politique commune ou une dérogation datée pour une école.

Ce que chaque rôle peut faire : le Propriétaire du groupe gère rattachements et politiques ; les autres rôles consultent les indicateurs de leur domaine. Manque : un atterrissage automatique après connexion (aujourd'hui, `/auth/continue` affiche « Aucune affectation » aux comptes groupe, puis l'accès se fait par `/group` direct).

Capture : `../autopsie-fonctionnelle/captures/pages/group.png`
