const POSES = Object.freeze(["debout","assise","lève-la-main","pointe","porte-un-objet","parle","réfléchit","inquiète","contente"]);
const OUTFITS = Object.freeze(["civil","blouse-blanche","casque-de-chantier","uniforme","tablier","costume","gilet-de-sécurité","tenue-de-soudeur"]);
const TARGET_TYPES = Object.freeze(["objet","interlocuteur","bulle"]);

export function createCharacter(input = {}) {
  const errors = [];
  if (input.id !== undefined && (typeof input.id !== "string" || !/^[\p{Ll}\p{N}]+(?:-[\p{Ll}\p{N}]+)*$/u.test(input.id))) errors.push("id personnage invalide");
  if (!POSES.includes(input.pose)) errors.push(`pose inconnue : ${String(input.pose)}`);
  if (!OUTFITS.includes(input.tenue)) errors.push(`tenue inconnue : ${String(input.tenue)}`);
  if (!input.cible || typeof input.cible !== "object" || !TARGET_TYPES.includes(input.cible.type)) {
    errors.push("une cible de type objet, interlocuteur ou bulle est obligatoire");
  } else {
    const targetValue = input.cible.id ?? input.cible.texte;
    if (typeof targetValue !== "string" || !targetValue.trim()) errors.push("la cible doit référencer un objet/interlocuteur ou contenir une bulle");
  }
  if (input.etiquette !== undefined && (typeof input.etiquette !== "string" || input.etiquette.length > 12)) {
    errors.push("étiquette limitée à 12 caractères");
  }
  if (errors.length) {
    const error = new Error(`Personnage invalide : ${errors.join("; ")}`);
    error.details = errors;
    throw error;
  }
  return Object.freeze({
    type: "personnage",
    id: input.id ?? "personne",
    corps: "personne",
    pose: input.pose,
    tenue: input.tenue,
    cible: Object.freeze({ ...input.cible }),
    ...(input.etiquette ? { etiquette: input.etiquette } : {})
  });
}

export function listCharacterOptions() {
  return Object.freeze({ poses: POSES, tenues: OUTFITS, typesCible: TARGET_TYPES });
}
