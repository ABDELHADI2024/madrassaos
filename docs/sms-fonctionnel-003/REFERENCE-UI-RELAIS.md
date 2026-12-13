# Référence interfaces métier — première livraison
Base 99afe52. Trois variantes du dashboard existant (direction, finance, surveillance), composant serveur commun, liens vers routes existantes, indicateurs issus des requêtes RLS, sections de navigation repliables. Aucun changement SQL. Aucun chiffre fictif. Les droits des liens ne remplacent pas les guards serveur. Les codes surveillance doivent être confirmés sur DEV et les permissions de discipline vérifiées avant fusion. Les modules M01–M14 restent à vérifier dans les liens du dashboard ; les routes désactivées par fonctionnalité sont filtrées. Les rôles non couverts gardent le dashboard historique.
## Relais OpenCode
1. Rebaser si main a évolué, vérifier typecheck, lint, tests et build ; ne pas fusionner si échec.
2. Confirmer codes de rôles, permissions, contexte école/année, dates locales et données réelles. Vérifier les liens avec modules désactivés et accès directs. Vérifier absence de régression pour les autres rôles, mobile, RTL.
3. Recetter les trois profils avec captures et actions réelles. Corriger les écarts avant fusion.
4. Étendre le modèle aux autres profils, en gardant les groupes configurables, les droits individuels et les circuits métier. Ne pas dupliquer le moteur. Compléter les 19+7 profils et portails selon le référentiel.
5. Le composant ne constitue pas une recette des 26 profils. Aucun PASS navigateur ou CI revendiqué à la création de cette branche.
