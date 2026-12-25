# SMS-PRO-R05 — Scénarios d’acceptation du Responsable financier du groupe

| ID | Scénario | Résultat attendu |
|---|---|---|
| RF-01 | Consolidation égale au plafond du mandat | Validée par R05 |
| RF-02 | Consolidation un centime au-dessus du plafond | Transmise à R02, aucune validation locale |
| RF-03 | Validation de sa propre écriture | Refus de séparation, écriture conservée pour un autre valideur |
| RF-04 | Total multi-devises sans règle de conversion | Refus explicite, aucun chiffre mixte |
| RF-05 | Période non clôturée | État « provisoire » sur tableau, écriture et export |
| RF-06 | Écart transmis/solde justifié par le R12 | Justification datée versée, consolidation validable avec écart joint |
| RF-07 | École sans consentement finance | Exclue des lignes et de l’en-tête d’export nommément |
| RF-08 | Double validation simultanée | Une seule écriture publiée, second clic = même résultat |
| RF-09 | Accès Admissions/RH/pédagogie individuelle par R05 | Refus, zéro donnée |
| RF-10 | Révocation du mandat pendant une validation | Validation refusée, écriture réaffectée à R02 |
