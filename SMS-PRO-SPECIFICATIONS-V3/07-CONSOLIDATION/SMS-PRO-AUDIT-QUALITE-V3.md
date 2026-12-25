# SMS-PRO-AUDIT-QUALITE-V3 - Audit qualité de la production documentaire

## Méthode

Contrôle des 262 fiches × 30 critères = 7 860 contrôles dans
`00-PILOTAGE/03-MATRICE-30-CRITERES.csv`, alimentés par :

1. un contrôle structurel automatisé à chaque assemblage (présence et contenu
   des rubriques exigées par fiche : définition, parcours, champs, boutons,
   règle, exemple, recette, permissions, cumul, validation, erreurs,
   historique, mobile, variantes) ;
2. une relecture métier rôle par rôle consignée dans chaque
   `SMS-PRO-Rxx-Audit-Qualite.md` (tranchages des tensions relevées dans les
   sources, corrections par rapport au V2) ;
3. une vérification navigateur des HTML R02 et R09 et du consolidé
   (navigation, recherche plein texte, impression en préparation, zéro erreur
   console observée sur les pages ouvertes).

Aucun PASS_DOC n'est attribué sur la seule présence d'un titre : le contrôle
exige les rubriques et leurs contenus (champs décrits avec formats et erreurs,
boutons décrits avec effets, destinataires nommés).

## Résultats (24/12/2026)

| Statut | Nombre |
|---|---:|
| PASS_DOC | 7 698 |
| PARTIEL | 5 |
| FAIL | 0 |
| NON_APPLICABLE | 157 |
| A_ARBITRER | 0 |
| NOT_TESTED | 0 |
| **TOTAL** | **7 860** |

Détail par famille :

| Famille | PASS_DOC | PARTIEL | NON_APPLICABLE | Commentaire |
|---|---:|---:|---:|---|
| Rôles (27 fiches) | 805 | 5 | 0 | PARTIEL sur R01 (5 critères sans rubrique dédiée) |
| Écrans Super Admin (27) | 810 | 0 | 0 | Fiches complètes enrichie V3 |
| Écrans Groupe (11) | 330 | 0 | 0 | Fiches complètes du dossier R02 |
| Guide + atelier (4) | 120 | 0 | 0 | Produits en consolidation |
| Circuits (20) | 600 | 0 | 0 | Fiches canoniques + schémas |
| Pôles + Modules (65) | 1 950 | 0 | 0 | Détaillés par pôle (56 modules / 244 sous-modules) |
| Écrans Établissement (60) | 1 732 | 0 | 68 | Fiches canoniques enrichies V3 |
| Écrans Enseignant (10) | 285 | 0 | 15 | Idem |
| Écrans Parent (19) | 533 | 0 | 37 | Idem |
| Écrans Élève (19) | 533 | 0 | 37 | Idem |

Total contrôle : 7 860 = 7 698 PASS_DOC + 5 PARTIEL + 157 NON_APPLICABLE.

Les 157 NON_APPLICABLE sont motivés dans les fiches (écrans sans formulaire d'écriture, sans visa, ou sans export — critère 15/22/28 selon le cas). L'évaluation des fiches canoniques est structurelle sur le contenu enrichi ; sa relecture métier critère par critère reste au contre-auditeur.

## Chaînes métier (10) - vérification

| Chaîne | Contrôle | état |
|---|---|---|
| 1 Ouverture d'école | R01 (référence) + R09 prise en charge + CIRC-01 | Conforme, sortie/entrée alignées |
| 2 Recrutement | R09/R16/R13 : besoin → dossier → compte → affectation → autorisations | Conforme, actes distincts partout |
| 3 Admissions | R15/R14/R10/R12 + CIRC-02 | Conforme, place atomique |
| 4 Pédagogie | R11/R20/R26/R27 + CIRC-07/08 | Conforme, validation avant publication |
| 5 Absences | R20/R19 → R18 → R26 → décision → historique | Conforme |
| 6 Finance | R12 + CIRC-11/12 + R26 paiements | Conforme, anti-doublon par référence |
| 7 Groupe | R02 ⇄ R09 consentement ⇄ R07 audit | Conforme, portées par domaine |
| 8 Services | R22/R23 → R12 → R26 | Conforme |
| 9 Délégation | R09/R02 atelier borné chiffré | Conforme, révocation en session vérifiée |
| 10 Départ | R16 → R13 fermeture → historique | Conforme |

## Limites déclarées

- Les fiches canoniques des écrans SCH/PRT/PAR/STU (108) sont enrichies en
  rubriques V3 — définition, parcours, champs, boutons, règle, permissions,
  validation, variantes, erreurs/notifications/historique/mobile, recette —
  à partir du contenu documenté des fiches V2 et des points de vue par rôle
  extraits des annexes des dossiers. Leur évaluation est structurelle :
  la relecture métier critère par critère reste au contre-auditeur, et les
  pages détaillées par rôle (dossiers R09-R27) restent la référence métier.
- Les 5 PARTIEL de R01 (variantes, cumul et validation en repères transversaux plutôt qu'en rubriques d'écran) sont assumés tels quels : R01 est conservé intact et ses repères couvrent ces sujets transversalement.
- Archive `SMS-PRO-AUD01.zip` introuvable sur la machine (recherches consignées, C-10) : son contenu n'a pas pu être confronté à la présente production. L'archive R01, elle, a été retrouvée et lue (33 fichiers concordants avec le R01 utilisé).
- Les scénarios d'acceptation sont rédigés, jamais exécutés sur le produit.
- 24 arbitrages restent ouverts (registre `04-REGISTRE-24-ARBITRAGES.md`) ; les permissions correspondantes y sont marquées A ARBITRER dans les matrices.
- Aucune certification définitive n'est revendiquée : la validation finale appartient au propriétaire après contre-audit indépendant.
