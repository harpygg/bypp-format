import type { BeyondPaperV42 } from "../schemas/bypp.v42.schema";
import type { BeyondPaperV43 } from "../schemas/bypp.v43.schema";
import type { Migrator } from "./types";

/**
 * v42 → v43 (upgrade). **Non-lossy.**
 *
 * Nothing is inferred: a v42 note stays a note, even the Fighter class. Who
 * wants it an aspect converts it. A v42 item is played in copies, which is
 * what a v43 reader reads when `unique` is absent.
 */
export const v42ToV43: Migrator<BeyondPaperV42, BeyondPaperV43> = (v42) => ({
  ...v42,
  version: 43,
});
