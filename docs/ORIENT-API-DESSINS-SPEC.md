# ORIENT · Spécification de la bibliothèque de dessins (API `dw`)

**Statut** : spécification de référence initiale ; une première implémentation ESM est publiée dans `src/`. Le registre contient 73 objets, 18 archétypes et 24 gabarits. Les animations spécialisées, la génération automatique du catalogue et la synchronisation des kits restent à compléter. Ce document remplace et complète `BRIEF-BIBLIOTHEQUE-DESSINS.md` (dont le prompt reste valable pour la construction ; les points ajoutés ici sont signalés « **nouveau** »).
**Compagnons** : `BESOINS-DESSINS.md` (les 623 objets, leurs états et leurs modules) et `ORIENT-PLAN-MAITRE-v2.md` (les règles de rédaction des leçons, qui s'appuient sur cette bibliothèque).

---

## 1. Le problème à résoudre

Il y a environ **trois cents modules, dix-sept cents leçons, dix mille scènes**. Aujourd'hui chaque dessin est codé en dur dans la scène. Trois conséquences :

1. **L'agent de contenu ne sait pas quoi piocher** : il improvise, remplit de rectangles, ou dessine un personnage à côté d'un texte.
2. **Rien ne s'anime** : le seul mouvement du moteur est `["an","boot",…]`.
3. **Rien ne se réutilise** : la souris de la leçon 2 n'est pas la souris de la leçon 9.

La bibliothèque doit donc rendre **trois choses faciles** : *trouver* le bon objet en quelques secondes, *l'afficher* dans le bon état, *l'animer* de la bonne manière.

## 2. Principes (non négociables)

| # | Principe | Conséquence |
|---|---|---|
| 1 | **Pas de dessin sans raison.** | Chaque entrée porte `quand` et `jamais-quand`. Un beat sans objet à montrer reste vide plutôt que décoré. |
| 2 | **Toujours tracé à la craie.** | Rough.js, trait après trait (`rev()`), jamais d'apparition instantanée, aucun dégradé, aucune ombre, aucun flou. |
| 3 | **Nom complet, jamais d'abréviation.** | `ordinateur-portable`, pas `pc-port`. Les formes courtes sont des **alias de recherche**. |
| 4 | **Une source de vérité.** | `ORIENT-SKILL-MODULE/dessins/` ; chaque kit reçoit une copie par `sync-dessins.js`. Jamais l'inverse. |
| 5 | **Rien d'existant ne casse.** | Les opérateurs `pc mn ph kb ms fo fi cl ge f tw b o a ln t` deviennent des alias de la bibliothèque ; TR07 et TR01 restent valides sans une ligne modifiée. |
| 6 | **Un dessin est un objet vivant** (**nouveau**). | Chaque objet a des **états** et **quatre animations** (`animate-1` à `animate-4`), héritées d'un **archétype** et redéfinissables. |
| 7 | **Léger.** | Android bas de gamme en 3G : pas de bitmap, pas de filtre SVG, tracés courts, au plus deux animations bouclées en même temps. |

## 3. Arborescence

```
ORIENT-SKILL-MODULE/
├── dessins/                         ← SOURCE UNIQUE
│   ├── index.js                     registre : def · get · search · suggere · liste · manifeste
│   ├── archetypes.js                (nouveau) les 18 familles d'animation, 4 variantes chacune
│   ├── gabarits.js                  (nouveau) mises en page prêtes à l'emploi
│   ├── personnages.js               (nouveau) personne = corps + pose + tenue + objet tenu
│   ├── informatique.js  sante-corps.js  nature-meteo.js  batiment-terrain.js
│   ├── energie-electricite.js  industrie-machine.js  outils-bureau.js
│   ├── symboles-notions.js  administration-droit.js  commerce-finance.js   (catégories de BESOINS-DESSINS.md)
│   ├── manifeste.json               GÉNÉRÉ : ids, titres, alias, états, animations, box, quand, mots
│   ├── CATALOGUE.md                 GÉNÉRÉ : lisible par l'humain et par l'agent
│   ├── FICHE-PIOCHE.md              (nouveau) GÉNÉRÉ : « si la narration dit… alors dessine… »
│   └── BESOINS-DESSINS.md           planification (fichier compagnon)
├── engine/dessins/                  copie servie par chaque kit (sync)
├── tools/gen-catalogue.js           régénère CATALOGUE.md, FICHE-PIOCHE.md, manifeste.json
├── tools/check-dessins.js           échoue si un nom référencé n'existe pas ou si un état/animation est inconnu
├── tools/sync-dessins.js            copie dessins/ dans chaque kit
└── dessins.html                     page de démonstration : tout voir, tout jouer
```

## 4. Identifiants

- Minuscules, mots séparés par des tirets, **nom complet** : `ordinateur-de-bureau`, `panneau-solaire`, `cerveau`, `réservoir`, `bâtiment`, `neurone`, `eniac` (nom propre historique).
- Les **accents sont conservés** dans les identifiants (cohérent avec le brief). Contrainte technique : tous les fichiers sont en UTF-8 et l'identifiant est **normalisé en NFC** à l'enregistrement et à la recherche ; la recherche ignore accents et casse (`reservoir` trouve `réservoir`).
- **Alias** (recherche seulement, jamais écrits dans une scène) : `pc`, `ordinateur`, `laptop`, `cpu`, `processeur`, `computer`, `brain`… Recherche **français et anglais** obligatoire.
- Un identifiant ne contient jamais le **nom d'une marque**.
- Ambiguïté : si deux objets partagent un mot (`panneau` = `panneau-solaire` ou `panneau-de-sécurité`), la recherche renvoie les **deux** avec leur `quand`, et l'agent choisit. On ne crée jamais un alias nu pour l'un des deux.

## 5. Format d'une entrée

```js
DW.def("ordinateur-portable", {
  cat: "informatique",
  titre: "Ordinateur portable",
  aliases: ["laptop", "portable", "portable computer"],
  archetype: "écran",                       // hérite des 4 animations de l'archétype
  mots: ["portable","ordinateur","écran qui se rabat","clavier intégré"],   // (nouveau) déclencheurs
  quand: "La scène parle d'un ordinateur que l'on transporte ou qui a écran et clavier réunis.",
  "jamais-quand": "On veut montrer l'unité centrale séparée (utiliser ordinateur-de-bureau).",
  box: { defaut: [240,170], ouvert: [240,170], fermé: [240,40] },   // EXACT, par état : le validateur s'en sert
  ancre: "center",
  etats: ["fermé","éteint","allumé","chargement","page-ouverte"],
  defaut: "éteint",
  parties: {                                 // (nouveau) zones nommables : légendes, flèches, clics
    "écran": [-100,-80,200,120],
    "clavier": [-100,50,200,40],
    "pavé-tactile": [-30,95,60,30]
  },
  variantes: { },                            // ex. clavier: {disposition:["azerty","qwerty","numérique"]}
  animations: {                              // surcharge facultative de l'archétype
    "animate-1": { nom: "ouvrir-et-démarrer", duree: 3.6, boucle: false }
  },
  photo: "laptop computer open",             // mots-clés Wikimedia (en anglais), le dessin sert de secours
  draw(g, p, etat) { /* tout en rough.js via O()/T()/SK : p = {x,y,s,c,O,T,E,seed} */ },
  anim(g, p, etat, variante) { /* timeline GSAP ; réutilise rev() */ }
});
```

**Obligatoires** : `cat`, `titre`, `aliases`, `archetype`, `quand`, `jamais-quand`, `box` (pour chaque état), `etats`, `defaut`, `draw`.
**Interdits** : dégradé, ombre, flou, bitmap embarqué, `Math.random()` sans graine (le rendu doit être **identique à chaque lecture** : `seed` stable).

## 6. L'opérateur `dw` et l'animation `da` (nouveau)

```js
["dw","cerveau",480,200]                                   // dessin, état par défaut, échelle 1
["dw","ordinateur-portable",300,200,{etat:"allumé"}]       // état précis
["dw","processeur",480,200,{c:"y",s:1.4}]                  // couleur sémantique, échelle
["dw","souris",200,210,{etat:"clic-gauche"}]               // l'état met en évidence ce qui compte
["dw","clavier",480,260,{etat:"touches-en-surbrillance",touches:["Ctrl","C"],variante:{disposition:"azerty"}}]
["dw","ordinateur-portable",300,200,{nom:"poste",etat:"éteint"}]
["da","poste","animate-1",{vers:"page-ouverte"}]           // anime l'objet déjà dessiné
["da","poste","animate-3"]                                 // alerte clignotante
```

- `dw` **dessine à la craie** (tracé trait après trait) puis s'arrête. Il est **bloquant** comme les autres dessins.
- `da` **anime un objet déjà tracé**. Par défaut **bloquant** s'il a une fin (démarrage, remplissage) ; **non bloquant** s'il boucle (`boucle:true`), pour ne pas retarder la narration. Une boucle s'arrête au changement de beat.
- `{nom}` : étiquette interne pour qu'un `da` retrouve l'objet. Unique dans un beat.
- `{etat}` : un état inconnu est une **erreur de validation**, jamais un repli silencieux.
- Les opérateurs hérités (`pc`, `mn`, `ms`, `kb`, `tw`, `ph`, `f`, `fo`, `fi`, `cl`, `ge`, `an`) sont conservés tels quels et réimplémentés comme **alias** (`pc` → `dw ordinateur-de-bureau`, `ms` → `dw souris`, etc.). Aucune leçon existante ne change.
- Coordonnées : toile 960 × 540, **les dessins respectent les mêmes zones interdites** que les opérateurs hérités (rien sous y = 448 ; sous y = 366 si le beat contient un mot nouveau).

## 7. Les animations : 18 archétypes × 4 variantes

Au lieu d'écrire quatre animations pour chacun des 623 objets, on écrit **quatre animations par archétype** (soit 72 animations), et chaque objet choisit son archétype. Un objet peut **redéfinir** une variante quand son comportement est particulier (le processeur qui surchauffe, le neurone dont l'impulsion court le long de l'axone).

| Archétype | animate-1 | animate-2 | animate-3 | animate-4 |
|---|---|---|---|---|
| machine | démarrer | fonctionner | surchauffer ou alerte | panne ou arrêt |
| écran | s'allumer et charger | afficher un contenu qui se construit | alerte ou erreur | s'éteindre |
| saisie | mise en évidence clignotante | pression ou clic | combinaison ou séquence | erreur de manipulation |
| périphérique | se brancher | échanger des données | s'éjecter | défaut de connexion |
| conteneur | se remplir | se vider | déborder ou fuir | niveau mesuré |
| flux | circuler | couper | inverser | impulsion unique |
| vivant | repos | mouvement | réaction | évolution |
| plante | germer | croître | fleurir | flétrir |
| document | s'écrire | se remplir | être tamponné | voyager |
| outil | s'approcher | agir | s'user | être rangé |
| véhicule | avancer | freiner | charger | panne |
| structure | se construire | subir une charge | montrer un défaut | être terminée |
| signal | émettre | se propager | s'atténuer | être reçu |
| instrument | monter | descendre | zone dangereuse | s'étalonner |
| symbole | apparaître | pulser | basculer | barrer ou valider |
| cellule | repos | activité | multiplication | agression |
| astre-météo | se lever | se déplacer | se coucher | varier |
| personne | respirer | changer de pose | agir sur un objet | parler |

**Règles d'implémentation**
- Primitives partagées dans `archetypes.js` : `pulse`, `blink`, `travel` (impulsion le long d'un tracé), `fill` (niveau qui monte), `rotate`, `shake`, `stamp`, `fade-draw`. Les archétypes les composent.
- Une animation **ne crée aucun élément définitif hors du tracé craie** : les éléments qu'elle ajoute (rayons, flèches, remplissage) sont tracés avec `rev()` ou sont de simples transformations (`opacity`, `rotation`, `translate`, `strokeDashoffset`).
- Durée : 1 à 4 secondes ; boucle autorisée seulement pour `animate-2` et les alertes.
- Respecte `gsap.globalTimeline` (pause/reprise du moteur) et `prefers-reduced-motion` (l'animation saute à l'état final).
- Nettoyage : au changement de beat ou de scène, l'état de l'objet est abandonné (le moteur vide déjà le tableau).
- **Une animation n'existe que si elle illustre un état que la narration nomme.** `animate-1` à `animate-4` sont des *capacités* ; l'agent n'en joue qu'une quand elle sert l'explication.

## 8. Choisir vite : cinq voies d'accès (nouveau)

L'agent de contenu ne doit jamais fouiller le code. Il dispose de :

1. **`FICHE-PIOCHE.md`** (généré) : une page d'index inversé, du type *« la narration parle de… → dessine… (état) »*. Exemple :
   - « démarrer, allumer, charger » → `ordinateur-portable` ou `ordinateur-de-bureau`, état `allumé`, `da animate-1`.
   - « clic droit, menu d'options » → `souris` état `clic-droit`, puis `fenêtre-de-logiciel`.
   - « raccourci, Ctrl C » → `clavier` état `touches-en-surbrillance`.
   - « niveau, remplir, plein » → `réservoir` ou `conteneur`, `da animate-1`.
2. **`DW.suggere("texte de la narration")`** : retourne les 5 objets les plus probables, classés par recouvrement avec `mots` et `aliases`, avec leur `quand`. L'agent choisit, il ne devine pas.
3. **`BESOINS-DESSINS.md`** : pour son module, la liste fermée des objets prévus ; l'agent commence par elle.
4. **`CATALOGUE.md`** : la référence complète (id, états, animations, box, `quand`, `jamais-quand`).
5. **`DW.manifeste()`** : le même contenu en JSON, pour les outils.

**Règle de choix** (reprise dans le plan maître) : narration → **noms et verbes** du beat → objet qui les porte → état → animation éventuelle → si rien ne correspond, **gabarit**, sinon **demande dans `ENGINE-REQUESTS.md`**. On n'invente pas.

## 9. Les gabarits (nouveau)

Mises en page prêtes à l'emploi qui placent plusieurs objets (liste dans `BESOINS-DESSINS.md` §2) : `processus-en-trois-temps`, `comparaison-à-deux-colonnes`, `frise-chronologique`, `cycle-fermé`, `personnage-en-action`, `objet-central-et-légendes`, `schéma-de-circuit`, `simulation-d'interface`, etc.

```js
["gb","personnage-en-action",{personne:"debout",objet:"imprimante",etat:"impression",bulle:"Je lance l'impression"}]
```
Un gabarit se **déplie** en opérations `dw`/`t`/`a` avant validation : le validateur et le moteur ne voient que des opérations connues. Un gabarit garantit alignement, marges et sens de lecture ; c'est la réponse aux « dessins éclatés ».

## 10. Les personnages (nouveau)

Défaut observé : un personnage seul avec un texte à côté. La bibliothèque l'interdit **à la structure** :
- `personne` = corps + **pose** (`debout`, `assise`, `lève-la-main`, `pointe`, `porte-un-objet`, `parle`, `réfléchit`, `inquiète`, `contente`) + **tenue** (`civil`, `blouse-blanche`, `casque-de-chantier`, `uniforme`, `tablier`, `costume`, `gilet-de-sécurité`, `tenue-de-soudeur`).
- Une personne est toujours posée **avec une cible** : `objet` (qu'elle tient ou pointe), `interlocuteur` (autre personne), ou `bulle`. Sans cible, le validateur émet un **avertissement bloquant à la livraison** : « personnage sans action ».
- Prénoms et rôles sont des **étiquettes** (≤ 12 caractères), jamais des phrases.

## 11. Les photos Wikimedia Commons

L'opérateur `im` est conservé. Règles : réservé aux objets non dessinables proprement (lieux réels, documents réels, personnages historiques, machines complexes) ; **1 à 2 par scène** ; mots-clés anglais précis ; **le dessin de la bibliothèque sert de secours** (`photo` dans l'entrée = les mots-clés ; `draw` = le secours). Crédits toujours affichés. Quand un objet est dessiné proprement, **on ne met pas de photo**.

## 12. Intégration sans casser

- **Ne pas modifier** : `engine/orient-engine.css`, `index.html`, `config.js`, aucune leçon existante, `build-lesson.js`.
- **Ajouter** à `orient-engine.js` : `dw`, `da`, `gb`, le chargement de `engine/dessins/*.js`, les primitives d'animation. Les opérateurs hérités restent fonctionnels.
- **Étendre** `validate-lesson.js` : `MIN` reçoit `dw`, `da`, `gb` ; `bb()` calcule la boîte avec `box[état] × échelle` ; **nom ou état inconnu = ERREUR** ; `da` sur un `nom` inexistant = ERREUR ; personnage sans cible = AVERTISSEMENT ; toutes les règles actuelles continuent de s'appliquer.
- **Outils** : `gen-catalogue.js` (CATALOGUE, FICHE-PIOCHE, manifeste), `check-dessins.js` (0 erreur sur TR01 et TR07), `sync-dessins.js`.
- **Page `dessins.html`** : tous les objets par catégorie, états cliquables, quatre animations jouables, identifiant complet affiché, alias, `quand`.

## 13. Les activités qui s'appuient sur les dessins (nouveau)

Le moteur sait faire : QCM, ordre, glisser (`slot`), relier (`link`), touches (`keys`). Les dessins réels ouvrent des activités plus riches, à **demander au moteur** (jamais simulées par l'agent) :

| Type proposé | Principe | Exemple |
|---|---|---|
| `pick` | cliquer la **bonne partie** d'un objet dessiné (`parties`) | « Clique sur le bouton qui ouvre le menu d'options » devant la souris réelle |
| `keys-sur-clavier-réel` | combinaison de touches sur le clavier **dessiné** d'une disposition donnée | « Choisis la combinaison qui copie » |
| `menu` | parcourir un menu dessiné (cliquer l'entrée correcte, dans l'ordre) | Menu Démarrer → Arrêter |
| `état` | amener un objet dans l'état demandé (bascule, niveau, interrupteur) | Remplir le réservoir au niveau correct |
| `mesure` | lire une valeur sur un instrument dessiné | Lire la tension sur le multimètre |
| `étiqueter` | glisser des étiquettes sur les `parties` d'un objet | Nommer les organes, les pièces |
| `corriger` | repérer l'erreur dans un dessin (cliquer ce qui est faux) | Poste de soudage mal équipé |
| `calcul` | saisir un nombre | Montant d'une facture, dimensionnement |

Chaque type est **une demande d'évolution du moteur** distincte. Jusque-là, les scènes n'utilisent que les cinq types existants.

## 14. Plan de livraison en phases

| Phase | Contenu | Critère de « fait » |
|---|---|---|
| **0 · Fondations** | registre, `dw`, `da`, `gb`, 18 archétypes, validateur étendu, outils, `dessins.html`, les opérateurs hérités réécrits en alias | TR01 L01 : 0 erreur / 0 avertissement ; TR07 : aucune régression ; 12 objets demandés par le produit livrés avec états et 4 animations |
| **1 · Socle** | les 40 objets du §3 de `BESOINS-DESSINS.md` + gabarits de base + `personne` complète | TR01 et TR07 refaisables intégralement avec la bibliothèque |
| **2 · Familles par vagues** | une famille à la fois, dans l'ordre de priorité du catalogue : TR, NUM, FIN, ADM ; puis SAN, ART, BTP, IND, ENE ; puis AGR, COM, MED, HOT, LOG, SEC, SOC, EDU, JUR | pour chaque famille : tous les objets de `BESOINS-DESSINS.md` livrés, `check-dessins` à 0, revue visuelle |
| **3 · Extensions** | activités `pick`, `menu`, `état`, `mesure`, `étiqueter`, `corriger`, `calcul` | une démo par type, validateur à jour |

**Revue visuelle de chaque objet** (dans `dessins.html`) : lisible à taille 1 ; reconnaissable sans étiquette ; cohérent avec les couleurs sémantiques ; états distincts à l'œil ; animations qui illustrent un état réel ; `box` exacte ; seed stable.

## 15. Décisions à confirmer avant de lancer la construction

1. **Accents dans les identifiants** (`réservoir`, `bâtiment`) : conservés, avec normalisation NFC. Alternative : identifiants sans accents et titres accentués.
2. **Source unique + copie par `sync-dessins.js`** (recommandé) plutôt qu'un serveur à la racine.
3. **Noms `animate-1`…`animate-4`** : conservés comme demandé ; chaque entrée du manifeste y associe un **nom parlant** (`démarrer`, `surchauffer`…) pour que l'agent n'ait jamais à retenir des numéros.
4. **Gabarits `gb`** : accepter un opérateur de plus dans le moteur.
5. **Activités nouvelles** : ordre de priorité souhaité (suggestion : `pick`, `menu`, `étiqueter`).

## 16. Interdits

Modifier le CSS, `index.html`, `config.js`, une leçon existante ou les outils d'origine ; inventer un dessin absent de `BESOINS-DESSINS.md` sans demande motivée ; écrire `CATALOGUE.md` ou `FICHE-PIOCHE.md` à la main ; laisser une abréviation comme identifiant ; ajouter une animation qui n'illustre rien ; utiliser une photo quand un dessin existe.