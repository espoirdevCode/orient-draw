# ORIENT · Plan maître de création de contenu pédagogique (Version Agent)

> Ce document est la référence absolue de production de contenu pour **tout** module ORIENT.
> Il ne contient volontairement **aucune liste de modules ni de leçons** : le catalogue et le moteur te sont transmis séparément.

---

## 0. Règles d'or (non négociables)

1. **Un cours ORIENT n'est jamais un résumé.** Tu ne listes pas des idées : tu expliques le **pourquoi**, le **quoi**, le **comment pas à pas**, tu donnes un **exemple travaillé chiffré ou concret**, tu montres le **piège fréquent** et tu fais le **pont** vers la scène suivante.
2. **Niveau de départ : collégien.** Tout mot technique est introduit, défini avec `w` (90 caractères max) **avant** d'être réutilisé, puis illustré.
3. **Production complète, zéro troncature.** Interdiction absolue de `...`, `etc.`, `TODO`, « à compléter », ou de raccourcir les dernières scènes. Si la taille bloque, arrête-toi à la dernière scène complète et liste exactement celles qui restent.
4. **Voix + sous-titres + craie (Rough.js + GSAP).** Chaque beat combine une narration écrite **pour l'oreille** et un dessin structuré.
5. **Moteur en lecture seule.** Tu n'édites jamais `engine/`. Tu écris uniquement des données (`lessons/_src/Lnn/`, `lessons/Lnn.js`, `exam.js`).
6. **Évaluation à deux niveaux.** Chaque leçon se termine par un **mini-examen** (`ref` vers les scènes de la leçon). À la fin de **toutes les leçons d'un module**, un **grand examen de fin de module** croise les notions de l'ensemble des leçons.

---

## 1. Standards pédagogiques par scène

Chaque scène couvre **un seul point de connaissance** et suit une structure en **5 à 8 beats** (minimum absolu : 4) pour **140 à 260 mots de narration** :

| Beat | Rôle pédagogique | Ce que l'apprenant vit |
|---|---|---|
| 1 | **Accroche concrète** | Un personnage nommé (Aïcha, Brice, Fatou, Jean, Marie…) face à un problème réel du quotidien. |
| 2 | **Nommer (`w`)** | On introduit le mot exact avec le panneau « Mot nouveau » (`w`) et une définition simple. |
| 3 | **Expliquer le mécanisme** | Le « comment », étape par étape, avec une analogie claire et ses limites. |
| 4 | **Exemple travaillé** | Un cas concret détaillé avec des valeurs ou des actions précises. |
| 5 | **Piège fréquent & pont** | L'erreur typique des débutants, pourquoi elle est fausse, la phrase-clé et la transition. |

Contexte local : prénoms variés, scènes du quotidien africain francophone (boutique, marché, bureau, atelier, école, transport), montants en **francs CFA** (écrits en toutes lettres dans la narration `s`).

---

## 2. Règles de narration vocale (`s`)

- **25 à 45 mots par beat**, 1 à 3 phrases courtes (20 mots en moyenne, jamais plus de 28).
- **Tout en toutes lettres** dans `s` : nombres, années, durées, pourcentages, monnaies (« quinze minutes », « cinq mille francs », « trois jours »).
- **Interdits dans `s`** : chiffres (`0-9`), symboles (`+ = → % / < >`), parenthèses, emojis, abréviations (`ex.`, `cf.`, `etc.`).
- **Sigles** : toujours développés en toutes lettres à la première occurrence.
- **Double codage** : la voix explique, le dessin structure. Ne récite pas « à gauche il y a une boîte ».

---

## 3. Règles strictes de composition visuelle (anti-dessins éclatés)

