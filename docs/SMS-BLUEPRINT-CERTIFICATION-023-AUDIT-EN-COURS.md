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

## B05 — Résultats du contrôle et corrections appliquées

La matrice de contrôle contient 1 080 lignes uniques : 27 rôles × 40 sections. Le contrôle structurel confirme que les 40 titres sont présents dans chacune des fiches.

Les 46 constats initiaux ciblés ont été corrigés dans le fichier maître, puis vérifiés dans le contenu publié :

| Groupe de constats | Nombre | Correction vérifiée |
|---|---:|---|
| R03, sections 23–30 | 8 | Les résumés, KPI, graphiques, tableaux, calendrier, alertes et wireframes sont renseignés pour le directeur du groupe avec son périmètre de lecture seule. |
| Wireframes mobiles des 26 autres rôles | 26 | Gabarits remplacés par des wireframes mobiles alimentés par les KPI, actions et listes déjà définis dans les fiches correspondantes. |
| Responsabilités supplémentaires, sections 10 de R11–R18 et R22–R25 | 12 | Formulation alignée sur la règle canonique §01.16 : attribution par le propriétaire de l’établissement. |

**État de la matrice après correction :** 1 080 titres structurels PASS ; parmi les contrôles de contenu, 46 PASS revérifiés, 1 034 NOT TESTED, 0 FAIL sur les 46 contrôles corrigés. Les 1 034 autres sections ne sont pas certifiées.

**Preuves de version :**
- Commit de correction du fichier maître : `bf719375b05b62e9d5dd1e9e8697b32ea28d6f82`.
- Blob du fichier maître publié : `31f3987f48e858522f70a595ee95658d60b6b1ac`.
- SHA-256 recalculé sur le checkout du blob GitHub publié : `b8cdb25fc431ea2c7c2906038036d1a4f5ae681994a9a64f33cb036f3a933e8e`. Le hash préliminaire calculé avant relecture du blob distant a été écarté.
- Validations documentaires exécutées : 27 fiches détectées ; 40 sections chacune ; 27 wireframes mobiles présents et distincts ; aucun gabarit « KPI 1 (métier) / Action rapide principale / Liste prioritaire du rôle » restant ; aucun renvoi « Identique/Même que le propriétaire » restant en R03 §§23–30 ; 12 formulations §10 vérifiées ; `git diff --check` PASS.
- Matrice : `docs/lot-05/B05-MATRICE-AUDIT-ROLES-023.csv`, 1 080 lignes de données, 46 lignes PASS corrigées, 1 034 NOT TESTED.

Ces contrôles documentaires ne remplacent pas une revue métier complète des 1 080 sections.

### Point ouvert de traçabilité des permissions B05

Le §38 de chacune des 27 fiches a été comparé mécaniquement au tableau d’actions §14.7. Cette comparaison ne permet pas encore de conclure à une erreur d’autorisation, car §14.7 ne couvre que les actions de ses écrans et §38 peut inclure des permissions plus larges ou des jokers. Elle révèle néanmoins un point à examiner avant PASS : 17 fiches utilisent une notation regroupée telle que `school.classes.read/write`, tandis que les codes de §14.7 sont énumérés action par action. Après expansion mécanique des suffixes slash, seuls 87 des 288 jetons de permission de §38 correspondaient textuellement aux codes de la matrice §14.7 ; les autres nécessitent une réconciliation de couverture, de portée ou de nomenclature. Ce résultat est classé **NOT TESTED / traçabilité à réconcilier**, pas FAIL automatique. Aucun code n’a été renommé par supposition.

## B04 — Recalcul indépendant du registre source

Le registre 35.7 du fichier maître a été recalculé directement, en comptant ses lignes de données entre le titre 35.7 et la section 36 :

- 4 380 lignes de contrôle ;
- 146 identifiants d’écran distincts ;
- 30 identifiants de contrôle distincts ;
- verdicts enregistrés dans la colonne du registre : 4 380 PASS, 0 FAIL.

La section 37.3 du même fichier déclare également 4 380 contrôles PASS et 0 FAIL applicables. Le rapport 022, lui, annonce 4 257 PASS et 123 FAIL dans son résumé B04/final : cette affirmation ne correspond pas au registre 35.7 publié. Le chiffre 123 FAIL n’est donc pas soutenu par les lignes du registre source.

La colonne de preuve de §35.7 contient toutefois des formulations génériques telles que « contrôle C01 vérifié par script » et « Script reproductible §35.7 ». Aucun script de certification B04 correspondant n’a été trouvé dans les fichiers suivis du dépôt lors de cette vérification. Les lignes déclarent PASS, mais le script, les sorties d’exécution et les éléments probants par contrôle ne sont pas fournis. **Verdict indépendant B04 : NOT TESTED sur le fond.** Les 4 380 PASS sont des valeurs enregistrées, pas des réussites reproduites ou certifiées par cet audit.

### Autres incohérences documentaires confirmées

