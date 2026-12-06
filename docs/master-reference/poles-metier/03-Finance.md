# REF-005-B3 — Finance (31 sous-modules)

Baseline code : 5d7b64ca2335783ccb6a86538803104a47a1b38b. Sources : catalogue TypeScript, apps/web/src/app/school/finance/{actions.ts,page.tsx,fees/page.tsx,invoices/page.tsx,payments/page.tsx}, packages/domain/src/finance.ts, migration 20261202170000_sms_finance_atomic_security.sql, inventaires DEV REF003/004 (corps RPC 29,32–35,37,40,41). Aucun accès DEV nouveau ni test. Grille UI/20, logique/30, persistance/25, sécurité/15, recette/10 (0). Scores estimés. Maquette = option UI sans moteur réel.

## Bloc 1/2 — Sous-modules 1 à 16

| N° | ID | Libellé | État | Score |
|---:|---|---|---|---:|
| 1 | FIN-FEE-01 | Grilles tarifaires | Partiel | 32 % |
| 2 | FIN-FEE-02 | Frais d'inscription | Partiel | 32 % |
| 3 | FIN-FEE-03 | Mensualités et échéanciers | Partiel | 42 % |
| 4 | FIN-FEE-04 | Bourses et remises | Partiel | 38 % |
| 5 | FIN-FEE-05 | Règles de fratrie | Absent | 0 % |
| 6 | FIN-INV-01 | Factures par élève | Partiel | 75 % |
| 7 | FIN-INV-02 | Avoirs et corrections | Partiel | 55 % |
| 8 | FIN-INV-03 | Échéanciers | Partiel | 31 % |
| 9 | FIN-INV-04 | Documents et reçus | Partiel | 16 % |
| 10 | FIN-PAY-01 | Espèces et chèques | Partiel | 76 % |
| 11 | FIN-PAY-02 | Virements | Partiel | 59 % |
| 12 | FIN-PAY-03 | Paiement en ligne | Maquette | 4 % |
| 13 | FIN-PAY-04 | Affectation des règlements | Partiel | 74 % |
| 14 | FIN-PAY-05 | Annulations et remboursements | Partiel | 53 % |
| 15 | FIN-DUN-01 | Suivi des soldes | Partiel | 37 % |
| 16 | FIN-DUN-02 | Relances configurables | Partiel | 35 % |

Moyenne : 41.19 %.

### 1. FIN-FEE-01 — Grilles tarifaires

- Catalogue : implemented ; route /school/finance/fees ; état réel Partiel.
- Objectif : Grilles tarifaires dans le périmètre école/année/élève, finances scolaires exclusivement.
- Score : **32 %** (UI 12/20, logique 10/30, persistance 5/25, sécurité 5/15, recette 0/10).
- Preuve code : fees/page.tsx SELECT name absent ; actions.ts create/updateFeeSchedule écrit label mais omet level_name NOT NULL. Chemins relatifs apps/web/src/app/school/finance/ sauf mention.
- Tables/RPC : school_fee_schedules, fee_types, fee_class_prices. Inventaires REF003/004, pas de test live.
- Rôles cibles : owner autorité locale, direction/finance selon permission ; caissier par délégation explicite à définir ; famille lecture de ses propres documents uniquement. RPC actuels owner/director/finance/school_admin, relance inclut secretary. M05 et dépendances M01/M02.
- Écarts et tâches : Corriger lecture label, niveau obligatoire/default à vérifier, unité MAD/centimes, droits et contrôle année/école ; réconcilier modèles.
- Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; tarifs et liens familiaux.
- Pièces jointes : besoin à arbitrer.
- Notifications : tarif/remise validé ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc.
- Recette cible : Créer et modifier tarif niveau, recharger, refuser année étrangère. Non exécutée.
- LOTS : 08 principal ; 02/03/06/09/11/13/14/15/16 selon dépendances.

### 2. FIN-FEE-02 — Frais d'inscription

- Catalogue : implemented ; route /school/finance/fees ; état réel Partiel.
- Objectif : Frais d'inscription dans le périmètre école/année/élève, finances scolaires exclusivement.
- Score : **32 %** (UI 12/20, logique 10/30, persistance 5/25, sécurité 5/15, recette 0/10).
- Preuve code : fees/page.tsx type registration ; même action incompatible. Chemins relatifs apps/web/src/app/school/finance/ sauf mention.
- Tables/RPC : school_fee_schedules.fee_type ; sms_generate_schedule_invoices. Inventaires REF003/004, pas de test live.
- Rôles cibles : owner autorité locale, direction/finance selon permission ; caissier par délégation explicite à définir ; famille lecture de ses propres documents uniquement. RPC actuels owner/director/finance/school_admin, relance inclut secretary. M05 et dépendances M01/M02.
- Écarts et tâches : Tarif inscription distinct, déclenchement après admission, unicité par élève/année, éviter double facturation.
- Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; tarifs et liens familiaux.
- Pièces jointes : besoin à arbitrer.
- Notifications : tarif/remise validé ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc.
- Recette cible : Inscrire deux élèves, chacun reçoit une facture unique. Non exécutée.
- LOTS : 08 principal ; 02/03/06/09/11/13/14/15/16 selon dépendances.

### 3. FIN-FEE-03 — Mensualités et échéanciers

- Catalogue : implemented ; route /school/finance/fees ; état réel Partiel.
- Objectif : Mensualités et échéanciers dans le périmètre école/année/élève, finances scolaires exclusivement.
- Score : **42 %** (UI 12/20, logique 15/30, persistance 8/25, sécurité 7/15, recette 0/10).
- Preuve code : fees/page.tsx installments_count ; RPC REF004-35 répartit centimes, dernier terme reçoit reste. Chemins relatifs apps/web/src/app/school/finance/ sauf mention.
- Tables/RPC : school_fee_schedules, school_invoices, sms_generate_schedule_invoices. Inventaires REF003/004, pas de test live.
- Rôles cibles : owner autorité locale, direction/finance selon permission ; caissier par délégation explicite à définir ; famille lecture de ses propres documents uniquement. RPC actuels owner/director/finance/school_admin, relance inclut secretary. M05 et dépendances M01/M02.
- Écarts et tâches : Index et test existence sans student_id bloquent deuxième élève ; intervalle 30 jours non mois calendaires ; aucun bouton RPC identifié.
- Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; tarifs et liens familiaux.
- Pièces jointes : besoin à arbitrer.
- Notifications : tarif/remise validé ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc.
- Recette cible : Deux élèves même tarif, 3 échéances chacun, somme exacte, retry et concurrence. Non exécutée.
- LOTS : 08 principal ; 02/03/06/09/11/13/14/15/16 selon dépendances.

### 4. FIN-FEE-04 — Bourses et remises

- Catalogue : partial ; route /school/finance/fees ; état réel Partiel.
- Objectif : Bourses et remises dans le périmètre école/année/élève, finances scolaires exclusivement.
- Score : **38 %** (UI 5/20, logique 12/30, persistance 15/25, sécurité 6/15, recette 0/10).
- Preuve code : actions.ts createScholarship Zod XOR et INSERT ; fees/page.tsx SELECT bourses ; pas formulaire identifié, redirection scholarships absente. Chemins relatifs apps/web/src/app/school/finance/ sauf mention.
- Tables/RPC : school_scholarships. Inventaires REF003/004, pas de test live.
- Rôles cibles : owner autorité locale, direction/finance selon permission ; caissier par délégation explicite à définir ; famille lecture de ses propres documents uniquement. RPC actuels owner/director/finance/school_admin, relance inclut secretary. M05 et dépendances M01/M02.
- Écarts et tâches : Raccorder formulaire, approbation distincte, plafonds, cumul et application réelle aux factures ; FK tenant.
- Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; tarifs et liens familiaux.
- Pièces jointes : preuves privées, MIME/taille, accès signé et journalisation à implémenter.
- Notifications : tarif/remise validé ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc.
- Recette cible : Remise fixe ou pourcentage, refus cumul invalide, facture nette exacte. Non exécutée.
- LOTS : 08 principal ; 02/03/06/09/11/13/14/15/16 selon dépendances.

