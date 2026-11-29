import type { BeyondPaperV37 } from "../schemas/bypp.v37.schema";
import type { BeyondPaperV38 } from "../schemas/bypp.v38.schema";
import type { Migrator } from "./types";

// « shield-halved » → « Shield halved »: a name to start from, to rename.
const nameOf = (icon: string) => {
  const words = icon.split("-").join(" ");
  return words.charAt(0).toUpperCase() + words.slice(1);
};

/**
 * v37 → v38 (upgrade). **Non-lossy** for every variable in a dataset.
 *
 * A v37 variable's icon was its group. Each icon the variables of a dataset
 * share becomes one of its categories, in the order the variables first show
 * it, its uid the icon itself (unique within the dataset), its name the
 * icon's, made readable. Each variable is ranked, in every dataset it is in,
 * in the category of its icon, and loses `icon`. A dataset none of whose
 * variables has an icon is left without `categories`; a variable in no
 * dataset loses its icon with nowhere to keep it.
 */
export const v37ToV38: Migrator<BeyondPaperV37, BeyondPaperV38> = (v37) => ({
  ...v37,
  version: 38,
  datasets: v37.datasets.map((dataset) => {
    const icons = [
      ...new Set(
        v37.variables.flatMap(({ icon, datasetsUids }) =>
          icon && datasetsUids.includes(dataset.uid) ? [icon] : [],
        ),
      ),
    ];
    return icons.length > 0
      ? {
          ...dataset,
          categories: icons.map((icon) => ({
            uid: icon,
            name: nameOf(icon),
            icon,
          })),
        }
      : dataset;
  }),
  variables: v37.variables.map(({ icon, ...variable }) =>
    icon && variable.datasetsUids.length > 0
      ? {
          ...variable,
          categoryByDataset: Object.fromEntries(
            variable.datasetsUids.map((datasetUid) => [datasetUid, icon]),
          ),
        }
      : variable,
  ),
});
