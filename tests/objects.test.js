import test from "node:test";
import assert from "node:assert/strict";
import {createFundamentalRegistry,FUNDAMENTAL_OBJECTS,INFORMATIQUE_OBJECTS,SYSTEMES_RESEAU_OBJECTS} from "../src/objects/index.js";
const ALL=[...FUNDAMENTAL_OBJECTS,...INFORMATIQUE_OBJECTS,...SYSTEMES_RESEAU_OBJECTS];
test("catalogue : tous les objets sont enregistrés",()=>{const r=createFundamentalRegistry();assert.equal(r.size,ALL.length);for(const [id] of ALL)assert.ok(r.get(id),id);});
test("catalogue : chaque état possède une boîte et un dessin",()=>{for(const [id,d] of ALL){assert.equal(typeof d.draw,"function",id);for(const s of d.etats)assert.ok(d.box[s],id+":"+s);}});
test("recherche : alias informatiques et réseau",()=>{const r=createFundamentalRegistry();assert.equal(r.search("routeur wifi")[0].id,"routeur-wifi");assert.equal(r.search("motherboard")[0].id,"carte-mere");assert.equal(r.search("éditeur de programmation")[0].id,"editeur-de-code");assert.equal(r.search("corbeille")[0].id,"corbeille-informatique");});
test("dessin : chaque état émet des primitives",()=>{const calls=[];const p={x:240,y:180,s:1,c:"#1e293b",seed:31,O:(method,...args)=>calls.push({method,args}),T:(value,x,y)=>calls.push({method:"text",value,x,y}),E:(x,y,w,h)=>calls.push({method:"ellipse",x,y,w,h})};for(const [id,d] of ALL)for(const s of d.etats){const n=calls.length;d.draw({},p,s);assert.ok(calls.length>n,id+" doit dessiner "+s);}});
