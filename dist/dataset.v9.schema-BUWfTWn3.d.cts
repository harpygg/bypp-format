import { R as RandomTableUid, V as VariableUid, b as VariableChoiceUid, j as DataTableRowUid, E as EntityUid, a as DatasetUid, aG as DatasetCategoryUid, h as DataTableUid, i as DataTableColumnUid, T as TagUid, aE as EntityActionUid, A as AssetUid, P as PageUid, S as SheetUid, a0 as EntitySubtypeUid, _ as EntitySpawnUid, Y as EntityModeUid, aF as ArtistUid, c as SceneUid, d as RandomTableRowUid, W as WidgetUid } from './scene.v2.schema-CNpyUn91.cjs';
import { z } from 'zod/v3';
import { h as ActionZoneV45, T as TranslatableTextV2, A as ActionOutcomeKindV45, d as ActionRequirementV45 } from './action-outcome.v45.schema-Dxtd7-sQ.cjs';

declare const ActionTableV48Schema: z.ZodObject<{
    key: z.ZodString;
    label: z.ZodString;
    randomTableUid: z.ZodType<RandomTableUid, z.ZodTypeDef, RandomTableUid>;
}, "strip", z.ZodTypeAny, {
    randomTableUid: string & {
        readonly __bypp_flavor?: "RandomTableUid" | undefined;
    };
    label: string;
    key: string;
}, {
    randomTableUid: string & {
        readonly __bypp_flavor?: "RandomTableUid" | undefined;
    };
    label: string;
    key: string;
}>;
type ActionTableV48 = z.infer<typeof ActionTableV48Schema>;
interface ActionZoneV48 extends Omit<ActionZoneV45, "outcomes"> {
    table?: ActionTableV48;
    outcomes?: ActionOutcomeV48[];
}
/** One outcome, named by its author: "Hit", "Critical", "10+". */
interface ActionOutcomeV48 {
    label?: TranslatableTextV2;
    kind: ActionOutcomeKindV45;
    requirements?: ActionRequirementV45[];
    zone: ActionZoneV48;
}
declare const ActionZoneV48Schema: z.ZodType<ActionZoneV48>;
declare const ActionOutcomeV48Schema: z.ZodType<ActionOutcomeV48>;

/** What an action does as of v48: v45's sections, and the tables it rolls. */
declare const ActionSectionsV48Schema: z.ZodObject<{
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
    zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
    zone?: ActionZoneV48 | undefined;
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
    zone?: ActionZoneV48 | undefined;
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
type ActionSectionsV48 = z.infer<typeof ActionSectionsV48Schema>;
declare const RollVariableV21Schema: z.ZodObject<{
    type: z.ZodLiteral<"roll">;
    name: z.ZodString;
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    depsVariablesUid: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    diceFormula: z.ZodOptional<z.ZodString>;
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
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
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
    zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
    zone?: ActionZoneV48 | undefined;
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
    zone?: ActionZoneV48 | undefined;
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
type RollVariableV21 = z.infer<typeof RollVariableV21Schema>;
/**
 * Discriminated union of all variable variants as of bypp v48. Narrow with
 * `variable.type`.
 */
declare const VariableV21Schema: z.ZodDiscriminatedUnion<"type", [z.ZodObject<Omit<Omit<{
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
}>, z.ZodObject<{
    type: z.ZodLiteral<"roll">;
    name: z.ZodString;
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    depsVariablesUid: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    diceFormula: z.ZodOptional<z.ZodString>;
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
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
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
    zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
    zone?: ActionZoneV48 | undefined;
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
    zone?: ActionZoneV48 | undefined;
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
type VariableV21 = z.infer<typeof VariableV21Schema>;

declare const EntityActionV7Schema: z.ZodObject<{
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
    type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
    zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
    zone?: ActionZoneV48 | undefined;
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
    zone?: ActionZoneV48 | undefined;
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
type EntityActionV7 = z.infer<typeof EntityActionV7Schema>;

declare const EntityBaseV18Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}, {
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}>;
type EntityBaseV18 = z.infer<typeof EntityBaseV18Schema>;
declare const CharacterEntityV18Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    type: z.ZodLiteral<"character">;
    activeModes: z.ZodOptional<z.ZodArray<z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "character";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
    activeModes?: EntityModeUid[] | undefined;
}, {
    type: "character";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
    activeModes?: EntityModeUid[] | undefined;
}>;
declare const CreatureEntityV18Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    type: z.ZodLiteral<"creature">;
    unique: z.ZodOptional<z.ZodLiteral<true>>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "creature";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
    unique?: true | undefined;
}, {
    type: "creature";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
    unique?: true | undefined;
}>;
declare const GroupEntityV18Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    type: z.ZodLiteral<"group">;
    ranks: z.ZodDefault<z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        characters: z.ZodArray<z.ZodObject<{
            entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            label: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }, {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        label: string;
        characters: {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }[];
    }, {
        label: string;
        characters: {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }[];
    }>, "many">>;
    charactersUids: z.ZodDefault<z.ZodArray<z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "group";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    ranks: {
        label: string;
        characters: {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }[];
    }[];
    charactersUids: EntityUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}, {
    type: "group";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    ranks?: {
        label: string;
        characters: {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }[];
    }[] | undefined;
    charactersUids?: EntityUid[] | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}>;
declare const PlaceEntityV18Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    scenesUids: z.ZodDefault<z.ZodArray<z.ZodType<SceneUid, z.ZodTypeDef, SceneUid>, "many">>;
    type: z.ZodLiteral<"place">;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "place";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    scenesUids: SceneUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}, {
    type: "place";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    scenesUids?: SceneUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}>;
