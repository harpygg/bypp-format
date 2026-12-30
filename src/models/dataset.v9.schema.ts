/**
 * Dataset schema as **introduced in bypp format v48** — v8 plus
 * `variablesOrder`: the uids of its variables in the order its author chose,
 * its rolls among them. Strength, Dexterity, Constitution, as in the
 * rulebook, rather than by name.
 *
 *  - A variable of the dataset the list leaves out comes after, by name. An
 *    empty list: all of them by name, as before v48.
 *  - A uid that is unknown, written twice (its first place counts) or that of
 *    a variable outside this dataset is ignored, never an error.
 *  - The order of the categories stays that of `categories`: the list only
 *    ranks the variables inside each.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { VariableUidSchema } from "../uid";
import { DatasetV8Schema } from "./dataset.v8.schema";

export const DatasetV9Schema = DatasetV8Schema.extend({
  variablesOrder: z.array(VariableUidSchema).default([]),
});

export type DatasetV9 = z.infer<typeof DatasetV9Schema>;
