import type { BeyondPaperV39 } from "../schemas/bypp.v39.schema";
import type { BeyondPaperV40 } from "../schemas/bypp.v40.schema";
import type { Migrator } from "./types";

/**
 * v40 → v39 (downgrade): mirror of `v39-to-v40`. **Lossy.**
 *
 * v39 knows no attributes set: every set goes, with the widgets it lists,
 * and every other widget loses `slot`. Nothing is turned back into a
 * dataset's lane.
 */
export const v40ToV39: Migrator<BeyondPaperV40, BeyondPaperV39> = (v40) => {
  const { attributesSets, ...rest } = v40;
  const setWidgetUids = new Set(
    attributesSets.flatMap(({ widgetUids }) => widgetUids),
  );
  return {
    ...rest,
    version: 39,
    widgets: v40.widgets
      .filter(({ uid }) => !setWidgetUids.has(uid))
      .map(({ slot: _slot, ...widget }) => widget),
  };
};
