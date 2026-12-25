# SEC — Sécurité et traçabilité (4 modules, 18 sous-modules)

## SEC-IAM · Identités et accès

### SEC-IAM-01 Authentification
- **Définition** : connexion unique par personne, contrôles exigés par la politique de la plateforme. **Initiateur** : la personne.
- **Actions** : se connecter, changer de contexte sans nouvelle connexion (« Mes rôles »). **Règle** : un rôle ne supplée jamais une identité manquante.
- **Exemple** : Ahmed change de contexte Owner→Directeur sans reconnexion. **Acceptation** : contexte revérifié à chaque action sensible.

### SEC-IAM-02 Rôles par établissement
- **Définition** : adhésions datées personne×école×rôle avec états. **Initiateur** : Owner/direction selon le rôle.
- **Actions** : attribuer, suspendre, révoquer bornés. **Règle** : une adhésion ne vaut que pour son école.
- **Exemple** : adhésion DEMO1 refusée sur DEMO2. **Acceptation** : refus sans divulgation.

### SEC-IAM-03 Permissions granulaires
- **Définition** : droits par action et périmètre avec sources affichées. **Initiateur** : Owner/R13 dans les bornes.
- **Actions** : comparer avant/après, appliquer après visa requis. **Règle** : blocage explicite local prime sur autorisation générale.
- **Exemple** : export retiré sur un rôle mais conservé par délégation datée. **Acceptation** : source restante expliquée à l’écran.

### SEC-IAM-04 Accès multi-écoles
- **Définition** : contextes multiples d’une même personne sans mélange de périmètres. **Initiateur** : système (« Mes rôles »).
- **Actions** : changer de contexte avec brouillon proposé à la sauvegarde. **Règle** : aucun chargement croisé pendant la bascule.
- **Exemple** : bascule DEMO1→DEMO2 vidant l’affichage précédent. **Acceptation** : aucune donnée résiduelle visible.

### SEC-IAM-05 Sessions et révocation
- **Définition** : effet immédiat des suspensions/révocations sur les sessions ouvertes. **Initiateur** : autorité de nomination.
- **Actions** : révoquer, voir les envois suivants refusés. **Règle** : les décisions déjà exécutées restent au journal.
- **Exemple** : validation tentée après révocation refusée en session ouverte. **Acceptation** : brouillon irréalisable au titre retiré.

## SEC-AUD · Audit et preuves

### SEC-AUD-01 Journal des actions
- **Définition** : preuves horodatées (auteur, rôle, contexte, objet, version, motif, résultat). **Initiateur** : système.
- **Actions** : consulter en lecture seule, filtrer par périmètre. **Règle** : jamais de réécriture ; correction = nouvelle décision tracée.
- **Exemple** : restriction de mandat retrouvée avec avant/après. **Acceptation** : modification d’entrée impossible par URL.

### SEC-AUD-02 Historique des validations
- **Définition** : chaîne demande→décision→exécution avec canaux et versions. **Initiateur** : système.
- **Actions** : relire par référence de demande. **Règle** : une modification significative invalide les liens antérieurs visibles comme tels.
- **Exemple** : double validation simultanée résolue en une décision. **Acceptation** : seconde tentative = même résultat rendu.

### SEC-AUD-03 Exports d'audit
- **Définition** : extraits masqués filtrés, droit distinct et tracé. **Initiateur** : Owner/auditeur selon les périmètres.
- **Actions** : apercevoir les lignes, confirmer, télécharger. **Règle** : aucun secret, aucune donnée hors périmètre.
- **Exemple** : extrait janvier sans aucun lien d’invitation. **Acceptation** : l’export crée sa propre trace.

### SEC-AUD-04 Alertes de sécurité
- **Définition** : signaux (accès hors périmètre, escalades, exports sensibles) routés aux autorités compétentes. **Initiateur** : système.
- **Actions** : accuser, qualifier, transmettre tracé. **Règle** : l’alerte ne corrige rien seule.
- **Exemple** : tentative d’écriture au journal journalisée comme alerte. **Acceptation** : routage complet visible.

