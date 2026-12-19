import test from "node:test";
import assert from "node:assert/strict";
import { characterGeometry } from "../src/render/character.js";

test("géométrie personnage : toutes les poses déclarées produisent un corps complet", async () => {
  const { listCharacterOptions } = await import("../src/characters/index.js");
  for(const pose of listCharacterOptions().poses){
    const geometry=characterGeometry(300,250,pose,1);
    assert.equal(geometry.head.x,300);
    assert.equal(geometry.body.y2,274);
    assert.ok(Number.isFinite(geometry.rightArm.x2));
  }
});

test("géométrie personnage : l'échelle est appliquée aux dimensions", () => {
  const one=characterGeometry(100,100,"debout",1);
  const two=characterGeometry(100,100,"debout",2);
  assert.equal(two.head.radius,one.head.radius*2);
  assert.equal(two.leftLeg.y2-200,(one.leftLeg.y2-100)*2);
});

test("géométrie personnage : une pose inconnue est refusée", () => {
  assert.throws(()=>characterGeometry(100,100,"assis-sur-un-nuage",1),/Pose de personnage inconnue/);
});
