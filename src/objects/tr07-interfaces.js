// Objets d'interface et de réseau utilisés dans TR07-L01 et TR07-L02.
const S={aliases:[],mots:["TR07","informatique"],"jamais-quand":"Ne pas remplacer une capture d'écran réelle lorsqu'une interface précise doit être reproduite.",ancre:"center"};
const I="#27272a",B="#2563eb",G="#15803d",R="#b91c1c",Y="#eab308",M="#cbd5e1",P="#dbeafe";
const l=(p,a,b,c,d,o={})=>p.O("line",p.x+a*p.s,p.y+b*p.s,p.x+c*p.s,p.y+d*p.s,{stroke:I,strokeWidth:2,...o});
const r=(p,x,y,w,h,o={})=>p.O("rectangle",p.x+x*p.s,p.y+y*p.s,w*p.s,h*p.s,{stroke:I,strokeWidth:2,...o});
const e=(p,x,y,w,h,o={})=>p.O("ellipse",p.x+(x-w/2)*p.s,p.y+(y-h/2)*p.s,w*p.s,h*p.s,{stroke:I,strokeWidth:2,...o});
const pg=(p,pts,o={})=>p.O("polygon",pts.map(([x,y])=>[p.x+x*p.s,p.y+y*p.s]),{stroke:I,strokeWidth:2,...o});
const t=(p,v,x,y,n=10,o={})=>p.T(v,p.x+x*p.s,p.y+y*p.s,{"font-size":n*p.s,"text-anchor":"middle","font-family":"sans-serif","font-weight":"600",fill:I,...o});
const def=(titre,cat,arch,states,box,quand,draw,extra={})=>({...S,...extra,titre,cat,archetype:arch,etats:states,defaut:states[0],box:Object.fromEntries(states.map(s=>[s,box])),quand,draw});
export const TR07_INTERFACE_OBJECTS=Object.freeze([
["boulier",def("Boulier","histoire de l'informatique","instrument",["repos","addition","résultat"],[180,170],"Montrer un outil ancien qui permet d'effectuer des calculs en déplaçant des boules sur des tiges.",(g,p,s)=>{
 r(p,-78,-56,156,112,{fill:"#b7834f",fillStyle:"hachure",stroke:"#713f12",strokeWidth:3});r(p,-69,-47,138,94,{fill:"#f5deb3",fillStyle:"solid",stroke:"#854d0e"});for(let row=0;row<5;row++){const y=-34+row*17;l(p,-65,y,65,y,{stroke:"#854d0e",strokeWidth:2});for(let col=0;col<5;col++){let x=-50+col*25;if(s==="addition"&&row<2&&col<3)x+=col%2?7:15;if(s==="résultat"&&row<3&&col<2)x+=22;e(p,x,y,14,12,{fill:row%2?"#2563eb":"#dc2626",fillStyle:"hachure",stroke:"#713f12",strokeWidth:1.3});}}t(p,s.toUpperCase(),0,78,9);
},{aliases:["abaque","abacus"],mots:["calcul manuel","boules","histoire du calcul"]})],
["fenêtre-de-logiciel",def("Fenêtre de logiciel","interface","écran",["active","réduite","agrandie","fermée"],[220,190],"Expliquer les parties d'une fenêtre et les actions réduire, agrandir et fermer.",(g,p,s)=>{
 if(s==="fermée"){r(p,-35,-22,70,50,{fill:P,fillStyle:"hachure",stroke:B});t(p,"APP",0,7,12,{fill:B});t(p,"Fenêtre fermée",0,56,9);return;}
 const x=s==="agrandie"?-100:-88,y=s==="agrandie"?-72:-59,w=s==="agrandie"?200:176,h=s==="agrandie"?132:118;
 r(p,x,y,w,h,{fill:"#fff",fillStyle:"solid",strokeWidth:2.5});r(p,x,y,w,22,{fill:"#dbeafe",fillStyle:"solid",stroke:B});t(p,"Mon logiciel",x+53,y+14,9,{fill:B});for(let i=0;i<3;i++){r(p,x+w-48+i*15,y+5,10,10,{fill:i===2?"#fecaca":"#fff",fillStyle:"solid",stroke:i===2?R:"#64748b",strokeWidth:1});}
 for(let i=0;i<4;i++)l(p,x+15,y+40+i*17,x+w-18-(i%2)*25,y+40+i*17,{stroke:"#94a3b8",strokeWidth:1.2});
 if(s==="réduite"){r(p,-35,48,70,18,{fill:"#64748b",fillStyle:"solid"});t(p,"APP",0,61,8,{fill:"#fff"});}
 t(p,s.toUpperCase(),0,91,8);
},{aliases:["fenêtre","window","fenêtre d'application"],mots:["barre de titre","réduire","agrandir","fermer"]})],
["menu-démarrer",def("Menu Démarrer","interface","écran",["fermé","ouvert","arrêt-selectionné"],[190,180],"Montrer le menu qui donne accès aux applications, aux paramètres et à l'arrêt de l'ordinateur.",(g,p,s)=>{
 r(p,-88,-67,176,132,{fill:"#1e293b",fillStyle:"solid",stroke:"#0f172a",strokeWidth:2.5});r(p,-88,48,176,17,{fill:"#334155",fillStyle:"solid"});r(p,-78,-57,30,30,{fill:"#2563eb",fillStyle:"solid"});for(let i=0;i<4;i++)r(p,-72+(i%2)*12,-51+Math.floor(i/2)*12,8,8,{fill:"#fff",fillStyle:"solid",stroke:"#fff",strokeWidth:.5});
 if(s==="fermé"){r(p,-88,48,176,17,{fill:"#334155",fillStyle:"solid"});r(p,-78,51,12,12,{fill:"#2563eb",fillStyle:"solid"});t(p,"DÉMARRER",0,61,8,{fill:"#fff"});t(p,"MENU FERMÉ",0,88,8);return;}
 else{for(let i=0;i<4;i++){const y=-46+i*25;r(p,-38,y,110,20,{fill:s==="arrêt-selectionné"&&i===3?"#bfdbfe":"#334155",fillStyle:"solid",stroke:s==="arrêt-selectionné"&&i===3?B:"#64748b",strokeWidth:1});t(p,["Applications","Documents","Paramètres","Arrêter"][i],17,y+14,8,{fill:s==="arrêt-selectionné"&&i===3?B:"#fff"});}}
 t(p,s.toUpperCase(),0,88,8);
},{aliases:["start menu","menu windows","menu démarrer"],mots:["applications","arrêter","paramètres","système"]})],
["barre-des-tâches",def("Barre des tâches","interface","écran",["vide","application-ouverte","notification"],[210,110],"Montrer la barre qui donne accès aux applications ouvertes et aux notifications.",(g,p,s)=>{
 r(p,-98,-18,196,38,{fill:"#334155",fillStyle:"solid",stroke:"#0f172a",strokeWidth:2});r(p,-91,-11,24,24,{fill:"#2563eb",fillStyle:"solid",stroke:"#93c5fd"});for(let i=0;i<4;i++)r(p,-54+i*34,-10,23,22,{fill:i===0&&s==="application-ouverte"?P:"#64748b",fillStyle:"solid",stroke:i===0&&s==="application-ouverte"?B:"#94a3b8",strokeWidth:1});if(s==="application-ouverte")l(p,-53,15,-31,15,{stroke:"#60a5fa",strokeWidth:3});if(s==="notification"){e(p,78,-12,15,15,{fill:R,fillStyle:"solid",stroke:"#fff"});t(p,"1",78,-8,9,{fill:"#fff"});}t(p,s.replaceAll("-"," ").toUpperCase(),0,47,8);
},{aliases:["taskbar","barre système"],mots:["applications ouvertes","notification","bureau"]})],
["paramètres",def("Paramètres","interface","écran",["accueil","wifi","affichage","son"],[190,180],"Présenter les réglages essentiels de l'ordinateur : réseau, affichage et volume.",(g,p,s)=>{
 r(p,-83,-65,166,128,{fill:"#fff",fillStyle:"solid",strokeWidth:2.5});r(p,-83,-65,166,20,{fill:"#dbeafe",fillStyle:"solid",stroke:B});t(p,"PARAMÈTRES",0,-51,10,{fill:B});e(p,-52,-15,23,23,{stroke:"#64748b",strokeWidth:3});for(let i=0;i<8;i++){const a=i*Math.PI/4;l(p,-52+Math.cos(a)*16,-15+Math.sin(a)*16,-52+Math.cos(a)*22,-15+Math.sin(a)*22,{stroke:"#64748b",strokeWidth:2});}for(let i=0;i<3;i++){const y=-25+i*32;r(p,-17,y,84,22,{fill:s===["wifi","affichage","son"][i]?P:"#f4f4f5",fillStyle:"solid",stroke:s===["wifi","affichage","son"][i]?B:"#d4d4d8",strokeWidth:1});t(p,["Wi-Fi","Affichage","Son"][i],22,y+14,9,{fill:s===["wifi","affichage","son"][i]?B:I});}if(s!=="accueil"){e(p,53,46,15,15,{fill:s==="wifi"?G:s==="son"?Y:B,fillStyle:"solid"});}t(p,s.toUpperCase(),0,84,8);
},{aliases:["settings","réglages","configuration"],mots:["volume","luminosité","réseau wifi","langue","date et heure"]})],
["réseau-informatique",def("Réseau informatique","réseaux","flux",["deux-machines","local","internet"],[210,180],"Expliquer comment des ordinateurs se relient pour échanger des informations.",(g,p,s)=>{
 const nodes=s==="deux-machines"?[[-60,0],[60,0]]:[[-65,-28],[0,-28],[65,-28],[-65,40],[0,40],[65,40]];
 if(s==="internet"){e(p,0,-65,88,38,{fill:"#dbeafe",fillStyle:"hachure",stroke:B,strokeWidth:2});t(p,"INTERNET",0,-61,10,{fill:B});}
 if(s==="deux-machines"){l(p,-39,0,39,0,{stroke:B,strokeWidth:3});}
 else{for(const [x,y] of nodes){l(p,x,y,0,0,{stroke:B,strokeWidth:2});}l(p,-65,-28,65,-28,{stroke:B,strokeWidth:2});l(p,-65,40,65,40,{stroke:B,strokeWidth:2});l(p,0,-28,0,40,{stroke:B,strokeWidth:2});if(s==="internet"){l(p,0,-28,0,-47,{stroke:B,strokeWidth:2});}}
 for(const [x,y] of nodes){r(p,x-19,y-15,38,30,{fill:"#cbd5e1",fillStyle:"hachure",strokeWidth:1.5});r(p,x-13,y-10,26,17,{fill:"#dbeafe",fillStyle:"solid",stroke:B,strokeWidth:1});}
 t(p,s.replaceAll("-"," ").toUpperCase(),0,83,9);
},{aliases:["network","réseau","internet"],mots:["ordinateurs reliés","connexion","échange de données","réseau local"]})]
]);
