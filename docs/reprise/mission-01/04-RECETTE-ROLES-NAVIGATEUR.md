# Mission 01 — Recette rôles navigateur

**Statut global : BLOCKED.** Aucune variable `NEXT_PUBLIC_SUPABASE_*` locale et aucun compte de recette accessible en M01 ; la recette navigateur authentifiée (M01-G) n'a donc pas pu être exécutée. Aucun résultat inventé.

| Rôle | Login | Redirection | Dashboard | Permissions | Isolation | Verdict |
|---|---|---|---|---|---|---|
| Super Admin | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED |
| Responsable groupe | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED |
| Propriétaire | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED |
| Directeur | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED |
| Comptable | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED |
| Enseignant | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED |
| Parent | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED |
| Élève | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED |

Prérequis de déblocage : `.env.local` avec URL+clé publishable DEV (publique, déjà dans les workflows CI) pour le démarrage anonyme, **et** comptes de recette (mots de passe transmis par canal privé du propriétaire, jamais en conversation/commit) ou session Supabase CLI locale. Le build web PASS et les tests unitaires auth/rbac verts ne remplacent pas cette recette.
