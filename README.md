# ORIENT Draw

Bibliothèque centrale de dessins pédagogiques réutilisables pour ORIENT SKILL.

> Source de vérité des objets dessinés, de leurs états, de leurs animations et des gabarits de composition. Le moteur de cours consomme cette bibliothèque ; il ne la définit pas.

## Objectif

Permettre aux auteurs de cours et au moteur de :
- trouver un dessin adapté à une intention pédagogique ;
- afficher un objet dans un état explicite ;
- animer cet objet uniquement lorsque la narration décrit le changement ;
- composer plusieurs objets dans des mises en page cohérentes ;
- réutiliser les mêmes dessins entre les leçons et les modules.

## Principes non négociables

1. Pas de dessin sans justification pédagogique (`quand` / `jamais-quand`).
2. Dessin progressif Rough.js, trait après trait ; GSAP intervient après le tracé.
3. Identifiants complets en français, normalisés NFC ; alias FR/EN réservés à la recherche.
4. Une seule source de vérité dans ce dépôt ; les kits consommateurs sont synchronisés depuis celui-ci.
5. Aucun changement imposé au lecteur SKILL existant pendant la construction de la bibliothèque.
6. États explicites, boîtes exactes par état et rendu déterministe avec seed stable.
7. Personnages toujours engagés dans une action et reliés à une cible.
8. Optimisation Android d'entrée de gamme et connexion lente : pas de bitmap embarqué, dégradé, ombre ou flou.

## Architecture cible

```text
orient-draw/
├── src/                     # Source ESM consommée par le navigateur
│   ├── objects/              # Objets pédagogiques par domaine
│   ├── registry/             # Registre, recherche et validation
│   ├── archetypes/           # 18 archétypes × 4 capacités
│   ├── templates/            # Compositions pédagogiques
│   ├── characters/           # Personnages, poses et cibles
│   └── render/               # Adaptateur Rough.js + GSAP
├── tools/
│   ├── gen-catalogue.js
│   ├── check-dessins.js
│   └── sync-dessins.js
├── docs/
│   ├── ORIENT-API-DESSINS-SPEC.md
│   ├── BESOINS-DESSINS.md
│   ├── BRIEF-BIBLIOTHEQUE-DESSINS.md
│   └── ORIENT-PLAN-MAITRE-v2.md
├── demo/
│   └── dessins.html
└── README.md
```

L'arborescence est une cible de conception : elle sera ajustée après inventaire complet des objets et des contraintes du moteur. Les fichiers générés (catalogue, fiche de pioche, manifeste) ne seront jamais édités manuellement.

## Contrat d'API visé

- `dw` : dessiner un objet dans un état donné.
- `da` : animer un objet déjà dessiné.
- `gb` : déployer un gabarit de composition en opérations primitives validables.

Les opérateurs historiques du lecteur restent compatibles. Leur adaptation est hors du périmètre de ce dépôt tant que la bibliothèque autonome n'est pas construite et validée.

## Décisions et plan d’exécution

- [ADR-0001 — Source unique et frontière d’exécution](docs/ADR-0001-source-unique.md) tranche les anciennes références à `ORIENT-SKILL-MODULE/dessins/` : ce dépôt est canonique ; les kits sont des consommateurs synchronisés.
- [Plan de réalisation — Phase 0](docs/PLAN-PHASE-0.md) décrit l’audit, les lots, les parcours et les preuves attendues.

## Plan de livraison

- **Phase 0 — Fondations** : registre, contrat, archétypes, gabarits, personnages, validateur autonome, outils et démonstrateur.
- **Phase 1 — Socle** : objets prioritaires et gabarits nécessaires aux parcours de référence.
- **Phase 2 — Couverture métier** : livraison des familles par vagues, avec contrôle automatisé et revue visuelle.
- **Phase 3 — Extensions** : nouvelles activités interactives, uniquement après évolution explicite du moteur consommateur.

Une phase n'est déclarée terminée qu'avec preuves : contrôles automatisés, inventaire cohérent, démonstration visuelle et rapport de livraison.

## Hors périmètre initial

- Refonte du moteur ORIENT SKILL en production.
- Modification des leçons, de `index.html`, de `config.js` ou du CSS existant.
- Connexion ou migration automatique de la base de données.
- Génération manuelle des catalogues qui doivent être produits par les outils.

## Catalogue généré

- [Catalogue complet](docs/CATALOGUE.md) : objets, états, archétypes et états par défaut.
- [Fiche de pioche](docs/FICHE-PIOCHE.md) : déclencheurs, usages et limites pédagogiques.
- Manifeste machine : `src/objects/manifeste.json`.
- Régénérer les trois fichiers : `npm run catalogue`.
- `npm run check` vérifie aussi que le manifeste est synchronisé avec le registre.

## État

La source unique, le registre, les gabarits, les personnages et le premier renderer sont en place. Le catalogue fondamental et une démonstration navigateur sont maintenant publiés ; la validation visuelle multi-navigateurs reste à effectuer.

## Socle technique v0

Le premier socle ESM est en place :
- registre pur avec `def/get/search/suggere/liste/manifeste` ;
- validation des identifiants, états et boîtes géométriques par état ;
- 18 archétypes déclarés avec quatre capacités chacun ;
- constructeurs d’opérations structurées `dw`, `da` et `gb` ;
- tests natifs Node et contrôle du contrat des archétypes.

Voir [le contrat technique v0](docs/CONTRAT-TECHNIQUE-v0.md) et [le renderer Rough.js v0](docs/RENDERER-ROUGH-v0.md). Le catalogue contient maintenant 73 objets enregistrés : 6 objets fondamentaux, 7 objets informatiques, 11 composants spécialisés et 34 objets transversaux prioritaires, 9 dessins de référence et 6 objets d'interface TR07 couvrant les personnages, documents, sécurité, gestion, mesure, santé et transport. La galerie [galerie.html](demo/galerie.html) expose les 60 dessins spécialisés et transversaux avec sélection d'état et rejeu du tracé. La scène [dessins.html](demo/dessins.html) reste la démonstration narrative de composition. La couverture des 623 objets du besoin global n'est pas achevée ; la bibliothèque doit être étendue par familles et validée visuellement avant synchronisation dans les kits.

## Gabarits et personnages v0

Le dépôt contient les 24 gabarits, un contrat de personnage structuré et 73 objets pédagogiques enregistrés. Le renderer Rough.js dessine les personnages, les objets enregistrés et les relations nommées sous forme de connecteurs. Les compositions spécialisées des 24 gabarits restent à compléter.

Voir [le contrat gabarits/personnages](docs/GABARITS-PERSONNAGES-v0.md) et les tests [templates.test.js](tests/templates.test.js) et [objects.test.js](tests/objects.test.js).
