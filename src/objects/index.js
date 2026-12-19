import { createRegistry } from "../registry/index.js";
import { FUNDAMENTAL_OBJECTS } from "./fondamentaux.js";
import { INFORMATIQUE_OBJECTS } from "./informatique.js";
export { FUNDAMENTAL_OBJECTS, INFORMATIQUE_OBJECTS };
export function createFundamentalRegistry(){return createRegistry([...FUNDAMENTAL_OBJECTS,...INFORMATIQUE_OBJECTS]);}