### 5. FIN-FEE-05 — Règles de fratrie

- Catalogue : planned ; route aucune ; état réel Absent.
- Objectif : Règles de fratrie dans le périmètre école/année/élève, finances scolaires exclusivement.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : aucune règle fratrie dédiée identifiée dans pages/actions finance. Chemins relatifs apps/web/src/app/school/finance/ sauf mention.
- Tables/RPC : student_guardians, guardian_relationships fondations. Inventaires REF003/004, pas de test live.
- Rôles cibles : owner autorité locale, direction/finance selon permission ; caissier par délégation explicite à définir ; famille lecture de ses propres documents uniquement. RPC actuels owner/director/finance/school_admin, relance inclut secretary. M05 et dépendances M01/M02.
- Écarts et tâches : Définir famille éligible, ordre enfants, dates, cumul bourse, consentement et audit.
- Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; tarifs et liens familiaux.
- Pièces jointes : besoin à arbitrer.
- Notifications : tarif/remise validé ; livraison non vérifiée.
- Web : Absent ; Android/iOS : aucun parcours dédié vérifié dans ce bloc.
- Recette cible : Deux enfants éligibles, recalcul à départ, aucun lien intertenant. Non exécutée.
- LOTS : 08 principal ; 02/03/06/09/11/13/14/15/16 selon dépendances.

### 6. FIN-INV-01 — Factures par élève

- Catalogue : implemented ; route /school/finance/invoices ; état réel Partiel.
- Objectif : Factures par élève dans le périmètre école/année/élève, finances scolaires exclusivement.
- Score : **75 %** (UI 17/20, logique 24/30, persistance 22/25, sécurité 12/15, recette 0/10).
- Preuve code : invoices/page.tsx formulaire et liste ; createInvoice RPC cinq arguments, label validé mais perdu. Chemins relatifs apps/web/src/app/school/finance/ sauf mention.
- Tables/RPC : school_invoices, school_invoice_counters, sms_create_school_invoice (2 surcharges). Inventaires REF003/004, pas de test live.
- Rôles cibles : owner autorité locale, direction/finance selon permission ; caissier par délégation explicite à définir ; famille lecture de ses propres documents uniquement. RPC actuels owner/director/finance/school_admin, relance inclut secretary. M05 et dépendances M01/M02.
- Écarts et tâches : Passer label, lever ambiguïté surcharge, retirer EXECUTE anon de version 6 args après test ; idempotence création et inscription annuelle.
- Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; tarifs, élèves et compteur.
- Pièces jointes : besoin à arbitrer.
- Notifications : facture/avoir publié ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc.
- Recette cible : Créer deux factures concurrentes, numéros distincts, label conservé, retry sans doublon. Non exécutée.
- LOTS : 08 principal ; 02/03/06/09/11/13/14/15/16 selon dépendances.

### 7. FIN-INV-02 — Avoirs et corrections

- Catalogue : partial ; route /school/finance/invoices ; état réel Partiel.
- Objectif : Avoirs et corrections dans le périmètre école/année/élève, finances scolaires exclusivement.
- Score : **55 %** (UI 0/20, logique 23/30, persistance 20/25, sécurité 12/15, recette 0/10).
- Preuve code : RPC REF004-29/32 annulation et avoir ; aucun bouton/action dans invoices/page.tsx. Chemins relatifs apps/web/src/app/school/finance/ sauf mention.
- Tables/RPC : school_invoices, school_credit_counters, audit_logs. Inventaires REF003/004, pas de test live.
- Rôles cibles : owner autorité locale, direction/finance selon permission ; caissier par délégation explicite à définir ; famille lecture de ses propres documents uniquement. RPC actuels owner/director/finance/school_admin, relance inclut secretary. M05 et dépendances M01/M02.
- Écarts et tâches : Numéro CR année/compteur par école mais index global credit_note_number : collision interécoles ; préserver montant historique, éviter double déduction et retry avoir.
- Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; tarifs, élèves et compteur.
- Pièces jointes : besoin à arbitrer.
- Notifications : facture/avoir publié ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc.
- Recette cible : Deux écoles premier avoir, avoir plafonné, audit, facture payée refusée. Non exécutée.
- LOTS : 08 principal ; 02/03/06/09/11/13/14/15/16 selon dépendances.

### 8. FIN-INV-03 — Échéanciers

- Catalogue : partial ; route /school/finance/invoices ; état réel Partiel.
- Objectif : Échéanciers dans le périmètre école/année/élève, finances scolaires exclusivement.
- Score : **31 %** (UI 0/20, logique 15/30, persistance 8/25, sécurité 8/15, recette 0/10).
- Preuve code : RPC REF004-35 génération échéances ; pas action UI dédiée. Chemins relatifs apps/web/src/app/school/finance/ sauf mention.
- Tables/RPC : school_invoices.fee_schedule_id/installment_no, school_fee_schedules. Inventaires REF003/004, pas de test live.
- Rôles cibles : owner autorité locale, direction/finance selon permission ; caissier par délégation explicite à définir ; famille lecture de ses propres documents uniquement. RPC actuels owner/director/finance/school_admin, relance inclut secretary. M05 et dépendances M01/M02.
- Écarts et tâches : Corriger unicité par élève, plan personnalisé, calendrier, remise et modification sans réécriture historique.
- Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; tarifs, élèves et compteur.
- Pièces jointes : besoin à arbitrer.
- Notifications : facture/avoir publié ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc.
- Recette cible : Générer échéances pour deux élèves et replanifier sans doublon. Non exécutée.
- LOTS : 08 principal ; 02/03/06/09/11/13/14/15/16 selon dépendances.

### 9. FIN-INV-04 — Documents et reçus

- Catalogue : implemented ; route /school/finance/invoices ; état réel Partiel.
- Objectif : Documents et reçus dans le périmètre école/année/élève, finances scolaires exclusivement.
- Score : **16 %** (UI 5/20, logique 3/30, persistance 5/25, sécurité 3/15, recette 0/10).
- Preuve code : invoices/page.tsx liste numéros ; payments/page.tsx références ; aucun PDF/reçu dédié identifié. Chemins relatifs apps/web/src/app/school/finance/ sauf mention.
- Tables/RPC : school_invoices, school_payments, school_documents fondations. Inventaires REF003/004, pas de test live.
- Rôles cibles : owner autorité locale, direction/finance selon permission ; caissier par délégation explicite à définir ; famille lecture de ses propres documents uniquement. RPC actuels owner/director/finance/school_admin, relance inclut secretary. M05 et dépendances M01/M02.
- Écarts et tâches : Facture/reçu immuable, PDF privé, numérotation et preuve de paiement, accès famille.
- Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; tarifs, élèves et compteur.
- Pièces jointes : preuves privées, MIME/taille, accès signé et journalisation à implémenter.
- Notifications : facture/avoir publié ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc.
- Recette cible : Télécharger facture/reçu propre enfant, refuser autre famille. Non exécutée.
- LOTS : 08 principal ; 02/03/06/09/11/13/14/15/16 selon dépendances.

