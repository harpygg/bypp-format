import { z } from "zod/v3";
import {
  DataTableColumnUidSchema,
  DataTableRowUidSchema,
  DataTableUidSchema,
  VariableChoiceUidSchema,
} from "../uid";
import {
  ChunkBaseV2Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema,
} from "./chunk.v2.schema";
import { ChunkTextV11Schema } from "./chunk.v11.schema";
import { ChunkMarkdownV12Schema } from "./chunk.v12.schema";

/**
 * Chunk — as introduced in bypp format v46: v12 plus a **dataTable** block, a
 * data table shown in the middle of a page. "Exotic languages" shows three
 * columns of the Languages table, and only the rows whose Exotic is Yes.
 *
 * The block carries no row of its own: it points at the table, so a language
 * added to the table shows in every page that shows it.
 *
 * This file MUST NOT be modified once shipped.
 */

/**
 * One line of the filter: the row's cell in `columnUid` holds AT LEAST ONE of
 * `values`. A value depends on the column's type:
 *
 *  - `boolean` — `true` or `false`. An empty cell is a `false`, whatever the
 *    column's default;
 *  - `choice` — one of its options' uids;
 *  - `dataTableRef` — a row uid of the table it points at.
 *
 * No other type of column can be filtered on. Empty `values` ask nothing. A
 * line whose column the table no longer has, or whose values match nothing,
 * is legal, kept verbatim, and lets no row through.
 */
export const DataTableConditionV46Schema = z.object({
  columnUid: DataTableColumnUidSchema,
  values: z.array(
    z.union([z.boolean(), VariableChoiceUidSchema, DataTableRowUidSchema]),
  ),
});

export type DataTableConditionV46 = z.infer<typeof DataTableConditionV46Schema>;

export const ChunkDataTableV46Schema = ChunkBaseV2Schema.extend({
  type: z.literal("dataTable"),
  /** In this document, or in a bundle its `requires` names. */
  dataTableUid: DataTableUidSchema,
  /**
   * The columns to show; absent: every one. They show in the TABLE's order,
   * not this list's. A column the table no longer has is skipped; when none
   * is left, a reader shows an empty block, never the whole table.
   */
  columnUids: z.array(DataTableColumnUidSchema).optional(),
  /** Every line must hold, for a row to show. Absent or empty: every row. */
  onlyRows: z.array(DataTableConditionV46Schema).optional(),
});

export type ChunkDataTableV46 = z.infer<typeof ChunkDataTableV46Schema>;

export const ChunkV46Schema = z.discriminatedUnion("type", [
  ChunkTextV11Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema,
  ChunkMarkdownV12Schema,
  ChunkDataTableV46Schema,
]);

export type ChunkV46 = z.infer<typeof ChunkV46Schema>;
