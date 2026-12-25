# SMS-PRO-R17 — Circuits métier du Responsable communication

## Diffuser un changement d’horaire

1. Sélectionner les classes concernées et vérifier le nombre de destinataires.
2. Préparer le texte, obtenir le visa requis du rôle compétent et programmer la diffusion.
3. Suivre les livraisons par destinataire et relancer uniquement les échecs.

Contrôle : une classe retirée de la cible avant l’envoi ne reçoit rien — prouvé au journal d’envoi.

```diagram
Sélectionner les classes et compter les destinataires | R17 · COM-02
→
Préparer le texte et obtenir le visa requis | R17 → rôle compétent
→
Programmer puis envoyer après récapitulatif | R17
→
Suivre les livraisons par destinataire | R17
→
Relancer uniquement les échecs | R17
```

## Notifications (CIRC transverse)

Les notifications transactionnelles des autres circuits (décisions, publications, relances) transitent par le centre de notifications avec consentements vérifiés ; R17 suit les échecs sans modifier les contenus métier émis par leurs rôles.
