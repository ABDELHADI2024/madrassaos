# SMS PRO — Point d'entrée maître (25 décembre 2026)
Ce dossier est un index de reprise, non une certification. GitHub est le référentiel officiel; vérifier les HEAD et les preuves avant toute modification.

## Concept et architecture
SMS PRO (MadrassaOS) est un SaaS multi-établissements de gestion scolaire. Super Admin INT1 /platform : activité commerciale SaaS; INT2 /platform/schools : création, activation, suspension et support des écoles. Groupe : gouvernance et consolidation des établissements autorisés. Établissement : opérations scolaires. Portails enseignant, parent et élève : données et actions dans leur périmètre. Une personne peut cumuler des rôles; permissions et périmètres contrôlent les actions. Connexion unique et redirection automatique vers l'espace autorisé.
Référentiel : 27 rôles (1 plateforme, 7 groupe, 19 établissement), 9 pôles, 56 modules, 244 sous-modules, 20 circuits métier. Ne pas confondre les 14 interrupteurs M01–M14 avec le catalogue.

## Sources à lire dans l'ordre
1. [AGENTS.md](../AGENTS.md) — règles impératives, sécurité, GitHub First.
2. [PROJECT-STATUS.md](../PROJECT-STATUS.md) — état historique à actualiser.
3. [README.md](../README.md) — architecture et commandes historiques.
4. [Matrice des 27 rôles](../docs/arch-027/02-MATRICE-27-ROLES.md) et [inventaire des routes](../docs/arch-027/03-INVENTAIRE-PAGES-ET-ROUTES.md) — preuves historiques Next.js, pas certification HTML.
5. [PR 46 : certification blueprint](https://github.com/ABDELHADI2024/madrassaos/pull/46) — rapport, matrice B04/B05/B06, décisions ouvertes, sources du catalogue et circuits à retrouver dans les documents cités.
6. [PR 51 : HTML V01.2](https://github.com/ABDELHADI2024/madrassaos/pull/51) — sources sms-pro-html/v01.2, archive et tests.
7. [PR 52 : intégration DEV01–DEV14](https://github.com/ABDELHADI2024/madrassaos/pull/52) — code, migrations et tests; [audit live](https://github.com/ABDELHADI2024/madrassaos/pull/52#issuecomment-8064082272).
8. Explorer packages/types, packages/domain, apps/web, apps/mobile, supabase/migrations, sms-pro-html, reports et scripts. Identifier les sources exactes du design, wireframes, fiches et circuits; ne pas les inventer.

## État vérifié le 25 décembre
PR 51 HEAD 3e6333d15b8c312d395ad03ca8587bede577a17e; PR 52 HEAD e04bb898368a2a60457f2255542dae97f735696b (brouillon). Toutes deux ouvertes et mergeables lors du contrôle; trois workflows CI réussis chacune; previews Vercel Ready. Rapports PR : 371 tests applicatifs, 729 couples rôle/page simulés; pas une preuve de recette réelle.
Supabase HTML kvncfhvalheiyahyrlzd : 27 profils, 27 rôles, 1 affectation plateforme, 7 groupe, 19 école, 3 écoles. RLS activée sur les tables publiques recensées; efficacité non certifiée. Deux schémas HTML et Next.js distincts : ne pas appliquer aveuglément les migrations Next.js à la base HTML. Audit sécurité dans PR 52.
Verdict NO GO production tant que les preuves manquent.

## Mission de livraison
- Inventorier chaque page, bouton, script, dépendance et table. Classer FONCTIONNEL / SIMULÉ / PARTIEL / ABSENT / BLOQUÉ avec preuves.
- Harmoniser les schémas par mapping explicite, migrations réversibles et tests de non-régression.
- Remplacer les simulations par des opérations réelles sécurisées.
- Recette progressive sur données fictives : Super Admin → Groupe → Owner → Direction → Admissions → Pédagogie → Enseignants → Parents et Élèves; inclure finance, RH, services, communication, documents et autres circuits canoniques. Tester refus et isolation inter-écoles, cumul de rôles, délégations.
- Certifier 27 connexions, 244 sous-modules et 20 circuits avec preuves navigateur, API et SQL. Aucun PASS sans exécution.
- Intégrer les PR après validation et déployer sur le projet Vercel cible confirmé. Ne pas utiliser une ancienne version par défaut.
- Aucun secret dans GitHub, aucune donnée réelle dans la recette, aucun service Supabase payant supplémentaire. Préserver les données et travaux existants.
- Publier les corrections, preuves, SHA et blocages dans GitHub; ne pas dépendre d'un PC local ni d'une conversation ChatGPT.

## Limites de cet index
Les fiches détaillées des 244 sous-modules, 20 circuits, wireframes et décisions doivent être consolidées depuis leurs sources canoniques. Cet index ne les remplace pas. Les états datés doivent être revérifiés à chaque reprise.