declare const ItemEntityV18Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    type: z.ZodLiteral<"item">;
    unique: z.ZodOptional<z.ZodLiteral<true>>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "item";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
    unique?: true | undefined;
}, {
    type: "item";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
    unique?: true | undefined;
}>;
declare const NoteEntityV18Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    type: z.ZodLiteral<"note">;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "note";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}, {
    type: "note";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}>;
declare const AbilityEntityV18Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    type: z.ZodLiteral<"ability">;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "ability";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}, {
    type: "ability";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}>;
declare const AspectEntityV18Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    type: z.ZodLiteral<"aspect">;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "aspect";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}, {
    type: "aspect";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}>;
declare const VehicleEntityV18Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    scenesUids: z.ZodDefault<z.ZodArray<z.ZodType<SceneUid, z.ZodTypeDef, SceneUid>, "many">>;
    unique: z.ZodOptional<z.ZodLiteral<true>>;
    type: z.ZodLiteral<"vehicle">;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "vehicle";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    scenesUids: SceneUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
    unique?: true | undefined;
}, {
    type: "vehicle";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    scenesUids?: SceneUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
    unique?: true | undefined;
}>;
declare const StoryEntityV18Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    type: z.ZodLiteral<"story">;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "story";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}, {
    type: "story";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}>;
declare const EventEntityV18Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    type: z.ZodLiteral<"event">;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "event";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}, {
    type: "event";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}>;