- Toile **960 × 540**, centre `x = 480`.
- **Zone utile** : `x` de 40 à 920, `y` de 60 à 440.
- **Bande titre** : `y < 60` toujours libre.
- **Zone sous-titres** : rien d'important sous **`y = 448`**.
- **Panneau « Mot nouveau » (`w`)** : occupe `y = 372` à `438`. Si un beat contient `w`, **tout le reste doit tenir au-dessus de `y = 366`**.
- **Effacer le tableau** : mets `["x"]` en **premier élément** de chaque beat qui change de sujet.
- **Alignement et espacement** : marge minimale de 20 px entre deux éléments. **Jamais de texte posé sur un personnage (`f`)** ni deux étiquettes superposées.
- **Vraies formes pour les objets** (`pc`, `ph`, `f`, `fo`, `fi`, `cl`, `ge`, `ms`, `kb`, `tw`, `mn`). Les boîtes (`b`) sont réservées aux notions, étapes ou catégories.
- **Sobriété** : 3 à 8 éléments par beat (10 maximum). Un sujet principal par beat.

### Opérations autorisées (uniquement celles-ci)
`t`, `b`, `o`, `a`, `ln`, `pc`, `ph`, `f`, `fo`, `fi`, `cl`, `ge`, `ms`, `kb`, `tw`, `mn`, `an`, `im`, `w`, `x`.
Toute opération inconnue ne dessine rien.

### Codes couleur constants
- `c` (cyan) : notion principale, entrée, objet étudié
- `y` (jaune) : focus, mot-clé, traitement
- `g` (vert) : juste, résultat, bonne pratique
- `r` (rouge) : erreur, piège, danger
- `v` (violet) : personne, second acteur
- `d` (gris) : contexte, élément secondaire
- `w` (blanc) : texte neutre, détails

---

## 4. Activités notées et double évaluation

### Types disponibles (au moins 3 types différents par leçon, jamais 3 fois le même de suite)
- **QCM** (`o`, `a`, `f`, `h`, `k`) : 2 à 4 options, une seule bonne. `f` donne un retour explicatif pour chaque mauvaise option (`null` pour la bonne).
- **Ordre** (`i`, `h`, `k`) : 3 à 5 étapes données **dans le bon ordre**.
- **Glisser** (`t:"slot"`, `slots`, `items`, `m`, `h`, `k`) : 2 à 4 cases, 3 à 6 éléments (3 max par case, libellés ≤ 18 caractères). Max 1 par leçon.
- **Relier** (`t:"link"`, `L`, `R`, `m`, `h`, `k`) : 2 à 4 paires (libellés ≤ 30 caractères).
- **Touches** (`t:"keys"`, `keys`, `h`, `k`) : uniquement pour les raccourcis clavier.

### Règles de qualité
- `q` ≤ 120 caractères. Teste l'**application** sur une situation, jamais la récitation mot à mot.
- `h` : exactement **2 indices gradués** (1. reformule, 2. rapproche de la réponse).
- `k` : commence par `« Exact : »` et explique **le pourquoi**.

### Mini-examen et Grand examen
1. **Mini-examen de fin de leçon** (`exam.js`) : au moins 1 question QCM par scène de la leçon (avec `ref` = id de la scène), reformulée sur un autre contexte.
2. **Grand examen de fin de module** (`exam.js`, section finale) : couvre **toutes les leçons** du module avec des questions de synthèse et des mises en situation transversales qui croisent deux notions.

---

## 5. Processus de travail anti-troncature

1. Lire ce plan maître, `README.md`, et les leçons d'exemple (`L01.js`, `L02.js`, `L03.js`).
2. Écrire `lessons/_src/Lnn/PLAN.md` (notion, mots nouveaux, analogie, exemple, piège, beats, activité).
3. Écrire `meta.js` puis **un fichier par scène** (`S01.js`, `S02.js`…).
4. Assembler : `node tools/build-lesson.js n`.
5. Ajouter les questions dans `exam.js` (mini-examen + grand examen en fin de module).
6. Valider : `node tools/validate-lesson.js n` (**0 erreur obligatoire**).
7. Documenter les faits vérifiables dans `lessons/_src/Lnn/SOURCES.md`.
8. Livrer avec un rapport : scènes écrites/restantes, tableau des métriques (beats, mots, éléments, type d'activité), avertissements acceptés, mots nouveaux, contournements `ENGINE-REQUESTS.md`.
