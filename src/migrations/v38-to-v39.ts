import type { BeyondPaperV38 } from "../schemas/bypp.v38.schema";
import type { BeyondPaperV39 } from "../schemas/bypp.v39.schema";
import type { Migrator } from "./types";

/**
 * v38 → v39 (upgrade). **Non-lossy**, a pure bump.
 *
 * v39 lets a character carry `activeModes`. A v38 character carries none:
 * each of its modes stays in its arrival state, as a v38 reader showed it.
 * Nothing is synthesized.
 */
export const v38ToV39: Migrator<BeyondPaperV38, BeyondPaperV39> = (v38) => ({
  ...v38,
  version: 39,
});
