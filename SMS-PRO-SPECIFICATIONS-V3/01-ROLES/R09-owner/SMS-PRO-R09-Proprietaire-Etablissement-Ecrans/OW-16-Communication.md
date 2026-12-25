# Communication

<!--ID:OW-16-->
<!--NAV:Pages du propriétaire-->

`/school/communication`

Quels messages partirent, à qui, avec quel résultat — sans jamais exposer une donnée individuelle à une liste collective ?

## Définition et objectif

Messagerie et annonces de l’école : destinataires nommés ou groupes autorisés, canaux configurés, suivi des envois et des échecs, respect des consentements.

## Parcours et présentation

Conversations et annonces, composition avec aperçu des destinataires par groupe, suivi d’envoi par canal.

Recherche et ordre • Date décroissante, état d’envoi.

Informations à afficher • Objet, destinataires comptés, canal, date, résultat, consentements.

Téléphone • Cartes par envoi ; composition en une colonne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Objet / contenu | Oui | Longueurs contrôlées par canal | Trop court ou trop long refusé au champ |
| Destinataires | Oui | Groupes nommés, jamais d’adresses libres en masse | Groupe incluant un destinataire sans consentement au canal : signalé avant envoi |
| Canal | Oui | Portail, email, SMS selon configuration | Canal désactivé pour un groupe : envoi bloqué pour ce groupe |
| Pièces | Non | Documents partagés selon droits | Pièce hors droit du destinataire refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Composer | Prépare sans envoyer | Aperçu des destinataires obligatoire |
| Envoyer | Émet après récapitulatif lu | Échec par destinataire visible, relance ciblée |
| Programmer | Envoi à date choisie | Révocable avant l’heure |
| Modérer / archiver | Retire des fils courants | Historique conservé |

## Règle de décision

Aucune donnée individuelle (note, solde, santé) ne part vers une liste collective : ces contenus restent dans les conversations ou documents nominatifs autorisés.

Habilitation • Envoyer selon le domaine et le canal ; modérer : fonction communication ou Owner.

Destinataires • Groupes nommés affichés avant envoi ; auteur sur les échecs.

## Permissions, cumul et délégations

L’Owner publie seul en petite école ; il délègue la communication courante à R17 sans lui donner les dossiers nominatifs.

## Validation directe et par email

Envoi direct après récapitulatif ; visa seulement si la politique de l’école l’impose pour certains canaux ou priorités.

## Variantes selon la taille

Petite école : annonces de l’Owner. Grande école : campagnes par R17 avec suivi d’échecs.

## Exemple de travail

Annonce de rentrée aux familles des classes de 6e : 96 destinataires comptés, 2 échecs email relancés sans republier, aucun bulletin joint.

## Erreurs, notifications, historique et mobile

Échec par destinataire nommé. Consentement absent au canal : destinataire exclu avec motif visible avant envoi. Historique complet. Mobile : composition empilée.

## Contrôles de recette

1. Joindre un bulletin à une liste collective : refus avec l’alternative nominative.
2. Groupe sans consentement email : envoi bloqué pour les concernés, motif affiché.
3. Relance ciblée sans doublon pour les autres destinataires.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-15 · Documents
- OW-12 · Tâches et échéances

---

