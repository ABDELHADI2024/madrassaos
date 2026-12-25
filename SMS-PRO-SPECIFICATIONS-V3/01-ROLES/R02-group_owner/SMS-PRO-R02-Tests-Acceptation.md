# SMS-PRO-R02 — Scénarios d’acceptation du Propriétaire du groupe

Scénarios rédigés pour la recette future du produit. Ils ne sont pas
présentés comme exécutés. Données fictives : groupe Horizon
Démonstration, DEMO1, DEMO2, Atlas Démonstration ; Karim (R02), Salma (R05).

| ID | Scénario | Étapes | Résultat attendu |
|---|---|---|---|
| RA-20-01 | Rattachement total consenti | R02 demande effectifs + finances ; l’Owner accepte tout en directe | École active ; lignes effectifs et finances au tableau de bord ; trace complète au journal |
| RA-20-02 | Consentement partiel | L’Owner accepte les effectifs, refuse les finances avec motif | Seuls les effectifs remontent ; aucun montant de l’école en ligne ni en total ; refus conservé |
| RA-20-03 | Refus total | L’Owner refuse avec motif | Aucune donnée ne remonte ; demande close ; l’école reste indépendante |
| RA-20-04 | Retrait en session ouverte | Salma a la finance ouverte ; DEMO2 retire son consentement ; Salma actualise et exporte | DEMO2 absente ; lien mémorisé en refus sans donnée ; export limité à DEMO1 |
| RA-20-05 | Double décision simultanée | L’Owner accepte en directe pendant qu’un email identique est ouvert | Une seule activation ; la seconde tentative affiche le même résultat, sans doublon |
| RA-20-06 | Email expiré puis renvoi | Lien de consentement expiré ; R02 renvoie un lien | Ancien lien inutilisable ; seule la nouvelle version peut être consentie |
| RA-20-07 | Mandat restreint | R02 retire DEMO2 du mandat de Salma | Ses tableaux et exports perdent DEMO2 immédiatement ; son compte et son autre école sont inchangés |
| RA-20-08 | Auto-attribution refusée | R02 tente de s’attribuer `group_owner` ou de révoquer son dernier mandat sans relève | Refus explicite ; configuration inchangée |
| RA-20-09 | Politique et dérogation datée | Politique effet 01/10 ; dérogation 01/10–15/10 accordée à DEMO1 | Règle commune appliquée hors dérogation ; reprise automatique le 16/10 |
| RA-20-10 | Total multi-devises refusé | Demander un total MAD + EUR sans règle de conversion | Refus « Consolidation monétaire impossible » ; aucun chiffre mixte |
| RA-20-11 | Export périmètre changé | Aperçu, puis retrait d’une école, puis Exporter | Récapitulatif relu excluant l’école ; fichier sans cette école |
| RA-20-12 | Accès hors groupe | Session d’un autre groupe ou sans rôle de groupe sur `/group/finance` | Refus serveur ; zéro donnée d’un autre groupe |
| RA-20-13 | Audit immuable | Tenter de modifier une entrée via l’URL directe | Refus ; journal inchangé ; trace de la tentative selon la politique |

Critères transversaux : chaque scénario est rejoué en double clic, en
changement de contexte « Mes rôles » avec panneau ouvert, et sur écran de
375 px, conformément aux cinq essais communs du dossier R02.
