# M01-03 — Conformité INT2 `/platform/schools` (Gestion des établissements)

## INT2-01 Liste des établissements
- Trouvé : recherche + filtre par statut (draft/trial/active/suspended/archived) + pagination ; par carte : statut, groupe, cases M01–M14, boutons Lier / Vérifier & activer / Enregistrer modules / Préparer invitation. **Ajouté en M01 : lien « Fiche établissement → » par carte.**
- 4 états distincts (établissement / invitation / ouverture / abonnement) : la carte n'affiche que le statut école + invitations ; ouverture/abonnement visibles sur la fiche (en-tête 4 états). **PARTIEL → complété par la fiche.**
- Verdict : **CONFORME (liste) / PARTIEL (4 états sur la carte)**.

## INT2-02 Création d'établissement (brouillon)
- Trouvé initialement : formulaire Nom, Code (slug), Ville, Email.
- **M01-BIS T02 terminé** : champs ajoutés aux formulaires INT1 + INT2 (adresse, pays ISO 2 via select MA/FR/BE/CA/DZ/TN/SN/CI, téléphone, nom commercial) ; schéma Zod étendu ; RPC `saas_create_school` étendue par **migration `20261215170000`** (nouveaux paramètres DEFAULT NULL, validations, doublon `SCHOOL_CODE_ALREADY_EXISTS` conservé) et appliquée sur DEV (vérifiée en base). **Test runtime** : école « Recette M01BIS » créée via l'UI — adresse/pays MA/téléphone/nom commercial persistés en base (requête de contrôle), doublon du code refusé (1 seule ligne), audit `SAAS_SCHOOL_CREATED` présent, statut `draft`.
- Verdict : **PASS** (création/modification via fiche ; consultation prouvée en base + fiche).

## INT2-03 Fiche établissement — **DÉVELOPPÉE en M01** (`/platform/schools/[id]`)
Attendu → développé :
- En-tête : nom, groupe/indépendante, fil d'Ariane INT1 › INT2 › fiche, 4 états, alerte ouverture en examen. ✅
- Onglet Vue d'ensemble : identité complète (nom officiel/commercial, code/slug, ville/pays, email, téléphone, adresse, fuseau/devise), modules, ouverture, abonnement, historique récent + **carte statut (suspension/réactivation avec motif + confirmation)** via RPC `saas_transition_school_status`. ✅
- Onglet Propriétaire & accès : propriétaire affecté, invitations (statut/expiration), préparer/envoyer/renvoyer/révoquer (actions existantes réutilisées). ✅ (retour liste après action : `dest()` existant)
- Onglet Préparation & ouverture : demande courante + versions (auteur, dates, bloqueurs du snapshot, complément), **M01-D : Demander un complément** (catégories RPC) et **Approuver et activer** (décision atomique RPC, AAL2 requise) avec erreurs explicites. ✅
- Onglet Modules : 14 modules (nom, dépendances, état), sauvegarde via RPC existante (normalisation dépendances serveur). ✅
- Onglet Abonnement & factures : abonnement SaaS, accords, factures + paiements (soldes calculés) + lien INT1 (mêmes moteurs, pas de duplication). ✅
- Onglet Support & historique : tickets + audit (lecture seule). ✅
- Test Chromium local (dev server relié DEV) : **6/6 onglets rendus** (H1 école, navigation INT visible), captures `recette-027/m01/fiche-*.png` ; id inventé → **HTTP 404** ✅.

## INT2 démo (M01-G)
- Trouvé/conservé : boutons « Approuver l'ouverture (démo) » et « Créer le compte (démo) » **uniquement** sur la carte `code='ecole-demonstration'` ; RPC `saas_demo_approve_opening` + garde `DEMO_SCHOOL_ONLY` ; aucun contournement du parcours réel (vérifié en code). Aucun compte recréé en M01.
- Verdict : **CONFORME** (mécanisme réservé démo, inchangé).
