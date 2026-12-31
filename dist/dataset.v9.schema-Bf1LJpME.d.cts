import { R as RandomTableUid, d as RandomTableRowUid, a as DatasetUid, T as TagUid, S as SheetUid, a0 as EntitySubtypeUid, W as WidgetUid, V as VariableUid, b as VariableChoiceUid, j as DataTableRowUid, E as EntityUid, aG as DatasetCategoryUid } from './scene.v2.schema-CNpyUn91.cjs';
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

export { type ActionOutcomeV48 as A, type DatasetV9 as D, type RandomTableV48 as R, ActionOutcomeV48Schema as a, type ActionTableV48 as b, ActionTableV48Schema as c, type ActionZoneV48 as d, ActionZoneV48Schema as e, type RandomTableRowV48 as f, DatasetV9Schema as g, RandomTableRowV48Schema as h, RandomTableV48Schema as i };
