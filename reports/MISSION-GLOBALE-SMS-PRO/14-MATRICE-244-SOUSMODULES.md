# Matrice des 244 sous-modules — SMS PRO

Générée à partir du catalogue canonique (`packages/types/src/catalog.ts`) et comparée aux routes Next.js réelles (`apps/web/src/app/**/page.tsx`).

Légende des statuts :
- **CODE_VERIFIED** : sous-module catalogue "implemented" avec route Next.js réelle.
- **PARTIAL** : sous-module partiellement implémenté (route présente mais logique incomplète, ou catalogue "partial"/"planned" avec route).
- **NOT_IMPLEMENTED** : sous-module catalogue "planned" sans aucune route ni logique.

| Pôle | Module | Sous-module | Libellé FR | Statut catalogue | Interface | Logique métier | Persistance | Permissions | Tests | Statut réel |
|------|--------|-------------|------------|------------------|-----------|----------------|-------------|-------------|-------|-------------|
| GOV | GOV-ORG | GOV-ORG-01 | Postes et services | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| GOV | GOV-ORG | GOV-ORG-02 | Cumul de fonctions | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| GOV | GOV-ORG | GOV-ORG-03 | Affectations et rattachements | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| GOV | GOV-ORG | GOV-ORG-04 | Historique organisationnel | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| GOV | GOV-NOM | GOV-NOM-01 | Nomination des responsables | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| GOV | GOV-NOM | GOV-NOM-02 | Délégations temporaires | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| GOV | GOV-NOM | GOV-NOM-03 | Révocation et expiration | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| GOV | GOV-NOM | GOV-NOM-04 | Suppléances | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| GOV | GOV-APR | GOV-APR-01 | Catalogue des permissions | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| GOV | GOV-APR | GOV-APR-02 | Politiques d'approbation | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| GOV | GOV-APR | GOV-APR-03 | Séparation des tâches | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| GOV | GOV-APR | GOV-APR-04 | Seuils et exceptions | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| GOV | GOV-APR | GOV-APR-05 | Demandes en attente | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| GOV | GOV-EST | GOV-EST-01 | Fiche école et identité visuelle | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| GOV | GOV-EST | GOV-EST-02 | Sites et bâtiments | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| GOV | GOV-EST | GOV-EST-03 | Cycles et niveaux | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| GOV | GOV-EST | GOV-EST-04 | Calendrier et années scolaires | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| GOV | GOV-EST | GOV-EST-05 | Assistant de rentrée | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| GOV | GOV-GRP | GOV-GRP-01 | Établissements du groupe | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| GOV | GOV-GRP | GOV-GRP-02 | Politiques communes | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| GOV | GOV-GRP | GOV-GRP-03 | Autonomie locale | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| GOV | GOV-GRP | GOV-GRP-04 | Validations inter-établissements | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| GOV | GOV-TSK | GOV-TSK-01 | Tâches manuelles et automatiques | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| GOV | GOV-TSK | GOV-TSK-02 | Échéances et escalades | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| GOV | GOV-TSK | GOV-TSK-03 | Workflows configurables | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| GOV | GOV-TSK | GOV-TSK-04 | Notifications de responsabilité | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-ADM | PED-ADM-01 | Formulaires de candidature | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-ADM | PED-ADM-02 | Pièces et dossiers | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-ADM | PED-ADM-03 | Listes d'attente | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-ADM | PED-ADM-04 | Décisions d'admission | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-ADM | PED-ADM-05 | Réinscriptions | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-STU | PED-STU-01 | Dossier élève | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-STU | PED-STU-02 | Responsables légaux | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-STU | PED-STU-03 | Contacts et autorisations de sortie | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-STU | PED-STU-04 | Relations fratrie | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-STU | PED-STU-05 | Transferts sécurisés | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| PED | PED-STU | PED-STU-06 | Consentements | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-CLS | PED-CLS-01 | Niveaux et filières | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-CLS | PED-CLS-02 | Classes et groupes | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-CLS | PED-CLS-03 | Affectation des élèves | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-CLS | PED-CLS-04 | Passage et redoublement | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-CLS | PED-CLS-05 | Changement de classe | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-CUR | PED-CUR-01 | Référentiels par pays | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| PED | PED-CUR | PED-CUR-02 | Matières et coefficients | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-CUR | PED-CUR-03 | Progressions pédagogiques | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-CUR | PED-CUR-04 | Objectifs d'apprentissage | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-TIM | PED-TIM-01 | Créneaux et calendriers | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-TIM | PED-TIM-02 | Salles et ressources | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-TIM | PED-TIM-03 | Disponibilités enseignants | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-TIM | PED-TIM-04 | Génération sans conflits | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-TIM | PED-TIM-05 | Remplacements ponctuels | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| PED | PED-ATT | PED-ATT-01 | Appel enseignant | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-ATT | PED-ATT-02 | Absences et retards | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-ATT | PED-ATT-03 | Justificatifs parents | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-ATT | PED-ATT-04 | Alertes et suivi | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-HOM | PED-HOM-01 | Leçons du jour | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-HOM | PED-HOM-02 | Devoirs et échéances | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-HOM | PED-HOM-03 | Pièces jointes | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-HOM | PED-HOM-04 | Suivi des rendus | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-GRD | PED-GRD-01 | Évaluations chiffrées | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-GRD | PED-GRD-02 | Coefficients et moyennes | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-GRD | PED-GRD-03 | Appréciations | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-GRD | PED-GRD-04 | Validation des résultats | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-GRD | PED-GRD-05 | Publication et PDF | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-CMP | PED-CMP-01 | Référentiel de compétences | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-CMP | PED-CMP-02 | Grilles d'évaluation | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-CMP | PED-CMP-03 | Progression individuelle | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-CMP | PED-CMP-04 | Bilans sans notes | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-EXM | PED-EXM-01 | Calendrier des épreuves | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-EXM | PED-EXM-02 | Convocations | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| PED | PED-EXM | PED-EXM-03 | Placement en salle | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| PED | PED-EXM | PED-EXM-04 | Anonymat des copies | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| PED | PED-EXM | PED-EXM-05 | Résultats et procès-verbaux | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| PED | PED-LMS | PED-LMS-01 | Ressources et vidéos | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| PED | PED-LMS | PED-LMS-02 | Quiz et exercices | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-LMS | PED-LMS-03 | Dépôt de travaux | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-LMS | PED-LMS-04 | Correction et feedback | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PED | PED-LMS | PED-LMS-05 | Suivi d'apprentissage | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-DIS | PED-DIS-01 | Incidents et avertissements | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| PED | PED-DIS | PED-DIS-02 | Sanctions et recours | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| PED | PED-DIS | PED-DIS-03 | Récompenses et distinctions | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| PED | PED-DIS | PED-DIS-04 | Suivi éducatif | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| PED | PED-ORI | PED-ORI-01 | Entretiens et conseils | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| PED | PED-ORI | PED-ORI-02 | Parcours d'orientation | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| PED | PED-ORI | PED-ORI-03 | Accompagnement individualisé | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| PED | PED-ORI | PED-ORI-04 | Suivi des décisions | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| FIN | FIN-FEE | FIN-FEE-01 | Grilles tarifaires | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| FIN | FIN-FEE | FIN-FEE-02 | Frais d'inscription | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| FIN | FIN-FEE | FIN-FEE-03 | Mensualités et échéanciers | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| FIN | FIN-FEE | FIN-FEE-04 | Bourses et remises | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| FIN | FIN-FEE | FIN-FEE-05 | Règles de fratrie | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| FIN | FIN-INV | FIN-INV-01 | Factures par élève | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| FIN | FIN-INV | FIN-INV-02 | Avoirs et corrections | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| FIN | FIN-INV | FIN-INV-03 | Échéanciers | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| FIN | FIN-INV | FIN-INV-04 | Documents et reçus | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| FIN | FIN-PAY | FIN-PAY-01 | Espèces et chèques | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| FIN | FIN-PAY | FIN-PAY-02 | Virements | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| FIN | FIN-PAY | FIN-PAY-03 | Paiement en ligne | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| FIN | FIN-PAY | FIN-PAY-04 | Affectation des règlements | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| FIN | FIN-PAY | FIN-PAY-05 | Annulations et remboursements | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| FIN | FIN-DUN | FIN-DUN-01 | Suivi des soldes | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| FIN | FIN-DUN | FIN-DUN-02 | Relances configurables | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| FIN | FIN-DUN | FIN-DUN-03 | Plans d'apurement | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| FIN | FIN-DUN | FIN-DUN-04 | Litiges et régularisations | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| FIN | FIN-CSH | FIN-CSH-01 | Ouverture et clôture de caisse | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| FIN | FIN-CSH | FIN-CSH-02 | Petites dépenses | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| FIN | FIN-CSH | FIN-CSH-03 | Rapprochements | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| FIN | FIN-CSH | FIN-CSH-04 | Justificatifs | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| FIN | FIN-ACC | FIN-ACC-01 | Plan comptable localisé | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| FIN | FIN-ACC | FIN-ACC-02 | Journaux comptables | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| FIN | FIN-ACC | FIN-ACC-03 | Écritures et clôtures | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| FIN | FIN-ACC | FIN-ACC-04 | Bilans et états | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| FIN | FIN-ACC | FIN-ACC-05 | Exports expert-comptable | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| FIN | FIN-BUD | FIN-BUD-01 | Budgets et enveloppes | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| FIN | FIN-BUD | FIN-BUD-02 | Demandes d'achat | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| FIN | FIN-BUD | FIN-BUD-03 | Fournisseurs et commandes | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| FIN | FIN-BUD | FIN-BUD-04 | Validation des dépenses | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| COM | COM-PRT | COM-PRT-01 | Tableau de bord enfants | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| COM | COM-PRT | COM-PRT-02 | Suivi scolaire | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| COM | COM-PRT | COM-PRT-03 | Factures et paiements | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| COM | COM-PRT | COM-PRT-04 | Autorisations parentales | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| COM | COM-SPO | COM-SPO-01 | Emploi du temps | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| COM | COM-SPO | COM-SPO-02 | Devoirs et ressources | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| COM | COM-SPO | COM-SPO-03 | Résultats publiés | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| COM | COM-SPO | COM-SPO-04 | Demandes autorisées | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| COM | COM-TPO | COM-TPO-01 | Classes attribuées | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| COM | COM-TPO | COM-TPO-02 | Appel et notes | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| COM | COM-TPO | COM-TPO-03 | Devoirs et contenus | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| COM | COM-TPO | COM-TPO-04 | Communication autorisée | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| COM | COM-MSG | COM-MSG-01 | Conversations internes | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| COM | COM-MSG | COM-MSG-02 | Échanges parents-école | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| COM | COM-MSG | COM-MSG-03 | Modération et signalement | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| COM | COM-MSG | COM-MSG-04 | Pièces jointes | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| COM | COM-NTF | COM-NTF-01 | E-mails transactionnels | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| COM | COM-NTF | COM-NTF-02 | SMS | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| COM | COM-NTF | COM-NTF-03 | Notifications push | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| COM | COM-NTF | COM-NTF-04 | Préférences et consentements | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| COM | COM-NTF | COM-NTF-05 | Journal d'envoi | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| COM | COM-CAL | COM-CAL-01 | Calendrier scolaire | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| COM | COM-CAL | COM-CAL-02 | Réunions parents-enseignants | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| COM | COM-CAL | COM-CAL-03 | Sorties et événements | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| COM | COM-CAL | COM-CAL-04 | Inscriptions aux événements | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| COM | COM-SRV | COM-SRV-01 | Questionnaires | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| COM | COM-SRV | COM-SRV-02 | Campagnes et ciblage | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| COM | COM-SRV | COM-SRV-03 | Résultats agrégés | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| COM | COM-SRV | COM-SRV-04 | Anonymisation | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| LOG | LOG-CAN | LOG-CAN-01 | Menus et régimes | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| LOG | LOG-CAN | LOG-CAN-02 | Réservations de repas | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| LOG | LOG-CAN | LOG-CAN-03 | Pointage de consommation | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| LOG | LOG-CAN | LOG-CAN-04 | Facturation cantine | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| LOG | LOG-TRN | LOG-TRN-01 | Lignes et arrêts | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| LOG | LOG-TRN | LOG-TRN-02 | Affectation élèves | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| LOG | LOG-TRN | LOG-TRN-03 | Chauffeurs et véhicules | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| LOG | LOG-TRN | LOG-TRN-04 | Pointage montée-descente | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| LOG | LOG-TRN | LOG-TRN-05 | Incidents de trajet | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| LOG | LOG-LIB | LOG-LIB-01 | Catalogue et exemplaires | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| LOG | LOG-LIB | LOG-LIB-02 | Prêts et retours | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| LOG | LOG-LIB | LOG-LIB-03 | Codes-barres | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| LOG | LOG-LIB | LOG-LIB-04 | Réservations et relances | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| LOG | LOG-HLT | LOG-HLT-01 | Contacts d'urgence | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| LOG | LOG-HLT | LOG-HLT-02 | Passages et soins | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| LOG | LOG-HLT | LOG-HLT-03 | Plans d'accueil individualisés | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| LOG | LOG-HLT | LOG-HLT-04 | Stock de médicaments | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| LOG | LOG-HLT | LOG-HLT-05 | Habilitations sanitaires | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| LOG | LOG-ACT | LOG-ACT-01 | Clubs et ateliers | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| LOG | LOG-ACT | LOG-ACT-02 | Garderie et étude surveillée | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| LOG | LOG-ACT | LOG-ACT-03 | Inscriptions et présences | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| LOG | LOG-ACT | LOG-ACT-04 | Tarifs des activités | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| LOG | LOG-AST | LOG-AST-01 | Matériel et mobilier | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| LOG | LOG-AST | LOG-AST-02 | Affectation des actifs | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| LOG | LOG-AST | LOG-AST-03 | Maintenance et réparations | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| LOG | LOG-AST | LOG-AST-04 | Amortissements et sorties | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| LOG | LOG-FAC | LOG-FAC-01 | Salles et réservations | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| LOG | LOG-FAC | LOG-FAC-02 | Maintenance bâtiments | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| LOG | LOG-FAC | LOG-FAC-03 | Incidents de sécurité | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| LOG | LOG-FAC | LOG-FAC-04 | Visiteurs et accès physiques | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| HR | HR-EMP | HR-EMP-01 | Identité et pièces RH | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| HR | HR-EMP | HR-EMP-02 | Contrats et avenants | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| HR | HR-EMP | HR-EMP-03 | Qualifications | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| HR | HR-EMP | HR-EMP-04 | Historique professionnel | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| HR | HR-WRK | HR-WRK-01 | Plannings et heures | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| HR | HR-WRK | HR-WRK-02 | Congés et absences | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| HR | HR-WRK | HR-WRK-03 | Remplacements | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| HR | HR-WRK | HR-WRK-04 | Heures supplémentaires | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| HR | HR-PAYR | HR-PAYR-01 | Éléments variables | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| HR | HR-PAYR | HR-PAYR-02 | Calcul de paie localisé | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| HR | HR-PAYR | HR-PAYR-03 | Bulletins de salaire | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| HR | HR-PAYR | HR-PAYR-04 | Exports déclaratifs | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| HR | HR-HRD | HR-HRD-01 | Recrutement | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| HR | HR-HRD | HR-HRD-02 | Entretiens et évaluations | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| HR | HR-HRD | HR-HRD-03 | Formation continue | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| HR | HR-HRD | HR-HRD-04 | Suivi des habilitations | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| PIL | PIL-DAS | PIL-DAS-01 | Effectifs et admissions | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PIL | PIL-DAS | PIL-DAS-02 | Réussite et résultats | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PIL | PIL-DAS | PIL-DAS-03 | Absentéisme | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PIL | PIL-DAS | PIL-DAS-04 | Indicateurs financiers | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PIL | PIL-DAS | PIL-DAS-05 | Indicateurs RH | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| PIL | PIL-REP | PIL-REP-01 | Rapports personnalisés | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PIL | PIL-REP | PIL-REP-02 | Exports CSV et Excel | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| PIL | PIL-REP | PIL-REP-03 | Rapports PDF | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PIL | PIL-REP | PIL-REP-04 | Planification de diffusion | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| PIL | PIL-OBJ | PIL-OBJ-01 | Objectifs par service | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PIL | PIL-OBJ | PIL-OBJ-02 | Plans d'action | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PIL | PIL-OBJ | PIL-OBJ-03 | Contrôles qualité | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PIL | PIL-OBJ | PIL-OBJ-04 | Enquêtes de satisfaction | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| PIL | PIL-RSK | PIL-RSK-01 | Registre des risques | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PIL | PIL-RSK | PIL-RSK-02 | Incidents et signalements | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PIL | PIL-RSK | PIL-RSK-03 | Actions correctives | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| PIL | PIL-RSK | PIL-RSK-04 | Suivi réglementaire par pays | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| DOC | DOC-DMS | DOC-DMS-01 | Modèles et attestations | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| DOC | DOC-DMS | DOC-DMS-02 | Génération PDF | partial | Oui | Partielle | Partielle | Partielle | Non | PARTIAL |
| DOC | DOC-DMS | DOC-DMS-03 | Archivage et versionnage | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| DOC | DOC-DMS | DOC-DMS-04 | Signatures et validations | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| DOC | DOC-MSS | DOC-MSS-01 | Import élèves Excel | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| DOC | DOC-MSS | DOC-MSS-02 | Export notes Excel | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| DOC | DOC-MSS | DOC-MSS-03 | Contrôle et rapprochement | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| DOC | DOC-MSS | DOC-MSS-04 | Historique des imports | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| DOC | DOC-API | DOC-API-01 | API autorisées | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| DOC | DOC-API | DOC-API-02 | Webhooks | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| DOC | DOC-API | DOC-API-03 | Connecteurs paiement | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| DOC | DOC-API | DOC-API-04 | Connecteurs SMS et e-mail | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| DOC | DOC-API | DOC-API-05 | Journal d'intégration | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| DOC | DOC-MIG | DOC-MIG-01 | Modèles d'import | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| DOC | DOC-MIG | DOC-MIG-02 | Prévisualisation et validation | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| DOC | DOC-MIG | DOC-MIG-03 | Déduplication | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| DOC | DOC-MIG | DOC-MIG-04 | Rejets et corrections | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| SEC | SEC-IAM | SEC-IAM-01 | Authentification | implemented | Oui | Oui | Oui | Oui | Oui | CODE_VERIFIED |
| SEC | SEC-IAM | SEC-IAM-02 | Rôles par établissement | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| SEC | SEC-IAM | SEC-IAM-03 | Permissions granulaires | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| SEC | SEC-IAM | SEC-IAM-04 | Accès multi-écoles | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| SEC | SEC-IAM | SEC-IAM-05 | Sessions et révocation | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| SEC | SEC-AUD | SEC-AUD-01 | Journal des actions | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| SEC | SEC-AUD | SEC-AUD-02 | Historique des validations | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| SEC | SEC-AUD | SEC-AUD-03 | Exports d'audit | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| SEC | SEC-AUD | SEC-AUD-04 | Alertes de sécurité | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| SEC | SEC-PRV | SEC-PRV-01 | Classification des données | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| SEC | SEC-PRV | SEC-PRV-02 | Consentements et finalités | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| SEC | SEC-PRV | SEC-PRV-03 | Rétention et suppression | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| SEC | SEC-PRV | SEC-PRV-04 | Droits des personnes | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| SEC | SEC-PRV | SEC-PRV-05 | Accès aux données sensibles | implemented | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| SEC | SEC-BCP | SEC-BCP-01 | Sauvegardes | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| SEC | SEC-BCP | SEC-BCP-02 | Restauration testée | partial | Non | Partielle | Partielle | Partielle | Non | PARTIAL |
| SEC | SEC-BCP | SEC-BCP-03 | Disponibilité et incidents | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |
| SEC | SEC-BCP | SEC-BCP-04 | Plan de continuité | planned | Non | Non | Non | Non | Non | NOT_IMPLEMENTED |

