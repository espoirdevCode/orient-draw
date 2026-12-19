# Inventaire du catalogue ORIENT Draw — 19 décembre 2026

## État du registre

Le registre contient **73 objets** :
- 6 objets fondamentaux ;
- 7 objets informatiques ;
- 11 composants spécialisés ;
- 34 objets transversaux et 9 dessins explicitement demandés issus du classement de priorité de `BESOINS-DESSINS.md`.

## Lot transversal publié

| Identifiant canonique | États |
|---|---|
| `personne` | debout, assise, lève-la-main, marche, pointe, porte-un-objet, parle, réfléchit, inquiète, contente |
| `bulle-de-parole` | vide, texte, réponse, parole, question, alerte |
| `flèche` | droite, gauche, double-sens, bloquée, apparaît, pulse |
| `loupe` | loin, sur-un-détail, repos, grossissement, inspection |
| `casque-de-chantier` | posé, porté |
| `panneau-de-sécurité` | interdiction, danger, obligation, secours, information |
| `registre-et-cahier` | fermé, ouvert, ligne-ajoutée, rempli |
| `tableau-de-bord` | vide, indicateurs, mesures, alerte |
| `groupe-de-personnes` | réunion, file-d'attente, cercle, équipe-au-travail |
| `ampoule-d'idée` | éteinte, allumée, idée |
| `client-et-vendeur` | accueil, conseil, négociation, échange, vente-conclue |
| `coche-et-croix` | coche, croix, neutre, validé, refusé |
| `gants-de-protection` | posés, enfilés |
| `graphique-en-courbe` | axes, courbe-tracée, point-surligné |
| `livre-de-loi` | fermé, ouvert |
| `mètre-ruban` | enroulé, déroulé, rangé, mesure |
| `calculatrice` | éteinte, calcul, saisie, résultat |
| `tampon` | posé, appuyé, encre, validé |
| `facture` | vierge, remplie, payée, impayée, brouillon, émise |
| `soleil` | lever, midi, coucher |



## Deuxième lot transversal publié

| Identifiant canonique | États |
|---|---|
| `multimètre` | éteint, mesure-tension, mesure-courant, mesure-résistance |
| `camion` | vide, chargé, roule, en-panne |
| `document-pdf` | fermé, ouvert, signé |
| `lavabo-et-savon` | vide, eau-qui-coule |
| `carnet-de-santé` | fermé, ouvert, vaccin-coché |
| `contrat` | brouillon, signé, rompu |
| `lunettes-et-bouchons-de-protection` | portés |
| `balance-de-décision` | pour, contre |
| `cadenas` | ouvert, fermé, forcé |
| `budget` | vide, recettes, dépenses, déficit |
| `gilet-de-sécurité` | porté, visible |
| `pile-de-pièces-et-billets` | petite, grande |
| `balance-de-justice` | équilibre, penche-gauche, penche-droite |
| `masque-de-protection` | posé, porté |

Source : [prioritaires-suite.js](../src/objects/prioritaires-suite.js).

- Source du deuxième lot : [prioritaires-suite.js](../src/objects/prioritaires-suite.js).



## Dessins explicitement demandés par les modules

| Identifiant | États |
|---|---|
| `réservoir` | vide, plein, niveau-bas, fuite |
| `bâtiment` | terrain-vide, fondations, murs, toit, fini |
| `panneau-solaire` | nuit, jour, ombré, incliné |
| `mur-peint` | brut, enduit, peint, défaut |
| `pot-de-peinture` | fermé, ouvert, vide |
| `eniac` | arrêté, en-calcul, panneaux-allumés |
| `corps-humain` | repos, mouvement, zone-surlignée, vue-des-organes |
| `cerveau` | au-repos, en-activité, zone-surlignée |
| `neurone` | repos, signal |

Source : [explicites.js](../src/objects/explicites.js).



## Objets d'interface et de réseau pour TR07

| Identifiant | États |
|---|---|
| `boulier` | repos, addition, résultat |
| `fenêtre-de-logiciel` | active, réduite, agrandie, fermée |
| `menu-démarrer` | fermé, ouvert, arrêt-selectionné |
| `barre-des-tâches` | vide, application-ouverte, notification |
| `paramètres` | accueil, wifi, affichage, son |
| `réseau-informatique` | deux-machines, local, internet |

Source : [tr07-interfaces.js](../src/objects/tr07-interfaces.js).

## Décision de compatibilité des identifiants

Le besoin métier utilise des noms français avec apostrophes, notamment `ampoule-d'idée`. Le validateur initial rejetait les apostrophes alors que le référentiel les exige. Le motif d'identifiant accepte désormais les apostrophes internes (droite ou typographique), sans autoriser les espaces, les caractères spéciaux isolés ni les tirets en bordure.

Les anciens identifiants déjà publiés ne sont pas renommés afin de ne pas casser les références existantes. Les nouvelles entrées reprennent les identifiants canoniques du référentiel.

## Démonstration

- Galerie : [galerie.html](../demo/galerie.html) — 60 objets spécialisés et transversaux.
- Source du premier lot : [prioritaires.js](../src/objects/prioritaires.js).
- Registre : [index.js](../src/objects/index.js).

## Preuves techniques exécutées dans cette session

- Construction du registre : **73 définitions acceptées**.
- Manifeste : **73 entrées**.
- États parcourus : **210**.
- Dessin de chaque état des 49 objets prioritaires, explicites et interface : **1 906 primitives générées**, aucune exception.
- Recherche : loupe, ampoule, mètre ruban et graphique en courbe résolus par alias.

**À faire avant de qualifier la livraison de validée :** exécuter `npm test`, `npm run check`, puis ouvrir la galerie dans un navigateur et contrôler les dessins à différentes largeurs. Ces commandes n'ont pas été exécutées dans un environnement Node complet pendant cette session.
