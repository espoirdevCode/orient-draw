# Plan de réalisation — ORIENT Draw, phase 0

**Date :** 19-12-2026  
**Statut :** plan d’exécution initial ; les constats ci-dessous décrivent l'état du dépôt avant l'implémentation.

## 1. Objectif

Construire dans `orient-draw` une bibliothèque autonome vérifiable : registre, contrat `dw/da/gb`, 18 archétypes × 4 capacités d’animation, gabarits, personnages, outils de génération/validation et démonstrateur. Les kits existants restent intacts.

## État actualisé au 19-12-2026\n\nLe socle ESM, le registre, les 18 archétypes, les 24 gabarits, les personnages, le renderer Rough.js, les outils de contrôle, la galerie et 67 objets sont désormais présents. La synchronisation vers les kits, les animations spécialisées et la revue visuelle navigateur restent à réaliser. Les constats d'audit ci-dessous sont conservés comme photographie historique de l'état initial.\n\n## 2. Constats d’audit initial

- Le dépôt contient uniquement `README.md` et quatre documents de spécification dans `docs/`.
- Aucun `package.json`, module source, test, outil ou démonstrateur n’est présent.
- Le dépôt est public, branche par défaut `main`, et l’accès GitHub permet l’écriture.
- Le corpus annonce 623 objets, 18 archétypes, 314 modules, 1 729 leçons et 9 719 scènes. Les 623 objets constituent le périmètre de couverture final, pas une raison de coder 623 dessins avant d’avoir validé le contrat.
- Contradiction résolue par ADR-0001 : `orient-draw` est la source canonique ; les kits ne reçoivent que des copies générées.
- Les documents donnent des exigences parfois divergentes (ex. ancienne API avec `an`, nouvelle API `da`; anciennes boîtes simples, nouvelles boîtes par état). Le contrat de référence est la spécification `ORIENT-API-DESSINS-SPEC.md`, complétée par les besoins. Toute incompatibilité résiduelle doit être explicitée dans le contrat avant intégration.

## 3. Architecture proposée

- JavaScript ESM natif ; modules de bibliothèque compatibles navigateur et Node.
- Node.js 20 ou supérieur pour les outils ; aucun framework ni bundler obligatoire au départ.
- Séparation stricte : définitions/registre purs, primitives d’animation, adaptateur de rendu Rough.js/GSAP, outils Node, démonstrateur navigateur.
- Dépendances Rough.js et GSAP fournies par l’environnement de rendu ou déclarées explicitement dans l’adaptateur ; aucune dépendance implicite dans le registre.
- Aucun accès réseau, base de données, Supabase ou modification des kits dans la phase 0.

## 4. Parcours de développement et états

1. Développeur/auteur ouvre le dépôt → README et contrat expliquent comment lancer les contrôles.
2. Ajout d’une définition → validation immédiate du schéma, des états, des boîtes, de l’archétype et de la justification pédagogique.
3. Génération → manifeste, catalogue et fiche de pioche sont reconstruits de façon déterministe.
4. Démonstration → chargement, sélection d’objet, sélection d’état, animation, état vide et erreur visible.
5. Échec d’un dessin ou d’une animation → erreur localisée avec identifiant et propriété ; aucun fallback silencieux vers un objet différent.
6. Environnement sans réseau / connexion lente → outils et démo locaux ; pas de chargement d’images externes nécessaire au rendu de base.

## 5. Lots d’implémentation

### Lot 0A — Contrat et socle
- ADR-0001, package ESM minimal, conventions, schémas et fixtures.
- Formaliser les noms exacts des 18 archétypes et les signatures de `dw`, `da`, `gb`.
- Définir les coordonnées, unités, boîtes par état, seed et règles de validation.

### Lot 0B — Registre et recherche
- `def/get/search/suggere/liste/manifeste`.
- Normalisation Unicode NFC et recherche insensible à la casse/aux accents.
- Détection des doublons d’identifiants et collisions d’alias ; résultats ambigus conservés, jamais choisis arbitrairement.

### Lot 0C — Archétypes et animations
- 18 archétypes × 4 capacités nommées.
- Primitives d’animation partagées et nettoyage/pause/reduced-motion.
- Tests de contrat et de déterminisme ; aucune animation ne doit dessiner un élément définitif hors du tracé autorisé.

### Lot 0D — Gabarits et personnages
- Définition structurée des gabarits de composition recensés dans les besoins.
- Dépliage de `gb` en opérations primitives validables.
- Personnages composés d’un corps, d’une pose, d’une tenue et d’une cible/action ; personnage isolé rejeté à la livraison.

### Lot 0E — Outils et démonstrateur
- Génération déterministe du manifeste JSON, du catalogue et de la fiche de pioche.
- Validateur strict : identifiants, alias, états, boîtes, fonctions, références, animations, personnages et gabarits.
- Synchronisation en mode simulation par défaut ; aucune écriture dans les kits sans option explicite et inventaire de destination.
- Démonstrateur local présentant les objets, états, animations, erreurs et préférences de mouvement.

## 6. Critères de validation

- Tests unitaires : registre, recherche accentuée, alias, ambiguïtés, doublons, états inconnus, boîtes manquantes, seed stable.
- Tests d’intégration : `dw` retourne une opération traçable ; `da` cible un objet déjà déclaré ; `gb` se déplie en opérations valides.
- Génération répétée : sorties identiques octet pour octet.
- Démonstrateur : aucun objet ne dépend d’une image réseau ; erreurs et état vide compréhensibles ; navigation clavier et tactile utilisables.
- Compatibilité : fixtures des opérateurs historiques et des règles de géométrie ; aucune modification de TR01/TR07 à ce stade.
- Vérifications locales à exécuter : type/syntaxe si applicable, lint, tests, génération propre, build de démonstration. Les résultats seront rapportés avec les commandes et sorties réelles.
- Aucun statut de phase ne sera déclaré « terminé » tant que les contrôles et la revue visuelle ne sont pas prouvés.

## 7. Fichiers visés (lots suivants)

`package.json`, `src/registry/`, `src/archetypes/`, `src/templates/`, `src/characters/`, `src/runtime/`, `tools/`, `tests/`, `demo/`, plus la documentation du contrat.

## 8. Hors périmètre

- Modification du moteur, CSS, index, config ou leçons TR01/TR07.
- Synchronisation réelle vers les kits avant validation de la bibliothèque et demande explicite.
- Écriture en base Supabase, intégration au backend Adonis ou migration du produit Skill.
- Activités interactives nouvelles (`pick`, `menu`, `état`, `mesure`, etc.) avant une phase d’évolution du moteur consommateur.
