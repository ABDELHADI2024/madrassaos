# 02 — Matrice des espaces (LOT 02)

| Espace | Routes principales | Rôles | État constaté (main, prod) | Verdict |
|--------|-------------------|-------|----------------------------|---------|
| Super Admin SaaS — INT1 | /platform | super_admin | atterrissage /platform (0 liens) | PARTIAL |
| Super Admin SaaS — INT2 | /platform/schools | super_admin | atterrissage /platform (0 liens) | PARTIAL |
| Groupe scolaire | /group | group_* | atterrissage /group (7 liens) | PARTIAL |
| Établissement | /school/* | 19 rôles école | — | PARTIAL |
| Portail enseignant | /portal/teacher | teacher | atterrissage /portal/teacher (10 liens) | PARTIAL |
| Portail parent | /portal/parent | parent | atterrissage /portal/parent (5 liens) | PARTIAL |
| Portail élève | /portal/student | student | atterrissage /portal/student (3 liens) | PARTIAL |

## Détail par espace
### Super Admin (2 interfaces)
- INT1 : KPIs réels, prospects/accords/abonnements/factures/groupes/support/audit présents en sections d'une page unique ; actions serveur réelles (20 actions dans 'platform/actions.ts').
- INT2 : liste + filtres + création brouillon + modules + invitations ; **fiche établissement absente sur main** (développée sur branche PR #30, non mergée).
- Navigation croisée INT1↔INT2 : **absente sur main** (0 lien détecté en Chromium audit ; ajoutée sur PR #30).

### Groupe scolaire (7 rôles)
- Pages : dashboard + 5 vues (admissions, finance, pédagogie, RH, communication) + policies — **identiques pour les 7 rôles** à l'atterrissage (7 liens chacun dans l'audit Chromium) : différenciation par permissions serveur (groupe de contenus) plutôt que par menus distincts.
- Consolidation : export CSV agrégé (sans PII) présent sur le dashboard ; indicateurs par établissement limités.

### Établissement (19 rôles)
- 60+ routes '/school/*' ; menus par rôle très variables (owner 64 liens, director 60, rôles émergents 3–10) — voir fiches individuelles.
- Gouvernance configurable présente en routes ('/school/governance/*' 12 routes) mais 'school_feature_settings' quasi vide (1 ligne) : l'activation fine par fonctionnalité n'est pas semée.

### Portails
- Enseignant : 7 routes ('/portal/teacher/*') ; Parent : dashboard + bulletins/cantine/transport ; Élève : dashboard + library/timetable. Données limitées aux rattachements vérifiés (parent→enfant lié visible en session M01-BIS antérieure ; audit en lecture seule ne crée/rejoint rien).

## Isolation (structure vérifiée)
RLS 143/143 tables, policies 475 ; memberships par école ; groupes séparés ('group_memberships') ; tests croisés runtime : voir 11-/14- (partiels).
