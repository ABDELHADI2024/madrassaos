## CIRC-02 — — Admission — Admission

- **Objectif** : transformer une candidature en élève inscrit, sans doublon, avec décision traçée et frais déclenchés seulement après accord.
- **Déclencheur** : dépôt de candidature (formulaire école ou accueil secrétariat).
- **Acteurs** : famille candidate, secrétaire (R14), responsable admissions (R15), directeur (R10, décision), finance (R12), direction pédagogique (affectation).
- **Étapes** : 1) Enregistrement avec référence unique ; recherche de doublons. 2) Contrôle des pièces ; compléments nommés datés. 3) Rendez-vous/test si configurés. 4) Transmission du dossier complet au directeur. 5) Décision : acceptation (place atomique), refus motivé, liste d’attente ordonnée. 6) Inscription en classe, responsables légaux reconnus, fratries rapprochées. 7) Frais transmis à la finance ; accès Parent/Élève créés après liens vérifiés.
- **Statuts** : Déposée → À compléter → Complète → Décidée (admise/refusée/attente) → Inscrite ; Refusée close sans scolarité ni facture définitive.
- **Notifications** : famille à chaque étape ; finance et classe après inscription seulement.
- **Variantes** : petite école (Owner/directeur cumulant instruction et décision en deux étapes tracées) ; groupe (chaque école décide seule).

```diagram
Dépôt et recherche de doublons | Famille/R14/R15
→
Contrôle des pièces et compléments | R15
→
Dossier complet transmis | R15 → R10
→
Décision (place atomique, motif, attente) | R10
→
Inscription, frais et accès vérifiés | R15 → R12/R26/R27
```

