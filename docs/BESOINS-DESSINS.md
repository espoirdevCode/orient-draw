# ORIENT · Besoins en dessins : objets, états et animations, module par module

> Document de **planification**, pas de code. Il dit **quels objets** la bibliothèque de dessins devra contenir, **quels états** chacun aura, et **quels modules** en ont besoin.
> Périmètre : 314 modules du catalogue (279 avec leçons détaillées, 1729 leçons, 9719 scènes). 623 objets, 18 archétypes d'animation.

## Comment lire ce document

- Un **objet** = un dessin à la craie réutilisable. Son identifiant est un **nom complet** (jamais d'abréviation) ; les formes courtes (`pc`, `cpu`, `laptop`…) sont des alias de recherche, définis au moment de la construction.
- Un **état** = une apparence ou une situation de l'objet que la narration peut nommer (`éteint`, `allumé`, `plein`…). Un objet est toujours dessiné dans un état ; l'état par défaut est le premier de la liste.
- Un **archétype d'animation** = une famille de mouvements partagée par plusieurs objets. Chaque objet hérite de **quatre animations**, `animate-1` à `animate-4`, définies par son archétype (voir §1) ; un objet peut en redéfinir une quand son comportement est particulier.
- La colonne « Modules » indique **combien de modules** réutilisent l'objet : plus le nombre est grand, plus l'objet est prioritaire.
- Le champ `quand` (« à utiliser quand la scène parle de… ») est rédigé **au moment de fabriquer** chaque dessin, avec l'objet sous les yeux. Il n'est pas pré-rempli ici.
- Les états nommés ici sont un **minimum**. La fabrication peut en ajouter si une leçon l'exige, jamais en retirer sans le signaler.

## 1. Les archétypes d'animation

Chaque objet s'anime **après avoir été dessiné** (le tracé à la craie vient d'abord). Une animation n'est jouée que si la narration nomme l'état ou le mouvement qu'elle montre.

| Archétype | animate-1 | animate-2 | animate-3 | animate-4 |
|---|---|---|---|---|
| **machine** | démarrer | fonctionner (mouvement continu) | surchauffer ou alerte | tomber en panne ou s'arrêter |
| **écran** | s'allumer et charger | afficher un contenu qui se construit | alerte ou erreur clignotante | s'éteindre |
| **saisie** | mise en évidence clignotante | pression ou clic | combinaison ou séquence | erreur de manipulation |
| **périphérique** | se brancher | échanger des données (flèches) | s'éjecter ou se débrancher | défaut de connexion |
| **conteneur** | se remplir | se vider | déborder ou fuir | niveau mesuré qui oscille |
| **flux** | faire circuler (impulsions le long du trait) | couper ou bloquer | inverser ou dériver | envoyer une impulsion unique |
| **vivant** | repos (respiration légère) | mouvement ou action | réaction ou alerte | évolution ou croissance |
| **plante** | germer | croître | fleurir ou fructifier | flétrir ou tomber malade |
| **document** | s'écrire ligne après ligne | se remplir ou se cocher | être tamponné ou validé | voyager vers un autre endroit |
| **outil** | s'approcher de la pièce | agir (frapper, couper, serrer…) | s'user ou casser | être rangé |
| **véhicule** | avancer | freiner et s'arrêter | charger ou décharger | tomber en panne |
| **structure** | se construire par étapes | subir une charge | montrer un défaut (fissure, fuite) | être terminée et mise en service |
| **signal** | émettre | se propager | s'atténuer ou être brouillé | être reçu |
| **instrument** | l'aiguille ou la valeur monte | l'aiguille ou la valeur descend | entrer en zone dangereuse | s'étalonner et se stabiliser |
| **symbole** | apparaître | pulser pour attirer l'attention | basculer d'un état à l'autre | être barré ou validé |
| **cellule** | repos | activité ou signal qui court | multiplication | agression ou dégât |
| **astre-météo** | se lever ou apparaître | se déplacer | se coucher ou être couvert | variation d'intensité |
| **personne** | rester debout (légère respiration) | changer de pose (voir états) | agir sur un objet relié | parler (bulle de parole) |

## 2. Les gabarits de composition (assemblages d'objets)

Ce ne sont pas des objets mais des **mises en page prêtes à l'emploi** qui placent plusieurs objets selon des coordonnées éprouvées. Chacun existe en version statique et, quand c'est utile, animée.

| Gabarit | Usage |
|---|---|
| `processus-en-trois-temps` | entrée → traitement → sortie, avec flèches |
| `processus-en-étapes-numérotées` | 3 à 5 étapes alignées, chiffres dessinés |
| `comparaison-à-deux-colonnes` | notion A face à notion B, ligne de synthèse dessous |
| `avant-et-après` | objet réel barré en rouge face au même objet correct en vert |
| `bon-et-mauvais-geste` | personne qui agit correctement face à personne qui commet l'erreur |
| `frise-chronologique` | 3 à 5 jalons sur une ligne, dates et étiquettes courtes |
| `cycle-fermé` | 3 à 6 étapes disposées en cercle avec flèches |
| `pyramide-à-niveaux` | 3 à 5 niveaux empilés (hiérarchie, besoins, normes) |
| `entonnoir` | éléments qui entrent larges et sortent triés |
| `balance-à-deux-plateaux` | comparer, peser le pour et le contre, équilibre ou déséquilibre |
| `organigramme-simple` | un chef, deux à quatre rattachés |
| `tableau-de-valeurs-travaillé` | exemple chiffré ligne par ligne avec totaux surlignés |
| `schéma-en-couches` | empilement de couches (réseau, sol, chaussée, logiciel) |
| `personnage-en-action` | personne reliée à l'objet qu'elle manipule, avec bulle de parole |
| `dialogue-à-deux` | deux personnes face à face avec bulles alternées |
| `objet-central-et-légendes` | un objet réel au centre-gauche, 2 à 4 légendes reliées par traits |
| `objet-éclaté` | un objet dont les parties s'écartent pour être nommées |
| `coupe-et-vue-de-dessus` | un même objet vu en coupe puis d'en haut |
| `schéma-de-circuit` | source, conducteur, récepteur, retour, avec sens du courant animé |
| `carte-et-itinéraire` | fond de carte, repères, trajet animé |
| `graphique-construit-pas-à-pas` | axes, puis points, puis courbe ou barres, puis lecture surlignée |
| `simulation-d'interface` | fenêtre ou menu dessiné où l'apprenant voit les clics et les touches mis en évidence |
| `liste-de-contrôle-dessinée` | cases à cocher qui se cochent au fil de la narration |
| `scène-de-métier` | décor minimal (atelier, bureau, champ, chantier) + 2 à 4 objets + personne en action |

## 3. Les dessins prioritaires

Les objets réutilisés par le plus de modules sont à fabriquer **en premier**. Les 40 premiers :

| Rang | Objet | Modules |
|---|---|---|
| 1 | `personne` | 314 |
| 2 | `document-papier` | 113 |
| 3 | `bulle-de-parole` | 108 |
| 4 | `flèche` | 91 |
| 5 | `écran` | 59 |
| 6 | `loupe` | 58 |
| 7 | `casque-de-chantier` | 56 |
| 8 | `panneau-de-sécurité` | 51 |
| 9 | `registre-et-cahier` | 47 |
| 10 | `ordinateur-portable` | 41 |
| 11 | `tableau-de-bord` | 41 |
| 12 | `groupe-de-personnes` | 39 |
| 13 | `éditeur-de-code` | 38 |
| 14 | `ampoule-d'idée` | 36 |
| 15 | `client-et-vendeur` | 35 |
| 16 | `coche-et-croix` | 35 |
| 17 | `gants-de-protection` | 35 |
| 18 | `graphique-en-courbe` | 35 |
| 19 | `livre-de-loi` | 32 |
| 20 | `mètre-ruban` | 32 |
| 21 | `calculatrice` | 31 |
| 22 | `tampon` | 31 |
| 23 | `facture` | 30 |
| 24 | `soleil` | 30 |
| 25 | `multimètre` | 29 |
| 26 | `camion` | 28 |
| 27 | `document-pdf` | 28 |
| 28 | `lavabo-et-savon` | 27 |
| 29 | `carnet-de-santé` | 26 |
| 30 | `contrat` | 26 |
| 31 | `lunettes-et-bouchons-de-protection` | 26 |
| 32 | `balance-de-décision` | 25 |
| 33 | `cadenas` | 25 |
| 34 | `budget` | 24 |
| 35 | `gilet-de-sécurité` | 24 |
| 36 | `pile-de-pièces-et-billets` | 24 |
| 37 | `serveur-informatique` | 24 |
| 38 | `balance-de-justice` | 23 |
| 39 | `masque-de-protection` | 23 |
| 40 | `ordinateur-de-bureau` | 23 |

Demandes explicites déjà formulées par le produit : `réservoir`, `soleil`, `bâtiment`, `panneau-solaire`, `mur-peint` et `pot-de-peinture` (peinture), `processeur`, `ordinateur-de-bureau`, `ordinateur-portable`, `eniac`, `corps-humain`, `cerveau`, `neurone`. Tous sont dans le catalogue ci-dessous.

## 4. Catalogue des objets par catégorie

### Personnes, corps et santé (69 objets)

