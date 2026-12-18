# SMS-BLUEPRINT-CERTIFICATION-023 — Audit en cours

**État :** audit documentaire intermédiaire, non certificat  
**Dépôt :** `ABDELHADI2024/madrassaos`  
**PR de travail :** #40 — `docs/sms-blueprint-certification-022` vers `main`  
**SHA de tête observé avant ce rapport :** `fcf7318c05d769163413e2a0431453119ca6903f`  
**Fichier maître contrôlé :** `docs/MADRASSAOS-MASTER-BLUEPRINT.md`  
**SHA du blob maître contrôlé :** `39e434ce4d377ddfa1c48211cc87ccfbc3744077`  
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

## Anomalies B05 relevées directement

Les contrôles demandent des contenus spécifiques et un wireframe mobile (§05, sections 23–25). Les constats suivants sont des échecs de contenu, même si les titres correspondants existent :

| ID provisoire | Rôle | Section | Constat |
|---|---|---:|---|
| B05-R03-S23 à S30 | R03 Directeur du groupe | 23–30 | Huit sections du dashboard (résumé, wireframes desktop/mobile, KPI, graphiques, tableaux, calendrier, alertes) sont remplacées par « Même/Identique au propriétaire », sans contenu propre renseigné |
| B05-Rxx-S25 | 26 autres rôles | 25 | Le wireframe mobile utilise un gabarit générique (« KPI 1 (métier) », « Action rapide principale », « Liste prioritaire du rôle ») au lieu d’un wireframe métier spécifique |

Les 26 autres fiches concernées par le dernier constat sont R01–R02 et R04–R27. Le constat touche donc 27/27 sections 25, dont une par référence croisée plutôt que par gabarit.

**Décompte conservateur des contrôles de contenu B05 :**
- 34 paires rôle × section en FAIL identifiées : R03 sections 23–30 (8 constats), plus les sections 25 des 26 autres rôles.
- 1 046 paires rôle × section restent NOT TESTED pour la qualité du contenu.
- Les 1 080 titres présents sont un contrôle structurel séparé et ne remplacent pas les contrôles de contenu.
- Ces identifiants sont provisoires ; avant consolidation, vérifier qu’ils ne doublonnent pas un registre canonique.

## Incohérences du rapport 022 confirmées

Le rapport 022, dans le contenu actuellement présent à la branche contrôlée, se contredit :

1. Sa section Q05 affirme « 4 257 PASS et 0 FAIL ».
2. Sa section B04 affirme « 4 257 PASS, 123 FAIL », soit 4 380 contrôles au total.
3. La table des chantiers marque B04 « 0 FAIL / CLOS », alors que B04 et le verdict final maintiennent 123 FAIL.
4. Le rapport parle de 12 matrices de traçabilité, mais n’en énumère que 10 dans la même phrase.
5. Le fichier maître commence par des métadonnées qui le rattachent à `docs/sms-blueprint-001` / PR #38, tandis qu’il est lu sur la branche de la PR #40. Ce décalage de métadonnées est à clarifier, sans présumer que le contenu est identique à celui de PR #38.
6. La définition « quatre espaces » coexiste dans §02 avec des lignes distinctes pour Super Admin Interface 1, Interface 2, Groupe, Établissement et trois portails. La taxonomie exacte (espaces versus interfaces/portails) doit être réconciliée à partir des décisions canoniques, sans la décider ici.

Le chiffre de 52 FAIL donné dans un résumé externe n’est pas confirmé par le rapport 022. Le rapport lui-même présente 123 FAIL dans son registre narratif. Le registre 35.7 du fichier maître doit être recalculé avant de certifier l’un ou l’autre nombre. À ce stade, **123 est une affirmation du rapport, pas un recalcul indépendant du registre source**.

## Prochain travail

1. Contrôler tout le contenu des 1 080 paires rôle × section, par micro-lots, en priorité les 29 échecs déjà relevés.
2. Relever les références précises, permissions, menus, pages, périmètres, responsabilités, circuits, notifications et scénarios de recette de chaque rôle.
3. Recalculer le registre 35.7 à partir de ses lignes sources et réconcilier les verdicts du rapport 022.
4. Vérifier dans la source canonique si 10 ou 12 matrices sont requises et identifier les deux autres si elles sont effectivement spécifiées.
5. Résoudre par preuve ou maintenir explicitement ouverts les arbitrages fondateur. Ne pas inventer de choix métier.
6. Obtenir les contre-audits externes réellement requis. Une relecture par l’auteur du présent rapport ne constitue pas un contre-audit indépendant.
7. Ne pas déclarer GO, certification à 100 % ou PR fusionnable avant clôture de toutes les conditions obligatoires et vérification des contrôles CI sur le SHA exact.

## Verdict

**NO GO — certification à 100 % non acquise.**

Le contrôle confirme la présence structurelle de 27 × 40 titres, mais relève des contenus génériques ou remplacés par des renvois dans les wireframes mobiles et le dashboard du rôle R03. La qualité de 1 051 des 1 080 sections reste NOT TESTED. Les totaux B04, les matrices de traçabilité, les contre-audits et l’état complet de la CI restent à prouver.

Aucun arbitrage métier n’a été pris. Aucun code applicatif, Supabase, Vercel ou palette Horizon n’a été modifié.


## Contrôle complémentaire des responsabilités

La règle canonique §01.16 du fichier maître stipule : « Le propriétaire attribue des responsabilités de base et supplémentaires à chaque utilisateur ». En revanche, les fiches des rôles R11–R18 et R22–R25 indiquent en section 10 « Configuration par le directeur ». Ces 12 paires rôle × section sont donc consignées en FAIL (IDs B05-R11-S10, B05-R12-S10, B05-R13-S10, B05-R14-S10, B05-R15-S10, B05-R16-S10, B05-R17-S10, B05-R18-S10, B05-R22-S10, B05-R23-S10, B05-R24-S10, B05-R25-S10). Le rapport ne remplace pas le directeur par le propriétaire sans distinction : il documente le conflit contre la règle canonique, qui doit être corrigé dans les fiches et revérifié.

La matrice CSV a été mise à jour après ce constat : 46 paires rôle × section FAIL recensées (34 constats §§23–30 ci-dessus, plus ces 12 conflits), 1 034 paires NOT TESTED pour la qualité du contenu, et 1 080 titres structurellement présents. La séparation structure/contenu reste explicite. Fichier : `docs/lot-05/B05-MATRICE-AUDIT-ROLES-023.csv`.


### Révision du décompte B05
Une vérification plus large de R03 a trouvé des références au propriétaire aussi en sections 26–30. La matrice et les décomptes précédents ont été corrigés : 46 FAIL documentaires recensés au total (34 dans les sections 23–30 et wireframes mobiles, 12 conflits de configuration des responsabilités), 1 034 contenus NOT TESTED. Le total structurel reste 1 080/1 080 titres présents. Cette révision remplace le décompte intermédiaire 41/1 039 de la première version du rapport.
