import { drawCharacter } from "./character.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const DEFAULTS = Object.freeze({ width:960, height:540, ink:"#27272a", accent:"#2563eb", seed:17 });

function svgElement(document, name, attrs = {}) {
  const node=document.createElementNS(SVG_NS,name);
  for(const [key,value] of Object.entries(attrs)) node.setAttribute(key,String(value));
  return node;
}

function roughNode(group, roughSvg, method, args, options) {
  const node=roughSvg[method](...args,{seed:options.seed,roughness:1.05,strokeWidth:2.2,fill:"none",...options});
  group.appendChild(node);
  return node;
}

function reveal(group, gsap, duration) {
  const paths=[...group.querySelectorAll("path")];
  if(!gsap || paths.length===0) return null;
  const timeline=gsap.timeline();
  for(const path of paths){
    let length=0;
    try{length=path.getTotalLength();}catch{continue;}
    if(!Number.isFinite(length)||length<=0) continue;
    path.style.strokeDasharray=`${length} ${length}`;
    path.style.strokeDashoffset=String(length);
    timeline.to(path,{strokeDashoffset:0,duration:Math.max(0.12,duration/Math.max(paths.length,1)),ease:"none"},0);
  }
  return timeline;
}

function arrow(roughSvg, group, from, to, options) {
  roughNode(group,roughSvg,"line",[from.x,from.y,to.x,to.y],options);
  const angle=Math.atan2(to.y-from.y,to.x-from.x);
  const size=10;
  for(const offset of [-0.55,0.55]){
    const a=angle+Math.PI+offset;
    roughNode(group,roughSvg,"line",[to.x,to.y,to.x+Math.cos(a)*size,to.y+Math.sin(a)*size],options);
  }
}

function drawConnectorLayer(svg, roughSvg, expanded, anchors, options) {
  const layer=svgElement(svg.ownerDocument,"g",{"data-layer":"connectors"});
  svg.insertBefore(layer,svg.firstChild);
  const config={...options,stroke:options.accent};
  const relations=expanded.composition?.relations??[];
  for(const relation of relations){
    const from=anchors.get(relation.source);
    const to=anchors.get(relation.cible);
    if(from&&to) arrow(roughSvg,layer,from,to,config);
  }
  if(relations.length===0){
    const id=expanded.id;
    const points=[...anchors.values()];
    if(["processus-en-trois-temps","processus-en-étapes-numérotées","frise-chronologique","schéma-de-circuit"].includes(id)){
      for(let i=0;i<points.length-1;i++) arrow(roughSvg,layer,points[i],points[i+1],config);
    }else if(id==="cycle-fermé"){
      for(let i=0;i<points.length;i++) arrow(roughSvg,layer,points[i],points[(i+1)%points.length],config);
    }else if(id==="organigramme-simple"){
      for(let i=1;i<points.length;i++) arrow(roughSvg,layer,points[0],points[i],config);
    }
  }
  return layer;
}

function drawSpeechBubble(group, roughSvg, document, text, x, y, options) {
  const width=Math.min(210,Math.max(90,text.length*7+28));
  const height=42;
  roughNode(group,roughSvg,"rectangle",[x-width/2,y-height-22,width,height],{...options,stroke:options.accent});
  const label=svgElement(document,"text",{x,y:y-height/2-22,"text-anchor":"middle","font-size":14,fill:options.ink});
  label.textContent=text;
  group.appendChild(label);
}