| Identifiant | Archétype | États (le premier est le défaut) | Modules |
|---|---|---|---|
| `personne` | personne | debout, assise, lève-la-main, marche, pointe, porte-un-objet, parle, réfléchit, inquiète, contente | 314 |
| `groupe-de-personnes` | personne | réunion, file-d'attente, cercle, équipe-au-travail | 39 |
| `enfant` | personne | debout, joue, écrit, lève-la-main, dort | 21 |
| `bébé` | personne | endormi, éveillé, tète, pleure | 4 |
| `personne-âgée` | personne | debout, assise, avec-canne | 3 |
| `personne-en-fauteuil-roulant` | personne | immobile, se-déplace | 2 |
| `patient-allongé` | personne | allongé, assis-au-lit, perfusé | 23 |
| `corps-humain` | vivant | repos, mouvement, zone-surlignée, vue-des-organes | 4 |
| `silhouette-de-profil` | vivant | repos, posture-correcte, posture-incorrecte | 2 |
| `squelette` | vivant | entier, zone-surlignée, articulation-en-mouvement | 2 |
| `muscle` | vivant | relâché, contracté | 1 |
| `articulation` | vivant | repos, flexion, extension | 1 |
| `cerveau` | vivant | au-repos, en-activité, zone-surlignée | 6 |
| `neurone` | cellule | repos, signal | 3 |
| `cœur` | vivant | au-repos, bat, sous-effort, schéma-des-cavités | 4 |
| `vaisseaux-sanguins` | flux | repos, circulation, obstruction | 2 |
| `poumons` | vivant | inspiration, expiration, schéma-des-voies | 3 |
| `estomac` | vivant | vide, plein, digestion | 2 |
| `intestins` | vivant | repos, digestion, absorption | 1 |
| `foie` | vivant | repos, filtrage | 2 |
| `reins` | vivant | filtrage, schéma-du-néphron | 2 |
| `vessie` | conteneur | vide, pleine | 1 |
| `œil` | vivant | ouvert, fermé, fixe, schéma-en-coupe | 3 |
| `oreille` | vivant | écoute, schéma-en-coupe | 2 |
| `nez-et-bouche` | vivant | inspire, expire, goûte | 1 |
| `dent` | vivant | saine, carie, coupe | 1 |
| `peau-en-coupe` | vivant | saine, blessée, cicatrisation | 2 |
| `cheveu-en-coupe` | vivant | sain, abîmé, gainé | 1 |
| `cuir-chevelu` | vivant | sain, sec, gras, irrité | 1 |
| `ongle` | vivant | sain, abîmé, limé | 1 |
| `main` | vivant | ouverte, fermée, pince, se-lave | 1 |
| `mains-propres-et-sales` | vivant | sales, savonnées, rincées, propres | 5 |
| `fœtus-en-croissance` | vivant | début, milieu, terme | 2 |
| `utérus-en-coupe` | vivant | vide, grossesse, contraction | 1 |
| `goutte-de-sang` | cellule | repos, prélevée | 1 |
| `globule-rouge` | cellule | circule, déformé | 1 |
| `globule-blanc` | cellule | repos, attaque | 1 |
| `bactérie` | cellule | repos, multiplication, détruite | 5 |
| `virus-biologique` | cellule | libre, entre-dans-la-cellule, multiplication | 3 |
| `parasite-du-paludisme` | cellule | dans-le-moustique, dans-le-sang, dans-le-foie | 3 |
| `moustique` | vivant | vole, pique, posé | 3 |
| `mouche` | vivant | vole, posée | 3 |
| `rat` | vivant | court, immobile | 2 |
| `tension-artérielle-brassard` | instrument | dégonflé, gonflé, mesure | 3 |
| `thermomètre-médical` | instrument | bas, monte, fièvre | 8 |
| `stéthoscope` | outil | posé, écoute | 5 |
| `seringue` | outil | vide, remplie, injecte | 8 |
| `flacon-de-médicament` | conteneur | plein, vide, étiquette | 7 |
| `comprimé-et-gélule` | symbole | seul, dans-la-main, avalé | 4 |
| `perfusion` | conteneur | pleine, coule, vide | 4 |
| `pansement-et-bandage` | outil | rouleau, posé, serré | 2 |
| `masque-de-protection` | outil | posé, porté | 23 |
| `gants-de-protection` | outil | posés, enfilés | 35 |
| `lavabo-et-savon` | outil | vide, eau-qui-coule | 27 |
| `poubelle-médicale` | conteneur | ouverte, fermée, pleine | 2 |
| `lit-d'hôpital` | structure | vide, occupé | 3 |
| `brancard` | véhicule | vide, transporte | 1 |
| `ambulance` | véhicule | à-l'arrêt, roule, sirène | 4 |
| `civière-et-secouristes` | personne | soulève, transporte | 5 |
| `défibrillateur` | machine | éteint, analyse, choc | 2 |
| `trousse-de-secours` | conteneur | fermée, ouverte | 6 |
| `balance-pèse-personne` | instrument | vide, pèse | 5 |
| `toise` | instrument | enfant-mesuré | 2 |
| `carnet-de-santé` | document | fermé, ouvert, vaccin-coché | 26 |
| `microscope` | machine | éteint, en-observation | 8 |
| `tube-à-essai` | conteneur | vide, rempli, agité | 2 |
| `boîte-de-pétri` | conteneur | vide, culture | 1 |
| `centrifugeuse` | machine | arrêt, rotation | 2 |
| `test-de-diagnostic-rapide` | document | vierge, positif, négatif | 2 |

### Informatique et numérique (92 objets)

| Identifiant | Archétype | États (le premier est le défaut) | Modules |
|---|---|---|---|
| `ordinateur-de-bureau` | écran | éteint, allumé, chargement, page-ouverte, planté | 23 |
| `ordinateur-portable` | écran | fermé, éteint, allumé, chargement, page-ouverte | 41 |
| `écran` | écran | éteint, allumé, chargement, page-ouverte, erreur | 59 |
| `unité-centrale` | machine | éteinte, en-marche, ouverte-composants | 1 |
| `clavier` | saisie | repos, touches-en-surbrillance, touche-enfoncée | 3 |
| `souris` | saisie | repos, clic-gauche, clic-droit, molette, glisse | 3 |
| `pavé-tactile` | saisie | repos, un-doigt, deux-doigts | 1 |
| `smartphone` | écran | éteint, verrouillé, allumé, appel, application-ouverte | 19 |
| `tablette-tactile` | écran | éteinte, allumée, application-ouverte | 5 |
| `imprimante` | machine | éteinte, en-attente, impression, bourrage | 7 |
| `scanner-de-documents` | machine | éteint, numérisation | 2 |
| `clé-usb` | périphérique | seule, branchée, transfert, éjectée | 1 |
| `disque-dur` | périphérique | éteint, lecture, écriture, plein | 5 |
| `carte-mémoire` | périphérique | seule, insérée | 2 |
| `processeur` | machine | marche, calcul, surchauffe | 1 |
| `mémoire-vive` | machine | vide, remplie, saturée | 2 |
| `carte-mère` | machine | éteinte, sous-tension | 1 |
| `carte-graphique` | machine | repos, calcul | 2 |
| `alimentation-de-l'ordinateur` | machine | éteinte, en-marche | 2 |
| `ventilateur` | machine | arrêt, rotation | 2 |
| `batterie-d'appareil` | conteneur | vide, charge, pleine | 2 |
| `câble-usb` | flux | débranché, branché, transfert | 2 |
| `câble-hdmi` | flux | débranché, branché, image | 1 |
| `câble-réseau` | flux | débranché, branché, trafic | 4 |
| `casque-audio` | périphérique | posé, porté, son | 2 |
| `microphone` | signal | éteint, enregistre | 2 |
| `haut-parleur` | signal | muet, émet | 1 |
| `webcam` | signal | éteinte, filme | 2 |
| `routeur-wifi` | signal | éteint, émet, connecté, brouillé | 4 |
| `modem` | machine | éteint, synchronisation, connecté | 1 |
| `serveur-informatique` | machine | éteint, en-service, surcharge | 24 |
| `baie-de-serveurs` | structure | éteinte, en-service, alerte | 3 |
| `centre-de-données` | structure | extérieur, intérieur | 3 |
| `nuage-internet` | symbole | vide, données-qui-montent, données-qui-descendent | 7 |
| `réseau-d'ordinateurs` | flux | déconnecté, connecté, message-qui-circule | 11 |
| `site-web` | document | vide, chargement, page-affichée, erreur | 6 |
| `navigateur-web` | écran | fermé, onglet-ouvert, chargement, page-affichée | 10 |
| `moteur-de-recherche` | écran | vide, saisie, résultats | 4 |
| `barre-d'adresse` | document | vide, saisie, adresse-complète | 2 |
| `fenêtre-de-logiciel` | écran | ouverte, déplacée, réduite, fermée, agrandie | 5 |
| `bureau-du-système` | écran | vide, icônes, fenêtre-ouverte | 1 |
| `menu-démarrer` | écran | fermé, ouvert, option-surlignée | 1 |
| `corbeille` | conteneur | vide, pleine, restauration | 1 |
| `dossier` | document | fermé, ouvert, rempli, sélectionné | 16 |
| `fichier` | document | nouveau, ouvert, modifié, enregistré, supprimé | 5 |
| `arborescence-de-dossiers` | structure | racine, déployée, chemin-surligné | 3 |
| `icône-d'application` | symbole | repos, survolée, cliquée | 1 |
| `curseur-de-souris` | symbole | flèche, main, sablier | 2 |
| `cadenas` | symbole | ouvert, fermé, forcé | 25 |
| `clé-de-sécurité` | symbole | seule, dans-la-serrure | 1 |
| `mot-de-passe` | document | caché, visible, faible, solide | 3 |
| `pare-feu` | structure | actif, bloque, inactif | 4 |
| `virus-informatique` | symbole | dormant, infecte, supprimé | 3 |
| `bouclier-de-sécurité` | symbole | actif, attaqué, brisé | 15 |
| `courriel` | document | brouillon, envoyé, reçu, lu | 8 |
| `boîte-de-réception` | conteneur | vide, messages, saturée | 1 |
| `pièce-jointe` | document | attachée, détachée | 1 |
| `visioconférence` | écran | connexion, participants, partage-d'écran | 6 |
| `tableur` | écran | vide, données, formule, graphique | 16 |
| `traitement-de-texte` | écran | page-vierge, saisie, mise-en-forme | 6 |
| `diaporama` | écran | diapositive, transition | 1 |
| `document-pdf` | document | fermé, ouvert, signé | 28 |
| `éditeur-de-code` | écran | vide, code-écrit, erreur, exécution | 38 |
| `terminal-de-commandes` | écran | invite, commande, résultat, erreur | 12 |
| `base-de-données` | structure | vide, remplie, requête | 15 |
| `table-de-base-de-données` | document | vide, lignes, ligne-surlignée | 4 |
| `interface-de-programmation` | flux | requête, réponse, erreur | 7 |
| `organigramme-de-programme` | structure | départ, test, boucle, fin | 2 |
| `variable-informatique` | conteneur | vide, valeur, modifiée | 3 |
| `boucle-de-programme` | flux | tour-1, tours, sortie | 4 |
| `condition-de-programme` | symbole | vrai, faux | 1 |
| `fonction-de-programme` | machine | appel, calcul, retour | 4 |
| `tableau-de-valeurs` | structure | vide, rempli, case-surlignée | 3 |
| `pile-de-données` | structure | vide, empile, dépile | 1 |
| `file-de-données` | structure | vide, entre, sort | 1 |
| `arbre-de-données` | structure | racine, branches, parcours | 2 |
| `graphe-de-données` | structure | nœuds, chemin-surligné | 1 |
| `dépôt-de-versions` | structure | vide, historique, branches | 3 |
| `branche-de-versions` | flux | création, fusion, conflit | 1 |
| `conteneur-logiciel` | structure | vide, démarre, en-marche | 8 |
| `machine-virtuelle` | écran | éteinte, démarre, en-marche | 2 |
| `notification` | symbole | apparaît, pulse | 9 |
| `application-mobile` | écran | installation, ouverte | 2 |
| `réseau-social` | écran | fil-d'actualité, publication, message | 2 |
| `code-binaire` | symbole | zéros-et-uns, octet-surligné | 2 |
| `intelligence-artificielle` | machine | repos, réfléchit, répond | 3 |
| `robot-conversationnel` | écran | attend, répond | 2 |
| `réseau-de-neurones-artificiels` | structure | couches, signal-qui-traverse | 3 |
| `graphique-à-barres` | instrument | vide, barres-qui-montent, barre-surlignée | 13 |
| `graphique-en-courbe` | instrument | axes, courbe-tracée, point-surligné | 35 |
| `graphique-circulaire` | instrument | cercle, parts | 6 |
| `tableau-à-double-entrée` | structure | vide, rempli, case-surlignée | 10 |

