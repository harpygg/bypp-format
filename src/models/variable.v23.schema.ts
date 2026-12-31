/**
 * Variable models, as of **bypp format v51**: an action may say how many of an
 * item it gives or takes.
 *
 * The `roll` variant's `entityLists` and `zone` are re-typed (see
 * `./action-outcome.v51.schema`). Every other variant is re-used unchanged
 * from v22.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { withEntityQuantityV51 } from "./action-outcome.v51.schema";
import { ActionSectionsV48Schema } from "./variable.v21.schema";
import {
  BooleanVariableV22Schema,
  ChoiceVariableV22Schema,
  DataTableDirectLookupVariableV22Schema,
  DataTableLookupVariableV22Schema,
  DataTableRefVariableV22Schema,
  EntityLookupVariableV22Schema,
  EntityRefVariableV22Schema,
  EntitySpawnRefVariableV22Schema,
  FormulaVariableV22Schema,
  ImageVariableV22Schema,
  NumberVariableV22Schema,
  RollVariableV22Schema,
  TextVariableV22Schema,
} from "./variable.v22.schema";

/** What an action does as of v51: v48's sections, and how many it gives. */
export const ActionSectionsV51Schema = ActionSectionsV48Schema.extend(
  withEntityQuantityV51,
);
export type ActionSectionsV51 = z.infer<typeof ActionSectionsV51Schema>;

export const RollVariableV23Schema = RollVariableV22Schema.extend(
  withEntityQuantityV51,
);
export type RollVariableV23 = z.infer<typeof RollVariableV23Schema>;

/**
 * Discriminated union of all variable variants as of bypp v51. Narrow with
 * `variable.type`.
 */
export const VariableV23Schema = z.discriminatedUnion("type", [
  NumberVariableV22Schema,
  TextVariableV22Schema,
  BooleanVariableV22Schema,
  ChoiceVariableV22Schema,
  FormulaVariableV22Schema,
  RollVariableV23Schema,
  DataTableRefVariableV22Schema,
  DataTableLookupVariableV22Schema,
  ImageVariableV22Schema,
  DataTableDirectLookupVariableV22Schema,
  EntityRefVariableV22Schema,
  EntityLookupVariableV22Schema,
  EntitySpawnRefVariableV22Schema,
]);

export type VariableV23 = z.infer<typeof VariableV23Schema>;
