import type { BeyondPaperV43 } from "../schemas/bypp.v43.schema";
import type { BeyondPaperV44 } from "../schemas/bypp.v44.schema";
import type { Migrator } from "./types";

/**
 * v43 → v44 (upgrade). **Non-lossy.** A v43 action asks nothing, which is
 * what a v44 reader reads when `prompts` is absent.
 */
export const v43ToV44: Migrator<BeyondPaperV43, BeyondPaperV44> = (v43) => ({
  ...v43,
  version: 44,
});
