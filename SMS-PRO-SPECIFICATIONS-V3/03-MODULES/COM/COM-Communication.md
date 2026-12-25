# COM — Communication et portails (7 modules, 29 sous-modules)

## COM-PRT · Portail parents

### COM-PRT-01 Tableau de bord enfants
- **Définition** : synthèse par enfant sélectionné (résultats récents, présences, factures, messages). **Initiateur** : système ; utilisateur : parent lié.
- **Actions** : basculer d’enfant (rechargement complet), ouvrir les listes. **Règle** : aucun mélange entre enfants ou écoles.
- **Exemple** : bascule Adam→Lina rechargeant tout le contexte DEMO2. **Acceptation** : aucun chiffre résiduel de l’autre enfant.

### COM-PRT-02 Suivi scolaire
- **Définition** : emploi du temps, ressources, devoirs, notes et bulletins publiés de l’enfant. **Initiateur** : école (publications) ; lecture parent.
- **Actions** : consulter, télécharger le bulletin publié. **Règle** : publiés seulement.
- **Exemple** : bulletin T1 publié lisible par les deux responsables liés. **Acceptation** : note en validation invisible.

### COM-PRT-03 Factures et paiements
- **Définition** : factures des enfants liés, paiements en ligne et reçus. **Initiateur** : finance (émission) ; parent (paiement).
- **Actions** : payer un solde ou un acompte, télécharger les reçus. **Règle** : double paiement bloqué par le solde.
- **Exemple** : solde de 10 000 MAD soldé avec reçu. **Acceptation** : concordance portail/finance le jour même.

### COM-PRT-04 Autorisations parentales
- **Définition** : consentements pour l’enfant concerné seulement. **Initiateur** : école (demande) ; parent (acte).
- **Actions** : lire les pièces, consentir/refuser, accusé. **Règle** : identité confirmée avant l’acte.
- **Exemple** : autorisation de sortie consentie pour Adam seul. **Acceptation** : activité informée pour cet enfant uniquement.

## COM-SPO · Portail élèves

### COM-SPO-01 Emploi du temps
- **Définition** : créneaux publiés de ses classes avec salles et changements datés. **Initiateur** : R11 (publication) ; lecture élève.
- **Actions** : consulter par jour/semaine. **Règle** : ancienne version datée conservée à l’écran de changement.
- **Exemple** : salle changée en mathématiques signalée la veille. **Acceptation** : notification avec les deux versions.

### COM-SPO-02 Devoirs et ressources
- **Définition** : consignes, cahier de texte et ressources de ses classes. **Initiateur** : enseignants ; lecture/dépôt élève.
- **Actions** : ouvrir, déposer avec preuve. **Règle** : dépôts limités à ses devoirs.
- **Exemple** : devoir de fractions déposé avec preuve horodatée. **Acceptation** : fichier refusé = brouillon conservé.

### COM-SPO-03 Résultats publiés
- **Définition** : notes et bulletins publiés le concernant. **Initiateur** : validation R11 (publication).
- **Actions** : consulter, télécharger son bulletin. **Règle** : non publiés invisibles.
- **Exemple** : bulletin T1 en PDF après publication. **Acceptation** : note en validation absente.

### COM-SPO-04 Demandes autorisées
- **Définition** : demandes de l’élève aux rôles compétents selon la configuration. **Initiateur** : élève.
- **Actions** : formuler, suivre la réponse dans la demande. **Règle** : aucun effet automatique sur les services.
- **Exemple** : demande de livre réservé transmise au bibliothécaire. **Acceptation** : réponse tracée dans le fil.

## COM-TPO · Portail enseignants

### COM-TPO-01 Classes attribuées
- **Définition** : classes et matières affectées, remplacements datés inclus. **Initiateur** : R11 (affectations).
- **Actions** : consulter listes et emplois du temps de ses classes. **Règle** : hors affectation = aucun accès.
- **Exemple** : remplacement de 2 créneaux visible puis retiré à échéance. **Acceptation** : accès coupé à la fin datée.

