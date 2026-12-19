const isCoordinate = value => Number.isFinite(value);

export function dw(id, x, y, options = {}) {
  if (typeof id !== "string" || !id.trim()) throw new TypeError("dw : identifiant requis");
  if (!isCoordinate(x) || !isCoordinate(y)) throw new TypeError("dw : coordonnées x et y numériques requises");
  if (!options || typeof options !== "object" || Array.isArray(options)) throw new TypeError("dw : options doit être un objet");
  return Object.freeze({ op: "dw", id, x, y, options: Object.freeze({ ...options }) });
}

export function da(name, animation, options = {}) {
  if (typeof name !== "string" || !name.trim()) throw new TypeError("da : nom de l’objet déjà dessiné requis");
  if (!/^animate-[1-4]$/.test(animation)) throw new TypeError("da : animation attendue entre animate-1 et animate-4");
  if (!options || typeof options !== "object" || Array.isArray(options)) throw new TypeError("da : options doit être un objet");
  return Object.freeze({ op: "da", name, animation, options: Object.freeze({ ...options }) });
}

export function gb(id, params = {}) {
  if (typeof id !== "string" || !id.trim()) throw new TypeError("gb : identifiant de gabarit requis");
  if (!params || typeof params !== "object" || Array.isArray(params)) throw new TypeError("gb : paramètres doit être un objet");
  return Object.freeze({ op: "gb", id, params: Object.freeze({ ...params }) });
}
