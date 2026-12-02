# Tour 11 — Axe 09 : documents privés, autorisations de téléchargement, MIME types

Date : 2026-12-02
Environnement : Supabase **sms-pro-dev** (jnqxiggbzpbrbuydvlwf). SOURCE non touchée. Aucune donnée réelle.

## Verdict : PASS

## Travaux réalisés

### Migration A — Durcissement stockage (20261202214806 sms_storage_hardening_tour11)
1. **MIME types + limites de taille** sur les buckets auparavant sans restriction :
   - `logos` : images png/jpeg/webp uniquement, 2 Mo
   - `school-assets` : images png/jpeg/webp uniquement, 5 Mo
   - (`school-documents` et `massar-imports` étaient déjà contraints)
2. **Faille P1 corrigée** : suppression de la policy permissive `Auth Update school-assets` sur `storage.objects` — tout utilisateur authentifié pouvait modifier (réécrire) les objets de `school-assets` et `logos` de n'importe quelle école. Le garde existant `v3_legacy_assets_update_guard` (owner / platform admin) reste seul en vigueur.
3. **Lecture des documents privés alignée sur le RLS métier** : remplacement de `v3_school_docs_read` (tout membre voyait TOUT) par `v4_school_docs_read` :
   - rôles école (owner/director/pedagogic_director/school_admin/staff/teacher)
   - famille d'un élève pour les documents `owner_entity_type = 'student'`
   - parties d'un justificatif d'absence (`submitted_by` / réviseurs)
   - bénéficiaires d'une autorisation explicite de téléchargement
4. **Table `school_document_grants`** : autorisations de téléchargement par utilisateur et par fichier (bucket, chemin, bénéficiaire, accordé par, motif, expiration), RLS réservée à la direction.
5. **Policy DELETE** sur `school-documents` : direction uniquement.

### Migration B — Correctif grants (20261202214954 sms_doc_grants_select_policy_tour11)
- Policy SELECT sur `school_document_grants` pour le bénéficiaire / accordeur / direction : sans elle, la sous-requête de la policy de lecture échouait silencieusement sous RLS.

## Preuves d'exécution (2026-12-02, DEV, transaction rollback — aucun résidu)

10/10 PASS :

| Test | Résultat | Détail |
|---|---|---|
| T1 MIME/limites buckets | PASS | logos images/2Mo, assets images/5Mo |
| T2 lecture doc école par personnel | PASS | seen=1 |
| T3 utilisateur étranger refusé | PASS | seen=0 |
| T4 parent lit doc de son élève | PASS | seen=1 |
| T5 parent lit doc autorisé (grant) | PASS | seen=1 |
| T5b étranger refusé sur doc privé | PASS | seen=0 |
| T6a teacher ne voit pas les grants | PASS | seen=0 |
| T6b owner lit les grants | PASS | seen=1 |
| T7 étranger ne peut pas modifier logos | PASS | updated_rows=0 |
| T8 policy DELETE direction uniquement | PASS | présente |

Note : le test de suppression directe SQL sur storage.objects est bloqué par Supabase (`protect_delete`) — la policy DELETE est vérifiée au catalogue et s'applique via l'API Storage.

## Découvertes
- Le rôle `staff` n'existe pas dans `school_roles` en DEV (codes réels : director, finance, owner, parent, pedagogic_director, school_admin, student, teacher). Les policies qui référencent 'staff' sont donc inopérantes pour ce rôle tant qu'il n'est pas semé — à consolider lors du travail sur les permissions (axe 06).

## Blocages (inchangés)
- BUG-011/012/014/015, migrations pnpm manquantes, PDF, UX : Vibe desktop app requis.

## Propreté de l'environnement
- Recette en transaction rollback : aucune donnée persistée.
- 2 migrations ajoutées à DEV : `20261202214806`, `20261202214954`.

## Commit du rapport
Publié avec les fichiers ci-dessus sur main (commit tour 11).
