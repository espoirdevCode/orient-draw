// Objets explicitement demandés par les modules et les démonstrations ORIENT.
const S={aliases:[],mots:["ORIENT","pédagogie"],"jamais-quand":"Ne pas remplacer une coupe technique, une photo de référence ou une mesure réelle.",ancre:"center"};
const I="#27272a",B="#2563eb",G="#15803d",R="#b91c1c",Y="#eab308",M="#cbd5e1",P="#dbeafe";
const l=(p,a,b,c,d,o={})=>p.O("line",p.x+a*p.s,p.y+b*p.s,p.x+c*p.s,p.y+d*p.s,{stroke:I,strokeWidth:2,...o});
const r=(p,x,y,w,h,o={})=>p.O("rectangle",p.x+x*p.s,p.y+y*p.s,w*p.s,h*p.s,{stroke:I,strokeWidth:2,...o});
const e=(p,x,y,w,h,o={})=>p.O("ellipse",p.x+(x-w/2)*p.s,p.y+(y-h/2)*p.s,w*p.s,h*p.s,{stroke:I,strokeWidth:2,...o});
const poly=(p,pts,o={})=>p.O("polygon",pts.map(([x,y])=>[p.x+x*p.s,p.y+y*p.s]),{stroke:I,strokeWidth:2,...o});
const t=(p,v,x,y,n=10,o={})=>p.T(v,p.x+x*p.s,p.y+y*p.s,{"font-size":n*p.s,"text-anchor":"middle","font-family":"sans-serif","font-weight":"600",fill:I,...o});
const def=(titre,cat,arch,states,box,quand,draw,extra={})=>({...S,...extra,titre,cat,archetype:arch,etats:states,defaut:states[0],box:Object.fromEntries(states.map(s=>[s,box])),quand,draw});
export const EXPLICIT_OBJECTS=Object.freeze([
["réservoir",def("Réservoir","industrie et eau","conteneur",["vide","plein","niveau-bas","fuite"],[180,220],"Montrer le stockage d'un liquide et le niveau disponible.",(g,p,s)=>{
 r(p,-58,-60,116,130,{fill:"#cbd5e1",fillStyle:"hachure",strokeWidth:2.5});e(p,0,-60,116,22,{fill:"#e2e8f0",fillStyle:"solid"});e(p,0,70,116,22,{fill:"#94a3b8",fillStyle:"hachure"});const level=s==="plein"?42:s==="niveau-bas"?-22:-58;if(s!=="vide"){r(p,-53,level,106,65-level,{fill:"#93c5fd",fillStyle:"hachure",stroke:B,strokeWidth:1});e(p,0,level,106,17,{fill:"#bfdbfe",fillStyle:"solid",stroke:B});}if(s==="fuite"){l(p,58,22,73,40,{stroke:B,strokeWidth:3});e(p,74,47,8,12,{fill:"#bfdbfe",fillStyle:"solid",stroke:B});}for(let i=0;i<4;i++)l(p,62,-42+i*27,69,-42+i*27,{stroke:"#64748b",strokeWidth:1});t(p,s.toUpperCase(),0,99,9);
},{aliases:["cuve","tank","réserve d'eau"],mots:["stockage","liquide","niveau","eau"]})],
["bâtiment",def("Bâtiment","construction","structure",["terrain-vide","fondations","murs","toit","fini"],[200,205],"Montrer les étapes principales de construction d'un bâtiment, du terrain à l'ouvrage terminé.",(g,p,s)=>{
 l(p,-88,66,88,66,{stroke:"#854d0e",strokeWidth:3});
 if(s!=="terrain-vide"){r(p,-73,43,146,22,{fill:"#cbd5e1",fillStyle:"hachure"});for(let i=0;i<5;i++)l(p,-68+i*34,45,-68+i*34,63,{stroke:"#64748b",strokeWidth:1});}
 if(["murs","toit","fini"].includes(s)){r(p,-65,-38,130,82,{fill:"#e7e5e4",fillStyle:"hachure",strokeWidth:2.5});for(let row=0;row<3;row++)for(let col=0;col<4;col++)r(p,-58+col*31,-29+row*22,25,15,{fill:"#f5f5f4",fillStyle:"solid",stroke:"#a8a29e",strokeWidth:1});}
 if(["toit","fini"].includes(s)){poly(p,[[-78,-38],[0,-88],[78,-38]],{fill:"#64748b",fillStyle:"hachure",strokeWidth:2.5});}
 if(s==="fini"){r(p,-12,4,25,40,{fill:"#bfdbfe",fillStyle:"hachure",stroke:B});r(p,-53,-24,24,24,{fill:"#bfdbfe",fillStyle:"solid",stroke:B});r(p,29,-24,24,24,{fill:"#bfdbfe",fillStyle:"solid",stroke:B});}
 t(p,s.replaceAll("-"," ").toUpperCase(),0,99,8);
},{aliases:["construction","immeuble","building"],mots:["chantier","fondation","maison","architecture"]})],
["panneau-solaire",def("Panneau solaire","énergie","astre-météo",["nuit","jour","ombré","incliné"],[190,220],"Expliquer comment un panneau photovoltaïque reçoit la lumière pour produire de l'électricité.",(g,p,s)=>{
 poly(p,s==="incliné"?[[-69,5],[57,-35],[73,34],[-55,72]]:[[-72,-30],[72,-30],[62,54],[-62,54]],{fill:"#1e3a8a",fillStyle:"hachure",stroke:"#0f172a",strokeWidth:2.5});
 const grid=s==="incliné"?[[-44,-2],[0,-16],[44,-30]]:[[-48,-10],[0,-10],[48,-10]];
 for(const [x,y] of grid){l(p,x,y-17,x-3,y+22,{stroke:"#93c5fd",strokeWidth:1.5});}
 l(p,-65,0,65,0,{stroke:"#93c5fd",strokeWidth:1});l(p,-61,26,61,26,{stroke:"#93c5fd",strokeWidth:1});
 l(p,-35,54,-44,78,{strokeWidth:3});l(p,35,54,44,78,{strokeWidth:3});l(p,-50,78,50,78,{strokeWidth:3});
 if(s==="jour"||s==="incliné"){e(p,58,-65,26,26,{fill:"#facc15",fillStyle:"solid",stroke:"#ca8a04"});for(let i=0;i<8;i++){const a=i*Math.PI/4;l(p,58+Math.cos(a)*19,-65+Math.sin(a)*19,58+Math.cos(a)*28,-65+Math.sin(a)*28,{stroke:Y,strokeWidth:2});}}
 if(s==="ombré"){e(p,15,-45,55,25,{fill:"#cbd5e1",fillStyle:"hachure",stroke:"#64748b"});}
 if(s==="nuit"){e(p,58,-65,25,25,{fill:"#e2e8f0",fillStyle:"solid",stroke:"#64748b"});}
 t(p,s.toUpperCase(),0,100,9);
},{aliases:["photovoltaïque","solar panel","panneau photovoltaïque"],mots:["soleil","électricité","énergie renouvelable"]})],
["mur-peint",def("Mur peint","bâtiment et finition","structure",["brut","enduit","peint","défaut"],[190,170],"Comparer un mur brut, enduit et peint, ou repérer un défaut de finition.",(g,p,s)=>{
 r(p,-78,-51,156,105,{fill:s==="peint"?"#bfdbfe":s==="enduit"?"#e7e5e4":"#d6d3d1",fillStyle:"hachure",strokeWidth:2.5});
 if(s==="brut"){for(let i=0;i<4;i++)l(p,-75,-25+i*24,75,-25+i*24,{stroke:"#a8a29e",strokeWidth:1});for(let i=0;i<3;i++)l(p,-40+i*52,-50,-40+i*52,-2,{stroke:"#a8a29e",strokeWidth:1});}
 if(s==="peint"){for(let i=0;i<4;i++)l(p,-64,-32+i*22,64,-32+i*22,{stroke:"#60a5fa",strokeWidth:1});}
 if(s==="défaut"){l(p,-5,-44,4,-14,{stroke:R,strokeWidth:3});l(p,4,-14,-3,8,{stroke:R,strokeWidth:3});e(p,35,17,12,12,{stroke:R,strokeWidth:2});}
 t(p,s.toUpperCase(),0,78,9);
},{aliases:["mur","wall painting","finition murale"],mots:["peinture","enduit","chantier","fissure"]})],
["pot-de-peinture",def("Pot de peinture","peinture","conteneur",["fermé","ouvert","vide"],[145,170],"Montrer le contenant de peinture avant, pendant ou après son utilisation.",(g,p,s)=>{
 r(p,-48,-48,96,104,{fill:"#e5e7eb",fillStyle:"hachure",strokeWidth:2.5});e(p,0,-48,96,18,{fill:"#f8fafc",fillStyle:"solid"});e(p,0,56,96,18,{fill:"#cbd5e1",fillStyle:"hachure"});if(s==="fermé"){r(p,-52,-62,104,13,{fill:"#64748b",fillStyle:"solid"});e(p,0,-62,104,12,{fill:"#94a3b8",fillStyle:"solid"});}else if(s==="ouvert"){e(p,0,-47,90,15,{fill:"#bfdbfe",fillStyle:"solid",stroke:B});r(p,-42,-35,84,45,{fill:"#60a5fa",fillStyle:"hachure",stroke:B});}else{t(p,"VIDE",0,7,13,{fill:"#64748b"});}t(p,"PEINTURE",0,83,9);
},{aliases:["pot peinture","paint can","seau de peinture"],mots:["peinture","rouleau","couleur"]})],
["eniac",def("ENIAC","histoire de l'informatique","machine",["arrêté","en-calcul","panneaux-allumés"],[210,205],"Présenter l'ENIAC comme un ordinateur historique composé de grandes armoires électroniques.",(g,p,s)=>{
 for(let col=0;col<4;col++){const x=-82+col*43;r(p,x,-69,36,132,{fill:"#d6d3d1",fillStyle:"hachure",strokeWidth:2});r(p,x+5,-59,26,18,{fill:"#475569",fillStyle:"solid"});for(let row=0;row<5;row++){e(p,x+11,-28+row*18,6,6,{fill:s==="arrêté"?"#64748b":row%2?Y:G,fillStyle:"solid",stroke:"#334155",strokeWidth:1});e(p,x+25,-28+row*18,6,6,{fill:s==="arrêté"?"#64748b":row%2?G:Y,fillStyle:"solid",stroke:"#334155",strokeWidth:1});}}
 l(p,-94,66,94,66,{strokeWidth:4});if(s==="en-calcul"){for(let i=0;i<4;i++)l(p,-70+i*45,75,-70+i*45,88,{stroke:B,strokeWidth:2});}t(p,"ENIAC · 1945",0,99,10);
},{aliases:["Electronic Numerical Integrator and Computer","ordinateur historique"],mots:["histoire","ordinateur électronique","calculateur"]})],
["corps-humain",def("Corps humain","santé et anatomie","vivant",["repos","mouvement","zone-surlignée","vue-des-organes"],[140,240],"Situer les grandes régions du corps humain ou introduire les organes.",(g,p,s)=>{
 e(p,0,-76,30,34,{fill:"#f1c7a5",fillStyle:"hachure"});r(p,-7,-59,14,13,{fill:"#f1c7a5",fillStyle:"solid"});poly(p,[[-22,-47],[22,-47],[31,12],[19,42],[-19,42],[-31,12]],{fill:"#bfdbfe",fillStyle:"hachure",strokeWidth:2.5});l(p,-22,-40,-48,5,{strokeWidth:5});l(p,22,-40,48,5,{strokeWidth:5});l(p,-15,40,-22,91,{strokeWidth:6});l(p,15,40,22,91,{strokeWidth:6});l(p,-48,5,-55,17,{strokeWidth:4});l(p,48,5,55,17,{strokeWidth:4});l(p,-22,91,-32,91,{strokeWidth:4});l(p,22,91,32,91,{strokeWidth:4});
 if(s==="mouvement"){l(p,-15,40,-35,62,{stroke:B,strokeWidth:4});l(p,15,40,35,62,{stroke:B,strokeWidth:4});}
 if(s==="zone-surlignée"){e(p,0,3,34,32,{fill:"#fecaca",fillStyle:"hachure",stroke:R,strokeWidth:2.5});}
 if(s==="vue-des-organes"){e(p,-9,-24,12,20,{fill:"#fca5a5",fillStyle:"hachure",stroke:R});e(p,10,-22,12,22,{fill:"#fca5a5",fillStyle:"hachure",stroke:R});e(p,0,7,20,16,{fill:"#facc15",fillStyle:"hachure",stroke:"#a16207"});l(p,-2,-42,2,-32,{stroke:B,strokeWidth:2});}
 t(p,s.replaceAll("-"," ").toUpperCase(),0,112,8);
},{aliases:["anatomie","human body","silhouette humaine"],mots:["organes","corps","santé"]})],
["cerveau",def("Cerveau","santé et anatomie","vivant",["au-repos","en-activité","zone-surlignée"],[160,145],"Illustrer le cerveau et localiser une zone impliquée dans une activité.",(g,p,s)=>{
 e(p,-20,-3,65,80,{fill:"#f1c7a5",fillStyle:"hachure",strokeWidth:2.5});e(p,20,-3,65,80,{fill:"#f1c7a5",fillStyle:"hachure",strokeWidth:2.5});l(p,0,-40,0,37,{strokeWidth:2});for(let i=0;i<4;i++){l(p,-47,-28+i*17,-20,-20+i*15,{stroke:"#a16207",strokeWidth:1.4});l(p,20,-20+i*15,48,-28+i*17,{stroke:"#a16207",strokeWidth:1.4});}if(s==="en-activité"){for(let i=0;i<5;i++)e(p,-42+i*21,-60+(i%2)*8,6,6,{fill:Y,fillStyle:"solid",stroke:"#ca8a04"});}if(s==="zone-surlignée"){e(p,-24,-15,27,27,{fill:"#fecaca",fillStyle:"hachure",stroke:R,strokeWidth:2.5});}t(p,"CERVEAU",0,67,10);
},{aliases:["brain","encéphale"],mots:["mémoire","cognition","activité cérébrale","lobes"]})],
["neurone",def("Neurone","santé et biologie","cellule",["repos","signal"],[220,150],"Expliquer comment un neurone reçoit et transmet un signal nerveux.",(g,p,s)=>{
 e(p,-42,0,40,40,{fill:"#facc15",fillStyle:"hachure",stroke:"#a16207",strokeWidth:2.5});for(let i=0;i<7;i++){const a=i*Math.PI*2/7;l(p,-58,0,-76+Math.cos(a)*16,Math.sin(a)*31,{strokeWidth:2});l(p,-76+Math.cos(a)*16,Math.sin(a)*31,-88+Math.cos(a)*20,Math.sin(a)*42,{strokeWidth:1.5});}
 l(p,-22,0,67,0,{strokeWidth:4});for(let i=0;i<4;i++)e(p,-8+i*18,0,8,14,{fill:"#bfdbfe",fillStyle:"hachure",stroke:B});for(let i=0;i<3;i++)l(p,67,0,78,-12+i*12,{strokeWidth:2});if(s==="signal"){for(let i=0;i<4;i++)e(p,-5+i*18,-17,7,7,{fill:Y,fillStyle:"solid",stroke:"#ca8a04"});l(p,-18,-26,55,-26,{stroke:B,strokeWidth:2});}t(p,"NEURONE",0,67,9);
},{aliases:["cellule nerveuse","neuron"],mots:["système nerveux","signal nerveux","axone","dendrites"]})]
]);