type CharacterEntityV18 = z.infer<typeof CharacterEntityV18Schema>;
type CreatureEntityV18 = z.infer<typeof CreatureEntityV18Schema>;
type GroupEntityV18 = z.infer<typeof GroupEntityV18Schema>;
type PlaceEntityV18 = z.infer<typeof PlaceEntityV18Schema>;
type ItemEntityV18 = z.infer<typeof ItemEntityV18Schema>;
type NoteEntityV18 = z.infer<typeof NoteEntityV18Schema>;
type AbilityEntityV18 = z.infer<typeof AbilityEntityV18Schema>;
type AspectEntityV18 = z.infer<typeof AspectEntityV18Schema>;
type VehicleEntityV18 = z.infer<typeof VehicleEntityV18Schema>;
type StoryEntityV18 = z.infer<typeof StoryEntityV18Schema>;
type EventEntityV18 = z.infer<typeof EventEntityV18Schema>;
declare const EntityV18Schema: z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    type: z.ZodLiteral<"character">;
    activeModes: z.ZodOptional<z.ZodArray<z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "character";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
    activeModes?: EntityModeUid[] | undefined;
}, {
    type: "character";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
    activeModes?: EntityModeUid[] | undefined;
}>, z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    type: z.ZodLiteral<"creature">;
    unique: z.ZodOptional<z.ZodLiteral<true>>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "creature";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
    unique?: true | undefined;
}, {
    type: "creature";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
    unique?: true | undefined;
}>, z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    type: z.ZodLiteral<"group">;
    ranks: z.ZodDefault<z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        characters: z.ZodArray<z.ZodObject<{
            entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            label: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }, {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        label: string;
        characters: {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }[];
    }, {
        label: string;
        characters: {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }[];
    }>, "many">>;
    charactersUids: z.ZodDefault<z.ZodArray<z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "group";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    ranks: {
        label: string;
        characters: {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }[];
    }[];
    charactersUids: EntityUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}, {
    type: "group";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    ranks?: {
        label: string;
        characters: {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }[];
    }[] | undefined;
    charactersUids?: EntityUid[] | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}>, z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    scenesUids: z.ZodDefault<z.ZodArray<z.ZodType<SceneUid, z.ZodTypeDef, SceneUid>, "many">>;
    type: z.ZodLiteral<"place">;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "place";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    scenesUids: SceneUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}, {
    type: "place";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    scenesUids?: SceneUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}>, z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    type: z.ZodLiteral<"item">;
    unique: z.ZodOptional<z.ZodLiteral<true>>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "item";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
    unique?: true | undefined;
}, {
    type: "item";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
    unique?: true | undefined;
}>, z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    type: z.ZodLiteral<"note">;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "note";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}, {
    type: "note";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}>, z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    type: z.ZodLiteral<"ability">;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "ability";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}, {
    type: "ability";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}>, z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    type: z.ZodLiteral<"aspect">;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "aspect";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}, {
    type: "aspect";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}>, z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    scenesUids: z.ZodDefault<z.ZodArray<z.ZodType<SceneUid, z.ZodTypeDef, SceneUid>, "many">>;
    unique: z.ZodOptional<z.ZodLiteral<true>>;
    type: z.ZodLiteral<"vehicle">;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "vehicle";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    scenesUids: SceneUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
    unique?: true | undefined;
}, {
    type: "vehicle";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    scenesUids?: SceneUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
    unique?: true | undefined;
}>, z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    type: z.ZodLiteral<"story">;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "story";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}, {
    type: "story";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}>, z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"action">;
            actionKey: z.ZodString;
            from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
                kind: z.ZodLiteral<"subject">;
            }, "strip", z.ZodTypeAny, {
                kind: "subject";
            }, {
                kind: "subject";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"linked">;
                entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            }, "strip", z.ZodTypeAny, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }, {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            }>, z.ZodObject<{
                kind: z.ZodLiteral<"held">;
                spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
            }, "strip", z.ZodTypeAny, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }, {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            }>]>;
        }, "strip", z.ZodTypeAny, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }, {
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        }>]>>, "many">;
    }, "strip", z.ZodTypeAny, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }, {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        arrival: z.ZodEnum<["off", "on"]>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        gameDisplay: z.ZodOptional<z.ZodObject<{
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
        }, {
            color: string;
        }>>;
        updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
    type: z.ZodLiteral<"event">;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"container">;
        slots: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        kind: "container";
        slots: number;
    }, {
        kind: "container";
        slots: number;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"countable">;
        currency: z.ZodOptional<z.ZodObject<{
            abbreviation: z.ZodString;
            position: z.ZodEnum<["before", "after"]>;
            writesPrices: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }, {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        }>>;
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }, {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    }>]>>;
} & {
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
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
        zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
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
        zone?: ActionZoneV48 | undefined;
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
        zone?: ActionZoneV48 | undefined;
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "event";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[];
    modes: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        updates: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[];
        arrival: "off" | "on";
        icon?: string | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}, {
    type: "event";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
        currency?: {
            position: "before" | "after";
            abbreviation: string;
            writesPrices: boolean;
        } | undefined;
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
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
        zone?: ActionZoneV48 | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
        label: Record<string, string>;
        arrival: "off" | "on";
        icon?: string | undefined;
        updates?: {
            formula: string;
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        locked?: true | undefined;
        gameDisplay?: {
            color: string;
        } | undefined;
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
        slots: ({
            kind: "action";
            actionKey: string;
            from: {
                kind: "subject";
            } | {
                entityUid: string & {
                    readonly __bypp_flavor?: "EntityUid" | undefined;
                };
                kind: "linked";
            } | {
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
                kind: "held";
            };
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "item";
        } | null)[];
    }[] | undefined;
}>]>;
type EntityV18 = z.infer<typeof EntityV18Schema>;

