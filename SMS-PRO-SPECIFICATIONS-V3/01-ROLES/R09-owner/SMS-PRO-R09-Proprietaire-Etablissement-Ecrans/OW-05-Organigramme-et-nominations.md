# Organigramme et nominations

<!--ID:OW-05-->
<!--NAV:Pages du propriétaire-->

`/school/governance` (organigramme)

Qui occupe quel poste, depuis quand, sous l’autorité de qui — et qui peut prendre le relais ?

## Définition et objectif

Registre des services et postes, vacants compris, avec titulaires, dates et historiques. La nomination lie une personne identifiée à un poste ; elle est distincte du compte, de l’affectation, du rôle et de la délégation.

## Parcours et présentation

Arborescence services/postes, registre des titulaires actuels et passés, panneau de nomination avec vérification des droits.

Recherche et ordre • Service, poste / postes vacants en tête.

Informations à afficher • Poste, service, titulaire, rôle lié, début, fin, état.

Téléphone • Cartes par service.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Service | Oui | Services actifs de l’école | Service inconnu refusé |
| Poste | Oui | Filtré par service, places affichées | Poste à titulaire unique déjà occupé sur les dates : conflit proposé en remplacement daté |
| Titulaire | Oui pour nommer | Personne identifiée, jamais du texte libre | Compte introuvable : proposer création ou rattachement |
| Début / fin | Début oui | JJ/MM/AAAA, fin postérieure ou indéterminée | Fin avant début refusée |
| Supérieur | Non | Dans l’organigramme | Cycle de rattachement refusé |
| Rôle lié | À confirmer séparément | Proposition du poste | Aucune activation automatique d’un compte suspendu |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Créer un poste vacant | Enregistre la vacance sans compte | Toujours possible, même seul |
| Nommer | Vérifie les droits ajoutés puis soumet au visa prévu | Conflit de titulaire unique affiché |
| Remplacer | Fixe le dernier jour du sortant et le début du suivant | Chaîne datée sans recouvrement indu |
| Terminer | Retire les seuls droits de cette nomination | Tâches réaffectées, trace conservée |

## Règle de décision

Vacant → Proposition → En attente de visa → Planifiée ou active → Terminée ; refus → brouillon à corriger. Une nomination approuvée ne rend pas utilisable un compte suspendu.

Habilitation • Nommer et terminer : Owner ; préparer : administrateur scolaire selon mandat.

Destinataires • Titulaire (fonction, école, dates), secrétariat, journal des droits recalculés.

## Permissions, cumul et délégations

L’Owner se nomme lui-même (« Moi-même ») pour travailler seul ; il nomme ensuite les collaborateurs. Le cumul est visible avec les autres affectations de la personne.

## Validation directe et par email

Nomination sensible : visa selon la configuration (directe ou email). Préparation d’un poste vacant : aucune validation.

## Variantes selon la taille

Petite école : postes vacants et nominations de l’Owner sur lui-même. Grande école : titulaires, suppléants et historiques par service.

## Exemple de travail

Ahmed est nommé directeur de DEMO1 le 01/09/2026 sans date de fin, en conservant son affectation d’enseignant : « Mes rôles » montre les deux contextes.

## Erreurs, notifications, historique et mobile

Second titulaire sur un poste unique aux mêmes dates : conflit affiché, nomination actuelle conservée jusqu’à confirmation. Notifications aux titulaires sortant et entrant. Mobile : cartes par service.

## Contrôles de recette

1. Nommer une personne sans compte : création ou rattachement proposé, poste et dates conservés.
2. Remplacement daté sans trou ni doublon de titulaire unique.
3. Terminer une nomination : seuls ses droits disparaissent.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-08 · Comptes utilisateurs
- OW-10 · Délégations

---

