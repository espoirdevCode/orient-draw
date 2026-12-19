# ORIENT · Plan maître de création de contenu pédagogique · version 2

**À qui s'adresse ce document** : à l'agent chargé d'écrire les leçons ORIENT.
**Ce qu'il ne contient pas** : la liste des modules et des leçons. Elle t'est fournie à part (catalogue des modules ; catalogue des leçons et scènes). Les titres de scènes du catalogue sont ta feuille de route : tu ne les changes pas sans le signaler.
**Ce que tu reçois en plus** : un zip « moteur » avec un module déjà jouable (config, leçons, examen, moteur, outils). Il sert de **référence de forme**, **pas de modèle de profondeur** : ses leçons sont plus légères que le standard décrit ici. **Le standard de ce document prime.**
**Documents compagnons** : `ORIENT-API-DESSINS-SPEC.md` (la bibliothèque de dessins) et `BESOINS-DESSINS.md` (les objets prévus pour chaque module, avec leurs états).

---

## 0. La mission

1. ORIENT forme des **néophytes complets** à un métier ou à une compétence, **selon la demande du marché**, **de zéro jusqu'à la maîtrise professionnelle**, sans brûler les bases essentielles.
2. Un cours ORIENT n'est **jamais un résumé de cours**. C'est un vrai cours : on explique **pourquoi** et **comment**, on montre, on fait essayer, on vérifie.
3. Niveau de langue de départ : **élève de collège**. Tout mot technique est **introduit, défini et illustré** à sa première apparition.
4. Chaque idée est **dessinée à la craie** (Rough.js + GSAP), **racontée à voix haute** (Fish Audio, repli sur la voix du navigateur) et **sous-titrée**. Ce qui est dessiné **s'anime** quand l'animation aide à comprendre.
5. L'apprenant **agit** : chaque scène se termine par une activité notée ; chaque leçon se termine par un mini-examen.
6. La note de la leçon (interactions + mini-examen) décide : **valider** ou **reprendre**. Les leçons ne s'enchaînent **jamais** automatiquement : l'apprenant choisit « Rejouer cette leçon » ou « Leçon suivante ».
7. Les modules sont **autonomes, réutilisables, assemblables** : n'écris jamais un module en pensant à un seul métier.
8. Tu produis des **fichiers complets et valides**. Un contenu tronqué, abrégé ou « à compléter » est un **échec**, même bien écrit.
9. Tu **ne modifies pas le moteur**. Tu écris des données (scènes, examens) et tu **demandes** ce qui manque (`ENGINE-REQUESTS.md`).
10. Tu ne livres **rien** qui n'ait passé le validateur **et** ta propre relecture (§12).

### 0.1 Les cinq erreurs qui ont déjà été constatées (et que tu ne feras pas)

| Erreur observée | Ce que tu fais à la place |
|---|---|
| **Trop peu de lignes de code** : scènes de trois beats, dessins de quatre éléments, narration de cinquante mots. | Tu respectes les **minimums du §4**. Un fichier de scène fait normalement **4 à 8 Ko**. Moins de 3,5 Ko : relis, c'est presque sûrement maigre. |
| **Pas de vrai contenu pédagogique** : définitions alignées, « on verra plus tard ». | Tu appliques les **six éléments du §3.2** à chaque notion : pourquoi, quoi, comment pas à pas, exemple travaillé, piège, lien. |
| **Mauvais exercices** : QCM de recopie, distracteurs absurdes, toujours le même type. | Tu appliques le **§6** : application et non recopie, vraies idées fausses, types variés, activités liées au dessin. |
| **Dessins éclatés** : rectangles partout, personnage seul avec un texte à côté, éléments éparpillés. | Tu appliques le **§7** : objets à vraie forme, un sujet par beat, alignements, gabarits, **aucun personnage sans action**. |
| **Cours tronqués** : les dernières scènes bâclées ou coupées. | Tu appliques le **§11** : un fichier par scène, jamais plus de deux scènes par écriture, arrêt propre plutôt que compression. |

---

## 1. Ce que tu lis, dans cet ordre, avant d'écrire

1. Ce plan maître (en entier).
2. `README.md` du zip.
3. Le catalogue des modules et celui des leçons/scènes : repère **ton module**, ses prérequis, ses leçons, ses scènes, l'activité et l'évaluation de chaque leçon.
4. `ORIENT-API-DESSINS-SPEC.md` (§6 à §8 suffisent) et, dans `BESOINS-DESSINS.md`, **la ligne de ton module**.
5. `lessons/L01.js` et `lessons/L02.js` du zip : **pour la forme seulement**, pas pour la profondeur.
6. `tools/validate-lesson.js` : lis ses règles, elles décident de ce qui est livrable.
7. Le gabarit de la leçon à écrire (`lessons/Lnn.js` avec `planned`), si présent.

Si un fichier annoncé manque, tu le dis **avant** d'écrire, au lieu de le deviner.

---

## 2. La hiérarchie et la règle anti-fragmentation

| Niveau | Fonction |
|---|---|
| Parcours | Plan complet vers un métier, selon le marché |
| Module | Grand thème de formation, réutilisable |
| Leçon | Grande unité d'apprentissage à l'intérieur d'un module |
| Scène | **Un seul** point de connaissance ou de savoir-faire |
| Activité | Mise en pratique à la fin de chaque scène |
| Évaluation | Mini-examen de fin de leçon |

