# M01-01 — Architecture cible Super Admin SaaS

Sources validées (par priorité) : décision fondateur `docs/sms-fonctionnel-003/00-REFERENTIEL-MAITRE.md` + `01-INTERFACES.md` (catalogue cible INT1 9 entrées / INT2 9 entrées) ; `docs/guide-produit/02-SUPER-ADMIN-INTERFACE-1.md` et `03-SUPER-ADMIN-INTERFACE-2.md` (comportements observés) ; `docs/autopsie-fonctionnelle/01-INTERFACE2-SUPERADMIN.md` ; catalogue normatif `packages/types/src/catalog.ts` (M01–M14) ; corps de règles `AGENTS.md` (séparation SaaS/scolaire, MFA rôles sensibles, DEV uniquement).
Absents du dépôt (recherchés, non trouvés) : `MADRASSAOS_MASTER_REFERENCE.md`, `MadrassaOS-specification-ouverture-etablissement.md`, rapports REF-005/REF-006 en tant que fichiers distincts — leurs contenus sont repris par le référentiel maître et le guide-produit ci-dessus.

## Cible fonctionnelle
- **INT1 `/platform` — Console plateforme (commercial)** : tableau de bord KPIs réels, prospects, clients, catalogue commercial M01–M14, abonnements, accords, facturation SaaS, groupes, support, audit, paramètres.
- **INT2 `/platform/schools` — Établissements** : liste (4 états distincts), création brouillon, fiche établissement (6 onglets), modules M01–M14, invitation propriétaire, ouverture (revue versionnée), suspension/réactivation, historique/audit.
- **Sécurité** : gardes serveur sur chaque action (`requirePlatformAdmin` + RPC), RLS par membership, MFA AAL2 pour décisions d'ouverture (RPC `school_opening_*` exigent `is_aal2_verified()`), démo réservée à `code='ecole-demonstration'` (RPC `DEMO_SCHOOL_ONLY`).
- **Parcours autonome** : création brouillon → invitation propriétaire → préparation école → soumission V1 → examen (complément V2 possible) → approbation+activation atomique → ouverture familles séparée (`school_opening_enable_families`).
- **Mode assisté** : mandats d'assistance en base (`delegations` + `school_opening_actor_can`) — périmètre/accord propriétaire/révocation/expiration au niveau RPC ; UI agent dédiée **absente** (à développer, voir 04-).
