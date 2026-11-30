/**
 * Variable schema as **introduced in bypp format v38** — v15 with its
 * category taken off the variable and given to its datasets.
 *
 * Up to v37 a variable's `icon` was also the group it showed in: two
 * variables with the same icon were one category, nameless, the same in
 * every dataset. From v38 a dataset names its categories
 * (`datasets[].categories`) and a variable says where each of its datasets
 * ranks it:
 *
 *  - `categoryByDataset` — `{ [datasetUid]: categoryUid }`. A dataset it is
 *    not in, or a category its dataset does not have, ranks nothing: the
 *    variable shows uncategorised there. Absent: uncategorised everywhere.
 *
 * `icon` is gone from every variant. An action keeps its own look in
 * `visual`.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { DatasetCategoryUidSchema } from "../uid";
import {
  BooleanVariableV11Schema,
  ChoiceVariableV11Schema,
  DataTableDirectLookupVariableV11Schema,
  DataTableLookupVariableV11Schema,
  DataTableRefVariableV11Schema,
  EntityLookupVariableV11Schema,
  EntityRefVariableV11Schema,
  ImageVariableV11Schema,
  RollVariableV11Schema,
  TextVariableV11Schema,
} from "./variable.v11.schema";
import {
  EntitySpawnRefVariableV14Schema,
  FormulaVariableV14Schema,
} from "./variable.v14.schema";
import { NumberVariableV15Schema } from "./variable.v15.schema";

/** Where each of its datasets ranks the variable. */
export const CategoryByDatasetV16Schema = z.record(
  z.string(),
  DatasetCategoryUidSchema,
);

export type CategoryByDatasetV16 = z.infer<typeof CategoryByDatasetV16Schema>;

const ranked = { categoryByDataset: CategoryByDatasetV16Schema.optional() };

export const NumberVariableV16Schema = NumberVariableV15Schema.omit({
  icon: true,
}).extend(ranked);
export const TextVariableV16Schema = TextVariableV11Schema.omit({
  icon: true,
}).extend(ranked);
export const BooleanVariableV16Schema = BooleanVariableV11Schema.omit({
  icon: true,
}).extend(ranked);
export const ChoiceVariableV16Schema = ChoiceVariableV11Schema.omit({
  icon: true,
}).extend(ranked);
export const FormulaVariableV16Schema = FormulaVariableV14Schema.omit({
  icon: true,
}).extend(ranked);
export const RollVariableV16Schema = RollVariableV11Schema.omit({
  icon: true,
}).extend(ranked);
export const DataTableRefVariableV16Schema =
  DataTableRefVariableV11Schema.omit({ icon: true }).extend(ranked);
export const DataTableLookupVariableV16Schema =
  DataTableLookupVariableV11Schema.omit({ icon: true }).extend(ranked);
export const ImageVariableV16Schema = ImageVariableV11Schema.omit({
  icon: true,
}).extend(ranked);
export const DataTableDirectLookupVariableV16Schema =
  DataTableDirectLookupVariableV11Schema.omit({ icon: true }).extend(ranked);
export const EntityRefVariableV16Schema = EntityRefVariableV11Schema.omit({
  icon: true,
}).extend(ranked);
export const EntityLookupVariableV16Schema = EntityLookupVariableV11Schema.omit(
  { icon: true },
).extend(ranked);
export const EntitySpawnRefVariableV16Schema =
  EntitySpawnRefVariableV14Schema.omit({ icon: true }).extend(ranked);

export type NumberVariableV16 = z.infer<typeof NumberVariableV16Schema>;
export type TextVariableV16 = z.infer<typeof TextVariableV16Schema>;
export type BooleanVariableV16 = z.infer<typeof BooleanVariableV16Schema>;
export type ChoiceVariableV16 = z.infer<typeof ChoiceVariableV16Schema>;
export type FormulaVariableV16 = z.infer<typeof FormulaVariableV16Schema>;
export type RollVariableV16 = z.infer<typeof RollVariableV16Schema>;
export type DataTableRefVariableV16 = z.infer<
  typeof DataTableRefVariableV16Schema
>;
export type DataTableLookupVariableV16 = z.infer<
  typeof DataTableLookupVariableV16Schema
>;
export type ImageVariableV16 = z.infer<typeof ImageVariableV16Schema>;
export type DataTableDirectLookupVariableV16 = z.infer<
  typeof DataTableDirectLookupVariableV16Schema
>;
export type EntityRefVariableV16 = z.infer<typeof EntityRefVariableV16Schema>;
export type EntityLookupVariableV16 = z.infer<
  typeof EntityLookupVariableV16Schema
>;
export type EntitySpawnRefVariableV16 = z.infer<
  typeof EntitySpawnRefVariableV16Schema
>;

/**
 * Discriminated union of all variable variants as of bypp v38. Narrow with
 * `variable.type`.
 */
export const VariableV16Schema = z.discriminatedUnion("type", [
  NumberVariableV16Schema,
  TextVariableV16Schema,
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  FormulaVariableV16Schema,
  RollVariableV16Schema,
  DataTableRefVariableV16Schema,
  DataTableLookupVariableV16Schema,
  ImageVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntitySpawnRefVariableV16Schema,
]);

export type VariableV16 = z.infer<typeof VariableV16Schema>;
