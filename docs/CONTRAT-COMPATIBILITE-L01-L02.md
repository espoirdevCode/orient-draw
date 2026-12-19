# Contrat de compatibilité des opérations L01/L02

**Périmètre de ce lot :** contrat documenté + exécution des opérations natives `dw`, `da`, `gb`. Ce lot ne prétend pas encore exécuter les anciennes opérations du moteur SKILL.

## Opérations historiques à préserver

Les formes ci-dessous proviennent des références de leçons et du plan maître ORIENT. Les coordonnées sont exprimées dans la toile du lecteur historique.

| Opérateur | Signature historique | Sémantique attendue | État dans ORIENT Draw |
|---|---|---|---|
| `t` | `["t",x,y,texte,couleur?,taille?]` | Texte centré | À adapter |
| `b` | `["b",x,y,largeur,hauteur,couleur?,libellé?]` | Boîte / notion | À adapter |
| `o` | `["o",cx,cy,diamètre,couleur?,libellé?]` | Cercle | À adapter |
| `ln` | `["ln",x1,y1,x2,y2,couleur?]` | Trait | À adapter |
| `a` | `["a",x1,y1,x2,y2,couleur?]` | Flèche orientée | À adapter |
| `pc` | `["pc",x,y,couleur?]` | Ordinateur de bureau | Alias à implémenter |
| `ph` | `["ph",x,y,couleur?]` | Téléphone | Alias à implémenter |
| `f` | `["f",x,y,variante?]` | Personnage | Adaptation de pose à implémenter |
| `fo` | `["fo",x,y,couleur?,libellé?]` | Dossier | Alias à implémenter |
| `fi` | `["fi",x,y,couleur?,texte?]` | Fichier/document | Alias à implémenter |
| `cl` | `["cl",x,y,couleur?]` | Nuage / réseau | Objet manquant |
| `ge` | `["ge",x,y,couleur?]` | Engrenage | Objet manquant |
| `ms` | `["ms",x,y,zone?]` | Souris, zone `l`, `r`, `m` ou vide | Alias + états à implémenter |
| `kb` | `["kb",x,y,largeur,touches?]` | Clavier avec touches mises en évidence | Alias + variantes à implémenter |
| `tw` | `["tw",x,y,couleur?]` | Unité centrale | Objet dédié à créer |
| `mn` | `["mn",x,y,couleur?]` | Écran / moniteur | Objet dédié à créer |
| `an` | `["an","boot",x,y]` | Démarrage de l'écran ciblé | Animation spécialisée à implémenter |
| `im` | `["im",x,y,l,h,mots,dessinSecours]` | Image documentaire avec fallback | Hors renderer autonome actuel |
| `w` | `["w",mot,définition]` | Panneau de vocabulaire | À adapter au layout du lecteur |
| `x` | `["x"]` | Effacer le beat courant | Responsabilité du lecteur / adaptateur |

**Règle de compatibilité :** aucun opérateur historique ne doit être ignoré silencieusement. Tant qu'un opérateur n'est pas implémenté, l'adaptateur doit produire une erreur explicite avec l'opérateur et le beat concernés.

## Opérations natives prises en charge dans ce lot

- `dw(id, x, y, options)` : dessin nommé.
- `da(name, animation, options)` : animation d'un dessin déjà déclaré dans la séquence.
- `gb(id, params)` : expansion récursive d'un gabarit vers des dessins `dw`.

L'adaptateur refuse les opérations inconnues, les animations sans cible, les noms dupliqués et les gabarits imbriqués au-delà de quatre niveaux. Les relations déclarées par les gabarits sont conservées pour la couche de connecteurs.

## Limites explicites du lot

- Les opérateurs historiques ci-dessus sont spécifiés mais ne sont pas encore traduits.
- `da` déclenche les animations génériques existantes `animate-1` à `animate-4`; les animations dédiées à chaque objet et la transition d'état `vers` restent à réaliser.
- L'animation est déclenchée après la phase de tracé du beat. La synchronisation fine avec narration/voix appartient au lecteur et n'est pas modifiée ici.
- Aucune leçon, aucun kit TR01/TR07 et aucun moteur SKILL n'est modifié.

## Validation attendue avant extension

1. Tests unitaires de l'adaptateur sur `dw`, `da`, `gb`, les erreurs et les relations.
2. Fixtures réelles extraites de L01/L02 pour chaque opérateur historique.
3. Comparaison visuelle des beats de référence dans le lecteur d'origine et dans ORIENT Draw.
4. Vérification desktop/mobile, reduced-motion, annulation et absence de résidus SVG.
