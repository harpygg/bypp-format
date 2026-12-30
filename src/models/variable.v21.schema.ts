/**
 * Variable models, as of **bypp format v48**: an action may roll a random
 * table.
 *
 * The `roll` variant's `zone` is re-typed (see `./action-outcome.v48.schema`).
 * Every other variant is re-used unchanged from v16/v17.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { withActionZoneV48 } from "./action-outcome.v48.schema";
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
import { ActionSectionsV45Schema, RollVariableV20Schema } from "./variable.v20.schema";

/** What an action does as of v48: v45's sections, and the tables it rolls. */
export const ActionSectionsV48Schema =
  ActionSectionsV45Schema.extend(withActionZoneV48);
export type ActionSectionsV48 = z.infer<typeof ActionSectionsV48Schema>;

export const RollVariableV21Schema = RollVariableV20Schema.extend(withActionZoneV48);
export type RollVariableV21 = z.infer<typeof RollVariableV21Schema>;

/**
 * Discriminated union of all variable variants as of bypp v48. Narrow with
 * `variable.type`.
 */
export const VariableV21Schema = z.discriminatedUnion("type", [
  NumberVariableV17Schema,
  TextVariableV16Schema,
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  FormulaVariableV17Schema,
  RollVariableV21Schema,
  DataTableRefVariableV16Schema,
  DataTableLookupVariableV16Schema,
  ImageVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntitySpawnRefVariableV16Schema,
]);

export type VariableV21 = z.infer<typeof VariableV21Schema>;