### Électricité, énergie et télécommunications (50 objets)

| Identifiant | Archétype | États (le premier est le défaut) | Modules |
|---|---|---|---|
| `prise-électrique` | périphérique | libre, branchée, surchargée | 4 |
| `interrupteur` | symbole | ouvert, fermé | 5 |
| `ampoule` | astre-météo | éteinte, allumée, grillée | 4 |
| `lampe-torche` | astre-météo | éteinte, allumée | 1 |
| `pile` | conteneur | pleine, usée | 2 |
| `batterie-de-stockage` | conteneur | déchargée, en-charge, pleine | 3 |
| `fil-électrique` | flux | hors-tension, sous-tension, coupé | 4 |
| `circuit-électrique` | flux | ouvert, fermé, court-circuit | 4 |
| `disjoncteur` | symbole | enclenché, déclenché | 3 |
| `fusible` | symbole | intact, fondu | 3 |
| `tableau-électrique` | structure | fermé, ouvert, disjoncteur-déclenché | 3 |
| `compteur-électrique` | instrument | à-l'arrêt, tourne | 3 |
| `multimètre` | instrument | éteint, mesure-tension, mesure-courant, mesure-résistance | 29 |
| `résistance-électrique` | machine | repos, chauffe | 2 |
| `condensateur` | conteneur | déchargé, chargé | 2 |
| `diode` | symbole | passante, bloquante | 1 |
| `transistor` | symbole | bloqué, passant | 1 |
| `carte-électronique` | machine | éteinte, sous-tension, composant-défectueux | 3 |
| `microcontrôleur` | machine | éteint, exécute | 1 |
| `capteur` | signal | inactif, détecte | 7 |
| `actionneur` | machine | repos, actionné | 1 |
| `automate-programmable` | machine | arrêt, marche, défaut | 1 |
| `relais-électrique` | symbole | repos, collé | 2 |
| `transformateur` | machine | hors-tension, élève, abaisse | 2 |
| `moteur-électrique` | machine | arrêt, rotation, surchauffe | 5 |
| `variateur-de-vitesse` | machine | arrêt, accélération | 1 |
| `alternateur` | machine | arrêt, rotation, production | 4 |
| `groupe-électrogène` | machine | arrêt, démarrage, en-marche, panne-de-carburant | 2 |
| `onduleur` | machine | veille, secours, alarme | 3 |
| `panneau-solaire` | astre-météo | nuit, jour, ombré, incliné | 4 |
| `champ-solaire` | structure | vide, installé, en-production | 2 |
| `régulateur-de-charge` | machine | éteint, charge, pleine | 2 |
| `éolienne` | machine | arrêt, rotation | 1 |
| `barrage-hydroélectrique` | structure | retenue, turbinage, crue | 3 |
| `centrale-électrique` | structure | arrêt, production | 2 |
| `pylône-et-lignes` | structure | hors-tension, transport | 2 |
| `poste-de-distribution` | structure | hors-tension, distribution | 1 |
| `poteau-électrique` | structure | debout, incliné, câble-tombé | 2 |
| `compteur-prépayé` | instrument | crédit, épuisé | 2 |
| `soleil` | astre-météo | lever, midi, coucher | 30 |
| `lune` | astre-météo | croissant, pleine | 1 |
| `antenne-relais` | signal | éteinte, émet, surcharge | 3 |
| `pylône-de-télécommunication` | structure | monté, en-service | 2 |
| `satellite` | signal | orbite, émet, reçoit | 3 |
| `onde-radio` | signal | émise, se-propage, reçue | 4 |
| `fibre-optique` | flux | nue, éclairée, coupée | 3 |
| `soudeuse-de-fibre` | machine | prête, fusion | 1 |
| `réflectomètre-optique` | instrument | éteint, trace | 1 |
| `bobine-de-câble` | conteneur | pleine, déroulée | 1 |
| `prise-d'abonné` | périphérique | libre, raccordée | 1 |

### Industrie, mécanique et maintenance (79 objets)

| Identifiant | Archétype | États (le premier est le défaut) | Modules |
|---|---|---|---|
| `engrenage` | machine | arrêt, rotation, dent-cassée | 22 |
| `poulie-et-courroie` | machine | arrêt, rotation, courroie-détendue | 1 |
| `roulement` | machine | arrêt, rotation, usé | 4 |
| `vis-et-écrou` | outil | séparés, serrés, desserrés | 2 |
| `boulon-et-rondelle` | outil | séparés, assemblés | 2 |
| `arbre-de-transmission` | machine | arrêt, rotation | 1 |
| `ressort` | outil | repos, comprimé, détendu | 2 |
| `levier` | outil | repos, actionné | 1 |
| `vérin` | machine | rentré, sorti | 3 |
| `pompe` | machine | arrêt, pompage, cavitation | 7 |
| `vanne` | symbole | ouverte, fermée, à-moitié | 6 |
| `tuyauterie` | flux | vide, écoulement, fuite | 10 |
| `réservoir` | conteneur | vide, plein, niveau-bas, fuite | 4 |
| `cuve-de-stockage` | conteneur | vide, plein, niveau-haut | 2 |
| `compresseur` | machine | arrêt, compression | 3 |
| `manomètre` | instrument | zéro, monte, zone-rouge | 10 |
| `thermomètre-industriel` | instrument | froid, chaud, zone-rouge | 6 |
| `débitmètre` | instrument | zéro, débit | 3 |
| `sonde-de-niveau` | instrument | bas, haut | 1 |
| `boucle-de-régulation` | flux | stable, perturbée, corrigée | 4 |
| `bande-transporteuse` | machine | arrêt, défile | 2 |
| `chaîne-de-production` | structure | vide, pièces-qui-avancent, goulot | 4 |
| `robot-industriel` | machine | repos, mouvement, arrêt-d'urgence | 1 |
| `presse` | machine | ouverte, pressage | 1 |
| `tour-d'usinage` | machine | arrêt, coupe | 1 |
| `fraiseuse` | machine | arrêt, coupe | 2 |
| `perceuse` | machine | arrêt, perçage | 1 |
| `meuleuse` | machine | arrêt, étincelles | 3 |
| `poste-à-souder` | machine | éteint, arc, pièce-soudée | 4 |
| `électrode-et-pièce` | outil | écartées, arc, cordon | 1 |
| `chalumeau` | outil | éteint, flamme | 1 |
| `cordon-de-soudure` | document | correct, défaut-de-porosité, défaut-de-fissure | 2 |
| `casque-de-soudeur` | outil | relevé, baissé | 1 |
| `tôle-et-pièce-métallique` | structure | brute, tracée, découpée, pliée | 6 |
| `pied-à-coulisse` | instrument | fermé, ouvert, mesure | 8 |
| `micromètre` | instrument | fermé, mesure | 3 |
| `règle-et-équerre` | instrument | posées, mesure | 15 |
| `jauge-de-contrôle` | instrument | passe, ne-passe-pas | 4 |
| `balance-de-précision` | instrument | vide, pèse | 12 |
| `pastille-de-conformité` | symbole | conforme, non-conforme | 2 |
| `moteur-thermique` | machine | arrêt, quatre-temps, surchauffe | 3 |
| `piston-et-cylindre` | machine | point-mort-bas, compression, explosion | 1 |
| `radiateur-et-liquide-de-refroidissement` | machine | froid, chaud, fuite | 1 |
| `huile-moteur` | conteneur | niveau-bas, niveau-correct | 5 |
| `filtre` | machine | propre, encrassé | 4 |
| `bougie-d'allumage` | machine | éteinte, étincelle | 1 |
| `injecteur` | machine | fermé, injecte | 1 |
| `boîte-de-vitesses` | machine | point-mort, rapport-engagé | 1 |
| `embrayage` | machine | embrayé, débrayé | 1 |
| `frein-à-disque` | machine | libre, serré, usé | 4 |
| `amortisseur` | machine | repos, compression | 1 |
| `pneu-et-roue` | véhicule | dégonflé, gonflé, crevé | 5 |
| `batterie-de-véhicule` | conteneur | déchargée, chargée | 2 |
| `démarreur-de-véhicule` | machine | arrêt, lance-le-moteur | 1 |
| `alternateur-de-véhicule` | machine | arrêt, charge | 1 |
| `automobile` | véhicule | arrêtée, roule, en-panne, capot-ouvert | 6 |
| `moto` | véhicule | arrêtée, roule, en-panne | 1 |
| `camion` | véhicule | vide, chargé, roule, en-panne | 28 |
| `camionnette-de-livraison` | véhicule | vide, chargée, livre | 2 |
| `autobus-et-minibus` | véhicule | à-l'arrêt, passagers-montent, roule | 2 |
| `engin-de-terrassement` | véhicule | arrêt, creuse, charge | 5 |
| `chargeuse` | véhicule | arrêt, remplit-le-godet, déverse | 4 |
| `bulldozer` | véhicule | arrêt, pousse | 2 |
| `niveleuse` | véhicule | arrêt, nivelle | 3 |
| `compacteur` | véhicule | arrêt, compacte | 3 |
| `grue` | véhicule | repliée, soulève, pivote | 7 |
| `chariot-élévateur` | véhicule | vide, soulève, transporte | 4 |
| `transpalette` | véhicule | vide, charge, déplace | 2 |
| `élingue-et-crochet` | outil | seule, accrochée, charge-levée | 2 |
| `cadenas-de-consignation` | symbole | ouvert, posé, retiré | 3 |
| `étiquette-de-consignation` | document | vierge, posée | 4 |
| `extincteur` | outil | rangé, goupille-retirée, en-action | 16 |
| `détecteur-de-fumée` | signal | calme, alarme | 2 |
| `panneau-de-sécurité` | symbole | interdiction, danger, obligation, secours | 51 |
| `casque-de-chantier` | outil | posé, porté | 56 |
| `gilet-de-sécurité` | outil | porté, visible | 24 |
| `chaussures-de-sécurité` | outil | portées | 3 |
| `lunettes-et-bouchons-de-protection` | outil | portés | 26 |
| `harnais-de-sécurité` | outil | enfilé, accroché | 4 |

