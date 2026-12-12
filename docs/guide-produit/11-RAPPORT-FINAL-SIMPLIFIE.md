# Rapport final simplifié — SMS-FONCTIONNEL-001

## Ce qui fonctionne (prouvé dans l'interface, pas seulement dans le code)
- Les **6 espaces** et **17 rôles** se connectent et travaillent : Super Admin (INT1/INT2), école complète, groupe consolidé, portails enseignant/parent/élève.
- **8 parcours métier complets** : admission→inscription (lien parent créé), devoir enseignant→élève→parent, note publiée→élève+parent, facture→encaissement→parent (4 600/4 600), absence→justificatif→acceptation, message direction→enseignant, document archivé, consolidation groupe.
- **79/79 pages** chargent en réel et sont capturées ; 79 fiches et 18 rapports techniques les décrivent.

## Ce qui a été corrigé pendant la mission
Imports circulaires de l'interface graphique · tableaux qui faisaient planter les pages · création d'année bloquée (statut + droits) · accès enseignant refusé à tort (notes invisibles des parents) · redirections par rôle ignorées · boutons d'action qui ne transmettaient pas leur valeur · listes de membres messagerie vides · **redirection d'invitation propriétaire vers localhost** (cause du `ERR_CONNECTION_REFUSED`) · KPI du groupe cassés · page Membres & Affectations.

## Ce qui manque ou reste simulé
Sécurité et Confidentialité (données de démonstration étiquetées — raccordement **reporté officiellement** à la phase finale), UI de second facteur MFA, menu Groupe dans la navigation, rôles `communication`/`hr` en base, création du compte parent à l'inscription, notifications temps réel.

## Ce qui reste non testé
Environ 150 boutons/filtres/actions fins sur les pages école (les parcours principaux et les actions destructives sur données jetables ont, eux, été exercés : créneau créé+supprimé, tâche créée+terminée, dépense créée+approuvée, matière créée, appel enregistré, recherche élèves). Le flux d'invitation complet par e-mail (réception du lien) n'a pas été rejoué faute de boîte de recette — ses écrans, eux, fonctionnent.

## Volontairement reporté
Durcissement avancé de sécurité · raccordement Security/Privacy · SMS-FONCTIONNEL-002 (non lancée).

## Les quatre indicateurs (à ne pas confondre)
| Indicateur | Valeur | Sens |
|---|---:|---|
| Fonctionnement du périmètre actuel | ~85 % | Ce qui est branché répond ; pages simulées exclues |
| Complétude réelle du produit | ~75 % | Manques listés au §10 |
| Couverture des tests | Pages 100 % · Actions ~25 % · Parcours 100 % | Mesurée, pas estimée |
| Documentation | 100 % | 79 fiches + guide + 79/79 captures |

## Verdict
- **Fonctionnement intégral : non, pas à 100 %** — à cause des deux pages simulées reportées et des actions fines non rejouées. Le cœur métier, lui, est démontré de bout en bout.
- **Connaissance du produit : oui, intégrale** — ce guide + les rapports techniques conservés permettent de comprendre chaque espace, chaque rôle et chaque page sans ouvrir le logiciel.