declare const RandomTableRowV48Schema: z.ZodObject<{
    uid: z.ZodType<RandomTableRowUid, z.ZodTypeDef, RandomTableRowUid>;
    range: z.ZodDefault<z.ZodNumber>;
    content: z.ZodString;
    randomTableRefs: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<RandomTableUid, z.ZodTypeDef, RandomTableUid>>>;
} & {
    key: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    uid: string & {
        readonly __bypp_flavor?: "RandomTableRowUid" | undefined;
    };
    content: string;
    range: number;
    key?: string | undefined;
    randomTableRefs?: Record<string, RandomTableUid> | undefined;
}, {
    uid: string & {
        readonly __bypp_flavor?: "RandomTableRowUid" | undefined;
    };
    content: string;
    range?: number | undefined;
    key?: string | undefined;
    randomTableRefs?: Record<string, RandomTableUid> | undefined;
}>;
type RandomTableRowV48 = z.infer<typeof RandomTableRowV48Schema>;
declare const RandomTableV48Schema: z.ZodObject<{
    uid: z.ZodType<RandomTableUid, z.ZodTypeDef, RandomTableUid>;
    title: z.ZodString;
    diceFormula: z.ZodOptional<z.ZodString>;
} & {
    rows: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<RandomTableRowUid, z.ZodTypeDef, RandomTableRowUid>;
        range: z.ZodDefault<z.ZodNumber>;
        content: z.ZodString;
        randomTableRefs: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<RandomTableUid, z.ZodTypeDef, RandomTableUid>>>;
    } & {
        key: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "RandomTableRowUid" | undefined;
        };
        content: string;
        range: number;
        key?: string | undefined;
        randomTableRefs?: Record<string, RandomTableUid> | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "RandomTableRowUid" | undefined;
        };
        content: string;
        range?: number | undefined;
        key?: string | undefined;
        randomTableRefs?: Record<string, RandomTableUid> | undefined;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    uid: string & {
        readonly __bypp_flavor?: "RandomTableUid" | undefined;
    };
    rows: {
        uid: string & {
            readonly __bypp_flavor?: "RandomTableRowUid" | undefined;
        };
        content: string;
        range: number;
        key?: string | undefined;
        randomTableRefs?: Record<string, RandomTableUid> | undefined;
    }[];
    title: string;
    diceFormula?: string | undefined;
}, {
    uid: string & {
        readonly __bypp_flavor?: "RandomTableUid" | undefined;
    };
    title: string;
    diceFormula?: string | undefined;
    rows?: {
        uid: string & {
            readonly __bypp_flavor?: "RandomTableRowUid" | undefined;
        };
        content: string;
        range?: number | undefined;
        key?: string | undefined;
        randomTableRefs?: Record<string, RandomTableUid> | undefined;
    }[] | undefined;
}>;
type RandomTableV48 = z.infer<typeof RandomTableV48Schema>;

