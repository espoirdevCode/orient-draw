import test from "node:test";
import assert from "node:assert/strict";
import { createFundamentalRegistry,FUNDAMENTAL_OBJECTS,INFORMATIQUE_OBJECTS } from "../src/objects/index.js";
const ALL=[...FUNDAMENTAL_OBJECTS,...INFORMATIQUE_OBJECTS];
test("catalogue : objets historiques et nouveaux enregistrés",()=>{const r=createFundamentalRegistry();assert.equal(r.size,ALL.length);for(const [id] of ALL)assert.ok(r.get(id),id);});
test("catalogue : états et dimensions cohérents",()=>{const r=createFundamentalRegistry();const pc=r.get("ordinateur-de-bureau");assert.deepEqual(pc.etats,["allumé","éteint"]);assert.deepEqual(pc.box.allumé,pc.box.éteint);for(const [id,d] of ALL){assert.equal(typeof d.draw,"function",id);for(const state of d.etats)assert.ok(d.box[state],id+":"+state);}});
test("recherche : alias français et techniques",()=>{const r=createFundamentalRegistry();assert.equal(r.search("répertoire").at(0).id,"dossier");assert.equal(r.search("feuille").at(0).id,"document-papier");assert.equal(r.search("CPU").at(0).id,"processeur");assert.equal(r.search("laptop").at(0).id,"ordinateur-portable");});
test("dessin : chaque objet émet des primitives",()=>{const calls=[];const p={x:200,y:160,s:1,c:"#27272a",seed:23,O:(method,...args)=>calls.push({method,args}),T:(value,x,y)=>calls.push({method:"text",value,x,y}),E:(x,y,w,h)=>calls.push({method:"ellipse",x,y,w,h})};for(const [id,d] of ALL){const n=calls.length;d.draw({},p,d.defaut);assert.ok(calls.length>n,id+" doit produire des primitives");}});
