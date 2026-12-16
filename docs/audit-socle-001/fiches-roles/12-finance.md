# Fiche rôle 12/27 — finance (Responsable financier)

## A. Identité
- Identifiant technique : `finance` · Nom métier : Responsable financier · Espace : Établissement · Pôle(x) principal(aux) : FIN
- Niveau hiérarchique : École · Supérieur fonctionnel : director/owner · Périmètre : École affectée

## B. Connexion (audit Chromium production, lecture seule)
- Compte : `demo.finance@recette.local` · État : connecté · Atterrissage : `/school/finance`
- MFA : rôle sensible — garde AAL2 absente sur main (PR #29 non mergée) ; sur main, atterrissage direct sans challenge constaté en M01
- Session : contexte isolé navigateur ; déconnexion par bouton présent sur les pages (non exercée en audit lecture seule au-delà de la navigation).

## C. Tableau de bord
- H1 observé : « Pilotage financier » · Liens visibles à l'atterrissage : 15 · Erreurs console : 0
- Contenu détail : voir inventaire des liens ci-dessous (navigation réelle observée en production).

## D. Navigation observée (production)
- `/school/workspace` — Espace de gestion
- `/school/dashboard` — Tableau de bord
- `/school/finance/cash` — Caisse
- `/school/finance/expenses` — Dépenses & Achats
- `/school/finance/payments` — Encaissements
- `/school/finance/invoices` — Facturation
- `/school/finance` — Paiement scolaire
- `/school/finance/fees` — Tarifs & Frais
- `/school/dashboard?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Tableau de bord métier
- `/school/finance/fees?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Tarifs & Bourses
- `/school/finance/invoices?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Factures & Avoirs
- `/school/finance/payments?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Paiements
- `/school/finance/cash?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Caisse
- `/school/finance/expenses?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Dépenses
- `/school/finance/accounting?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Rapprochement & Export

## E. Responsabilités de base
- Sous-modules du catalogue citant ce rôle : 0 ()
- Permissions fines en base (école démo) : 5 · Groupes de contenus : 3
- Verdict par responsabilité : voir matrice 06- (statuts catalogue V4). Aucune écriture effectuée pendant cet audit.

## F. Responsabilités supplémentaires
- Mécanisme : 'role_feature_groups' (groupes par rôle) + 'memberships.individual_permissions/denied_permissions' + UI gouvernance ('/school/governance/*').
- État : infrastructure présente ; activation par fonctionnalité ('school_feature_settings') quasi vide (1 ligne) — l'attribution fine par le propriétaire n'est pas semée.
- Verdict : PARTIAL.

## G. Permissions
Consultation/création/modification/suppression/validation : définies par 'role_permissions' (voir 08-) et RLS ; tests d'interdiction runtime : voir 11- (owner/director vers /platform refusés sur sessions précédentes ; audit lecture seule n'exerce aucune écriture).

## H. Interactions
Circuits impliquant ce rôle : voir 10-MATRICE-20-CIRCUITS.md (définitions présentes ; instances réelles limitées).

## I. Verdict du rôle
- Connexion + atterrissage : PASS
- Fonctionnalités métier détaillées : **NOT TESTED** (audit lecture seule) — ne pas assimiler l'atterrissage à un rôle opérationnel complet.
