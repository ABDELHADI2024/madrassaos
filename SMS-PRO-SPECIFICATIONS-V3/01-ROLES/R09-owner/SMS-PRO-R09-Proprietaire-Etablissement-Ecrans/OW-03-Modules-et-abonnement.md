# Modules et abonnement

<!--ID:OW-03-->
<!--NAV:Pages du propriétaire-->

`/school/subscriptions` · ROUTE CIBLE PROPOSÉE (lecture de l’abonnement côté école)

Quels modules sont actifs, couverts par quel contrat et jusqu’à quand puis-je les utiliser ?

## Définition et objectif

Lecture par l’Owner de la couverture commerciale de son école : modules fonctionnels activés, échéances, alertes d’abonnement. L’activation relève du Super Admin dans la limite du contrat ; l’écran école demande et suit, il ne s’active pas lui-même.

## Parcours et présentation

Résumé de couverture par domaine avec état contractuel, sélection demandée et disponibilité effective ; échéance et alertes ; bouton de demande d’extension.

Recherche et ordre • Échéance croissante, modules désactivés en tête.

Informations à afficher • Module, couverture, activation, dépendances, échéance.

Téléphone • Cartes par domaine avec cause de blocage.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Module demandé | Pour une demande | Catalogue des modules activables | Module inconnu refusé |
| Motif de la demande | Oui pour une extension | 10 à 1 000 caractères | Motif requis |
| Date souhaitée | Non | JJ/MM/AAAA future | Passée refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Demander une extension | Transmet la demande motivée au Super Admin | Aucune activation automatique |
| Voir le détail | Dépendances et impacts sur les rôles | Lecture seule |
| Suivre la demande | État de la demande et réponse | Historique conservé |

## Règle de décision

Un module actif ouvre la possibilité d’usage, jamais un droit individuel automatique. Un module désactivé bloque les nouvelles opérations sans supprimer les données historiques. La couverture se lit école par école, jamais déduite du groupe.

Habilitation • Lecture et demande par l’Owner ; activation par le Super Admin dans le contrat.

Destinataires • Super Admin à la demande ; Owner et responsables touchés à l’application.

## Permissions, cumul et délégations

L’Owner seul ou le directeur par délégation peut demander ; l’activation ne suit jamais une délégation école.

## Validation directe et par email

La demande est directe et tracée ; la décision commerciale suit les canaux de la plateforme, hors périmètre de cette fiche.

## Variantes selon la taille

Petite école : modules essentiels seuls, zéro module superflu imposé. Grande école : dépendances vérifiées avant chaque rentrée.

## Exemple de travail

DEMO1 demande le module Admissions déjà couvert : le Super Admin l’active, l’Owner et le responsable admissions sont informés, les fonctions apparaissent dans « Mes rôles ».

## Erreurs, notifications, historique et mobile

Prestation non couverte : renvoi commercial proposé, rien n’est appliqué partiellement. Historique des demandes conservé. Mobile : cartes avec motifs de blocage.

## Contrôles de recette

1. Module retiré : usage bloqué, données historiques lisibles selon les règles de conservation.
2. Demande hors couverture : aucune activation silencieuse.
3. École témoin inchangée après une demande sur DEMO1.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-01 · Tableau de bord
- OW-20 · Paramètres

---

