import type { BeyondPaperV35 } from "../schemas/bypp.v35.schema";
import type { BeyondPaperV36 } from "../schemas/bypp.v36.schema";
import type { Migrator } from "./types";

/**
 * v35 → v36 (upgrade). **Non-lossy.**
 *
 * A v35 dataset has no lane widgets, a v35 widget is in no lane and a v35
 * attribute shows nowhere in play: all stay so, which is what a v36 reader
 * reads when `laneWidgetUids`, `lane` and `gameDisplay` are absent.
 */
export const v35ToV36: Migrator<BeyondPaperV35, BeyondPaperV36> = (v35) => ({
  ...v35,
  version: 36,
});
