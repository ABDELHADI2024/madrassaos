# SMS PRO · DEV00
## Décision de démarrage
Développer et tester en local sur une base isolée et jetable, peuplée exclusivement de données fictives. Ne pas connecter le code Next.js au projet Supabase existant en supposant que son schéma convient. Ne pas promouvoir de déploiement. Cette livraison prépare les travaux, elle ne modifie ni le dépôt, ni la base, ni les hébergements.

## État vérifié le 24 décembre 2026
| Élément | Constat | Limite |
|---|---|---|
| GitHub | ABDELHADI2024/madrassaos, main observée au commit 894fbcdf343c80ae8dd74e9578573a0972ecffa3 | Réactualiser la référence avant développement |
| Application web | apps/web, Next.js déclaré ^15.2.0, client Supabase serveur et contexte école et groupe | La version résolue et la compilation n’ont pas été vérifiées |
| Interface HTML | sms-pro-html contient notamment owner.html, supabase-client.js et config.js | Conserver le rendu et le parcours comme référence, vérifier chaque action avant réutilisation |
| Vercel | Équipe legrandeal-5422, projet madrassaos, domaine madrassaos.vercel.app, framework Next.js, Node 26.x | Le déploiement de production dpl_tBUyaySrZozpn4RvNFqjQ24dbAFG est READY. La racine, la provenance Git et la base réellement jointe ne sont pas prouvées par ces métadonnées |
| Supabase | School MANAGMENT- SMS, référence kvncfhvalheiyahyrlzd, 66 tables publiques avec RLS activée | Référence trouvée dans la configuration HTML. Aucune validation de l’efficacité des politiques ni du contenu des tables |
| Ancienne référence DEV | jnqxiggbzpbrbuydvlwf ne figure pas parmi les projets accessibles dans ce contrôle | Ne jamais la remplacer implicitement par le seul projet disponible |
| Cahier | AUD09, 262 fiches, 146 écrans, 27 rôles, 20 circuits, 19 recettes | Les chemins sont les cibles du cahier. Aucun écran classé fonctionnel sur cette seule base |

## Écart entre le code et le catalogue
Sur 16 sélections statiques de six fichiers, 69 couples relation et colonne distincts ont été relevés. Le contrôle SQL joint exécuté en lecture seule sur le catalogue public a retourné 23 écarts, soit cinq relations absentes et 18 colonnes absentes ou non visibles dans cinq relations présentes. Une relation manquante est comptée une fois. Cela ne prouve pas une panne du site actuellement servi.
| Dépendance | Examen nécessaire avant adaptation |
|---|---|
| platform_admins | Comparer platform_memberships et les habilitations. Ne pas accorder un privilège depuis un seul indicateur de profil |
| academic_years | Vérifier le référentiel des années et son historique. La présence de schools.active_year ne démontre pas la gestion de plusieurs années |
| saas_owner_invitations | Distinguer l’invitation, la prise en charge, l’activation directe et le mandat. Ne pas simuler un envoi |
| group_school_links | Vérifier la relation de rattachement et le consentement par domaine. Un identifiant de groupe seul ne suffit pas |
| saas_plans | Rapprocher le catalogue d’offres et les abonnements sans déduire les droits à partir du seul libellé du plan |
| schools, profiles, audit_logs, school_groups, group_memberships | Voir 01-Comparaison.csv. Les noms active_modules et enabled_modules, ou organization_id et group_id, ne sont pas interchangeables sans validation des données et de leur portée |

Le script 03-Controle-lecture.sql reproduit le contrôle sur cette sélection figée. Une requête adaptée au schéma local peut supprimer une dépendance. Dans ce cas actualiser la liste des références utilisées au lieu de créer une table pour obtenir un compteur nul. Les types, contraintes, clés étrangères, fonctions, politiques et migrations restent à vérifier dans DEV01.

## Architecture cible proposée
1. Garder le dépôt existant. Utiliser apps/web comme candidat principal pour la logique applicative et préserver sms-pro-html pour la comparaison. Vérifier la source réellement déployée avant tout changement de routage. Préserver les conventions visuelles validées.
2. Authentifier une seule identité. Sur chaque requête, résoudre les affiliations actives côté serveur, puis le rôle choisi, l’école, le domaine et l’année. Si un seul contexte est disponible, ouvrir directement l’espace. Si plusieurs sont valides, proposer Mes rôles sans cumuler les visas. Ne jamais agir au nom d’un parent ou d’un élève par simple changement de rôle.
3. Appliquer DG-01. Commencer par la couverture, l’isolation et les protections obligatoires. Résoudre ensuite les règles de groupe sous mandat, les dérogations approuvées, puis le paramétrage local. Conserver la version et l’origine de chaque décision. Toute opération non autorisée explicitement reste fermée.
4. Contrôler chaque opération dans l’application et dans la couche d’accès aux données. Vérifier les politiques par cas autorisés et refusés, y compris les accès directs. Ne pas exposer de secret serveur au navigateur. La remise d’un export exige un contrôle distinct à la livraison.
5. Distinguer brouillon, soumission, décision et exécution. Si visa exigé, conserver au moins un canal actif. Les canaux direct et email portent la même version. La première décision valide ferme les autres tentatives. En cas de retrait ou d’expiration, recontrôler avant enregistrement. Journaliser le résultat sans écrire les secrets ou les informations cliniques.
6. Utiliser des migrations versionnées, testées par reconstruction locale et contrôle du retour arrière sur copie isolée. Détecter les doubles soumissions. Garder des jeux de données fictives reproductibles séparés des migrations métier.