### 10. FIN-PAY-01 — Espèces et chèques

- Catalogue : implemented ; route /school/finance/payments ; état réel Partiel.
- Objectif : Espèces et chèques dans le périmètre école/année/élève, finances scolaires exclusivement.
- Score : **76 %** (UI 17/20, logique 25/30, persistance 22/25, sécurité 12/15, recette 0/10).
- Preuve code : payments/page.tsx formulaire cash/check ; recordPayment RPC ; REF004-40 verrou et contrôle solde. Chemins relatifs apps/web/src/app/school/finance/ sauf mention.
- Tables/RPC : school_payments, school_invoices, sms_record_school_payment. Inventaires REF003/004, pas de test live.
- Rôles cibles : owner autorité locale, direction/finance selon permission ; caissier par délégation explicite à définir ; famille lecture de ses propres documents uniquement. RPC actuels owner/director/finance/school_admin, relance inclut secretary. M05 et dépendances M01/M02.
- Écarts et tâches : Distinguer chèque reçu/encaissé/rejeté, preuve et caisse ; snapshot RPC sans lien caisse, migration ultérieure à vérifier ; unité montant.
- Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; facture, solde, caisse et rapprochement.
- Pièces jointes : preuves privées, MIME/taille, accès signé et journalisation à implémenter.
- Notifications : confirmation ou annulation de règlement ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc.
- Recette cible : Paiement partiel puis complet, surpaiement refusé, retry et chèque rejeté. Non exécutée.
- LOTS : 08 principal ; 02/03/06/09/11/13/14/15/16 selon dépendances.

### 11. FIN-PAY-02 — Virements

- Catalogue : partial ; route /school/finance/payments ; état réel Partiel.
- Objectif : Virements dans le périmètre école/année/élève, finances scolaires exclusivement.
- Score : **59 %** (UI 14/20, logique 15/30, persistance 20/25, sécurité 10/15, recette 0/10).
- Preuve code : payments/page.tsx method transfer/reference ; RPC enregistre directement recorded. Chemins relatifs apps/web/src/app/school/finance/ sauf mention.
- Tables/RPC : school_payments, sms_record_school_payment. Inventaires REF003/004, pas de test live.
- Rôles cibles : owner autorité locale, direction/finance selon permission ; caissier par délégation explicite à définir ; famille lecture de ses propres documents uniquement. RPC actuels owner/director/finance/school_admin, relance inclut secretary. M05 et dépendances M01/M02.
- Écarts et tâches : Rapprochement bancaire, preuve, référence unique selon banque, validation avant encaissement.
- Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; facture, solde, caisse et rapprochement.
- Pièces jointes : preuves privées, MIME/taille, accès signé et journalisation à implémenter.
- Notifications : confirmation ou annulation de règlement ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc.
- Recette cible : Virement en attente puis confirmé, doublon bancaire refusé. Non exécutée.
- LOTS : 08 principal ; 02/03/06/09/11/13/14/15/16 selon dépendances.

### 12. FIN-PAY-03 — Paiement en ligne