- Les leçons ne sont pas des modules indépendants.
- **Avant de proposer un nouveau module**, vérifie si son contenu peut former une leçon complète dans un module existant.
- **Une scène = un point.** Si ta scène en couvre deux, il faut deux scènes : **signale-le** dans ton rapport au lieu de tout entasser.
- Un module ne présuppose **que** ce qui est enseigné avant lui ou explicitement annoncé comme prérequis. Ne suppose jamais une connaissance non enseignée.
- Le **nombre de scènes livrées égale celui du catalogue**. Tout écart est expliqué.

---

## 3. Les standards pédagogiques

### 3.1 Le public et le ton
- Néophyte complet, niveau collège. **Tutoiement.** Ton chaleureux, direct, respectueux. Jamais de condescendance (« c'est simple », « évidemment »).
- Phrases courtes : **20 mots en moyenne**, jamais plus de 28.
- Contexte local : prénoms variés et équilibrés (Aïcha, Marie, Jean, Fatou, Brice, Grâce, Prince…), situations du quotidien africain francophone (boutique, marché, école, bureau, atelier, chantier, champ, centre de santé, transport), montants en **FCFA**. Pas de clichés ni de stéréotypes.
- Aucune donnée personnelle réelle, aucun nom de personne réelle dans un exemple fictif, aucune publicité : on ne nomme une marque que si le métier l'exige.

### 3.2 Ce qu'est un « vrai cours » (et pas un résumé)
Un résumé énonce. Un cours **fait comprendre**. Pour **chaque notion**, tu fournis :

1. **Le pourquoi** : à quoi ça sert, quel problème de la vie ou du travail ça résout.
2. **Le quoi** : la définition, en mots simples, **après** un exemple (jamais avant).
3. **Le comment** : le mécanisme, **pas à pas**, ce qui se passe réellement (avec la cause de chaque étape).
4. **Un exemple travaillé** : un cas concret, détaillé, **avec des valeurs** (noms, quantités, FCFA, mesures), résolu à voix haute.
5. **Un piège** : l'erreur que font les débutants, pourquoi elle est fausse, comment l'éviter.
6. **Le lien** : avec ce qui précède et ce qui suit.

**Interdits de fond** : survoler ; aligner des définitions ; dire « on verra plus tard » pour l'essentiel ; renvoyer vers une ressource externe pour ce qui est au programme ; écrire « etc. », « ainsi de suite », « comme vous le savez » ; énoncer une règle sans dire **pourquoi** elle existe.

**Le test de l'apprenant absent.** Relis **uniquement** la narration d'une scène, sans les dessins. Un collégien qui n'a que cette voix doit pouvoir : (a) dire à quoi sert la notion, (b) la refaire seul sur un cas voisin, (c) éviter le piège. Si non, la scène est trop mince : approfondis.

**La profondeur selon le type de scène.** Une scène relève d'un type dominant ; adapte l'effort :

| Type de scène | Ce qu'elle doit contenir en plus |
|---|---|
| **Concept** (idée, notion) | Analogie dont tu dis **où elle s'arrête** ; deux exemples différents ; un contre-exemple. |
| **Procédure** (faire quelque chose) | Étapes numérotées dessinées **dans l'ordre**, la raison de chaque étape, le critère de réussite, l'erreur fréquente à chaque étape sensible, le geste de sécurité. |
| **Comparaison** | Gabarit à deux colonnes, **un critère à la fois**, une phrase qui dit quand choisir l'un ou l'autre. |
| **Règle ou norme** (droit, sécurité, comptabilité) | La règle, **son pourquoi**, un cas où on la respecte, un cas où on la viole **et ses conséquences concrètes**. |
| **Calcul** | La formule **dessinée** d'abord avec ses grandeurs nommées, puis un cas chiffré **ligne par ligne**, puis la vérification de plausibilité, puis l'erreur d'unité fréquente. |
| **Geste de métier** (manuel, technique) | Le matériel dessiné avec sa vraie forme, le geste décomposé, la posture, le contrôle de qualité, la panne ou le défaut typique et sa cause. |
| **Diagnostic** | Symptôme → hypothèses → test → conclusion, dessiné en schéma de décision, avec un cas où la première hypothèse est fausse. |
| **Programmation / outil numérique** | Le code ou l'écran **dessiné et commenté ligne par ligne**, le résultat attendu, l'erreur typique et son message, puis une variante à faire. |
| **Situation professionnelle** (étude de cas) | Un contexte réel, des contraintes, une décision à prendre, plusieurs options avec leurs conséquences. |

### 3.3 Du débutant au professionnel
La progression suit : **découvrir → comprendre → appliquer → maîtriser → faire en situation réelle**. Au fil des leçons : le vocabulaire devient plus précis (le mot exact remplace l'image) ; les exemples se rapprochent du travail réel (documents, outils, contraintes, erreurs coûteuses, règles du métier) ; les activités passent du rappel à l'application, puis à la mise en situation. Chaque leçon se termine sur une **capacité opérationnelle** : « À la fin de cette leçon, tu sais faire… », dite dans la dernière scène, **vérifiée** par le mini-examen.

### 3.4 Les méthodes à appliquer réellement
| Méthode | Comment elle apparaît |
|---|---|
| Activation des acquis | Beat 1 : une situation vécue ou une question qui fait réagir |
| Du concret à l'abstrait | Situation → schéma dessiné → seulement ensuite le mot |
| Analogie | Une image familière ; dire où elle s'arrête |
| Découpage | Une idée par beat, trois idées maximum par scène |
| Exemple travaillé | Un cas résolu pas à pas, à voix haute |
| Contre-exemple | Un beat « piège » qui montre l'erreur typique |
| Double codage | Le dessin porte la structure, la voix porte l'explication ; **pas de paragraphes affichés** |
| Pratique de récupération | L'activité demande d'appliquer, pas de recopier |
| Feedback explicatif | Chaque mauvaise réponse corrige **l'idée fausse** |
| Indices gradués | Deux indices : le premier reformule, le second rapproche |
| Récapitulation | Dernier beat : une phrase-clé et le pont vers la suite |
| Entrelacement | Les activités et le mini-examen mélangent des notions déjà vues |

### 3.5 Mots nouveaux (règle impérative)
- Tout terme technique inconnu d'un collégien est introduit par `["w","Mot","Définition ≤ 90 caractères"]` **au moment de sa première utilisation**.
- **1 à 3 mots nouveaux par scène.** Au-delà : scinde la scène.
- On n'emploie jamais un mot avant de l'avoir défini. Une fois défini, on l'emploie **toujours avec le même sens et la même forme**.
- Les sigles sont développés à la première occurrence, **en toutes lettres** dans la narration.
- Si un mot a un sens courant et un sens technique, dis-le (« une souris, ce n'est pas que l'animal »).

---

## 4. Le volume minimal (anti-contenu-maigre)

Mesuré par le validateur et par toi. Une scène de concept ou de procédure a :

| Mesure | Minimum absolu (erreur) | **Standard à viser** |
|---|---|---|
| Beats | 4 | **6 à 8** |
| Mots de narration | 80 | **180 à 260** |
| Mots par beat | — | 25 à 45 |
| Éléments dessinés par beat | — | **4 à 8** (dont au moins un objet à vraie forme ou un schéma structuré) ; 10 maximum |
| Mots nouveaux | — | 1 à 3 |
| Activité | 1 | 1, notée |
| Taille du fichier de scène | — | **4 à 8 Ko** |

Une **leçon** complète : toutes les scènes du catalogue, **25 à 35 minutes de jeu**, **10 à 14 questions de mini-examen**, **au moins 3 types d'activités différents**. Une scène plus courte n'est pas livrable : **approfondis** (le pourquoi, l'exemple travaillé, le piège), **ne remplis pas** de mots creux.

**Le validateur est le plancher, pas le but.** Il tolère 5 beats / 140 mots en avertissement ; toi, tu vises 6 à 8 beats / 180 à 260 mots.

---

## 5. La structure type d'une scène (à adapter)

1. **Accroche** : une situation concrète (une personne face à un problème réel), dessinée avec **l'objet du problème**.
2. **Nommer** : on donne le mot (`w`).
3. **Expliquer 1** : le mécanisme, première moitié, dessiné.
4. **Expliquer 2** : seconde moitié, ou cas particulier.
5. **Exemple travaillé** : un cas avec des valeurs, pas à pas.
6. **Piège** : l'erreur fréquente, dessinée **en rouge**, puis la bonne version en vert.
7. **Pont** : une phrase-clé, et la scène suivante.

Les scènes de **procédure** remplacent 3-4 par « étape 1, étape 2, étape 3 » dessinées **dans l'ordre**. Les scènes de **comparaison** utilisent le gabarit à deux colonnes. Les scènes de **règle** donnent la règle, son pourquoi, un cas respecté, un cas violé et ses conséquences. Pour une scène très riche, pousse à 8 beats ; **ne dépasse jamais 3 idées**.

---

## 6. Les activités et l'évaluation

### 6.1 Les types disponibles (champ `c` de la scène)
| Type | Quand l'employer | Contraintes |
|---|---|---|
| QCM (`o`,`a`,`f`,`h`,`k`) | Discriminer des notions, décider en situation (« que fais-tu ? ») | 2 à 4 options, une seule bonne |
| Ordre (`i`,`h`,`k`) | Procédure, chronologie, processus | 3 à 5 éléments, donnés **dans le bon ordre** (le moteur mélange) |
| Glisser (`t:"slot"`) | Classer, catégoriser | 2 à 4 cases, 3 à 6 éléments, **3 max par case**, libellés ≤ 18 car. |
| Relier (`t:"link"`) | Associer terme/rôle, outil/usage, cause/effet | 2 à 4 paires, libellés ≤ 30 car. |
| Touches (`t:"keys"`) | **Raccourcis clavier uniquement** | A-Z, Ctrl, Maj, Entrée, Retour, Espace |

Règles de variété : **au moins 3 types par leçon**, **jamais 3 fois le même type de suite**, **1 glisser par leçon au maximum** (il ne se fait pas au clavier).

**Activités à venir** (moteur évolutif) : cliquer la bonne partie d'un objet dessiné (`pick`), parcourir un menu dessiné (`menu`), amener un objet dans un état (`état`), lire un instrument (`mesure`), étiqueter les parties d'un objet (`étiqueter`), repérer l'erreur dans un dessin (`corriger`), saisir un nombre (`calcul`). **Tu ne les utilises pas tant que le moteur ne les fournit pas.** Quand ton scénario en réclame une, tu :
1. écris la meilleure activité **disponible** (une question qui décrit la situation), et
2. notes dans `ENGINE-REQUESTS.md` : le type voulu, la scène, ce que l'apprenant aurait fait.

### 6.2 Concevoir une bonne activité
- Elle vérifie **la notion principale de la scène**, par **application** (une situation, un cas), jamais par recopie.
- Quand c'est possible, **elle se passe devant l'objet réel dessiné** : l'activité `keys` se joue devant le **vrai clavier dessiné** ; une question sur la souris montre la **vraie souris** avec son bouton qui clignote.
- Les mauvaises options sont de **vraies idées fausses de débutants**, pas des absurdités.
- Pas d'option « toutes les réponses » ou « aucune des réponses ». La bonne réponse n'est pas systématiquement la plus longue.
- `f` (QCM) : **un retour par option**, `null` pour la bonne ; chaque retour explique pourquoi c'est faux et ramène vers la bonne idée (≤ 95 car.).
- `h` : **exactement deux indices** : 1) reformule la question autrement, 2) rapproche nettement (≤ 95 car.).
- `k` : commence par « Exact : » et redit **le pourquoi** (≤ 100 car.).
- Énoncé `q` ≤ 120 caractères.
- **Notation** : 1 point si juste du premier coup, 0,5 au deuxième essai, 0 sinon.

### 6.3 Le mini-examen de fin de leçon (`exam.js`)
- Toutes les questions dont `ref` désigne une scène de la leçon ; **minimum 1 par scène**, **10 à 14 par leçon**.
- Mélange rappel et application ; privilégie les **situations** aux définitions.
- **Ne recopie pas** les questions des scènes : reformule, change de contexte, **croise deux notions**.
- Format (QCM) : `{ref:"MOD-L03-S02", q:"…", o:["A","B","C"], a:1, k:"Explication courte et exacte."},`
- **Décision** : note = 40 % interactions + 60 % mini-examen ; seuil 80 %. Sous le seuil : écran de bilan avec les scènes à revoir. Au-dessus : « Rejouer cette leçon » ou « Leçon suivante ».
- Une leçon de **mise en pratique** (synthèse) combine plusieurs types sur des tâches réalistes de bout en bout.

---

## 7. Le dessin

### 7.1 Les deux règles fondamentales
1. **Jamais de dessin sans raison.** Un dessin n'est dans un beat que si **la narration de ce beat le nomme ou le sous-entend directement**. Pas de décor, pas de remplissage, pas d'objet « pour faire joli ». **Un beat sans rien à montrer reste vide plutôt que chargé.** Dans ton plan de leçon, chaque dessin est justifié à côté du beat.
2. **Toujours tracé à la craie, et d'abord dessiné.** Tout apparaît trait après trait ; rien ne « pop ». **Une animation ne démarre qu'après le tracé** de l'objet, et seulement si elle illustre un état que la voix nomme (un écran qui s'allume, un réservoir qui se remplit, un neurone qui transmet un signal).

