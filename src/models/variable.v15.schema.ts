/**
 * Variable schema as **introduced in bypp format v37** — v14 with what a
 * `number` does at each new round of play (`refresh`).
 *
 * A turn resource comes back on its own: a Reaction refills at the start of
 * each round, a per-round counter goes back to zero. `refresh` says which:
 *
 *  - `"fill"` — back to its maximum (`max`, else `maxVariable`'s value);
 *  - `"empty"` — back to its minimum (`min`, `0` without one).
 *
 * A loose string, like v36's game display hints, so that a reader skips a
 * value it does not know. Absent: the number keeps its value from one round
 * to the next.
 *
 * Every other variant is re-used unchanged from v14.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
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
  NumberVariableV14Schema,
} from "./variable.v14.schema";

export const NumberVariableV15Schema = NumberVariableV14Schema.extend({
  refresh: z.string().optional(),
});

export type NumberVariableV15 = z.infer<typeof NumberVariableV15Schema>;

/**
 * Discriminated union of all variable variants as of bypp v37. Narrow with
 * `variable.type`.
 */
export const VariableV15Schema = z.discriminatedUnion("type", [
  NumberVariableV15Schema,
  TextVariableV11Schema,
  BooleanVariableV11Schema,
  ChoiceVariableV11Schema,
  FormulaVariableV14Schema,
  RollVariableV11Schema,
  DataTableRefVariableV11Schema,
  DataTableLookupVariableV11Schema,
  ImageVariableV11Schema,
  DataTableDirectLookupVariableV11Schema,
  EntityRefVariableV11Schema,
  EntityLookupVariableV11Schema,
  EntitySpawnRefVariableV14Schema,
]);

export type VariableV15 = z.infer<typeof VariableV15Schema>;
