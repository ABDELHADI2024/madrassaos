# Comptes utilisateurs

<!--ID:OW-08-->
<!--NAV:Pages du propriétaire-->

`/school/members`

Comment retrouver ou créer le compte d’une personne, l’activer et le suspendre sans jamais créer de doublon d’identité ?

## Définition et objectif

Comptes et adhésions de l’école : une personne, un compte ; plusieurs affectations possibles. L’écran distingue le compte personnel (connexion), l’affectation à l’école (où elle travaille) et le rôle exercé.

## Parcours et présentation

Recherche de personnes, fiches compte avec affectations listées, activation directe ou par email, suspension et rétablissement bornés à l’école.

Recherche et ordre • Nom, référence interne / comptes sans affectation en tête.

Informations à afficher • Personne, contact vérifié, affectations, états, dernières décisions d’accès.

Téléphone • Cartes par personne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Personne | Oui | Recherche par nom ou référence ; sélection obligatoire | Texte libre seul refusé |
| Email de contact | Si activation email | Format email vérifié | « L\'email de contact est invalide » |
| Mode d’activation | Oui | Directe après vérification, ou email personnel à usage unique | Canal désactivé par la règle : refus avec la règle applicable |
| Motif de suspension | Oui si suspension | 10 à 1 000 caractères | Motif requis |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Créer ou rattacher un compte | Crée ou retrouve l’identité unique | Correspondance proposée, jamais de fusion automatique |
| Activer directement | Attribue l’affectation après vérification d’identité | Aucun email d’invitation émis |
| Inviter par email | Lien personnel limité et à usage unique | Renvoi = nouveau lien, ancien caduc |
| Suspendre / rétablir | Coupe ou rétablit les contextes de l’école | Confirmation avec résumé d’impact |
| Révoquer une invitation | Ferme le lien non utilisé | Aucun compte supprimé |

## Règle de décision

Une invitation en attente n’attribue aucun rôle. L’activation ne crée les droits qu’après l’affectation et les autorisations correspondantes. La suspension école ne touche ni le compte personnel ni les autres affectations valides.

Habilitation • Gestion des comptes de l’école par l’Owner ou l’administrateur scolaire selon mandat ; jamais de secret exporté.

Destinataires • La personne sur son activation ; l’Owner sur les suspensions.

## Permissions, cumul et délégations

L’Owner seul peut créer ses premiers comptes puis déléguer la gestion courante à R13. Les liens parent/élève vérifiés relèvent des admissions, jamais de cet écran seul.

## Validation directe et par email

Remise d’accès : directe ou email selon la politique configurée ; les deux canaux ne se cumulent jamais en deux activations.

## Variantes selon la taille

Petite école : comptes créés par l’Owner au fil des nominations. Grande école : gestion déléguée avec revue des comptes sans affectation.

## Exemple de travail

Ahmed possède déjà un compte enseignant ; il reçoit l’affectation Owner d’une seconde école sur le même compte : les deux contextes coexistent dans « Mes rôles », cloisonnés.

## Erreurs, notifications, historique et mobile

Email échoué : état « Envoi échoué », jamais de bascule automatique en directe. Lien consommé : refus d’une seconde activation. Historique des remises sans secret. Mobile : cartes par personne.

## Contrôles de recette

1. Activer directement : aucun email d’invitation ne part.
2. Renvoyer un lien : l’ancien ne fonctionne plus.
3. Suspendre l’école : les autres contextes restent utilisables.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-05 · Organigramme et nominations
- OW-09 · Rôles et autorisations

---