## Résumé

- Total sous-modules : 244
- CODE_VERIFIED : 83
- PARTIAL : 100
- NOT_IMPLEMENTED : 61
- Couverture réelle : 34%

## Détail par pôle

- **GOV** : 26 sous-modules | CODE_VERIFIED: 10 | PARTIAL: 14 | NOT_IMPLEMENTED: 2
- **PED** : 60 sous-modules | CODE_VERIFIED: 22 | PARTIAL: 23 | NOT_IMPLEMENTED: 15
- **FIN** : 31 sous-modules | CODE_VERIFIED: 9 | PARTIAL: 14 | NOT_IMPLEMENTED: 8
- **COM** : 29 sous-modules | CODE_VERIFIED: 13 | PARTIAL: 10 | NOT_IMPLEMENTED: 6
- **LOG** : 30 sous-modules | CODE_VERIFIED: 12 | PARTIAL: 9 | NOT_IMPLEMENTED: 9
- **HR** : 16 sous-modules | CODE_VERIFIED: 1 | PARTIAL: 7 | NOT_IMPLEMENTED: 8
- **PIL** : 17 sous-modules | CODE_VERIFIED: 5 | PARTIAL: 10 | NOT_IMPLEMENTED: 2
- **DOC** : 17 sous-modules | CODE_VERIFIED: 10 | PARTIAL: 1 | NOT_IMPLEMENTED: 6
- **SEC** : 18 sous-modules | CODE_VERIFIED: 1 | PARTIAL: 12 | NOT_IMPLEMENTED: 5
