# 01 — Plan de suivi de la mission V3

## Objet et périmètre

Produire le cahier des charges fonctionnel détaillé de MadrassaOS SMS PRO
pour les rôles R02 à R27 (26 rôles), au niveau de qualité de R01,
sans modifier l’application, Supabase, Vercel ou le prototype HTML.
Document de référence : `00-REFERENCE-QUALITE-R01.md`.

## Ordre de production (imposé par la mission)

R02 → R03 → R04 → R05 → R06 → R07 → R08 → R09 → R10 → R11 → R12 → R13 →
R14 → R15 → R16 → R17 → R18 → R19 → R20 → R21 → R22 → R23 → R24 → R25 →
R26 → R27, puis fiches transversales (écrans canoniques, 56 modules et
244 sous-modules, 20 circuits), arbitrages, audit qualité, consolidation.

Pour chaque rôle : lire les sources (Blueprint §05 + §09, fiche V2 du rôle,
fiches écrans V2 associées), rédiger le contenu métier à la main, assembler
Markdown + HTML + CSV permissions + ZIP par générateur de mise en page,
auditer les 30 critères, mettre à jour la matrice et le journal, puis passer
au rôle suivant sans attendre de GO intermédiaire.

## Compteurs de référence (mission §24)

| Élément | Total | Déjà livré (référence) | Reste à produire |
|---|---:|---:|---:|
| Rôles | 27 | 1 (R01) | 26 |
| Fiches documentaires | 262 | 28 (guide R01 + 27 écrans) | 234 |
| Écrans | 146 | 27 (SA1/SA2) | 119 |
| Pôles | 9 | 0 | 9 |
| Modules | 56 | 0 | 56 |
| Sous-modules | 244 | 0 | 244 |
| Circuits | 20 | 0 | 20 |
| Arbitrages | 24 | 0 | 24 |
| Contrôles 30 critères | 7 860 | 0 au départ | 7 860 |

Répartition des 262 fiches : guide commun 1 ; atelier Owner 3 ; rôles 27 ;
écrans Super Admin INT1 15 et INT2 12 ; écrans Groupe 11 ; écrans
Établissement 60 ; écrans Enseignant 10 ; écrans Parent 19 ; écrans Élève 19 ;
circuits 20 ; pôles 9 ; modules 56. Contrôlée par script sur le V2 :
262 titres H1, 244 sous-modules, 146 codes BP distincts. Voir
`02-INVENTAIRE-262-FICHES.csv`.

## Phases

| Phase | Contenu | Sortie |
|---|---|---|
| 0 | Pilotage : référence qualité, inventaires, matrice 7 860, arbitrages, contradictions, sources | Dossier `00-PILOTAGE/` complet |
| 1 | Rôles groupe R02–R08 (11 écrans GRP) | 7 dossiers rôle + ZIP |
| 2 | Owner et établissement R09–R19, R21–R25 (60 écrans SCH) | 15 dossiers rôle + ZIP |
| 3 | Portails R20, R26, R27 (10 + 19 + 19 écrans) | 3 dossiers rôle + ZIP |
| 4 | Transverse : écrans canoniques, modules/sous-modules, 20 circuits | `02-ECRANS/`, `03-MODULES/`, `04-CIRCUITS/` |
| 5 | Audit qualité des interactions (§26), vérification technique HTML/ZIP (§27) | `06-AUDIT-QUALITE/` |
| 6 | Consolidation finale (§28) et rapport réel (§29) | `07-CONSOLIDATION/`, `08-LIVRABLES-ZIP/` |

## Règles de pilotage

- R01 livré est conservé intact ; ses incohérences éventuelles vont dans
  `05-REGISTRE-CONTRADICTIONS.md`, jamais dans une réécriture silencieuse.
- Le générateur (`_scripts/build-role.mjs`) ne fait que la mise en page :
  conversion Markdown→HTML au gabarit R01, fichiers écrans séparés,
  CSV de permissions extrait de la matrice du dossier, ZIP, et évaluation
  structurelle des 30 critères (PASS_DOC seulement si les rubriques exigées
  sont présentes dans la fiche ; sinon PARTIEL). La relecture métier reste
  humaine et consignée dans l’audit de chaque rôle.
- Aucun statut PASS_DOC sur la seule présence d’un titre : le contrôle
  vérifie le contenu des rubriques (champs décrits, boutons décrits,
  destinataires nommés).
- Les routes non documentées sont marquées **ROUTE CIBLE PROPOSÉE**.
- Les 24 arbitrages restent ouverts tant que le propriétaire n’a pas tranché ;
  les rôles concernés sont rédigés avec la recommandation et ses alternatives.

## État d’avancement

Voir `07-JOURNAL-DE-PROGRESSION.md` (historique) et `08-POINT-DE-REPRISE.md`
(état courant, prochaine action exacte). Les compteurs par rôle sont tenus
dans le journal après chaque dossier terminé et contrôlé.
