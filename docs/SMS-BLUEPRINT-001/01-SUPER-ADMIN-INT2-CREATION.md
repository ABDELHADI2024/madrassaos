# BP-SA-INT2-NEW — Créer un établissement
Statut : PROPOSITION détaillée, fondée sur docs/m01-super-admin/03-CONFORMITE-INT2.md. Route hôte /platform/schools. Rôle super_admin exclusivement. Objectif : créer un brouillon, sans activer automatiquement école, abonnement ou familles.
## Wireframe desktop (proposition)
```text
+ MadrassaOS | Interface 1 — Console plateforme | Interface 2 — Établissements [actif] +
| Établissements > Nouvel établissement                                              |
| Identité                                                                           |
| Nom officiel *                    | Nom commercial                                  |
| Code *                            | Ville                                           |
| Pays                              | Adresse                                         |
| Email                             | Téléphone                                       |
| [Annuler]                                             [Créer le brouillon]          |
+------------------------------------------------------------------------------------+
```
Mobile : mêmes champs dans cet ordre, une colonne; boutons Annuler puis Créer le brouillon; aucun défilement horizontal du formulaire.
## Champs
| ID | Libellé | Type | Validation cible |
|---|---|---|---|
| F01 | Nom officiel | texte | requis, non blanc |
| F02 | Nom commercial | texte | facultatif |
| F03 | Code | texte | requis, slug unique, validation serveur |
| F04 | Ville | texte | facultatif, vérifier contrat |
| F05 | Pays | sélection | MA/FR/BE/CA/DZ/TN/SN/CI selon M01 |
| F06 | Adresse | texte | facultatif |
| F07 | Email | email | format valide si renseigné |
| F08 | Téléphone | tel | format selon contrat existant |
Les longueurs, valeurs par défaut, obligation exacte ville/email et normalisation du slug doivent être extraites du schéma Zod et RPC avant validation finale; ne pas les inventer.
## Actions
| ID | Bouton | Position | Clic / résultat |
|---|---|---|---|
| A01 | Interface 1 — Console plateforme | en-tête | /platform |
| A02 | Interface 2 — Établissements | en-tête | /platform/schools |
| A03 | Annuler | bas gauche | retour liste; si saisie modifiée, confirmation proposée |
| A04 | Créer le brouillon | bas droite | valider, appeler action existante saas_create_school via serveur; désactiver pendant envoi; succès : fiche /platform/schools/[id] (destination proposée à confirmer); échec : rester, conserver champs |
## Modale annulation (proposition)
Titre : Abandonner la création ? Texte : Les informations non enregistrées seront perdues. Boutons : Continuer la saisie / Abandonner. Échap = continuer.
## États et erreurs
Initial : champs disponibles; en cours : Créer le brouillon désactivé, libellé Création…; doublon SCHOOL_CODE_ALREADY_EXISTS : « Ce code est déjà utilisé. » au champ Code; erreur réseau : « Impossible de créer l’établissement. Réessayez. »; interdit : écran accès refusé, aucune mutation; succès : « Établissement créé en brouillon. » uniquement après confirmation serveur. Aucun compte, module ou ouverture créé implicitement.
## Acceptation
Given super_admin et formulaire valide, When créer, Then un seul brouillon et audit SAAS_SCHOOL_CREATED; Given code existant, When créer, Then erreur au champ et aucune nouvelle ligne; Given rôle non autorisé, When URL ou action directe, Then refus; Given double clic, Then une seule création; Given échec, Then saisie conservée. Tests de code phase 02; persistance réelle phase 03/04.
## Écarts ouverts
Vérifier schéma, destination réelle, comportement de fermeture, présence du champ groupe dans PR #35. Fiche non clôturée tant que ces écarts ne sont pas résolus.