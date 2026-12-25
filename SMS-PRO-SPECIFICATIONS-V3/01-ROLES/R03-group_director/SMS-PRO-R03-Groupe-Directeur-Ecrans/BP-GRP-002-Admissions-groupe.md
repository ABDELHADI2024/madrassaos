# Admissions groupe

BP-GRP-002 · Espace groupe / Admissions

`/group/admissions`

Où sont les places et les tensions par école pour préparer la coordination des rentrées ?

## Définition et objectif

Lecture consolidée des admissions consenties (capacités, candidatures, admis, listes d’attente) pour coordonner les rentrées entre écoles. Aucune décision d’admission ne se prend ici.

## Parcours et présentation

Tableau par école et niveau avec filtres école, niveau, statut, période de campagne.

Recherche et ordre • Places restantes croissantes.

Informations à afficher • École, niveau, capacité, candidatures, admis, places.

Téléphone • Cartes par école et niveau.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Rattachements consentis au domaine | Hors domaine : absente |
| Niveau | Non | Niveaux déclarés | Niveau non enseigné : « Non enseigné dans cette école » |
| Statut | Non | Déposée, en examen, admise, attente, refusée | Statut invalide : refus du filtre |
| Campagne | Oui | Campagne en cours par défaut | Campagne close : lecture seule signalée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir détail | Détail consolidé des admissions de l’école | Aucun dossier nominatif ; refusé hors consentement |
| Exporter CSV | Agrégats filtrés du domaine | Droit d’export admissions ; nombre de lignes confirmé avant téléchargement |
| Filtrer par statut | Filtre du tableau | Réinitialise la pagination |

## Règle de décision

Les familles candidates dans deux écoles sont signalées comme multi-sites dans le détail ; les totaux par école restent séparés.

Habilitation • Lire et exporter les agrégats consentis.

Destinataires • Aucun envoi à la consultation ; export journalisé.

## Permissions, cumul et délégations

Même périmètre que R02 pour la lecture de ce domaine. Aucun droit de décision d’admission au titre du groupe.

## Validation directe et par email

NON APPLICABLE — consultation et export confirmé dans la page.

## Variantes selon la taille

Groupe d’une seule école : tension de cette école seule. Grand groupe : priorisation des écoles à capacité tendue et familles multi-sites.

## Exemple de travail

DEMO1 : 96 places en 6e, 141 candidatures, 12 en attente. DEMO2 sans campagne ouverte : « Campagne non ouverte », hors totaux de tension.

## Erreurs, notifications, historique et mobile

École sans campagne : mention explicite, pas de zéro. Notifications : aucune automatique. Historique des exports conservé. Mobile : cartes par niveau.

## Contrôles de recette

1. Filtrer un statut sans résultat : message distinct de la première utilisation.
2. Exporter : fichier égal au filtre affiché, en-tête de périmètre présent.
3. URL directe sur école hors domaine : refus sans chiffre.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-011 · Export CSV groupe

---

