import test from "node:test";
import assert from "node:assert/strict";
import { adaptOperations } from "../src/adapters/operations.js";
import { dw, da, gb } from "../src/api/operations.js";

test("dw reste une opération de dessin ordonnée",()=>{
  const plan=adaptOperations([dw("ordinateur-de-bureau",120,180,{nom:"poste"})]);
  assert.equal(plan.operations.length,1);
  assert.equal(plan.operations[0].op,"dw");
  assert.equal(plan.operations[0].options.nom,"poste");
});

test("da cible uniquement un dessin déjà déclaré",()=>{
  const plan=adaptOperations([
    dw("ordinateur-de-bureau",120,180,{nom:"poste"}),
    da("poste","animate-1",{vers:"allumé"})
  ]);
  assert.deepEqual(plan.operations.map(item=>item.op),["dw","da"]);
  assert.throws(()=>adaptOperations([da("poste","animate-1")]),/sans dessin cible/);
});

test("gb développe un gabarit en dessins et conserve les relations",()=>{
  const plan=adaptOperations([gb("processus-en-trois-temps",{
    items:[
      {id:"document-papier",nom:"entrée"},
      {id:"processeur",nom:"traitement"},
      {id:"ordinateur-de-bureau",nom:"sortie"}
    ],
    relations:[{type:"flux",source:"entrée",cible:"traitement"}]
  })]);
  assert.equal(plan.operations.length,3);
  assert.ok(plan.operations.every(item=>item.op==="dw"));
  assert.equal(plan.relations.length,1);
});

test("les opérations inconnues et les noms dupliqués échouent explicitement",()=>{
  assert.throws(()=>adaptOperations([{op:"legacy-unknown"}]),/non prise en charge/);
  assert.throws(()=>adaptOperations([
    dw("ordinateur-de-bureau",10,10,{nom:"poste"}),
    dw("ordinateur-de-bureau",20,20,{nom:"poste"})
  ]),/dupliqué/);
});
