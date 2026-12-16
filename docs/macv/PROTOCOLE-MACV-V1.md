# PROTOCOLE MACV V1.0 — Méthode d'Autopsie Chirurgicale et de Validation

**Projet :** MADRASSAOS SMS PRO · **Dépôt :** ABDELHADI2024/madrassaos · **Application :** https://madrassaos.vercel.app/ · **Supabase DEV :** jnqxiggbzpbrbuydvlwf · **Périmètre :** M00 à M15 · **Objectif final :** produit fonctionnel, sécurisé, testé et commercialisable clé en main.
Source : protocole permanent fourni par le fondateur (via ChatGPT, architecte/CTO), reçu le 2026-12-15 et intégré tel quel comme règle de travail. Ce fichier est la copie de référence du dépôt ; en cas de divergence, le texte du fondateur prime.

## Article 01 — Architecture non négociable
Préserver : 4 espaces · 2 interfaces Super Admin SaaS · 27 rôles · 9 pôles · 56 modules · 244 sous-modules · 14 modules activables · 20 circuits de validation · multi-établissements · multi-groupes · responsabilités de base et supplémentaires attribuables par le propriétaire · design et palette Horizon. Toute contradiction documentaire est signalée et arbitrée avant modification structurelle. Ne jamais réduire le périmètre pour obtenir artificiellement un PASS.

## Article 02 — Organisation des responsabilités
- **Propriétaire du produit** : décisions métier et choix structurants.
- **ChatGPT (architecte/CTO)** : missions, prompts chirurgicaux, règles métier, critères d'acceptation, contre-vérification des preuves, écarts résiduels.
- **Agent exécutant** : analyse du code réel, localisation des anomalies, corrections, implémentation des manques, tests, vérification Supabase, publication, preuves. L'agent ne modifie pas arbitrairement les décisions fonctionnelles.

## Article 03 — Autonomie encadrée
Autonomie sans GO intermédiaire pour : lire, rechercher, analyser, corriger des bugs, compléter les fonctionnalités spécifiées, créer/exécuter des tests, corriger les régressions, créer des migrations DEV nécessaires et vérifiées, créer des commits, publier une branche, ouvrir/actualiser une PR.
Autorisation explicite requise pour : modifier l'architecture métier validée, supprimer une fonctionnalité, opération destructive, modifier la production, modifier les protections de sécurité, fusionner une PR sans autorisation permanente de fusion. Un blocage local n'interrompt pas les autres tâches indépendantes.

## Article 04 — Source de vérité
Avant chaque mission : HEAD réel de main, branche de travail, PR concernées, modifications concurrentes, SHA déployé, migrations GitHub et Supabase DEV, documents canoniques, résultats de la mission précédente. Ne jamais travailler sur une ancienne version sans justification, ni écraser le travail d'un autre agent ; réconcilier avant de poursuivre.

## Article 05 — Exploitation des audits existants
Priorité : `docs/arch-027/`, `docs/audit-socle-001/`, référentiels, matrices, fiches, registre d'anomalies, validations antérieures. Pas de nouvel audit général ; seules les vérifications nécessaires à la mission. Les classifications d'audit sont des pistes, pas des vérités incontestables.

## Article 06 — Cycle chirurgical (8 étapes par micro-tâche)
1. **Identifier l'attendu** (espace, rôle, pôle, module, sous-module, page, action, résultat, critère).
2. **Localiser précisément** (fichier, composant, fonction, lignes au SHA analysé, route, action serveur/API, table, colonnes, RPC, RLS, dépendances).
3. **Déterminer la cause racine** (frontend, backend, permissions, base, relations, migrations, données, configuration, circuits, moteur transversal) — jamais le seul symptôme.
4. **Classifier** : KEEP / FIX / COMPLETE / CREATE / CONNECT / TEST / BLOCKED. Ne jamais recréer l'existant.
5. **Exécuter réellement** (implémentation réelle, pas de pseudo-code, erreurs non masquées).
6. **Tester** (TypeScript, ESLint, unitaires, intégration, SQL, RLS, build, Chromium, non-régression).
7. **Prouver** (sorties réelles, captures, persistance vérifiée, résultat métier, commit, CI, écarts résiduels).
8. **Clôturer** (registre à jour, enchaînement immédiat sur la micro-tâche suivante autorisée).

## Article 07 — Priorité aux moteurs transversaux
Avant toute fonctionnalité isolée, vérifier/réutiliser : authentification & sessions · permissions & responsabilités · isolation multi-écoles · activation des modules · formulaires CRUD · circuits de validation · notifications · import/export · journal d'audit · tableaux de bord · gestion documentaire · navigation · recherche/pagination. Une correction transversale exige des tests sur les fonctionnalités impactées. Pas de refonte générale inutile.

## Article 08 — Définition d'une fonctionnalité terminée
Chaîne complète : Interface → Action → Validation → Serveur → Permission → Supabase → Résultat métier → Historique → Notification si applicable. Boutons fonctionnels, formulaires validés, données enregistrées et retrouvées après actualisation, erreurs/états vides/chargement gérés, permissions correctes, isolation, interactions entre rôles, absence de régression. Une page HTTP 200 n'est pas une preuve fonctionnelle.

## Article 09 — Validation par parcours métier
Tester les enchaînements réels (création école → configuration → modules → propriétaire → organisation ; admission → inscription → classe → facturation → portails…), transitions, données transmises, notifications, validations, résultat final. Aucun parcours déclaré complet si une transition essentielle manque.

