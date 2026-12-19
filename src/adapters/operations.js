import { expandTemplate } from "../templates/index.js";

/**
 * Normalise une séquence d'opérations ORIENT Draw.
 * Les gabarits (gb) sont développés en dessins (dw), tandis que les animations
 * (da) restent ordonnées après leur cible et sont exécutées par le renderer.
 */
export function adaptOperations(operations) {
  if (!Array.isArray(operations)) throw new TypeError("Les opérations doivent être une liste");
  const output = [];
  const relations = [];
  const names = new Set();
  const expand = (items, depth = 0) => {
    if (depth > 4) throw new Error("Imbrication de gabarits trop profonde (maximum 4)");
    for (const operation of items) {
      if (!operation || typeof operation !== "object" || Array.isArray(operation)) {
        throw new TypeError("Opération invalide : un objet est attendu");
      }
      if (operation.op === "dw") {
        const name = operation.options?.nom ?? operation.id;
        if (names.has(name)) throw new Error(`Nom de dessin dupliqué : ${name}`);
        names.add(name);
        output.push(operation);
        continue;
      }
      if (operation.op === "da") {
        if (typeof operation.name !== "string" || !names.has(operation.name)) {
          throw new Error(`Animation sans dessin cible : ${operation.name ?? "(nom absent)"}`);
        }
        output.push(operation);
        continue;
      }
      if (operation.op === "gb") {
        const expanded = expandTemplate(operation.id, operation.params ?? {});
        relations.push(...(expanded.composition?.relations ?? []));
        expand(expanded.operations, depth + 1);
        continue;
      }
      throw new Error(`Opération non prise en charge : ${String(operation.op ?? "(op absent)")}`);
    }
  };
  expand(operations);
  return Object.freeze({
    operations: Object.freeze(output),
    relations: Object.freeze(relations)
  });
}
