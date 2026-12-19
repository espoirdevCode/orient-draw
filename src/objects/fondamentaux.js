const shared = {
  cat: "informatique",
  aliases: [],
  mots: ["bases de l'informatique", "ordinateur", "apprentissage"],
  quand: "Illustrer une notion informatique dans une scène pédagogique.",
  "jamais-quand": "Ne pas remplacer un schéma technique détaillé ou une photographie réaliste.",
  ancre: "center",
  etats: ["normal"],
  defaut: "normal",
  box: { normal: [120, 100] }
};

function line(p, x1, y1, x2, y2) {
  p.O("line", p.x + x1*p.s, p.y + y1*p.s, p.x + x2*p.s, p.y + y2*p.s);
}
function rect(p, x, y, w, h) {
  p.O("rectangle", p.x + x*p.s, p.y + y*p.s, w*p.s, h*p.s);
}
function label(p, value, x, y, size=12) {
  p.T(value, p.x + x*p.s, p.y + y*p.s, { "font-size": size*p.s, "text-anchor": "middle", "font-family": "sans-serif" });
}

export const FUNDAMENTAL_OBJECTS = Object.freeze([
  ["ordinateur-de-bureau", {
    ...shared,
    titre: "Ordinateur de bureau",
    aliases: ["ordinateur fixe", "ordinateur", "poste informatique"],
    archetype: "machine",
    mots: ["unité centrale", "moniteur", "poste de travail"],
    quand: "Montrer un poste informatique fixe avec écran et unité centrale.",
    "jamais-quand": "Ne pas utiliser pour un ordinateur portable ou une tablette.",
    etats: ["allumé", "éteint"],
    defaut: "allumé",
    box: { allumé: [220, 190], éteint: [220, 190] },
    draw(group, p, etat) {
      rect(p, -92, -82, 148, 104);
      rect(p, -84, -74, 132, 88);
      line(p, -18, 22, -18, 43);
      line(p, -45, 44, 10, 44);
      rect(p, 66, -34, 42, 92);
      line(p, 73, -22, 101, -22);
      p.E(p.x + 87*p.s, p.y + 2*p.s, 8*p.s, 8*p.s);
      if (etat === "allumé") {
        line(p, -70, -48, 32, -48);
        line(p, -70, -30, 14, -30);
        line(p, -70, -12, 23, -12);
        label(p, "ÉCRAN", -18, 10, 9);
      } else {
        label(p, "ÉTEINT", -18, -22, 12);
      }
      label(p, "UNITÉ CENTRALE", 87, 72, 8);
    }
  }],
  ["clavier", {
    ...shared,
    titre: "Clavier",
    aliases: ["keyboard", "clavier informatique"],
    archetype: "saisie",
    box: { normal: [150, 58] },
    draw(group, p) {
      rect(p, -72, -22, 144, 44);
      for (let row=0; row<3; row++) {
        for (let col=0; col<10; col++) {
          rect(p, -64 + col*13, -15 + row*10, 9, 6);
        }
      }
      line(p, -35, 15, 35, 15);
      label(p, "CLAVIER", 0, 38, 10);
    }
  }],
  ["souris-informatique", {
    ...shared,
    titre: "Souris",
    aliases: ["mouse", "souris d'ordinateur"],
    archetype: "périphérique",
    box: { normal: [56, 78] },
    draw(group, p) {
      p.E(p.x, p.y, 42*p.s, 62*p.s);
      line(p, p.x, p.y-30*p.s, p.x, p.y-5*p.s);
      p.E(p.x, p.y-17*p.s, 3*p.s, 3*p.s);
      label(p, "SOURIS", 0, 52, 9);
    }
  }],
  ["document-papier", {
    ...shared,
    cat: "documents",
    titre: "Document papier",
    aliases: ["feuille", "papier", "fiche"],
    archetype: "document",
    mots: ["texte", "écriture", "feuille"],
    box: { normal: [100, 126] },
    draw(group, p) {
      rect(p, -42, -55, 84, 110);
      line(p, -27, -34, 25, -34);
      line(p, -27, -18, 25, -18);
      line(p, -27, -2, 25, -2);
      line(p, -27, 14, 17, 14);
      line(p, -27, 30, 4, 30);
      label(p, "DOCUMENT", 0, 73, 9);
    }
  }],
  ["dossier", {
    ...shared,
    cat: "informatique",
    titre: "Dossier",
    aliases: ["répertoire", "folder", "répertoire informatique"],
    archetype: "conteneur",
    mots: ["fichier", "rangement", "organisation"],
    box: { normal: [116, 94] },
    draw(group, p) {
      p.O("line", p.x-54*p.s, p.y-22*p.s, p.x-12*p.s, p.y-22*p.s);
      p.O("line", p.x-12*p.s, p.y-22*p.s, p.x-2*p.s, p.y-10*p.s);
      rect(p, -54, -12, 108, 60);
      line(p, -42, 4, 42, 4);
      line(p, -42, 20, 25, 20);
      label(p, "DOSSIER", 0, 66, 10);
    }
  }],
  ["bureau", {
    ...shared,
    cat: "mobilier",
    titre: "Bureau de travail",
    aliases: ["table de travail", "plan de travail"],
    archetype: "structure",
    box: { normal: [330, 100] },
    draw(group, p) {
      line(p, -155, -22, 155, -22);
      line(p, -155, -22, -145, -10);
      line(p, -145, -10, 145, -10);
      line(p, 155, -22, 145, -10);
      line(p, -125, -10, -125, 48);
      line(p, 125, -10, 125, 48);
      label(p, "PLAN DE TRAVAIL", 0, 22, 9);
    }
  }]
]);
