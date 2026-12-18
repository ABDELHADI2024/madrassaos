# SMS-BLUEPRINT-CERTIFICATION-023 — Audit en cours

**État :** audit documentaire intermédiaire, non certificat  
**Dépôt :** `ABDELHADI2024/madrassaos`  
**PR de travail :** #40 — `docs/sms-blueprint-certification-022` vers `main`  
**SHA de la source auditée avant cette révision :** `ef3c229cfb86d62f9657ef896c4eeb7b0bd225e3`  
**Fichier maître contrôlé :** `docs/MADRASSAOS-MASTER-BLUEPRINT.md`  
**SHA du blob maître contrôlé :** `955a53ee77eb06c2ef134b5c129707c963094eb4`  
**Rapport 022 contrôlé :** `docs/SMS-BLUEPRINT-CERTIFICATION-ABSOLUTE-022.md`, blob `fadf4f209612dc650a0a9ec73324937de880a36b`

## Portée et méthode

Lecture directe des fichiers GitHub à la branche source de la PR #40. Les contrôles de structure ci-dessous portent sur les sections §04–§05 du fichier maître. Les sections de rôle ont été parcourues pour compter les identifiants R01–R27, les titres numérotés 01–40 et pour relever les contenus de §23–§25. Il s'agit d'un contrôle documentaire partiel ; aucune validation métier externe n'a été obtenue.

Aucun contrôle applicatif, Supabase, Vercel, ni parcours navigateur n'a été exécuté.

## Vérifications établies

| Contrôle | Résultat | Détail |
|---|---|---|
| Nombre de fiches de rôle | PASS structurel | 27 titres distincts, R01 à R27 |
| Présence des sections requises | PASS structurel | Chaque fiche contient les titres 01 à 40, soit 1 080/1 080 titres présents |
| Qualité et cohérence des 1 080 sections | NOT TESTED, sauf constats ci-dessous | La présence d'un titre ne prouve pas que son contenu est complet, spécifique et cohérent |
| B05 global | NON CLOS | 1 080 contrôles de contenu ne sont pas tous exécutés |
| CI au SHA de tête observé | PARTIELLEMENT OBSERVÉ | Le statut GitHub combiné renvoyait un seul contrôle Vercel = success. Cela ne prouve pas que tous les contrôles GitHub Actions sont terminés ou réussis |

La liste canonique des rôles est R01–R27 dans §04. Le modèle des 40 sections est en §05. Les rôles sont distincts dans la table, mais leurs fiches restent à contrôler substantiellement.

## B05 — Résultats du contrôle et corrections appliquées

La matrice CSV contient 1 080 lignes uniques (27 rôles × 40 sections). Les 1 080 titres de section existent dans le fichier maître : **PASS structurel**. Le contrôle du contenu donne l’état suivant :

| Statut du contenu | Nombre | Détail |
|---|---:|---|
| PASS | 154 | 46 corrections ciblées revérifiées, 81 comparaisons d’identité/nom/espace et 27 routes conformes au résumé §04 |
| FAIL | 1 | R13 §16 : deux routes d’atterrissage différentes dans le résumé §04 et la fiche du rôle |
| NOT TESTED | 925 | Contenu non examiné, donc non certifié |

Les 46 corrections ciblées comprennent 8 sections R03 (23–30), 26 wireframes mobiles et 12 sections de responsabilités supplémentaires. Elles ont été revérifiées sur la version publiée du fichier maître. Aucun changement métier n’a été inventé.

**Anomalie R13 à arbitrer :** le tableau résumé §04 indique `/school/workspace`, tandis que la fiche R13 §16 indique `/school/governance`. Les deux valeurs sont conservées en l’état. La route correcte n’a pas été choisie par l’audit. L’ID de constat est `B05-R13-S16`.

Preuves du fichier maître et de la matrice :

- Correction du fichier maître : commit `bf719375b05b62e9d5dd1e9e8697b32ea28d6f82`, blob `31f3987f48e858522f70a595ee95658d60b6b1ac`.
- SHA-256 du contenu du fichier maître publié : `f598870790b79b66c7d95c01ee1eea66fbe0ec4dc25fd67351b3bf6b05e0fa9e`.
- Vérifications structurelles locales : 27 fiches, 40 titres par fiche, 27 wireframes mobiles distincts, aucun gabarit mobile générique signalé dans ce contrôle, aucun renvoi « Identique/Même que le propriétaire » en R03 §§23–30 ; `git diff --check` PASS.
- La matrice indique explicitement le contrôle exécuté par ligne ; les états NOT TESTED ne sont pas assimilés à PASS.

### Traçabilité des permissions

