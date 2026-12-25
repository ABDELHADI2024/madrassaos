## CIRC-01 — — Création et ouverture d’une école — Création et ouverture d’une école

- **Objectif** : passer d’un prospect à une école ouverte en interne, puis séparément aux familles, sans jamais donner d’accès prématuré.
- **Déclencheur** : conversion d’un prospect ou création directe par le Super Admin (INT2).
- **Acteurs** : Super Admin (création, modules, couverture), Owner (prise en charge), puis direction/administration nommées par l’Owner.
- **Étapes** : 1) Prospect → accord signé et facture/acompte selon le contrat (INT1). 2) Fiche école créée « en préparation » (identité, code stable) sans aucun droit. 3) Owner désigné et activé (direct ou email) ; prise en charge confirmée. 4) Modules activés dans la couverture (lots commerciaux ≠ modules fonctionnels). 5) Contrôles internes : identité, Owner habilité, couverture, modules cohérents. 6) Ouverture interne décidée séparément. 7) Ouverture aux portails seulement après liens familiaux vérifiés et portails activés.
- **Décideurs** : ouverture interne = Super Admin sur contrôles ; ouverture familles = politique plateforme + contrôles. **Suppléant** : autre opérateur habilité plateforme.
- **Statuts** : Préparation → Prête → Ouverte en interne → Portails ouverts ; Complément demandé → corrigé ; Abandonnée archivage motivé.
- **Notifications** : Owner à la désignation, aux compléments et à chaque ouverture ; familles seulement aux remises d’accès.
- **Variantes** : petite école (Owner unique qui prend en charge et organise), groupe (couverture vérifiée école par école, rattachement ensuite).
- **Tests** : double clic sans doublon d’école ; code mans permission refusée ; portail fermé tant que les liens ne sont pas vérifiés.

```diagram
Prospect converti ou école créée en préparation | Super Admin INT2
→
Owner désigné et pris en charge confirmée | Super Admin → Owner
→
Modules activés dans la couverture | Super Admin
→
Contrôles internes vérifiés | Super Admin + Owner
→
Ouverture interne | Super Admin
→
Ouverture aux familles après liens vérifiés | Super Admin/Owner
```

