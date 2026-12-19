import { createRegistry } from "../registry/index.js";
import { FUNDAMENTAL_OBJECTS } from "./fondamentaux.js";
import { INFORMATIQUE_OBJECTS } from "./informatique.js";
import { SYSTEMES_RESEAU_OBJECTS } from "./systemes-et-reseau.js";
import { PRIORITY_OBJECTS } from "./prioritaires.js";
import { PRIORITY_OBJECTS_2 } from "./prioritaires-suite.js";
import { EXPLICIT_OBJECTS } from "./explicites.js";
import { TR07_INTERFACE_OBJECTS } from "./tr07-interfaces.js";
export { FUNDAMENTAL_OBJECTS, INFORMATIQUE_OBJECTS, SYSTEMES_RESEAU_OBJECTS, PRIORITY_OBJECTS, PRIORITY_OBJECTS_2, EXPLICIT_OBJECTS, TR07_INTERFACE_OBJECTS };
export function createFundamentalRegistry(){return createRegistry([...FUNDAMENTAL_OBJECTS,...INFORMATIQUE_OBJECTS,...SYSTEMES_RESEAU_OBJECTS,...PRIORITY_OBJECTS,...PRIORITY_OBJECTS_2,...EXPLICIT_OBJECTS,...TR07_INTERFACE_OBJECTS]);}
