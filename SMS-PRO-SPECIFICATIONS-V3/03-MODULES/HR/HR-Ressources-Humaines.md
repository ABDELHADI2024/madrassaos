# HR — Ressources humaines (4 modules, 16 sous-modules)

Aucune règle de droit du travail n’est figée dans le produit : types, durées et seuils sont des paramètres de l’école.

## HR-EMP · Dossiers du personnel

### HR-EMP-01 Identité et pièces RH
- **Définition** : identité, coordonnées professionnelles et pièces du dossier salarié. **Initiateur** : R16.
- **Actions** : créer depuis le recrutement, compléter, suivre les expirations. **Règle** : pièce manquante = dossier incomplet nommé.
- **Exemple** : dossier créé à l’embauche du 20/08/2027 sans accès joints. **Acceptation** : aucun accès aux classes à ce stade.

### HR-EMP-02 Contrats et avenants
- **Définition** : contrats datés mis à jour par avenants versionnés. **Initiateur** : R16 ; visa selon la règle.
- **Actions** : signer (acte tracé), avenant motivé. **Règle** : l’ancienne version reste consultable.
- **Exemple** : avenant temps plein du 01/09/2026 en v2. **Acceptation** : v1 intacte retrouvée.

### HR-EMP-03 Qualifications
- **Définition** : diplômes, certifications et échéances requises par poste. **Initiateur** : R16/personne concernée.
- **Actions** : déclarer avec autorité et échéance, alerter avant expiration. **Règle** : qualification expirée signalée à l’affectation concernée.
- **Exemple** : habilitation expirant le 30/06/2027 alertée en mai. **Acceptation** : affectation bloquée côté R11 après expiration.

### HR-EMP-04 Historique professionnel
- **Définition** : parcours interne (postes, affectations, formations) conservé. **Initiateur** : système/R16.
- **Actions** : consulter en lecture habilitée. **Règle** : jamais réécrit ; corrections datées.
- **Exemple** : affectations 2024-2027 d’une enseignante retrouvées. **Acceptation** : aucune entrée modifiable.

## HR-WRK · Temps et absences

### HR-WRK-01 Plannings et heures
- **Définition** : horaires et volumes de travail déclarés par service. **Initiateur** : R16/services.
- **Actions** : publier les plannings de travail. **Règle** : conflits de planning signalés avant publication.
- **Exemple** : planning de surveillance publié par secteur. **Acceptation** : chevauchements nommés.

### HR-WRK-02 Congés et absences
- **Définition** : demandes instruites avec soldes selon les paramètres de l’école. **Initiateur** : personne (demande), R16 (instruction), décideur désigné.
- **Actions** : vérifier le solde, transmettre, appliquer le décompte une fois. **Règle** : au-delà du solde = refus nommé.
- **Exemple** : 18 jours demandés sur un solde de 21 accordés. **Acceptation** : décompte appliqué une seule fois.

### HR-WRK-03 Remplacements
- **Définition** : remplacements préparés datés pour les absences. **Initiateur** : R16/R11.
- **Actions** : préparer l’affectation bornée, soumettre à l’autorité compétente. **Règle** : jamais d’accès par le seul planning RH sans affectation validée.
- **Exemple** : remplacement de 2 créneaux activé à l’accord. **Acceptation** : fin automatique à la date.

### HR-WRK-04 Heures supplémentaires
- **Définition** : heures justifiées transmises à la paie en jointure. **Initiateur** : services/R16.
- **Actions** : déclarer avec justificatif, transmettre avant cutoff. **Règle** : après cutoff = période de régularisation.
- **Exemple** : 3 heures justifiées transmises avant le 25. **Acceptation** : cutoff respecté ou régularisation nommée.

## HR-PAYR · Paie

### HR-PAYR-01 Éléments variables
- **Définition** : variables de paie saisies RH (présences, heures, primes, retenues justifiées). **Initiateur** : R16.
- **Actions** : saisir avant cutoff, transmettre à R12. **Règle** : justificatif exigé au-delà du seuil configuré.
- **Exemple** : prime justifiée transmise le 25/11. **Acceptation** : réception finance tracée.

### HR-PAYR-02 Calcul de paie localisé
- **Définition** : calcul selon les paramètres déclaratifs de l’école, exécuté en jointure finance. **Initiateur** : R12 avec les variables R16.
- **Actions** : calculer, contrôler les écarts, payer une fois par période. **Règle** : référence de période bloquant tout second paiement.
- **Exemple** : paie PAY-2027-01 payée une fois. **Acceptation** : seconde tentative bloquée avant bulletins.

### HR-PAYR-03 Bulletins de salaire
- **Définition** : bulletins émis aux seuls salariés concernés. **Initiateur** : finance en jointure.
- **Actions** : émettre, réémettre sans nouveau paiement. **Règle** : jamais de bulletin pour une période non payée.
- **Exemple** : bulletin de janvier réémis à la demande. **Acceptation** : montant identique à l’émission.

### HR-PAYR-04 Exports déclaratifs
- **Définition** : fichiers déclaratifs au format configuré par l’école, sans contenu réglementaire figé. **Initiateur** : R12/R16 selon la règle conjointe.
- **Actions** : générer avec en-tête de période/périmètre. **Règle** : habilitation paie des deux côtés exigée.
- **Exemple** : export mensuel transmis au destinataire désigné. **Acceptation** : totaux de contrôle inclus.

## HR-HRD · Développement RH

### HR-HRD-01 Recrutement
- **Définition** : besoins, candidatures, entretiens et offres jusqu’à l’embauche décidée. **Initiateur** : R16/services demandeurs.
- **Actions** : déclarer le besoin, entretenir, préparer l’offre (visa). **Règle** : embauche ≠ accès ; compte et affectation suivent leurs circuits.
- **Exemple** : enseignante intégrée le 01/09/2027 en trois actes distincts. **Acceptation** : aucun accès avant affectation.

### HR-HRD-02 Entretiens et évaluations
- **Définition** : entretiens d’embauche consignés et évaluations professionnelles des managers. **Initiateur** : managers/R16 (consignation).
- **Actions** : consigner daté, suivre les échéances. **Règle** : la RH consigne, elle n’invente pas les appréciations.
- **Exemple** : évaluation annuelle consignée par la direction. **Acceptation** : auteur et date affichés.

### HR-HRD-03 Formation continue
- **Définition** : formations suivies et échéances d’habilitation associées. **Initiateur** : R16/personnes.
- **Actions** : déclarer, suivre les expirations. **Règle** : formation expirée = alerte avant l’échéance du poste.
- **Exemple** : formation aux premiers secours renouvelée en avril. **Acceptation** : nouvelle échéance tracée.

### HR-HRD-04 Suivi des habilitations
- **Définition** : habilitations requises par poste (santé, sécurité, métiers) avec échéances. **Initiateur** : R16.
- **Actions** : suivre, alerter, bloquer les affectations concernées après expiration selon la règle. **Règle** : jamais de purge silencieuse.
- **Exemple** : habilitation électrique expirée signalée au service technique. **Acceptation** : affectation bloquée nommément.
