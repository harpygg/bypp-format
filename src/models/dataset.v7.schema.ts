/**
 * Dataset schema as **introduced in bypp format v38** — v6 plus
 * `categories`, the named groups its attributes are ranked in: the Character
 * sheet's « Saving throws », « Ability checks », « Skills ».
 *
 * A category has a `uid`, unique within its dataset, a `name` and an `icon`
 * (a loose string, like every icon of the format). The array's order is the
 * order the groups show in. Which attributes a category holds is said by the
 * attributes themselves (`variables[].categoryByDataset`), dataset by
 * dataset, so that one attribute shared by two datasets may sit in a
 * different category in each.
 *
 * Absent or empty: the dataset ranks nothing; its attributes show as one
 * uncategorised group.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { DatasetCategoryUidSchema } from "../uid";
import { DatasetV6Schema } from "./dataset.v6.schema";

export const DatasetCategoryV7Schema = z.object({
  uid: DatasetCategoryUidSchema,
  name: z.string(),
  icon: z.string(),
});

export type DatasetCategoryV7 = z.infer<typeof DatasetCategoryV7Schema>;

export const DatasetV7Schema = DatasetV6Schema.extend({
  categories: z.array(DatasetCategoryV7Schema).optional(),
});

export type DatasetV7 = z.infer<typeof DatasetV7Schema>;
