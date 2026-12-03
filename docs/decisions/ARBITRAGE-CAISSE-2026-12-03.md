## Arbitrage caisse — décision technique

Date : 2026-12-03
Projet : MadrassaOS / SMS PRO
Environnement observé : Supabase DEV (sms-pro-dev)

### Décision

Conserver la règle actuelle d’une seule caisse ouverte par établissement. Elle correspond au fonctionnement centralisé exposé par l’écran et est protégée par un index unique partiel sur les sessions ouvertes.

Ne pas déclarer la caisse réconciliée ni prête pour des encaissements réels tant que chaque mouvement en espèces n’est pas rattaché à une session et que la clôture ne calcule pas le solde théorique.

### Constats vérifiés

- school_cash_registers enregistre établissement, ouverture/clôture, utilisateurs et soldes déclarés.
- school_payments enregistre montant, mode, facture et utilisateur ; il n’a pas de cash_register_id.
- La RPC de clôture reçoit le solde déclaré puis clôt la session ; elle ne le compare pas à un total théorique.
- La règle une session ouverte par établissement existe dans l’index et la RPC d’ouverture.

### Politique retenue pour le prochain lot caisse

1. Garder une caisse centrale par établissement et une session ouverte au maximum.
2. Enregistrer le fond initial en centimes.
3. Ajouter une liaison nullable cash_register_id aux paiements. La rendre obligatoire pour les paiements cash après migration contrôlée.
4. Enregistrer paiement cash et rattachement à la session dans la même transaction RPC. Refuser une session fermée, d’un autre établissement ou absente.
5. Calculer à la clôture : fond initial + encaissements espèces − décaissements espèces explicitement validés. Enregistrer l’écart avec son signe.
6. Empêcher la modification des mouvements après clôture, sauf ajustement audité avec motif et auteur.

Les dépenses ne réduisent le solde théorique qu’après implémentation d’un vrai flux de paiement ; une dépense seulement approuvée n’est pas une sortie de caisse.

### Portée et limites

Cette décision ne modifie ni le schéma ni les données DEV. Le prochain changement doit être une migration versionnée, avec stratégie de rattachement historique (NULL sans inventer de caisse), puis tests de concurrence, idempotence, séparation établissement et rapprochement.

Le modèle d’une caisse par établissement est l’arbitrage retenu. L’implémentation reste une clôture déclarative, pas un rapprochement comptable.