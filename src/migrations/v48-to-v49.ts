import type { BeyondPaperV48 } from "../schemas/bypp.v48.schema";
import type { BeyondPaperV49 } from "../schemas/bypp.v49.schema";
import type { Migrator } from "./types";

/**
 * v48 → v49 (upgrade). **Non-lossy.** A v48 filter compares no number, and
 * its lines read the same in v49.
 */
export const v48ToV49: Migrator<BeyondPaperV48, BeyondPaperV49> = (v48) => ({
  ...v48,
  version: 49,
});
