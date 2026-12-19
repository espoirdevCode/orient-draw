import { ARCHETYPES } from "../src/archetypes/index.js";

const errors = [];
const ids = Object.keys(ARCHETYPES);
if (ids.length !== 18) errors.push(`18 archétypes attendus, ${ids.length} trouvés`);
for (const archetype of Object.values(ARCHETYPES)) {
  const count = Object.keys(archetype.animations).length;
  if (count !== 4) errors.push(`${archetype.id} : 4 animations attendues, ${count} trouvées`);
}
if (errors.length) {
  for (const error of errors) console.error(`ERREUR: ${error}`);
  process.exitCode = 1;
} else {
  console.log("Contrat des archétypes valide : 18 archétypes × 4 capacités.");
}