## SEC-PRV · Confidentialité

### SEC-PRV-01 Classification des données
- **Définition** : niveaux (publique, interne, sensible, santé/paie) gouvernant les accès. **Initiateur** : Owner/R13 dans les règles.
- **Actions** : classer les objets selon le référentiel configuré. **Règle** : déclasser du sensible exige le visa prévu.
- **Exemple** : dossier de santé classé « sensible » par construction. **Acceptation** : accès refusé sans habilitation même en lecture.

### SEC-PRV-02 Consentements et finalités
- **Définition** : consentements familiaux et finalités déclarées des traitements. **Initiateur** : familles (actes), école (déclaration des finalités).
- **Actions** : recueillir, retirer daté, appliquer aux usages futurs. **Règle** : retrait sans réécriture du passé.
- **Exemple** : retrait du consentement photo appliqué aux publications suivantes. **Acceptation** : historique versionné.

### SEC-PRV-03 Rétention et suppression
- **Définition** : durées de conservation configurées par catégorie, purges tracées. **Initiateur** : Owner/plateforme selon les catégories.
- **Actions** : configurer, purger avec motif et liste avant confirmation. **Règle** : jamais de purge silencieuse d’historique protégé.
- **Exemple** : purge annuelle listée et confirmée avant exécution. **Acceptation** : journal de purge conservé.

### SEC-PRV-04 Droits des personnes
- **Définition** : accès, rectification et demandes des personnes concernées traités par les rôles désignés. **Initiateur** : la personne/famille ; traitement par l’école.
- **Actions** : enregistrer la demande, transmettre au responsable désigné, tracer la réponse. **Règle** : le portail n’expose que les données du demandeur lié.
- **Exemple** : demande de rectification de coordonnées transmise au secrétariat. **Acceptation** : réponse tracée sans divulgation tiers.

### SEC-PRV-05 Accès aux données sensibles
- **Définition** : habilitations distinctes (santé, paie) indépendantes du rôle général. **Initiateur** : Owner (attribution), autorité externe (habilitation).
- **Actions** : vérifier l’habilitation à chaque accès, journaliser les ouvertures sensibles selon la règle. **Règle** : rôle élevé ≠ habilitation sensible.
- **Exemple** : Owner sans habilitation santé refusé sur un contenu clinique. **Acceptation** : états neutres seuls visibles.

## SEC-BCP · Continuité et sauvegardes (ARB-21 à 24)

### SEC-BCP-01 Sauvegardes
- **Définition** : sauvegardes pilotées par la plateforme sur mandat de continuité, rapports par école (ARB-21).
- **Actions** : suivre les rapports de réussite (dates, périmètre, état). **Règle** : jamais d’archives brutes multi-écoles remises à une école.
- **Exemple** : rapport mensuel « sauvegarde réussie » pour DEMO1. **Acceptation** : aucune donnée d’une autre école dans le rapport.

### SEC-BCP-02 Restauration testée
- **Définition** : tests sur copies isolées/démonstration ; restauration réelle validée par l’Owner avec plan daté (ARB-22).
- **Actions** : tester, planifier (perte acceptée, reprise sans doublon). **Règle** : jamais de restauration silencieuse.
- **Exemple** : test trimestriel consigné, plan école joint. **Acceptation** : exercice tracé et daté.

### SEC-BCP-03 Disponibilité et incidents
- **Définition** : statuts et communications d’incident par école (ARB-23).
- **Actions** : afficher les statuts internes, reprendre les opérations interrompues sans doublon. **Règle** : reprise par référence unique des demandes.
- **Exemple** : panne en cours d’encaissement reprise une seule fois. **Acceptation** : aucun doublon de pièce après reprise.

### SEC-BCP-04 Plan de continuité
- **Définition** : plan plateforme + volet école validé par l’Owner, exercice annuel (ARB-24).
- **Actions** : valider le volet école, consigner les exercices. **Règle** : lecture R07 pour le contrôle hors crise.
- **Exemple** : exercice d’une journée sans portail consigné en mars. **Acceptation** : leçons et responsables datés.