### COM-TPO-02 Appel et notes
- **Définition** : présences des créneaux et saisie des évaluations de ses classes. **Initiateur** : enseignant.
- **Actions** : appeler, saisir (absence ≠ zéro), soumettre. **Règle** : période verrouillée = saisie interdite.
- **Exemple** : série /20 soumise complète à R11. **Acceptation** : hors barème refusé au champ.

### COM-TPO-03 Devoirs et contenus
- **Définition** : consignes, cahier de texte et corrections de ses classes. **Initiateur** : enseignant.
- **Actions** : publier, suivre les rendus, corriger. **Règle** : corrections visibles aux seuls élèves concernés.
- **Exemple** : 24 rendus corrigés et retournés. **Acceptation** : retour lié au bon rendu.

### COM-TPO-04 Communication autorisée
- **Définition** : conversations avec les familles de ses élèves et collègues. **Initiateur** : enseignant.
- **Actions** : écrire dans ses conversations liées. **Règle** : correspondant hors classes refusé.
- **Exemple** : message à la famille d’un élève de 6e A. **Acceptation** : aucune donnée d’autres élèves jointe.

## COM-MSG · Messagerie

### COM-MSG-01 Conversations internes
- **Définition** : échanges entre personnels autorisés par conversations nommées. **Initiateur** : participants désignés.
- **Actions** : écrire, joindre, archiver. **Règle** : participants limités aux rôles concernés.
- **Exemple** : échange direction/R11 sur une série renvoyée. **Acceptation** : aucun tiers ajouté sans trace.

### COM-MSG-02 Échanges parents-école
- **Définition** : fils liés à un enfant entre famille et rôles de l’école. **Initiateur** : parent ou rôle de l’école.
- **Actions** : écrire dans le fil de l’enfant concerné. **Règle** : jamais de données d’un autre enfant dans le fil.
- **Exemple** : justificatif discuté dans le fil d’Adam seul. **Acceptation** : cloisonnement vérifié.

### COM-MSG-03 Modération et signalement
- **Définition** : traitement des échanges signalés selon les règles de l’école. **Initiateur** : R17/direction.
- **Actions** : modérer, archiver avec motif. **Règle** : suppression jamais sans trace pour les rôles habilités.
- **Exemple** : message déplacé vers le fil compétent avec motif. **Acceptation** : historique de modération conservé.

### COM-MSG-04 Pièces jointes
- **Définition** : fichiers joints aux conversations sous droits du destinataire. **Initiateur** : expéditeur autorisé.
- **Actions** : joindre, retirer avant réception selon la règle. **Règle** : pièce hors droit du destinataire refusée.
- **Exemple** : consigne jointe à la classe par l’enseignant. **Acceptation** : pièce d’une autre classe refusée.

## COM-NTF · Notifications multicanales

### COM-NTF-01 E-mails transactionnels
- **Définition** : emails liés aux actes (factures, décisions, dépôts) avec accusés. **Initiateur** : système selon les circuits.
- **Actions** : générer, suivre l’acheminement, relancer les échecs. **Règle** : échec tracé par destinataire, jamais de fausse confirmation.
- **Exemple** : facture émise notifiée, 1 échec relancé. **Acceptation** : journal par destinataire concordant.

### COM-NTF-02 SMS
- **Définition** : messages courts sur les seuls numéros consentis au canal. **Initiateur** : campagnes/notifications configurées.
- **Actions** : envoyer aux consentants comptés. **Règle** : sans consentement SMS, exclusion nommée au récapitulatif.
- **Exemple** : alerte de transport envoyée aux seuls consentants. **Acceptation** : comptages exacts avant envoi.

### COM-NTF-03 Notifications push
- **Définition** : alertes applicatives des portails selon les appareils enregistrés. **Initiateur** : système/R17.
- **Actions** : émettre, accuser. **Règle** : acteur = la personne connectée, jamais un tiers.
- **Exemple** : devoir corrigé notifié à l’élève sur son appareil. **Acceptation** : accusé de lecture tracé.

