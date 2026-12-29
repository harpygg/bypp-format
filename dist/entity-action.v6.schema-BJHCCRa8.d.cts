import { V as VariableUid, b as VariableChoiceUid, j as DataTableRowUid, E as EntityUid, a as DatasetUid, aK as DatasetCategoryUid, h as DataTableUid, i as DataTableColumnUid, T as TagUid, aI as EntityActionUid } from './scene.v2.schema-BlaGs4B2.cjs';
import { z } from 'zod/v3';
import { A as ActionRollV26, V as VariableUpdateV26 } from './variable.v10.schema-46SPhmW2.cjs';
import { b as ActionListLineV42, A as ActionEntityListLineV42 } from './variable.v18.schema-DTnQ76LU.cjs';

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

/** What an action does as of v45: v44's sections, and its outcomes. */
declare const ActionSectionsV45Schema: z.ZodObject<{
    rolls: z.ZodOptional<z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        label: z.ZodString;
        diceFormula: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        diceFormula: string;
        key: string;
    }, {
        label: string;
        diceFormula: string;
        key: string;
    }>, "many">>;
    updates: z.ZodOptional<z.ZodArray<z.ZodObject<{
        variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        formula: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }, {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }>, "many">>;
    log: z.ZodOptional<z.ZodString>;
} & {
    lists: z.ZodOptional<z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<["add", "remove"]>;
        variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
    }, "strip", z.ZodTypeAny, {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }, {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }>, "many">>;
    entityLists: z.ZodOptional<z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<["add", "remove"]>;
        variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        entityUids: z.ZodArray<z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>, "many">;
    }, "strip", z.ZodTypeAny, {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }, {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }>, "many">>;
} & {
    prompts: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"number">;
        defaultNumber: z.ZodOptional<z.ZodNumber>;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    }, {
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"boolean">;
        defaultBoolean: z.ZodOptional<z.ZodBoolean>;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    }, {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"text">;
        defaultValue: z.ZodOptional<z.ZodString>;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    }, {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"choice">;
        options: z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            label: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            label: string;
            key: string;
        }, {
            label: string;
            key: string;
        }>, "many">;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    }, {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    }>]>, "many">>;
} & {
    zone: z.ZodOptional<z.ZodType<ActionZoneV45, z.ZodTypeDef, ActionZoneV45>>;
}, "strip", z.ZodTypeAny, {
    rolls?: {
        label: string;
        diceFormula: string;
        key: string;
    }[] | undefined;
    updates?: {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }[] | undefined;
    log?: string | undefined;
    lists?: {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }[] | undefined;
    entityLists?: {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }[] | undefined;
    zone?: ActionZoneV45 | undefined;
    prompts?: ({
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    } | {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    } | {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    } | {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    })[] | undefined;
}, {
    rolls?: {
        label: string;
        diceFormula: string;
        key: string;
    }[] | undefined;
    updates?: {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }[] | undefined;
    log?: string | undefined;
    lists?: {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }[] | undefined;
    entityLists?: {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }[] | undefined;
    zone?: ActionZoneV45 | undefined;
    prompts?: ({
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    } | {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    } | {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    } | {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    })[] | undefined;
}>;
type ActionSectionsV45 = z.infer<typeof ActionSectionsV45Schema>;
declare const RollVariableV20Schema: z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"roll">;
    diceFormula: z.ZodOptional<z.ZodString>;
    depsVariablesUid: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    visual: z.ZodOptional<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
        type: z.ZodLiteral<"awesome">;
        icon: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        type: "awesome";
        icon: string;
    }, {
        type: "awesome";
        icon: string;
    }>, z.ZodObject<{
        type: z.ZodLiteral<"compo">;
        icons: z.ZodRecord<z.ZodString, z.ZodObject<{
            icon: z.ZodNullable<z.ZodString>;
            size: z.ZodOptional<z.ZodNumber>;
            rotate: z.ZodOptional<z.ZodNumber>;
            revert: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    }, {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    }>]>>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    icon: z.ZodOptional<z.ZodString>;
    rolls: z.ZodOptional<z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        label: z.ZodString;
        diceFormula: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        diceFormula: string;
        key: string;
    }, {
        label: string;
        diceFormula: string;
        key: string;
    }>, "many">>;
    updates: z.ZodOptional<z.ZodArray<z.ZodObject<{
        variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        formula: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }, {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }>, "many">>;
    log: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    lists: z.ZodOptional<z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<["add", "remove"]>;
        variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
    }, "strip", z.ZodTypeAny, {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }, {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }>, "many">>;
    entityLists: z.ZodOptional<z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<["add", "remove"]>;
        variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        entityUids: z.ZodArray<z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>, "many">;
    }, "strip", z.ZodTypeAny, {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }, {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }>, "many">>;
} & {
    prompts: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"number">;
        defaultNumber: z.ZodOptional<z.ZodNumber>;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    }, {
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"boolean">;
        defaultBoolean: z.ZodOptional<z.ZodBoolean>;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    }, {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"text">;
        defaultValue: z.ZodOptional<z.ZodString>;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    }, {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"choice">;
        options: z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            label: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            label: string;
            key: string;
        }, {
            label: string;
            key: string;
        }>, "many">;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    }, {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    }>]>, "many">>;
} & {
    zone: z.ZodOptional<z.ZodType<ActionZoneV45, z.ZodTypeDef, ActionZoneV45>>;
}, "strip", z.ZodTypeAny, {
    type: "roll";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    depsVariablesUid?: VariableUid[] | undefined;
    diceFormula?: string | undefined;
    visual?: {
        type: "awesome";
        icon: string;
    } | {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    } | undefined;
    hue?: number | null | undefined;
    rolls?: {
        label: string;
        diceFormula: string;
        key: string;
    }[] | undefined;
    updates?: {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }[] | undefined;
    log?: string | undefined;
    lists?: {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    entityLists?: {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }[] | undefined;
    zone?: ActionZoneV45 | undefined;
    prompts?: ({
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    } | {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    } | {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    } | {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    })[] | undefined;
}, {
    type: "roll";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    depsVariablesUid?: VariableUid[] | undefined;
    diceFormula?: string | undefined;
    visual?: {
        type: "awesome";
        icon: string;
    } | {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    } | undefined;
    hue?: number | null | undefined;
    rolls?: {
        label: string;
        diceFormula: string;
        key: string;
    }[] | undefined;
    updates?: {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }[] | undefined;
    log?: string | undefined;
    lists?: {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    entityLists?: {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }[] | undefined;
    zone?: ActionZoneV45 | undefined;
    prompts?: ({
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    } | {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    } | {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    } | {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    })[] | undefined;
}>;
type RollVariableV20 = z.infer<typeof RollVariableV20Schema>;
/**
 * Discriminated union of all variable variants as of bypp v45. Narrow with
 * `variable.type`.
 */
declare const VariableV20Schema: z.ZodDiscriminatedUnion<"type", [z.ZodObject<Omit<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"number">;
    defaultValue: z.ZodOptional<z.ZodNumber>;
    min: z.ZodOptional<z.ZodNumber>;
    max: z.ZodOptional<z.ZodNumber>;
    step: z.ZodOptional<z.ZodNumber>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
} & {
    maxVariable: z.ZodOptional<z.ZodNullable<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>>;
} & {
    gameDisplay: z.ZodOptional<z.ZodObject<{
        color: z.ZodString;
        icon: z.ZodOptional<z.ZodString>;
        audience: z.ZodOptional<z.ZodString>;
        pipsIcon: z.ZodOptional<z.ZodString>;
        strip: z.ZodOptional<z.ZodObject<{
            kind: z.ZodString;
            visibility: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            kind: string;
            visibility: string;
        }, {
            kind: string;
            visibility: string;
        }>>;
        token: z.ZodOptional<z.ZodObject<{
            kind: z.ZodString;
            visibility: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            kind: string;
            visibility: string;
        }, {
            kind: string;
            visibility: string;
        }>>;
        portrait: z.ZodOptional<z.ZodObject<{
            kind: z.ZodString;
            place: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            place: string;
            kind: string;
        }, {
            place: string;
            kind: string;
        }>>;
    }, "strip", z.ZodTypeAny, {
        color: string;
        strip?: {
            kind: string;
            visibility: string;
        } | undefined;
        icon?: string | undefined;
        audience?: string | undefined;
        pipsIcon?: string | undefined;
        token?: {
            kind: string;
            visibility: string;
        } | undefined;
        portrait?: {
            place: string;
            kind: string;
        } | undefined;
    }, {
        color: string;
        strip?: {
            kind: string;
            visibility: string;
        } | undefined;
        icon?: string | undefined;
        audience?: string | undefined;
        pipsIcon?: string | undefined;
        token?: {
            kind: string;
            visibility: string;
        } | undefined;
        portrait?: {
            place: string;
            kind: string;
        } | undefined;
    }>>;
} & {
    refresh: z.ZodOptional<z.ZodString>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
}, "gameDisplay">, "strip", z.ZodTypeAny, {
    type: "number";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    min?: number | undefined;
    max?: number | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    defaultValue?: number | undefined;
    maxVariable?: VariableUid | null | undefined;
    step?: number | undefined;
    refresh?: string | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}, {
    type: "number";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    min?: number | undefined;
    max?: number | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    defaultValue?: number | undefined;
    maxVariable?: VariableUid | null | undefined;
    step?: number | undefined;
    refresh?: string | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"text">;
    maxChars: z.ZodOptional<z.ZodNumber>;
    defaultValue: z.ZodOptional<z.ZodString>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
}, "strip", z.ZodTypeAny, {
    type: "text";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    defaultValue?: string | undefined;
    maxChars?: number | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}, {
    type: "text";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    defaultValue?: string | undefined;
    maxChars?: number | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"boolean">;
    defaultValue: z.ZodOptional<z.ZodBoolean>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
}, "strip", z.ZodTypeAny, {
    type: "boolean";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    defaultValue?: boolean | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}, {
    type: "boolean";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    defaultValue?: boolean | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"choice">;
    isMultiple: z.ZodOptional<z.ZodBoolean>;
    hasNumericValue: z.ZodOptional<z.ZodBoolean>;
    hasIcon: z.ZodOptional<z.ZodBoolean>;
    defaultOptionUids: z.ZodOptional<z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">>;
    icon: z.ZodOptional<z.ZodString>;
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
} & {
    options: z.ZodOptional<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>;
        icon: z.ZodOptional<z.ZodString>;
        value: z.ZodOptional<z.ZodNumber>;
    } & {
        label: z.ZodRecord<z.ZodString, z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "VariableChoiceUid" | undefined;
        };
        label: Record<string, string>;
        value?: number | undefined;
        icon?: string | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "VariableChoiceUid" | undefined;
        };
        label: Record<string, string>;
        value?: number | undefined;
        icon?: string | undefined;
    }>, "many">>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
}, "strip", z.ZodTypeAny, {
    type: "choice";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    options?: {
        uid: string & {
            readonly __bypp_flavor?: "VariableChoiceUid" | undefined;
        };
        label: Record<string, string>;
        value?: number | undefined;
        icon?: string | undefined;
    }[] | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    isMultiple?: boolean | undefined;
    hasNumericValue?: boolean | undefined;
    hasIcon?: boolean | undefined;
    defaultOptionUids?: VariableChoiceUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}, {
    type: "choice";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    options?: {
        uid: string & {
            readonly __bypp_flavor?: "VariableChoiceUid" | undefined;
        };
        label: Record<string, string>;
        value?: number | undefined;
        icon?: string | undefined;
    }[] | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    isMultiple?: boolean | undefined;
    hasNumericValue?: boolean | undefined;
    hasIcon?: boolean | undefined;
    defaultOptionUids?: VariableChoiceUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}>, z.ZodObject<Omit<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"formula">;
    formula: z.ZodOptional<z.ZodString>;
    depsVariablesUid: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
} & {
    gameDisplay: z.ZodOptional<z.ZodObject<{
        color: z.ZodString;
        icon: z.ZodOptional<z.ZodString>;
        audience: z.ZodOptional<z.ZodString>;
        pipsIcon: z.ZodOptional<z.ZodString>;
        strip: z.ZodOptional<z.ZodObject<{
            kind: z.ZodString;
            visibility: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            kind: string;
            visibility: string;
        }, {
            kind: string;
            visibility: string;
        }>>;
        token: z.ZodOptional<z.ZodObject<{
            kind: z.ZodString;
            visibility: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            kind: string;
            visibility: string;
        }, {
            kind: string;
            visibility: string;
        }>>;
        portrait: z.ZodOptional<z.ZodObject<{
            kind: z.ZodString;
            place: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            place: string;
            kind: string;
        }, {
            place: string;
            kind: string;
        }>>;
    } & {
        max: z.ZodOptional<z.ZodNumber>;
        maxVariable: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    }, "strip", z.ZodTypeAny, {
        color: string;
        strip?: {
            kind: string;
            visibility: string;
        } | undefined;
        max?: number | undefined;
        icon?: string | undefined;
        maxVariable?: VariableUid | undefined;
        audience?: string | undefined;
        pipsIcon?: string | undefined;
        token?: {
            kind: string;
            visibility: string;
        } | undefined;
        portrait?: {
            place: string;
            kind: string;
        } | undefined;
    }, {
        color: string;
        strip?: {
            kind: string;
            visibility: string;
        } | undefined;
        max?: number | undefined;
        icon?: string | undefined;
        maxVariable?: VariableUid | undefined;
        audience?: string | undefined;
        pipsIcon?: string | undefined;
        token?: {
            kind: string;
            visibility: string;
        } | undefined;
        portrait?: {
            place: string;
            kind: string;
        } | undefined;
    }>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
}, "gameDisplay">, "strip", z.ZodTypeAny, {
    type: "formula";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    formula?: string | undefined;
    depsVariablesUid?: VariableUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}, {
    type: "formula";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    formula?: string | undefined;
    depsVariablesUid?: VariableUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"roll">;
    diceFormula: z.ZodOptional<z.ZodString>;
    depsVariablesUid: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    visual: z.ZodOptional<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
        type: z.ZodLiteral<"awesome">;
        icon: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        type: "awesome";
        icon: string;
    }, {
        type: "awesome";
        icon: string;
    }>, z.ZodObject<{
        type: z.ZodLiteral<"compo">;
        icons: z.ZodRecord<z.ZodString, z.ZodObject<{
            icon: z.ZodNullable<z.ZodString>;
            size: z.ZodOptional<z.ZodNumber>;
            rotate: z.ZodOptional<z.ZodNumber>;
            revert: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    }, {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    }>]>>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    icon: z.ZodOptional<z.ZodString>;
    rolls: z.ZodOptional<z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        label: z.ZodString;
        diceFormula: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        diceFormula: string;
        key: string;
    }, {
        label: string;
        diceFormula: string;
        key: string;
    }>, "many">>;
    updates: z.ZodOptional<z.ZodArray<z.ZodObject<{
        variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        formula: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }, {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }>, "many">>;
    log: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    lists: z.ZodOptional<z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<["add", "remove"]>;
        variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
    }, "strip", z.ZodTypeAny, {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }, {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }>, "many">>;
    entityLists: z.ZodOptional<z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<["add", "remove"]>;
        variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        entityUids: z.ZodArray<z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>, "many">;
    }, "strip", z.ZodTypeAny, {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }, {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }>, "many">>;
} & {
    prompts: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"number">;
        defaultNumber: z.ZodOptional<z.ZodNumber>;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    }, {
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"boolean">;
        defaultBoolean: z.ZodOptional<z.ZodBoolean>;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    }, {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"text">;
        defaultValue: z.ZodOptional<z.ZodString>;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    }, {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"choice">;
        options: z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            label: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            label: string;
            key: string;
        }, {
            label: string;
            key: string;
        }>, "many">;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    }, {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    }>]>, "many">>;
} & {
    zone: z.ZodOptional<z.ZodType<ActionZoneV45, z.ZodTypeDef, ActionZoneV45>>;
}, "strip", z.ZodTypeAny, {
    type: "roll";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    depsVariablesUid?: VariableUid[] | undefined;
    diceFormula?: string | undefined;
    visual?: {
        type: "awesome";
        icon: string;
    } | {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    } | undefined;
    hue?: number | null | undefined;
    rolls?: {
        label: string;
        diceFormula: string;
        key: string;
    }[] | undefined;
    updates?: {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }[] | undefined;
    log?: string | undefined;
    lists?: {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    entityLists?: {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }[] | undefined;
    zone?: ActionZoneV45 | undefined;
    prompts?: ({
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    } | {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    } | {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    } | {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    })[] | undefined;
}, {
    type: "roll";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    depsVariablesUid?: VariableUid[] | undefined;
    diceFormula?: string | undefined;
    visual?: {
        type: "awesome";
        icon: string;
    } | {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    } | undefined;
    hue?: number | null | undefined;
    rolls?: {
        label: string;
        diceFormula: string;
        key: string;
    }[] | undefined;
    updates?: {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }[] | undefined;
    log?: string | undefined;
    lists?: {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    entityLists?: {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }[] | undefined;
    zone?: ActionZoneV45 | undefined;
    prompts?: ({
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    } | {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    } | {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    } | {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    })[] | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"dataTableRef">;
    dataTableUid: z.ZodOptional<z.ZodType<DataTableUid, z.ZodTypeDef, DataTableUid>>;
    labelColumnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
    valueColumnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
    iconColumnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
    isMultiple: z.ZodOptional<z.ZodBoolean>;
    defaultRowUids: z.ZodOptional<z.ZodArray<z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>, "many">>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
}, "strip", z.ZodTypeAny, {
    type: "dataTableRef";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    isMultiple?: boolean | undefined;
    dataTableUid?: DataTableUid | undefined;
    labelColumnUid?: DataTableColumnUid | undefined;
    valueColumnUid?: DataTableColumnUid | undefined;
    iconColumnUid?: DataTableColumnUid | undefined;
    defaultRowUids?: DataTableRowUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}, {
    type: "dataTableRef";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    isMultiple?: boolean | undefined;
    dataTableUid?: DataTableUid | undefined;
    labelColumnUid?: DataTableColumnUid | undefined;
    valueColumnUid?: DataTableColumnUid | undefined;
    iconColumnUid?: DataTableColumnUid | undefined;
    defaultRowUids?: DataTableRowUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"dataTableLookup">;
    sourceVariableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    dataTableUid: z.ZodOptional<z.ZodType<DataTableUid, z.ZodTypeDef, DataTableUid>>;
    columnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
    chainedLabelColumnUids: z.ZodOptional<z.ZodArray<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>, "many">>;
    multiAggregator: z.ZodOptional<z.ZodEnum<["concat", "sum", "avg", "min", "max"]>>;
    multiSeparator: z.ZodOptional<z.ZodString>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
}, "strip", z.ZodTypeAny, {
    type: "dataTableLookup";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    dataTableUid?: DataTableUid | undefined;
    columnUid?: DataTableColumnUid | undefined;
    chainedLabelColumnUids?: DataTableColumnUid[] | undefined;
    multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
    multiSeparator?: string | undefined;
    sourceVariableUid?: VariableUid | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}, {
    type: "dataTableLookup";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    dataTableUid?: DataTableUid | undefined;
    columnUid?: DataTableColumnUid | undefined;
    chainedLabelColumnUids?: DataTableColumnUid[] | undefined;
    multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
    multiSeparator?: string | undefined;
    sourceVariableUid?: VariableUid | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"image">;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
}, "strip", z.ZodTypeAny, {
    type: "image";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}, {
    type: "image";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"dataTableDirectLookup">;
    dataTableUid: z.ZodOptional<z.ZodType<DataTableUid, z.ZodTypeDef, DataTableUid>>;
    columnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
    rowUids: z.ZodOptional<z.ZodArray<z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>, "many">>;
    chainedLabelColumnUids: z.ZodOptional<z.ZodArray<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>, "many">>;
    multiAggregator: z.ZodOptional<z.ZodEnum<["concat", "sum", "avg", "min", "max"]>>;
    multiSeparator: z.ZodOptional<z.ZodString>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
}, "strip", z.ZodTypeAny, {
    type: "dataTableDirectLookup";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    dataTableUid?: DataTableUid | undefined;
    columnUid?: DataTableColumnUid | undefined;
    chainedLabelColumnUids?: DataTableColumnUid[] | undefined;
    multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
    multiSeparator?: string | undefined;
    rowUids?: DataTableRowUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}, {
    type: "dataTableDirectLookup";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    dataTableUid?: DataTableUid | undefined;
    columnUid?: DataTableColumnUid | undefined;
    chainedLabelColumnUids?: DataTableColumnUid[] | undefined;
    multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
    multiSeparator?: string | undefined;
    rowUids?: DataTableRowUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    icon: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"entityRef">;
    sourceVariableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    targetsTypes: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    targetsTags: z.ZodOptional<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    targetTagsGroup: z.ZodOptional<z.ZodEnum<["every", "some"]>>;
    max: z.ZodOptional<z.ZodNumber>;
    maxVariable: z.ZodOptional<z.ZodNullable<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
}, "strip", z.ZodTypeAny, {
    type: "entityRef";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    max?: number | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    targetTagsGroup?: "every" | "some" | undefined;
    sourceVariableUid?: VariableUid | undefined;
    maxVariable?: VariableUid | null | undefined;
    targetsTypes?: string[] | undefined;
    targetsTags?: TagUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}, {
    type: "entityRef";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    max?: number | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    targetTagsGroup?: "every" | "some" | undefined;
    sourceVariableUid?: VariableUid | undefined;
    maxVariable?: VariableUid | null | undefined;
    targetsTypes?: string[] | undefined;
    targetsTags?: TagUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    icon: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"entityLookup">;
    sourceVariableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    keyVariableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    labelVariableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    multiAggregator: z.ZodOptional<z.ZodEnum<["concat", "sum", "avg", "min", "max"]>>;
    multiSeparator: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
}, "strip", z.ZodTypeAny, {
    type: "entityLookup";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
    multiSeparator?: string | undefined;
    sourceVariableUid?: VariableUid | undefined;
    keyVariableUid?: VariableUid | undefined;
    labelVariableUid?: VariableUid | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}, {
    type: "entityLookup";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
    multiSeparator?: string | undefined;
    sourceVariableUid?: VariableUid | undefined;
    keyVariableUid?: VariableUid | undefined;
    labelVariableUid?: VariableUid | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    icon: z.ZodOptional<z.ZodString>;
    sourceVariableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    targetsTypes: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    targetsTags: z.ZodOptional<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    targetTagsGroup: z.ZodOptional<z.ZodEnum<["every", "some"]>>;
    max: z.ZodOptional<z.ZodNumber>;
    maxVariable: z.ZodOptional<z.ZodNullable<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>>;
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
} & {
    type: z.ZodLiteral<"entitySpawnRef">;
} & {
    gameDisplay: z.ZodOptional<z.ZodObject<{
        places: z.ZodOptional<z.ZodObject<{
            strip: z.ZodOptional<z.ZodString>;
            token: z.ZodOptional<z.ZodString>;
            portrait: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            strip?: string | undefined;
            token?: string | undefined;
            portrait?: boolean | undefined;
        }, {
            strip?: string | undefined;
            token?: string | undefined;
            portrait?: boolean | undefined;
        }>>;
        audience: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        audience?: string | undefined;
        places?: {
            strip?: string | undefined;
            token?: string | undefined;
            portrait?: boolean | undefined;
        } | undefined;
    }, {
        audience?: string | undefined;
        places?: {
            strip?: string | undefined;
            token?: string | undefined;
            portrait?: boolean | undefined;
        } | undefined;
    }>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
}, "strip", z.ZodTypeAny, {
    type: "entitySpawnRef";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    max?: number | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    targetTagsGroup?: "every" | "some" | undefined;
    sourceVariableUid?: VariableUid | undefined;
    maxVariable?: VariableUid | null | undefined;
    targetsTypes?: string[] | undefined;
    targetsTags?: TagUid[] | undefined;
    gameDisplay?: {
        audience?: string | undefined;
        places?: {
            strip?: string | undefined;
            token?: string | undefined;
            portrait?: boolean | undefined;
        } | undefined;
    } | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}, {
    type: "entitySpawnRef";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    max?: number | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    targetTagsGroup?: "every" | "some" | undefined;
    sourceVariableUid?: VariableUid | undefined;
    maxVariable?: VariableUid | null | undefined;
    targetsTypes?: string[] | undefined;
    targetsTags?: TagUid[] | undefined;
    gameDisplay?: {
        audience?: string | undefined;
        places?: {
            strip?: string | undefined;
            token?: string | undefined;
            portrait?: boolean | undefined;
        } | undefined;
    } | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}>]>;
type VariableV20 = z.infer<typeof VariableV20Schema>;

declare const EntityActionV6Schema: z.ZodObject<{
    uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
    label: z.ZodRecord<z.ZodString, z.ZodString>;
    visual: z.ZodOptional<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
        type: z.ZodLiteral<"awesome">;
        icon: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        type: "awesome";
        icon: string;
    }, {
        type: "awesome";
        icon: string;
    }>, z.ZodObject<{
        type: z.ZodLiteral<"compo">;
        icons: z.ZodRecord<z.ZodString, z.ZodObject<{
            icon: z.ZodNullable<z.ZodString>;
            size: z.ZodOptional<z.ZodNumber>;
            rotate: z.ZodOptional<z.ZodNumber>;
            revert: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    }, {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    }>]>>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    diceFormula: z.ZodOptional<z.ZodString>;
    rolls: z.ZodOptional<z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        label: z.ZodString;
        diceFormula: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        diceFormula: string;
        key: string;
    }, {
        label: string;
        diceFormula: string;
        key: string;
    }>, "many">>;
    updates: z.ZodOptional<z.ZodArray<z.ZodObject<{
        variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        formula: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }, {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }>, "many">>;
    log: z.ZodOptional<z.ZodString>;
} & {
    type: z.ZodOptional<z.ZodLiteral<"roll">>;
} & {
    lists: z.ZodOptional<z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<["add", "remove"]>;
        variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
    }, "strip", z.ZodTypeAny, {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }, {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }>, "many">>;
    entityLists: z.ZodOptional<z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<["add", "remove"]>;
        variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        entityUids: z.ZodArray<z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>, "many">;
    }, "strip", z.ZodTypeAny, {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }, {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }>, "many">>;
} & {
    prompts: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"number">;
        defaultNumber: z.ZodOptional<z.ZodNumber>;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    }, {
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"boolean">;
        defaultBoolean: z.ZodOptional<z.ZodBoolean>;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    }, {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"text">;
        defaultValue: z.ZodOptional<z.ZodString>;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    }, {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"choice">;
        options: z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            label: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            label: string;
            key: string;
        }, {
            label: string;
            key: string;
        }>, "many">;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    }, {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    }>]>, "many">>;
} & {
    zone: z.ZodOptional<z.ZodType<ActionZoneV45, z.ZodTypeDef, ActionZoneV45>>;
}, "strip", z.ZodTypeAny, {
    uid: string & {
        readonly __bypp_flavor?: "EntityActionUid" | undefined;
    };
    label: Record<string, string>;
    type?: "roll" | undefined;
    diceFormula?: string | undefined;
    visual?: {
        type: "awesome";
        icon: string;
    } | {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    } | undefined;
    hue?: number | null | undefined;
    rolls?: {
        label: string;
        diceFormula: string;
        key: string;
    }[] | undefined;
    updates?: {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }[] | undefined;
    log?: string | undefined;
    lists?: {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }[] | undefined;
    entityLists?: {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }[] | undefined;
    zone?: ActionZoneV45 | undefined;
    prompts?: ({
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    } | {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    } | {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    } | {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    })[] | undefined;
}, {
    uid: string & {
        readonly __bypp_flavor?: "EntityActionUid" | undefined;
    };
    label: Record<string, string>;
    type?: "roll" | undefined;
    diceFormula?: string | undefined;
    visual?: {
        type: "awesome";
        icon: string;
    } | {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    } | undefined;
    hue?: number | null | undefined;
    rolls?: {
        label: string;
        diceFormula: string;
        key: string;
    }[] | undefined;
    updates?: {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }[] | undefined;
    log?: string | undefined;
    lists?: {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }[] | undefined;
    entityLists?: {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }[] | undefined;
    zone?: ActionZoneV45 | undefined;
    prompts?: ({
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    } | {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    } | {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    } | {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    })[] | undefined;
}>;
type EntityActionV6 = z.infer<typeof EntityActionV6Schema>;

export { type ActionOutcomeV45 as A, type EntityActionV6 as E, type RollVariableV20 as R, type TranslatableTextV2 as T, type VariableV20 as V, type ActionOutcomeKindV45 as a, ActionOutcomeKindV45Schema as b, ActionOutcomeV45Schema as c, type ActionRequirementV45 as d, type ActionRequirementComparatorV45 as e, ActionRequirementComparatorV45Schema as f, ActionRequirementV45Schema as g, type ActionSectionsV45 as h, ActionSectionsV45Schema as i, type ActionZoneV45 as j, ActionZoneV45Schema as k, EntityActionV6Schema as l, RollVariableV20Schema as m, TranslatableTextV2Schema as n, VariableV20Schema as o };
