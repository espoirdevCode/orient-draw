# Inventaire du socle informatique — 19 décembre 2026

## État publié

Le registre ORIENT Draw contient **24 objets** :
- 6 objets fondamentaux ;
- 7 objets informatiques déjà présents ;
- 11 objets spécialisés ajoutés dans `src/objects/systemes-et-reseau.js`.

## Catalogue spécialisé ajouté

| Identifiant | Objet | États |
|---|---|---|
| `ecran` | Écran d’ordinateur | allumé, éteint |
| `unite-centrale` | Unité centrale | arrêtée, en fonctionnement |
| `routeur-wifi` | Routeur Wi-Fi | connecté, déconnecté |
| `cable-ethernet` | Câble Ethernet | branché, débranché |
| `serveur-informatique` | Serveur informatique | actif, arrêté |
| `carte-mere` | Carte mère | complète |
| `disque-ssd` | Disque SSD | normal |
| `base-de-donnees` | Base de données | vide, remplie |
| `navigateur-web` | Navigateur web | page ouverte, chargement |
| `editeur-de-code` | Éditeur de code | code visible |
| `corbeille-informatique` | Corbeille de l’ordinateur | vide, contient des fichiers |

Chaque définition comporte un titre, des alias, des mots-clés, une justification pédagogique, un archétype, des états, une boîte par état et une fonction de dessin Rough.js.

## Accès et démonstration

- Registre : `createFundamentalRegistry()`.
- Export public : `SYSTEMES_RESEAU_OBJECTS`.
- Galerie interactive : [demo/galerie.html](../demo/galerie.html).
- Scène narrative : [demo/dessins.html](../demo/dessins.html).

La galerie charge Rough.js et GSAP depuis un CDN. Le module de dessin reste utilisable sans GSAP, mais le tracé progressif n’est alors pas animé.

## Validation effectuée dans cette session

- Compilation syntaxique du module de catalogue : réussie.
- Vérification de l’émission de primitives pour chaque état des 11 objets : réussie.
- Construction du registre avec les 24 définitions : réussie.
- Recherche des alias « routeur Wi-Fi », « motherboard », « éditeur de programmation » et « corbeille » : résultats attendus.

**Non effectué :** exécution de `npm test`, `npm run check` et revue visuelle dans un vrai navigateur. L'environnement de travail ne permettait pas de cloner GitHub pour lancer ces commandes. Ne pas considérer la livraison visuelle comme validée tant que ces vérifications n'ont pas été exécutées.
