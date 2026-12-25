# SMS-PRO-R07 — Scénarios d’acceptation de l’Auditeur du groupe

| ID | Scénario | Résultat attendu |
|---|---|---|
| RA-01 | Modifier une entrée du journal par URL directe | Refus + alerte journalisée, preuve inchangée |
| RA-02 | Exporter la finance ou les admissions | Refus ; seul l’export d’audit est ouvert |
| RA-03 | Mandat vérifié à sa date (restriction du 10/01, exports des 09/01 et 11/01) | Constat conforme avec les trois références |
| RA-04 | Action hors mandat valable à sa date | Anomalie qualifiée transmise à R02, aucune correction par R07 |
| RA-05 | Constat sans référence d’entrée | Transmission impossible |
| RA-06 | Extrait d’audit témoin | Aucun secret, aucune donnée individuelle, en-tête de filtre présent |
| RA-07 | Publication d’annonce ou validation tentée par R07 | Refus explicite sur chaque domaine |
| RA-08 | Entrée d’un auteur révoqué | Lisible avec son rôle d’époque |
| RA-09 | Cumul opérationnel du même périmètre | Zones contrôlées exclues du périmètre d’audit de la personne |
