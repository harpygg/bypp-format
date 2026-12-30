/**
 * Random table as of **bypp format v48**: v7, whose rows may have a `key`.
 *
 * A `key` is written by the author, `sanity-loss`, for the formulas of an
 * action that rolls the table to compare what was drawn to
 * (`action-outcome.v48`). It follows its row: a row added in the middle of
 * the table changes no other row's. Absent, the row has none. A reader that
 * only shows the table has no use for it.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import {
  RandomTableRowV7Schema,
  RandomTableV7Schema,
} from "./random-table.v7.schema";

export const RandomTableRowV48Schema = RandomTableRowV7Schema.extend({
  key: z.string().optional(),
});

export type RandomTableRowV48 = z.infer<typeof RandomTableRowV48Schema>;

export const RandomTableV48Schema = RandomTableV7Schema.extend({
  rows: z.array(RandomTableRowV48Schema).default([]),
});

export type RandomTableV48 = z.infer<typeof RandomTableV48Schema>;
