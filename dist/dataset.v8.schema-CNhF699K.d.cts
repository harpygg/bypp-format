import { a as DatasetUid, T as TagUid, S as SheetUid, a0 as EntitySubtypeUid, W as WidgetUid, V as VariableUid, b as VariableChoiceUid, j as DataTableRowUid, E as EntityUid, aG as DatasetCategoryUid } from './scene.v2.schema-CNpyUn91.cjs';
import { z } from 'zod/v3';

declare const DatasetV8Schema: z.ZodObject<Omit<{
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
}, "laneWidgetUids">, "strip", z.ZodTypeAny, {
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "DatasetUid" | undefined;
    };
    targets: (TagUid | "note" | "character" | "creature" | "place" | "group" | "item" | "ability" | "event" | "story")[];
    targetsSubtypes: EntitySubtypeUid[];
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
}>;
type DatasetV8 = z.infer<typeof DatasetV8Schema>;

export { type DatasetV8 as D, DatasetV8Schema as a };
