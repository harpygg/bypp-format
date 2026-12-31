import type { BeyondPaperV49 } from "../schemas/bypp.v49.schema";
import type { BeyondPaperV50 } from "../schemas/bypp.v50.schema";
import type { Migrator } from "./types";

/**
 * v49 → v50 (upgrade). **Non-lossy.** A v49 variable never says it is hidden
 * from the abilities. One hidden from the sheet still shows there: that field
 * speaks of the sheet alone.
 */
export const v49ToV50: Migrator<BeyondPaperV49, BeyondPaperV50> = (v49) => ({
  ...v49,
  version: 50,
});
