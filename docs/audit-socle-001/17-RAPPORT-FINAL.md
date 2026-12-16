# 17 — Rapport final au propriétaire (SMS-SOCLE-AUDIT-001)

Audit en lecture seule du socle MadrassaOS (code de `main`, base Supabase DEV, interface en production). Aucune modification n'a été faite pendant cet audit, hors les documents présents. Les chiffres ci-dessous viennent de mesures réelles (inventaires de code, requêtes en lecture seule, 27 connexions navigateur), pas d'estimations.

## Réponses aux 15 questions

1. **Le socle fonctionnel est-il entièrement défini ?** Non. Le catalogue existe (244 sous-modules, 9 pôles, 56 modules, 20 circuits) mais il est incomplet à deux endroits : 61 sous-modules sont encore écrits « non implémenté » avec des descriptions sommaires, et les tables visées par la plupart des sous-modules ne sont pas précisées (« à préciser par sous-module » dans la majorité des lignes). Deux découpages coexistent (15 missions demandées vs 16 lots du plan directeur) sans arbitrage écrit.
2. **Les quatre espaces sont-ils complets ?** Non. Super Admin (2 interfaces en une page chacune), Groupe (pages « vue groupe » communes aux 7 rôles), Établissement (le plus fourni), Portails (enseignant/parent/élève présents mais minces : 1 à 5 liens visibles à l'atterrissage hors enseignant). La fiche établissement et la navigation INT1↔INT2 existent en PR #30, pas encore en production.
3. **Les deux interfaces Super Admin sont-elles opérationnelles ?** Partiellement. INT1 (commercial) et INT2 (écoles) fonctionnent avec de vraies actions serveur (créations, accords, abonnements, factures, invitations, groupes, support) — prouvé en sessions précédentes. Il manque sur la production actuelle : la navigation explicite entre les deux interfaces, la fiche école dédiée, un écran « Clients » unifié et l'écran Paramètres (développé en PR #30, visibilité de recette perturbée par les limites d'authentification).
4. **Les 27 rôles existent-ils réellement ?** Oui — 27 comptes de recette existent et se connectent tous (27/27 en production, atterrissages corrects par rôle).
5. **Que trouve chaque rôle après sa connexion ?** Un tableau de bord adapté : le propriétaire voit 64 liens, le directeur 60, les rôles spécialisés de 1 à 27 selon leur périmètre. Le détail par rôle est dans les 27 fiches individuelles.
6. **Que manque-t-il à chaque rôle ?** En résumé : les rôles récents (RH, communication, transport, cantine, bibliothèque, infirmerie : 2 permissions fines chacun) et les portails (enseignant/parent/élève) ont des environnements minces ; les 7 rôles groupe partagent les mêmes menus ; aucun rôle n'a été exercé au-delà de la connexion pendant cet audit.
7. **Que manque-t-il à chaque espace ?** Super Admin : navigation + fiche + paramètres (en PR). Groupe : différenciation par rôle et indicateurs par école. Établissement : activation fine par fonctionnalité (quasi vide en base), permissions fines des rôles émergents. Portails : profondeur métier (devoirs, bulletins, justificatifs) non prouvée bout-en-bout.
8. **Que manque-t-il à chaque page ?** Voir les 92 fiches : beaucoup de pages sont des listes/formulaires réels mais sans la validation métier complète (états d'erreur, confirmations, exports) ; 61 pages/fonctionnalités du catalogue n'existent pas du tout.
9. **Combien de sous-modules sont réellement opérationnels ?** Sur 244 : **24** sont « implémentés non testés » au catalogue, **159** sont des interfaces sans preuve d'usage complet, **61** sont absents. Aucun sous-module ne peut être déclaré « opérationnel » sur la seule signature de l'audit : les connexions (27) et quelques moteurs (modules, mandats, facturation SaaS — testés en session M01-BIS sur branche) sont prouvés, le reste est **NOT TESTED** ou **PARTIAL**.
10. **Quels circuits fonctionnent réellement ?** 20 circuits sont définis en base ; seuls 3 ont des exécutions réelles (absences, discipline, facturation). Aucun n'a été rejoué de bout en bout pendant cet audit (lecture seule).
11. **Quels problèmes de sécurité subsistent ?** Un point P1 : la vérification en deux étapes (MFA) n'est pas appliquée sur la production actuelle pour les rôles sensibles — le correctif existe en PR #29 (non mergée). Le reste du socle est sain : 143/143 tables en RLS, 475 policies, gardes serveur, isolation par école/groupe. Un bucket public (« school-assets ») mérite une justification.
12. **Quelles fonctionnalités ne sont pas testées ?** Presque toutes les écritures métier (audit en lecture seule) : admissions de bout en bout, notes→bulletins, emplois du temps générés, bibliothèque, cantine, transport, santé, RH/congés, exports Massar, et l'ensemble du mobile sur appareil.
13. **Quelles décisions métier restent à prendre ?** (a) Merger ou non les PR #29 (MFA) et #30 (Super Admin) ; (b) arbitrer 15 missions vs 16 lots ; (c) définir le périmètre exact de l'écran « Clients » ; (d) règles d'ensemencement d'une école neuve (rôles/propriétaire) ; (e) politique d'enrôlement MFA des comptes de démonstration ; (f) contenu des buckets publics.
14. **Que reste-t-il à développer ?** Le plan complet est dans 16-PLAN-CORRECTIONS-M01-M15.md : ~61 sous-modules à créer, 159 à compléter/tester, les mandats (UI faite en PR #30), la fiche école (faite en PR #30), le mobile par écrans, et la campagne d'exercice des circuits.
15. **Le projet est-il réellement clé en main ?** Non, pas encore — voir verdicts.

## Couverture (avec dénominateurs)
- **Documentaire** : 244/244 sous-modules recensés ; tables précisées au catalogue : voir 06- (majorité « à préciser »).
- **Code** : routes du catalogue présentes dans main : voir 06- ; 92 routes livrées au total.
- **Supabase** : 143 tables (RLS 143/143), 475 policies, 140 migrations enregistrées vs 164 fichiers sur main.
- **Interfaces** : connexions réussies **27/27** en production ; menus observés : de 0 lien (Super Admin, navigation par boutons) à 64 liens (propriétaire).
- **Tests** : connexions 27/27 ; circuits validés bout-en-bout **0/20** pendant cet audit ; suites unitaires du dépôt vertes sur les branches récentes (102 tests web sur PR #30) — ce qui prouve la non-régression technique, pas la conformité métier.

## Verdicts

**VERDICT SOCLE DOCUMENTAIRE : INCOMPLET.**
Le référentiel est riche et largement convergent (catalogue normatif, circuits, interfaces), mais il reste des zones non spécifiées (tables par sous-module, écran Clients, paramètres), deux découpages en missions concurrents, et des statuts catalogue (61 absents, 159 « interface uniquement ») qui décrivent un produit à terminer plutôt qu'un socle clos.

**VERDICT PRODUIT : NO GO CLÉ EN MAIN.**
Preuves : 61/244 sous-modules absents du code de production ; 159/244 sans validation métier démontrée ; 0/20 circuits exercés de bout en bout en audit ; MFA des rôles sensibles non appliquée sur main (PR #29 en attente) ; fiche école et navigation Super Admin absentes de la production (PR #30 en attente) ; mobile sans écrans métier dédiés et non testé sur appareil. Le socle technique (authentification, RLS, moteurs modules/facturation/mandats, 27 rôles connectables) est réel et sain — ce qui manque est la complétude fonctionnelle prouvée, mission par mission (voir 16-).
