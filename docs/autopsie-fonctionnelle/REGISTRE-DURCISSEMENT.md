# Registre de durcissement — SMS-FONCTIONNEL-001

Éléments volontairement simplifiés pour la recette démo DEV uniquement.
**À ne pas déployer en production en l'état.** Aucun n'est actif hors de
l'école `ecole-demonstration` (garde SQL `DEMO_SCHOOL_ONLY`).

| # | Élément simplifié (démo) | Risque si généralisé | Durcissement requis avant PROD |
|---|---|---|---|
| D1 | `saas_demo_approve_opening` : approbation d'ouverture par le Super Admin, sans workflow école | Contournement du contrôle d'ouverture | UI MFA + workflow `school_opening_*` complet (soumission école, décision, snapshot) |
| D2 | `createPlatformDemoUser` : création de comptes avec mot de passe initial choisi par le Super Admin, sans invitation email | Usurpation / comptes non consentis | Invitation email par défaut ; création directe réservée + MFA + audit renforcé + expiration du mot de passe initial |
| D3 | Gardes RPC `saas_create_school`/`saas_assign_school_group` sans AAL2 (INT2-012) | Session AAL1 compromise = actions plateforme | Implémenter le challenge MFA (TOTP) dans l'app puis réactiver `is_aal2_verified()` partout |
| D4 | Mot de passe de recette partagé entre les 11 comptes démo | Réutilisation en PROD | Mots de passe distincts par compte, rotation, vault |
| D5 | Migrations appliquées via API Management (registre alimenté manuellement) | Traçabilité affaiblie | Régulariser `supabase migration list` (remote-only manquants en local) puis pipeline `db push` contrôlé |
| D6 | Activation « un clic » INT2 sans surface des prérequis | Erreurs découvrables seulement à l'essai | Assistant d'activation (accord → abonnement → ouverture → activation) avec checklist temps réel |

Protections **conservées** pendant la recette : authentification réelle (aucun
contournement), `is_platform_admin()` sur toutes les écritures plateforme,
RLS inchangée, isolation par membership/école, audits atomiques dans les RPC,
aucun accès `anon`/`PUBLIC` sur les nouvelles RPC, MFA non désactivé.
