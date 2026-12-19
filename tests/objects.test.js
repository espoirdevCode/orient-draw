import test from "node:test";
import assert from "node:assert/strict";
import { createFundamentalRegistry, FUNDAMENTAL_OBJECTS } from "../src/objects/index.js";

test("catalogue fondamental : les objets sont tous acceptés par le registre", () => {
  const registry = createFundamentalRegistry();
  assert.equal(registry.size, 6);
  assert.ok(registry.get("ordinateur-de-bureau"));
  assert.ok(registry.get("clavier"));
  assert.ok(registry.get("souris-informatique"));
  assert.ok(registry.get("document-papier"));
  assert.ok(registry.get("dossier"));
  assert.ok(registry.get("bureau"));
});

test("catalogue fondamental : les états et dimensions sont cohérents", () => {
  const registry = createFundamentalRegistry();
  const computer = registry.get("ordinateur-de-bureau");
  assert.deepEqual(computer.etats, ["allumé", "éteint"]);
  assert.deepEqual(computer.box.allumé, computer.box.éteint);
  for (const [id, definition] of FUNDAMENTAL_OBJECTS) {
    assert.equal(typeof definition.draw, "function", id);
    for (const state of definition.etats) assert.ok(definition.box[state], id + ":" + state);
  }
});

test("recherche : les alias français retrouvent les dessins", () => {
  const registry = createFundamentalRegistry();
  assert.equal(registry.search("répertoire").at(0).id, "dossier");
  assert.equal(registry.search("portable computer").length, 0);
  assert.equal(registry.search("feuille").at(0).id, "document-papier");
});
