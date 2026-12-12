# 08 — Procédure de retour arrière (rollback)

## Niveaux
1. **Applicatif (préféré)** : redéployer le tag stable précédent (`stable-2026-12-12-main-b407f63` ou suivant) sur Vercel — promotion du déploiement précédent ou nouveau déploiement depuis le tag. Aucune donnée touchée. Durée : quelques minutes.
2. **Migration incompatible détectée avant application** : ne pas appliquer ; corriger par une nouvelle migration datée (jamais modifier un fichier déjà appliqué — le SHA de la ligne `schema_migrations` fait foi, matrice 05).
3. **Migration déjà appliquée mais réversible** : écrire la migration inverse (contract) testée sur données jetables, la faire relire, l'appliquer comme une mise à jour normale (procédure 07). Ne jamais supprimer de colonnes/tables en urgence.
4. **Données corrompues** : restauration depuis la sauvegarde la plus récente (03) **dans un environnement isolé d'abord** (04), comparaison des écarts, puis seulement décision de bascule avec fenêtre de maintenance annoncée — en acceptant la perte des écritures postérieures à la sauvegarde (RPO documenté à chaque sauvegarde). **Jamais de restauration aveugle par-dessus la base en service.**

## Décision et autorité
Le retour applicatif peut être déclenché par l'opérateur de recette ; toute restauration de données exige une validation explicite du propriétaire du produit (risque de perte d'écritures).

## Après rollback
Rapport d'incident (cause, preuves, captures), matrice 05 mise à jour (la migration incriminée marquée), tag stable suivant seulement après recette verte.
