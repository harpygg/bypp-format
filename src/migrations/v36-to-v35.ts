import type { BeyondPaperV35 } from "../schemas/bypp.v35.schema";
import type { BeyondPaperV36 } from "../schemas/bypp.v36.schema";
import type { Migrator } from "./types";

/**
 * v36 → v35 (downgrade): mirror of `v35-to-v36`. **Lossy.**
 *
 * v35 knows nothing of play. Every widget listed in a dataset's
 * `laneWidgetUids` is dropped (it was never on a sheet, and a v35 document
 * has nowhere else to put it), and every dataset loses `laneWidgetUids`. Any
 * remaining widget loses its `lane`, every `number`, `formula` and
 * `entitySpawnRef` its `gameDisplay`.
 */
export const v36ToV35: Migrator<BeyondPaperV36, BeyondPaperV35> = (v36) => {
  const laneWidgetUids = new Set(
    v36.datasets.flatMap((dataset) => dataset.laneWidgetUids ?? []),
  );
  return {
    ...v36,
    version: 35,
    datasets: v36.datasets.map(
      ({ laneWidgetUids: _laneWidgetUids, ...dataset }) => dataset,
    ),
    widgets: v36.widgets
      .filter((widget) => !laneWidgetUids.has(widget.uid))
      .map(({ lane: _lane, ...widget }) => widget),
    sheets: v36.sheets.map((sheet) => ({
      ...sheet,
      widgetUids: sheet.widgetUids.filter((uid) => !laneWidgetUids.has(uid)),
    })),
    variables: v36.variables.map((variable) => {
      if (
        variable.type === "number" ||
        variable.type === "formula" ||
        variable.type === "entitySpawnRef"
      ) {
        const { gameDisplay: _gameDisplay, ...rest } = variable;
        return rest;
      }
      return variable;
    }),
  };
};
