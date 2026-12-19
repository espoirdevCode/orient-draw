// src/objects/informatique.js
const shared = {
  cat: "informatique",
  aliases: [],
  mots: ["informatique", "ordinateur", "matériel"],
  quand: "Illustrer un composant informatique dans une leçon.",
  "jamais-quand": "Ne pas utiliser pour remplacer une photographie lorsqu'un modèle réel précis est nécessaire.",
  ancre: "center",
  etats: ["normal"],
  defaut: "normal",
  box: { normal: [160, 120] }
};

function L(p, x1, y1, x2, y2, style) {
  p.O("line", p.x+x1*p.s, p.y+y1*p.s, p.x+x2*p.s, p.y+y2*p.s, style);
}
function R(p, x, y, w, h, style) {
  p.O("rectangle", p.x+x*p.s, p.y+y*p.s, w*p.s, h*p.s, style);
}
function E(p, x, y, w, h, style) {
  p.O("ellipse", p.x+x*p.s, p.y+y*p.s, w*p.s, h*p.s, style);
}
function P(p, points, style) {
  p.O("polygon", [points.map(([x,y])=>[p.x+x*p.s,p.y+y*p.s])], style);
}
function T(p, value, x, y, size=10) {
  p.T(value,p.x+x*p.s,p.y+y*p.s,{"font-size":size*p.s,"text-anchor":"middle","font-family":"sans-serif","font-weight":"600"});
}
const outline = { strokeWidth: 2.1, roughness: 1.15, bowing: 0.9 };
const screen = { fill: "#bfdbfe", fillStyle: "hachure", hachureGap: 4, stroke: "#1e3a8a" };
const metal = { fill: "#cbd5e1", fillStyle: "hachure", hachureGap: 5, stroke: "#334155" };
const dark = { fill: "#334155", fillStyle: "solid", stroke: "#0f172a" };
const accent = { stroke: "#2563eb", strokeWidth: 2 };

