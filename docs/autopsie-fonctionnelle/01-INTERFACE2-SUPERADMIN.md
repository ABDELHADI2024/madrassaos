# Autopsie — Interface 2 Super Admin (démo)

## 1. Nom et URL
Interface 2 — `/platform/schools` (site : https://madrassaos.vercel.app/platform/schools)

## 2. Objectif
Gestion des écoles par le Super Admin SaaS : création d'établissement (brouillon),
activation des modules M01–M14, activation/suspension, groupes scolaires,
invitations propriétaire, et (SMS-FONCTIONNEL-001) déblocage démo + création
directe de comptes sur l'École Démonstration.

## 3. Wireframe ASCII (fidèle, observé navigateur)
```
┌ Sidebar ──────────────┬──────────────────────────────────────────────┐
│ MadrassaOS Horizon    │ [FR|AR|EN] Super Admin MadrassaOS [Déconnexion]│
│ Rechercher une page   │ Interface 2                                  │
│ Général               │ Gestion des écoles et activation des modules │
│  Interface 1 — SaaS   │ ┌ Nouvel Établissement (brouillon) ────────┐ │
│  Interface 2 (actif)  │ │ Nom* [École Horizon] Code* [ecole-horizon]│ │
│ Votre espace scolaire │ │ Ville [Casablanca] Email [contact@…]      │ │
└───────────────────────┴ │ [Créer l'établissement]                   │ │
                          │ ┌ Établissements & Activations (N) ─────┐ │
                          │ │ [Rechercher école, code, ville][Filtrer]│
                          │ │ Carte école : nom (code) · Ville · Statut│
                          │ │ [Groupe▾][Lier] [Vérifier & activer]     │ │
                          │ │ [104 modules M01..M14 checkboxes]        │ │
                          │ │ [Enregistrer modules M01–M14]            │ │
                          │ │ (démo) Ouverture + comptes directs       │ │
                          │ │ (actif) Invitation propriétaire          │ │
                          │ └─────────────────────────────────────────┘ │
                          │ [Précédent] Page x/y [Suivant]            │
                          └──────────────────────────────────────────────┘
```

## 4. Capture réelle
`screenshots/FONCTIONNEL-director-dashboard.png` (espace école) et captures
SMS-INT2-C03/F01/FINAL (INT2) dans `reports/SMS-INT2-001/screenshots/` (local).

## 5. Éléments affichés
Titre, compteurs, recherche + filtre statut (Tous/Brouillon/Essai/Actif/Suspendu/Archivé),
cartes école (nom commercial, code, ville, statut FR), 14 interrupteurs modules,
pagination réelle (Précédent/Suivant). Menu : Interface 1 / Interface 2, recherche de page.

## 6. Formulaires et champs
Création école (nom*, code*, ville, email) · Groupe (select + Lier) ·
Modules (14 checkboxes) · Invitation propriétaire (prénom*, nom*, email*, si actif/essai) ·
**Démo uniquement** : approbation ouverture (bouton) ; création compte
(prénom*, nom*, email*, téléphone, rôle* [11 rôles], mot de passe initial* ≥8).

## 7. Boutons et actions (résultats réels SMS-INT2-002-A + FONCTIONNEL-001)
| Bouton | Action réelle | Résultat |
|---|---|---|
| Créer l'établissement | RPC `saas_create_school` | ✅ `?saved=school`, reste INT2 ; code invalide/doublon → erreurs FR ciblées |
| Filtrer | GET schoolQuery/schoolStatus | ✅ (1)/(0) selon requête |
| Lier | `saas_assign_school_group` | Testé structurellement ; aucun groupe en DEV (0 groupe) |
| Enregistrer modules | RPC `saas_update_school_modules` | ✅ `?saved=modules` après accord validé ; avant : `VALIDATED_AGREEMENT_REQUIRED` → FR |
| Vérifier & activer | RPC `saas_transition_school_status` + trigger plan | ✅ `?saved=activated` (trial) après FONC-004 ; erreurs → FR |
| Suspendre | `togglePlatformSchoolStatus` | ⚠ absent si statut `trial` (visible seulement si `active`) |
| Approuver l'ouverture (démo) | RPC `saas_demo_approve_opening` | ✅ `?saved=demo-opening-approved` |
| Créer le compte (démo) | Auth admin + RPC provisioning | ✅ `?saved=demo-user-created` ×11 rôles |
| Préparer/Envoyer/Révoquer invitation | flux invitation existant | inchangé (non utilisé pour la démo) |

## 8. États
Vide : « Aucun établissement ne correspond à ces critères. » ✅ ·
Erreur : messages FR en tête (`role="alert"`) ✅ · Chargement : submit serveur natif.

## 9. Données transmises aux autres espaces
École créée → rôles système seedés (11 `school_roles`) ; ouverture approuvée →
activation possible ; comptes directs → memberships consommées par
`/auth/continue` et l'app-shell école (director/finance testés en réel).

## 10. Anomalies / manquants (INT2)
- Suspendre non proposé en statut `trial`.
- Aucune surface « prérequis d'activation » (accord/abonnement/ouverture) : parcours
  découvert par erreurs successives — guidage à ajouter (voir registre).
- Création directe de comptes : limitée à l'école démo par design (durcissement différé).

## 11. Verdict
**FONCTIONNEL pour la recette démo** après FONC-001→004. Production : non (voir registre).
