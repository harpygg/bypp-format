import type { BeyondPaperV47 } from "../schemas/bypp.v47.schema";
import type { BeyondPaperV48 } from "../schemas/bypp.v48.schema";
import type { Migrator } from "./types";

/**
 * v47 → v48 (upgrade). **Non-lossy.** A v47 action rolls no table, a v47 row
 * has no key, and a v47 dataset ranks its variables by name, which is what an
 * empty `variablesOrder` says.
 */
export const v47ToV48: Migrator<BeyondPaperV47, BeyondPaperV48> = (v47) => ({
  ...v47,
  version: 48,
  datasets: v47.datasets.map((dataset) => ({ ...dataset, variablesOrder: [] })),
});
