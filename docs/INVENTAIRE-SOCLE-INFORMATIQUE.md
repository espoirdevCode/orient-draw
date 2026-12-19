# Inventaire du catalogue prioritaire — 19 décembre 2026

## État du registre

Le registre contient **44 objets** :
- 6 objets fondamentaux ;
- 7 objets informatiques ;
- 11 composants spécialisés ;
- 20 objets transversaux issus du classement de priorité de `BESOINS-DESSINS.md`.

## Lot transversal publié

| Identifiant canonique | États |
|---|---|
| `personne` | debout, assise, lève-la-main, marche, pointe, porte-un-objet, parle, réfléchit, inquiète, contente |
| `bulle-de-parole` | vide, parole, question, alerte |
| `flèche` | droite, gauche, double-sens, bloquée |
| `loupe` | repos, grossissement, inspection |
| `casque-de-chantier` | posé, porté |
| `panneau-de-sécurité` | information, danger, interdiction, obligation |
| `registre-et-cahier` | fermé, ouvert, rempli |
| `tableau-de-bord` | vide, mesures, alerte |
| `groupe-de-personnes` | réunion, file-d'attente, cercle, équipe-au-travail |
| `ampoule-d'idée` | éteinte, allumée, idée |
| `client-et-vendeur` | échange, vente-conclue |
| `coche-et-croix` | neutre, validé, refusé |
| `gants-de-protection` | posés, enfilés |
| `graphique-en-courbe` | axes, courbe-tracée, point-surligné |
| `livre-de-loi` | fermé, ouvert |
| `mètre-ruban` | rangé, mesure |
| `calculatrice` | éteinte, saisie, résultat |
| `tampon` | encre, validé |
| `facture` | brouillon, émise, payée |
| `soleil` | lever, midi, coucher |

## Décision de compatibilité des identifiants

Le besoin métier utilise des noms français avec apostrophes, notamment `ampoule-d'idée`. Le validateur initial rejetait les apostrophes alors que le référentiel les exige. Le motif d'identifiant accepte désormais les apostrophes internes (droite ou typographique), sans autoriser les espaces, les caractères spéciaux isolés ni les tirets en bordure.

Les anciens identifiants déjà publiés ne sont pas renommés afin de ne pas casser les références existantes. Les nouvelles entrées reprennent les identifiants canoniques du référentiel.

## Démonstration

- Galerie : [galerie.html](../demo/galerie.html) — 31 objets spécialisés et transversaux.
- Source du lot : [prioritaires.js](../src/objects/prioritaires.js).
- Registre : [index.js](../src/objects/index.js).

## Preuves techniques exécutées dans cette session

- Construction du registre : **44 définitions acceptées**.
- Manifeste : **44 entrées**.
- États parcourus : **98**.
- Dessin de chaque état : **1 305 primitives générées**, aucune exception.
- Recherche : loupe, ampoule, mètre ruban et graphique en courbe résolus par alias.

**À faire avant de qualifier la livraison de validée :** exécuter `npm test`, `npm run check`, puis ouvrir la galerie dans un navigateur et contrôler les dessins à différentes largeurs. Ces commandes n'ont pas été exécutées dans un environnement Node complet pendant cette session.
