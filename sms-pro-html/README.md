# SMS PRO — Plateforme de gestion scolaire (prototype HTML)

Interface SaaS complète de démonstration pour **SMS PRO**, alignée sur le document maître du 20 décembre 2026.

## Fichiers

| Fichier | Description |
|---------|-------------|
| `login.html` | Page de connexion |
| `index.html` | Tableau de bord principal |
| `students.html` | Liste & gestion des élèves |
| `admissions.html` | Pipeline admissions & inscriptions |
| `classes.html` | Classes, niveaux, emplois du temps |
| `staff.html` | Personnel & RH |
| `finance.html` | Facturation, encaissements, graphiques |
| `communication.html` | Messages & canaux |
| `modules.html` | Catalogue des 9 pôles fonctionnels |
| `settings.html` | Paramètres établissement & modules |

## Fonctionnalités UI

- Sidebar latérale unifiée + navigation multi-pages
- Mode clair / sombre (persisté)
- Design responsive (mobile + desktop)
- Graphiques Chart.js (dashboard, finance)
- Style moderne type Horizon UI (Tailwind CSS + Inter + Lucide)
- Interface entièrement en français
- Données de démonstration (École Démonstration)

## Démarrage

Ouvrir `login.html` ou `index.html` dans un navigateur moderne.  
Aucun serveur ni build requis (CDN uniquement).

## Référence métier (document maître)

- 4 espaces : Super Admin, Groupe scolaire, Établissement, Portails
- 27 rôles uniques (1 + 7 + 19)
- 56 modules / 244 sous-modules (catalogue à importer du référentiel canonique)
- 9 pôles : Gouvernance, Pédagogie, Vie scolaire, Finance, Services & Logistique, Communication, RH, Massar & Documents, Paramètres

**Important** : ce prototype n’invente aucun module manquant. Les libellés détaillés doivent provenir du catalogue officiel du projet.

## Environnement

Démonstration uniquement. Ne pas utiliser en production sans configuration validée.
