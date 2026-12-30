/**
 * An action's zones, as of **bypp format v48**: a zone may roll a random
 * table. A Spell rolls its 1d20; its "Fumble" outcome rolls "Magical
 * mishaps", and the row drawn says what goes wrong.
 *
 * `table` sits beside `roll` (`action-outcome.v45`), at the top of the action
 * and in any outcome's zone:
 *
 *  - `key` — never changes once written: the reserved attributes of the draw
 *    derive from it, like a roll's.
 *  - `label` — what the author calls the draw; empty, the table's own title
 *    names it.
 *  - `randomTableUid` — the table rolled.
 *
 * What was drawn is read by the formulas that may read a roll of the same
 * zone, under two reserved attributes, both texts:
 *
 *  - `system-action-table-text-<key>` — the text of the row drawn, that of
 *    the tables nested in it included.
 *  - `system-action-table-row-key-<key>` — the `key` of that row
 *    (`random-table.v48`), empty when it has none. Always a row of the table
 *    named here, never one of a nested table.
 *
 * So an outcome may ask that the row's key equals `sanity-loss`. Like a
 * roll's, they are never stored and never listed among a document's
 * variables. Everything else is v45's.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import {
  TranslatableTextV2Schema,
  type TranslatableTextV2,
} from "../mixins/translatable-text.v2.schema";
import { RandomTableUidSchema } from "../uid";
import {
  ActionOutcomeKindV45Schema,
  ActionRequirementV45Schema,
  type ActionOutcomeKindV45,
  type ActionRequirementV45,
  type ActionZoneV45,
} from "./action-outcome.v45.schema";
import {
  ActionRollV26Schema,
  VariableUpdateV26Schema,
} from "./variable.v10.schema";
import {
  ActionEntityListLineV42Schema,
  ActionListLineV42Schema,
} from "./variable.v18.schema";

export const ActionTableV48Schema = z.object({
  key: z.string(),
  label: z.string(),
  randomTableUid: RandomTableUidSchema,
});

export type ActionTableV48 = z.infer<typeof ActionTableV48Schema>;

export interface ActionZoneV48 extends Omit<ActionZoneV45, "outcomes"> {
  table?: ActionTableV48;
  outcomes?: ActionOutcomeV48[];
}

/** One outcome, named by its author: "Hit", "Critical", "10+". */
export interface ActionOutcomeV48 {
  label?: TranslatableTextV2;
  kind: ActionOutcomeKindV45;
  requirements?: ActionRequirementV45[];
  zone: ActionZoneV48;
}

export const ActionZoneV48Schema: z.ZodType<ActionZoneV48> = z.lazy(() =>
  z.object({
    roll: ActionRollV26Schema.optional(),
    table: ActionTableV48Schema.optional(),
    updates: z.array(VariableUpdateV26Schema).optional(),
    lists: z.array(ActionListLineV42Schema).optional(),
    entityLists: z.array(ActionEntityListLineV42Schema).optional(),
    log: z.string().optional(),
    outcomes: z.array(ActionOutcomeV48Schema).optional(),
  }),
);

export const ActionOutcomeV48Schema: z.ZodType<ActionOutcomeV48> = z.lazy(() =>
  z.object({
    label: TranslatableTextV2Schema.optional(),
    kind: ActionOutcomeKindV45Schema,
    requirements: z.array(ActionRequirementV45Schema).optional(),
    zone: ActionZoneV48Schema,
  }),
);

/**
 * What an action carries from v48: its whole tree, when it has outcomes or
 * rolls a table. Its top zone is still written flat beside it (`rolls`,
 * `updates`…), all but its table, which `zone` alone carries.
 */
export const withActionZoneV48 = { zone: ActionZoneV48Schema.optional() };