### Bâtiment, travaux publics, urbanisme (49 objets)

| Identifiant | Archétype | États (le premier est le défaut) | Modules |
|---|---|---|---|
| `bâtiment` | structure | terrain-vide, fondations, murs, toit, fini | 22 |
| `maison-de-plain-pied` | structure | chantier, fini, coupe | 3 |
| `immeuble-à-étages` | structure | chantier, fini, étages-qui-montent | 1 |
| `plan-de-bâtiment` | document | vierge, tracé, cotes-ajoutées | 22 |
| `plan-de-masse` | document | vierge, tracé, parcelle-surlignée | 4 |
| `coupe-de-bâtiment` | document | tracée, niveaux-cotés | 2 |
| `façade` | document | tracée, ouvertures-surlignées | 3 |
| `échelle-graphique` | instrument | tracée, distance-mesurée | 1 |
| `fondation` | structure | fouille, ferraillage, coulée | 2 |
| `mur-en-briques` | structure | vide, rangs-qui-montent, fini | 1 |
| `plancher-dalle` | structure | coffrage, coulée, séchage | 2 |
| `toiture` | structure | charpente, couverture, fuite | 3 |
| `escalier` | structure | tracé, monté | 3 |
| `porte-et-fenêtre` | structure | fermée, ouverte, en-pose | 5 |
| `béton-frais` | conteneur | sec, mélange, coulée | 2 |
| `bétonnière` | machine | arrêt, rotation, verse | 3 |
| `armature-d'acier` | structure | barres, cadres, ligature | 2 |
| `coffrage` | structure | monté, rempli, décoffré | 1 |
| `brique-et-parpaing` | symbole | seule, empilées | 3 |
| `sable-gravier-ciment` | conteneur | séparés, mélange | 1 |
| `truelle-et-niveau` | outil | posés, en-action | 4 |
| `fil-à-plomb` | instrument | suspendu, vertical | 1 |
| `niveau-à-bulle` | instrument | incliné, horizontal | 4 |
| `brouette` | véhicule | vide, chargée, poussée | 2 |
| `échafaudage` | structure | monté, personne-dessus, défaut | 3 |
| `échelle` | outil | rangée, posée, instable | 8 |
| `tranchée-et-terrassement` | structure | terrain-plat, creusée, remblayée | 1 |
| `route` | structure | piste, couches, asphaltée | 2 |
| `coupe-de-route` | structure | couches-superposées, compactage | 1 |
| `caniveau-et-drain` | flux | sec, eau-qui-coule, bouché | 4 |
| `pont` | structure | travée, charge, fissure | 2 |
| `carte-topographique` | document | vierge, courbes-de-niveau, point-marqué | 4 |
| `théodolite-et-niveau-optique` | instrument | monté, visée | 1 |
| `trépied-et-mire` | instrument | installés, lecture | 1 |
| `récepteur-GNSS` | signal | éteint, recherche, position-fixée | 3 |
| `drone` | véhicule | au-sol, vole, photographie | 4 |
| `carte-urbaine` | document | quartiers, réseaux, zone-surlignée | 12 |
| `parcelle-et-titre-foncier` | document | parcelle, bornes, titre-tamponné | 4 |
| `borne-de-limite` | symbole | plantée, déplacée | 4 |
| `robinet` | symbole | fermé, ouvert, fuit | 2 |
| `évier-et-lavabo` | structure | sec, eau-qui-coule, bouché | 1 |
| `toilettes` | structure | propres, chasse, bouchées | 2 |
| `chauffe-eau` | machine | froid, chauffe | 1 |
| `tuyau-d'évacuation` | flux | libre, bouché | 1 |
| `fosse-septique` | conteneur | vide, pleine | 2 |
| `carrelage` | structure | support, pose, joints | 1 |
| `rouleau-et-pinceau` | outil | propre, peint | 2 |
| `pot-de-peinture` | conteneur | fermé, ouvert, vide | 3 |
| `mur-peint` | structure | brut, enduit, peint, défaut | 2 |

### Nature, agriculture, forêt et environnement (65 objets)

| Identifiant | Archétype | États (le premier est le défaut) | Modules |
|---|---|---|---|
| `arbre` | plante | graine, pousse, adulte, mort | 7 |
| `forêt` | plante | dense, coupe-rase, reboisement | 5 |
| `plante-cultivée` | plante | graine, levée, croissance, récolte | 18 |
| `manioc` | plante | bouture, croissance, racines-récoltées | 3 |
| `maïs` | plante | semis, tige, épi, séchage | 1 |
| `banane-plantain` | plante | rejet, croissance, régime | 1 |
| `arachide` | plante | semis, floraison, gousses | 1 |
| `riz` | plante | repiquage, croissance, épis | 1 |
| `palmier-à-huile` | plante | jeune, adulte, régime | 1 |
| `cacaoyer` | plante | jeune, cabosses | 1 |
| `caféier` | plante | jeune, cerises | 1 |
| `légume-feuille` | plante | semis, croissance, récolte | 1 |
| `tomate` | plante | plant, fruits-verts, fruits-mûrs | 1 |
| `pépinière` | structure | semis, repiquage, plants-prêts | 1 |
| `graine-et-germination` | plante | graine, racine, tige | 2 |
| `feuille-et-photosynthèse` | plante | jour, nuit | 1 |
| `racine-et-sol` | plante | croissance, absorption | 1 |
| `fleur-et-pollinisation` | plante | fermée, ouverte, abeille | 2 |
| `abeille-et-ruche` | vivant | repos, butine, miel | 2 |
| `sol-en-coupe` | structure | horizons, sec, humide, tassé | 19 |
| `sable-argile-humus` | conteneur | séparés, mélangés | 1 |
| `engrais` | conteneur | sac-fermé, épandu | 1 |
| `compost` | structure | tas, décompose, mûr | 5 |
| `houe-et-machette` | outil | posées, en-action | 18 |
| `charrue-et-tracteur` | véhicule | arrêt, laboure | 2 |
| `arrosoir-et-irrigation` | conteneur | vide, arrose | 3 |
| `canal-d'irrigation` | flux | sec, eau, débordement | 1 |
| `puits-et-forage-d'eau` | structure | sec, eau-qui-monte | 4 |
| `pluie` | astre-météo | nuage, averse, arrêt | 17 |
| `nuage` | astre-météo | apparaît, se-charge, se-dissipe | 1 |
| `cycle-de-l'eau` | flux | évaporation, condensation, précipitation | 1 |
| `vent` | astre-météo | calme, souffle, tempête | 1 |
| `foudre` | astre-météo | éclair | 2 |
| `saisons-sèche-et-des-pluies` | astre-météo | saison-sèche, saison-des-pluies | 1 |
| `rivière-et-fleuve` | flux | étiage, crue, débordement | 7 |
| `étang-de-pisciculture` | conteneur | vide, empoissonné, eau-trouble | 1 |
| `poisson` | vivant | nage, nourri, malade | 4 |
| `filet-de-pêche` | outil | plié, lancé, remonté | 2 |
| `pirogue` | véhicule | à-quai, avance, chavire | 4 |
| `poule-et-poussin` | vivant | picore, couve, malade | 2 |
| `poulailler` | structure | vide, occupé, nettoyé | 1 |
| `chèvre-et-mouton` | vivant | broute, couche | 1 |
| `porc` | vivant | mange, couché | 1 |
| `vache` | vivant | broute, traite, malade | 2 |
| `enclos-et-abreuvoir` | structure | vide, rempli | 2 |
| `herbe-et-fourrage` | plante | verte, sèche, fanée | 2 |
| `insecte-ravageur` | vivant | sur-la-feuille, s'envole | 1 |
| `champignon-de-la-plante` | cellule | spore, invasion | 1 |
| `feuille-malade` | plante | saine, tachée, traitée | 1 |
| `pulvérisateur` | outil | vide, pulvérise | 2 |
| `épouvantail-et-piège` | outil | installé | 1 |
| `déchets` | conteneur | dispersés, triés, collectés | 1 |
| `poubelle-de-tri` | conteneur | vide, pleine, débordante | 2 |
| `décharge-et-site-de-traitement` | structure | à-ciel-ouvert, couverte | 1 |
| `latrine-et-assainissement` | structure | ouverte, fermée | 1 |
| `carte-de-la-forêt` | document | vierge, parcelles, inventaire | 3 |
| `tronc-et-billes-de-bois` | plante | sur-pied, abattu, tronçonné | 1 |
| `tronçonneuse` | outil | arrêt, coupe | 1 |
| `empreinte-écologique` | symbole | petite, grande | 2 |
| `animal-sauvage` | vivant | repos, déplacement, fuite | 1 |
| `gorille-et-éléphant-de-forêt` | vivant | repos, déplacement | 2 |
| `filet-et-hameçon` | outil | posé, pêche | 1 |
| `séchoir-et-fumoir` | structure | vide, chargé, en-fonctionnement | 3 |
| `sac-et-emballage` | conteneur | vide, plein, étiqueté | 5 |
| `marché-et-étal` | structure | vide, garni, client | 6 |

