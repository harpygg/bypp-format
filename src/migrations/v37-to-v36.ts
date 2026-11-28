import type { BeyondPaperV36 } from "../schemas/bypp.v36.schema";
import type { BeyondPaperV37 } from "../schemas/bypp.v37.schema";
import type { Migrator } from "./types";

/**
 * v37 → v36 (downgrade): mirror of `v36-to-v37`. **Lossy.**
 *
 * v36 knows neither a sheet's conditions nor a round's refresh. Every dataset
 * loses `onlyIf`, and so applies as its targets alone say; every `number`
 * loses `refresh`, and so keeps its value from one round to the next.
 */
export const v37ToV36: Migrator<BeyondPaperV37, BeyondPaperV36> = (v37) => ({
  ...v37,
  version: 36,
  datasets: v37.datasets.map(({ onlyIf: _onlyIf, ...dataset }) => dataset),
  variables: v37.variables.map((variable) => {
    if (variable.type === "number") {
      const { refresh: _refresh, ...rest } = variable;
      return rest;
    }
    return variable;
  }),
});
