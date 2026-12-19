# Architecture de référence — L01/L02 → ORIENT Draw

**Date :** 19-12-2026  
**Statut :** conception issue de l'audit ; aucune modification du moteur SKILL ni des leçons de référence.

## 1. Décision centrale

ORIENT Draw doit devenir une **bibliothèque de dessin et de composition**, pas un générateur de pictogrammes. La qualité de L01.js et L02.js vient de scènes racontant une action précise : objets contextualisés, personnages en situation, détails utiles, progression visuelle et changements d'état synchronisés avec la narration.

La bibliothèque fournit des éléments dessinables et des capacités réutilisables. Elle ne doit jamais imposer un gabarit rigide qui remplace la composition libre d'une scène.

**Règle : une scène pédagogique peut combiner librement des primitives, des objets spécialisés, des personnages, des images documentaires et des animations.** Un objet réutilisable accélère la création ; il ne limite pas ce que l'auteur peut dessiner.

## 2. Références auditées

- `L01.js` : 8 leçons-scènes composées en beats. Références marquantes : piles de factures et traitement (S01), données brutes transformées en information (S02), boulier/ENIAC/puce/PC/téléphone (S03), processeur-RAM-stockage et analogies concrètes (S05), matériel/logiciel (S06), entrée-traitement-sortie (S07).
- `L02.js` : 8 leçons-scènes composées en beats. Références marquantes : démarrage/arrêt du poste (S01), bureau et corbeille (S02), fenêtres (S03), souris et clavier interactifs (S04), paramètres et Wi-Fi (S05), ports et périphériques (S06), clé USB et imprimante (S07), dépannage (S08).
- `orient-engine.js` : interprète les opérateurs historiques, révèle chaque groupe progressivement, synchronise narration et voix, anime le démarrage, et porte les interactions de quiz.

Ces fichiers sont des références de comportement et de qualité. Ils ne doivent pas être modifiés pour construire la bibliothèque.

## 3. Ce qu'il faut préserver du moteur historique

### 3.1 Grammaire de scène existante

Les opérateurs historiques observés dans L01/L02 sont :

| Famille | Opérateurs | Responsabilité |
|---|---|---|
| Texte et explication | `t`, `w` | Texte positionné, définition pédagogique |
| Formes et tracés | `b`, `o`, `ln`, `a`, `ge` | Boîtes, cercles, lignes, flèches, engrenage |
| Objets informatiques | `pc`, `ph`, `tw`, `mn`, `kb`, `ms` | Poste, téléphone, unité centrale, écran, clavier, souris |
| Documents | `fo`, `fi` | Dossier, fichier |
| Personnages | `f` | Personne en scène |
| Réseau et média | `cl`, `im` | Nuage/réseau, image documentaire |
| Mise en scène | `x`, `an` | Nettoyage du beat, animation spécialisée |

La bibliothèque ne doit pas remplacer ces possibilités par un catalogue fermé. Il faut conserver une voie de composition primitive pour tout ce qui n'est pas encore un objet enregistré.

### 3.2 Comportements à conserver

- Ordre déterministe des opérations dans un beat.
- Tracé progressif trait par trait, puis apparition des textes.
- Narration synchronisée avec la scène ; le dessin ne doit pas attendre la fin de la voix pour commencer.
- Animations spécialisées déclenchées au moment pédagogique prévu.
- Possibilité de dessiner une image documentaire avec un fallback dessiné.
- Contrôles clavier, tactile et quiz du lecteur hors du périmètre de la bibliothèque graphique.

## 4. Diagnostic de l'architecture ORIENT Draw actuelle

Le dépôt possède déjà un registre, des objets, des archétypes, des gabarits, des personnages et un adaptateur Rough.js. Les documents qui décrivent encore le dépôt comme vide ou sans moteur sont donc à réconcilier avec le code réel.

Les limites constatées dans les fichiers audités :

