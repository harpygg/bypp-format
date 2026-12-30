import { z } from "zod/v3";
import { DataTableColumnUidSchema } from "../uid";
import { ActionRequirementComparatorV45Schema } from "./action-outcome.v45.schema";
import { ChunkGalleryV2Schema, ChunkRandomV2Schema } from "./chunk.v2.schema";
import { ChunkTextV11Schema } from "./chunk.v11.schema";
import { ChunkMarkdownV12Schema } from "./chunk.v12.schema";
import {
  ChunkDataTableV46Schema,
  DataTableConditionV46Schema,
} from "./chunk.v46.schema";

/**
 * Chunk — as introduced in bypp format v49: v46, whose **dataTable** block
 * also filters its rows on a number. A shop shows the Weapons table, only the
 * weapons whose Price is below 50.
 *
 * This file MUST NOT be modified once shipped.
 */

/** Those of an outcome's requirement, but `contains`, which reads a list. */
export const DataTableComparatorV49Schema =
  ActionRequirementComparatorV45Schema.exclude(["contains"]);

export type DataTableComparatorV49 = z.infer<
  typeof DataTableComparatorV49Schema
>;

/**
 * One line of the filter, on a `number` column: the row's cell `comparator`
 * `value`, "Price < 50".
 *
 * An empty cell holds for no comparator, `ne` included, whatever the column's
 * default: a weapon without a price is neither below 50 nor other than 50. A
 * line whose column the table no longer has, or whose column is not a
 * `number`, is legal, kept verbatim, and lets no row through.
 */
export const DataTableNumberConditionV49Schema = z.object({
  columnUid: DataTableColumnUidSchema,
  comparator: DataTableComparatorV49Schema,
  value: z.number(),
});

export type DataTableNumberConditionV49 = z.infer<
  typeof DataTableNumberConditionV49Schema
>;

/**
 * One line of the filter: a comparison to a number, or the v46 line, which
 * names `values`. Never both: a line that carries both, or any other key, is
 * refused, since dropping what is not understood would show more rows.
 */
export const DataTableConditionV49Schema = z.union([
  DataTableNumberConditionV49Schema.strict(),
  DataTableConditionV46Schema.strict(),
]);

export type DataTableConditionV49 = z.infer<typeof DataTableConditionV49Schema>;

export const ChunkDataTableV49Schema = ChunkDataTableV46Schema.extend({
  /**
   * Every line must hold, for a row to show; two on the same column make a
   * range, from 10 to 50. Absent or empty: every row.
   */
  onlyRows: z.array(DataTableConditionV49Schema).optional(),
});

export type ChunkDataTableV49 = z.infer<typeof ChunkDataTableV49Schema>;

export const ChunkV49Schema = z.discriminatedUnion("type", [
  ChunkTextV11Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema,
  ChunkMarkdownV12Schema,
  ChunkDataTableV49Schema,
]);

export type ChunkV49 = z.infer<typeof ChunkV49Schema>;
