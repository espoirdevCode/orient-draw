import { ARCHETYPES } from "../archetypes/index.js";
import { normalizeId } from "./normalize.js";

const ID_PATTERN = /^[\p{Ll}\p{N}]+(?:-[\p{Ll}\p{N}]+)*$/u;
const REQUIRED = ["cat", "titre", "aliases", "archetype", "quand", "jamais-quand", "box", "etats", "defaut", "draw"];

export function validateDefinition(id, definition) {
  const errors = [];
  const normalizedId = normalizeId(id);

  if (!ID_PATTERN.test(normalizedId) || normalizedId !== id) {
    errors.push("identifiant invalide : minuscules, NFC et mots séparés par des tirets requis");
  }
  if (!definition || typeof definition !== "object" || Array.isArray(definition)) {
    return ["la définition doit être un objet"];
  }

  for (const key of REQUIRED) {
    if (!(key in definition)) errors.push(`propriété obligatoire absente : ${key}`);
  }

  if (typeof definition.cat !== "string" || !definition.cat.trim()) errors.push("cat doit être une chaîne non vide");
  if (typeof definition.titre !== "string" || !definition.titre.trim()) errors.push("titre doit être une chaîne non vide");
  if (!Array.isArray(definition.aliases) || definition.aliases.some(value => typeof value !== "string" || !value.trim())) {
    errors.push("aliases doit être un tableau de chaînes non vides");
  }
  if (typeof definition.quand !== "string" || !definition.quand.trim()) errors.push("quand doit être renseigné");
  if (typeof definition["jamais-quand"] !== "string" || !definition["jamais-quand"].trim()) errors.push("jamais-quand doit être renseigné");
  if (typeof definition.draw !== "function") errors.push("draw doit être une fonction");

  const archetype = ARCHETYPES[definition.archetype];
  if (!archetype) {
    errors.push(`archétype inconnu : ${String(definition.archetype)}`);
  }

  if (!Array.isArray(definition.etats) || definition.etats.length === 0 ||
      definition.etats.some(state => typeof state !== "string" || !state.trim()) ||
      new Set(definition.etats).size !== definition.etats.length) {
    errors.push("etats doit être une liste non vide de chaînes uniques");
  } else {
    if (!definition.etats.includes(definition.defaut)) errors.push("defaut doit appartenir à etats");
    if (!definition.box || typeof definition.box !== "object" || Array.isArray(definition.box)) {
      errors.push("box doit définir une dimension pour chaque état");
    } else {
      for (const state of definition.etats) {
        const size = definition.box[state];
        if (!Array.isArray(size) || size.length !== 2 ||
            !size.every(value => Number.isFinite(value) && value > 0)) {
          errors.push(`box[${state}] doit être [largeur, hauteur] avec deux nombres positifs`);
        }
      }
      for (const state of Object.keys(definition.box)) {
        if (!definition.etats.includes(state)) errors.push(`box contient un état non déclaré : ${state}`);
      }
    }
  }

  if (definition.ancre !== undefined && typeof definition.ancre !== "string") errors.push("ancre doit être une chaîne");
  if (definition.mots !== undefined &&
      (!Array.isArray(definition.mots) || definition.mots.some(word => typeof word !== "string"))) {
    errors.push("mots doit être un tableau de chaînes");
  }
  if (definition.parties !== undefined && (typeof definition.parties !== "object" || Array.isArray(definition.parties))) {
    errors.push("parties doit être un objet de zones nommées");
  }
  if (definition.animations !== undefined) {
    if (typeof definition.animations !== "object" || Array.isArray(definition.animations)) {
      errors.push("animations doit être un objet indexé par animate-1 à animate-4");
    } else {
      for (const [key, animation] of Object.entries(definition.animations)) {
        if (!archetype?.animations[key]) errors.push(`animation inconnue pour cet archétype : ${key}`);
        if (!animation || typeof animation !== "object") errors.push(`configuration invalide : ${key}`);
        else if (animation.duree !== undefined && (!Number.isFinite(animation.duree) || animation.duree < 1 || animation.duree > 4)) {
          errors.push(`${key}.duree doit être comprise entre 1 et 4 secondes`);
        }
        if (animation?.boucle === true && key !== "animate-2" && !/alerte|erreur/i.test(animation.nom ?? "")) {
          errors.push(`${key} ne peut pas boucler sauf animation animate-2 ou alerte explicitement nommée`);
        }
      }
    }
  }

  return errors;
}
