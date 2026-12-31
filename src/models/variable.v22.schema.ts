/**
 * Variable models, as of **bypp format v50**: every variant may say
 * `isHiddenFromAbilities`.
 *
 * Nothing else changes: each variant is its v48 one (see
 * `./variable.v21.schema`), with that field.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import {
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  DataTableLookupVariableV16Schema,
  DataTableRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntitySpawnRefVariableV16Schema,
  ImageVariableV16Schema,
  TextVariableV16Schema,
} from "./variable.v16.schema";
import {
  FormulaVariableV17Schema,
  NumberVariableV17Schema,
} from "./variable.v17.schema";
import { RollVariableV21Schema } from "./variable.v21.schema";

const hideable = {
  /**
   * `true`: the reader leaves this variable out of the entity's abilities,
   * the list of what it can do and use in play, its own and that of the spawns
   * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
   * it, and what those spawns hold themselves; their modes still apply. Absent
   * or `false`: listed.
   *
   * Not the `ability` entity type: any variable, on any entity.
   *
   * It hides a line, not a value: formulas read it, and the sheet and the full
   * list of the entity's variables show it. What `gameDisplay` shows is
   * untouched: hit points left out keep their bar. The sheet has its own
   * `isHiddenFromSheet`; neither implies the other. It is no secret either:
   * nothing here says who may read the value.
   */
  isHiddenFromAbilities: z.boolean().optional(),
};

export const NumberVariableV22Schema = NumberVariableV17Schema.extend(hideable);
export const TextVariableV22Schema = TextVariableV16Schema.extend(hideable);
export const BooleanVariableV22Schema =
  BooleanVariableV16Schema.extend(hideable);
export const ChoiceVariableV22Schema = ChoiceVariableV16Schema.extend(hideable);
export const FormulaVariableV22Schema =
  FormulaVariableV17Schema.extend(hideable);
export const RollVariableV22Schema = RollVariableV21Schema.extend(hideable);
export const DataTableRefVariableV22Schema =
  DataTableRefVariableV16Schema.extend(hideable);
export const DataTableLookupVariableV22Schema =
  DataTableLookupVariableV16Schema.extend(hideable);
export const ImageVariableV22Schema = ImageVariableV16Schema.extend(hideable);
export const DataTableDirectLookupVariableV22Schema =
  DataTableDirectLookupVariableV16Schema.extend(hideable);
export const EntityRefVariableV22Schema =
  EntityRefVariableV16Schema.extend(hideable);
export const EntityLookupVariableV22Schema =
  EntityLookupVariableV16Schema.extend(hideable);
export const EntitySpawnRefVariableV22Schema =
  EntitySpawnRefVariableV16Schema.extend(hideable);

export type NumberVariableV22 = z.infer<typeof NumberVariableV22Schema>;
export type TextVariableV22 = z.infer<typeof TextVariableV22Schema>;
export type BooleanVariableV22 = z.infer<typeof BooleanVariableV22Schema>;
export type ChoiceVariableV22 = z.infer<typeof ChoiceVariableV22Schema>;
export type FormulaVariableV22 = z.infer<typeof FormulaVariableV22Schema>;
export type RollVariableV22 = z.infer<typeof RollVariableV22Schema>;
export type DataTableRefVariableV22 = z.infer<typeof DataTableRefVariableV22Schema>;
export type DataTableLookupVariableV22 = z.infer<
  typeof DataTableLookupVariableV22Schema
>;
export type ImageVariableV22 = z.infer<typeof ImageVariableV22Schema>;
export type DataTableDirectLookupVariableV22 = z.infer<
  typeof DataTableDirectLookupVariableV22Schema
>;
export type EntityRefVariableV22 = z.infer<typeof EntityRefVariableV22Schema>;
export type EntityLookupVariableV22 = z.infer<typeof EntityLookupVariableV22Schema>;
export type EntitySpawnRefVariableV22 = z.infer<
  typeof EntitySpawnRefVariableV22Schema
>;

/**
 * Discriminated union of all variable variants as of bypp v50. Narrow with
 * `variable.type`.
 */
export const VariableV22Schema = z.discriminatedUnion("type", [
  NumberVariableV22Schema,
  TextVariableV22Schema,
  BooleanVariableV22Schema,
  ChoiceVariableV22Schema,
  FormulaVariableV22Schema,
  RollVariableV22Schema,
  DataTableRefVariableV22Schema,
  DataTableLookupVariableV22Schema,
  ImageVariableV22Schema,
  DataTableDirectLookupVariableV22Schema,
  EntityRefVariableV22Schema,
  EntityLookupVariableV22Schema,
  EntitySpawnRefVariableV22Schema,
]);

export type VariableV22 = z.infer<typeof VariableV22Schema>;
