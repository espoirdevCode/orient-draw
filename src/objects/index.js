import { createRegistry } from "../registry/index.js";
import { FUNDAMENTAL_OBJECTS } from "./fondamentaux.js";
import { INFORMATIQUE_OBJECTS } from "./informatique.js";
import { SYSTEMES_RESEAU_OBJECTS } from "./systemes-et-reseau.js";
import { PRIORITY_OBJECTS } from "./prioritaires.js";
export { FUNDAMENTAL_OBJECTS, INFORMATIQUE_OBJECTS, SYSTEMES_RESEAU_OBJECTS, PRIORITY_OBJECTS };
export function createFundamentalRegistry(){return createRegistry([...FUNDAMENTAL_OBJECTS,...INFORMATIQUE_OBJECTS,...SYSTEMES_RESEAU_OBJECTS,...PRIORITY_OBJECTS]);}
