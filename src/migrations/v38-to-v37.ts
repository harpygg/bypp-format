import type { BeyondPaperV37 } from "../schemas/bypp.v37.schema";
import type { BeyondPaperV38 } from "../schemas/bypp.v38.schema";
import type { Migrator } from "./types";

/**
 * v38 → v37 (downgrade): mirror of `v37-to-v38`. **Lossy.**
 *
 * v37 knows no named category: a variable's icon is its group, the same in
 * every dataset. Each variable takes the icon of its category in the first of
 * its datasets that ranks it; every category's name, and a variable ranked
 * differently by two datasets, are lost. Datasets lose `categories`.
 */
export const v38ToV37: Migrator<BeyondPaperV38, BeyondPaperV37> = (v38) => {
  const categoriesOf = new Map(
    v38.datasets.map(({ uid, categories }) => [uid, categories ?? []]),
  );
  return {
    ...v38,
    version: 37,
    datasets: v38.datasets.map(
      ({ categories: _categories, ...dataset }) => dataset,
    ),
    variables: v38.variables.map(({ categoryByDataset, ...variable }) => {
      const icon = variable.datasetsUids
        .map(
          (datasetUid) =>
            categoriesOf
              .get(datasetUid)
              ?.find(({ uid }) => uid === categoryByDataset?.[datasetUid])
              ?.icon,
        )
        .find((found) => found !== undefined);
      return icon ? { ...variable, icon } : variable;
    }),
  };
};
