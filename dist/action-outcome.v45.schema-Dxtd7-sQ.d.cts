import { z } from 'zod/v3';
import { A as ActionRollV26, V as VariableUpdateV26 } from './variable.v10.schema-DxSrHXm1.cjs';
import { b as ActionListLineV42, A as ActionEntityListLineV42 } from './variable.v18.schema-uH4OM39l.cjs';

/**
 * A record of locale-keyed strings. Used for content shipped across languages
 * (data-table column labels, translatable-text cell values, etc.).
 *
 * Introduced in bypp v2 alongside data-tables.
 *
 * Example: `{ en: "Wizard", fr: "Magicien", de: "Magier" }`
 */
declare const TranslatableTextV2Schema: z.ZodRecord<z.ZodString, z.ZodString>;
type TranslatableTextV2 = z.infer<typeof TranslatableTextV2Schema>;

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

declare const ActionRequirementComparatorV45Schema: z.ZodEnum<["eq", "ne", "lt", "le", "gt", "ge", "contains"]>;
type ActionRequirementComparatorV45 = z.infer<typeof ActionRequirementComparatorV45Schema>;
declare const ActionRequirementV45Schema: z.ZodObject<{
    left: z.ZodString;
    comparator: z.ZodEnum<["eq", "ne", "lt", "le", "gt", "ge", "contains"]>;
    right: z.ZodString;
    hidden: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    left: string;
    comparator: "eq" | "ne" | "lt" | "le" | "gt" | "ge" | "contains";
    right: string;
    hidden?: boolean | undefined;
}, {
    left: string;
    comparator: "eq" | "ne" | "lt" | "le" | "gt" | "ge" | "contains";
    right: string;
    hidden?: boolean | undefined;
}>;
type ActionRequirementV45 = z.infer<typeof ActionRequirementV45Schema>;
declare const ActionOutcomeKindV45Schema: z.ZodEnum<["requirements", "otherwise", "always"]>;
type ActionOutcomeKindV45 = z.infer<typeof ActionOutcomeKindV45Schema>;
interface ActionZoneV45 {
    roll?: ActionRollV26;
    updates?: VariableUpdateV26[];
    lists?: ActionListLineV42[];
    entityLists?: ActionEntityListLineV42[];
    log?: string;
    outcomes?: ActionOutcomeV45[];
}
/** One outcome, named by its author: "Hit", "Critical", "10+". */
interface ActionOutcomeV45 {
    label?: TranslatableTextV2;
    kind: ActionOutcomeKindV45;
    requirements?: ActionRequirementV45[];
    zone: ActionZoneV45;
}
declare const ActionZoneV45Schema: z.ZodType<ActionZoneV45>;
declare const ActionOutcomeV45Schema: z.ZodType<ActionOutcomeV45>;

export { type ActionOutcomeKindV45 as A, type TranslatableTextV2 as T, ActionOutcomeKindV45Schema as a, type ActionOutcomeV45 as b, ActionOutcomeV45Schema as c, type ActionRequirementV45 as d, type ActionRequirementComparatorV45 as e, ActionRequirementComparatorV45Schema as f, ActionRequirementV45Schema as g, type ActionZoneV45 as h, ActionZoneV45Schema as i, TranslatableTextV2Schema as j };
