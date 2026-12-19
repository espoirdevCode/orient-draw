/** Normalisation de recherche : NFC, casse et accents neutralisés. */
export function normalizeId(value) {
  if (typeof value !== "string") return "";
  return value.normalize("NFC").trim().toLocaleLowerCase("fr");
}

export function normalizeSearchText(value) {
  return normalizeId(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, " ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}
