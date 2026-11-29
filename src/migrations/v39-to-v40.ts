import type { BeyondPaperV39 } from "../schemas/bypp.v39.schema";
import type { BeyondPaperV40 } from "../schemas/bypp.v40.schema";
import type { Migrator } from "./types";

/**
 * v39 → v40 (upgrade). **Lossy, on purpose**, for a dataset's lanes only.
 *
 * v40 shows in play through attributes sets; a dataset's lanes (v36) are
 * gone. They lived barely a day before v40 and no document is known to use
 * them: their widgets are dropped, not turned into a set. Every other widget
 * loses a stray `lane`; datasets lose `laneWidgetUids`. No set is
 * synthesized.
 */
export const v39ToV40: Migrator<BeyondPaperV39, BeyondPaperV40> = (v39) => {
  const laneWidgetUids = new Set(
    v39.datasets.flatMap(({ laneWidgetUids }) => laneWidgetUids ?? []),
  );
  return {
    ...v39,
    version: 40,
    datasets: v39.datasets.map(
      ({ laneWidgetUids: _laneWidgetUids, ...dataset }) => dataset,
    ),
    widgets: v39.widgets
      .filter(({ uid }) => !laneWidgetUids.has(uid))
      .map(({ lane: _lane, ...widget }) => widget),
    attributesSets: [],
  };
};
