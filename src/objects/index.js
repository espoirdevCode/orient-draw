import { createRegistry } from "../registry/index.js";
import { FUNDAMENTAL_OBJECTS } from "./fondamentaux.js";

export { FUNDAMENTAL_OBJECTS };

export function createFundamentalRegistry() {
  return createRegistry(FUNDAMENTAL_OBJECTS);
}
