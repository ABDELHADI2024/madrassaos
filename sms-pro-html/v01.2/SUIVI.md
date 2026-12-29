# SMS PRO · version 01 · 23 décembre 2026

Extraire le ZIP dans un dossier neuf et double-cliquer sur DEMARRER.cmd. Garder la console ouverte. Si Node.js manque, le fichier de connexion s’ouvre directement et la continuité de session dépend du navigateur. Internet requis.

| Étape | État | Prochain contrôle |
|---|---|---|
|00 Version de travail | V01 | Conserver le ZIP précédent pour revenir en arrière |
|01 Connexion | Routage simulé | Vérifier dans Edge la session unique et la déconnexion |
|02 Commercial | Ouvert | Examiner les pages une par une |
|03 Établissements | 29 modules câblés | Activer un module, recharger et contrôler son journal |
|04 Owner | Compte DEMO1 confirmé | Ouvrir la session existante sans réinitialiser son mot de passe |
|05 Délégations | Enregistrement prévu | Vérifier les droits effectifs et la révocation avant clôture |

## Parcours de reprise
Super Admin → Établissements → DEMO1 → Gérer les modules. Après une modification, vérifier le résultat dans Audit et sécurité. Se déconnecter puis ouvrir le compte Owner. Vérifier le nom DEMO1 et la liste Modules actifs. Restaurer ensuite la sélection initiale si nécessaire.

Les modules affichés ne bloquent pas encore les opérations métier correspondantes. Le catalogue complet de 56 modules reste à intégrer. Aucun changement de données effectué pendant la préparation de cette version. Les rapports historiques ne valident pas cette version.

## V01.1
Les chemins imbriqués utilisent les mêmes règles en local et sur Vercel. Pour tester, démarrer le serveur puis lancer node tests/routes.cjs depuis SMS-PRO. Les affectations sont simulées. Les connexions Supabase et le déploiement restent à vérifier.

## V01.2
La connexion privilégie la destination demandée si elle correspond à un rôle actif. Sinon la priorité habituelle reste applicable. Exécuter node tests/permissions.cjs pour les simulations. Les tests ne valident pas les permissions métier en base.