export const INFORMATIQUE_OBJECTS = Object.freeze([
  ["ordinateur-portable", {
    ...shared, titre:"Ordinateur portable", aliases:["laptop","pc portable","notebook"], archetype:"machine",
    mots:["écran","clavier","webcam","ordinateur mobile"], box:{normal:[190,150]},
    quand:"Montrer un ordinateur portable ouvert avec son écran, son clavier et son pavé tactile.",
    draw(group,p){
      // Écran et webcam.
      R(p,-72,-65,144,91,outline); R(p,-65,-58,130,77,{...screen,strokeWidth:1.5});
      E(p,-3,-63,6,4,{...dark,strokeWidth:1});
      // Interface à l'écran.
      R(p,-56,-49,112,10,{...dark,strokeWidth:1});
      E(p,-48,-44,3,3,{fill:"#f8fafc",fillStyle:"solid",stroke:"#f8fafc"});
      L(p,-52,-28,52,-28,accent); L(p,-52,-17,30,-17,{stroke:"#64748b"});
      R(p,-51,-8,30,19,{fill:"#dbeafe",fillStyle:"hachure",stroke:"#60a5fa"});
      L(p,-14,-4,48,-4,{stroke:"#64748b"}); L(p,-14,4,42,4,{stroke:"#64748b"});
      // Charnière et base.
      P(p,[[-83,27],[83,27],[96,39],[-96,39]],{...metal,strokeWidth:2.4});
      R(p,-70,28,140,5,{...dark,strokeWidth:1});
      // Touches en rangées.
      for(let row=0;row<3;row++) for(let col=0;col<13;col++) R(p,-63+col*10.5,31+row*2.2,7.2,1.3,{...outline,stroke:"#475569",strokeWidth:.7});
      R(p,-19,38,38,7,{fill:"#94a3b8",fillStyle:"hachure",stroke:"#475569",strokeWidth:1});
      T(p,"ORDINATEUR PORTABLE",0,62,9);
    }
  }],
  ["processeur", {
    ...shared,titre:"Processeur",aliases:["CPU","puce","microprocesseur"],archetype:"composant",
    mots:["calcul","traitement","unité de calcul"],box:{normal:[130,130]},
    draw(group,p){
      R(p,-42,-42,84,84,{...metal,strokeWidth:2.5});
      R(p,-31,-31,62,62,{...dark,strokeWidth:2});
      R(p,-23,-23,46,46,{fill:"#475569",fillStyle:"hachure",stroke:"#94a3b8"});
      R(p,-14,-14,28,28,{fill:"#dbeafe",fillStyle:"cross-hatch",stroke:"#2563eb"});
      T(p,"CPU",0,4,14);
      for(let i=0;i<7;i++){
        const v=-30+i*10;
        L(p,v,-52,v,-42,accent);L(p,v,42,v,52,accent);
        L(p,-52,v,-42,v,accent);L(p,42,v,52,v,accent);
      }
      T(p,"PROCESSEUR",0,69,10);
    }
  }],
  ["memoire-vive", {
    ...shared,titre:"Barrette de mémoire vive",aliases:["RAM","mémoire RAM","barrette RAM"],archetype:"composant",
    mots:["mémoire","données temporaires","stockage temporaire"],box:{normal:[190,90]},
    draw(group,p){
      R(p,-78,-20,156,40,{...dark,strokeWidth:2.2});
      for(let i=0;i<8;i++){
        R(p,-68+i*18,-13,13,25,{fill:"#64748b",fillStyle:"hachure",stroke:"#cbd5e1",strokeWidth:1.2});
        L(p,-65+i*18,-7,-58+i*18,-7,{stroke:"#bfdbfe",strokeWidth:1});
        L(p,-65+i*18,1,-58+i*18,1,{stroke:"#bfdbfe",strokeWidth:1});
      }
      for(let i=0;i<18;i++) L(p,-72+i*8,20,-72+i*8,27,{stroke:"#facc15",strokeWidth:2});
      T(p,"RAM",0,5,11);T(p,"MÉMOIRE VIVE",0,48,10);
    }
  }],
  ["disque-de-stockage", {
    ...shared,titre:"Disque de stockage",aliases:["disque dur","SSD","HDD","stockage"],archetype:"composant",
    mots:["conserver les fichiers","données","disque"],box:{normal:[150,130]},
    draw(group,p){
      R(p,-58,-43,116,86,{...metal,strokeWidth:2.3});
      E(p,-42,-29,84,58,{fill:"#e2e8f0",fillStyle:"hachure",stroke:"#64748b"});
      E(p,-25,-17,50,34,{fill:"#cbd5e1",fillStyle:"solid",stroke:"#475569"});
      E(p,-7,-7,14,14,{...dark,strokeWidth:1.5});
      L(p,0,0,32,-20,{stroke:"#1e293b",strokeWidth:3});
      E(p,28,-24,8,8,{fill:"#facc15",fillStyle:"solid",stroke:"#854d0e"});
      L(p,-50,34,50,34,{stroke:"#64748b"});
      T(p,"STOCKAGE",0,62,10);
    }
  }],
  ["smartphone", {
    ...shared,titre:"Smartphone",aliases:["téléphone","téléphone portable","mobile"],archetype:"appareil",
    mots:["application","écran tactile","communication"],box:{normal:[100,160]},
    draw(group,p){
      R(p,-34,-66,68,132,{...dark,strokeWidth:2.5});
      R(p,-28,-52,56,104,{...screen,strokeWidth:1.4});
      E(p,-3,-61,6,4,{...metal,strokeWidth:1});
      R(p,-22,-43,44,12,{...dark,strokeWidth:1});
      E(p,-16,-24,20,20,{fill:"#93c5fd",fillStyle:"hachure",stroke:"#2563eb"});
      R(p,9,-24,14,20,{fill:"#dbeafe",fillStyle:"hachure",stroke:"#2563eb"});
      L(p,-18,5,18,5,{stroke:"#334155"});L(p,-18,15,12,15,{stroke:"#334155"});
      L(p,-18,25,18,25,{stroke:"#334155"});
      E(p,-3,57,6,6,{...metal,strokeWidth:1});
      T(p,"TÉLÉPHONE",0,83,9);
    }
  }],
  ["imprimante", {
    ...shared,titre:"Imprimante",aliases:["printer","imprimante papier"],archetype:"peripherique",
    mots:["impression","papier","document imprimé"],box:{normal:[170,140]},
    draw(group,p){
      P(p,[[-62,-8],[-48,-39],[48,-39],[62,-8]],{...metal,strokeWidth:2});
      R(p,-66,-8,132,59,{...dark,strokeWidth:2.3});
      R(p,-43,-62,86,59,{fill:"#fff7ed",fillStyle:"hachure",stroke:"#64748b"});
      L(p,-29,-46,29,-46,{stroke:"#94a3b8"});L(p,-29,-35,20,-35,{stroke:"#94a3b8"});
      R(p,-40,31,80,37,{fill:"#fff7ed",fillStyle:"hachure",stroke:"#64748b"});
      E(p,48,3,6,6,{fill:"#22c55e",fillStyle:"solid",stroke:"#166534"});
      L(p,-28,10,28,10,{stroke:"#cbd5e1"});T(p,"IMPRIMANTE",0,87,10);
    }
  }],
  ["cle-usb", {
    ...shared,titre:"Clé USB",aliases:["clé mémoire","flash disk","mémoire USB"],archetype:"stockage",
    mots:["transfert de fichiers","stockage amovible"],box:{normal:[150,90]},
    draw(group,p){
      R(p,-55,-20,88,40,{...dark,strokeWidth:2.2});
      R(p,33,-13,24,26,{...metal,strokeWidth:2});
      R(p,57,-9,12,18,{fill:"#94a3b8",fillStyle:"hachure",stroke:"#475569"});
      L(p,-43,-10,18,-10,{stroke:"#93c5fd"});L(p,-43,0,18,0,{stroke:"#93c5fd"});
      E(p,-37,11,5,5,{fill:"#22c55e",fillStyle:"solid",stroke:"#166534"});
      T(p,"USB",0,48,10);
    }
  }]
]);
