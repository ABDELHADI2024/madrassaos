# 00 — Référence qualité R01 : ce que les dossiers R02 à R27 doivent reproduire

> Document de pilotage de la mission SMS-PRO-SPECIFICATIONS-FONCTIONNELLES-V3.
> Il décrit les caractéristiques concrètes du livrable de référence
> `SMS-PRO-R01-Super-Admin-V3.html` / `.md` (lu intégralement : 2 114 lignes Markdown,
> 30 articles HTML) et des trois fiches profondes du V2
> (« Nommer un responsable », « Définir les autorisations »,
> « Déléguer et reprendre une responsabilité », lignes 89 à 261 du V2).
> Il ne recopie pas le contenu du Super Admin : il fixe le niveau de qualité,
> l’organisation et la précision à appliquer à chaque autre métier.

## 1. Ce qui fait la qualité de R01

### 1.1 Une question par écran, jamais un titre seul

Chaque fiche d’écran ouvre par une question d’utilisateur réelle :
« Que doit payer le client de la plateforme ? »,
« Comment renouveler sans interrompre ni doubler le service ? ».
Cette question est le contrat de la fiche : le lecteur sait immédiatement
quelle décision la page doit permettre de prendre. Les dossiers R02–R27
reproduisent ce patron : chaque écran commence par sa question, sa route
officielle ou marquée **ROUTE CIBLE PROPOSÉE**, et son code stable
(BP-…) lorsqu’il existe dans le référentiel.

### 1.2 Sept rubriques fixes par écran

R01 applique la même ossature à ses 27 écrans :

1. **Parcours et présentation** — ce que voit la personne, dans quel ordre :
   bandeau, cartes, listes, panneaux, comportement téléphone.
2. **Champs et contrôles** — tableau à quatre colonnes
   (Champ · Requis · Format ou source · Si le contrôle échoue) avec messages
   d’erreur littéraux entre guillemets.
3. **Boutons et effets** — tableau Commande · Résultat attendu.
4. **Règle de décision** — la règle métier en toutes lettres, avec ses formules,
   puis deux lignes imposées : *Habilitation* et *Destinataires*.
5. **Exemple de travail** — un cas fictif cohérent.
6. **Contrôles de recette** — trois essais propres à l’écran, plus le renvoi
   aux cinq essais transversaux communs.
7. **Continuer vers** — les écrans suivants par référence cliquable.

Les dossiers V3 conservent cette ossature et ajoutent, dans la même fiche,
les rubriques que la mission exige explicitement par écran lorsque R01 les
traitait seulement dans ses pages de repères : variantes petite école /
grande école / groupe, cumul et délégations applicables à l’écran,
canal email/directe applicable, notifications nominales, erreurs et cas
particuliers, historique, documents et exports, mobile détaillé.
Aucune rubrique n’est « traitée » par sa seule présence : chacune contient
du contenu vérifiable ou la mention motivée **NON APPLICABLE — justification**.

### 1.3 Le cas filé DEMO1

R01 suit un seul scénario fictif d’un bout à l’autre :
prospect → accord 12 000 MAD → facture → encaissement 4 000 MAD →
avoir 1 000 MAD → solde 7 000 MAD → ouverture → support.
Les montants se recollent d’une fiche à l’autre ; le lecteur peut vérifier
la cohérence. V3 fait de même avec un environnement fictif unique
(groupe Horizon Démonstration, écoles DEMO1 et DEMO2, école indépendante
Atlas Démonstration ; Ahmed, Salma, Nadia, Youssef, Sara, Adam),
réutilisé dans les 26 dossiers, et chaque rôle R02–R27 raconte comment
le même dossier traverse son poste.

### 1.4 Des règles, pas des intentions

Exemples caractéristiques de R01, à reproduire en nature :

- Formules explicites : « Solde = total émis − avoirs validés −
  encaissements nets imputés » ; taux de départ avec cas « Non calculable »
  si la base est nulle.
- Transitions d’état nommées : Bouillon → Soumis → Accepté → En vigueur ;
  Ouvert → En traitement → Attente du client → Résolu → Clos.
- Refus sans divulgation : une référence d’une autre école affiche la
  restriction, jamais le titulaire ni le montant.
- Anti-doublon : « Deux clics sur Convertir aboutissent à une seule fiche »,
  reprise après panne sans dupliquer pièce, compte ou paiement.
- Séparation des concepts répétés partout : décision / exécution /
  notification ; activation d’un module / permission individuelle ;
  invitation / propriété ; ticket / preuve.

### 1.5 Les pages de repères portent les règles transversales

