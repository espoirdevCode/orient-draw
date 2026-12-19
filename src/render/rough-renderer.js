import { drawCharacter } from "./character.js";
import { adaptOperations } from "../adapters/operations.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const DEFAULTS = Object.freeze({width:960,height:540,ink:"#f8fafc",accent:"#fde047",seed:4242,roughness:1,bowing:0.8,strokeWidth:2,fillStyle:"hachure",hachureAngle:-36,hachureGap:7,fillWeight:0.85,animationSpeed:1});

function svgElement(document, name, attrs = {}) {
  const node=document.createElementNS(SVG_NS,name);
  for(const [key,value] of Object.entries(attrs)) node.setAttribute(key,String(value));
  return node;
}

function roughNode(group, roughSvg, method, args, options) {
  const node=roughSvg[method](...args,{seed:options.seed,roughness:options.roughness??1,bowing:options.bowing??0.8,strokeWidth:options.strokeWidth??2,fill:"none",fillStyle:options.fillStyle??"hachure",hachureAngle:options.hachureAngle??-36,hachureGap:options.hachureGap??7,fillWeight:options.fillWeight??0.85,...options});
  group.appendChild(node);
  return node;
}

function reveal(group, gsap, duration, sequence = 0, settings = {}) {
  const paths=[...group.querySelectorAll("path")];
  const texts=[...group.querySelectorAll("text")];
  if(!gsap) return null;
  const reduced=Boolean(group.ownerDocument.defaultView?.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
  const speed=Math.max(0.1,Number(settings.animationSpeed)||1);
  const stagger=reduced?0.006:0.018;
  const pathDuration=item=>reduced?0.14:Math.min(0.34,Math.max(0.09,(item.length/650)/speed));
  const measured=paths.map((node,index)=>{
    let length=0;
    try{length=node.getTotalLength();}catch{}
    return {node,index,length};
  }).filter(item=>Number.isFinite(item.length)&&item.length>0);
  const start=item=>Math.min(4.2,item.index*stagger);
  const lastEnd=measured.reduce((end,item)=>Math.max(end,start(item)+pathDuration(item)),0);
  const textStart=Math.max(0.12,lastEnd*0.58);
  const textDuration=reduced?0.12:0.24/speed;
  const timeline=gsap.timeline({delay:sequence*(reduced?0.04:0.28)});
  measured.forEach(item=>{
    item.node.style.strokeDasharray=`${item.length} ${item.length}`;
    item.node.style.strokeDashoffset=String(item.length);
    timeline.to(item.node,{strokeDashoffset:0,duration:pathDuration(item),ease:"none"},start(item));
  });
  texts.forEach((node,index)=>{
    node.style.opacity="0";
    timeline.to(node,{opacity:1,duration:textDuration,ease:"none"},textStart+index*0.035);
  });
  if(!measured.length&&!texts.length) return null;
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
  const activeTimelines=new Set();
  let batchRendering=false;

  function clear(){
    for(const timeline of activeTimelines) timeline.kill?.();
    activeTimelines.clear();
    while(svg.firstChild) svg.removeChild(svg.firstChild);
    drawn.clear();
    batchRendering=false;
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
    const name=operation.options?.nom??operation.id;
    if(drawn.has(name)) throw new Error(`Nom d'objet déjà dessiné : ${name}`);
    const group=svgElement(svg.ownerDocument,"g",{"data-draw-id":operation.id,"data-draw-name":name});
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
        O:(method,...args)=>{const style=args.length&&args[args.length-1]&&typeof args[args.length-1]==="object"&&!Array.isArray(args[args.length-1])?args.pop():{};return roughNode(group,roughSvg,method,args,{seed,stroke:options.ink,...style});},
        T:(value,x,y,style={})=>{
          const node=svgElement(svg.ownerDocument,"text",{x,y,fill:options.ink,"font-size":style.size??14,...style});
          node.textContent=String(value);group.appendChild(node);return node;
        },
        E:(x,y,w,h,style={})=>roughNode(group,roughSvg,"ellipse",[x,y,w,h],{seed,stroke:options.ink,...style})
      };
      if(typeof definition.draw!=="function") throw new Error(`Dessin sans fonction draw : ${operation.id}`);
      definition.draw(group,p,state);
    }
    drawn.set(name,{group,operation,definition,state,box,scale});
    if(!batchRendering) reveal(group,gsap,operation.options?.dureeTracé??1.1,0,options);
    return group;
  }

  function renderExpanded(expanded){
    if(!expanded||expanded.op!=="gb-expanded"||!Array.isArray(expanded.operations)) throw new TypeError("Composition développée invalide");
    clear();
    const anchors=new Map();
    try {
      const plan=adaptOperations(expanded.operations);
      const animations=[];
      batchRendering=true;
      for(const operation of plan.operations){
        if(operation.op==="dw"){
          drawOperation(operation);
          anchors.set(operation.options?.nom??operation.id,{x:operation.x,y:operation.y});
        }else if(operation.op==="da"){
          animations.push(operation);
        }
      }
      const composition={...expanded,composition:{
        ...(expanded.composition??{}),
        relations:[...(expanded.composition?.relations??[]),...plan.relations]
      }};
      drawConnectorLayer(svg,roughSvg,composition,anchors,options);
      if(composition.composition?.titre){
        const title=svgElement(svg.ownerDocument,"text",{x:options.width/2,y:32,"text-anchor":"middle","font-size":20,fill:options.ink,"font-family":"sans-serif"});
        title.textContent=composition.composition.titre;
        svg.appendChild(title);
      }
      batchRendering=false;
      const drawingTimeline=reveal(svg,gsap,1.1,0,options);
      const runAnimations=()=>animations.forEach(operation=>animate(operation.name,operation.animation,operation.options??{}));
      if(drawingTimeline){
        activeTimelines.add(drawingTimeline);
        drawingTimeline.eventCallback?.("onComplete",()=>activeTimelines.delete(drawingTimeline));
        drawingTimeline.call(runAnimations);
      }else{
        runAnimations();
      }
    } catch(error) {
      clear();
      throw error;
    } finally {
      batchRendering=false;
    }
    return {svg,drawn:new Map(drawn)};
  }

  function animate(name, animation, params = {}){
    const entry=drawn.get(name);
    if(!entry) throw new Error(`Objet non dessiné : ${name}`);
    if(!/^animate-[1-4]$/.test(animation)) throw new Error("Animation inconnue");
    const timeline=gsap?.timeline();
    if(!timeline) return null;
    if(animation==="animate-1"||animation==="animate-2"){
      timeline.fromTo(entry.group,{opacity:0.35},{opacity:1,duration:0.45,yoyo:true,repeat:animation==="animate-2"?1:0});
    }else if(animation==="animate-3"){
      timeline.to(entry.group,{x:"+=5",duration:0.08,repeat:5,yoyo:true});
    }else{
      timeline.to(entry.group,{opacity:0.35,duration:0.25}).to(entry.group,{opacity:1,duration:0.25});
    }
    if(params.loop===true) timeline.repeat(-1);
    activeTimelines.add(timeline);
    timeline.eventCallback?.("onComplete",()=>activeTimelines.delete(timeline));
    return timeline;
  }

  return Object.freeze({clear,drawOperation,renderExpanded,animate,get drawn(){return new Map(drawn);}});
}
