import type { BeyondPaperV46 } from "../schemas/bypp.v46.schema";
import type { BeyondPaperV47 } from "../schemas/bypp.v47.schema";
import type { Migrator } from "./types";

/**
 * v46 → v47 (upgrade). **Non-lossy.** A v46 countable item is no currency and
 * a v46 item has no price: nothing says a "Gold piece" was money.
 */
export const v46ToV47: Migrator<BeyondPaperV46, BeyondPaperV47> = (v46) => ({
  ...v46,
  version: 47,
});
