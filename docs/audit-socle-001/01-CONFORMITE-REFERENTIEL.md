# 01 — Conformité du référentiel (LOT 01)

## Sources lues intégralement (extraits vérifiés)
- 'docs/arch-027/01→15' (référentiel canonique, matrices, fiches, anomalies, preuves, rapport final SMS-ARCH-027).
- 'docs/sms-fonctionnel-003/00-REFERENTIEL-MAITRE.md' (vision fondateur : un logiciel, organisations configurables ; 7 interfaces ; 97 entrées de menus proposées ≠ fonctionnalités).
- 'docs/sms-fonctionnel-003/01-INTERFACES.md' (catalogue cible par interface), '03-CIRCUITS.md' (20 circuits configurables).
- 'docs/master-reference/07-CATALOGUE-FONCTIONNEL.md' (129 Ko) et croisement par les données.
- 'docs/guide-produit/02' (INT1) et '03' (INT2), 'docs/autopsie-fonctionnelle/00' + '06-MATRICE-PAGES.md'.
- 'packages/types/src/catalog.ts' (9 pôles / 56 modules / 244 sous-modules / M01–M14 normatifs) et 'FUNCTIONAL-COVERAGE-V4.csv' (244 lignes).

## Objectifs de référence vs preuves
| Objectif énoncé | Preuve documentaire/code | Écart constaté |
|---|---|---|
| 4 espaces | 01-INTERFACES : 7 interfaces (SA1, SA2, Groupe, Établissement, Enseignant, Parent, Élève) regroupées en 4 espaces — cohérent | Aucun (terminologie à harmoniser) |
| 2 interfaces Super Admin | INT1 '/platform', INT2 '/platform/schools' — distinctes (commercial vs écoles) | Navigation croisée absente sur main (ANOM-006) |
| 27 rôles | 'school_roles' + groupes + platform : 27 comptes vérifiés | Nommage emails groupe divergent (tirets) |
| 9 pôles / 56 modules / 244 sous-modules | 'catalog.ts' + CSV : 244 lignes recoupées par pôle (GOV26 PED60 FIN31 COM29 LOG30 HR16 PIL17 DOC17 SEC18) | 61 NON IMPLEMENTE, 159 INTERFACE UNIQUEMENT (statuts V4 à revalider par mission) |
| 14 modules activables | 'PLATFORM_SWITCHES' + garde 'module-guard.ts' + RPC | Activation testée en M01-BIS sur branche, pas sur main |
| 20 circuits | 'workflow_definitions' : 20 définitions actives | 17/20 sans instance exécutée |
| 15 missions / 16 lots | Missions M01–M15 (prompt fondateur) vs plan directeur 16 lots (master-reference 08) — **deux découpages coexistent** | ⚠ Ambiguïté de planification à trancher (LOT 13 aligné sur M01–M15 demandées) |

## Contradictions relevées (non tranchées silencieusement)
1. **MFA** : 'AGENTS.md' exige AAL2 pour rôles sensibles ; les RPC d'ouverture l'exigent ; mais INT2-012 (2026-12-12) a *retiré* la garde AAL2 de 'saas_create_school' faute d'UI MFA — politique appliquée de façon incohérente selon les RPC.
2. **« Interface uniquement » (159)** : le CSV V4 qualifie des pages présentes ; certaines ont depuis été câblées (SF003 branchements) — les statuts V4 sont antérieurs à plusieurs merges PR #13–#27 : revalidation nécessaire mission par mission, pas de reconduction aveugle.
3. **Docs demandées absentes** : 'MADRASSAOS_MASTER_REFERENCE.md' et 'MadrassaOS-specification-ouverture-etablissement.md' (noms exacts des prompts) n'existent pas sous ces noms dans le dépôt ; leurs contenus sont répartis dans 'master-reference/' et 'sms-fonctionnel-003/' — risque de rupture de traçabilité.
4. **Menus** : le référentiel maître annonce 97 entrées de menus « proposées » tout en avertissant qu'elles ne prouvent aucune fonctionnalité — plusieurs pages livrées avant la mission M01 traitaient ces menus comme une couverture.
5. **Périmètre mobile** : le référentiel vise web+mobile ; l'app mobile livrée est monolithique (un seul fichier écran) sans écrans métier séparés — périmètre réel très inférieur au périmètre décrit.
