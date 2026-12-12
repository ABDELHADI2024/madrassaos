# Rôles fantômes — analyse (non supprimés)

| Code | Où il existe | Pourquoi il est fantôme | Risque | Décision recommandée |
|---|---|---|---|---|
| `communication` | Clé de filtrage menu `app-shell.tsx:86-90` | Aucune ligne `school_roles`, aucun compte ne peut le porter | Menu Communication jamais visible par un vrai rôle | Créer le rôle DB + permissions, ou brancher sur permissions réelles |
| `hr` | `app-shell.tsx:91-95` | Idem | Menu RH jamais visible | Idem |
| `platform` | Code de session synthétique | Pas un rôle école ; accès via `platform_admins`/profil super_admin | Confusion avec les rôles école dans les rapports | Documenter (fait) ; renommer en interne si refonte |
| `unknown` | Session sans affectation | État d'erreur, pas un rôle | Écran « Aucune affectation active » | Conserver comme état |

Aucun de ces codes n'a été supprimé : leur analyse est livrée ici conformément à la mission.
