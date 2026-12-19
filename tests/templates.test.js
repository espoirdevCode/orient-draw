import test from "node:test";
import assert from "node:assert/strict";
import { TEMPLATES, getTemplate, listTemplates, expandTemplate, expandCharacterTemplate } from "../src/templates/index.js";
import { createCharacter } from "../src/characters/index.js";

test("catalogue : les 24 gabarits du besoin sont présents", () => {
  assert.equal(TEMPLATES.length, 24);
  assert.equal(getTemplate("personnage-en-action").min, 2);
  assert.equal(listTemplates().length, 24);
});

test("expansion : un gabarit produit des opérations dw avec noms uniques", () => {
  const result = expandTemplate("processus-en-trois-temps", {
    items: [{id:"document-papier"},{id:"ordinateur-de-bureau"},{id:"classeur"}]
  });
  assert.equal(result.operations.length, 3);
  assert.ok(result.operations.every(operation => operation.op === "dw"));
  assert.deepEqual(result.operations.map(operation => operation.y), [210,210,210]);
});

test("expansion : refuse un nombre d'éléments hors contrat", () => {
  assert.throws(() => expandTemplate("cycle-fermé", {items:[{id:"a"},{id:"b"}]}), /entre 3 et 6/);
});

test("personnage : exige une pose, une tenue et une cible", () => {
  assert.throws(() => createCharacter({pose:"debout",tenue:"civil"}), /cible/);
  const character = createCharacter({pose:"pointe",tenue:"casque-de-chantier",cible:{type:"objet",id:"marteau"},etiquette:"MALO"});
  assert.equal(character.cible.id, "marteau");
  assert.equal(character.corps, "personne");
});

test("personnage-en-action : le personnage est toujours associé à sa cible", () => {
  const result = expandCharacterTemplate({
    personnage:{pose:"porte-un-objet",tenue:"civil",cible:{type:"objet",id:"document-papier"}},
    objet:{id:"document-papier",etat:"rempli"}
  });
  assert.equal(result.operations.length,2);
  assert.equal(result.operations[0].options.personnage.type,"personnage");
  assert.equal(result.composition.relations[0].type,"agit-sur");
});

test("personnage-en-action : refuse une cible absente ou incohérente", () => {
  assert.throws(() => expandCharacterTemplate({personnage:{pose:"debout",tenue:"civil",cible:{type:"bulle",texte:"Bonjour"}}}), /objet cible obligatoire/);
  assert.throws(() => expandCharacterTemplate({
    personnage:{pose:"debout",tenue:"civil",cible:{type:"objet",id:"table"}},
    objet:{id:"ordinateur"}
  }), /même objet/);
});