La comparaison mécanique du §38 des rôles avec la matrice d’actions §14.7 reste **NOT TESTED**. Dix-sept fiches emploient des notations groupées avec slash. Après expansion mécanique, 87 des 288 jetons comparés correspondent textuellement à un code §14.7 ; les 201 autres nécessitent une réconciliation de portée, de couverture ou de nomenclature. Ce résultat n’établit pas à lui seul une erreur d’autorisation. Aucun code de permission n’a été renommé par supposition.

## B04 — Contrôle du registre 35.7

Le comptage indépendant du tableau publié §35.7 donne 4 380 lignes, 146 identifiants d’écran et 30 identifiants de contrôle. La colonne de verdict contient **4 380 PASS et 0 FAIL enregistrés**. §37.3 reprend également ces nombres.

Le rapport 022 affirme ailleurs 4 257 PASS et 123 FAIL ; ces nombres ne correspondent pas aux lignes du registre publié. Ils ne doivent pas être présentés comme un résultat recalculé.

Les preuves associées aux lignes sont génériques et aucun script reproductible correspondant n’a été trouvé parmi les fichiers suivis du dépôt lors de cet audit. Le verdict indépendant sur le fond est donc **NOT TESTED** : 4 380 est le nombre de verdicts inscrits, et non 4 380 contrôles exécutés de nouveau et certifiés ici.

### Revue complémentaire de l’annexe dashboard

Une recherche globale après correction des fiches a retrouvé un ancien bloc annexe §08.5 R03 (« Identique au propriétaire »), hors des 1 080 cellules de la matrice B05. Ce bloc a été remplacé par les KPI, graphiques, tableau, actions et restrictions déjà décrits dans la fiche R03 §§26–28, 31, 37–38. Commit publié : `a5dca44ad1bbdad8d843cab25584e3707a0ac695`. Relecture locale : `git diff --check` PASS et recherche des deux formulations génériques dans le fichier maître sans résultat.

Une revue des inventaires de pages a également trouvé une route enseignant dupliquée dans R20 §19 (`/portal/teacher/agenda`). Le doublon a été retiré, et la cellule B05-R20-S19 est maintenant PASS après vérification des routes uniques. Correction dans l’inventaire de la fiche R20 au commit maître `ef3c229cfb86d62f9657ef896c4eeb7b0bd225e3` (le résumé général avait été corrigé précédemment) ; mise à jour de la matrice au commit `7022e557ea1728cd5d92fc989e4b8f180308cc0b`, puis lien de preuve rectifié dans la matrice. Cette vérification ajoute un PASS au décompte de contenu B05 ; elle ne clôt pas les autres sections non examinées.

## Autres points non résolus

1. Le rapport 022 se contredit sur les nombres PASS/FAIL ; son statut final historique ne prouve pas B04.
2. Il annonce 12 matrices de traçabilité, mais sa liste n’en énumère que 10.
3. Les métadonnées du fichier maître renvoient encore à la mission/PR #38, tandis que la présente revue concerne la PR #40.
4. §02 présente quatre espaces canoniques et énumère aussi deux interfaces Super Admin et trois portails. Cette taxonomie doit être clarifiée sans décision inventée.
5. La matrice des permissions §14.7 et les permissions de §38 restent à réconcilier.
6. B06 (parcours métier, circuits, modules, pôles, espaces et matrices) n’est pas certifié par le présent audit.
7. Aucun contre-audit indépendant par un expert métier et un architecte logiciel n’est établi par les preuves examinées.

## État de la PR et de la CI

La PR #40 est ouverte et non fusionnée. Le dernier HEAD observé avant publication de cette révision était `ef3c229cfb86d62f9657ef896c4eeb7b0bd225e3`. L’état CI doit être vérifié à nouveau sur le HEAD après publication de ce rapport ; aucun statut antérieur ne vaut preuve pour le nouveau commit.

## Travail restant

- Examiner les 926 sections rôle × section encore NOT TESTED.
- Arbitrer la route R13 §16 avec la source métier compétente, puis corriger et revérifier la source retenue.
- Fournir et exécuter le script B04 avec ses preuves reproductibles par contrôle.
- Réconcilier la couverture et la nomenclature des permissions.
- Clarifier le nombre de matrices exigées et la taxonomie des espaces/interfaces/portails.
- Réaliser et documenter B06 et les deux contre-audits indépendants.
- Vérifier tous les contrôles CI sur le nouveau HEAD avant toute décision de clôture.

## Verdict

**NO GO — certification à 100 % non acquise.** B05 reste incomplet (154 PASS, 1 FAIL, 925 NOT TESTED au niveau contenu). B04 est NOT TESTED sur le fond malgré 4 380 PASS inscrits. B06, les arbitrages documentaires et les contre-audits restent ouverts. La PR #40 demeure non fusionnée.

Aucun code applicatif, aucune base Supabase, aucun déploiement Vercel et aucune couleur Horizon n’ont été modifiés.
