import { dw } from "../api/operations.js";
import { createCharacter } from "../characters/index.js";

const point = (x, y) => Object.freeze({ x, y });
const template = (id, titre, description, min, max, layout) => Object.freeze({ id, titre, description, min, max, layout });

export const TEMPLATES = Object.freeze([
  template("processus-en-trois-temps","Processus en trois temps","Entrée, traitement et sortie.",3,3,[point(150,210),point(480,210),point(810,210)]),
  template("processus-en-étapes-numérotées","Processus en étapes numérotées","Trois à cinq étapes alignées.",3,5,[point(120,210),point(300,210),point(480,210),point(660,210),point(840,210)]),
  template("comparaison-à-deux-colonnes","Comparaison à deux colonnes","Deux notions mises face à face.",2,2,[point(270,205),point(690,205)]),
  template("avant-et-apres","Avant et après","Deux états du même objet.",2,2,[point(270,205),point(690,205)]),
  template("bon-et-mauvais-geste","Bon et mauvais geste","Deux personnes et leurs cibles d'action.",2,2,[point(270,205),point(690,205)]),
  template("frise-chronologique","Frise chronologique","Trois à cinq jalons chronologiques.",3,5,[point(120,220),point(300,220),point(480,220),point(660,220),point(840,220)]),
  template("cycle-fermé","Cycle fermé","Trois à six éléments en boucle.",3,6,[point(480,95),point(735,190),point(735,350),point(480,420),point(225,350),point(225,190)]),
  template("pyramide-à-niveaux","Pyramide à niveaux","Trois à cinq niveaux hiérarchisés.",3,5,[point(480,105),point(480,185),point(480,265),point(480,345),point(480,425)]),
  template("entonnoir","Entonnoir","Éléments entrants puis éléments triés.",2,5,[point(220,130),point(380,190),point(540,260),point(650,340),point(750,410)]),
  template("balance-à-deux-plateaux","Balance à deux plateaux","Comparer deux ensembles.",2,2,[point(270,245),point(690,245)]),
  template("organigramme-simple","Organigramme simple","Un responsable et deux à quatre personnes rattachées.",3,5,[point(480,100),point(240,330),point(400,330),point(560,330),point(720,330)]),
  template("tableau-de-valeurs-travaille","Tableau de valeurs travaillé","Exemple de valeurs ordonnées.",2,5,[point(180,150),point(380,150),point(580,150),point(780,150),point(480,340)]),
  template("schéma-en-couches","Schéma en couches","Couches superposées.",3,5,[point(480,100),point(480,180),point(480,260),point(480,340),point(480,420)]),
  template("personnage-en-action","Personnage en action","Personne reliée à l'objet qu'elle manipule.",2,2,[point(300,245),point(650,245)]),
  template("dialogue-a-deux","Dialogue à deux","Deux personnes face à face.",2,2,[point(280,245),point(680,245)]),
  template("objet-central-et-légendes","Objet central et légendes","Objet et deux à quatre éléments explicatifs.",3,5,[point(390,240),point(700,120),point(730,220),point(730,340),point(700,430)]),
  template("objet-eclate","Objet éclaté","Objet et ses parties séparées.",3,5,[point(480,230),point(210,100),point(750,100),point(210,380),point(750,380)]),
  template("coupe-et-vue-de-dessus","Coupe et vue de dessus","Deux représentations complémentaires.",2,2,[point(270,230),point(690,230)]),
  template("schéma-de-circuit","Schéma de circuit","Source, conducteur, récepteur et retour.",3,4,[point(180,160),point(480,160),point(780,160),point(480,370)]),
  template("carte-et-itinéraire","Carte et itinéraire","Repères et étapes d'un trajet.",3,6,[point(160,140),point(350,210),point(540,130),point(760,230),point(570,370),point(300,390)]),
  template("graphique-construit-pas-à-pas","Graphique construit pas à pas","Axes, points et données.",2,5,[point(160,380),point(300,300),point(450,250),point(600,190),point(760,120)]),
  template("simulation-d'interface","Simulation d'interface","Fenêtre et éléments interactifs à montrer.",2,5,[point(480,220),point(320,160),point(640,160),point(320,320),point(640,320)]),
  template("liste-de-contrôle-dessinée","Liste de contrôle dessinée","Deux à cinq éléments à vérifier.",2,5,[point(240,130),point(480,130),point(720,130),point(360,340),point(600,340)]),
  template("scène-de-métier","Scène de métier","Décor minimal, deux à quatre objets et une personne en action.",3,5,[point(480,115),point(230,300),point(430,300),point(650,300),point(800,300)])
]);

const BY_ID = new Map(TEMPLATES.map(item => [item.id, item]));

export function getTemplate(id) {
  return BY_ID.get(id) ?? null;
}

export function listTemplates() {
  return TEMPLATES;
}

/**
 * Déplie un gabarit en placements dw. Les relations et la narration sont
 * conservées comme métadonnées de composition, elles seront consommées
 * par le renderer (connecteurs, séparateurs, bulles et titres).
 */
export function expandTemplate(id, params = {}) {
  const definition = getTemplate(id);
  if (!definition) throw new Error(`Gabarit inconnu : ${id}`);
  const items = params.items;
  if (params.relations !== undefined && (!Array.isArray(params.relations) || params.relations.some(relation => !relation || typeof relation !== "object" || typeof relation.type !== "string" || typeof relation.source !== "string" || typeof relation.cible !== "string"))) {
    throw new Error("relations doit être une liste de relations nommées");
  }
  if (!Array.isArray(items) || items.length < definition.min || items.length > definition.max) {
    throw new Error(`${id} attend entre ${definition.min} et ${definition.max} éléments`);
  }
  const names = new Set();
  const operations = items.map((item, index) => {
    if (!item || typeof item.id !== "string" || !item.id.trim()) throw new Error(`Élément ${index + 1} : id de dessin requis`);
    const name = item.nom ?? `${id}-${index + 1}`;
    if (names.has(name)) throw new Error(`Nom de dessin dupliqué : ${name}`);
    names.add(name);
    const { x, y } = definition.layout[index];
    return dw(item.id, x, y, { ...(item.options ?? {}), nom: name, ...(item.etat ? { etat: item.etat } : {}) });
  });
  return Object.freeze({
    op: "gb-expanded",
    id,
    operations: Object.freeze(operations),
    composition: Object.freeze({
      layout: definition.layout,
      relations: Object.freeze([...(params.relations ?? [])]),
      titre: params.titre ?? definition.titre
    })
  });
}

export function expandCharacterTemplate(params = {}) {
  const person = createCharacter(params.personnage ?? {});
  const target = params.objet;
  if (!target || typeof target.id !== "string" || !target.id.trim()) {
    throw new Error("personnage-en-action : objet cible obligatoire dans le placement");
  }
  const characterTarget = person.cible.id;
  if (person.cible.type !== "objet" || characterTarget !== target.id) {
    throw new Error("la cible déclarée du personnage doit être le même objet que l'objet placé dans la scène");
  }
  const expanded = expandTemplate("personnage-en-action", {
    items: [
      { id: "personne", nom: params.nomPersonne ?? "personnage", options: { personnage: person } },
      { id: target.id, nom: params.nomObjet ?? "objet-cible", ...(target.etat ? { etat: target.etat } : {}) }
    ],
    relations: [{ type: "agit-sur", source: params.nomPersonne ?? "personnage", cible: params.nomObjet ?? "objet-cible" }],
    titre: params.titre
  });
  return expanded;
}
