/**
 * An action's outcomes, as **introduced in bypp format v45**.
 *
 * Up to v44 an action did one thing: its rolls, then its updates, lists and
 * message. From v45 it may branch on what it rolled: an Attack rolls 1d20,
 * then "Hit" if the result is 12 or more (with its damage roll), otherwise
 * "Miss".
 *
 * A zone is one step of an action: an optional roll, the same updates,
 * lists, entity lists and message as an action's (`variable.v18.schema`),
 * then its `outcomes[]`, each with a zone of its own, at any depth. Its
 * formulas read the rolls of every zone above it as an action's read its
 * rolls: `system-action-result-<key>`, `system-action-roll-<key>`.
 *
 * When the action runs, outcomes are read top to bottom:
 *
 *  - every `always` outcome is taken;
 *  - of the `requirements` ones, the first whose requirements all hold is
 *    taken; a requirement that cannot be read does not hold;
 *  - if none is, the `otherwise` one is taken.
 *
 * Then the same again inside each outcome taken. Only the zones taken apply
 * their parts.
 *
 * A requirement compares two formulas, HTML like every other formula of this
 * format: `left` `comparator` `right`. `contains` reads a list on the left
 * and an option on the right. `hidden`: the players see neither side.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import {
  TranslatableTextV2Schema,
  type TranslatableTextV2,
} from "../mixins/translatable-text.v2.schema";
import {
  ActionRollV26Schema,
  VariableUpdateV26Schema,
  type ActionRollV26,
  type VariableUpdateV26,
} from "./variable.v10.schema";
import {
  ActionEntityListLineV42Schema,
  ActionListLineV42Schema,
  type ActionEntityListLineV42,
  type ActionListLineV42,
} from "./variable.v18.schema";

export const ActionRequirementComparatorV45Schema = z.enum([
  "eq",
  "ne",
  "lt",
  "le",
  "gt",
  "ge",
  "contains",
]);

export type ActionRequirementComparatorV45 = z.infer<
  typeof ActionRequirementComparatorV45Schema
>;

export const ActionRequirementV45Schema = z.object({
  left: z.string(),
  comparator: ActionRequirementComparatorV45Schema,
  right: z.string(),
  hidden: z.boolean().optional(),
});

export type ActionRequirementV45 = z.infer<typeof ActionRequirementV45Schema>;

export const ActionOutcomeKindV45Schema = z.enum([
  "requirements",
  "otherwise",
  "always",
]);

export type ActionOutcomeKindV45 = z.infer<typeof ActionOutcomeKindV45Schema>;

export interface ActionZoneV45 {
  roll?: ActionRollV26;
  updates?: VariableUpdateV26[];
  lists?: ActionListLineV42[];
  entityLists?: ActionEntityListLineV42[];
  log?: string;
  outcomes?: ActionOutcomeV45[];
}

/** One outcome, named by its author: "Hit", "Critical", "10+". */
export interface ActionOutcomeV45 {
  label?: TranslatableTextV2;
  kind: ActionOutcomeKindV45;
  requirements?: ActionRequirementV45[];
  zone: ActionZoneV45;
}

export const ActionZoneV45Schema: z.ZodType<ActionZoneV45> = z.lazy(() =>
  z.object({
    roll: ActionRollV26Schema.optional(),
    updates: z.array(VariableUpdateV26Schema).optional(),
    lists: z.array(ActionListLineV42Schema).optional(),
    entityLists: z.array(ActionEntityListLineV42Schema).optional(),
    log: z.string().optional(),
    outcomes: z.array(ActionOutcomeV45Schema).optional(),
  }),
);

export const ActionOutcomeV45Schema: z.ZodType<ActionOutcomeV45> = z.lazy(() =>
  z.object({
    label: TranslatableTextV2Schema.optional(),
    kind: ActionOutcomeKindV45Schema,
    requirements: z.array(ActionRequirementV45Schema).optional(),
    zone: ActionZoneV45Schema,
  }),
);

/**
 * What an action carries from v45: its whole tree, when it has outcomes.
 * Its top zone is still written flat beside it (`rolls`, `updates`…), for
 * every reader before v45: such a reader runs the top and nothing else.
 */
export const withActionZoneV45 = { zone: ActionZoneV45Schema.optional() };
