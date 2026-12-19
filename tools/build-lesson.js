#!/usr/bin/env node
/* Assemble une leçon à partir de fichiers-scènes (évite de produire un énorme fichier d'un coup, donc les troncatures).
   Usage : node tools/build-lesson.js 3
   Lit lessons/_src/L03/meta.js  →  ({t:"Titre de la leçon"})
        lessons/_src/L03/S01.js, S02.js, …  →  chacun contient UNE scène : ({id:"…",t:"…",b:[…],c:{…}})
   Écrit lessons/L03.js. Lancer ensuite : node tools/validate-lesson.js 3 */
const fs=require("fs"),path=require("path"),n=+process.argv[2];if(!n){console.log("Usage : node tools/build-lesson.js <n° de leçon>");process.exit(1)}
const p2=String(n).padStart(2,"0"),d=path.join(__dirname,"..","lessons","_src","L"+p2),ev=f=>new Function("return ("+fs.readFileSync(path.join(d,f),"utf8").trim().replace(/;\s*$/,"")+")")();
const meta=ev("meta.js"),s=fs.readdirSync(d).filter(f=>/^S\d+\.js$/.test(f)).sort().map(ev),out=path.join(__dirname,"..","lessons","L"+p2+".js");
fs.writeFileSync(out,"(window.LESSONS=window.LESSONS||[]).push("+JSON.stringify({n,t:meta.t,s},null,1)+");\n");console.log("écrit",out,":",s.length,"scène(s)");
