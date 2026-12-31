/**
 * An action's zones, as of **bypp format v51**: a line on entities may say how
 * many. "Starting equipment" gives 20 Arrows, "Purchase" as many as the player
 * answers.
 *
 * `quantity` sits on a line of `entityLists` (`variable.v18`), at the top of
 * an action and in any outcome's zone. It is a formula, HTML with the same
 * spans as an update's: `20`, `$Level`, or `$?Quantity`, a prompt of the
 * action. It reads what the formula of an update reads, rolls and tables
 * included.
 *
 *  - It speaks of `system-inventory` alone, where items are given and taken
 *    one at a time: this says how many times, for each entity of the line. A
 *    countable item has its `system-quantity` moved by that many; any other
 *    has that many spawns made, or taken back.
 *  - Absent or blank: 1. A decimal result is rounded down; 0 or less does
 *    nothing.
 *  - Taking back more than there are takes them all, and the action goes on.
 *  - On any other attribute it is ignored: there an entity is given once,
 *    never twice, and taken back whole.
 *
 * Everything else is v48's.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import {
  TranslatableTextV2Schema,
  type TranslatableTextV2,
} from "../mixins/translatable-text.v2.schema";
import {
  ActionOutcomeKindV45Schema,
  ActionRequirementV45Schema,
  type ActionOutcomeKindV45,
  type ActionRequirementV45,
} from "./action-outcome.v45.schema";
import {
  ActionTableV48Schema,
  type ActionZoneV48,
} from "./action-outcome.v48.schema";
import {
  ActionRollV26Schema,
  VariableUpdateV26Schema,
} from "./variable.v10.schema";
import {
  ActionEntityListLineV42Schema,
  ActionListLineV42Schema,
} from "./variable.v18.schema";

export const ActionEntityListLineV51Schema =
  ActionEntityListLineV42Schema.extend({ quantity: z.string().optional() });

export type ActionEntityListLineV51 = z.infer<
  typeof ActionEntityListLineV51Schema
>;

export interface ActionZoneV51
  extends Omit<ActionZoneV48, "entityLists" | "outcomes"> {
  entityLists?: ActionEntityListLineV51[];
  outcomes?: ActionOutcomeV51[];
}

/** One outcome, named by its author: "Hit", "Critical", "10+". */
export interface ActionOutcomeV51 {
  label?: TranslatableTextV2;
  kind: ActionOutcomeKindV45;
  requirements?: ActionRequirementV45[];
  zone: ActionZoneV51;
}

export const ActionZoneV51Schema: z.ZodType<ActionZoneV51> = z.lazy(() =>
  z.object({
    roll: ActionRollV26Schema.optional(),
    table: ActionTableV48Schema.optional(),
    updates: z.array(VariableUpdateV26Schema).optional(),
    lists: z.array(ActionListLineV42Schema).optional(),
    entityLists: z.array(ActionEntityListLineV51Schema).optional(),
    log: z.string().optional(),
    outcomes: z.array(ActionOutcomeV51Schema).optional(),
  }),
);

export const ActionOutcomeV51Schema: z.ZodType<ActionOutcomeV51> = z.lazy(() =>
  z.object({
    label: TranslatableTextV2Schema.optional(),
    kind: ActionOutcomeKindV45Schema,
    requirements: z.array(ActionRequirementV45Schema).optional(),
    zone: ActionZoneV51Schema,
  }),
);

/** The two sections re-typed in v51, of a `roll` and of an entity's action. */
export const withEntityQuantityV51 = {
  entityLists: z.array(ActionEntityListLineV51Schema).optional(),
  zone: ActionZoneV51Schema.optional(),
};
