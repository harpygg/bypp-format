import type { BeyondPaperV44 } from "../schemas/bypp.v44.schema";
import type { BeyondPaperV45 } from "../schemas/bypp.v45.schema";
import type { Migrator } from "./types";

/**
 * v44 → v45 (upgrade). **Non-lossy.** A v44 action has no outcomes, which is
 * what a v45 reader reads when `zone` is absent.
 */
export const v44ToV45: Migrator<BeyondPaperV44, BeyondPaperV45> = (v44) => ({
  ...v44,
  version: 45,
});
