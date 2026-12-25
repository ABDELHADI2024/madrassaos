# SMS-PRO-R03 — Circuits métier du Directeur du groupe

## Écart entre écoles et plan d’action (circuit quotidien de R03)

1. R03 compare les indicateurs à période et définition communes (BP-GRP-001, 006).
2. Une école sans données est « non renseignée » ; elle ne reçoit jamais un zéro.
3. R03 demande l’explication à la direction concernée et convient d’une action datée avec responsable de suivi (R03, R04 ou R05).
4. Le résultat est relu sur les consolidations suivantes ; le bilan est transmis à R02.
5. Aucune donnée d’école n’est modifiée par ce circuit : les corrections appartiennent aux écoles.

```diagram
Comparer les indicateurs à période commune | R03 · BP-GRP-001/006
→
Isoler les écarts et les écoles non renseignées | R03
→
Explication demandée à la direction concernée | R03 → Direction école
→
Plan d'action daté convenu et suivi | R03 + R04/R05
→
Bilan transmis au propriétaire du groupe | R03 → R02
```

## Dérogation locale (borne déléguée)

- Dans la borne fixée par R02 (école, domaine, durée maximale) : R03 accorde directement, avec motif, notification à l’école et copie à R02.
- Hors borne : R03 prépare le dossier complet et le transmet à R02 ; seul R02 accorde.
- À l’échéance de la dérogation, la politique commune reprend sans nouvelle décision.
- Une dérogation ne modifie jamais la politique elle-même : les versions restent inchangées.

## Annonce opérationnelle

Création (brouillon) → récapitulatif des destinataires par école → publication directe si le droit est détenu, ou visa de R02 si la politique du groupe l’impose pour la priorité choisie → suivi des échecs par école et relance ciblée sans republier.

## Chaîne 7 (groupe) — place de R03

R03 lit les rattachements (BP-GRP-009 en lecture), suit les consolidations après activation par R02 et l’Owner, et alerte R02 sur les échéances. Il n’est ni demandeur ni décideur du rattachement.