declare const DatasetV9Schema: z.ZodObject<Omit<{
    uid: z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>;
} & {
    name: z.ZodString;
} & {
    weight: z.ZodOptional<z.ZodNumber>;
    targets: z.ZodDefault<z.ZodArray<z.ZodUnion<[z.ZodEnum<["character", "creature", "place", "group", "item", "ability", "event", "story", "note"]>, z.ZodType<TagUid, z.ZodTypeDef, TagUid>]>, "many">>;
    targetTagsGroup: z.ZodOptional<z.ZodEnum<["every", "some"]>>;
    sheetUid: z.ZodOptional<z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>;
} & {
    targetsSubtypes: z.ZodDefault<z.ZodArray<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>, "many">>;
} & {
    icon: z.ZodOptional<z.ZodString>;
} & {
    adminOnly: z.ZodOptional<z.ZodBoolean>;
} & {
    laneWidgetUids: z.ZodOptional<z.ZodArray<z.ZodType<WidgetUid, z.ZodTypeDef, WidgetUid>, "many">>;
} & {
    onlyIf: z.ZodOptional<z.ZodArray<z.ZodObject<{
        variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        values: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>, z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>]>, "many">;
    }, "strip", z.ZodTypeAny, {
        values: (EntityUid | VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }, {
        values: (EntityUid | VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }>, "many">>;
} & {
    categories: z.ZodOptional<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>;
        name: z.ZodString;
        icon: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "DatasetCategoryUid" | undefined;
        };
        icon: string;
    }, {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "DatasetCategoryUid" | undefined;
        };
        icon: string;
    }>, "many">>;
}, "laneWidgetUids"> & {
    variablesOrder: z.ZodDefault<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
}, "strip", z.ZodTypeAny, {
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "DatasetUid" | undefined;
    };
    targets: (TagUid | "note" | "character" | "creature" | "place" | "group" | "item" | "ability" | "event" | "story")[];
    targetsSubtypes: EntitySubtypeUid[];
    variablesOrder: VariableUid[];
    icon?: string | undefined;
    weight?: number | undefined;
    adminOnly?: boolean | undefined;
    targetTagsGroup?: "every" | "some" | undefined;
    sheetUid?: SheetUid | undefined;
    onlyIf?: {
        values: (EntityUid | VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }[] | undefined;
    categories?: {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "DatasetCategoryUid" | undefined;
        };
        icon: string;
    }[] | undefined;
}, {
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "DatasetUid" | undefined;
    };
    icon?: string | undefined;
    weight?: number | undefined;
    adminOnly?: boolean | undefined;
    targets?: (TagUid | "note" | "character" | "creature" | "place" | "group" | "item" | "ability" | "event" | "story")[] | undefined;
    targetTagsGroup?: "every" | "some" | undefined;
    sheetUid?: SheetUid | undefined;
    targetsSubtypes?: EntitySubtypeUid[] | undefined;
    onlyIf?: {
        values: (EntityUid | VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }[] | undefined;
    categories?: {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "DatasetCategoryUid" | undefined;
        };
        icon: string;
    }[] | undefined;
    variablesOrder?: VariableUid[] | undefined;
}>;
type DatasetV9 = z.infer<typeof DatasetV9Schema>;

export { AbilityEntityV18Schema as A, PlaceEntityV18Schema as B, type CharacterEntityV18 as C, type DatasetV9 as D, type EntityV18 as E, RandomTableRowV48Schema as F, type GroupEntityV18 as G, RandomTableV48Schema as H, type ItemEntityV18 as I, type RollVariableV21 as J, RollVariableV21Schema as K, type StoryEntityV18 as L, VariableV21Schema as M, NoteEntityV18Schema as N, type VehicleEntityV18 as O, type PlaceEntityV18 as P, VehicleEntityV18Schema as Q, type RandomTableV48 as R, StoryEntityV18Schema as S, type VariableV21 as V, type AbilityEntityV18 as a, type ActionOutcomeV48 as b, ActionOutcomeV48Schema as c, type ActionSectionsV48 as d, ActionSectionsV48Schema as e, type ActionTableV48 as f, ActionTableV48Schema as g, type ActionZoneV48 as h, ActionZoneV48Schema as i, type AspectEntityV18 as j, AspectEntityV18Schema as k, type EntityActionV7 as l, type RandomTableRowV48 as m, CharacterEntityV18Schema as n, type CreatureEntityV18 as o, CreatureEntityV18Schema as p, DatasetV9Schema as q, EntityActionV7Schema as r, type EntityBaseV18 as s, EntityBaseV18Schema as t, EntityV18Schema as u, EventEntityV18Schema as v, type EventEntityV18 as w, GroupEntityV18Schema as x, ItemEntityV18Schema as y, type NoteEntityV18 as z };
