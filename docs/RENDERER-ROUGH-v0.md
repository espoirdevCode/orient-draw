# Adaptateur de rendu Rough.js — v0

## Frontière

Le registre et les gabarits restent indépendants du navigateur. Le renderer est une couche navigateur séparée ; il reçoit explicitement :
- un élément SVG racine ;
- un registre d'objets ORIENT Draw ;
- le module Rough.js ;
- GSAP (facultatif pour le tracé progressif et les animations).

Aucune dépendance n'est chargée implicitement et aucun accès à Supabase ou au moteur SKILL n'est effectué.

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

Les personnages structurés sont dessinés nativement : tête, tronc, bras, jambes et indices de tenue. Les poses modifient la géométrie des bras ; la tenue ajoute des traits distinctifs. Le personnage est rendu même si le registre ne contient pas encore d'entrée `personne`, mais sa cible doit être un objet du registre.

## Tracé progressif et accessibilité

Le reveal anime `strokeDashoffset` des chemins générés par Rough.js. Si GSAP n'est pas fourni, les dessins restent visibles immédiatement. Le renderer ne démarre pas d'animation sans appel explicite à `animate`.

L'intégration du respect de `prefers-reduced-motion`, la pause/reprise liée au moteur de leçon, le plafonnement de deux boucles simultanées et le nettoyage des timelines au changement de beat restent à connecter au runtime consommateur.

## Limites v0

- Aucun catalogue d'objets concrets n'est encore enregistré : le renderer ne peut afficher que les définitions réellement fournies par le registre, plus les personnages structurés.
- Les connecteurs automatiques ne couvrent que les relations nommées et quelques gabarits séquentiels, cycliques et hiérarchiques.
- Les variantes visuelles des 24 gabarits (fonds, séparateurs, tableaux, pyramides, balance, carte, interface, etc.) restent à compléter.
- Les poses ont une géométrie de base ; l'assise détaillée, les mains, les gestes fins et les accessoires métier nécessitent une itération de revue visuelle.
- Le rendu mobile, le calcul anti-chevauchement et les dimensions réelles par boîte restent à valider dans un navigateur.

Ce module est un premier renderer exploitable, pas une validation de la qualité pédagogique ou artistique finale.
