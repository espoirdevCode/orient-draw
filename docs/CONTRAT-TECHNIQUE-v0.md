# Contrat technique ORIENT Draw — v0

**Statut :** registre, gabarits et premier adaptateur Rough.js implémentés ; animations spécialisées et démonstrateur navigateur restent à compléter.

## Runtime

- JavaScript ESM natif, Node.js 20+ pour les outils et tests.
- Le registre est pur : il ne dépend ni du DOM, ni de Node, ni de Supabase, ni du moteur de leçon. Le renderer navigateur est une couche séparée.
- Les fonctions de dessin restent des fonctions de définition ; l'adaptateur Rough.js sera une couche séparée.

## Définition d'un objet

Champs obligatoires : `cat`, `titre`, `aliases`, `archetype`, `quand`, `jamais-quand`, `box`, `etats`, `defaut`, `draw`.

- Identifiant complet en minuscules, NFC, mots séparés par des tirets ; apostrophes internes françaises acceptées (ex. `ampoule-d'idée`).
- `box` est un objet indexé par état ; chaque valeur est `[largeur, hauteur]`, deux nombres strictement positifs.
- Chaque état doit avoir exactement une boîte ; les états inconnus sont rejetés.
- `draw(g, p, etat)` est obligatoire.
- `animations` surcharge facultativement les capacités `animate-1` à `animate-4` de l'archétype.
- Les alias servent à la recherche et ne remplacent jamais l'identifiant canonique.

## Recherche

- `get(id)` résout un identifiant canonique sans tenir compte de la casse.
- `search(texte)` cherche dans l'identifiant, le titre, les alias et les mots-clés ; la recherche ignore les accents.
- `suggere(texte, limite=5)` classe les objets par couverture des termes saisis. Les ambiguïtés restent visibles.
- `liste()` regroupe les identifiants par catégorie.
- `manifeste()` retourne les métadonnées sérialisables, sans fonctions.

## Opérations de scène

- `dw(id, x, y, options)` construit une demande de dessin.
- `da(nom, animation, options)` cible un objet nommé déjà dessiné. La résolution réelle de ce nom appartient au runtime moteur.
- `gb(id, params)` construit une demande de gabarit. `expandTemplate` déplie cette demande en placements `dw` et métadonnées de composition.

Ces fonctions produisent des opérations structurées ; elles ne dessinent et n'animent rien à elles seules.

## Archétypes

18 archétypes sont déclarés, chacun avec quatre capacités `animate-1` à `animate-4`. Les durées et règles de boucle sont des valeurs par défaut ; les objets peuvent les surcharger dans les limites du validateur.

## Vérifications disponibles

`npm test` exécute les tests natifs Node.  
`npm run check` contrôle le nombre d'archétypes et leurs quatre capacités.

## Limites connues

- Le registre contient maintenant 73 objets répartis en six objets fondamentaux, sept objets informatiques, onze composants spécialisés, trente-quatre objets transversaux prioritaires, neuf dessins explicitement demandés et six objets d'interface TR07.
- L'adaptateur Rough.js révèle les tracés SVG via GSAP ; les animations spécialisées par objet et par archétype restent à implémenter.
- Les 24 gabarits et personnages structurés sont disponibles en v0 ; leurs compositions visuelles complètes et adaptatives restent à implémenter.
- La validation des personnages, des parties, des collisions d'alias et des zones de scène sera renforcée avant la livraison du catalogue.


## Gabarits et personnages v0

Les 24 gabarits du besoin sont enregistrés dans `src/templates/index.js`. `expandTemplate` valide le nombre d'éléments, attribue des ancres et produit des opérations `dw` nommées. Les relations sont des métadonnées structurées destinées au renderer.

`createCharacter` impose une pose, une tenue et une cible. `expandCharacterTemplate` exige que la cible soit un objet effectivement placé dans la scène et vérifie la cohérence entre les deux références.

Voir [GABARITS-PERSONNAGES-v0.md](GABARITS-PERSONNAGES-v0.md) et [RENDERER-ROUGH-v0.md](RENDERER-ROUGH-v0.md). Le renderer v0 dessine les personnages structurés, révèle les tracés et connecte quelques relations ; les variantes visuelles de tous les gabarits, l'anti-chevauchement et l'accessibilité des animations restent à livrer.
