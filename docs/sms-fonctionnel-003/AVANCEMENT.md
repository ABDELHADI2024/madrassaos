# Avancement consolidé — programme SF003 (mis à jour à chaque lot)

Base de calcul : tâches des prompts `prompts/SF003-Lxx.md`. Terminé = implémenté **et** prouvé (test vert + recette ou base). Pourcentages = tâches terminées / tâches du lot, sans estimation.

| Lot | Objectif | État | Preuves | Blocages |
|---|---|---|---|---|
| L01 Réconciliation | Matrice 244 + audit | **100 %** | `audit/` (db56078) | — |
| L02 Protection/continuit é | Tag, miroir, sauvegarde, restauration, matrice migrations | **~85 %** | Tag+miroir vérifiés, sauvegarde 138 tables, restauration isolée snapshot (87 tables) | Restauration complète 138 tables (dump natif impossible ici), environnements dédiés reportés |
| L03 Anomalies | Rôles, menus, landing groupe | **100 % du périmètre corrigé** | PR #13 fusionnée, recette prod verte | Compte parent à l'inscription → L12 ; flux e-mail invitation non rejoué (boîte requise) |
| L04 Catalogue/modules | Registre 325 + activation persistante | **~70 %** | PR #14+#15+#19 ; page Catalogue ; bascules persistées prouvées | Dépendances inter-fonctionnalités au-delà des interrupteurs ; 81 cibles sans page (lots métier) |
| L05 Rôles/droits | Groupes de contenus, refus, cumul, individuel, profils | **~65 %** | Migration+L05/L05-cumul fusionnés ; 19 profils école + 7 groupe en base démo ; preuves navigateur+base | Aperçu avant publication, dashboards dédiés par profil, UI profils groupe complets |
| L06 Circuits | Définitions versionnées + exécution | **~45 %** | 20 définitions seedées, instances exécutées (Absences complet), notifications log | Exécution chaînée des 19 autres circuits dans leurs métiers ; délais/suppléance effectifs |
| L07 Groupe | 11 menus, consolidation | **~30 %** | /group + policies, KPI prouvés | Menus domaine (admissions/finance/pédagogie groupe) |
| L08 Établissement admin | 16 pôles | **~50 %** | Pages existantes recettées (001), gouvernance branchée | Pôles sans page propre + profils services |
| L09 Pédagogie/surveillance | Circuits 3/4/8/9/10 | **~55 %** | Notes/devoirs/assiduité prouvés bout en bout | Bulletins PDF parent, discipline avancée |
| L10 Finance/RH/services | Circuits 11-19 | **~55 %** | Facture→encaissement→parent, dépense approuvée | Santé restreinte, transport/cantine avancés |
| L11 Enseignant | 14 menus | **~70 %** | Portails prouvés (devoirs, notes, messages) | Cours/ressources, agenda, documents |
| L12 Parent | 19 menus | **~65 %** | Suivi enfant prouvé | Bulletins, transport/cantine/santé, compte parent auto |
| L13 Élève | 19 menus | **~60 %** | Rendu, notes, EDT, demandes prouvés | Ressources, bibliothèque, pièces jointes rendues |
| L14 Communication | Centre commun | **~60 %** | Messagerie prouvée, notifications log | Push/Email/SMS réels, destinataires dynamiques |
| L15 Mobile | Expo par rôle | **~20 %** | App existante, builds CI | Recette mobile réelle par rôle |
| L16 Recette multi-écoles | 3 organisations + groupe | **0 %** | — | Dépend L07-L15 |
| L17 Super Admin final | INT1/INT2 complètes | **~60 %** | INT1/INT2 testées, prospect créé, activation démo | Fiche école complète, création école bout-en-bout |
| L18 Sécurité finale | MFA, Security/Privacy réelles, restauration complète | **~10 %** | RLS partout, restaurations partielles, backups | Dump natif, MFA UI, pages simulées |

## Par bloc
- **Bloc A (L04-L06)** : fondations en place et prouvées (catalogue, groupes, refus, individuel, cumul session, circuits exécutables) ; interfaces de configuration avancées et exécution complète des circuits restent à construire.
- **Blocs B/C** : contenus existants recettés + socle dynamique neuf ; les entrées cibles sans page (ressources, agenda, santé…) restent à développer dans leurs lots.
- **Blocs D/E** : non démarrés.

## Règles de comptage
Implémenté ≠ testé ≠ validé : une tâche n'est comptée terminée qu'avec preuve (test vert, ligne en base relue, ou capture de recette). Les pages simulées (Security/Privacy) sont comptées **non terminées** jusqu'à leur raccordement (L18).
