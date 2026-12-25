# 06 — Sources et versions réellement consultées

> Règle de la mission : ne jamais prétendre avoir consulté un document
> inaccessible. Ce registre distingue ce qui a été lu intégralement,
> ce qui a été analysé par extraction complète automatisée avec vérification
> des compteurs, et ce qui est absent du disque.

## Sources locales (D:\SMS-PRO-V01\)

| Document | Taille | Lignes | Traitement réel |
|---|---:|---:|---|
| `SMS-PRO-R01-Super-Admin-V3.md` | 91 485 o | 2 114 | **Lu intégralement** (3 lectures couvrant les lignes 1–2114) |
| `SMS-PRO-R01-Super-Admin-V3.html` | 122 741 o | 23 lignes physiques (minifié) | Structure analysée : CSS intégralement lue, JS lu, 30 articles comptés, gabarit reproduit |
| `SMS-PRO-Cahier-fonctionnel-V2.md` | 706 840 o | 19 102 | Inventaire intégral automatisé (262 H1, 244 sous-modules, 146 codes BP, 24 arbitrages) ; lecture intégrale des lignes 1–261 (guide + 3 fiches atelier) ; lecture des fiches R02 (425–599) et R09 (1418–1637) ; fiches écrans/rôles/modules/circuits extraites en fichiers de travail (`_sources-extrait/`) et lues par rôle pendant la production |
| `SMS-PRO-Cahier-fonctionnel-V2.html` | 866 718 o | — | Non lu intégralement : le Markdown V2, source du HTML, fait foi pour le contenu |
| `ui/routes.js`, `ui/catalogue.js`, `README.md`, `SUIVI.md` | — | — | Lus intégralement (routes et catalogue du prototype, à titre de contraste uniquement) |
| `SMS-PRO-R01-Dossiers-V3.zip` | 78 446 o | 33 fichiers | **Retrouvé et lu le 24/12/2026** dans `C:\Users\Admin\Downloads\` (absent de `D:\SMS-PRO-V01` lors de la première exécution). Extrait dans `_sources-extrait/r01-zip/` : 3 guides + 27 écrans (INT1 15, INT2 12) + INT1-complet, INT2-complet et Suivi-R01. Contenu concordant avec `SMS-PRO-R01-Super-Admin-V3.md` (mêmes fiches, découpage par fichier vérifié sur BP-SA1-001). R01 reste conservé intact. |
| `SMS-PRO-AUD01.zip` | — | — | **Introuvable sur la machine** malgré des recherches dans `D:\SMS-PRO-V01`, `D:\`, Téléchargements, Documents, Bureau et tout le profil utilisateur (profondeur 4). Aucune mention « AUD01 » dans les sources lues. La mission a été exécutée intégralement avec les sources disponibles ; si l’archive est déposée ultérieurement, son contenu devra être confronté au présent registre (voir C-10). |

## Sources GitHub (lecture seule, dépôt ABDELHADI2024/madrassaos)

| Document | Référence | Traitement réel |
|---|---|---|
| `docs/MADRASSAOS-MASTER-BLUEPRINT.md` | commit `894fbcdf343c80ae8dd74e9578573a0972ecffa3`, SHA objet `de1d43cb…68882`, 4 013 052 o, 40 354 lignes | Téléchargé en lecture seule dans `00-PILOTAGE/sources-github/`. Table des matières et titres des §00–37 extraits ; §05 (contrats des 27 rôles) découpée par rôle en fichiers de travail ; §09 (inventaire des écrans) titrée ; sections §11, §12, §14–§20 titrées. Lecture ciblée par rôle à chaque Étape A. |
| `docs/arch-027/02-MATRICE-27-ROLES.md` | même commit, SHA `b8c875f1…fdf40`, 3 578 o | Lu intégralement (matrice des 27 rôles, atterrissages observés). |

Aucune écriture sur le dépôt distant. Aucune modification de l’application
locale, de Supabase ou de Vercel pendant cette mission documentaire.

## Fichiers de travail générés depuis les sources

- `00-PILOTAGE/02-INVENTAIRE-262-FICHES.csv` — 262 fiches classées
  (guide 1, atelier 3, rôles 27, circuits 20, pôles 9, modules 56, écrans 146),
  avec ligne de référence dans le V2.
- `00-PILOTAGE/03-MATRICE-30-CRITERES.csv` — 7 860 contrôles, statut initial
  NOT_TESTED, mis à jour par rôle après rédaction et relecture.
- `_sources-extrait/v2-data.json` — rôles, écrans (codes BP, chemins, rôles
  concernés), modules et sous-modules, circuits, arbitrages extraits du V2.
- `_sources-extrait/blueprint-Rxx.txt`, `v2-roles/`, `v2-ecrans/`,
  `v2-modules/`, `v2-circuits/` — extraits de lecture par rôle.

## Priorité appliquée en cas de contradiction

1. Décisions explicites du propriétaire dans la mission V3.
2. Documents fonctionnels V3 fournis (R01).
3. Cahier fonctionnel V2.
4. Blueprint maître et matrice des 27 rôles.
5. Propositions métier de l’agent (toujours signalées comme telles).

Chaque contradiction relevée est consignée dans
`05-REGISTRE-CONTRADICTIONS.md` avec références, conséquences et résolution
proposée. Aucune contradiction importante n’est résolue silencieusement.