1. **Le renderer ne consomme que `dw`** dans `drawOperation`. Les opérations `da` et `gb` sont construites par l'API mais ne sont pas interprétées comme opérations de premier niveau par ce renderer.
2. **Les quatre animations d'archétype sont des métadonnées génériques.** Elles ne décrivent pas encore les mouvements spécifiques des objets (ex. bouton pressé, écran qui démarre, fiche USB insérée, corbeille qui reçoit un fichier).
3. **Les gabarits sont surtout des coordonnées fixes.** Ils ne suffisent pas à reproduire les compositions narratives libres et détaillées de L01/L02.
4. **Le personnage est un élément graphique**, mais la qualité d'une scène dépend aussi de sa pose, de sa cible, de ses mains et de l'action réellement visible.
5. **Le contrat des primitives historiques n'est pas encore un contrat testé.** Sans adaptateur et fixtures, une future évolution peut casser silencieusement les scènes existantes.
6. **Les objets informatiques ajoutés récemment doivent être jugés en scène**, pas seulement sur la présence de primitives SVG ou sur une galerie isolée.

## 5. Architecture cible

```text
Leçon (L01/L02 ou JSON futur)
  └── Beat narratif
       ├── narration + durée
       ├── scène libre
       │    ├── primitives Rough (formes, lignes, flèches, textes)
       │    ├── objets ORIENT Draw (ordinateur, clavier, souris, fichiers…)
       │    ├── personnages (pose + action + cible)
       │    ├── relations / annotations / légendes
       │    └── image documentaire avec fallback dessiné
       ├── événements visuels (dessiner, révéler, changer d'état, animer)
       └── interaction pédagogique (contrat séparé du renderer)
```

### Couche A — primitives libres

Une API de primitives Rough reste disponible pour tracer les formes spécifiques d'une scène. Elle garantit la liberté de composition et sert de fallback quand aucun objet du catalogue ne convient.

### Couche B — objets dessinés spécialisés

Chaque objet est une définition autonome avec :
- géométrie et détails reconnaissables ;
- points d'ancrage nommés (écran, port USB, bouton, zone de clic, poignée…) ;
- états visuels explicites ;
- primitives de dessin ordonnées ;
- justification pédagogique `quand` / `jamais-quand` ;
- seed stable et boîte exacte par état ;
- capacités d'animation réellement propres à l'objet.

Un objet ne doit pas être un rectangle générique avec un libellé. Il doit être identifiable par sa silhouette et ses détails, même sans texte.

### Couche C — personnages en action

Un personnage est défini par une pose, une tenue, une expression et une action liée à une cible. Les points de contact (main sur souris, doigt sur bouton, regard vers écran) doivent être cohérents avec la composition. Pas de personnage décoratif isolé.

### Couche D — composition de scène

Les gabarits sont des aides, jamais des contraintes absolues. Ils doivent permettre :
- placement libre et mise à l'échelle ;
- groupes et sous-groupes de dessin ;
- relations nommées entre ancres ;
- ordre de profondeur ;
- annotations et légendes ;
- alignement et distribution facultatifs ;
- scènes comparatives, séquentielles, narratives et documentaires.

### Couche E — timeline visuelle

Les actions sont exprimées comme une séquence explicite : dessiner, révéler, mettre en évidence, changer d'état, déplacer, cliquer, connecter, remplir, vider, démarrer ou arrêter. GSAP orchestre les transitions après le tracé Rough.js. Le runtime respecte pause, annulation, reduced-motion et nettoyage.

## 6. Compatibilité historique : adaptateur obligatoire

Ne pas réécrire L01.js ou L02.js. Construire un adaptateur isolé qui traduit leurs opérateurs en opérations internes.

Contrat de migration :

- Chaque opérateur historique doit avoir une fixture d'entrée et une sortie attendue.
- Un opérateur non reconnu doit produire une erreur lisible avec le nom de l'opérateur et l'identifiant du beat ; pas de suppression silencieuse.
- `x` doit effacer uniquement le groupe/beat courant prévu par le contrat.
- `an` doit déclencher une animation nommée sur l'objet ciblé, sans coupler le moteur de dessin à une leçon particulière.
- `im` doit garder son fallback local/dessiné lorsque le réseau est absent ou lent.
- Les primitives doivent garder leurs coordonnées, couleurs, libellés et ordre de dessin.
- Le lecteur historique reste le consommateur ; aucune migration de leçon ni de données n'est incluse dans cette phase.

