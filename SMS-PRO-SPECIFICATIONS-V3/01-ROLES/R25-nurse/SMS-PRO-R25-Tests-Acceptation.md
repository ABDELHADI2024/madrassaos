# SMS-PRO-R25 — Scénarios d’acceptation de l’Infirmier

| ID | Scénario | Résultat attendu |
|---|---|---|
| IN-01 | Passage de 10 h 15 consigné, famille jointe au contact vérifié | Dossier confidentiel à jour, destinataire tracé, suivi programmé |
| IN-02 | Session sans habilitation santé sur le détail d’un passage | États neutres seulement, aucun contenu clinique |
| IN-03 | PAI sans pièce source | Signalé comme incomplet, jamais activé silencieusement |
| IN-04 | Sortie de stock au-delà de la quantité | Refusée, stock jamais négatif |
| IN-05 | Habilitation de l’infirmier expirée | Consignation bloquée, transmission au suivant habilité |
| IN-06 | Élève sans contact d’urgence vérifié | Transmission nominative bloquée avec le motif exact |
