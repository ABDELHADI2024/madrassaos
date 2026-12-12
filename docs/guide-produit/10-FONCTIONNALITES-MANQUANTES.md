# Fonctionnalités manquantes, simulées, bloquées ou reportées

## Simulées (affichées mais pas réelles) — report officiel à la phase finale
- **Sécurité** (`/school/governance/security`) : alertes, rétentions, droits des personnes — données de démonstration, étiquetées à l'écran. Aucune table de support.
- **Confidentialité** (`/school/governance/privacy`) : classifications, consentements, suppressions — idem, étiqueté.
- **Gouvernance (racine)** : registre de fonctions en état local (démonstration du renommage C01).

## Manquantes (le produit ne les a pas encore)
- Interface MFA (code reçu par l'écran, mais aucune UI de saisie du second facteur).
- Espace Groupe dans le menu de gauche et atterrissage automatique des comptes groupe après connexion.
- Rôles `communication` et `hr` en base (existent seulement comme filtres de menu).
- Création de compte parent depuis le dossier d'admission (le responsable est créé, pas son compte de connexion).
- Notifications temps réel vers les parents.

## Bloquées / anormales résiduelles
- Route `/auth/owner-invitation` : corrigée (redirection localhost) — le flux complet par e-mail reste à rejouer avec une boîte de recette.
- Page Rôles & Permissions : affiche « Aucun rôle défini » pour l'école démo alors que les rôles existent en base (requête scopée à revoir).
- Menu école plus large que les droits de plusieurs rôles (l'écran montre des sections que les permissions refusent ensuite).
- Erreurs métier parfois génériques (`error=1`) sur certains formulaires.

## Volontairement reportées
- Durcissement avancé de sécurité (phase finale du projet).
- Raccordement réel Security/Privacy (phase finale, décision du propriétaire).
- SMS-FONCTIONNEL-002 (non lancée).
