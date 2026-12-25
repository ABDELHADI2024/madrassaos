# SMS-PRO-R21 — Circuits métier du Personnel

## Exécuter une tâche

1. Ouvrir une mission attribuée et vérifier la date limite.
2. Signaler un blocage ou joindre la preuve du travail effectué.
3. Notifier le demandeur, qui clôture la tâche ou demande une reprise.

Contrôle : une tâche ne confère aucun accès implicite au dossier dont elle parle.

```diagram
Ouvrir la mission et vérifier l'échéance | R21 · ST-01
→
Exécuter, signaler un blocage ou joindre la preuve | R21
→
Notifier le demandeur | R21 → demandeur
→
Clôture ou reprise demandée | Demandeur
```
