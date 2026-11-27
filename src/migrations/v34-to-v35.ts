import type { BeyondPaperV34 } from "../schemas/bypp.v34.schema";
import type { BeyondPaperV35 } from "../schemas/bypp.v35.schema";
import type { Migrator } from "./types";

/**
 * v34 → v35 (upgrade). **Non-lossy.**
 *
 * A v34 mode has no line on a list attribute and a v34 spawn has picked
 * nothing: both stay so, which is what a v35 reader reads when `lists` and
 * `choices` are absent.
 */
export const v34ToV35: Migrator<BeyondPaperV34, BeyondPaperV35> = (v34) => ({
  ...v34,
  version: 35,
});