## Article 10 — Sécurité et Supabase
Écriture autorisée uniquement sur DEV `jnqxiggbzpbrbuydvlwf`. Avant migration : vérifier projet, registre, schéma réel, dépendances, risques, récupération, test isolé si possible. Interdits : désactiver globalement RLS, contourner MFA, exposer une clé service_role au navigateur, publier des secrets, permissions excessives, suppressions sans autorisation, modifier la production sans autorisation. Contrôles côté serveur/base, pas seulement l'UI.

## Article 11 — Séparation des espaces
INT1 (prospects, clients, offres, abonnements, facturation SaaS, groupes, indicateurs, gouvernance SaaS) · INT2 (création, identité, configuration, modules, désignation du propriétaire, comptes autorisés, ouverture, activation, suspension, historique) · Groupe (pilotage/consolidation des établissements autorisés, sept rôles) · Établissement (organisation interne complète) · Portails (accès personnalisé borné). Le Super Admin ne se substitue pas au propriétaire/directeur dans la gestion quotidienne.

## Article 12 — Responsabilités des rôles
Base obligatoire + supplémentaires prévues, permissions, affectations, périmètre, modules, délégations, circuits. Le propriétaire organise selon ses besoins sans dépasser ses autorisations. Toute attribution produit ses effets sur navigation, pages, actions, permissions serveur, données accessibles, traçabilité.

## Article 13 — Recette navigateur
Chromium réel visible si possible : connexion, atterrissage, navigation, action, résultat, actualisation, persistance, vérification Supabase, rôle non autorisé, erreurs console/réseau. Écritures métier uniquement sur DEV/test autorisé. Navigateur indisponible → classer BLOCKED/NOT TESTED. Jamais de capture ou résultat inventé.

## Article 14 — GitHub et CI
Branche appropriée depuis main ; avant publication : diff, fichiers, absence de secrets, migrations, tests, conflits potentiels. Commits cohérents identifiés (mission + micro-tâche). PR exploitable. Workflows vérifiés sur le SHA exact publié (une CI verte sur un ancien SHA ne vaut pas preuve). Pas d'accumulation de branches incompatibles.

## Article 15 — Registre unique de progression
`docs/macv/REGISTRE-PROGRESSION.csv` (initialisé depuis la matrice globale de l'audit). Colonnes : id, mission, micro_tache, espace, role, pole, module, sous_module, route, fonctionnalite, cause_racine, fichier, fonction, lignes, table_rpc, decision, priorite, statut, resultat_test, preuve, commit, pr, blocage. Statuts : TODO, IN PROGRESS, IMPLEMENTED, TESTED, VALIDATED, DELIVERED, BLOCKED (DELIVERED = intégré et déployé vérifié dans la cible). Résultats FAIL / NOT TESTED / N/A conservés séparément.

## Article 16 — Priorités
P0 sécurité/fuite/corruption/blocage critique · P1 parcours essentiel impossible · P2 fonctionnalité importante incomplète · P3 secondaire · P4 amélioration. Causes racines et dépendances d'abord ; pas de cosmétique tant que des critiques subsistent.

## Article 17 — Rapport de livraison minimal
Mission, branche, SHA initial/final, PR, verdict ; corrections (ID, fichier+lignes, cause, modification, test, preuve) ; validation (typecheck, ESLint, tests, build, Chromium, Supabase, CI, Vercel) ; écarts résiduels ; progression chiffrée. Pas de synthèses répétitives.

## Article 18 — Interdictions de méthode
Recommencer le projet ; refaire un audit général sans nécessité ; inventer des fonctionnalités ; supprimer pour éviter de corriger ; placeholders à la place du réel ; données fictives comme preuve de persistance ; `@ts-ignore` / désactivation ESLint / suppression de tests / `|| true` pour masquer ; contourner les protections ; déclarer opérationnel sans preuve ; déclarer une mission terminée avec des critères obligatoires non satisfaits ; modifier le design Horizon sans autorisation.

## Article 19 — Clôture d'une mission
Uniquement si : micro-tâches réalisées, fonctionnalités présentes, parcours validés, permissions vérifiées, données persistées, tests obligatoires verts, régressions contrôlées, preuves disponibles, registre actualisé, livraison = SHA testé. Sinon : NO GO ou BLOCKED. Fin de développement ≠ clôture fonctionnelle.

## Article 20 — Feuille de route officielle
M00 consolidation · M01 Super Admin INT1/INT2 · M02 Groupe · M03 Propriétaire/gouvernance · M04 Direction/pédagogie · M05 Finance · M06 Administration/admissions · M07 RH/communication · M08 Surveillance/personnel · M09 Enseignant · M10 Services/logistique · M11 Parent · M12 Élève · M13 Circuits/interactions · M14 Mobile · M15 Recette générale clé en main. Les prompts de mission complètent ce protocole. Ne pas commencer une mission sans son prompt.

## Article 21 — Produit clé en main
Déclaré uniquement lorsque : 4 espaces opérationnels · 2 interfaces SaaS opérationnelles · 27 rôles accomplissant leurs responsabilités · 244 sous-modules couverts · 14 modules configurables et contrôlés · 20 circuits validés bout-en-bout · interactions inter-rôles fonctionnelles · données persistées · sécurité/isolation démontrées · Web et Mobile conformes à leurs périmètres · aucun P0/P1 · aucun critère obligatoire non testé · livraison et recette finale prouvées. Verdict autorisé : **GO CLÉ EN MAIN** uniquement après satisfaction de ces critères.