R01 ouvre par trois articles de repères (Mission et parcours ;
Droits et décisions ; Règles et arbitrages) qui définissent une fois :
première connexion, trois tailles d’organisation, interdits du rôle,
matrice des opérations, les deux interrupteurs par opération,
décision-exécution-notification, contrat commun aux écrans, cinq essais
transversaux, arbitrages assumés, origine et suivi, grille des 30 critères.
Les fiches d’écran y renvoient précisément au lieu de répéter.
Chaque dossier V3 reproduit ces trois repères adaptés au rôle :
identité et cycle de vie, responsabilités et interdits, délégations et
seuils chiffrés du rôle, contrat commun du rôle, grille des 30 critères
avec le lieu exact où chaque critère est vérifiable.

### 1.6 Le HTML de R01 : présentation à reproduire à l’identique

Analysé dans le fichier livré :

- Page autonome, un seul fichier, aucune ressource externe obligatoire,
  aucun backend, ouverture par double-clic.
- Barre latérale fixe 315 px blanche, liseré `#dce4ed`, accent sarcelle
  `#087f78`, encre `#164456` pour les en-têtes de tableaux, fond de page
  `#f4f7fb`, cartes blanches bordées radius 16 px, typographie système
  16 px/1,6, titres resserrés.
- Recherche plein texte dans la barre latérale (normalisation sans accents),
  navigation filtrée avec groupes, un article visible à la fois,
  boutons Précédente/Suivante, liens internes par code BP,
  compteur « R01 · Écran n / 27 », bouton Sommaire sur mobile (< 850 px),
  lignes de tableau défilantes sur petit écran.
- Impression : « Imprimer la fiche » et « Imprimer tout » (saut de page
  par article), tableaux en mode clair à l’impression.
- Les schémas métier sont des tableaux et des listes lisibles sans code brut.

V3 reproduit ce gabarit (CSS repris du fichier R01) en y ajoutant uniquement
ce que la mission impose : schémas SVG autonomes pour les circuits
(aucun Mermaid brut en HTML, aucune dépendance externe), identification
du rôle et de l’écran, retour à la fiche principale du rôle.

### 1.7 Complément V2 : la profondeur des trois fiches atelier

Les trois fiches Owner du V2 fixent le niveau de détail des formulaires
et des boutons, supérieur sur ce point aux fiches d’écran R01 :

- Colonnes du registre énumérées avant le formulaire.
- Chaque champ décrit : source, obligation, dépendance, valeur interdite.
- Chaque bouton décrit avec sa conséquence sur les autres écrans.
- État avant/après, décisions nommées, destinataires et preuve.
- Exemples chiffrés aux bornes : délégation strictement inférieure à
  10 000 MAD — 9 999 MAD passe, 10 000 MAD remonte à l’Owner,
  10 001 MAD est refusé hors plafond ; effet d’une révocation en session
  ouverte ; droit conservé par un autre rôle.

Tout formulaire V3 (nomination, autorisation, délégation, et, par extension,
chaque formulaire d’écran) atteint ce niveau : les 20 précisions par champ
de la mission §09 et les conséquences de chaque clic de la mission §10.

## 2. Ce qu’il ne faut pas reproduire aveuglément

- **Champs génériques répétés.** Certaines fiches R01 réutilisent les mêmes
  lignes de champs (offre/abonnement) sans que chaque ligne soit propre
  au métier de l’écran. V3 décrit les champs réellement nécessaires à
  l’écran du rôle traité.
- **Matrice en langage souple.** R01 écrit « Selon droit ». V3 utilise les
  états imposés par la mission (AUTORISÉ, INTERDIT, CONDITIONNEL,
  SUR DÉLÉGATION, SUR VALIDATION, NON APPLICABLE, À ARBITRER) avec la
  condition exacte de chaque case conditionnelle.
- **Routes présumées.** R01 cite des chemins du cahier maître. V3 distingue
  toujours : chemin documenté dans le référentiel, ou
  **ROUTE CIBLE PROPOSÉE** explicite.
- **Exemples non bornés.** R01 donne de bons exemples chiffrés mais ne
  teste pas toujours les bornes (montant égal au seuil, date d’effet,
  session ouverte). V3 suit le patron atelier : valeur juste au-dessous,
  à la borne, juste au-dessus, avant/après révocation.

## 3. Standard minimum d’une fiche V3 prête pour examen

1. Un propriétaire d’école comprend la fonction à la première lecture.
2. Un nouvel employé sait quoi faire, dans quel ordre, avec quel bouton.
3. Un designer peut construire l’écran sans deviner une colonne ni un champ.
4. Un développeur connaît le résultat de chaque clic, y compris double clic,
   panne et reprise.
5. Les permissions sont explicites par action, avec périmètre et plafond.
6. Le décideur, le suppléant, les destinataires et la preuve sont nommés.
7. La petite école (Owner seul), la grande école et le groupe sont traités.
8. Un testeur peut vérifier chaque résultat attendu sans interprétation.

Toute fiche qui échoue à l’un de ces points est reprise avant marquage
PASS_DOC dans la matrice des 7 860 contrôles.
