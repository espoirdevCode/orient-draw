import { normalizeId, normalizeSearchText } from "./normalize.js";
import { validateDefinition } from "./validate-definition.js";

export function createRegistry(initialDefinitions = []) {
  const definitions = new Map();

  function def(id, definition) {
    const errors = validateDefinition(id, definition);
    if (errors.length) {
      const error = new Error(`Définition invalide "${id}" : ${errors.join("; ")}`);
      error.details = errors;
      throw error;
    }
    if (definitions.has(id)) throw new Error(`Identifiant déjà enregistré : ${id}`);
    definitions.set(id, Object.freeze({ ...definition, id }));
    return definitions.get(id);
  }

  function get(id) {
    return definitions.get(normalizeId(id)) ?? null;
  }

  function search(query) {
    const needle = normalizeSearchText(query);
    if (!needle) return [];
    return [...definitions.values()].filter(item => {
      const haystack = [item.id, item.titre, ...item.aliases, ...(item.mots ?? [])]
        .map(normalizeSearchText);
      return haystack.some(value => value.includes(needle));
    });
  }

  function suggere(text, limit = 5) {
    const terms = normalizeSearchText(text).split(" ").filter(Boolean);
    if (!terms.length) return [];
    return [...definitions.values()].map(item => {
      const haystack = [item.id, item.titre, ...item.aliases, ...(item.mots ?? [])]
        .map(normalizeSearchText);
      const score = terms.reduce((total, term) => total + (haystack.some(value => value.includes(term)) ? 1 : 0), 0);
      return { item, score };
    }).filter(entry => entry.score > 0)
      .sort((a, b) => b.score - a.score || a.item.id.localeCompare(b.item.id, "fr"))
      .slice(0, Math.max(0, limit))
      .map(entry => entry.item);
  }

  function liste() {
    const categories = {};
    for (const item of definitions.values()) (categories[item.cat] ??= []).push(item.id);
    for (const ids of Object.values(categories)) ids.sort((a, b) => a.localeCompare(b, "fr"));
    return Object.fromEntries(Object.entries(categories).sort(([a], [b]) => a.localeCompare(b, "fr")));
  }

  function manifeste() {
    return [...definitions.values()].map(item => ({
      id: item.id,
      cat: item.cat,
      titre: item.titre,
      aliases: [...item.aliases],
      archetype: item.archetype,
      mots: [...(item.mots ?? [])],
      quand: item.quand,
      "jamais-quand": item["jamais-quand"],
      etats: [...item.etats],
      defaut: item.defaut,
      box: Object.fromEntries(Object.entries(item.box).map(([state, size]) => [state, [...size]])),
      animations: Object.keys(item.animations ?? {})
    })).sort((a, b) => a.id.localeCompare(b.id, "fr"));
  }

  for (const [id, definition] of initialDefinitions) def(id, definition);

  return Object.freeze({ def, get, search, suggere, liste, manifeste, get size() { return definitions.size; } });
}

export { validateDefinition } from "./validate-definition.js";
export { normalizeId, normalizeSearchText } from "./normalize.js";