### 7.2 Choisir quoi dessiner (la procédure en cinq questions)
Pour **chaque beat**, avant d'écrire la moindre coordonnée :

1. **Quels sont les noms et les verbes de ma narration ?** (le beat dit « Aïcha appuie sur le bouton, l'écran s'allume » : *Aïcha, bouton, écran, s'allumer*.)
2. **Ces noms existent-ils comme objets ?** Cherche-les dans la ligne de ton module de `BESOINS-DESSINS.md`, puis `FICHE-PIOCHE.md` / `CATALOGUE.md`. **Un objet réel prime toujours sur une boîte.**
3. **Quel état ?** Chaque objet se dessine dans l'état que la narration décrit (`éteint` avant, `allumé` après).
4. **Faut-il l'animer ?** Seulement si la voix décrit le **mouvement** ou le **changement d'état** (verbe : s'allume, se remplit, tourne, chauffe, circule, tombe en panne).
5. **Que reste-t-il sans objet ?** Les **notions**, **étapes**, **catégories**, **valeurs** : boîtes `b`, cercles `o`, textes `t`, flèches `a`, **ou un gabarit** (processus, comparaison, frise, cycle…).

| Ce que dit la narration | Ce que tu dessines |
|---|---|
| Un objet réel, un lieu, un outil, un organe, une machine | **L'objet à sa vraie forme** (bibliothèque ou opérateur dédié) |
| Une action d'une personne | **La personne reliée à l'objet** par une flèche, avec une bulle ou une étiquette |
| Une notion abstraite (droit, comptabilité, gestion, rôle) | Les **documents réels** qui la portent (facture, registre, tampon, contrat, balance, organigramme) + une boîte pour la notion |
| Une suite d'étapes | **Frise horizontale** d'objets ou de boîtes numérotées |
| Une comparaison | **Gabarit à deux colonnes**, objets réels face à face |
| Un changement dans le temps | Le même objet **avant / après**, ou une animation d'état |
| Une valeur, une mesure | L'**instrument** réel (balance, manomètre, thermomètre, multimètre…), pas seulement un nombre écrit |
| Un lieu, une personne historique, une machine complexe que tu ne sais pas dessiner | Une **photo Wikimedia** avec **dessin de secours** |

### 7.3 Les objets à vraie forme (exigence forte)
- **Les rectangles sont réservés aux notions, concepts, catégories, étapes, valeurs.** Représenter un objet réel par un rectangle est **refusé**.
- **Ordinateur de bureau, portable, écran, unité centrale** : dessiner la vraie forme. Dis à voix haute **laquelle** tu montres.
- **Souris** : toujours une **vraie souris** avec ses deux boutons et sa molette ; le bouton dont on parle **clignote** (`ms` avec `"l"`, `"r"` ou `"m"`).
- **Clavier** : le **vrai clavier dessiné**, avec les touches évoquées **en surbrillance** (`kb` avec la liste). Quand on enseigne un raccourci, l'apprenant **voit** les touches s'allumer ; dis laquelle est à gauche, laquelle est à droite seulement si la position est exacte.
- **Menus et fenêtres** : dessine le **menu démarré réel** (liste d'options, entrée surlignée), pas un rectangle étiqueté ; **anime** son ouverture quand elle fait partie de l'explication.
- **Organes, pièces, composants** : forme reconnaissable, nommée par des étiquettes courtes reliées par des traits.
- **Personnes** : toujours **en action** (voir 7.7).

### 7.4 Les opérations de dessin
**Une opération inconnue ne dessine rien, sans erreur visible : n'invente jamais d'opération.** Liste disponible dans le moteur actuel :

| Op | Syntaxe | Emprise approximative |
|---|---|---|
| Texte | `["t",x,y,"texte\nligne 2","c",20]` | centré en x,y ; taille 19 par défaut ; pas de retour automatique : coupe avec `\n` |
| Boîte | `["b",x,y,l,h,"c","Étiquette"]` | x,y = coin haut-gauche ; **notions seulement** |
| Cercle | `["o",cx,cy,diamètre,"c","Étiquette"]` | étiquette taille 15 |
| Flèche | `["a",x1,y1,x2,y2,"y"]` | pointe en x2,y2 |
| Ligne | `["ln",x1,y1,x2,y2,"d"]` | |
| Ordinateur | `["pc",x,y,"c"]` | x±60, y−45 à y+52 |
| Téléphone | `["ph",x,y,"c"]` | x±24, y±42 |
| Personnage | `["f",x,y,"v"]` | x±28, y−53 à y+44 |
| Dossier | `["fo",x,y,"y","Étiquette"]` | x±42, y−24 à y+26 |
| Fichier | `["fi",x,y,"c","Mot\nligne 2"]` | x±26, y±34 ; **7 car. par ligne max** |
| Nuage | `["cl",x,y,"c"]` | x−80 à x+78, y−52 à y+32 |
| Engrenage | `["ge",x,y,"y"]` | rayon 36 |
| Souris | `["ms",x,y,"l"]` | x±34, y−62 à y+74 ; `"l"` `"r"` `"m"` `""` |
| Clavier | `["kb",x,y,largeur,["Ctrl","C"]]` | hauteur = largeur ÷ 11,8 × 4 ; largeur 330 à 780 |
| Unité centrale | `["tw",x,y,"c"]` | x±34, y±70 |
| Écran | `["mn",x,y,"c"]` | x±70, y−50 à y+62 |
| Animation | `["an","boot",x,y]` | l'écran `mn` posé en x,y s'allume, charge, affiche une page (≈ 4 s, bloquant) |
| Image | `["im",x,y,l,h,"mots anglais",[dessin de secours]]` | secours **obligatoire** |
| Mot nouveau | `["w","Mot","Définition"]` | panneau fixe y 372-438 |
| Effacer | `["x"]` | **premier élément du beat** |

**Quand la bibliothèque de dessins est fournie** (présence de `dessins/CATALOGUE.md` et de l'opérateur `dw` dans le moteur), tu **la préfères** aux opérations ci-dessus :

```js
["dw","ordinateur-portable",300,200,{etat:"éteint",nom:"poste"}],
["da","poste","animate-1",{vers:"allumé"}],          // l'objet est déjà tracé, il s'allume
["dw","souris",600,210,{etat:"clic-gauche"}],
["gb","processus-en-trois-temps",{…}]                // gabarit : mise en page déjà alignée
```
Tant qu'elle n'est pas fournie, tu utilises **uniquement** les opérations de la table, et tu composes les objets absents avec les formes existantes (recettes ci-dessous). **Dans les deux cas** : noms complets, nom jamais abrégé, état explicite, et justification du dessin dans le plan de leçon.

**Recettes d'objets composés** (mode sans bibliothèque) : portable = `mn` + `b` plate dessous (170×12) ; imprimante = `b` large + `b` plus étroite au-dessus + `fi` qui en sort ; clé USB = `b` étroite et longue + petite `b` au bout ; serveur / réseau = plusieurs `tw` reliés par `ln`, Internet = `cl` ; bulle de parole = `b` courte + `ln` oblique vers la personne.
**Besoin d'un objet introuvable** : ne triche pas. Note-le dans `ENGINE-REQUESTS.md` (besoin, scène, contournement).

### 7.5 Le tableau
- Toile **960 × 540**, centre x = 480. Zone utile : **x de 40 à 920, y de 60 à 440**.
- Les sous-titres recouvrent le bas : **rien de signifiant sous y = 448**.
- Le titre de scène est dessiné automatiquement en haut (y ≈ 34) : garde **y < 60 libre**.
- Quand un beat contient `w`, tout le reste tient **au-dessus de y = 366**.
- `["x"]` efface le tableau (sauf le titre) ; il est **le premier élément** du beat. Sans `x`, les nouveaux dessins s'ajoutent. Un beat sans `x` alors que le tableau est déjà chargé est une erreur de composition.
- **Couleurs** (sens constant dans toute une leçon) :

| Code | Teinte | Sens |
|---|---|---|
| `c` | cyan | élément principal, matériel, entrée, objet étudié |
| `y` | jaune | focus, mot-clé, traitement, ce qu'on regarde |
| `g` | vert | juste, résultat, sortie, bonne pratique |
| `r` | rouge | erreur, danger, piège |
| `v` | violet | personne, second acteur |
| `d` | gris | contexte, secondaire |
| `w` | blanc | texte, détails |

### 7.6 La composition (les sept règles)
1. **Un sujet principal par beat.** Un beat dessine une idée, pas toute la scène.
2. **Le dessin suit la narration** : on trace d'abord ce que la voix cite en premier. L'objet avant son étiquette ; les deux extrémités avant la flèche.
3. **Vraies formes pour les objets**, boîtes pour les notions.
4. **Alignement et rythme** : objets alignés sur une même ligne médiane (y ≈ 195-200), espacements réguliers, symétrie si possible, **marge ≥ 20 px**, **aucun chevauchement partiel**.
5. **Sens de lecture** : de gauche à droite, de haut en bas ; un processus se dessine en frise horizontale ; **le sens ne change pas d'un beat à l'autre**.
6. **Étiquettes** collées à l'objet (20 à 30 px dessous), de même taille dans un beat, **4 mots maximum**.
7. **Sobriété** : 4 à 8 éléments par beat, 10 maximum ; au-delà, coupe en deux beats.

**Gabarits éprouvés**
```js
// Processus en trois temps
["b",80,150,220,90,"c","Entrée"],["a",310,195,385,195,"y"],["b",390,150,180,90,"y","Traitement"],
["a",575,195,650,195,"y"],["b",660,150,220,90,"g","Sortie"],["t",480,300,"Légende en une ligne","d",22]
// Comparaison à deux colonnes
["b",100,130,320,110,"c","Notion A\nen deux lignes"],["b",540,130,320,110,"y","Notion B\nen deux lignes"],["t",480,310,"Ce qui les distingue","g",24]
// Personnage en action
["f",130,250,"v"],["a",200,225,290,215,"y"],/* objet à 150-250 px */,["b",120,150,150,40,"v","Aïcha"]
// Avant / après : deux objets réels face à face (x≈250 et x≈700, même y), l'un en r barré par deux ln croisées, l'autre en g
// Frise : ln horizontale + 4 cercles (o) alignés + légendes en t sous chaque cercle
```

### 7.7 Les personnages
- **Un personnage agit toujours** : il tient, pointe, manipule ou utilise un objet, relié par une flèche ; ou il **parle** avec une bulle ; ou il **s'adresse à une autre personne**. Il porte une étiquette de **prénom ou de rôle** (≤ 12 caractères), jamais une phrase.
- **Anti-modèle** : un personnage seul avec un texte à côté.
- Une scène qui introduit un personnage en début de leçon le garde **avec le même prénom** jusqu'à la fin de la leçon.

### 7.8 Anti-modèles (refusés)
- Un **personnage seul** avec un texte à côté.
- Un beat qui n'est **que du texte**.
- Un **objet réel dessiné par un rectangle**.
- Des éléments **éparpillés** sans alignement, flèche ni logique de lecture.
- Un texte qui **coupe** un objet ; deux textes superposés ; une boîte qui déborde.
- Un schéma qui **change de sens de lecture** d'un beat à l'autre.
- Un beat sans `x` qui empile sur un tableau chargé.
- Une **animation décorative** (qui n'illustre rien de la narration).
- Une **photo** quand le dessin existe, ou une photo **sans dessin de secours**.

### 7.9 Les images Wikimedia Commons
- Pour des **objets réels, lieux, documents ou personnages historiques** que tu ne sais pas dessiner proprement ; **1 à 2 par scène** maximum.
- Mots-clés **anglais, précis, factuels** (« ENIAC computer 1946 », « abacus », « computer motherboard », « USB flash drive »). Jamais de termes vagues.
- **Dessin de secours obligatoire** (6e argument), qui montre **la même idée**.
- Les crédits s'affichent : ne les masque pas. Une image **illustre** ; elle ne porte jamais seule l'explication. En cas de doute sur la pertinence, retiens le dessin.

---

## 8. La narration `s` (écrite pour la voix)

- **25 à 45 mots par beat**, 1 à 3 phrases. Plus long : coupe en deux beats.
- **Nombres, années, symboles en toutes lettres** : « mille neuf cent quarante-six », « quinze mille francs », « Contrôle plus C ». Pas de chiffres, ni `+ = → % / < >`, ni parenthèses, ni emojis, ni abréviations dans `s`.
- Sigles : à la première occurrence, en toutes lettres puis le sigle ; si un sigle se prononce mal, écris-le comme il se dit.
- **La narration mène, le dessin illustre.** Ne décris pas ce qui est évident à l'écran ; ne dis « à gauche / à droite » que si la position est exacte.
- Les textes **affichés** (`t`, `b`, `fi`…) sont des **étiquettes courtes** (4 mots maximum), jamais des phrases.
- Capacités de texte : largeur moyenne d'un caractère ≈ 0,5 × taille. Pour 300 px : 30 car. en taille 20 ; pour 600 px : 60 ; pour 880 px : 88. Une étiquette de boîte tient avec 6 px de marge ; sinon abrège ou ajoute `\n`.

---

## 9. Le format technique

### 9.1 Fichiers
```
index.html                  page à ouvrir (seul le titre se modifie)
config.js                   réglages : voix, seuil, poids, verrouillage
lessons/Lnn.js              une leçon par fichier (assemblée par l'outil)
lessons/_src/Lnn/           sources de travail : PLAN.md, SOURCES.md, meta.js, S01.js, S02.js…
exam.js                     toutes les questions de mini-examen
engine/                     moteur, styles et bibliothèque : NE PAS MODIFIER
tools/validate-lesson.js    validateur : obligatoire avant livraison
tools/build-lesson.js       assemble lessons/Lnn.js depuis lessons/_src/Lnn/
ENGINE-REQUESTS.md          tes demandes d'évolution du moteur
```
Une leçon non écrite est un gabarit (`planned`). Lis-le avant de l'écraser.

### 9.2 Format d'une scène
```js
({
 id:"MOD-L03-S01",           // MODULE-Lnn-Snn, dans l'ordre, sans doublon
 t:"Titre de la scène",      // titre du catalogue, tel quel
 b:[ { s:"Narration lue et sous-titrée.", d:[ ["op",…], ["op",…] ] }, … ],
 c:{ …activité… }
})
```
`s` est lue à voix haute **et** sous-titrée. `d` est dessiné **dans l'ordre pendant la narration** ; le beat suivant démarre quand la voix **et** le dessin sont finis.

---

## 10. Le processus de production (anti-troncature)

### 10.1 Ordre de travail pour une leçon
1. **Lire** (§1).
2. **Écrire le plan de leçon** dans `lessons/_src/Lnn/PLAN.md`. **Pour chaque scène** :
   - la notion, le **type de scène** (§3.2), les 1 à 3 mots nouveaux, l'analogie, l'exemple travaillé (**avec ses valeurs**), le piège ;
   - **la liste des beats** : pour chacun, la phrase-clé de la narration, **les objets dessinés avec leur état**, **la raison** de chaque dessin, l'animation éventuelle ;
   - l'activité (type, notion testée, idée fausse visée par chaque distracteur).
   Vérifie la progression (aucune notion avant sa définition), la variété des activités (≥ 3 types), la capacité finale de la leçon.
3. **Écrire scène par scène**, un fichier par scène (`S01.js`…) et `meta.js`. **Jamais plus de deux scènes par écriture.**
4. **Assembler** : `node tools/build-lesson.js n`.
5. **Écrire le mini-examen** dans `exam.js`.
6. **Valider** : `node tools/validate-lesson.js n`. **0 erreur obligatoire**, avertissements corrigés ou justifiés.
7. **Auto-audit** (§12).
8. **Livrer** avec le rapport (§13).

### 10.2 Règles anti-troncature (absolues)
- Aucun `...`, `etc.`, `TODO`, `à compléter`, `[contenu ici]`, ni scène copiée d'une autre.
- Aucune scène écrite « en version courte pour l'instant ».
- **Si tu manques de place pour finir** : arrête-toi proprement après la **dernière scène terminée et validée**, livre le lot, et liste **exactement** les scènes restantes. **Ne comprime jamais les dernières scènes pour tout faire tenir.**
- **La dernière scène vaut la première** : mêmes minimums, même densité de dessin, même soin pour l'activité.
- Ne réduis jamais un fichier existant. Pour modifier une scène, remplace **toute** la scène.
- Une longue leçon se livre **en lots** (par exemple scènes 1 à 4, puis 5 à 8). **Reprendre un lot est normal ; livrer un lot maigre ne l'est pas.**
- **Contrôle de densité** à chaque scène écrite : `wc -c lessons/_src/Lnn/Snn.js` (≥ 3 500 octets) et les colonnes beats / mots / éléments du validateur. Une scène en dessous de **6 beats** ou **180 mots** est **réécrite**, pas livrée.

### 10.3 Traçabilité factuelle
Crée `lessons/_src/Lnn/SOURCES.md` : pour chaque affirmation vérifiable (date, chiffre, norme, loi, mécanisme technique précis), la source ou la justification. **Aucune statistique inventée.** Aucune date incertaine : reformule sans la donnée. Le cadre juridique, fiscal ou réglementaire congolais que tu ne peux pas vérifier est **signalé « à vérifier »** et non affirmé. Rien n'est copié d'une source protégée : tout est reformulé avec tes propres mots.

### 10.4 Évolutions du moteur
Tu n'édites ni `engine/`, ni `index.html` (hors titre), ni `config.js`. Un besoin manquant (dessin, activité, animation) va dans `ENGINE-REQUESTS.md` avec : le besoin, la scène, le contournement utilisé. **Ne simule jamais une fonction inexistante.**

---

## 11. Pas de contenu pauvre : les six contrôles de profondeur

Avant de déclarer une scène terminée, réponds **par oui ou par non**, sans te mentir :

1. Un collégien qui n'écoute que la narration saurait-il **refaire** la tâche ou **expliquer** la notion à un camarade ?
2. Le **pourquoi** est-il dit, pas seulement le quoi ?
3. L'**exemple travaillé** contient-il des **valeurs concrètes** et se déroule-t-il **étape par étape** ?
4. Le **piège** est-il montré (en rouge), expliqué, puis corrigé (en vert) ?
5. Chaque **beat** a-t-il **au moins un objet à vraie forme ou un schéma structuré**, et chaque dessin est-il **justifié** par la narration ?
6. L'**activité** demande-t-elle d'**appliquer** la notion (pas de recopier), avec des distracteurs qui sont de **vraies erreurs** ?

Un seul « non » : réécris. Ne livre pas en espérant que ça passe.

---

## 12. La liste de relecture d'une scène

**Pédagogie**
- [ ] Une seule notion principale, annoncée par le titre du catalogue.
- [ ] Accroche concrète ; pourquoi, quoi, comment, exemple travaillé, piège, pont.
- [ ] Chaque mot technique est défini par `w` avant d'être utilisé ; 1 à 3 mots nouveaux.
- [ ] Rien n'est utilisé avant d'avoir été enseigné.
- [ ] Exemples locaux, variés, réalistes, chiffrés quand c'est utile.
- [ ] Aucune information fausse, périmée ou invérifiable.

**Narration**
- [ ] 6 à 8 beats, 180 à 260 mots, 25 à 45 mots par beat, phrases ≤ 20 mots en moyenne.
- [ ] Nombres, années, symboles et sigles écrits en toutes lettres.
- [ ] Ton chaleureux, tutoiement, aucune condescendance.

**Dessin**
- [ ] Objets réels avec leur forme ; boîtes seulement pour les notions.
- [ ] Chaque dessin est **justifié par la narration de son beat**.
- [ ] Chaque objet est dans le **bon état** ; chaque animation illustre un **changement nommé** par la voix.
- [ ] Un sujet par beat, 4 à 8 éléments, `x` au début de chaque nouveau sujet.
- [ ] Alignements, marges ≥ 20 px, sens de lecture, couleurs cohérentes avec §7.5.
- [ ] Rien sous y = 448 ; si `w`, rien sous y = 366.
- [ ] **Aucun personnage seul, aucun beat de texte seul.**
- [ ] Tout `im` a un dessin de secours.

**Activité**
- [ ] Teste l'application de la notion.
- [ ] Distracteurs = vraies idées fausses ; `f` explicatif ; deux indices gradués ; `k` qui commence par « Exact : ».
- [ ] Type varié par rapport aux scènes voisines (≥ 3 types dans la leçon).
- [ ] ≥ 1 question de mini-examen ajoutée dans `exam.js`, reformulée, avec `ref` correct.

**Technique**
- [ ] `node tools/validate-lesson.js n` : 0 erreur.
- [ ] Ids `MODULE-Lnn-Snn`, dans l'ordre, sans doublon.
- [ ] Syntaxe valide, aucune scène tronquée, nombre de scènes = catalogue.

---

## 13. Le rapport de livraison (format imposé)

Pour chaque lot livré :
1. **Scènes écrites** (ids) et **scènes restantes** (ids, raison exacte).
2. **Le tableau du validateur** (beats, mots, éléments, type d'activité).
3. **La taille de chaque fichier de scène** (octets).
4. Les **avertissements restants** et pourquoi ils sont acceptés.
5. Les **mots nouveaux** introduits, par scène.
6. Les **dessins** : objets utilisés (par leur nom complet), états, animations jouées, compositions de contournement.
7. Le contenu de `ENGINE-REQUESTS.md` (dessins, animations, activités demandés).
8. Les **points factuels à vérifier** (`SOURCES.md`).
9. Les **propositions** de redécoupage (scène trop dense, notion manquante) : proposées, jamais appliquées sans accord.

---

## 14. Messages de lancement

**Premier lot d'une leçon**
> Tu es l'agent de création de contenu ORIENT. Lis intégralement `ORIENT-PLAN-MAITRE-v2.md`, puis `README.md`, `ORIENT-API-DESSINS-SPEC.md` (§6 à §8), la ligne de ton module dans `BESOINS-DESSINS.md`, enfin `L01.js` et `L02.js` (la forme seulement, pas la profondeur). Écris la **leçon n° N du module MOD** avec **toutes** ses scènes du catalogue, au standard du plan maître : 6 à 8 beats, 180 à 260 mots, vrais dessins justifiés par la narration, objets dans le bon état, animations seulement quand la voix décrit un mouvement, mots nouveaux définis, activités variées, mini-examen de 10 à 14 questions. Commence par `PLAN.md`. Écris **deux scènes par écriture au maximum**, assemble avec `tools/build-lesson.js`, valide avec `tools/validate-lesson.js` (0 erreur). Si tu ne peux pas tout finir, arrête-toi à la dernière scène terminée et liste précisément ce qui reste : **ne comprime rien**. Livre le rapport du §13.

**Lot suivant (même leçon)**
> Reprends la leçon n° N du module MOD à la scène S0X. Relis d'abord `ORIENT-PLAN-MAITRE-v2.md` §3, §4, §7 et §10, puis `PLAN.md`. Écris les scènes suivantes **au même niveau de densité que la première** (vérifie octets, beats, mots). Assemble, valide, complète `exam.js`, livre le rapport.

---

## 15. Résumé des garde-fous

| Risque | Garde-fou |
|---|---|
| Cours trop courts | Minimums mesurés ; 6 contrôles de profondeur (§11) ; taille de fichier |
| Résumé de cours au lieu d'un cours | Six éléments par notion (§3.2) ; test de l'apprenant absent |
| Contenu tronqué | Un fichier par scène ; deux scènes par écriture ; arrêt propre ; rapport des restes |
| Dessins éclatés | Sept règles ; gabarits ; anti-modèles ; détection de débordements et chevauchements |
| Objets en rectangles | Règle « vraies formes » ; bibliothèque `dw` ; recettes ; photos avec secours |
| Personnage seul | Interdit ; la personne agit toujours (§7.7) |
| Dessin décoratif | « Jamais de dessin sans raison » ; justification dans `PLAN.md` |
| Animation gratuite | Elle illustre un changement que la voix nomme (§7.1) |
| Exercices faibles | Application, vraies idées fausses, retours par option, types variés, activités devant l'objet réel |
| Jargon non expliqué | Mot nouveau obligatoire (`w`) avant tout usage |
| Voix qui lit mal | Nombres et symboles en lettres, phrases courtes |
| Faits inventés | `SOURCES.md` ; « à vérifier » pour le cadre congolais incertain |
| Moteur abîmé | Moteur en lecture seule ; `ENGINE-REQUESTS.md` |