/**
 * Dataset schema as **introduced in bypp format v37** — v5 plus `onlyIf`,
 * the conditions under which the dataset (and its sheet) applies to an
 * entity: the Fighter sheet applies only to a character whose Class holds
 * Fighter.
 *
 * Each condition names a variable and some values. The dataset applies to
 * an entity only when, for EVERY condition, that variable's value on the
 * entity holds AT LEAST ONE of `values`. A value is a uid, of whatever the
 * variable holds:
 *
 *  - a `choice` — one of its options' uids;
 *  - a `dataTableRef` — a row uid of its data table;
 *  - an `entityRef` / `entitySpawnRef` — an entity uid: "$Class contains
 *    Monk".
 *
 * A value that matches nothing in the reader's world (an option, a row or an
 * entity it does not have) is legal and kept verbatim: it simply matches
 * nothing, so a condition whose values all match nothing applies to no
 * entity. Absent or empty `onlyIf`: the dataset applies as its targets say.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import {
  DataTableRowUidSchema,
  EntityUidSchema,
  VariableChoiceUidSchema,
  VariableUidSchema,
} from "../uid";
import { DatasetV5Schema } from "./dataset.v5.schema";

/**
 * One condition: `variableUid`'s value holds at least one of `values`.
 */
export const DatasetConditionV6Schema = z.object({
  variableUid: VariableUidSchema,
  values: z.array(
    z.union([VariableChoiceUidSchema, DataTableRowUidSchema, EntityUidSchema]),
  ),
});

export type DatasetConditionV6 = z.infer<typeof DatasetConditionV6Schema>;

export const DatasetV6Schema = DatasetV5Schema.extend({
  onlyIf: z.array(DatasetConditionV6Schema).optional(),
});

export type DatasetV6 = z.infer<typeof DatasetV6Schema>;
