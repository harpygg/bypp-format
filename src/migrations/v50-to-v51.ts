import type { BeyondPaperV50 } from "../schemas/bypp.v50.schema";
import type { BeyondPaperV51 } from "../schemas/bypp.v51.schema";
import type { Migrator } from "./types";

/**
 * v50 → v51 (upgrade). **Non-lossy.** A v50 line on entities never says how
 * many, which reads as 1.
 */
export const v50ToV51: Migrator<BeyondPaperV50, BeyondPaperV51> = (v50) => ({
  ...v50,
  version: 51,
});