### COM-NTF-04 Préférences et consentements
- **Définition** : choix par canal et par type, opposables aux envois. **Initiateur** : destinataire (parent/personnel).
- **Actions** : régler, retirer daté. **Règle** : un envoi ne contourne jamais un retrait.
- **Exemple** : retrait SMS pris en compte dès la campagne suivante. **Acceptation** : exclusion vérifiée au récapitulatif.

### COM-NTF-05 Journal d'envoi
- **Définition** : preuve par destinataire (envoyé, échec, relance) consultable par les rôles autorisés. **Initiateur** : système.
- **Actions** : consulter, exporter les métadonnées. **Règle** : jamais de contenu sensible dans les métadonnées exportées.
- **Exemple** : 94 joints, 2 échecs relancés sans doublon. **Acceptation** : totaux concordants.

## COM-CAL · Agenda et événements

### COM-CAL-01 Calendrier scolaire
- **Définition** : périodes, vacances et événements de l’école publiés. **Initiateur** : direction/R17.
- **Actions** : publier versionné. **Règle** : changement notifié aux classes concernées.
- **Exemple** : conseil de classe déplacé, familles informées. **Acceptation** : ancienne date retrouvée au journal.

### COM-CAL-02 Réunions parents-enseignants
- **Définition** : rendez-vous individuels ou collectifs avec convocations nommées. **Initiateur** : secrétariat/enseignants.
- **Actions** : planifier, convoquer, accuser. **Règle** : conflit d’horaire du participant vérifié avant envoi.
- **Exemple** : réunion famille-direction le 22/01 convoquée aux nommés. **Acceptation** : accusés tracés.

### COM-CAL-03 Sorties et événements
- **Définition** : sorties et événements avec autorisations liées (CIRC-14). **Initiateur** : organisateur désigné.
- **Actions** : publier, préparer les listes, clore. **Règle** : participants limités aux consentements requis obtenus.
- **Exemple** : sortie musée avec consentements vérifiés par enfant. **Acceptation** : non-consentis exclus de la liste de départ.

### COM-CAL-04 Inscriptions aux événements
- **Définition** : inscriptions ouvertes/closes avec capacités. **Initiateur** : organisateur ; familles/élèves selon la règle.
- **Actions** : s’inscrire daté, annuler motivé. **Règle** : capacité jamais dépassée en silence.
- **Exemple** : atelier complet basculé en liste d’attente. **Acceptation** : rangs datés affichés.

## COM-SRV · Enquêtes et sondages (ARB-05, ARB-06)

### COM-SRV-01 Questionnaires
- **Définition** : formulaires d’enquête construits par les rôles autorisés. **Initiateur** : R17 (préparation).
- **Actions** : composer, relire les questions sensibles. **Règle** : aucune donnée nominative superflue collectée.
- **Exemple** : questionnaire de rentrée en 8 questions. **Acceptation** : aperçu destinataire avant lancement.

### COM-SRV-02 Campagnes et ciblage
- **Définition** : sélection des destinataires validée par la direction (ARB-05). **Initiateur** : R17 ; visa R10 sur le périmètre.
- **Actions** : cibler par classe/groupe, compter avant envoi. **Règle** : ciblage nominatif journalisé.
- **Exemple** : familles de 6e ciblées, 96 destinataires comptés. **Acceptation** : visa de périmètre tracé.

### COM-SRV-03 Résultats agrégés
- **Définition** : restitutions statistiques sans réponses individuelles. **Initiateur** : système/R17.
- **Actions** : lire les agrégats au-dessus du seuil. **Règle** : cellules sous le seuil masquées.
- **Exemple** : 71 réponses, résultats par question publiés en agrégats. **Acceptation** : aucune réponse individuelle lisible.

### COM-SRV-04 Anonymisation
- **Définition** : seuil minimal par cellule et séparation réponses/identités (ARB-06). **Initiateur** : configuration de l’école.
- **Actions** : définir le seuil, appliquer à chaque restitution. **Règle** : personne ne lève l’anonymat sur des réponses individuelles.
- **Exemple** : cellule de 3 réponses masquée sous un seuil de 5. **Acceptation** : seuil affiché dans la restitution.