export function createRoughRenderer({ svg, registry, rough, gsap = null, ...settings }) {
  if(!svg || svg.namespaceURI!==SVG_NS) throw new TypeError("Un élément SVG est requis");
  if(!registry || typeof registry.get!=="function") throw new TypeError("Le registre ORIENT Draw est requis");
  if(!rough || typeof rough.svg!=="function") throw new TypeError("Rough.js doit être fourni au renderer");
  const options={...DEFAULTS,...settings};
  const roughSvg=rough.svg(svg);
  const drawn=new Map();

  function clear(){
    while(svg.firstChild) svg.removeChild(svg.firstChild);
    drawn.clear();
  }

  function drawOperation(operation){
    if(operation.op!=="dw") throw new Error(`Opération non prise en charge : ${operation.op}`);
    const isCharacter=Boolean(operation.options?.personnage);
    const definition=isCharacter ? null : registry.get(operation.id);
    if(!isCharacter&&!definition) throw new Error(`Dessin inconnu : ${operation.id}`);
    const state=operation.options?.etat??definition?.defaut??"debout";
    if(definition&&!definition.etats.includes(state)) throw new Error(`État inconnu pour ${operation.id} : ${state}`);
    const box=definition?.box[state]??[150,150];
    const scale=operation.options?.s??1;
    if(!Number.isFinite(scale)||scale<=0) throw new Error("Échelle de dessin invalide");
    const group=svgElement(svg.ownerDocument,"g",{"data-draw-id":operation.id,"data-draw-name":operation.options?.nom??operation.id});
    svg.appendChild(group);
    const seed=operation.options?.seed??options.seed;
    if(operation.options?.personnage){
      const person=operation.options.personnage;
      drawCharacter({group,roughSvg,document:svg.ownerDocument,character:person,x:operation.x,y:operation.y,scale,seed,ink:options.ink});
      if(person.cible.type==="bulle"&&person.cible.texte) drawSpeechBubble(group,roughSvg,svg.ownerDocument,person.cible.texte,operation.x+92*scale,operation.y-58*scale,options);
    }else{
      const p={
        x:operation.x,y:operation.y,s:scale,c:operation.options?.c??options.ink,
        seed,box,etat:state,options:operation.options??{},
        O:(method,...args)=>roughNode(group,roughSvg,method,args,{seed,stroke:options.ink}),
        T:(value,x,y,style={})=>{
          const node=svgElement(svg.ownerDocument,"text",{x,y,fill:options.ink,"font-size":style.size??14,...style});
          node.textContent=String(value);group.appendChild(node);return node;
        },
        E:(x,y,w,h,style={})=>roughNode(group,roughSvg,"ellipse",[x,y,w,h],{seed,stroke:options.ink,...style})
      };
      if(typeof definition.draw!=="function") throw new Error(`Dessin sans fonction draw : ${operation.id}`);
      definition.draw(group,p,state);
    }
    const name=operation.options?.nom??operation.id;
    if(drawn.has(name)) throw new Error(`Nom d'objet déjà dessiné : ${name}`);
    drawn.set(name,{group,operation,definition,state,box,scale});
    reveal(group,gsap,operation.options?.dureeTracé??1.1);
    return group;
  }

  function renderExpanded(expanded){
    if(!expanded||expanded.op!=="gb-expanded"||!Array.isArray(expanded.operations)) throw new TypeError("Composition développée invalide");
    clear();
    const anchors=new Map();
    for(const operation of expanded.operations){
      drawOperation(operation);
      anchors.set(operation.options?.nom??operation.id,{x:operation.x,y:operation.y});
    }
    drawConnectorLayer(svg,roughSvg,expanded,anchors,options);
    if(expanded.composition?.titre){
      const title=svgElement(svg.ownerDocument,"text",{x:options.width/2,y:32,"text-anchor":"middle","font-size":20,fill:options.ink,"font-family":"sans-serif"});
      title.textContent=expanded.composition.titre;
      svg.appendChild(title);
    }
    return {svg,drawn:new Map(drawn)};
  }

  function animate(name, animation, params = {}){
    const entry=drawn.get(name);
    if(!entry) throw new Error(`Objet non dessiné : ${name}`);
    if(!/^animate-[1-4]$/.test(animation)) throw new Error("Animation inconnue");
    const timeline=gsap?.timeline();
    if(!timeline) return null;
    const paths=[...entry.group.querySelectorAll("path")];
    if(animation==="animate-1"||animation==="animate-2"){
      timeline.fromTo(entry.group,{opacity:0.35},{opacity:1,duration:0.45,yoyo:true,repeat:animation==="animate-2"?1:0});
    }else if(animation==="animate-3"){
      timeline.to(entry.group,{x:"+=5",duration:0.08,repeat:5,yoyo:true});
    }else{
      timeline.to(entry.group,{opacity:0.35,duration:0.25}).to(entry.group,{opacity:1,duration:0.25});
    }
    if(params.loop===true) timeline.repeat(-1);
    return timeline;
  }

  return Object.freeze({clear,drawOperation,renderExpanded,animate,get drawn(){return new Map(drawn);}});
}