## Environnements et responsabilités
| Environnement | Autorisé pour le prochain lot | À tenir hors du lot |
|---|---|---|
| Local | Branche locale isolée, Supabase local si disponible, messagerie interceptée, tests automatisés | Toute donnée réelle ou connexion de secours à une base distante |
| Prévisualisation | Préparer la liste des variables et le protocole de vérification | Aucun envoi vers GitHub, aucun déploiement tant que la cible et les données isolées ne sont pas vérifiées |
| Supabase connecté et production | Lecture des métadonnées déjà effectuée | Écritures, réinitialisation, migrations, création de branche payante, changement de clés ou de domaine |

L’agent local peut réaliser DEV01 sur Windows suivant la mission jointe. Le contre-contrôle consiste à relire le diff et les preuves, vérifier les refus et rejouer les tests disponibles. Le propriétaire tranche les décisions métier qui restent ouvertes. Le présent lot n’a lancé aucun agent externe.

## Lots proposés
| Lot | Travail | Critère de sortie |
|---|---|---|
| DEV00 | Référentiel et architecture | Catalogue d’écarts, matrice de traçabilité et procédure de reprise |
| DEV01 | Socle local, identité, affiliations et isolation | Construire la base de test, prouver le changement de rôle, la révocation et le refus inter-écoles. Fermer les dépendances utilisées ou bloquer proprement |
| DEV02 | Demandes personnelles de congé et de dépense | CIRC-12 et CIRC-15, A04 et A05. Démontrer offre de service personnelle sans donner accès à la gestion globale |
| DEV03 | Super Admin INT1 | Du prospect à la facture et à l’encaissement sans double imputation |
| DEV04 | Super Admin INT2 et couverture | CIRC-01, création contrôlée, ouverture interne puis portails distincts |
| DEV05 | Owner, postes, mandats et DG-01 | Révocation immédiate sans perte du poste, visa indépendant, dérogation bornée |
| DEV06 | Admissions et dossiers | Une candidature acceptée crée une seule inscription |
| DEV07 | Pédagogie, vie scolaire et enseignant | Affectations, appel, notes et diffusion des résultats sous contrôle |
| DEV08 | Finance scolaire | Émission, encaissement, avoir et export rapprochés |
| DEV09 | Administration, RH, documents et communication | Séparation des responsabilités et audiences revérifiées |
| DEV10 | Services, santé et logistique | Capacité contrôlée, aucune double consommation, confidentialité sanitaire |
| DEV11 | Groupe scolaire | CIRC-20, retrait du consentement avant téléchargement |
| DEV12 | Portails parent et élève | Accès limité aux enfants liés ou au compte élève, aucun export interdit |
| DEV13 | Recette intégrée et adaptation mobile | Rejouer les 27 rôles, 20 circuits et 19 recettes avec preuves et corrections |
| DEV14 | Préparation de mise en service | Source et cible prouvées, sauvegarde et restauration vérifiées, autorisation de promotion séparée |

Le lot principal d’un écran indique sa responsabilité de réalisation, pas l’ordre obligatoire de toutes ses dépendances. DEV02 peut utiliser des fixtures locales minimales pour les écoles et mandats avant DEV04 et DEV05. Les 16 étapes historiques du projet restent le cadre métier. Ce découpage technique est proposé pour le développement web.

## Premier scénario de bout en bout
Données fictives locales DEMO1 et DEMO2. Un salarié R21 de DEMO1 reçoit la capacité de déposer sa propre demande. Il ne voit pas celle d’un collègue. R12 prépare une dépense, R16 instruit les congés. Ahmed R10 dispose d’un mandat sur les dépenses de tiers strictement sous 10 000 MAD à DEMO1. Tester 9 999, 10 000 et 10 001 MAD sous budget suffisant. Tester aussi le retrait entre ouverture et confirmation, le rejet d’un double clic, la conservation du poste et l’absence de pouvoir à DEMO2. Un visa indépendant ne peut être donné par son demandeur sous une autre fonction. Pour un congé, interdire deux débits pour les mêmes dates.
## Décisions en attente
A01 et A02 restent distinctes des 24 principes DG-01. Proposition de réserver une école en brouillon avant signature et de faire remettre le premier mandat groupe par R01 contrôlé. En attendant, ces deux opérations restent désactivées. Elles ne bloquent pas les tests isolés sur des écoles fictives existantes.

## Mode d’emploi
Le ZIP DEV00 contient le cahier AUD09 d’origine, le présent document, le prompt de mission, les tableaux CSV et la requête de catalogue. La requête est fournie pour traçabilité, aucune manipulation SQL manuelle requise. Les feuilles de recette indiquent NON TESTÉ par défaut. Ne les modifier qu’avec une preuve reproductible. La prochaine mission ne déploie rien.
