# Mon établissement

<!--ID:OW-02-->
<!--NAV:Pages du propriétaire-->

`/school/governance` (fiche d’identité) · ROUTE CIBLE PROPOSÉE pour l’identité commerciale détaillée

Quelle est l’identité officielle et commerciale de mon école, ses sites et ses capacités ?

## Définition et objectif

Fiche d’identité de l’école : nom officiel et commercial, code stable, contacts, sites et bâtiments, logo, capacités. Les changements de propriété et d’identifiant relèvent de la plateforme ; les changements ordinaires sont proposés puis appliqués selon la règle configurée.

## Parcours et présentation

Sections identité, contacts, sites/locaux, capacités ; historique des modifications avec auteur et motifs.

Recherche et ordre • Sections fixes / modifications en attente en tête.

Informations à afficher • Nom officiel, nom commercial, code, ville, contacts, sites, capacités, fuseau, devise.

Téléphone • Sections empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom officiel | Oui | 2 à 120 caractères | « Le nom officiel est requis (2 à 120 caractères) » |
| Nom commercial | Non | 2 à 120 caractères | Nom commercial invalide refusé |
| Code école | Lecture | Stable après création | Modification par la page : interdite |
| Ville / adresse | Ville oui si site déclaré | Formats contrôlés | Adresse invalide refusée |
| Fuseau / devise | Oui à l’ouverture | Listes de la plateforme | Valeur indisponible refusée |
| Logo | Non | Image selon la politique de l’école | Format non accepté signalé avant envoi |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Modifier l’identité | Propose une nouvelle version datée | Changement de propriété : renvoi plateforme |
| Enregistrer | Applique après comparaison avant/après | Motif pour les champs structurants |
| Gérer les sites | Sites et bâtiments de l’écran Organisation | Capacités revérifiées avant ouverture d’année |

## Règle de décision

Le code et l’identifiant interne ne changent pas avec le nom. Une modification touchant les portails ouverts est annoncée aux familles concernées avant effet.

Habilitation • Identité modifiable par l’Owner ; propriété et code par la plateforme.

Destinataires • Équipe de l’école sur les changements effectifs ; familles si l’affichage public change.

## Permissions, cumul et délégations

L’Owner modifie l’identité ; il peut déléguer la saisie à l’administrateur scolaire sans lui donner la propriété.

## Validation directe et par email

Changements structurants : visa selon la configuration de l’école. Corrections ordinaires : confirmation directe dans la page.

## Variantes selon la taille

École unique mono-site : fiche simple. Multi-sites : capacités par site revérifiées avant chaque rentrée.

## Exemple de travail

DEMO1 corrige son nom commercial et ajoute un second site de primaire : les capacités du nouveau site sont vérifiées avant l’ouverture de l’année suivante.

## Erreurs, notifications, historique et mobile

Doublon de code impossible par construction. Historique des versions conservé. Mobile : sections empilées.

## Contrôles de recette

1. Tenter de modifier le code : refus, champ en lecture.
2. Changement après ouverture : notification aux portails concernés avant effet.
3. Comparaison avant/après exacte au journal.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-04 · Organisation scolaire
- OW-20 · Paramètres

---