### Mine, pétrole et géologie (27 objets)

| Identifiant | Archétype | États (le premier est le défaut) | Modules |
|---|---|---|---|
| `roche` | structure | massive, fissurée, échantillon | 4 |
| `minéral` | structure | brut, cristal | 3 |
| `couches-géologiques` | structure | empilées, faille, plissées | 4 |
| `carte-géologique` | document | vierge, formations, coupe | 13 |
| `marteau-de-géologue` | outil | posé, frappe | 2 |
| `carotte-de-sondage` | structure | extraite, analysée | 2 |
| `mine-à-ciel-ouvert` | structure | terrain, gradins, exploitée | 3 |
| `galerie-souterraine` | structure | creusée, étayée, galerie-inondée | 1 |
| `foreuse-de-mine` | machine | arrêt, perce | 1 |
| `explosif-de-mine` | symbole | stocké, chargé, détonation | 1 |
| `camion-de-mine` | véhicule | vide, chargé, roule | 1 |
| `concasseur-et-crible` | machine | arrêt, broie | 1 |
| `usine-de-traitement-du-minerai` | structure | arrêt, en-marche | 1 |
| `derrick-et-tour-de-forage` | machine | à-l'arrêt, forage, éruption | 5 |
| `tige-et-trépan` | outil | descend, tourne | 1 |
| `boue-de-forage` | flux | circule, remonte | 1 |
| `tubage-et-cimentation` | structure | trou-nu, tubé, cimenté | 1 |
| `puits-de-pétrole` | structure | fermé, en-production | 2 |
| `pompe-à-balancier` | machine | arrêt, pompage | 1 |
| `séparateur` | machine | arrêt, séparation | 1 |
| `plate-forme-offshore` | structure | calme, houle, alerte | 1 |
| `navire-pétrolier` | véhicule | à-quai, charge, navigue | 4 |
| `pipeline-et-oléoduc` | flux | vide, circulation, fuite | 1 |
| `raffinerie` | structure | arrêt, en-marche | 3 |
| `torchère` | machine | éteinte, brûle | 3 |
| `bac-de-stockage` | conteneur | vide, plein, débordement | 3 |
| `station-de-compression` | machine | arrêt, compression | 1 |

### Santé animale, hôtellerie, artisanat, services (62 objets)

| Identifiant | Archétype | États (le premier est le défaut) | Modules |
|---|---|---|---|
| `chambre-d'hôtel` | structure | défaite, faite, occupée | 4 |
| `lit-et-literie` | structure | défait, fait | 4 |
| `chariot-de-ménage` | conteneur | vide, chargé | 1 |
| `comptoir-de-réception` | structure | vide, accueil | 5 |
| `clé-de-chambre` | symbole | seule, remise | 2 |
| `table-de-restaurant` | structure | dressée, occupée, débarrassée | 11 |
| `plat-et-assiette` | symbole | vide, servi, fini | 11 |
| `verre-et-bouteille` | conteneur | vide, rempli, renversé | 2 |
| `casserole-et-marmite` | conteneur | vide, sur-le-feu, bout | 1 |
| `four-et-cuisinière` | machine | éteint, chaud, cuisson | 2 |
| `réfrigérateur` | machine | éteint, froid, porte-ouverte, panne | 5 |
| `congélateur` | machine | éteint, froid | 1 |
| `couteau-de-cuisine` | outil | posé, coupe | 2 |
| `planche-à-découper` | outil | propre, sale | 2 |
| `pâte-et-pétrin` | conteneur | ingrédients, pétrie, levée | 1 |
| `pain-et-pâtisserie` | symbole | cru, cuit | 1 |
| `thermomètre-alimentaire` | instrument | froid, zone-de-danger, chaud | 3 |
| `étiquette-alimentaire` | document | vierge, date-limite | 5 |
| `tablier-et-toque` | outil | porté | 10 |
| `caisse-enregistreuse` | machine | éteinte, encaisse, tiroir-ouvert | 5 |
| `monnaie-et-billets` | symbole | billet, pièces, rendu | 5 |
| `terminal-de-paiement-mobile` | écran | attend, paiement-validé, échec | 6 |
| `rayon-de-magasin` | structure | vide, garni, rupture | 1 |
| `étagère-d'entrepôt` | structure | vide, remplie | 20 |
| `palette-et-cartons` | structure | vide, chargée, filmée | 14 |
| `code-barres-et-lecteur` | signal | lecture, validé | 13 |
| `chariot-de-supermarché` | véhicule | vide, rempli | 1 |
| `vitrine-et-boutique` | structure | fermée, ouverte | 4 |
| `salon-de-coiffure` | structure | vide, client | 1 |
| `fauteuil-de-coiffure` | structure | vide, occupé | 2 |
| `ciseaux` | outil | ouverts, coupent | 4 |
| `peigne-et-brosse` | outil | posés, coiffent | 2 |
| `tondeuse-à-cheveux` | machine | arrêt, coupe | 1 |
| `sèche-cheveux` | machine | arrêt, souffle | 1 |
| `tresse` | vivant | défaite, en-cours, finie | 2 |
| `produit-capillaire` | conteneur | fermé, appliqué | 3 |
| `matériel-de-manucure` | outil | rangé, en-action | 1 |
| `produit-de-maquillage` | outil | fermé, appliqué | 1 |
| `mètre-ruban` | instrument | enroulé, déroulé | 32 |
| `tissu` | structure | plié, déroulé, coupé | 3 |
| `patron-de-couture` | document | plié, déplié, tracé | 3 |
| `aiguille-et-fil` | outil | enfilée, coud | 2 |
| `machine-à-coudre` | machine | arrêt, couture, fil-cassé | 2 |
| `fer-à-repasser` | machine | froid, chaud | 3 |
| `mannequin-de-couture` | structure | nu, drapé | 3 |
| `planche-de-bois` | structure | brute, rabotée, coupée | 6 |
| `scie-à-bois` | outil | posée, coupe | 3 |
| `rabot-et-ciseau-à-bois` | outil | posés, en-action | 1 |
| `marteau-et-clous` | outil | posés, frappe | 3 |
| `assemblage-de-bois` | structure | séparé, emboîté, collé | 2 |
| `meuble` | structure | plan, assemblage, fini | 1 |
| `établi` | structure | vide, au-travail | 2 |
| `tournevis-et-pince` | outil | posés, en-action | 6 |
| `fer-à-souder-électronique` | outil | froid, chaud, soudure | 3 |
| `téléphone-démonté` | écran | assemblé, démonté, composant-surligné | 1 |
| `ventilateur-électrique` | machine | arrêt, rotation | 1 |
| `balai-et-seau` | outil | rangés, en-action | 2 |
| `produit-de-nettoyage` | conteneur | fermé, appliqué | 2 |
| `chiffon-et-éponge` | outil | propres, sales | 2 |
| `chariot-d'entretien` | conteneur | chargé | 1 |
| `fauteuil-de-soin-à-domicile` | structure | vide, occupé | 1 |
| `repas-à-domicile` | symbole | préparé, servi | 1 |

### Administration, droit, économie, éducation, social (109 objets)

