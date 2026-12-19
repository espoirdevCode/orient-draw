# Gabarits et personnages — contrat v0

## Référence fonctionnelle

Le catalogue reprend les 24 compositions du §2 de `BESOINS-DESSINS.md`. Les coordonnées sont placées sur une toile de 960 × 540 et restent dans la zone verticale autorisée (aucun centre sous y=448). Les points fournis sont des ancres de placement, pas les dimensions finales des objets : le renderer devra calculer les boîtes à partir de `box[etat]`, de l'échelle et de l'ancre.

## Catalogue

Les identifiants canoniques conservent les accents français et les apostrophes présents dans le besoin source ; ils sont normalisés en Unicode NFC. La recherche tolérante aux accents sera appliquée au registre des gabarits. Les titres restent en français accentué.

| Identifiant | Éléments attendus |
|---|---:|
| processus-en-trois-temps | 3 |
| processus-en-étapes-numérotées | 3–5 |
| comparaison-à-deux-colonnes | 2 |
| avant-et-apres | 2 |
| bon-et-mauvais-geste | 2 |
| frise-chronologique | 3–5 |
| cycle-fermé | 3–6 |
| pyramide-à-niveaux | 3–5 |
| entonnoir | 2–5 |
| balance-à-deux-plateaux | 2 |
| organigramme-simple | 3–5 |
| tableau-de-valeurs-travaille | 2–5 |
| schéma-en-couches | 3–5 |
| personnage-en-action | 2 |
| dialogue-a-deux | 2 |
| objet-central-et-légendes | 3–5 |
| objet-eclate | 3–5 |
| coupe-et-vue-de-dessus | 2 |
| schéma-de-circuit | 3–4 |
| carte-et-itinéraire | 3–6 |
| graphique-construit-pas-à-pas | 2–5 |
| simulation-d'interface | 2–5 |
| liste-de-contrôle-dessinée | 2–5 |
| scène-de-métier | 3–5 |

## Personnage structuré

`createCharacter` exige :
- un corps de type `personne` ;
- une pose parmi debout, assise, lève-la-main, pointe, porte-un-objet, parle, réfléchit, inquiète, contente ;
- une tenue parmi civil, blouse-blanche, casque-de-chantier, uniforme, tablier, costume, gilet-de-sécurité, tenue-de-soudeur ;
- une cible de type `objet`, `interlocuteur` ou `bulle`, avec identifiant ou texte non vide ;
- une étiquette facultative de 12 caractères maximum.

Le gabarit `personnage-en-action` impose également un objet cible placé dans la scène. Il ne suffit donc pas de fournir une bulle pour créer un personnage isolé.

## Dépliage

`expandTemplate(id, {items, relations, titre})` produit des placements `dw` structurés, accompagnés de métadonnées de composition. Les connecteurs, séparateurs, textes et formes spécifiques restent à dessiner par le renderer ; ils ne sont pas simulés dans cette version.

`expandCharacterTemplate` construit le personnage structuré, place l'objet cible et enregistre la relation `agit-sur`.

## Limites de ce lot

- Les coordonnées sont des ancres initiales ; le calcul anti-chevauchement, les boîtes finales et le placement adaptatif mobile restent à implémenter.
- Le renderer trace les connecteurs de relations et les bulles des personnages ; les flèches, titres, séparateurs et formes de fond propres à chaque gabarit restent à compléter.
- Les gabarits sont des contrats de composition, pas encore des illustrations Rough.js.
- Aucun kit SKILL, moteur de cours ou base de données n'est modifié.
