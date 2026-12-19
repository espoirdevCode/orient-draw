# BRIEF · Bibliothèque de dessins ORIENT (à envoyer à Claude)

> Objectif : une **bibliothèque de dessins à la craie**, partagée par tous les modules,
> avec **états + animation pour chaque objet**, des **noms complets et non ambigus**,
> et la règle **« pas de dessin sans raison, toujours tracé à la craie »**.

---

## A. Fichiers à envoyer

### A1 — Indispensables (le socle à lire avant de coder)

| # | Fichier | Chemin | Pourquoi |
|---|---|---|---|
| 1 | Plan maître contenu | `code/ORIENT-SKILL-MODULE/ORIENT-plan-maitre-agent-contenu.md` | La règle absolue : 5‑8 beats, 140‑260 mots, dessins/beat, géométrie, `x`, `w` |
| 2 | Plan maître TR01 | `code/ORIENT-SKILL-MODULE/ORIENT-TR01/PLAN-MAITRE-AGENT-ORIENT.md` | Variante du plan propre au module |
| 3 | **Moteur** | `code/ORIENT-SKILL-MODULE/ORIENT-TR01/engine/orient-engine.js` | Opérateurs `b o a ln pc ph f fo fi cl ge ms kb tw mn im an x w`, tracé `rev()`, style `O()/T()/SK`, sélecteur d'images Commons |
| 4 | CSS moteur | `code/ORIENT-SKILL-MODULE/ORIENT-TR01/engine/orient-engine.css` | Thème craie (à **ne pas modifier**) |
| 5 | **Validateur** | `code/ORIENT-SKILL-MODULE/ORIENT-TR01/tools/validate-lesson.js` | Règles exactes : géométrie, mots, activités — à **étendre** pour le nouveau code `dw` |
| 6 | Build | `code/ORIENT-SKILL-MODULE/ORIENT-TR01/tools/build-lesson.js` | Assemble `_src` → `lessons/Lnn.js` |
| 7 | Scènes de référence | `code/ORIENT-SKILL-MODULE/ORIENT-TR01/lessons/_src/L01/S01.js` … `S06.js` | Exemple **au standard** : c'est ainsi qu'un dessin s'écrit aujourd'hui, en dur |
| 8 | Démo d'animation | `code/ORIENT-SKILL-MODULE/ORIENT-TR01/engine/orient-engine.js` (fonction `anim`, op `an`) | Seule animation existante (`boot`) — à généraliser |
| 9 | Demandes ouvertes | `code/ORIENT-SKILL-MODULE/ORIENT-TR01/ENGINE-REQUESTS.md` | Ce qui est déjà réclamé : menu de démarrage, animation d'objet, clic souris |

### A2 — Contrepois qui ne doit **pas** casser

| # | Fichier | Pourquoi |
|---|---|---|
| 10 | Kit TR07 **complet** : `engine/`, `tools/`, `index.html`, `config.js`, `lessons/L01.js`…`L08.js`, `exam.js` | 8 leçons déjà écrites avec les dessins d'origine : la migration doit les garder **valides à l'identique** |

### A3 — Périmètre (ce qui doit pouvoir être dessiné)

| # | Fichier | Pourquoi |
|---|---|---|
| 11 | `code/ORIENT-SKILL-MODULE/ORIENT Catalogue complet des modules (1).xlsx` | Liste des modules (TR01‑TR21, SOC, ADM, AGR, IND…) → **catégories de dessins à prévoir** |
| 12 | `code/ORIENT-SKILL-MODULE/lecons_scenes_catalogue (1).xlsx` | Titres de leçons et de scènes → **besoins de dessins par leçon** |
| 13 | Extrait texte des deux xlsx (si Claude ne lit pas xlsx) : `C:\Users\espoi\AppData\Local\Temp\opencode\catalogue_modules.txt` et `catalogue_lecons.txt` | Mêmes contenus, déjà extraits (script Python zipfile/XML) |

