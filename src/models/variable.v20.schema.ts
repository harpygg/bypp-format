/**
 * Variable models, as of **bypp format v45**: an action may branch on what
 * it rolled.
 *
 * The `roll` variant gains `zone` (see `./action-outcome.v45.schema`): the
 * whole action with its outcomes, its top still written flat. Every other
 * variant is re-used unchanged from v16/v17.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { withActionZoneV45 } from "./action-outcome.v45.schema";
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
import {
  ActionSectionsV44Schema,
  RollVariableV19Schema,
} from "./variable.v19.schema";

/** What an action does as of v45: v44's sections, and its outcomes. */
export const ActionSectionsV45Schema =
  ActionSectionsV44Schema.extend(withActionZoneV45);
export type ActionSectionsV45 = z.infer<typeof ActionSectionsV45Schema>;

export const RollVariableV20Schema = RollVariableV19Schema.extend(withActionZoneV45);
export type RollVariableV20 = z.infer<typeof RollVariableV20Schema>;

/**
 * Discriminated union of all variable variants as of bypp v45. Narrow with
 * `variable.type`.
 */
export const VariableV20Schema = z.discriminatedUnion("type", [
  NumberVariableV17Schema,
  TextVariableV16Schema,
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  FormulaVariableV17Schema,
  RollVariableV20Schema,
  DataTableRefVariableV16Schema,
  DataTableLookupVariableV16Schema,
  ImageVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntitySpawnRefVariableV16Schema,
]);

export type VariableV20 = z.infer<typeof VariableV20Schema>;