1. Le rapport 022 affirme dans Q05 « 4 257 PASS et 0 FAIL », mais son B04 et son verdict final disent « 4 257 PASS, 123 FAIL ».
2. La table des chantiers du rapport 022 marque B04 « 0 FAIL / CLOS », en contradiction avec son propre verdict final.
3. Le rapport 022 parle de 12 matrices de traçabilité, mais n’en énumère que 10 dans cette liste.
4. Les métadonnées du fichier maître le rattachent à `docs/sms-blueprint-001` / PR #38, alors qu’il est contrôlé ici à la branche de la PR #40. Le décalage de métadonnées reste à clarifier.
5. §02 décrit quatre espaces canoniques tout en énumérant séparément deux interfaces Super Admin et trois portails. La taxonomie exacte espaces/interfaces/portails reste à réconcilier sans décision inventée.

## Travail restant

1. Examiner le contenu métier et les références des 1 034 paires rôle × section encore NOT TESTED.
2. Produire ou retrouver le script B04, le rendre vérifiable, l’exécuter sur le fichier maître et joindre les preuves spécifiques. Le registre actuellement publié inscrit 4 380 PASS, mais son fond n’est pas vérifié. Corriger le rapport 022 : ses 123 FAIL contredisent les lignes source.
3. Vérifier dans la source canonique si 10 ou 12 matrices sont exigées ; la liste du rapport en énumère 10.
4. Réconcilier la taxonomie « quatre espaces » avec les lignes séparées de §02 (interfaces Super Admin et portails), sans inventer de décision métier.
5. Réaliser B06 : parcours métier, circuits, modules, pôles, espaces et matrices complètes.
6. Obtenir les contre-audits réellement indépendants requis. Aucun expert externe n’est déclaré comme ayant validé ce travail.
7. Maintenir le verdict NO GO tant qu’une condition obligatoire demeure ouverte. Ne pas fusionner la PR #40 sur la base de ce rapport intermédiaire.

## Verdict

**NO GO — certification à 100 % non acquise.**

Les 46 corrections ciblées de B05 sont publiées et vérifiées. Le contrôle de contenu de 1 034 autres paires rôle × section reste NOT TESTED. B04 reste à recalculer ; B06 et les contre-audits indépendants restent ouverts ; des incohérences du rapport 022 sur les nombres de FAIL et de matrices subsistent. La CI du SHA courant doit être vérifiée à la fin de la mission.

Aucun arbitrage métier n’a été pris. Aucun code applicatif, Supabase, Vercel ou palette Horizon n’a été modifié.

## Contrôle complémentaire des responsabilités — clôturé

La règle canonique §01.16 stipule : « Le propriétaire attribue des responsabilités de base et supplémentaires à chaque utilisateur ». Les fiches R11–R18 et R22–R25 indiquaient « Configuration par le directeur » en section 10. Cette contradiction a été corrigée dans le fichier maître au commit `bf719375b05b62e9d5dd1e9e8697b32ea28d6f82`; la formulation des 12 fiches indique maintenant que ces responsabilités sont configurées et attribuées par le propriétaire conformément à §01.16, sans élévation automatique de privilèges.

La matrice retient les IDs stables B05-R11-S10, B05-R12-S10, B05-R13-S10, B05-R14-S10, B05-R15-S10, B05-R16-S10, B05-R17-S10, B05-R18-S10, B05-R22-S10, B05-R23-S10, B05-R24-S10 et B05-R25-S10. Ils sont clos PASS après vérification du contenu publié.

## Révision d'audit

Le décompte 41 FAIL / 1 039 NOT TESTED était un état intermédiaire et a été remplacé après la revue complète des sections R03 §§23–30. Puis les 46 constats ciblés ont été corrigés. État actuel de cette matrice : **46 PASS, 1 034 NOT TESTED, 0 FAIL parmi les 46 contrôles corrigés**. B05 demeure incomplet, et ce rapport ne vaut pas certification à 100 %.



La règle canonique §01.16 du fichier maître stipule : « Le propriétaire attribue des responsabilités de base et supplémentaires à chaque utilisateur ». En revanche, les fiches des rôles R11–R18 et R22–R25 indiquent en section 10 « Configuration par le directeur ». Ces 12 paires rôle × section sont donc consignées en FAIL (IDs B05-R11-S10, B05-R12-S10, B05-R13-S10, B05-R14-S10, B05-R15-S10, B05-R16-S10, B05-R17-S10, B05-R18-S10, B05-R22-S10, B05-R23-S10, B05-R24-S10, B05-R25-S10). Le rapport ne remplace pas le directeur par le propriétaire sans distinction : il documente le conflit contre la règle canonique, qui doit être corrigé dans les fiches et revérifié.

La matrice CSV a été mise à jour après ce constat : 46 paires rôle × section FAIL recensées (34 constats §§23–30 ci-dessus, plus ces 12 conflits), 1 034 paires NOT TESTED pour la qualité du contenu, et 1 080 titres structurellement présents. La séparation structure/contenu reste explicite. Fichier : `docs/lot-05/B05-MATRICE-AUDIT-ROLES-023.csv`.


### Révision du décompte B05
Une vérification plus large de R03 a trouvé des références au propriétaire aussi en sections 26–30. La matrice et les décomptes précédents ont été corrigés : 46 FAIL documentaires recensés au total (34 dans les sections 23–30 et wireframes mobiles, 12 conflits de configuration des responsabilités), 1 034 contenus NOT TESTED. Le total structurel reste 1 080/1 080 titres présents. Cette révision remplace le décompte intermédiaire 41/1 039 de la première version du rapport.
