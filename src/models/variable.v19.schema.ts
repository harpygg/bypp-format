/**
 * Variable models, as of **bypp format v44**: an action asks before it rolls.
 *
 * The `roll` variant gains `prompts[]` (see `./action-prompt.v44.schema`):
 * what the action asks once at the click, read by all its formulas behind
 * `$?`. Every other variant is re-used unchanged from v16/v17.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { ActionPromptV44Schema } from "./action-prompt.v44.schema";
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
  ActionSectionsV42Schema,
  RollVariableV18Schema,
} from "./variable.v18.schema";

const prompts = { prompts: z.array(ActionPromptV44Schema).optional() };

/** What an action does as of v44: v42's sections, asked for first. */
export const ActionSectionsV44Schema = ActionSectionsV42Schema.extend(prompts);
export type ActionSectionsV44 = z.infer<typeof ActionSectionsV44Schema>;

export const RollVariableV19Schema = RollVariableV18Schema.extend(prompts);
export type RollVariableV19 = z.infer<typeof RollVariableV19Schema>;

/**
 * Discriminated union of all variable variants as of bypp v44. Narrow with
 * `variable.type`.
 */
export const VariableV19Schema = z.discriminatedUnion("type", [
  NumberVariableV17Schema,
  TextVariableV16Schema,
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  FormulaVariableV17Schema,
  RollVariableV19Schema,
  DataTableRefVariableV16Schema,
  DataTableLookupVariableV16Schema,
  ImageVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntitySpawnRefVariableV16Schema,
]);

export type VariableV19 = z.infer<typeof VariableV19Schema>;