### A4 — Contexte utile (secondaire)

| # | Fichier | Pourquoi |
|---|---|---|
| 14 | `code/ORIENT-SKILL-MODULE/ORIENT-TR01/index.html` + `config.js` | Portée de l'écran, polices, `W_INT/W_EXAM/PASS` |
| 15 | `code/rapports/rapport-19-12-2026.md` | État actuel de L01 (0 erreur / 0 avertissement) à ne pas dégrader |

---

## B. Prompt à envoyer à Claude (copier/coller)

```text
TU CRÉES LA BIBLIOTHÈQUE DE DESSINS DU PROJET ORIENT.

CONTEXTE
ORIENT est un réseau d'orientation et de formation pour la jeunesse congolaise.
Chaque module (TR01…TR21, SOC, ADM, AGR…) est un « kit » autonome : un dossier
avec engine/, tools/, lessons/, index.html. Les leçons sont des scènes dessinées
à la craie (style rough.js, hachures, aucun dégradé, aucune ombre, aucun flou —
règle de perf : Android bas de gamme sur 3G). Le contenu est en français, niveau
collégien/lycéen.

AUJOURD'HUI, les dessins sont codés en dur dans chaque scène (opérateurs b, o, a,
ln, pc, ph, f, fo, fi, cl, ge, ms, kb, tw, mn). Cela ne scale pas : des dizaines
de leçons × des dizaines de scènes. Tu vas créer UNE bibliothèque partagée.

1. STRUCTURE — dossier par catégorie, une source de vérité unique

  ORIENT-SKILL-MODULE/
  ├── dessins/                      ← LA BIBLIOTHÈQUE (source unique, racine module)
  │   ├── index.js                  ← registre : def/get/search/liste/manifeste
  │   ├── informatique.js
  │   ├── sante-corps.js
  │   ├── nature-meteo.js
  │   ├── batiment-terrain.js
  │   ├── energie-electricite.js
  │   ├── industrie-machine.js
  │   ├── personne-animal.js
  │   ├── outils-bureau.js
  │   └── symboles-notions.js
  ├── engine/dessins/               ← copie servie par le kit (voir sync, point 7)
  ├── tools/gen-catalogue.js        ← régénère dessins/CATALOGUE.md depuis la lib
  ├── tools/check-dessins.js        ← échoue si un nom référencé n'existe pas
  ├── tools/sync-dessins.js         ← copie dessins/ dans chaque kit TRxx
  └── dessins/CATALOGUE.md          ← GÉNÉRÉ, jamais écrit à la main

2. IDENTIFIANTS — NOMS COMPLETS, JAMAIS D'ABRÉVIATION

  Règle non négociable : l'id est un nom complet en minuscules, mots séparés
  par des tirets, ni abréviation ni acronyme (sauf nom propre historique : eniac).
  Un id doit être compréhensible seul, sans contexte, parce qu'un même début de
  mot peut vouloir dire mille choses.

    ✅ ordinateur-de-bureau      ✅ ordinateur-portable      ✅ processeur
    ✅ cerveau                   ✅ réservoir                ✅ panneau-solaire
    ✅ bâtiment                  ✅ neurone                 ✅ peinture
    ❌ pc-port   ❌ cerv   ❌ proc   ❌ bat   ❌ res   ❌ neo

  Les formes courtes existent mais uniquement en ALIAS de recherche :
    aliases: ["pc", "computer"]         pour ordinateur-de-bureau
    aliases: ["laptop", "portable"]     pour ordinateur-portable
    aliases: ["cpu"]                    pour processeur
  Recherche FR + EN obligatoire : DW.search("cerveau"), DW.search("brain").

3. FORMAT D'UNE ENTRÉE — dessin + états + animation

  DW.def("ordinateur-portable", {
    cat: "informatique",
    titre: "Ordinateur portable",
    aliases: ["laptop", "portable", "portable computer"],
    box: [240, 170],                    // bbox exacte à l'échelle 1 (pour le validateur)
    ancre: "center",
    etats: ["eteint", "allume", "chargement", "page-ouverte"],
    defaut: "eteint",
    // dessin : TOUT en craie, via les helpers du moteur (O, T, rough)
    draw(g, p, etat) { ... },           // p = {x, y, s, c, O, T, E, seed}
    // animation : chaque objet a la sienne, dans la lib
    anim(g, p, etat) { ... }            // timeline GSAP, réutilise le tracé rev()
  });

  Chaque objet a SES états et SON animation. Exemples attendus :
    soleil            → lever, midi, coucher         (rotation + rayons qui pulsent)
    processeur        → marche, calcul, surchauffe   (contacts qui clignotent)
    neurone           → repos, signal                (impulsion qui court le long)
    bâtiment          → chantier, fini               (étages qui montent)
    réservoir         → vide, plein                  (niveau qui monte)
    panneau-solaire   → jour, nuit                   (rayons qui apparaissent/disparaissent)
    ordinateur        → éteint, allume, chargement   (le classique « an boot »)
    corps             → repos, mouvement
    cerveau           → au repos, en activité
    personne          → debout, assise, lève la main
    eniac             → arrêt, en calcul (lampes qui s'allument)
  Une animation n'est codée QUE si elle sert la leçon : elle illustre un état
  que la narration nomme.

4. API SIMPLE — retrouver un dessin en une ligne

  ["dw","cerveau",480,200]                              // dessin, état par défaut
  ["dw","ordinateur-portable",480,200,{etat:"allume"}]  // état précis
  ["dw","processeur",480,200,{c:"y"}]                   // couleur sémantique
  ["an","pulse",480,200]                                 // micro-anim générique
  DW.search("port") → ["ordinateur-portable", ...]
  DW.liste()         → tous les noms par catégorie
  DW.manifeste()     → JSON des ids, titres, aliases, états, box  (pour l'IA)

  L'opérateur `dw` s'ajoute au moteur en quelques lignes ; les opérateurs
  existants (pc, mn, ph, kb, ms, fo, fi, cl, ge, f, tw) deviennent des ALIAS
  qui appellent la bibliothèque : les leçons déjà écrites (TR07, TR01 L02/L03)
  doivent rester valides SANS QU'UNE SEULE LIGNE CHANGE.

5. STYLE — LA CRAIE, TOUJOURS

  a) Tout dessin passe par rough.js avec le style du moteur (strokeWidth 2,
     hachure, roughness 1), seed stable pour un rendu identique à chaque lecture.
  b) AUCUN dégradé, AUCUNE ombre, AUCUN flou, AUCUNE image de remplacement
     quand un dessin existe.
  c) Un dessin se RÉVÈLE : il apparaît par son tracé (rev(), trait après trait).
     Jamais d'apparition instantanée, jamais d'objet qui pop.
  d) Les photos Wikimedia (op `im`) restent réservées aux objets qu'on ne sait
     pas dessiner proprement : 1 à 2 par scène, crédits affichés, dessin de
     secours obligatoire.
  e) Géométrie : largeur ≤ 440 px, rien à placer sous y = 440, et tout sous
     y = 366 si le beat contient un « mot nouveau » (règle du validateur).
     `box` doit être EXACTE : le validateur s'en sert pour détecter les
     chevauchements.

6. RÈGLE FONDAMENTALE — JAMAIS DE DESSIN SANS RAISON

  Un dessin ne figure dans une scène que si la narration de CE beat le nomme
  ou le sous-entend directement. Pas de décor, pas de remplissage, pas d'objet
  « juste pour faire joli ». Chaque entrée du catalogue porte un champ
  `quand` : « à utiliser quand la scène parle de… ». Dans les plans de leçon,
  chaque dessin est justifié à côté du beat qu'il illustre.
  Corollaire : un beat qui n'a rien à dessiner reste vide plutôt que chargé.

7. INTÉGRATION SANS CASSER

  - Ne modifier NI engine/orient-engine.css, NI index.html, NI config.js,
    NI aucune leçon existante, NI les outils build/validate d'origine.
  - Tu peux AJOUTER : l'opérateur `dw` (+ primitives d'animation) dans
    orient-engine.js, les dossiers dessins/, les outils check/gen/sync.
  - Chaque kit reste autonome : tools/sync-dessins.js copie la source unique
    dans engine/dessins/ de chaque kit TRxx (jamais l'inverse, jamais de copie
    éditéà la main).
  - Le validateur doit apprendre `dw` : bbox = box × échelle, nom inconnu =
    ERREUR, et toutes les règles existantes continuent de s'appliquer.
  - tools/check-dessins.js : 0 erreur sur TR01 et TR07.
  - tools/gen-catalogue.js : CATALOGUE.md régénéré, à jour, listant id, titre,
    catégorie, aliases FR/EN, états, animation, boîte, `quand`.

8. INVENTAIRE DE DÉPART (à étendre, catégorie par catégorie)

  Demande explicite du produit : réservoir, soleil, bâtiment, panneau, peinture,
  processeur, ordinateur-de-bureau (pc), ordinateur-portable (laptop), eniac,
  corps, cerveau, neurone — et « énormément d'autres ». Base-toi sur les
  catalogues de modules et de leçons fournis pour sortir la liste complète par
  catégorie, et livre-la dans dessins/BESOINS-DESSINS.md (module → leçons →
  dessins requis). Priorise d'abord ce dont TR01 et TR07 ont besoin.

9. DÉMO OBLIGATOIRE

  Une page dessins.html qui affiche TOUS les dessins par catégorie, avec pour
  chacun : son id complet, ses aliases, ses états cliquables et son animation.
  C'est la preuve visuelle que la bibliothèque fonctionne.

10. DÉFINITION DU « FAIT » (à vérifier dans cet ordre)

  □ node tools/gen-catalogue.js  → CATALOGUE.md régénéré, sans erreur
  □ node tools/check-dessins.js  → 0 erreur
  □ node tools/sync-dessins.js   → kits TR01 et TR07 à jour
  □ node tools/validate-lesson.js 1 (dans TR01) → 0 erreur, 0 avertissement
  □ node tools/validate-lesson.js   (dans TR07) → 0 erreur (aujourd'hui : 4)
  □ dessins.html : tous les dessins affichés, états et animations joués
  □ TR07 rejoué de bout en bout : rien de cassé, anciens opérateurs inchangés
  □ Un rapport dans code/rapports/ : fichiers créés, dessins livrés par
    catégorie, ce qui reste, blocages

INTERDITS : modifier engine/orient-engine.css, index.html, config.js, une
leçon existante, un outil build/validate d'origine ; inventer un dessin qui
n'est dans aucun besoin ; écrire CATALOGUE.md à la main ; laisser un nom
abrégé comme identifiant ; ajouter une animation qui n'illustre rien.
```

---

## C. Ce que je recommande de vérifier avant d'envoyer

1. **Décision unique** : la source de vérité est `ORIENT-SKILL-MODULE/dessins/`
   (racine), les kits reçoivent une copie via `tools/sync-dessins.js`.
   Si tu préfères servir depuis la racine, il faut un serveur lancé à la racine
   du module (sinon `../` est bloqué) — le sync est plus sûr.
2. **Le validateur doit être étendu** (nouveau code `dw`) : sinon Claude
   produira une lib que rien n'autorise dans les scènes.
3. **TR07 doit servir de test de non-régression** : 8 leçons écrites à l'ancienne.
4. Après livraison : rouvrir `TR01/L01` et vérifier **0 erreur / 0 avertissement**.