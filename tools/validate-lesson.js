#!/usr/bin/env node
/* Validateur ORIENT. Usage : node tools/validate-lesson.js [n° de leçon ...]   (sans argument : toutes les leçons écrites)
   Sortie : tableau par scène + ERREURS (bloquantes) + AVERTISSEMENTS. Code de sortie 1 s'il y a au moins une erreur. */
const fs=require("fs"),path=require("path"),root=path.join(__dirname,"..");global.window={};
const files=["config.js",...fs.readdirSync(path.join(root,"lessons")).filter(f=>/^L\d+\.js$/.test(f)).sort().map(f=>"lessons/"+f),"exam.js"];
const {LS,EX}=new Function("window",files.map(f=>fs.readFileSync(path.join(root,f),"utf8")).join("\n")+";return{LS:window.LESSONS,EX:EXAM}")(window);
const want=process.argv.slice(2).map(Number),errs=[],warns=[],E=(w,m)=>errs.push(w+" : "+m),W=(w,m)=>warns.push(w+" : "+m);
const MIN={t:3,b:5,o:4,a:5,ln:5,pc:3,ph:3,f:3,fo:3,fi:3,cl:3,ge:3,ms:2,kb:3,tw:3,mn:3,an:3,im:5,w:2,x:0},COL=/^(w|d|y|c|g|r|v|#[0-9a-f]{6})$/i;
const OBJ=new Set("b o pc ph f fo fi cl ge ms kb tw mn im".split(" ")),KEYS=new Set("A Z E R T Y U I O P Q S D F G H J K L M W X C V B N Retour Entrée Maj Ctrl Espace".split(" "));
function bb(a){const[k,...q]=a;switch(k){
case"t":{const ls=String(q[2]).split("\n"),z=q[4]||19;return[q[0]-Math.max(...ls.map(s=>s.length))*z*.25,q[1]-ls.length*z*.625,q[0]+Math.max(...ls.map(s=>s.length))*z*.25,q[1]+ls.length*z*.625]}
case"b":return[q[0],q[1],q[0]+q[2],q[1]+q[3]];case"o":return[q[0]-q[2]/2,q[1]-q[2]/2,q[0]+q[2]/2,q[1]+q[2]/2];
case"a":case"ln":return[Math.min(q[0],q[2]),Math.min(q[1],q[3]),Math.max(q[0],q[2]),Math.max(q[1],q[3])];
case"pc":return[q[0]-60,q[1]-45,q[0]+60,q[1]+52];case"ph":return[q[0]-24,q[1]-42,q[0]+24,q[1]+42];case"f":return[q[0]-28,q[1]-53,q[0]+28,q[1]+44];
case"fo":return[q[0]-42,q[1]-24,q[0]+42,q[1]+(q[3]?56:26)];case"fi":return[q[0]-26,q[1]-34,q[0]+26,q[1]+34];case"cl":return[q[0]-80,q[1]-52,q[0]+78,q[1]+32];
case"ge":return[q[0]-36,q[1]-36,q[0]+36,q[1]+36];case"ms":return[q[0]-34,q[1]-62,q[0]+34,q[1]+74];case"kb":return[q[0],q[1],q[0]+q[2],q[1]+4*q[2]/11.8];
case"tw":return[q[0]-34,q[1]-70,q[0]+34,q[1]+70];case"mn":return[q[0]-70,q[1]-50,q[0]+70,q[1]+62];case"im":return[q[0],q[1],q[0]+q[2],q[1]+q[3]+20];}return null}
const ar=b=>Math.max(0,b[2]-b[0])*Math.max(0,b[3]-b[1]),inter=(a,b)=>ar([Math.max(a[0],b[0]),Math.max(a[1],b[1]),Math.min(a[2],b[2]),Math.min(a[3],b[3])]),
inside=(a,b,t=6)=>a[0]>=b[0]-t&&a[1]>=b[1]-t&&a[2]<=b[2]+t&&a[3]<=b[3]+t;
function chk(c,w){if(!c){E(w,"pas d'activité (champ c)");return"-"}const T=c.t||(c.o?"qcm":c.i?"ordre":"?"),L=(s,n,m)=>String(s||"").length>n&&W(w,m+" trop long ("+String(s).length+" car., max "+n+")");
L(c.q,120,"énoncé");L(c.k,100,"explication k");(c.h||[]).forEach(h=>L(h,95,"indice"));
if(!c.q||!c.k||!Array.isArray(c.h)||c.h.length!==2)E(w,"q, k et h (2 indices) obligatoires");
if(T==="qcm"){if(!(c.o&&c.o.length>=2&&c.o.length<=4&&c.a>=0&&c.a<c.o.length))E(w,"qcm : 2 à 4 options et a valide");if(!c.f||c.f.length!==c.o.length||c.f[c.a]!==null)E(w,"qcm : f = un retour par option, null pour la bonne");c.o.forEach(o=>L(o,60,"option"))}
else if(T==="ordre"){if(!(c.i&&c.i.length>=3&&c.i.length<=5))E(w,"ordre : 3 à 5 éléments")}
else if(T==="slot"){const n=(c.items||[]).length,S=(c.slots||[]).length;if(S<2||S>4||n<3||n>6||!c.m||c.m.length!==n)E(w,"slot : 2-4 cases, 3-6 éléments, m de même longueur");else{const cnt=Array(S).fill(0);c.m.forEach(x=>cnt[x]++);if(cnt.some(x=>x>3))E(w,"slot : 3 éléments max par case");if(cnt.some(x=>x===0))W(w,"slot : une case est vide")}(c.items||[]).forEach(i=>String(i).length>18&&W(w,"slot : élément trop long « "+i+" » (max 18 car.)"))}
else if(T==="link"){const n=(c.L||[]).length;if(n<2||n>4||!c.R||c.R.length!==n||!c.m||[...c.m].sort().join()!==[...Array(n).keys()].join())E(w,"link : 2-4 paires, R de même longueur, m = permutation");[...(c.L||[]),...(c.R||[])].forEach(i=>String(i).length>30&&W(w,"link : libellé trop long « "+i+" » (max 30 car.)"))}
else if(T==="keys"){if(!c.keys||!c.keys.length||c.keys.some(k=>!KEYS.has(k)))E(w,"keys : touches autorisées = A-Z (clavier dessiné), Ctrl, Maj, Entrée, Retour, Espace")}
else E(w,"type d'activité inconnu « "+T+" » : le moteur planterait");return T}
const rows=[],seenIds=new Set(),allIds=new Set();LS.forEach(l=>(l.s||[]).forEach(s=>allIds.add(s.id)));
LS.filter(l=>l.s&&(!want.length||want.includes(l.n))).forEach(l=>{const types=[];
l.s.forEach((s,si)=>{const w=s.id||"L"+l.n+"-scène "+(si+1),ex=new RegExp("^[A-Z]+\\d+-L"+String(l.n).padStart(2,"0")+"-S"+String(si+1).padStart(2,"0")+"$");
if(!ex.test(s.id||""))E(w,"id attendu au format MODULE-Lnn-Snn dans l'ordre");if(seenIds.has(s.id))E(w,"id en double");seenIds.add(s.id);if(!s.t)E(w,"titre manquant");
const bs=s.b||[];let words=0,nops=0,hasW=0,board=[];
bs.forEach((b,bi)=>{const bw=w+" · beat "+(bi+1),txt=b.s||"",n=txt.split(/\s+/).filter(Boolean).length;words+=n;
if(n<12)W(bw,"narration très courte ("+n+" mots)");if(n>50)W(bw,"narration longue ("+n+" mots) : couper en deux beats");
if(/[0-9]/.test(txt))W(bw,"chiffres dans la narration : écrire les nombres en lettres (voix)");if(/[+=→%<>\/&]/.test(txt))W(bw,"symbole dans la narration : l'écrire en mots (voix)");
txt.split(/(?<=[.!?:;])\s+/).forEach(p=>p.split(/\s+/).length>28&&W(bw,"phrase de plus de 28 mots"));
const d=b.d||[];if(!d.length)E(bw,"aucun dessin");if(d.length>10)W(bw,d.length+" éléments dessinés : trop pour une seule narration");nops+=d.length;
d.forEach((a,k)=>{const[nm,...q]=a;if(!(nm in MIN)){E(bw,"opération inconnue « "+nm+" » : elle ne dessinerait rien");return}if(nm==="x"){if(k!==0)W(bw,"« x » doit être le premier élément du beat");board=[];return}
if(q.length<MIN[nm])E(bw,nm+" : arguments manquants");if(k===0&&bi>0&&board.length>6)W(bw,"beat sans « x » alors que le tableau est déjà chargé");
if(nm==="im"&&!(Array.isArray(q[5])&&q[5].length))E(bw,"im : dessin de secours obligatoire (6e argument)");if(nm==="w"){hasW++;if(String(q[1]).length>90)W(bw,"définition de mot nouveau trop longue (max 90 car.)");if(String(q[0]).length>38)W(bw,"mot nouveau trop long")}
const colr=nm==="b"?q[4]:nm==="o"?q[3]:nm==="t"?q[3]:null;if(colr&&!COL.test(colr))W(bw,"couleur inconnue « "+colr+" »");
const bx=bb(a);if(!bx)return;if(bx[0]<-2||bx[2]>962||bx[1]<-2)E(bw,nm+" sort du tableau (x 0-960)");if(bx[3]>500)E(bw,nm+" sort du tableau (y 0-500)");else if(bx[3]>448&&nm!=="a"&&nm!=="ln")W(bw,nm+" descend trop bas (y>448 : zone des sous-titres)");
if(nm==="b"&&q[5]){const mx=Math.max(...String(q[5]).split("\n").map(s=>s.length))*10;if(mx>q[2]-6)W(bw,"texte plus large que sa boîte « "+String(q[5]).split("\n")[0]+" »")}
if(nm!=="a"&&nm!=="ln"){board.forEach(p=>{if(p.nm==="a"||p.nm==="ln")return;const I=inter(bx,p.bx),m=Math.min(ar(bx),ar(p.bx));if(!I||!m)return;
if(nm==="t"||p.nm==="t"){const tx=nm==="t"?bx:p.bx,ob=nm==="t"?p.bx:bx;if(!(OBJ.has(nm==="t"?p.nm:nm)||(nm==="t"&&p.nm==="t")))return;const cx=(tx[0]+tx[2])/2,cy=(tx[1]+tx[3])/2;if(nm==="t"&&p.nm==="t"){if(I>.2*m)W(bw,"deux textes se chevauchent")}else if(!(cx>ob[0]&&cx<ob[2]&&cy>ob[1]&&cy<ob[3])&&I>.1*ar(tx))W(bw,"un texte chevauche un objet")}
else if(OBJ.has(nm)&&OBJ.has(p.nm)&&I>.12*m&&!inside(bx,p.bx)&&!inside(p.bx,bx))W(bw,nm+" et "+p.nm+" se chevauchent")});board.push({nm,bx})}
});
if(d.some(a=>a[0]==="w")){board.forEach(p=>{if(p.nm!=="a"&&p.nm!=="ln"&&p.bx[3]>366)W(bw,"un élément ("+p.nm+") empiète sur la zone du mot nouveau (y 372-438)")})}});
if(bs.length<3||words<80)E(w,"scène trop mince : "+bs.length+" beats, "+words+" mots (minimum 4 beats et 80 mots)");else if(bs.length<5||words<140)W(w,"scène sous le standard : "+bs.length+" beats, "+words+" mots (cible 5-8 beats, 140-260 mots)");
if(!hasW)W(w,"aucun mot nouveau défini (op « w »)");const T=chk(s.c,w);types.push(T);rows.push([s.id,bs.length,words,nops,T])});
if(new Set(types).size<3)W("Leçon "+l.n,"moins de 3 types d'activités différents");for(let i=2;i<types.length;i++)if(types[i]===types[i-1]&&types[i]===types[i-2])W("Leçon "+l.n,"3 activités de suite du même type ("+types[i]+")");
const Q=EX.filter(q=>(q.ref||"").includes("-L"+String(l.n).padStart(2,"0")+"-"));if(Q.length<l.s.length)W("Leçon "+l.n,"mini-examen : "+Q.length+" questions pour "+l.s.length+" scènes (minimum 1 par scène)");
l.s.forEach(s=>Q.some(q=>q.ref===s.id)||W(s.id,"aucune question de mini-examen ne la couvre"))});
EX.forEach((q,i)=>{const w="exam #"+(i+1);if(!allIds.has(q.ref))E(w,"ref inconnue « "+q.ref+" »");if(!q.q||!q.k||!q.o||q.o.length<2||q.o.length>4||!(q.a>=0&&q.a<q.o.length))E(w,"q, o (2-4), a et k obligatoires");else if(new Set(q.o).size!==q.o.length)E(w,"options en double")});
console.log("scène".padEnd(16),"beats mots ops activité");rows.forEach(r=>console.log(String(r[0]).padEnd(16),String(r[1]).padStart(5),String(r[2]).padStart(4),String(r[3]).padStart(3),r[4]));
console.log("\n"+errs.length+" ERREUR(S), "+warns.length+" AVERTISSEMENT(S)");errs.forEach(x=>console.log("ERREUR  "+x));warns.forEach(x=>console.log("AVERT.  "+x));process.exit(errs.length?1:0);
