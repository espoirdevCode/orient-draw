// Catalogue des objets transversaux les plus réutilisés dans ORIENT.
const BASE={aliases:[],mots:["pédagogie","formation"],"jamais-quand":"Ne pas substituer ce dessin à une photographie ou à un plan technique coté.",ancre:"center"};
const ink="#27272a",blue="#2563eb",slate="#64748b",pale="#dbeafe",green="#15803d",red="#b91c1c",yellow="#eab308";
const L=(p,x1,y1,x2,y2,o={})=>p.O("line",p.x+x1*p.s,p.y+y1*p.s,p.x+x2*p.s,p.y+y2*p.s,{stroke:ink,strokeWidth:2,...o});
const R=(p,x,y,w,h,o={})=>p.O("rectangle",p.x+x*p.s,p.y+y*p.s,w*p.s,h*p.s,{stroke:ink,strokeWidth:2,...o});
const E=(p,x,y,w,h,o={})=>p.O("ellipse",p.x+(x-w/2)*p.s,p.y+(y-h/2)*p.s,w*p.s,h*p.s,{stroke:ink,strokeWidth:2,...o});
const P=(p,pts,o={})=>p.O("polygon",pts.map(([x,y])=>[p.x+x*p.s,p.y+y*p.s]),{stroke:ink,strokeWidth:2,...o});
const T=(p,v,x,y,n=10,o={})=>p.T(v,p.x+x*p.s,p.y+y*p.s,{"font-size":n*p.s,"text-anchor":"middle","font-family":"sans-serif","font-weight":"600",fill:ink,...o});
const def=(titre,cat,archetype,etats,box,quand,draw,extra={})=>({...BASE,...extra,cat,titre,archetype,etats,defaut:etats[0],box:Object.fromEntries(etats.map(s=>[s,box])),quand,draw});
function person(p,x,y,s=1,pose="debout",outfit="civil"){
 const line=(a,b,c,d,w=3)=>L(p,x+a*s,y+b*s,x+c*s,y+d*s,{strokeWidth:w});
 E(p,x-9*s,y-49*s,18*s,21*s,{fill:"#f1c7a5",fillStyle:"hachure",strokeWidth:1.6});
 E(p,x-10*s,y-57*s,20*s,10*s,{fill:"#29211e",fillStyle:"solid",strokeWidth:1});
 R(p,x-8*s,y-29*s,16*s,28*s,{fill:outfit==="blouse-blanche"?"#fff":"#bfdbfe",fillStyle:"hachure",strokeWidth:1.5});
 line(-6,-24,-15,pose==="lève-la-main"?-49:3,3);line(6,-24,pose==="pointe"?24:-15,pose==="pointe"?-12:3,3);
 if(pose==="assise"){line(-4,-1,13,8,4);line(13,8,13,28,4);line(4,-1,25,8,4);line(25,8,25,28,4);line(-16,5,30,5,4);line(-16,5,-16,31,3);line(30,5,30,31,3);}else if(pose==="marche"){line(-4,-1,-17,14,4);line(-17,14,-26,29,4);line(4,-1,18,8,4);line(18,8,28,22,4);}else{line(-4,-1,-10,23,4);line(4,-1,10,23,4);line(-13,23,-5,23,3);line(5,23,14,23,3);}
 if(outfit==="casque-de-chantier"){E(p,x,y-59*s,25*s,10*s,{fill:"#facc15",fillStyle:"hachure"});L(p,x-14*s,y-56*s,x+14*s,y-56*s,{strokeWidth:2});}
 if(pose==="porte-un-objet"){R(p,x+12*s,y-18*s,14*s,14*s,{fill:pale,fillStyle:"hachure"});}
 if(pose==="parle"){E(p,x+19*s,y-43*s,5*s,5*s,{fill:blue,fillStyle:"solid"});}
}
export const PRIORITY_OBJECTS=Object.freeze([
["personne",def("Personne","personnes","personne",["debout","assise","lève-la-main","marche","pointe","porte-un-objet","parle","réfléchit","inquiète","contente"],[110,160],"Représenter un apprenant, un professionnel ou un interlocuteur qui agit dans la scène.",(g,p,s)=>{
 person(p,0,0,1,s);
 T(p,"PERSONNE",0,76,8,{fill:slate});
},{aliases:["person","humain","apprenant","professionnel"],mots:["individu","personnage","utilisateur"]})],
["bulle-de-parole",def("Bulle de parole","communication","symbole",["vide","texte","réponse","parole","question","alerte"],[170,125],"Afficher les mots prononcés ou une question attribuée à un personnage.",(g,p,s)=>{
 E(p,0,-7,142,66,{fill:"#fff",fillStyle:"solid",stroke:blue,strokeWidth:2.4});P(p,[[-42,19],[-58,39],[-23,25]],{fill:"#fff",fillStyle:"solid",stroke:blue});if(s==="parole"||s==="texte"||s==="réponse")T(p,s==="réponse"?"Oui, bien sûr.":"Bonjour !",0,0,12);if(s==="question")T(p,"Pourquoi ?",0,0,13);if(s==="alerte"){T(p,"Attention !",0,0,12,{fill:red});L(p,0,-25,0,-17,{stroke:red,strokeWidth:3});E(p,-1,-31,3,3,{fill:red,fillStyle:"solid",stroke:red});}
 T(p,"",0,55);
},{aliases:["dialogue","speech bubble","parole"],mots:["dialogue","conversation","question"]})],
["flèche",def("Flèche","symboles","symbole",["droite","gauche","double-sens","bloquée","apparaît","pulse"],[150,85],"Indiquer un sens, une relation, une étape ou un transfert entre deux éléments.",(g,p,s)=>{
 const dir=s==="gauche"?-1:1,blocked=s==="bloquée";L(p,-58*dir,0,blocked?42*dir:52*dir,0,{stroke:blocked?red:blue,strokeWidth:5});P(p,blocked?[[42*dir,-13],[42*dir,13],[58*dir,0]]:[[52*dir,-14],[72*dir,0],[52*dir,14]],{fill:blocked?red:blue,fillStyle:"solid",stroke:blocked?red:blue});if(s==="double-sens")P(p,[[-52,-14],[-72,0],[-52,14]],{fill:blue,fillStyle:"solid",stroke:blue});if(blocked){L(p,-4,-22,18,22,{stroke:red,strokeWidth:4});L(p,18,-22,-4,22,{stroke:red,strokeWidth:4});}T(p,s.toUpperCase(),0,36,8);
},{aliases:["arrow","sens","direction"],mots:["relation","liaison","étape"]})],
["loupe",def("Loupe","outils","outil",["loin","sur-un-détail","repos","grossissement","inspection"],[150,190],"Agrandir un détail, observer une preuve ou examiner un élément précis.",(g,p,s)=>{
 E(p,-18,-20,66,66,{fill:"#dbeafe",fillStyle:"hachure",stroke:blue,strokeWidth:3});L(p,28,31,61,66,{stroke:ink,strokeWidth:10});L(p,28,31,61,66,{stroke:slate,strokeWidth:5});if(["sur-un-détail","grossissement","inspection"].includes(s)){E(p,-18,-20,43,43,{stroke:blue,strokeWidth:1.5});T(p,s==="inspection"?"!":"×2",4,7,15,{fill:blue});}T(p,"LOUPE",0,88,9);
},{aliases:["magnifying glass","verre grossissant"],mots:["observer","examiner","agrandir"]})],
["casque-de-chantier",def("Casque de chantier","sécurité","outil",["posé","porté"],[180,130],"Montrer un équipement de protection de la tête sur un chantier.",(g,p,s)=>{
 E(p,0,-9,104,64,{fill:"#facc15",fillStyle:"hachure",strokeWidth:2.5});R(p,-53,-7,106,17,{fill:"#facc15",fillStyle:"hachure"});L(p,-31,-34,-31,-8,{strokeWidth:3});L(p,31,-34,31,-8,{strokeWidth:3});L(p,-31,-34,31,-34,{strokeWidth:3});if(s==="porté"){E(p,0,-42,31,18,{fill:"#f1c7a5",fillStyle:"hachure"});L(p,-24,-24,24,-24,{strokeWidth:2});}T(p,"PROTECTION",0,58,9);
},{aliases:["casque","hard hat","helmet"],mots:["chantier","EPI","sécurité"]})],
["panneau-de-sécurité",def("Panneau de sécurité","sécurité","symbole",["interdiction","danger","obligation","secours","information"],[150,160],"Signaler un danger, une interdiction, une obligation ou une consigne de sécurité.",(g,p,s)=>{
 if(s==="danger"){P(p,[[0,-62],[58,42],[-58,42]],{fill:"#fef3c7",fillStyle:"hachure",stroke:red,strokeWidth:3});T(p,"!",0,17,34,{fill:red});}
 else if(s==="interdiction"){E(p,0,-4,104,104,{stroke:red,strokeWidth:7});L(p,-37,-41,37,33,{stroke:red,strokeWidth:7});}
 else if(s==="obligation"){E(p,0,-4,104,104,{fill:"#2563eb",fillStyle:"solid",stroke:"#1d4ed8"});E(p,0,-4,23,23,{stroke:"#fff",strokeWidth:3});L(p,0,10,0,31,{stroke:"#fff",strokeWidth:4});}
 else if(s==="secours"){R(p,-48,-53,96,102,{fill:"#fff",fillStyle:"solid",stroke:red,strokeWidth:3});R(p,-10,-35,20,68,{fill:red,fillStyle:"solid",stroke:red});R(p,-34,-12,68,22,{fill:red,fillStyle:"solid",stroke:red});}else {R(p,-48,-53,96,102,{fill:"#dbeafe",fillStyle:"hachure",stroke:blue,strokeWidth:3});T(p,"i",0,15,45,{fill:blue});}
 T(p,s.toUpperCase(),0,74,8);
},{aliases:["signalisation","safety sign","panneau"],mots:["consigne","risque","prévention"]})],
["registre-et-cahier",def("Registre et cahier","documents","document",["fermé","ouvert","ligne-ajoutée","rempli"],[150,170],"Présenter un registre de suivi, un cahier de notes ou une trace écrite.",(g,p,s)=>{
 P(p,[[-62,-50],[-5,-42],[-5,57],[-62,48]],{fill:"#dbeafe",fillStyle:"hachure",stroke:blue});P(p,[[-5,-42],[62,-50],[62,48],[-5,57]],{fill:"#fff",fillStyle:"hachure",stroke:ink});L(p,-5,-42,-5,57,{strokeWidth:3});for(let i=0;i<4;i++){L(p,-49,-23+i*17,-16,-19+i*17,{stroke:slate,strokeWidth:1});if(s!=="fermé")L(p,10,-24+i*17,49,-28+i*17,{stroke:slate,strokeWidth:1});}if(s==="rempli")for(let i=0;i<3;i++)L(p,11,-16+i*17,45,-19+i*17,{stroke:blue,strokeWidth:2});T(p,"REGISTRE",0,78,9);
},{aliases:["cahier","registre","journal de suivi","notebook"],mots:["notes","suivi","écriture"]})],
["tableau-de-bord",def("Tableau de bord","gestion","écran",["vide","indicateurs","mesures","alerte"],[170,145],"Synthétiser plusieurs indicateurs de suivi dans une interface de pilotage.",(g,p,s)=>{
 R(p,-76,-54,152,105,{fill:"#fff",fillStyle:"solid",stroke:ink,strokeWidth:2.5});R(p,-76,-54,152,16,{fill:"#334155",fillStyle:"solid"});for(let i=0;i<3;i++)E(p,-64+i*10,-46,3,3,{fill:"#fff",fillStyle:"solid"});if(s!=="vide"){for(let i=0;i<3;i++){R(p,-62+i*45,-28,35,27,{fill:pale,fillStyle:"hachure",stroke:blue});T(p,["82%","12","4"][i],-44+i*45,-10,10,{fill:blue});}L(p,-59,32,-34,18,{stroke:green,strokeWidth:2.5});L(p,-34,18,-7,25,{stroke:green,strokeWidth:2.5});L(p,-7,25,20,2,{stroke:green,strokeWidth:2.5});L(p,20,2,56,8,{stroke:green,strokeWidth:2.5});}if(s==="alerte"){E(p,51,-36,13,13,{fill:"#fee2e2",fillStyle:"solid",stroke:red});T(p,"!",51,-31,12,{fill:red});}T(p,"INDICATEURS",0,69,9);
},{aliases:["dashboard","pilotage","indicateurs"],mots:["KPI","suivi","performance"]})],
["groupe-de-personnes",def("Groupe de personnes","personnes","personne",["réunion","file-d'attente","cercle","équipe-au-travail"],[190,175],"Montrer plusieurs personnes qui échangent, attendent ou travaillent ensemble.",(g,p,s)=>{
 const xs=s==="file-d'attente"?[-55,0,55]:[-62,0,62];xs.forEach((x,i)=>person(p,x,s==="file-d'attente"?i*5:0,.66,s==="réunion"?"parle":"debout",i===1?"blouse-blanche":"civil"));if(s==="réunion"||s==="équipe-au-travail"){E(p,0,-80,26,10,{fill:pale,fillStyle:"hachure",stroke:blue});L(p,0,-75,0,-57,{stroke:blue});}if(s==="cercle"){E(p,0,-5,83,55,{stroke:blue,strokeWidth:1.5});}T(p,s.toUpperCase(),0,83,8);
},{aliases:["équipe","groupe","team","people"],mots:["collaboration","réunion","collectif"]})],
["ampoule-d'idée",def("Ampoule d'idée","symboles","astre-météo",["éteinte","allumée","idée"],[140,165],"Faire comprendre une idée, une découverte ou une solution qui apparaît.",(g,p,s)=>{
 E(p,0,-18,62,72,{fill:s==="éteinte"?"#e5e7eb":"#fef3c7",fillStyle:"hachure",strokeWidth:2.5});P(p,[[-20,4],[-13,28],[-8,37],[8,37],[13,28],[20,4]],{fill:"#cbd5e1",fillStyle:"hachure"});L(p,-11,39,11,39,{strokeWidth:3});L(p,-9,46,9,46,{strokeWidth:3});if(s!=="éteinte"){for(let i=0;i<8;i++){const a=i*Math.PI/4;L(p,Math.cos(a)*42,Math.sin(a)*42-18,Math.cos(a)*57,Math.sin(a)*57-18,{stroke:yellow,strokeWidth:2.5});}}T(p,s==="idée"?"IDÉE":"AMPOULE",0,77,9);
},{aliases:["ampoule","light bulb","idea"],mots:["créativité","solution","inspiration"]})],
["client-et-vendeur",def("Client et vendeur","commerce","personne",["accueil","conseil","négociation","échange","vente-conclue"],[190,165],"Illustrer une interaction commerciale entre un client et un vendeur.",(g,p,s)=>{
 person(p,-48,0,.72,"pointe","civil");person(p,48,0,.72,"porte-un-objet","civil");R(p,-18,-1,36,25,{fill:"#dbeafe",fillStyle:"hachure",stroke:blue});if(s==="vente-conclue"){E(p,0,-43,14,14,{fill:"#dcfce7",fillStyle:"solid",stroke:green});T(p,"✓",0,-38,13,{fill:green});}else{L(p,-12,-40,12,-40,{stroke:blue,strokeWidth:2});L(p,-12,-34,12,-34,{stroke:blue,strokeWidth:2});}T(p,s==="échange"?"CLIENT  ·  VENDEUR":"VENTE CONCLUE",0,77,8);
},{aliases:["vendeur","acheteur","customer and seller"],mots:["commerce","transaction","client"]})],
["coche-et-croix",def("Coche et croix","symboles","symbole",["coche","croix","neutre","validé","refusé"],[140,115],"Distinguer une réponse correcte, une validation ou un élément refusé.",(g,p,s)=>{
 E(p,-35,0,54,54,{fill:s==="validé"?"#dcfce7":"#fff",fillStyle:"solid",stroke:s==="refusé"?red:green,strokeWidth:3});E(p,35,0,54,54,{fill:s==="refusé"?"#fee2e2":"#fff",fillStyle:"solid",stroke:s==="refusé"?red:slate,strokeWidth:3});if(s==="coche"||s==="validé"){L(p,-49,0,-37,13,{stroke:green,strokeWidth:5});L(p,-37,13,-14,-17,{stroke:green,strokeWidth:5});}if(s==="croix"||s==="refusé"){L(p,22,-13,48,13,{stroke:red,strokeWidth:5});L(p,48,-13,22,13,{stroke:red,strokeWidth:5});}T(p,"VALIDER",0,47,8);
},{aliases:["check cross","validation","vrai faux","checkmark"],mots:["correct","incorrect","oui","non"]})],
["gants-de-protection",def("Gants de protection","sécurité","outil",["posés","enfilés"],[170,150],"Montrer les gants qui protègent les mains lors d'une activité à risque.",(g,p,s)=>{
 const hand=(x,flip)=>{P(p,flip?[[x-25,-25],[x-15,-42],[x-5,-34],[x+3,-49],[x+12,-42],[x+17,-20],[x+29,-12],[x+22,36],[x-20,38]]:[[x-25,-12],[x-17,-20],[x-12,-42],[x-3,-49],[x+5,-34],[x+15,-42],[x+25,-25],[x+20,38],[x-22,36]],{fill:"#bfdbfe",fillStyle:"hachure",stroke:blue,strokeWidth:2.5});};hand(-35,false);hand(35,true);if(s==="enfilés"){L(p,-78,50,78,50,{stroke:green,strokeWidth:2});T(p,"PORTÉS",0,68,9,{fill:green});}else T(p,"EPI · MAINS",0,68,9);
},{aliases:["gants","gloves","EPI"],mots:["protection des mains","hygiène","sécurité"]})],
["graphique-en-courbe",def("Graphique en courbe","données","instrument",["axes","courbe-tracée","point-surligné"],[160,155],"Faire lire une évolution dans le temps ou comparer des valeurs successives.",(g,p,s)=>{
 L(p,-64,48,-64,-48,{strokeWidth:2.5});L(p,-64,48,68,48,{strokeWidth:2.5});for(let i=1;i<4;i++)L(p,-64,-48+i*24,68,-48+i*24,{stroke:"#cbd5e1",strokeWidth:1});if(s!=="axes"){const pts=[[-52,28],[-25,8],[0,18],[25,-22],[55,-34]];for(let i=0;i<pts.length-1;i++)L(p,...pts[i],...pts[i+1],{stroke:blue,strokeWidth:3});pts.forEach(([x,y],i)=>E(p,x-3,y-3,6,6,{fill:i===4&&s==="point-surligné"?yellow:blue,fillStyle:"solid",stroke:blue}));}T(p,"TEMPS",0,70,8);
},{aliases:["courbe","line chart","évolution"],mots:["données","statistiques","tendance"]})],
["livre-de-loi",def("Livre de loi","documents","document",["fermé","ouvert"],[150,170],"Représenter un recueil de règles, de textes juridiques ou de lois.",(g,p,s)=>{
 if(s==="fermé"){R(p,-49,-55,98,108,{fill:"#1e3a8a",fillStyle:"hachure",strokeWidth:2.5});L(p,-37,-37,37,-37,{stroke:"#facc15",strokeWidth:2});E(p,0,-3,22,22,{stroke:"#facc15",strokeWidth:2});T(p,"LOI",0,32,12,{fill:"#fff"});}
 else{P(p,[[-65,-48],[-5,-40],[-5,55],[-65,47]],{fill:"#fff",fillStyle:"hachure"});P(p,[[-5,-40],[65,-48],[65,47],[-5,55]],{fill:"#fff",fillStyle:"hachure"});L(p,-5,-40,-5,55,{strokeWidth:3});for(let i=0;i<4;i++){L(p,-54,-25+i*17,-16,-21+i*17,{stroke:blue});L(p,9,-25+i*17,54,-29+i*17,{stroke:blue});}}
 T(p,"DROIT",0,78,9);
},{aliases:["code juridique","law book","recueil de lois"],mots:["justice","règlement","législation"]})],
["mètre-ruban",def("Mètre ruban","mesure","instrument",["enroulé","déroulé","rangé","mesure"],[190,125],"Mesurer une longueur ou une distance dans un exercice pratique.",(g,p,s)=>{
 E(p,-10,0,86,70,{fill:"#facc15",fillStyle:"hachure",strokeWidth:2.5});E(p,-10,0,22,22,{fill:"#fff",fillStyle:"solid"});const extended=s==="déroulé"||s==="mesure";R(p,extended?-71:-39,-11,extended?74:42,22,{fill:"#fef3c7",fillStyle:"solid",stroke:yellow});for(let i=0;i<(extended?9:5);i++)L(p,(extended?-64:-34)+i*8,-11,(extended?-64:-34)+i*8,-(i%2?2:7),{stroke:ink,strokeWidth:1});if(s==="mesure"){L(p,-71,0,-86,0,{stroke:blue,strokeWidth:3});T(p,"CM",48,5,8);}T(p,s==="mesure"?"MESURE":"MÈTRE",0,54,9);
},{aliases:["ruban-mètre","metre","tape measure"],mots:["longueur","dimension","mesurer"]})],
["calculatrice",def("Calculatrice","outils","outil",["éteinte","calcul","saisie","résultat"],[110,185],"Effectuer ou illustrer un calcul numérique étape par étape.",(g,p,s)=>{
 R(p,-42,-65,84,130,{fill:"#475569",fillStyle:"hachure",strokeWidth:2.5});R(p,-32,-53,64,27,{fill:"#dbeafe",fillStyle:"solid",stroke:blue});if(s!=="éteinte")T(p,s==="résultat"?"20":"12 + 8",0,-35,12,{fill:blue});for(let i=0;i<12;i++){const x=-24+(i%3)*24,y=-9+Math.floor(i/3)*23;E(p,x,y,16,16,{fill:i===11?"#bfdbfe":"#e2e8f0",fillStyle:"solid",stroke:slate,strokeWidth:1});T(p,String([7,8,9,4,5,6,1,2,3,0,"+", "="][i]),x,y+4,8);}T(p,"CALCUL",0,87,8);
},{aliases:["calculator","calcul"],mots:["opération","addition","nombre"]})],
["tampon",def("Tampon","documents","outil",["posé","appuyé","encre","validé"],[130,125],"Apposer une marque de validation, de réception ou d'approbation sur un document.",(g,p,s)=>{
 R(p,-22,-53,44,48,{fill:"#cbd5e1",fillStyle:"hachure"});E(p,0,-55,30,15,{fill:"#94a3b8",fillStyle:"hachure"});R(p,-39,-7,78,15,{fill:"#64748b",fillStyle:"solid"});if(s==="validé"||s==="appuyé"){R(p,-57,21,114,30,{fill:"#dbeafe",fillStyle:"hachure",stroke:blue});T(p,"VALIDÉ",0,41,15,{fill:blue});}else T(p,"TAMPON",0,45,9);
},{aliases:["cachet","stamp","sceau"],mots:["approbation","réception","validation"]})],
["facture",def("Facture","documents","document",["vierge","remplie","payée","impayée","brouillon","émise"],[130,180],"Présenter une facture commerciale avec lignes, montant et statut de paiement.",(g,p,s)=>{
 R(p,-48,-67,96,133,{fill:"#fff",fillStyle:"hachure",strokeWidth:2});T(p,"FACTURE",0,-48,12);L(p,-34,-34,34,-34,{stroke:blue,strokeWidth:2});for(let i=0;i<4;i++){L(p,-33,-17+i*16,33,-17+i*16,{stroke:slate,strokeWidth:1});L(p,13,-17+i*16,33,-17+i*16,{stroke:slate,strokeWidth:1});}L(p,-33,37,33,37,{stroke:ink,strokeWidth:2});T(p,"TOTAL", -14,54,8);T(p,"25 000",20,54,8,{fill:blue});if(s==="payée"){E(p,0,0,52,52,{stroke:green,strokeWidth:3});T(p,"PAYÉE",0,4,10,{fill:green});}else if(s==="émise"||s==="remplie")T(p,s==="émise"?"ÉMISE":"REMPLIE",0,82,9,{fill:blue});else if(s==="impayée")T(p,"IMPAYÉE",0,82,9,{fill:red});
},{aliases:["invoice","note de paiement"],mots:["montant","client","vente","comptabilité"]})],
["soleil",def("Soleil","nature","astre-météo",["lever","midi","coucher"],[170,170],"Illustrer la position du soleil et les variations de lumière au cours de la journée.",(g,p,s)=>{
 const cy=s==="lever"?8:s==="coucher"?8:-12,cx=s==="lever"?-24:s==="coucher"?24:0;E(p,cx-24,cy-24,48,48,{fill:"#facc15",fillStyle:"hachure",stroke:"#ca8a04",strokeWidth:2.5});for(let i=0;i<12;i++){const a=i*Math.PI/6;L(p,cx+Math.cos(a)*34,cy+Math.sin(a)*34,cx+Math.cos(a)*52,cy+Math.sin(a)*52,{stroke:"#ca8a04",strokeWidth:2.5});}L(p,-67,50,67,50,{stroke:ink,strokeWidth:2});if(s!=="midi"){P(p,s==="lever"?[[-67,50],[-42,22],[-15,50]]:[[15,50],[42,22],[67,50]],{fill:"#dbeafe",fillStyle:"hachure",stroke:blue});}T(p,s.toUpperCase(),0,76,9);
},{aliases:["sun","soleil journée"],mots:["jour","lumière","lever du soleil","coucher"]})]
]);
