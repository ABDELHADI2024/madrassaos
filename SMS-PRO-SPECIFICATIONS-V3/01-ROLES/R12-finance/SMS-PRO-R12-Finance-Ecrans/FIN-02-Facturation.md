# Facturation

<!--ID:FIN-02-->
<!--NAV:Pages finance-->

`/school/finance/invoices`

Que doit cette famille, au titre de quelles lignes, avec quel solde après avoirs et paiements ?

## Définition et objectif

Émission et suivi des factures scolaires par élève ou par famille selon la règle de l’école : lignes de grille, réductions appliquées, avoirs liés, échéances, documents et reçus.

## Parcours et présentation

Registre des factures filtré par famille, statut et échéance ; détail avec lignes, imputations et avoirs ; émission en brouillon puis émission figée.

Recherche et ordre • Échéance croissante, retard décroissant.

Informations à afficher • Numéro, famille, lignes, total, avoirs, encaissé, solde, échéance, statut.

Téléphone • Cartes facture avec solde en premier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Famille / élève | Oui | Fiches liées aux inscriptions | Élève non inscrit refusé |
| Lignes | Au moins une | Grille publiée, quantité, prix, remise | Ligne hors grille refusée |
| Échéance | Oui | ≥ émission | Antérieure refusée |
| Avoir lié | Si correction | Facture d’origine et motif | Avoir sans origine refusé |
| Référence | Lecture | Séquence unique de l’école | Jamais ressaisie |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer | Brouillon avec simulation des réductions | Aucun envoi |
| Émettre | Fige la pièce et sa référence | Doublon de période même famille signalé |
| Créer un avoir | Pièce liée négative motivée | Solde recalculé, origine intacte |
| Envoyer le document | À la famille par le canal choisi | Destinataires vérifiés |
| Exporter | Registre filtré | Droit d’export factures |

## Règle de décision

Solde = total émis − avoirs validés − encaissements nets imputés. Une facture émise ne se supprime pas : elle se corrige par avoir lié. Une période déjà facturée pour la même famille et le même objet appelle un avoir, jamais une seconde facture identique.

Habilitation • Préparer et émettre : R12 ; avoir sensible : séparation selon les seuils.

Destinataires • Famille à l’émission et à chaque avoir ; direction sur les volumes.

## Permissions, cumul et délégations

L’émission en masse est préparée depuis les grilles publiées ; chaque facture reste une pièce référencée.

## Validation directe et par email

Émission courante directe après aperçu ; campagnes et avoirs sensibles selon les canaux configurés.

## Variantes selon la taille

Petite école : factures par trimestre de l’Owner-financier. Grande école : campagnes par niveau avec contrôles avant émission.

## Exemple de travail

Facture F-2026-1187 : 31 500 MAD émis ; avoir AV-2026-041 de 1 500 MAD (trop-perçu inscription) ; encaissement de 20 000 MAD ; solde 10 000 MAD affiché partout à l’identique.

## Erreurs, notifications, historique et mobile

Échéance avant émission refusée. Double émission même période bloquée avec la pièce existante proposée. Notifications à la famille à chaque pièce. Historique complet. Mobile : cartes facture, détail en panneau.

## Contrôles de recette

1. Émettre deux fois la même période : seconde bloquée, première proposée.
2. Avoir : solde recalculé, facture d’origine inchangée.
3. Trop-perçu : imputation excédentaire bloquée, traitement séparé proposé.
4. Rejouer les cinq essais communs.

## Continuer vers

- FIN-03 · Encaissements
- FIN-04 · Impayés et relances

---

