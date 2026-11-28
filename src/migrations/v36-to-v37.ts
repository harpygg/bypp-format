import type { BeyondPaperV36 } from "../schemas/bypp.v36.schema";
import type { BeyondPaperV37 } from "../schemas/bypp.v37.schema";
import type { Migrator } from "./types";

/**
 * v36 → v37 (upgrade). **Non-lossy.**
 *
 * A v36 dataset has no condition and a v36 number keeps its value from one
 * round to the next: both stay so, which is what a v37 reader reads when
 * `onlyIf` and `refresh` are absent.
 */
export const v36ToV37: Migrator<BeyondPaperV36, BeyondPaperV37> = (v36) => ({
  ...v36,
  version: 37,
});