| Identifiant | Archétype | États (le premier est le défaut) | Modules |
|---|---|---|---|
| `bureau-de-travail` | structure | vide, occupé, encombré, rangé | 10 |
| `chaise-de-bureau` | structure | vide, occupée | 2 |
| `classeur` | document | fermé, ouvert, tiroir-rangé | 11 |
| `armoire-d'archives` | structure | fermée, ouverte, rangée | 4 |
| `document-papier` | document | vierge, écrit, signé, tamponné, déchiré | 113 |
| `formulaire` | document | vierge, rempli, validé, rejeté | 10 |
| `facture` | document | vierge, remplie, payée, impayée | 30 |
| `reçu-et-ticket` | document | émis, remis | 4 |
| `registre-et-cahier` | document | fermé, ouvert, ligne-ajoutée | 47 |
| `enveloppe-et-courrier` | document | fermée, ouverte, postée | 8 |
| `tampon` | outil | posé, appuyé | 31 |
| `signature` | symbole | absente, tracée | 19 |
| `stylo` | outil | posé, écrit | 2 |
| `agrafeuse-et-perforatrice` | outil | posée, en-action | 1 |
| `calculatrice` | machine | éteinte, calcul | 31 |
| `balance-de-justice` | symbole | équilibre, penche-gauche, penche-droite | 23 |
| `marteau-de-juge` | outil | levé, frappe | 4 |
| `livre-de-loi` | document | fermé, ouvert, article-surligné | 32 |
| `tribunal-et-salle-d'audience` | structure | vide, audience | 8 |
| `contrat` | document | brouillon, signé, rompu | 26 |
| `pièce-d'identité` | document | présentée, vérifiée | 5 |
| `acte-de-naissance` | document | vierge, rempli | 1 |
| `carte-d'électeur-et-urne` | document | vide, vote | 1 |
| `pyramide-hiérarchique` | structure | vide, niveaux | 10 |
| `organigramme-d'organisation` | structure | vide, postes, flèches | 10 |
| `planning-et-calendrier` | document | vide, rempli, échéance-surlignée | 23 |
| `horloge` | instrument | heure, aiguilles-qui-tournent, alarme | 4 |
| `sablier` | instrument | plein, s'écoule | 4 |
| `diagramme-de-gantt` | structure | vide, tâches, retard | 7 |
| `tableau-de-bord` | instrument | vide, indicateurs, alerte | 41 |
| `budget` | document | vide, recettes, dépenses, déficit | 24 |
| `bilan-comptable` | document | actif-et-passif, équilibré | 19 |
| `compte-de-résultat` | document | charges-et-produits, bénéfice, perte | 2 |
| `livre-journal` | document | vide, écriture | 18 |
| `compte-en-T` | structure | vide, débit-crédit | 3 |
| `pile-de-pièces-et-billets` | symbole | petite, grande | 24 |
| `coffre-et-caisse` | conteneur | fermé, ouvert, vide | 8 |
| `banque-et-guichet` | structure | vide, client | 7 |
| `carte-bancaire` | document | insérée, refusée | 3 |
| `distributeur-de-billets` | machine | attente, retrait | 3 |
| `téléphone-et-argent-mobile` | écran | saisie, transfert, confirmation | 13 |
| `camion-et-conteneur-maritime` | véhicule | vide, chargé, roule | 3 |
| `port-et-navire` | structure | à-quai, chargement | 6 |
| `avion-cargo` | véhicule | au-sol, vol | 4 |
| `colis-et-carton` | conteneur | fermé, ouvert, étiqueté | 15 |
| `balance-commerciale-d'import-export` | symbole | équilibre, déséquilibre | 1 |
| `panier-d'achats` | conteneur | vide, rempli | 10 |
| `client-et-vendeur` | personne | accueil, conseil, négociation | 35 |
| `poignée-de-main` | symbole | avant, après | 21 |
| `bulle-de-parole` | symbole | vide, texte, réponse | 108 |
| `bulle-de-pensée` | symbole | vide, idée | 1 |
| `ampoule-d'idée` | symbole | éteinte, allumée | 36 |
| `loupe` | outil | loin, sur-un-détail | 58 |
| `cible` | symbole | vide, flèche, touché | 17 |
| `drapeau-d'objectif` | symbole | planté | 7 |
| `jalon-et-chemin` | symbole | départ, étape, arrivée | 7 |
| `engrenage-de-processus` | machine | arrêt, rotation | 5 |
| `flèche` | symbole | apparaît, pulse | 91 |
| `coche-et-croix` | symbole | coche, croix | 35 |
| `point-d'interrogation` | symbole | apparaît | 2 |
| `tableau-noir` | structure | vide, écrit | 17 |
| `livre-et-cahier` | document | fermé, ouvert, page-tournée | 16 |
| `salle-de-classe` | structure | vide, élèves, cours | 16 |
| `école` | structure | fermée, ouverte | 1 |
| `bibliothèque-et-livre` | structure | vide, garnie | 4 |
| `carte-du-monde-et-de-l'Afrique` | document | vierge, pays-surligné | 8 |
| `carte-du-Congo` | document | vierge, fleuve, régions-surlignées | 16 |
| `drapeau` | symbole | baissé, hissé | 2 |
| `famille` | personne | réunie, séparée | 12 |
| `village-et-communauté` | structure | calme, réunion | 6 |
| `arbre-à-palabres` | structure | vide, réunion | 2 |
| `mégaphone` | signal | éteint, annonce | 9 |
| `affiche-et-panneau` | document | vierge, affichée | 13 |
| `réseau-de-relations` | structure | vide, liens | 3 |
| `parcours-de-vie` | flux | départ, étapes | 5 |
| `pyramide-des-besoins` | structure | vide, niveaux | 1 |
| `mur-et-obstacle` | structure | debout, franchi | 4 |
| `balance-de-décision` | symbole | pour, contre | 25 |
| `carte-mentale` | structure | centre, branches | 12 |
| `fiche-de-révision` | document | vide, remplie | 17 |
| `courbe-de-l'oubli` | instrument | axes, courbe-descend, rappel-remonte | 3 |
| `calendrier-hebdomadaire` | document | vide, rempli | 13 |
| `lampe-de-bureau` | astre-météo | éteinte, allumée | 2 |
| `appareil-photo` | signal | éteint, déclenche | 4 |
| `caméra-vidéo` | signal | éteinte, enregistre | 2 |
| `trépied-et-éclairage` | structure | monté, allumé | 2 |
| `table-de-mixage` | machine | éteinte, niveaux | 2 |
| `studio-d'enregistrement` | structure | vide, enregistrement | 2 |
| `pellicule-et-montage` | flux | rushes, assemblé | 2 |
| `palette-de-couleurs` | symbole | vide, couleurs | 20 |
| `cercle-chromatique` | symbole | vide, harmonie | 3 |
| `tablette-graphique` | saisie | repos, trace | 4 |
| `logo` | symbole | esquisse, finalisé | 3 |
| `journal-et-presse` | document | plié, ouvert | 6 |
| `micro-de-journaliste` | signal | éteint, interview | 4 |
| `scène-et-événement` | structure | vide, public | 4 |
| `caméra-de-surveillance` | signal | éteinte, surveille | 2 |
| `barrière-et-guérite` | structure | fermée, ouverte | 5 |
| `talkie-walkie` | signal | éteint, émet | 13 |
| `radio-et-poste` | signal | éteint, émet | 3 |
| `gyrophare-et-sirène` | signal | éteint, tourne | 11 |
| `uniforme-et-insigne` | outil | porté | 9 |
| `menottes-et-procès-verbal` | document | vierge, rempli | 2 |
| `feu-et-flamme` | astre-météo | étincelle, s'étend, éteint | 2 |
| `tuyau-d'incendie` | flux | à-plat, jet | 2 |
| `camion-de-pompiers` | véhicule | caserne, intervient | 1 |
| `boussole-et-carte` | instrument | repos, oriente | 7 |
| `trousse-de-premiers-secours` | conteneur | fermée, ouverte | 3 |
| `inondation-et-catastrophe` | astre-météo | calme, crue, débordement | 2 |

### Compléments (21 objets)

| Identifiant | Archétype | États (le premier est le défaut) | Modules |
|---|---|---|---|
| `eniac` | machine | arrêt, en-calcul-lampes-allumées, panne-d'une-lampe | 1 |
| `boulier` | outil | repos, perles-déplacées | 2 |
| `biberon-et-repas-de-l'enfant` | conteneur | vide, rempli, servi | 2 |
| `carnet-de-notes-de-reporter` | document | vierge, notes-écrites | 1 |
| `ceinture-et-siège` | symbole | détachée, bouclée | 1 |
| `chambre-froide` | structure | éteinte, froide, porte-ouverte, panne | 2 |
| `commutateur-réseau` | machine | éteint, trafic, port-saturé | 2 |
| `détecteur-de-gaz` | instrument | normal, alarme | 1 |
| `entonnoir-de-filtre` | symbole | vide, tri-en-cours, résultat | 3 |
| `hélicoptère` | véhicule | au-sol, vole | 1 |
| `jouet-d'éveil` | symbole | posé, manipulé | 1 |
| `journal-de-bord-système` | document | vierge, lignes-ajoutées, ligne-suspecte | 1 |
| `machine-à-laver` | machine | arrêt, lavage, essorage, panne | 1 |
| `marmite-de-transformation` | conteneur | vide, chauffe, bout | 1 |
| `mortier-et-pilon` | outil | posé, broie | 1 |
| `outil-clé-et-pince` | outil | posés, serrage | 1 |
| `oxymètre-de-pouls` | instrument | éteint, mesure, valeur-basse | 1 |
| `permis-de-travail-document` | document | vierge, signé, affiché | 1 |
| `plateau-de-repas-et-eau` | conteneur | vide, servi | 1 |
| `voiture-accidentée-et-constat` | véhicule | intacte, accidentée, constat-rempli | 2 |
| `éprouvette-et-expérience` | conteneur | vide, réaction, résultat | 2 |

## 5. Besoins par module

Pour chaque module : titre, taille, puis la liste complète des objets dont ses leçons ont besoin (le **socle de la famille** est déjà inclus dans la liste). Pour jouer un état précis, l'agent consulte la ligne de l'objet au §4.


### Famille ADM · ADM · Administration, gestion et RH

**ADM01 · Gestion administrative et documentaire** (5 leçons, 27 scènes, 14 objets)  
`personne`, `bureau-de-travail`, `document-papier`, `classeur`, `ordinateur-de-bureau`, `planning-et-calendrier`, `enveloppe-et-courrier`, `armoire-d'archives`, `tampon`, `registre-et-cahier`, `formulaire`, `scanner-de-documents`, `imprimante`, `coche-et-croix`

