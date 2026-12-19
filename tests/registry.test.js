import test from "node:test";
import assert from "node:assert/strict";
import { createRegistry, dw, da, gb, listArchetypes } from "../src/index.js";

const laptop = {
  cat: "informatique",
  titre: "Ordinateur portable",
  aliases: ["laptop", "portable computer"],
  archetype: "écran",
  mots: ["ordinateur", "écran qui se rabat"],
  quand: "Montrer un ordinateur transportable avec écran et clavier réunis.",
  "jamais-quand": "Ne pas utiliser pour une unité centrale séparée.",
  box: { fermé: [240, 40], allumé: [240, 170] },
  ancre: "center",
  etats: ["fermé", "allumé"],
  defaut: "fermé",
  draw() {}
};

test("registre : enregistre, retrouve et recherche sans accents ni casse", () => {
  const registry = createRegistry();
  registry.def("ordinateur-portable", laptop);
  assert.equal(registry.get("ORDINATEUR-PORTABLE").titre, laptop.titre);
  assert.equal(registry.search("portable computer").length, 1);
  assert.equal(registry.search("ordinateur").length, 1);
  assert.equal(registry.size, 1);
});

test("registre : refuse un état sans boîte géométrique", () => {
  const registry = createRegistry();
  assert.throws(() => registry.def("ordinateur-portable", {
    ...laptop,
    box: { fermé: [240, 40] }
  }), /box\[allumé\]/);
});

test("registre : refuse un identifiant non normalisé", () => {
  const registry = createRegistry();
  assert.throws(() => registry.def("Ordinateur-portable", laptop), /identifiant invalide/);
});

test("registre : refuse les doublons", () => {
  const registry = createRegistry();
  registry.def("ordinateur-portable", laptop);
  assert.throws(() => registry.def("ordinateur-portable", laptop), /déjà enregistré/);
});

test("manifeste : expose les métadonnées sans fonctions de dessin", () => {
  const registry = createRegistry();
  registry.def("ordinateur-portable", laptop);
  const [entry] = registry.manifeste();
  assert.equal(entry.id, "ordinateur-portable");
  assert.deepEqual(entry.box.allumé, [240, 170]);
  assert.equal("draw" in entry, false);
});

test("contrat : les 18 archétypes proposent quatre capacités", () => {
  const archetypes = listArchetypes();
  assert.equal(archetypes.length, 18);
  for (const archetype of archetypes) assert.equal(Object.keys(archetype.animations).length, 4);
});

test("opérateurs : dw, da et gb produisent des opérations structurées", () => {
  assert.equal(dw("cerveau", 480, 200).op, "dw");
  assert.equal(da("cerveau-principal", "animate-2").op, "da");
  assert.equal(gb("cycle-fermé", { etapes: 4 }).op, "gb");
  assert.throws(() => da("objet", "animate-5"), /animate-1/);
});