- Catalogue : planned ; route aucune ; état réel Maquette.
- Objectif : Paiement en ligne dans le périmètre école/année/élève, finances scolaires exclusivement.
- Score : **4 %** (UI 4/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : paymentSchema accepte online ; aucun prestataire/webhook vérifié dans sources ciblées. Chemins relatifs apps/web/src/app/school/finance/ sauf mention.
- Tables/RPC : school_payments.method (fondation). Inventaires REF003/004, pas de test live.
- Rôles cibles : owner autorité locale, direction/finance selon permission ; caissier par délégation explicite à définir ; famille lecture de ses propres documents uniquement. RPC actuels owner/director/finance/school_admin, relance inclut secretary. M05 et dépendances M01/M02.
- Écarts et tâches : Prestataire configurable école, webhook signé, idempotence externe, devise et remboursement ; ne pas assimiler saisie manuelle à paiement en ligne.
- Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; facture, solde, caisse et rapprochement.
- Pièces jointes : besoin à arbitrer.
- Notifications : confirmation ou annulation de règlement ; livraison non vérifiée.
- Web : Maquette ; Android/iOS : aucun parcours dédié vérifié dans ce bloc.
- Recette cible : Sandbox prestataire, signature invalide refusée, retry webhook. Non exécutée.
- LOTS : 08 principal ; 02/03/06/09/11/13/14/15/16 selon dépendances.

### 13. FIN-PAY-04 — Affectation des règlements

- Catalogue : implemented ; route /school/finance/payments ; état réel Partiel.
- Objectif : Affectation des règlements dans le périmètre école/année/élève, finances scolaires exclusivement.
- Score : **74 %** (UI 16/20, logique 24/30, persistance 22/25, sécurité 12/15, recette 0/10).
- Preuve code : recordPayment RPC facture unique, verrou FOR UPDATE, advisory lock clé, vérification payload et statut. Chemins relatifs apps/web/src/app/school/finance/ sauf mention.
- Tables/RPC : school_payments, school_invoices. Inventaires REF003/004, pas de test live.
- Rôles cibles : owner autorité locale, direction/finance selon permission ; caissier par délégation explicite à définir ; famille lecture de ses propres documents uniquement. RPC actuels owner/director/finance/school_admin, relance inclut secretary. M05 et dépendances M01/M02.
- Écarts et tâches : Affectation multi-factures non identifiée ; clé UI régénérée au rendu, retry après navigation ; statut overdue refusé.
- Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; facture, solde, caisse et rapprochement.
- Pièces jointes : besoin à arbitrer.
- Notifications : confirmation ou annulation de règlement ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc.
- Recette cible : Même clé même payload retourne ID, autre payload refusé, concurrence et répartition. Non exécutée.
- LOTS : 08 principal ; 02/03/06/09/11/13/14/15/16 selon dépendances.

### 14. FIN-PAY-05 — Annulations et remboursements

- Catalogue : implemented ; route /school/finance/payments ; état réel Partiel.
- Objectif : Annulations et remboursements dans le périmètre école/année/élève, finances scolaires exclusivement.
- Score : **53 %** (UI 0/20, logique 22/30, persistance 19/25, sécurité 12/15, recette 0/10).
- Preuve code : RPC REF004-41 reverse et REF004-29 cancel ; aucun formulaire correspondant dans pages. Chemins relatifs apps/web/src/app/school/finance/ sauf mention.
- Tables/RPC : school_payments, school_invoices, audit_logs. Inventaires REF003/004, pas de test live.
- Rôles cibles : owner autorité locale, direction/finance selon permission ; caissier par délégation explicite à définir ; famille lecture de ses propres documents uniquement. RPC actuels owner/director/finance/school_admin, relance inclut secretary. M05 et dépendances M01/M02.
- Écarts et tâches : Contrepassation n'est pas remboursement réel ; vérifier paid_cents non négatif, statut overdue, caisse et moyen externe, autorité et audit.
- Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; facture, solde, caisse et rapprochement.
- Pièces jointes : preuves privées, MIME/taille, accès signé et journalisation à implémenter.
- Notifications : confirmation ou annulation de règlement ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc.
- Recette cible : Reverse deux fois sans double débit, remboursement traçable, solde cohérent. Non exécutée.
- LOTS : 08 principal ; 02/03/06/09/11/13/14/15/16 selon dépendances.

### 15. FIN-DUN-01 — Suivi des soldes

- Catalogue : implemented ; route /school/finance ; état réel Partiel.
- Objectif : Suivi des soldes dans le périmètre école/année/élève, finances scolaires exclusivement.
- Score : **37 %** (UI 8/20, logique 8/30, persistance 15/25, sécurité 6/15, recette 0/10).
- Preuve code : finance/page.tsx facture et paiements useState fictifs ; invoices/payments pages données réelles. Chemins relatifs apps/web/src/app/school/finance/ sauf mention.
- Tables/RPC : school_invoices, school_payments ; calculateBalanceCents. Inventaires REF003/004, pas de test live.
- Rôles cibles : owner autorité locale, direction/finance selon permission ; caissier par délégation explicite à définir ; famille lecture de ses propres documents uniquement. RPC actuels owner/director/finance/school_admin, relance inclut secretary. M05 et dépendances M01/M02.
- Écarts et tâches : Remplacer dashboard fictif, exclure avoirs/annulées, agrégats par année/élève, rapprochement legacy.
- Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; factures, paiements et notifications.
- Pièces jointes : besoin à arbitrer.
- Notifications : échéance/relance selon préférence ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc.
- Recette cible : Solde réel après paiement/avoir/reverse, rechargement et isolation. Non exécutée.
- LOTS : 08 principal ; 02/03/06/09/11/13/14/15/16 selon dépendances.

### 16. FIN-DUN-02 — Relances configurables

- Catalogue : partial ; route /school/finance ; état réel Partiel.
- Objectif : Relances configurables dans le périmètre école/année/élève, finances scolaires exclusivement.
- Score : **35 %** (UI 0/20, logique 15/30, persistance 12/25, sécurité 8/15, recette 0/10).
- Preuve code : RPC REF004-37 marque overdue et journalise finance_due ; aucun paramétrage UI ni appel identifié. Chemins relatifs apps/web/src/app/school/finance/ sauf mention.
- Tables/RPC : school_invoices, notifications_log, sms_mark_overdue_school_invoices. Inventaires REF003/004, pas de test live.
- Rôles cibles : owner autorité locale, direction/finance selon permission ; caissier par délégation explicite à définir ; famille lecture de ses propres documents uniquement. RPC actuels owner/director/finance/school_admin, relance inclut secretary. M05 et dépendances M01/M02.
- Écarts et tâches : Paiement RPC refuse overdue ; relance dédoublonnée par LIKE sans garantie concurrente, calendrier configurable, consentement et livraison.
- Dépendances : identité, école, année, inscription canonique, permissions, audit, centimes entiers ; factures, paiements et notifications.
- Pièces jointes : besoin à arbitrer.
- Notifications : échéance/relance selon préférence ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié dans ce bloc.
- Recette cible : Marquer échue puis payer, relance unique concurrente, notification autorisée. Non exécutée.
- LOTS : 08 principal ; 02/03/06/09/11/13/14/15/16 selon dépendances.

## Registre des écarts

- FIN1-01 P0 : school_fee_schedules SELECT name inexistant (label réel), INSERT omet level_name NOT NULL ; default inconnu. Formulaires affichent MAD mais transmettent centimes sans conversion. 500 MAD saisis deviennent 5 MAD. Corriger UI et contrats.
- FIN1-02 P0 : sms_generate_schedule_invoices teste fee_schedule_id/installment_no sans student_id ; index unique identique. Un deuxième élève du même niveau ne reçoit pas les échéances déjà générées pour le premier. Concurrence peut produire erreur unique. Corriger clé et logique, vérifier historique avant migration.
- FIN1-03 P0 : sms_mark_overdue_school_invoices produit overdue mais sms_record_school_payment accepte uniquement issued/partial. Facture échue non encaissable par ce RPC dans snapshot. Tester transition et reverse.
- FIN1-04 P0 : compteur avoir par école, numéro CR-YYYY-NNNN sans école, index credit_note_number global ; collision conditionnelle entre écoles. Avoir modifie total original et ajoute ligne positive ; définir agrégation et conservation historique. Pas de clé idempotence avoir.
- FIN1-05 P0 : deux surcharges sms_create_school_invoice, version 6 args default label et EXECUTE anon effectif dans REF004 ; contrôle auth interne présent, pas exploit démontré. Action valide label mais ne le transmet pas. Vérifier résolution PostgREST et révoquer grant inutile après test.
- FIN1-06 P0 : finance/page.tsx simule encaissement useState et succès sans persistance ; ne pas présenter comme réel. Helper validateSchoolPayment retourne valid=true/isReplay=true sans comparer payload ; handler ne traite pas isReplay. RPC réel compare payload et verrouille.
- FIN1-07 P0 : modèles fee_types/fee_class_prices/invoices/payments (numeric) et school_fee_schedules/school_invoices/school_payments (centimes) coexistent. SaaS saas_invoices/saas_payments séparés. Cartographier lecteurs/écrivains et réconcilier sans suppression. REF004 grants authenticated sans INSERT/UPDATE/DELETE sur cinq tables protégées ; pas preuve HTTP, autres tables à auditer.
- FIN1-08 P0 : reverse paiement ne vérifie pas explicitement solde non négatif ni statut initial recorded, remet issued/partial sans échéance ; contraintes CHECK non inventoriées. Aucun remboursement bancaire réel démontré. Snapshot payment sans lien caisse ; migration Git 20261203000000 non réconciliée REF003, traiter bloc 2.
- FIN1-09 P1 : bourses sans formulaire raccordé, route scholarships absente, application aux factures non démontrée. Tarifs modifiés sans contrôle ligne affectée. Vérifier droits et FK tenant.
- FIN1-10 P1 : chèques/virements directement recorded, pas rapprochement bancaire ni prestataire en ligne. Référence libre. 
- FIN1-11 P1 : relance finance_due par LIKE numéro dans message, pas garantie unique concurrente ni livraison/configuration. 
- FIN1-12 P1 : PDF/reçus, uploads privés, notifications et mobile non démontrés ; erreurs SELECT non affichées dans pages ciblées.
- FIN1-13 P1 : génération échéances utilise students.class_id et classe année, pas inscription canonique ; intervalle jours, pas calendrier mensuel ; label écrit dans reason ; remise non appliquée dans corps RPC.
- FIN1-14 P2 : harmoniser erreurs métier, affichage des montants, routes et terminologie ; P3 documenter conventions de numérotation et unités.

Limites : comparaison statique au snapshot DEV historique ; pas de preuve d'exploitation ni de données réelles, defaults/CHECK/triggers non vérifiés. Priorités proposées. NO GO production.

## Bloc 2/2 — Sous-modules 17 à 31

### Convention monétaire normative (décision utilisateur)

Affichage utilisateur toujours **DH**, jamais MAD : Web, Android/iOS, formulaires, factures, reçus, PDF, rapports, exports lisibles, notifications. Exemple 1 500,00 DH. MAD reste code ISO technique pour API, intégrations et données structurées exigeant ISO. Stockage cible centimes entiers ; conversion exacte à la frontière UI, deux décimales maximum, contrôle bornes, pas de multiplication flottante non contrôlée. Les occurrences MAD du Bloc 1 décrivent le code existant, non la cible. Centraliser formatage dans packages/ui et équivalent mobile, tester FR/AR/EN et RTL. Aucun code changé.

Sources complémentaires : baseline 5d7b64ca2335783ccb6a86538803104a47a1b38b, cash/page.tsx, expenses/page.tsx, accounting/page.tsx, budgets/page.tsx (sous apps/web/src/app/school/finance), actions.ts lu au Bloc 1, migration supabase/migrations/20261203000000_p1_cash_reconciliation.sql, inventaires REF003/004. Pas de nouvelle lecture DEV.

| N° | ID | Libellé | État | Score |
|---:|---|---|---|---:|
| 17 | FIN-DUN-03 | Plans d'apurement | Absent | 0 % |
| 18 | FIN-DUN-04 | Litiges et régularisations | Partiel | 13 % |
| 19 | FIN-CSH-01 | Ouverture et clôture de caisse | Partiel | 61 % |
| 20 | FIN-CSH-02 | Petites dépenses | Partiel | 22 % |
| 21 | FIN-CSH-03 | Rapprochements | Partiel | 32 % |
| 22 | FIN-CSH-04 | Justificatifs | Partiel | 6 % |
| 23 | FIN-ACC-01 | Plan comptable localisé | Maquette | 10 % |
| 24 | FIN-ACC-02 | Journaux comptables | Maquette | 10 % |
| 25 | FIN-ACC-03 | Écritures et clôtures | Maquette | 9 % |
| 26 | FIN-ACC-04 | Bilans et états | Maquette | 8 % |
| 27 | FIN-ACC-05 | Exports expert-comptable | Maquette | 8 % |
| 28 | FIN-BUD-01 | Budgets et enveloppes | Maquette | 13 % |
| 29 | FIN-BUD-02 | Demandes d'achat | Maquette | 13 % |
| 30 | FIN-BUD-03 | Fournisseurs et commandes | Maquette | 10 % |
| 31 | FIN-BUD-04 | Validation des dépenses | Partiel | 32 % |

### 17. FIN-DUN-03 — Plans d'apurement

- Catalogue : planned ; route aucune ; état réel Absent.
- Objectif : Plans d'apurement dans le périmètre école et période, finances scolaires distinctes du SaaS.
- Score : **0 %** (UI 0/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : Aucune route/action dédiée dans périmètre ; échéancier de facturation distinct d'un accord d'apurement.
- Tables/RPC : school_invoices, school_payments (fondations). Fondations génériques ne prouvent pas le parcours.
- Rôles cibles : owner autorité locale, finance/direction selon permissions ; comptable/caissier/acheteur par délégation explicite ; famille seulement dossier propre pour apurement/litige. M05, dépendances M01/M02 ; accès groupe agrégé sur mandat, plateforme SaaS séparée.
- Écarts et tâches : Accord daté, solde gelé de référence, échéances, acceptation famille, défaut et révision sans effacer dette.
- Dépendances : école explicite, période, permissions, audit, centimes, factures et paiements.
- Pièces jointes : preuves privées selon entité, accès signé, taille/MIME, rétention ; non vérifiées.
- Notifications : décision, anomalie ou échéance selon événement et rôle ; livraison non vérifiée.
- Web : Absent ; Android/iOS : aucun parcours dédié vérifié.
- Recette cible : Créer plan sur dette échue, payer une échéance, défaut puis révision. Non exécutée.
- LOTS : 08,09,11, 15/16 pour mobile et recette selon périmètre.

### 18. FIN-DUN-04 — Litiges et régularisations

- Catalogue : planned ; route aucune ; état réel Partiel.
- Objectif : Litiges et régularisations dans le périmètre école et période, finances scolaires distinctes du SaaS.
- Score : **13 %** (UI 0/20, logique 5/30, persistance 5/25, sécurité 3/15, recette 0/10).
- Preuve code : RPC avoir/annulation/reverse existants (REF004-29/32/41), aucun dossier litige dédié.
- Tables/RPC : school_invoices, school_payments, audit_logs, approval_requests (fondations). Fondations génériques ne prouvent pas le parcours.
- Rôles cibles : owner autorité locale, finance/direction selon permissions ; comptable/caissier/acheteur par délégation explicite ; famille seulement dossier propre pour apurement/litige. M05, dépendances M01/M02 ; accès groupe agrégé sur mandat, plateforme SaaS séparée.
- Écarts et tâches : Dossier motif/preuves, décision contradictoire, suspension relance configurable, régularisation par RPC sans suppression.
- Dépendances : école explicite, période, permissions, audit, centimes, factures et paiements.
- Pièces jointes : preuves privées selon entité, accès signé, taille/MIME, rétention ; non vérifiées.
- Notifications : décision, anomalie ou échéance selon événement et rôle ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié.
- Recette cible : Litige ouvert, décision autorisée, avoir lié, audit et accès famille limité. Non exécutée.
- LOTS : 08,09,13, 15/16 pour mobile et recette selon périmètre.

### 19. FIN-CSH-01 — Ouverture et clôture de caisse

- Catalogue : partial ; route /school/finance/cash ; état réel Partiel.
- Objectif : Ouverture et clôture de caisse dans le périmètre école et période, finances scolaires distinctes du SaaS.
- Score : **61 %** (UI 12/20, logique 22/30, persistance 15/25, sécurité 12/15, recette 0/10).
- Preuve code : cash/page.tsx formulaire open/close ; actions.ts openCashRegister/closeCashRegister ; REF003 index unique caisse ouverte par école.
- Tables/RPC : school_cash_registers, sms_open_school_cash_register, sms_close_school_cash_register. Fondations génériques ne prouvent pas le parcours.
- Rôles cibles : owner autorité locale, finance/direction selon permissions ; comptable/caissier/acheteur par délégation explicite ; famille seulement dossier propre pour apurement/litige. M05, dépendances M01/M02 ; accès groupe agrégé sur mandat, plateforme SaaS séparée.
- Écarts et tâches : SELECT et ORDER created_at absent du snapshot DEV ; supprimer dépendance ou migration validée ; année UI non stockée ; verrou commun paiement/clôture ; DH.
- Dépendances : école explicite, période, permissions, audit, centimes, registre, paiements et dépenses.
- Pièces jointes : preuves privées selon entité, accès signé, taille/MIME, rétention ; non vérifiées.
- Notifications : décision, anomalie ou échéance selon événement et rôle ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié.
- Recette cible : Ouvrir deux fois en concurrence, fermer, recharger, refuser mutation clôturée et autre école. Non exécutée.
- LOTS : 02,03,08,14, 15/16 pour mobile et recette selon périmètre.

### 20. FIN-CSH-02 — Petites dépenses

- Catalogue : partial ; route /school/finance/cash ; état réel Partiel.
- Objectif : Petites dépenses dans le périmètre école et période, finances scolaires distinctes du SaaS.
- Score : **22 %** (UI 0/20, logique 8/30, persistance 10/25, sécurité 4/15, recette 0/10).
- Preuve code : actions.ts createExpense INSERT pending et approveExpense UPDATE ; expenses/page.tsx réexporte dashboard fictif ; cash/page.tsx aucun formulaire dépense.
- Tables/RPC : school_expenses ; aucun lien caisse dans snapshot. Fondations génériques ne prouvent pas le parcours.
- Rôles cibles : owner autorité locale, finance/direction selon permissions ; comptable/caissier/acheteur par délégation explicite ; famille seulement dossier propre pour apurement/litige. M05, dépendances M01/M02 ; accès groupe agrégé sur mandat, plateforme SaaS séparée.
- Écarts et tâches : Validation montant entier positif, catégorie, année, caisse, autorité, preuve, paiement effectif et mouvement sortie atomique.
- Dépendances : école explicite, période, permissions, audit, centimes, registre, paiements et dépenses.
- Pièces jointes : preuves privées selon entité, accès signé, taille/MIME, rétention ; non vérifiées.
- Notifications : décision, anomalie ou échéance selon événement et rôle ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié.
- Recette cible : Dépense 100 DH approuvée puis payée, solde caisse réduit une seule fois. Non exécutée.
- LOTS : 02,03,08,13, 15/16 pour mobile et recette selon périmètre.

### 21. FIN-CSH-03 — Rapprochements

- Catalogue : planned ; route aucune ; état réel Partiel.
- Objectif : Rapprochements dans le périmètre école et période, finances scolaires distinctes du SaaS.
- Score : **32 %** (UI 0/20, logique 16/30, persistance 8/25, sécurité 8/15, recette 0/10).
- Preuve code : Migration Git 20261203000000 calcule theoretical/declared/discrepancy ; non réconciliée DEV ; UI ne lit pas ces champs.
- Tables/RPC : school_cash_registers, school_payments ; cash_register_id et 3 colonnes proposées absentes snapshot. Fondations génériques ne prouvent pas le parcours.
- Rôles cibles : owner autorité locale, finance/direction selon permissions ; comptable/caissier/acheteur par délégation explicite ; famille seulement dossier propre pour apurement/litige. M05, dépendances M01/M02 ; accès groupe agrégé sur mandat, plateforme SaaS séparée.
- Écarts et tâches : Sorties codées zéro ; verrouiller registre avant calcul et paiement ; supprimer surcharge 7 args après inventaire ; gérer reverse après clôture, écarts et audit.
- Dépendances : école explicite, période, permissions, audit, centimes, registre, paiements et dépenses.
- Pièces jointes : preuves privées selon entité, accès signé, taille/MIME, rétention ; non vérifiées.
- Notifications : décision, anomalie ou échéance selon événement et rôle ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié.
- Recette cible : Fond 500 DH + entrées 1000 DH - sorties 100 DH = 1400 DH ; déclaré 1390 DH, écart -10 DH ; concurrence. Non exécutée.
- LOTS : 02,08,16, 15/16 pour mobile et recette selon périmètre.

### 22. FIN-CSH-04 — Justificatifs

- Catalogue : planned ; route aucune ; état réel Partiel.
- Objectif : Justificatifs dans le périmètre école et période, finances scolaires distinctes du SaaS.
- Score : **6 %** (UI 0/20, logique 0/30, persistance 4/25, sécurité 2/15, recette 0/10).
- Preuve code : Aucun upload dans cash/page.tsx ; school_documents générique inventorié REF003/004.
- Tables/RPC : school_documents, school_document_grants, bucket privé school-documents (fondations). Fondations génériques ne prouvent pas le parcours.
- Rôles cibles : owner autorité locale, finance/direction selon permissions ; comptable/caissier/acheteur par délégation explicite ; famille seulement dossier propre pour apurement/litige. M05, dépendances M01/M02 ; accès groupe agrégé sur mandat, plateforme SaaS séparée.
- Écarts et tâches : Lien justificatif mouvement/dépense, MIME/taille, URL signée, droits, rétention et audit.
- Dépendances : école explicite, période, permissions, audit, centimes, registre, paiements et dépenses.
- Pièces jointes : preuves privées selon entité, accès signé, taille/MIME, rétention ; non vérifiées.
- Notifications : décision, anomalie ou échéance selon événement et rôle ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié.
- Recette cible : Joindre reçu PDF, accès autre école refusé, remplacement versionné. Non exécutée.
- LOTS : 02,08,13, 15/16 pour mobile et recette selon périmètre.

### 23. FIN-ACC-01 — Plan comptable localisé

- Catalogue : planned ; route aucune ; état réel Maquette.
- Objectif : Plan comptable localisé dans le périmètre école et période, finances scolaires distinctes du SaaS.
- Score : **10 %** (UI 10/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : accounting/page.tsx mockAccounts 22 comptes ; recherche locale ; bouton Nouveau compte sans handler.
- Tables/RPC : Aucune table comptable dédiée identifiée dans inventaire 95 tables. Fondations génériques ne prouvent pas le parcours.
- Rôles cibles : owner autorité locale, finance/direction selon permissions ; comptable/caissier/acheteur par délégation explicite ; famille seulement dossier propre pour apurement/litige. M05, dépendances M01/M02 ; accès groupe agrégé sur mandat, plateforme SaaS séparée.
- Écarts et tâches : Plan marocain à valider avec expert-comptable (CGNC selon entité), ne pas assimiler OHADA au Maroc ; hiérarchie, version, comptes inactifs.
- Dépendances : école explicite, période, permissions, audit, centimes, sources financières, périodes et pièces.
- Pièces jointes : preuves privées selon entité, accès signé, taille/MIME, rétention ; non vérifiées.
- Notifications : décision, anomalie ou échéance selon événement et rôle ; livraison non vérifiée.
- Web : Maquette ; Android/iOS : aucun parcours dédié vérifié.
- Recette cible : Créer compte autorisé, refuser code dupliqué, préserver écritures anciennes. Non exécutée.
- LOTS : 08,13,14, 15/16 pour mobile et recette selon périmètre.

### 24. FIN-ACC-02 — Journaux comptables

- Catalogue : partial ; route /school/finance/accounting ; état réel Maquette.
- Objectif : Journaux comptables dans le périmètre école et période, finances scolaires distinctes du SaaS.
- Score : **10 %** (UI 10/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : accounting/page.tsx mockJournalEntries 6 lignes ; filtres locaux ; bouton Nouvelle écriture sans handler.
- Tables/RPC : Aucun journal dédié identifié ; audit_logs n'est pas journal comptable. Fondations génériques ne prouvent pas le parcours.
- Rôles cibles : owner autorité locale, finance/direction selon permissions ; comptable/caissier/acheteur par délégation explicite ; famille seulement dossier propre pour apurement/litige. M05, dépendances M01/M02 ; accès groupe agrégé sur mandat, plateforme SaaS séparée.
- Écarts et tâches : Journaux achats/ventes/banque/caisse/OD, pièces sources, écritures équilibrées, dates et numéros uniques.
- Dépendances : école explicite, période, permissions, audit, centimes, sources financières, périodes et pièces.
- Pièces jointes : preuves privées selon entité, accès signé, taille/MIME, rétention ; non vérifiées.
- Notifications : décision, anomalie ou échéance selon événement et rôle ; livraison non vérifiée.
- Web : Maquette ; Android/iOS : aucun parcours dédié vérifié.
- Recette cible : Facture puis paiement génèrent écritures équilibrées et non dupliquées. Non exécutée.
- LOTS : 08,13, 15/16 pour mobile et recette selon périmètre.

### 25. FIN-ACC-03 — Écritures et clôtures

- Catalogue : partial ; route /school/finance/accounting ; état réel Maquette.
- Objectif : Écritures et clôtures dans le périmètre école et période, finances scolaires distinctes du SaaS.
- Score : **9 %** (UI 9/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : mockFiscalYears et compteurs fixes ; boutons clôture/lettrage sans handler.
- Tables/RPC : Aucun exercice comptable ou écriture dédiée identifié ; academic_years n'est pas exercice comptable. Fondations génériques ne prouvent pas le parcours.
- Rôles cibles : owner autorité locale, finance/direction selon permissions ; comptable/caissier/acheteur par délégation explicite ; famille seulement dossier propre pour apurement/litige. M05, dépendances M01/M02 ; accès groupe agrégé sur mandat, plateforme SaaS séparée.
- Écarts et tâches : En-têtes/lignes débit crédit, validation transactionnelle, périodes verrouillées, contrepassation, réouverture autorisée et audit.
- Dépendances : école explicite, période, permissions, audit, centimes, sources financières, périodes et pièces.
- Pièces jointes : preuves privées selon entité, accès signé, taille/MIME, rétention ; non vérifiées.
- Notifications : décision, anomalie ou échéance selon événement et rôle ; livraison non vérifiée.
- Web : Maquette ; Android/iOS : aucun parcours dédié vérifié.
- Recette cible : Refuser écriture déséquilibrée et période close ; contrepasser sans effacer. Non exécutée.
- LOTS : 02,03,08, 15/16 pour mobile et recette selon périmètre.

### 26. FIN-ACC-04 — Bilans et états

- Catalogue : planned ; route aucune ; état réel Maquette.
- Objectif : Bilans et états dans le périmètre école et période, finances scolaires distinctes du SaaS.
- Score : **8 %** (UI 8/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : accounting/page.tsx rapports avec montants et date fixes.
- Tables/RPC : Aucun moteur bilan/compte résultat identifié. Fondations génériques ne prouvent pas le parcours.
- Rôles cibles : owner autorité locale, finance/direction selon permissions ; comptable/caissier/acheteur par délégation explicite ; famille seulement dossier propre pour apurement/litige. M05, dépendances M01/M02 ; accès groupe agrégé sur mandat, plateforme SaaS séparée.
- Écarts et tâches : Calculer à partir grand livre validé, balance, actif/passif, résultat et flux ; contrôler avoirs et périodes.
- Dépendances : école explicite, période, permissions, audit, centimes, sources financières, périodes et pièces.
- Pièces jointes : preuves privées selon entité, accès signé, taille/MIME, rétention ; non vérifiées.
- Notifications : décision, anomalie ou échéance selon événement et rôle ; livraison non vérifiée.
- Web : Maquette ; Android/iOS : aucun parcours dédié vérifié.
- Recette cible : Balance équilibrée et états réconciliés sur jeu comptable connu. Non exécutée.
- LOTS : 08,13,16, 15/16 pour mobile et recette selon périmètre.

### 27. FIN-ACC-05 — Exports expert-comptable

- Catalogue : partial ; route /school/finance/accounting ; état réel Maquette.
- Objectif : Exports expert-comptable dans le périmètre école et période, finances scolaires distinctes du SaaS.
- Score : **8 %** (UI 8/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : accounting/page.tsx boutons Générer FEC/Exporter Excel/Exporter PDF sans handler.
- Tables/RPC : Aucun export comptable dédié vérifié. Fondations génériques ne prouvent pas le parcours.
- Rôles cibles : owner autorité locale, finance/direction selon permissions ; comptable/caissier/acheteur par délégation explicite ; famille seulement dossier propre pour apurement/litige. M05, dépendances M01/M02 ; accès groupe agrégé sur mandat, plateforme SaaS séparée.
- Écarts et tâches : Formats validés expert-comptable marocain ; FEC français non présumé obligatoire ; export filtré école/exercice, DH en présentation, code ISO en échange si requis.
- Dépendances : école explicite, période, permissions, audit, centimes, sources financières, périodes et pièces.
- Pièces jointes : preuves privées selon entité, accès signé, taille/MIME, rétention ; non vérifiées.
- Notifications : décision, anomalie ou échéance selon événement et rôle ; livraison non vérifiée.
- Web : Maquette ; Android/iOS : aucun parcours dédié vérifié.
- Recette cible : Exporter puis comparer totaux et lignes, refuser accès non autorisé. Non exécutée.
- LOTS : 08,13,16, 15/16 pour mobile et recette selon périmètre.

### 28. FIN-BUD-01 — Budgets et enveloppes

- Catalogue : partial ; route /school/finance/budgets ; état réel Maquette.
- Objectif : Budgets et enveloppes dans le périmètre école et période, finances scolaires distinctes du SaaS.
- Score : **13 %** (UI 11/20, logique 2/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : budgets/page.tsx mockBudgets 6 ; taux spent/allocated ; remaining et committed fixes ; bouton sans handler.
- Tables/RPC : Aucune table budget dédiée identifiée. Fondations génériques ne prouvent pas le parcours.
- Rôles cibles : owner autorité locale, finance/direction selon permissions ; comptable/caissier/acheteur par délégation explicite ; famille seulement dossier propre pour apurement/litige. M05, dépendances M01/M02 ; accès groupe agrégé sur mandat, plateforme SaaS séparée.
- Écarts et tâches : Enveloppes versionnées, engagements vs consommé sans double comptage, disponible calculé, contrôle concurrence, prévisions.
- Dépendances : école explicite, période, permissions, audit, centimes, enveloppes, achats, fournisseurs et approbations.
- Pièces jointes : preuves privées selon entité, accès signé, taille/MIME, rétention ; non vérifiées.
- Notifications : décision, anomalie ou échéance selon événement et rôle ; livraison non vérifiée.
- Web : Maquette ; Android/iOS : aucun parcours dédié vérifié.
- Recette cible : Deux demandes concurrentes ne dépassent pas enveloppe ; zéro allocation géré. Non exécutée.
- LOTS : 08,12,14, 15/16 pour mobile et recette selon périmètre.

### 29. FIN-BUD-02 — Demandes d'achat

- Catalogue : partial ; route /school/finance/budgets ; état réel Maquette.
- Objectif : Demandes d'achat dans le périmètre école et période, finances scolaires distinctes du SaaS.
- Score : **13 %** (UI 10/20, logique 0/30, persistance 3/25, sécurité 0/15, recette 0/10).
- Preuve code : mockPurchaseRequests 4 ; bouton Nouvelle demande sans handler ; approval_requests générique non raccordé.
- Tables/RPC : approval_requests (fondation) ; aucune table achat dédiée identifiée. Fondations génériques ne prouvent pas le parcours.
- Rôles cibles : owner autorité locale, finance/direction selon permissions ; comptable/caissier/acheteur par délégation explicite ; famille seulement dossier propre pour apurement/litige. M05, dépendances M01/M02 ; accès groupe agrégé sur mandat, plateforme SaaS séparée.
- Écarts et tâches : Lignes quantité/prix, devis, réservation budget, soumission, rejet et annulation.
- Dépendances : école explicite, période, permissions, audit, centimes, enveloppes, achats, fournisseurs et approbations.
- Pièces jointes : preuves privées selon entité, accès signé, taille/MIME, rétention ; non vérifiées.
- Notifications : décision, anomalie ou échéance selon événement et rôle ; livraison non vérifiée.
- Web : Maquette ; Android/iOS : aucun parcours dédié vérifié.
- Recette cible : Demande approuvée réserve budget ; rejet libère engagement. Non exécutée.
- LOTS : 03,08,12, 15/16 pour mobile et recette selon périmètre.

### 30. FIN-BUD-03 — Fournisseurs et commandes

- Catalogue : partial ; route /school/finance/budgets ; état réel Maquette.
- Objectif : Fournisseurs et commandes dans le périmètre école et période, finances scolaires distinctes du SaaS.
- Score : **10 %** (UI 10/20, logique 0/30, persistance 0/25, sécurité 0/15, recette 0/10).
- Preuve code : mockSuppliers 5, mockOrders 3 ; boutons sans handler ; une commande précède sa demande dans exemples.
- Tables/RPC : Aucune table fournisseurs/commandes dédiée identifiée. Fondations génériques ne prouvent pas le parcours.
- Rôles cibles : owner autorité locale, finance/direction selon permissions ; comptable/caissier/acheteur par délégation explicite ; famille seulement dossier propre pour apurement/litige. M05, dépendances M01/M02 ; accès groupe agrégé sur mandat, plateforme SaaS séparée.
- Écarts et tâches : Référentiel tenant, commande issue demande approuvée, réception partielle, facture fournisseur, rapprochement trois pièces.
- Dépendances : école explicite, période, permissions, audit, centimes, enveloppes, achats, fournisseurs et approbations.
- Pièces jointes : preuves privées selon entité, accès signé, taille/MIME, rétention ; non vérifiées.
- Notifications : décision, anomalie ou échéance selon événement et rôle ; livraison non vérifiée.
- Web : Maquette ; Android/iOS : aucun parcours dédié vérifié.
- Recette cible : Commande après approbation, réception partielle, écart quantité/prix bloqué. Non exécutée.
- LOTS : 08,12,13, 15/16 pour mobile et recette selon périmètre.

### 31. FIN-BUD-04 — Validation des dépenses

- Catalogue : partial ; route /school/finance/budgets ; état réel Partiel.
- Objectif : Validation des dépenses dans le périmètre école et période, finances scolaires distinctes du SaaS.
- Score : **32 %** (UI 10/20, logique 8/30, persistance 10/25, sécurité 4/15, recette 0/10).
- Preuve code : budgets/page.tsx circuit et seuils fixes, badge Conforme fictif ; actions.ts approveExpense UPDATE status/approved_by sans état initial ni séparation explicite.
- Tables/RPC : school_expenses, approval_requests ; RLS à vérifier en détail. Fondations génériques ne prouvent pas le parcours.
- Rôles cibles : owner autorité locale, finance/direction selon permissions ; comptable/caissier/acheteur par délégation explicite ; famille seulement dossier propre pour apurement/litige. M05, dépendances M01/M02 ; accès groupe agrégé sur mandat, plateforme SaaS séparée.
- Écarts et tâches : Circuit paramétrable, demandeur/approbateur/exécutant distincts, seuils en centimes, contrôle serveur, audit ; aucune auto-approbation.
- Dépendances : école explicite, période, permissions, audit, centimes, enveloppes, achats, fournisseurs et approbations.
- Pièces jointes : preuves privées selon entité, accès signé, taille/MIME, rétention ; non vérifiées.
- Notifications : décision, anomalie ou échéance selon événement et rôle ; livraison non vérifiée.
- Web : Partiel ; Android/iOS : aucun parcours dédié vérifié.
- Recette cible : Demandeur ne valide pas sa demande, double approbation concurrente refusée, paiement distinct. Non exécutée.
- LOTS : 02,03,08,12, 15/16 pour mobile et recette selon périmètre.

## Registre complémentaire

- FIN2-01 P0 : cash/page.tsx sélectionne et trie created_at absent du snapshot school_cash_registers. Erreur de lecture probable ; année choisie non utilisée dans requête caisse.
- FIN2-02 P0 : migration Git 20261203000000 non réconciliée avec DEV REF003. Snapshot sans cash_register_id ni theoretical/declared/discrepancy. CREATE OR REPLACE à 8 paramètres ne remplace pas signature 7 ; commentaire final incorrect. Action envoie 7 paramètres, sans registre. Si migration appliquée, trigger exige registre pour cash ; ambiguïté PostgREST ou rejet à tester.
- FIN2-03 P0 : migration rapprochement ne verrouille pas registre en SELECT avant somme, paiement/trigger ne verrouillent pas registre non plus. Risque de course clôture/encaissement. Rejouer transaction concurrente et adopter ordre commun de verrous. Idempotence vérifie caisse ouverte avant recherche replay et ne compare pas cash_register_id.
- FIN2-04 P0 : v_cash_out := 0 ; dépenses et remboursements non intégrés. Trigger BEFORE INSERT OR UPDATE bloque modification paiement lié à caisse close, donc reverse après clôture potentiellement impossible. Définir contrepassation dans caisse ouverte et historique immuable ; ne pas réécrire caisse close.
- FIN2-05 P0 : createExpense et approveExpense directes, montant Number sans validation métier explicite, approbation sans filtre pending ni séparation acteurs. RLS/grants effectifs et contraintes à vérifier ; pas de preuve exploit. Route expenses réexporte faux dashboard.
- FIN2-06 P0 : comptabilité et budgets maquettes, rapports et badge conformité fictifs ; aucun moteur comptable vérifié. Désactiver actions trompeuses avant production. Définir exigences marocaines avec expert-comptable.
- FIN2-07 P1 : justificatifs privés non raccordés, pas de rapprochement bancaire, apurement/litige incomplets.
- FIN2-08 P1 : enveloppes, engagements, commandes, réception et validation non persistés ; seuils affichés non règles métier validées. Calcul taux sans garde allocation zéro, couleur classe Tailwind passée comme backgroundColor ; exemple overrun malgré consommé inférieur à allocation, dates commande avant demande.
- FIN2-09 P1 : convention DH obligatoire, saisies en centimes à remplacer par saisie DH et conversion exacte ; occurrences techniques MAD autorisées. Tests de non-régression sur tous supports.
- FIN2-10 P1 : exports comptables et états non raccordés ; formats fiscaux locaux à arbitrer, pas de certification légale.
- FIN2-11 P2 : ergonomie, erreurs, filtres année, libellés, RTL, accessibilité ; P3 conventions de journal et pièces.

## Consolidation REF-005-B3

31/31 fiches, 7 modules, grille identique, score moyen non pondéré **29.23 %**. Bloc 1 41.19 %, bloc 2 16.47 %. Aucun test E2E exécuté.

| Module | Fiches | Moyenne |
|---|---:|---:|
| FIN-FEE | 5 | 28.80 % |
| FIN-INV | 4 | 44.25 % |
| FIN-PAY | 5 | 53.20 % |
| FIN-DUN | 4 | 21.25 % |
| FIN-CSH | 4 | 30.25 % |
| FIN-ACC | 5 | 9.00 % |
| FIN-BUD | 4 | 17.00 % |

États consolidés : 20 partiels, 9 maquettes, 2 absents (aucun certifié). 14 catégories P0 (8 + 6), 9 P1 (5 + 4), 2 entrées mixtes P2/P3. Priorités proposées, pas de preuve d'exploitation.

Ordre recommandé LOT08 : (1) réconciliation DEV/Git et modèles, backup et tests droits ; (2) unités DH, contrats tarifs/factures, unicité et overdue ; (3) caisse atomique, mouvements et rapprochement, contrepassation ; (4) dépenses/approbations, preuves et relances ; (5) comptabilité et budgets réels, validation expert ; (6) portails/mobile, exports et recette LOT16. Dépendances LOT02/03 sécurité, LOT06 inscriptions, LOT09 famille, LOT11 notifications, LOT12 achats/RH, LOT13 documents/intégrations, LOT14 UX, LOT15 mobile. Groupe LOT05 agrégats autorisés, LOT04 SaaS séparé.

Couverture générale après clôture : 117/244 = 47,95 % (26 gouvernance + 60 pédagogie + 31 finance). Clôture documentaire uniquement ; NO GO production. Limites : snapshot DEV historique, aucun test HTTP/SQL nouveau, pas de preuve données, analyse ciblée non exhaustive des consommateurs, aucun code ni migration modifié. 