**ADM02 · Secrétariat, assistanat de direction et gestion d'agenda** (5 leçons, 25 scènes, 12 objets)  
`personne`, `bureau-de-travail`, `document-papier`, `classeur`, `ordinateur-de-bureau`, `planning-et-calendrier`, `horloge`, `téléphone-et-argent-mobile`, `comptoir-de-réception`, `visioconférence`, `avion-cargo`, `carte-du-monde-et-de-l'Afrique`

**ADM05 · Organisation, gouvernance et pilotage d'une organisation** (5 leçons, 25 scènes, 13 objets)  
`personne`, `bureau-de-travail`, `document-papier`, `classeur`, `ordinateur-de-bureau`, `planning-et-calendrier`, `organigramme-d'organisation`, `pyramide-hiérarchique`, `budget`, `tableau-de-bord`, `registre-et-cahier`, `engrenage-de-processus`, `drapeau-d'objectif`

**ADM06 · Pilotage avancé de projets : coûts, risques, parties prenantes, agile** (5 leçons, 26 scènes, 13 objets)  
`personne`, `bureau-de-travail`, `document-papier`, `classeur`, `ordinateur-de-bureau`, `planning-et-calendrier`, `diagramme-de-gantt`, `budget`, `tableau-de-bord`, `groupe-de-personnes`, `mur-et-obstacle`, `boucle-de-régulation`, `jalon-et-chemin`

**ADM08 · Fondamentaux de la gestion des ressources humaines** (5 leçons, 25 scènes, 11 objets)  
`personne`, `bureau-de-travail`, `document-papier`, `classeur`, `ordinateur-de-bureau`, `planning-et-calendrier`, `organigramme-d'organisation`, `contrat`, `dossier`, `groupe-de-personnes`, `graphique-à-barres`

**ADM09 · Recrutement, sélection et intégration du personnel** (5 leçons, 26 scènes, 12 objets)  
`personne`, `bureau-de-travail`, `document-papier`, `classeur`, `ordinateur-de-bureau`, `planning-et-calendrier`, `affiche-et-panneau`, `courriel`, `bulle-de-parole`, `coche-et-croix`, `poignée-de-main`, `balance-de-décision`

**ADM10 · Administration du personnel et relations sociales** (5 leçons, 25 scènes, 12 objets)  
`personne`, `bureau-de-travail`, `document-papier`, `classeur`, `ordinateur-de-bureau`, `planning-et-calendrier`, `contrat`, `dossier`, `calendrier-hebdomadaire`, `balance-de-justice`, `groupe-de-personnes`, `livre-de-loi`

**ADM11 · Paie, rémunération et obligations sociales** (5 leçons, 25 scènes, 13 objets)  
`personne`, `bureau-de-travail`, `document-papier`, `classeur`, `ordinateur-de-bureau`, `planning-et-calendrier`, `calculatrice`, `facture`, `bilan-comptable`, `tableur`, `pile-de-pièces-et-billets`, `registre-et-cahier`, `banque-et-guichet`

**ADM12 · Formation, développement des compétences et gestion des carrières** (5 leçons, 25 scènes, 12 objets)  
`personne`, `bureau-de-travail`, `document-papier`, `classeur`, `ordinateur-de-bureau`, `planning-et-calendrier`, `salle-de-classe`, `tableau-noir`, `graphique-en-courbe`, `parcours-de-vie`, `cible`, `fiche-de-révision`


### Famille AGR · AGR · Agriculture, environnement et ressources naturelles

**AGR01 · Fondamentaux de l'agronomie et des systèmes agricoles** (5 leçons, 25 scènes, 18 objets)  
`personne`, `sol-en-coupe`, `soleil`, `pluie`, `plante-cultivée`, `houe-et-machette`, `arbre`, `feuille-et-photosynthèse`, `racine-et-sol`, `graine-et-germination`, `cycle-de-l'eau`, `saisons-sèche-et-des-pluies`, `nuage`, `vent`, `compost`, `abeille-et-ruche`, `fleur-et-pollinisation`, `lune`

**AGR02 · Sols, fertilité, irrigation et gestion de l'eau** (5 leçons, 25 scènes, 15 objets)  
`personne`, `sol-en-coupe`, `soleil`, `pluie`, `plante-cultivée`, `houe-et-machette`, `sable-argile-humus`, `engrais`, `compost`, `canal-d'irrigation`, `arrosoir-et-irrigation`, `puits-et-forage-d'eau`, `caniveau-et-drain`, `pulvérisateur`, `réservoir`

**AGR03 · Cultures vivrières et de rente : conduite des productions végétales** (5 leçons, 25 scènes, 18 objets)  
`personne`, `sol-en-coupe`, `soleil`, `pluie`, `plante-cultivée`, `houe-et-machette`, `manioc`, `maïs`, `banane-plantain`, `arachide`, `riz`, `palmier-à-huile`, `cacaoyer`, `caféier`, `séchoir-et-fumoir`, `sac-et-emballage`, `charrue-et-tracteur`, `calendrier-hebdomadaire`

**AGR04 · Maraîchage, horticulture et cultures spécialisées** (5 leçons, 25 scènes, 13 objets)  
`personne`, `sol-en-coupe`, `soleil`, `pluie`, `plante-cultivée`, `houe-et-machette`, `légume-feuille`, `tomate`, `pépinière`, `arrosoir-et-irrigation`, `compost`, `marché-et-étal`, `planning-et-calendrier`

**AGR05 · Protection des cultures et gestion intégrée des ravageurs** (5 leçons, 25 scènes, 15 objets)  
`personne`, `sol-en-coupe`, `soleil`, `pluie`, `plante-cultivée`, `houe-et-machette`, `insecte-ravageur`, `champignon-de-la-plante`, `feuille-malade`, `pulvérisateur`, `épouvantail-et-piège`, `gants-de-protection`, `masque-de-protection`, `flacon-de-médicament`, `abeille-et-ruche`

**AGR06 · Élevage : conduite des productions animales, alimentation et reproduction** (5 leçons, 25 scènes, 15 objets)  
`personne`, `sol-en-coupe`, `soleil`, `pluie`, `plante-cultivée`, `houe-et-machette`, `poule-et-poussin`, `poulailler`, `chèvre-et-mouton`, `porc`, `vache`, `enclos-et-abreuvoir`, `herbe-et-fourrage`, `balance-pèse-personne`, `registre-et-cahier`

**AGR07 · Santé animale et prévention des maladies** (5 leçons, 25 scènes, 17 objets)  
`personne`, `sol-en-coupe`, `soleil`, `pluie`, `plante-cultivée`, `houe-et-machette`, `vache`, `poule-et-poussin`, `seringue`, `thermomètre-médical`, `flacon-de-médicament`, `bactérie`, `virus-biologique`, `mouche`, `gants-de-protection`, `enclos-et-abreuvoir`, `carnet-de-santé`

**AGR09 · Aquaculture et pisciculture** (5 leçons, 25 scènes, 14 objets)  
`personne`, `sol-en-coupe`, `soleil`, `pluie`, `plante-cultivée`, `houe-et-machette`, `étang-de-pisciculture`, `poisson`, `filet-de-pêche`, `thermomètre-industriel`, `sac-et-emballage`, `pompe`, `tuyauterie`, `balance-de-précision`

**AGR10 · Transformation, conservation et valorisation des produits agricoles** (5 leçons, 25 scènes, 14 objets)  
`personne`, `sol-en-coupe`, `soleil`, `pluie`, `plante-cultivée`, `houe-et-machette`, `séchoir-et-fumoir`, `sac-et-emballage`, `étiquette-alimentaire`, `thermomètre-alimentaire`, `manioc`, `poisson`, `mains-propres-et-sales`, `marmite-de-transformation`

**AGR11 · Gestion d'exploitation agricole, coopératives et commercialisation** (5 leçons, 26 scènes, 14 objets)  
`personne`, `sol-en-coupe`, `soleil`, `pluie`, `plante-cultivée`, `houe-et-machette`, `budget`, `registre-et-cahier`, `camion`, `marché-et-étal`, `contrat`, `groupe-de-personnes`, `graphique-en-courbe`, `calendrier-hebdomadaire`

**AGR13 · Gestion des déchets et assainissement** (5 leçons, 25 scènes, 14 objets)  
`personne`, `sol-en-coupe`, `soleil`, `pluie`, `plante-cultivée`, `houe-et-machette`, `déchets`, `poubelle-de-tri`, `décharge-et-site-de-traitement`, `latrine-et-assainissement`, `camion`, `compost`, `gants-de-protection`, `panneau-de-sécurité`

**AGR14 · Gestion environnementale et études d'impact** (5 leçons, 25 scènes, 14 objets)  
`personne`, `sol-en-coupe`, `soleil`, `pluie`, `plante-cultivée`, `houe-et-machette`, `empreinte-écologique`, `rivière-et-fleuve`, `document-pdf`, `forêt`, `carte-urbaine`, `loupe`, `balance-de-décision`, `groupe-de-personnes`

**AGR15 · Gestion durable des forêts et biodiversité** (5 leçons, 25 scènes, 15 objets)  
`personne`, `sol-en-coupe`, `soleil`, `pluie`, `plante-cultivée`, `houe-et-machette`, `forêt`, `arbre`, `gorille-et-éléphant-de-forêt`, `animal-sauvage`, `carte-de-la-forêt`, `carte-du-Congo`, `boussole-et-carte`, `rivière-et-fleuve`, `empreinte-écologique`

**AGR16 · Exploitation forestière responsable et traçabilité** (5 leçons, 25 scènes, 14 objets)  
`personne`, `sol-en-coupe`, `soleil`, `pluie`, `plante-cultivée`, `houe-et-machette`, `tronc-et-billes-de-bois`, `tronçonneuse`, `camion`, `carte-de-la-forêt`, `document-papier`, `tampon`, `forêt`, `engin-de-terrassement`

