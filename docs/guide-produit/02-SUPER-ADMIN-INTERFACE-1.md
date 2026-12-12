# Super Admin — Interface 1

**Rôle : Super Admin**
**Interface : Console Opérateur Plateforme (`/platform`)**

Lorsqu'il se connecte, il trouve :
- Des compteurs : établissements actifs, abonnements en essai, encaissements SaaS, tickets support.
- Un formulaire « Nouvel Établissement (brouillon) » : Nom, Code (slug), Ville, Email → bouton « Créer l'établissement ».
- Un formulaire « Nouvel Abonnement SaaS & Facture ».
- Des accords commerciaux avec bouton « Valider l'accord ».
- Des prospects avec boutons « Enregistrer le prospect », « Filtrer », « OK », « Convertir en établissement ».
- Des groupes scolaires et des tickets support.

Lorsqu'il clique sur « Enregistrer le prospect » (après avoir renseigné École, Contact, Email, Téléphone, Ville) :
- Le système enregistre le prospect et recharge la page (« École Recette Finale » a bien été créé pendant la recette, vérifié en base).
- Le prospect devient visible dans la liste des prospects du Super Admin.

Lorsqu'il clique sur « Filtrer » :
- La liste se recharge avec les critères saisis.

Ce qu'il peut faire : créer des écoles, émettre les abonnements SaaS, valider les accords, suivre les prospects et tickets. Il ne touche jamais à la finance d'une école (séparation stricte SaaS / scolaire).

Manque : l'interface complète du Super Admin n'a été testée que sur des actions non destructives pendant la recette (création de prospect prouvée ; suspension/archivage volontairement non exercés sur les écoles existantes).

Capture : `../autopsie-fonctionnelle/captures/pages/platform.png`
