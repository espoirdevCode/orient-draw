import { existsSync, readFileSync } from "node:fs";
import { ARCHETYPES } from "../src/archetypes/index.js";
import { createFundamentalRegistry } from "../src/objects/index.js";

const errors = [];
const ids = Object.keys(ARCHETYPES);
if (ids.length !== 18) errors.push(`18 archétypes attendus, ${ids.length} trouvés`);
for (const archetype of Object.values(ARCHETYPES)) {
  const count = Object.keys(archetype.animations).length;
  if (count !== 4) errors.push(`${archetype.id} : 4 animations attendues, ${count} trouvées`);
}

const registry = createFundamentalRegistry();
const manifestPath = new URL("../src/objects/manifeste.json", import.meta.url);
if (!existsSync(manifestPath)) {
  errors.push("manifeste.json absent : lancer npm run catalogue");
} else {
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  if (JSON.stringify(manifest) !== JSON.stringify(registry.manifeste())) {
    errors.push("manifeste.json obsolète : lancer npm run catalogue");
  }
}
for (const path of ["../docs/CATALOGUE.md", "../docs/FICHE-PIOCHE.md"]) {
  if (!existsSync(new URL(path, import.meta.url))) errors.push(`${path} absent : lancer npm run catalogue`);
}

if (errors.length) {
  for (const error of errors) console.error(`ERREUR: ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Contrat valide : 18 archétypes × 4 capacités · ${registry.size} objets · manifeste synchronisé.`);
}
