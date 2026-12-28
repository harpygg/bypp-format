import type { BeyondPaperV45 } from "../schemas/bypp.v45.schema";
import type { BeyondPaperV46 } from "../schemas/bypp.v46.schema";
import type { Migrator } from "./types";

/**
 * v45 → v46 (upgrade). **Non-lossy.** A v45 page shows no data table, and a
 * v45 big number shows its maximum, which is what a v46 reader reads when
 * `showMax` is absent.
 */
export const v45ToV46: Migrator<BeyondPaperV45, BeyondPaperV46> = (v45) => ({
  ...v45,
  version: 46,
});
