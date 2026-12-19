# Adaptateur de rendu Rough.js — v0

## Frontière

Le registre et les gabarits restent indépendants du navigateur. Le renderer est une couche navigateur séparée ; il reçoit explicitement :
- un élément SVG racine ;
- un registre d'objets ORIENT Draw ;
- le module Rough.js ;
- GSAP (facultatif pour le tracé progressif et les animations).

Aucune dépendance n'est chargée implicitement par la bibliothèque ; la page de démonstration importe Rough.js et GSAP depuis jsDelivr. Aucun accès à Supabase ou au moteur SKILL n'est effectué.

## Initialisation

```js
import rough from "roughjs";
import { gsap } from "gsap";
import { createRegistry, createRoughRenderer } from "@orient/draw";

const registry = createRegistry(definitions);
const renderer = createRoughRenderer({
  svg: document.querySelector("#scene"),
  registry,
  rough,
  gsap,
  width: 960,
  height: 540,
  seed: 17
});
```

Les objets enregistrés fournissent leur fonction `draw(group, p, etat)`. Le contexte `p` contient les coordonnées, l'échelle, la couleur, l'état, la boîte, la seed et les helpers `O`, `T`, `E` pour les primitives Rough.js et les libellés SVG.

## Opérations

- `drawOperation(dw(...))` dessine un objet et révèle progressivement ses tracés SVG avec GSAP.
- `renderExpanded(expandTemplate(...))` dessine les éléments, les relations déclarées et les connecteurs compatibles avec le gabarit.
- `animate(nom, "animate-1" ... "animate-4")` anime un groupe déjà dessiné.
- `clear()` vide la scène et les références d'objets.

Les personnages structurés sont dessinés nativement : tête, tronc, bras, jambes et indices de tenue. Les poses modifient la géométrie des bras ; la tenue ajoute des traits distinctifs. Le registre contient désormais une entrée dessinée `personne` pour les scènes où l'on souhaite piocher un personnage comme objet. Le renderer accepte aussi un personnage structuré via `options.personnage` ; sa cible doit référencer un objet du registre.

## Tracé progressif et accessibilité

Le reveal anime `strokeDashoffset` des chemins générés par Rough.js. Si GSAP n'est pas fourni, les dessins restent visibles immédiatement. Le renderer ne démarre pas d'animation sans appel explicite à `animate`.

L'intégration du respect de `prefers-reduced-motion`, la pause/reprise liée au moteur de leçon, le plafonnement de deux boucles simultanées et le nettoyage des timelines au changement de beat restent à connecter au runtime consommateur.

## Catalogue fondamental et démonstration

Le catalogue contient 73 dessins : six objets fondamentaux, sept objets informatiques, onze composants spécialisés, trente-quatre objets transversaux prioritaires, neuf dessins explicitement demandés et six objets d'interface TR07. `createFundamentalRegistry()` construit le registre complet prêt à transmettre au renderer. La galerie [galerie.html](../demo/galerie.html) expose les 54 objets des trois derniers lots et permet de changer d'état puis de rejouer le tracé.

La page [`demo/dessins.html`](../demo/dessins.html) compose ces objets avec un personnage qui désigne l'ordinateur. Elle permet de rejouer le tracé, changer l'état de l'écran, animer le clavier et effacer la scène. Elle doit être servie depuis la racine du dépôt (par exemple avec `npx serve .`) afin que les imports ESM locaux fonctionnent.

## Limites v0

- Le catalogue compte 73 objets sur les 623 du référentiel ; la couverture métier complète reste à construire.
- Les connecteurs automatiques ne couvrent que les relations nommées et quelques gabarits séquentiels, cycliques et hiérarchiques.
- Les variantes visuelles des 24 gabarits (fonds, séparateurs, tableaux, pyramides, balance, carte, interface, etc.) restent à compléter.
- Les poses ont une géométrie de base ; les expressions, les gestes fins, les accessoires métier et les postures assises nécessitent encore une revue visuelle.
- Le rendu mobile, le calcul anti-chevauchement et les dimensions réelles par boîte restent à valider dans un navigateur.

Ce module est un premier renderer exploitable, pas une validation de la qualité pédagogique ou artistique finale.