**AGR17 · Géologie, pédologie et sciences de la terre** (5 leçons, 25 scènes, 14 objets)  
`personne`, `sol-en-coupe`, `soleil`, `pluie`, `plante-cultivée`, `houe-et-machette`, `roche`, `minéral`, `couches-géologiques`, `carte-géologique`, `marteau-de-géologue`, `puits-et-forage-d'eau`, `boussole-et-carte`, `carotte-de-sondage`

**AGR18 · Cartographie, SIG et observation du territoire** (5 leçons, 25 scènes, 15 objets)  
`personne`, `sol-en-coupe`, `soleil`, `pluie`, `plante-cultivée`, `houe-et-machette`, `carte-topographique`, `boussole-et-carte`, `récepteur-GNSS`, `satellite`, `drone`, `écran`, `carte-du-Congo`, `carte-de-la-forêt`, `carte-urbaine`

**AGR19 · Pêche artisanale et gestion des ressources halieutiques** (5 leçons, 25 scènes, 15 objets)  
`personne`, `sol-en-coupe`, `soleil`, `pluie`, `plante-cultivée`, `houe-et-machette`, `pirogue`, `filet-de-pêche`, `poisson`, `rivière-et-fleuve`, `sac-et-emballage`, `séchoir-et-fumoir`, `trousse-de-premiers-secours`, `filet-et-hameçon`, `marché-et-étal`


### Famille AJ · SOC

**AJ01 · Logistique humanitaire et sécurité des équipes** (leçons à détailler, 11 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `camion`, `carte-du-Congo`, `groupe-de-personnes`, `trousse-de-secours`, `inondation-et-catastrophe`, `talkie-walkie`, `registre-et-cahier`

**AJ02 · Étanchéité, plâtrerie, vitrerie et serrurerie** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `tôle-et-pièce-métallique`, `porte-et-fenêtre`, `truelle-et-niveau`, `cadenas`, `règle-et-équerre`

**AJ03 · Calcul de structures et géotechnique** (leçons à détailler, 10 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `pont`, `fondation`, `règle-et-équerre`, `sol-en-coupe`, `couches-géologiques`, `calculatrice`

**AJ04 · Topographie : GNSS, drones et cadastre** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `récepteur-GNSS`, `drone`, `carte-topographique`, `parcelle-et-titre-foncier`, `borne-de-limite`

**AJ05 · Menuiserie, charpente et machines à commande numérique** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `planche-de-bois`, `scie-à-bois`, `fraiseuse`, `ordinateur-de-bureau`, `toiture`

**AJ06 · Jardinage et espaces verts** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `arbre`, `herbe-et-fourrage`, `arrosoir-et-irrigation`, `houe-et-machette`, `fleur-et-pollinisation`

**AJ07 · Hydraulique et pneumatique** (leçons à détailler, 10 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `vérin`, `pompe`, `manomètre`, `compresseur`, `vanne`, `tuyauterie`

**AJ08 · Maintenance conditionnelle et fiabilité** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `multimètre`, `roulement`, `tableau-de-bord`, `capteur`, `graphique-en-courbe`

**AJ09 · Poids lourds, motos et engins** (leçons à détailler, 10 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `camion`, `moto`, `moteur-thermique`, `chargeuse`, `pneu-et-roue`, `frein-à-disque`

**AJ10 · Contrôles non destructifs et tuyauterie avancée** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `cordon-de-soudure`, `tuyauterie`, `loupe`, `manomètre`, `jauge-de-contrôle`

**AJ11 · Systèmes de management de la qualité et laboratoires d'essais (ISO 9001, 17025)** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `pied-à-coulisse`, `registre-et-cahier`, `microscope`, `balance-de-précision`, `document-pdf`

**AJ12 · Développement web PHP et Laravel** (leçons à détailler, 8 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `éditeur-de-code`, `serveur-informatique`, `navigateur-web`, `base-de-données`

**AJ13 · Développement .NET et C#** (leçons à détailler, 8 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `éditeur-de-code`, `serveur-informatique`, `fenêtre-de-logiciel`, `base-de-données`

**AJ14 · Développement mobile multiplateforme** (leçons à détailler, 8 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `smartphone`, `tablette-tactile`, `éditeur-de-code`, `application-mobile`

**AJ15 · Sécurité cloud et investigation numérique** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `nuage-internet`, `loupe`, `bouclier-de-sécurité`, `serveur-informatique`, `registre-et-cahier`

**AJ16 · MLOps et mise en production de l'IA** (leçons à détailler, 8 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `réseau-de-neurones-artificiels`, `serveur-informatique`, `tableau-de-bord`, `conteneur-logiciel`

**AJ17 · Hydroélectricité et biomasse** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `barrage-hydroélectrique`, `rivière-et-fleuve`, `alternateur`, `compost`, `tuyauterie`

**AJ18 · Efficacité énergétique et domotique** (leçons à détailler, 11 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `ampoule`, `interrupteur`, `capteur`, `panneau-solaire`, `compteur-électrique`, `smartphone`, `compteur-prépayé`

**AJ19 · Raffinage et pétrochimie** (leçons à détailler, 10 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `raffinerie`, `bac-de-stockage`, `tuyauterie`, `torchère`, `manomètre`, `cuve-de-stockage`

**AJ20 · Mécanisation et agroforesterie** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `charrue-et-tracteur`, `arbre`, `plante-cultivée`, `forêt`, `sol-en-coupe`

**AJ21 · Hydrogéologie, eau potable et épuration** (leçons à détailler, 10 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `puits-et-forage-d'eau`, `pompe`, `rivière-et-fleuve`, `couches-géologiques`, `filtre`, `fosse-septique`

**AJ22 · Imagerie médicale (niveau connaissances)** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `corps-humain`, `squelette`, `patient-allongé`, `écran`, `carnet-de-santé`

**AJ23 · Spécialités médicales et chirurgicales (niveau connaissances)** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `corps-humain`, `cœur`, `cerveau`, `patient-allongé`, `seringue`

**AJ24 · Notariat et arbitrage** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `contrat`, `tampon`, `signature`, `balance-de-justice`, `parcelle-et-titre-foncier`

**AJ25 · Droit administratif et constitutionnel** (leçons à détailler, 8 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `livre-de-loi`, `tribunal-et-salle-d'audience`, `pyramide-hiérarchique`, `drapeau`

**AJ26 · Méthodes et éthique de la recherche par discipline** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `loupe`, `bibliothèque-et-livre`, `formulaire`, `carte-mentale`, `graphique-à-barres`

**AJ27 · Fiscalité pétrolière et minière** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `derrick-et-tour-de-forage`, `mine-à-ciel-ouvert`, `calculatrice`, `livre-de-loi`, `pile-de-pièces-et-billets`

**AJ28 · Fintech, fraude et réglementation régionale** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `téléphone-et-argent-mobile`, `cadenas`, `loupe`, `livre-de-loi`, `terminal-de-paiement-mobile`

**AJ29 · Commerce électronique et paiement mobile** (leçons à détailler, 10 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `site-web`, `panier-d'achats`, `terminal-de-paiement-mobile`, `colis-et-carton`, `camionnette-de-livraison`, `smartphone`

**AJ30 · Marchés publics et achats internationaux** (leçons à détailler, 10 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `contrat`, `budget`, `document-pdf`, `balance-de-décision`, `port-et-navire`, `tampon`

**AJ31 · Œnologie, banquets et événementiel de restauration** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `verre-et-bouteille`, `table-de-restaurant`, `plat-et-assiette`, `scène-et-événement`, `planning-et-calendrier`

**AJ32 · Ergonomie, hygiène industrielle et permis de travail** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `panneau-de-sécurité`, `permis-de-travail-document`, `étiquette-de-consignation`, `chaise-de-bureau`, `lunettes-et-bouchons-de-protection`

**AJ33 · Vidéosurveillance et sûreté de sites** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `caméra-de-surveillance`, `barrière-et-guérite`, `carte-urbaine`, `talkie-walkie`, `écran`

**AJ34 · Chaîne du froid et gestion d'entrepôt avancée** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `réfrigérateur`, `étagère-d'entrepôt`, `camion`, `thermomètre-industriel`, `chambre-froide`

**AJ35 · Pharmacovigilance et préparations magistrales** (leçons à détailler, 9 objets)  
`personne`, `bulle-de-parole`, `document-papier`, `flèche`, `flacon-de-médicament`, `balance-de-précision`, `seringue`, `registre-et-cahier`, `mortier-et-pilon`


### Famille ART · ART · Artisanat et services personnels

**ART01 · Coiffure : fondamentaux, diagnostic du cheveu, soins et hygiène** (5 leçons, 25 scènes, 15 objets)  
`personne`, `client-et-vendeur`, `bulle-de-parole`, `document-papier`, `mètre-ruban`, `cheveu-en-coupe`, `cuir-chevelu`, `produit-capillaire`, `salon-de-coiffure`, `fauteuil-de-coiffure`, `ciseaux`, `peigne-et-brosse`, `lavabo-et-savon`, `mains-propres-et-sales`, `tresse`

**ART02 · Techniques de coupe, coiffage, tresses et coloration** (5 leçons, 25 scènes, 14 objets)  
`personne`, `client-et-vendeur`, `bulle-de-parole`, `document-papier`, `mètre-ruban`, `ciseaux`, `peigne-et-brosse`, `tondeuse-à-cheveux`, `sèche-cheveux`, `tresse`, `produit-capillaire`, `fauteuil-de-coiffure`, `palette-de-couleurs`, `gants-de-protection`

**ART04 · Esthétique : soins du visage, du corps, des mains et maquillage** (5 leçons, 25 scènes, 14 objets)  