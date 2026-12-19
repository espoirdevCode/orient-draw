// src/render/character.js
const POSE_ARMS=Object.freeze({debout:[[-24,6],[24,6]],assise:[[-24,8],[24,8]],"lève-la-main":[[-24,6],[28,-42]],pointe:[[-24,6],[48,-8]],"porte-un-objet":[[-20,-4],[20,-4]],parle:[[-24,6],[28,-10]],"réfléchit":[[-24,6],[18,-30]],inquiète:[[-28,12],[28,12]],contente:[[-24,0],[24,0]]});
const OUTFIT_MARKS=Object.freeze({civil:"tshirt","blouse-blanche":"col","casque-de-chantier":"casque",uniforme:"insigne",tablier:"tablier",costume:"cravate","gilet-de-sécurité":"bandes","tenue-de-soudeur":"masque"});
const PALETTE={peau:"#d99a70",cheveux:"#29211e",vetement:"#60a5fa",ombre:"#2563eb",pantalon:"#334155",blanc:"#fff7ed"};
export function characterGeometry(x,y,pose="debout",scale=1){
 const arms=POSE_ARMS[pose];if(!arms)throw new Error(`Pose de personnage inconnue : ${pose}`);const s=scale;
 return Object.freeze({head:Object.freeze({x,y:y-58*s,radius:17*s}),neck:Object.freeze({x1:x,y1:y-41*s,x2:x,y2:y-34*s}),body:Object.freeze({x1:x,y1:y-34*s,x2:x,y2:y+24*s}),leftArm:Object.freeze({x1:x-12*s,y1:y-25*s,x2:x+arms[0][0]*s,y2:y+arms[0][1]*s}),rightArm:Object.freeze({x1:x+12*s,y1:y-25*s,x2:x+arms[1][0]*s,y2:y+arms[1][1]*s}),leftLeg:Object.freeze({x1:x-7*s,y1:y+24*s,x2:x-17*s,y2:y+58*s}),rightLeg:Object.freeze({x1:x+7*s,y1:y+24*s,x2:x+17*s,y2:y+58*s})});
}
function shape(group,roughSvg,name,args,options){const n=roughSvg[name](...args,{seed:options.seed??7,roughness:1.1,bowing:.9,strokeWidth:2.1,fill:"none",fillStyle:"hachure",hachureGap:5,...options});group.appendChild(n);return n;}
function line(group,roughSvg,a,b,c,d,o){return shape(group,roughSvg,"line",[a,b,c,d],o);}
export function drawCharacter({group,roughSvg,document,character,x,y,scale=1,seed=7,ink="#27272a"}){
 if(!character||character.type!=="personnage")throw new TypeError("drawCharacter attend un personnage validé");
 const s=scale,g=characterGeometry(x,y,character.pose,s),base={seed,stroke:ink,fill:"none",strokeWidth:2.2};
 const skin={...base,fill:PALETTE.peau,fillStyle:"hachure",hachureGap:4},shirt={...base,fill:PALETTE.vetement,fillStyle:"hachure",hachureGap:5},pants={...base,fill:PALETTE.pantalon,fillStyle:"hachure"},hair={...base,fill:PALETTE.cheveux,fillStyle:"solid"};
 // Torse, pantalon et chaussures.
 shape(group,roughSvg,"polygon",[[[x-14*s,y-34*s],[x+14*s,y-34*s],[x+19*s,y+22*s],[x-19*s,y+22*s]]],shirt);
 shape(group,roughSvg,"polygon",[[[x-13*s,y+18*s],[x-2*s,y+18*s],[x-7*s,y+58*s],[x-20*s,y+58*s]]],pants);
 shape(group,roughSvg,"polygon",[[[x+2*s,y+18*s],[x+13*s,y+18*s],[x+20*s,y+58*s],[x+7*s,y+58*s]]],pants);
 line(group,roughSvg,x-20*s,y+58*s,x-5*s,y+58*s,{...base,strokeWidth:4});line(group,roughSvg,x+7*s,y+58*s,x+21*s,y+58*s,{...base,strokeWidth:4});
 line(group,roughSvg,x-9*s,y-29*s,x-9*s,y+15*s,{...base,stroke:PALETTE.ombre,strokeWidth:1.2});line(group,roughSvg,x+9*s,y-29*s,x+9*s,y+15*s,{...base,stroke:PALETTE.ombre,strokeWidth:1.2});
 // Cou, oreilles, visage.
 shape(group,roughSvg,"rectangle",[x-5*s,y-42*s,10*s,13*s],skin);
 shape(group,roughSvg,"ellipse",[x-20*s,y-76*s,8*s,12*s],skin);shape(group,roughSvg,"ellipse",[x+12*s,y-76*s,8*s,12*s],skin);
 shape(group,roughSvg,"ellipse",[x-17*s,y-91*s,34*s,39*s],skin);
 // Chevelure et mèches.
 shape(group,roughSvg,"ellipse",[x-18*s,y-99*s,36*s,25*s],hair);
 shape(group,roughSvg,"polygon",[[[x-18*s,y-85*s],[x-12*s,y-100*s],[x-3*s,y-103*s],[x+5*s,y-98*s],[x+14*s,y-102*s],[x+19*s,y-86*s],[x+11*s,y-82*s],[x+4*s,y-89*s],[x-3*s,y-82*s],[x-11*s,y-88*s]]],hair);
 for(let i=0;i<4;i++)line(group,roughSvg,x+(-10+i*6)*s,y-96*s,x+(-8+i*6)*s,y-91*s,{...base,stroke:"#49352c",strokeWidth:1});
 // Yeux, sourcils, nez et bouche.
 line(group,roughSvg,x-11*s,y-77*s,x-4*s,y-78*s,base);line(group,roughSvg,x+4*s,y-78*s,x+11*s,y-77*s,base);
 shape(group,roughSvg,"ellipse",[x-9*s,y-73*s,3*s,4*s],{...base,fill:ink,fillStyle:"solid"});shape(group,roughSvg,"ellipse",[x+6*s,y-73*s,3*s,4*s],{...base,fill:ink,fillStyle:"solid"});
 line(group,roughSvg,x,y-69*s,x-2*s,y-63*s,{...base,strokeWidth:1.2});
 if(character.pose==="contente")shape(group,roughSvg,"arc",[x,y-61*s,10*s,7*s,.15,Math.PI-.15],{...base,strokeWidth:1.5});
 else if(character.pose==="inquiète")shape(group,roughSvg,"arc",[x,y-54*s,9*s,6*s,Math.PI,Math.PI*2],{...base,strokeWidth:1.5});
 else line(group,roughSvg,x-4*s,y-57*s,x+4*s,y-57*s,{...base,strokeWidth:1.4});
 // Bras, mains et doigts.
 for(const a of [g.leftArm,g.rightArm]){line(group,roughSvg,a.x1,a.y1,a.x2,a.y2,{...base,strokeWidth:5});shape(group,roughSvg,"ellipse",[a.x2-4*s,a.y2-4*s,8*s,9*s],skin);for(let f=0;f<3;f++)line(group,roughSvg,a.x2+(f-1)*2*s,a.y2+3*s,a.x2+(f-1)*3*s,a.y2+7*s,{...base,strokeWidth:1});}
 // Détails de tenue professionnelle.
 const outfit=OUTFIT_MARKS[character.tenue];
 if(outfit==="casque"){shape(group,roughSvg,"arc",[x,y-91*s,39*s,25*s,Math.PI,Math.PI*2],{...base,fill:"#facc15",fillStyle:"hachure"});line(group,roughSvg,x-21*s,y-89*s,x+21*s,y-89*s,base);}
 if(outfit==="col"||outfit==="cravate"||outfit==="insigne"){shape(group,roughSvg,"polygon",[[[x-9*s,y-32*s],[x,y-21*s],[x+9*s,y-32*s]]],{...base,fill:PALETTE.blanc,fillStyle:"solid"});if(outfit==="cravate")shape(group,roughSvg,"polygon",[[[x-3*s,y-26*s],[x+3*s,y-26*s],[x+5*s,y-5*s],[x,y+2*s],[x-5*s,y-5*s]]],{...base,fill:"#dc2626",fillStyle:"hachure"});if(outfit==="insigne")shape(group,roughSvg,"ellipse",[x+7*s,y-18*s,6*s,7*s],{...base,fill:"#facc15",fillStyle:"solid"});}
 if(outfit==="tablier")shape(group,roughSvg,"polygon",[[[x-12*s,y-25*s],[x+12*s,y-25*s],[x+17*s,y+17*s],[x-17*s,y+17*s]]],{...base,fill:"#f5f5f4",fillStyle:"hachure"});
 if(outfit==="bandes"){line(group,roughSvg,x-12*s,y-14*s,x+12*s,y-5*s,{...base,stroke:"#facc15",strokeWidth:4});line(group,roughSvg,x-12*s,y+3*s,x+12*s,y+12*s,{...base,stroke:"#facc15",strokeWidth:4});}
 if(outfit==="masque")shape(group,roughSvg,"rectangle",[x-14*s,y-69*s,28*s,15*s],{...base,fill:"#cbd5e1",fillStyle:"hachure"});
 if(character.etiquette){const t=document.createElementNS("http://www.w3.org/2000/svg","text");t.setAttribute("x",String(x));t.setAttribute("y",String(y+76*s));t.setAttribute("text-anchor","middle");t.setAttribute("font-size",String(13*s));t.setAttribute("fill",ink);t.textContent=character.etiquette;group.appendChild(t);}
 return {group,geometry:g,head:g.head};
}
