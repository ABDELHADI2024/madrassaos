# Familles et communication

<!--ID:DIR-08-->
<!--NAV:Pages du propriétaire-->

`/school/communication`

Quelles décisions et informations les familles reçoivent-elles, par quel canal, avec quelle preuve d’envoi ?

## Définition et objectif

Communication de direction aux familles : décisions d’admission et de résultats, réunions, incidents suivis. Les envois nominatifs sensibles restent dans les conversations autorisées, jamais en liste collective.

## Parcours et présentation

Files de messages et annonces de direction, aperçu des destinataires comptés, suivi des échecs.

Recherche et ordre • Date, priorité, état d’envoi.

Informations à afficher • Objet, destinataires comptés, canal, date, résultat.

Téléphone • Cartes par envoi.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Objet / contenu | Oui | Longueurs par canal | Refus au champ |
| Destinataires | Oui | Groupes nommés ou familles concernées nommément | Liste incluant une donnée individuelle collective refusée |
| Canal | Oui | Portail, email, SMS configurés | Consentement canal absent signalé avant envoi |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Composer | Prépare avec aperçu des destinataires | Aucun envoi |
| Envoyer | Émet après récapitulatif lu | Échec par destinataire visible |
| Relancer un échec | Réessaie les seuls échecs | Aucun doublon chez les déjà joints |
| Archiver | Classe l’envoi et ses accusés | Historique conservé |

## Règle de décision

La preuve d’envoi vaut par destinataire, pas par campagne globale. Une information nominative (décision, résultat, solde) part uniquement au destinataire nommé.

Habilitation • Communiquer au nom de la direction dans son périmètre.

Destinataires • Familles concernées nommément ou groupes affichés au récapitulatif.

## Permissions, cumul et délégations

La communication courante peut être déléguée à R17 ; les décisions de direction restent signées par le directeur.

## Validation directe et par email

Envoi direct après récapitulatif ; les décisions jointes suivent leurs circuits propres.

## Variantes selon la taille

Petite école : le directeur écrit lui-même. Grande école : campagnes préparées par R17, signées par le directeur.

## Exemple de travail

Lettre de rentrée aux familles de 6e : 96 destinataires comptés, 1 échec email relancé, accusé portail complet archivé.

## Erreurs, notifications, historique et mobile

Échec nominatif relançable sans doublon. Consentements canal vérifiés avant envoi. Historique complet. Mobile : récapitulatif avant envoi.

## Contrôles de recette

1. Joindre un relevé individuel à une annonce collective : refus avec l’alternative nominative.
2. Échec email : relance ciblée seulement.
3. Destinataires comptés égaux au récapitulatif relu.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-02 · Admissions
- DIR-05 · Vie scolaire et discipline

---

