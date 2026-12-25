# SMS-PRO-R19 — Scénarios d’acceptation du Surveillant

| ID | Scénario | Résultat attendu |
|---|---|---|
| SV-01 | Retard de 8 h 02 signalé en 6e B | Transmis au R18 avec heure et motif, état « en attente » |
| SV-02 | Second signalement du même créneau par l’enseignant | Rapproché du premier, deux sources conservées, aucun doublon |
| SV-03 | Valider une absence par R19 seul | Impossible, refus explicite |
| SV-04 | Appeler une classe hors affectation | Refus, classe absente des choix |
| SV-05 | Corriger un signalement après instruction R18 | Complément seulement, décision intacte |
| SV-06 | Incident sans faits datés | Signalement refusé au champ |
| SV-07 | Export des présences | Limité à ses classes affectées |
