const POSE_ARMS = Object.freeze({
  debout: [[-24, 6], [24, 6]],
  assise: [[-24, 8], [24, 8]],
  "lève-la-main": [[-24, 6], [28, -42]],
  pointe: [[-24, 6], [48, -8]],
  "porte-un-objet": [[-20, -4], [20, -4]],
  parle: [[-24, 6], [28, -10]],
  réfléchit: [[-24, 6], [18, -30]],
  inquiète: [[-28, 12], [28, 12]],
  contente: [[-24, 0], [24, 0]]
});

const OUTFIT_MARKS = Object.freeze({
  civil: null,
  "blouse-blanche": "col",
  "casque-de-chantier": "casque",
  uniforme: "insigne",
  tablier: "tablier",
  costume: "cravate",
  "gilet-de-sécurité": "bandes",
  "tenue-de-soudeur": "masque"
});

export function characterGeometry(x, y, pose = "debout", scale = 1) {
  const arms = POSE_ARMS[pose];
  if (!arms) throw new Error(`Pose de personnage inconnue : ${pose}`);
  const s = scale;
  return Object.freeze({
    head: Object.freeze({ x, y: y - 58*s, radius: 17*s }),
    neck: Object.freeze({ x1:x, y1:y-41*s, x2:x, y2:y-34*s }),
    body: Object.freeze({ x1:x, y1:y-34*s, x2:x, y2:y+24*s }),
    leftArm: Object.freeze({ x1:x, y1:y-25*s, x2:x+arms[0][0]*s, y2:y+arms[0][1]*s }),
    rightArm: Object.freeze({ x1:x, y1:y-25*s, x2:x+arms[1][0]*s, y2:y+arms[1][1]*s }),
    leftLeg: Object.freeze({ x1:x, y1:y+24*s, x2:x-17*s, y2:y+58*s }),
    rightLeg: Object.freeze({ x1:x, y1:y+24*s, x2:x+17*s, y2:y+58*s })
  });
}

function appendRough(group, roughSvg, shape, args, options) {
  const node = roughSvg[shape](...args, { seed: options.seed ?? 7, roughness: 1.05, strokeWidth: 2.2, ...options });
  group.appendChild(node);
  return node;
}

function appendLine(group, roughSvg, segment, options = {}) {
  return appendRough(group, roughSvg, "line", [segment.x1,segment.y1,segment.x2,segment.y2], options);
}

export function drawCharacter({ group, roughSvg, document, character, x, y, scale = 1, seed = 7, ink = "#27272a" }) {
  if (!character || character.type !== "personnage") throw new TypeError("drawCharacter attend un personnage validé");
  const geometry = characterGeometry(x, y, character.pose, scale);
  const common = { seed, stroke: ink, fill: "none", strokeWidth: 2.2 };
  const head = appendRough(group, roughSvg, "circle", [geometry.head.x,geometry.head.y,geometry.head.radius*2], common);
  appendLine(group, roughSvg, geometry.neck, common);
  appendRough(group, roughSvg, "polygon", [[x-14*scale,y-32*scale],[x+14*scale,y-32*scale],[x+12*scale,y+22*scale],[x-12*scale,y+22*scale]], common);
  appendLine(group, roughSvg, geometry.leftArm, common);
  appendLine(group, roughSvg, geometry.rightArm, common);
  appendLine(group, roughSvg, geometry.leftLeg, common);
  appendLine(group, roughSvg, geometry.rightLeg, common);
  for (const arm of [geometry.leftArm, geometry.rightArm]) {
    appendRough(group, roughSvg, "circle", [arm.x2,arm.y2,6*scale], common);
  }
  for (const leg of [geometry.leftLeg, geometry.rightLeg]) {
    appendRough(group, roughSvg, "line", [leg.x2,leg.y2,leg.x2+9*scale,leg.y2], common);
  }
  appendRough(group, roughSvg, "circle", [x-6*scale,geometry.head.y-3*scale,3*scale], common);
  appendRough(group, roughSvg, "circle", [x+6*scale,geometry.head.y-3*scale,3*scale], common);
  appendRough(group, roughSvg, "line", [x-5*scale,geometry.head.y+7*scale,x+5*scale,geometry.head.y+7*scale], common);

  const outfit = OUTFIT_MARKS[character.tenue];
  if (outfit === "casque") {
    appendRough(group, roughSvg, "arc", [x,geometry.head.y-2*scale,25*scale,20*scale,Math.PI,Math.PI*2], common);
    appendRough(group, roughSvg, "line", [x-15*scale,geometry.head.y-1*scale,x+15*scale,geometry.head.y-1*scale], common);
  } else if (outfit === "tablier" || outfit === "col" || outfit === "cravate" || outfit === "insigne") {
    appendRough(group, roughSvg, "polygon", [[x-10*scale,y-30*scale],[x+10*scale,y-30*scale],[x+15*scale,y+12*scale],[x-15*scale,y+12*scale]], common);
    if (outfit === "cravate") appendRough(group, roughSvg, "line", [x,y-27*scale,x,y+5*scale], common);
    if (outfit === "insigne") appendRough(group, roughSvg, "circle", [x+8*scale,y-15*scale,3*scale], common);
  } else if (outfit === "bandes") {
    appendRough(group, roughSvg, "line", [x-11*scale,y-12*scale,x+11*scale,y-2*scale], common);
    appendRough(group, roughSvg, "line", [x-11*scale,y+3*scale,x+11*scale,y+13*scale], common);
  } else if (outfit === "masque") {
    appendRough(group, roughSvg, "rectangle", [x-15*scale,geometry.head.y-8*scale,30*scale,17*scale], common);
  } else if (outfit === "col") {
    appendRough(group, roughSvg, "line", [x-7*scale,y-30*scale,x,y-20*scale], common);
    appendRough(group, roughSvg, "line", [x+7*scale,y-30*scale,x,y-20*scale], common);
  }

  const label = character.etiquette;
  if (label) {
    const text = document.createElementNS("http://www.w3.org/2000/svg","text");
    text.setAttribute("x",String(x));
    text.setAttribute("y",String(y+76*scale));
    text.setAttribute("text-anchor","middle");
    text.setAttribute("font-size",String(13*scale));
    text.setAttribute("fill",ink);
    text.textContent=label;
    group.appendChild(text);
  }
  return { group, geometry, head };
}