## 7. Parcours et états UX du démonstrateur

1. L'auteur choisit une scène de référence L01 ou L02.
2. Il sélectionne un beat et peut rejouer le dessin.
3. Le renderer affiche le tracé progressif puis les annotations.
4. Il peut changer l'état d'un objet et déclencher son animation.
5. Il peut inspecter les erreurs de contrat et revenir à la scène précédente.

États obligatoires :
- chargement du renderer ;
- scène vide avec instruction utile ;
- rendu réussi ;
- erreur d'opérateur ou d'objet, localisée ;
- mode réduit ou animation désactivée ;
- absence réseau pour les images, avec fallback dessiné ;
- annulation/relecture sans éléments SVG résiduels.

Conception mobile : commandes tactiles d'au moins 44 px, SVG redimensionnable, pas de dépendance au survol, contrôles clavier accessibles.

## 8. Plan d'implémentation proposé

### Lot 1 — Contrat de compatibilité
- Extraire la liste complète des opérateurs de L01/L02 et leurs signatures.
- Créer des fixtures de non-régression représentatives couvrant chaque opérateur et chaque famille.
- Formaliser le contrat des primitives et les erreurs attendues.

### Lot 2 — Adaptateur historique
- Ajouter un module isolé de traduction opérateur historique → primitives / objets / événements.
- Ne pas modifier le moteur de leçon ni les fichiers L01/L02.
- Comparer les scènes rendues avant/après sur les mêmes beats.

### Lot 3 — Objets spécialisés
- Reprendre les objets informatiques en s'appuyant sur les silhouettes de L01/L02.
- Priorité : poste complet, écran, unité centrale, clavier, souris, téléphone, fichier, dossier, processeur, RAM, stockage, clé USB, imprimante.
- Définir les ancres et états réellement utilisés par les scènes.

### Lot 4 — Composition et personnage
- Ajouter groupes, profondeur, ancres, relations et placement libre.
- Faire de la main, du regard et de la posture des éléments liés à l'action.
- Valider les scènes complètes, pas seulement les objets seuls.

### Lot 5 — Timeline et démonstrateur
- Ajouter les animations spécialisées et leur cycle de vie.
- Démontrer au minimum les beats de démarrage, clic souris, copie clavier, insertion USB et entrée-traitement-sortie.
- Faire une revue visuelle sur navigateur desktop et viewport mobile.

## 9. Critères d'acceptation

- L01 et L02 restent inchangés et sont lisibles par le lecteur historique.
- 100 % des opérateurs historiques recensés ont une fixture et un résultat déterministe.
- Aucune primitive n'est perdue ou remplacée par un pictogramme générique.
- Les objets sont évalués dans au moins une scène narrative réelle.
- Les personnages interagissent visiblement avec leur cible.
- Le tracé, les textes et les animations sont synchronisés et annulables.
- Les modes sans réseau et reduced-motion restent fonctionnels.
- Les tests de contrat, tests de rendu et revue visuelle sont tous prouvés avant toute synchronisation vers TR07 ou TR01.

## 10. Hors périmètre

- Modification de `L01.js`, `L02.js`, `orient-engine.js`, `config.js`, CSS ou du lecteur SKILL.
- Déploiement ou synchronisation vers TR01/TR07.
- Migration de format de leçon, changement Supabase ou modification backend.
- Remplacement des scènes narratives par des gabarits fixes.
- Production massive des 623 objets avant validation visuelle du socle.

## 11. Sources de travail

- `ORIENT-SKILL-ENGINE/EXEMPLE-MODULE/L01.js`
- `ORIENT-SKILL-ENGINE/EXEMPLE-MODULE/L02.js`
- `ORIENT-SKILL-ENGINE/EXEMPLE-MODULE/orient-engine.js`
- `orient-draw/README.md`
- `orient-draw/docs/PLAN-PHASE-0.md`
- `orient-draw/docs/CONTRAT-TECHNIQUE-v0.md`
- `orient-draw/src/render/rough-renderer.js`
- `orient-draw/src/api/operations.js`
- `orient-draw/src/templates/index.js`
