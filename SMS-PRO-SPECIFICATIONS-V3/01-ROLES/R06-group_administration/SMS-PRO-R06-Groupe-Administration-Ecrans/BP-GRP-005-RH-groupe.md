# RH groupe

BP-GRP-005 · Espace groupe / RH

`/group/hr`

Quels besoins en personnel et échéances agrégées suivre pour la rentrée, sans aucune fiche individuelle ?

## Définition et objectif

Agrégats RH consentis : effectifs, postes vacants, besoins déclarés, échéances de contrats en volumes. Aucun dossier salarié, contrat ou élément de paie n’est lisible au groupe.

## Parcours et présentation

Tableau par école et service avec vacants et échéances en volumes.

Recherche et ordre • Vacants et échéances proches en tête.

Informations à afficher • École, effectif, service, poste vacant, période.

Téléphone • Cartes par école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Consentement RH | Hors domaine absente |
| Service | Non | Déclaré | Inconnu : message dédié |
| Période | Oui | Date de référence | Bornes refusées si incohérentes |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Exporter CSV | Agrégats filtrés | Droit d’export RH ; sans noms ni salaires |
| Filtrer | Recalcule vacants et besoins | Conserve la référence |
| Détail école | Agrégats de l’école | Aucun dossier individuel |

## Règle de décision

Les besoins se lisent à date de référence commune ; sinon les dates restent affichées par école et le total instantané est refusé.

Habilitation • Lire et exporter les agrégats.

Destinataires • Services RH locaux sur les besoins relancés ; direction sur la liste de rentrée.

## Permissions, cumul et délégations

Aucun accès aux dossiers ; le cumul RH local reste en contexte école.

## Validation directe et par email

NON APPLICABLE — consultation et export confirmé dans la page.

## Variantes selon la taille

École unique : ses besoins. Grand groupe : comparaison à date commune seulement.

## Exemple de travail

DEMO2 : 2 postes enseignants vacants déclarés en volume, échéance de réponse au 20/01/2027 vers sa RH locale.

## Erreurs, notifications, historique et mobile

École non renseignée exclue et nommée. Exports sans données individuelles vérifiés en recette. Mobile : cartes.

## Contrôles de recette

1. Fichier témoin : aucun nom, salaire ou identifiant.
2. Dates différentes : total instantané refusé.
3. Besoin transmis avec responsable et date ou pas du tout.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-011 · Export CSV groupe

---

