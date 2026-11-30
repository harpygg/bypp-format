import { V as VariableUid, b as VariableChoiceUid, j as DataTableRowUid, E as EntityUid, a as DatasetUid, T as TagUid, S as SheetUid, a2 as EntitySubtypeUid, W as WidgetUid } from './scene.v2.schema-BlaGs4B2.cjs';
import { z } from 'zod/v3';

/**
 * One condition: `variableUid`'s value holds at least one of `values`.
 */
declare const DatasetConditionV6Schema: z.ZodObject<{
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
}>;
type DatasetConditionV6 = z.infer<typeof DatasetConditionV6Schema>;
declare const DatasetV6Schema: z.ZodObject<{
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
}, "strip", z.ZodTypeAny, {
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
    laneWidgetUids?: WidgetUid[] | undefined;
    onlyIf?: {
        values: (EntityUid | VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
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
    laneWidgetUids?: WidgetUid[] | undefined;
    onlyIf?: {
        values: (EntityUid | VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }[] | undefined;
}>;
type DatasetV6 = z.infer<typeof DatasetV6Schema>;

export { type DatasetConditionV6 as D, DatasetConditionV6Schema as a, type DatasetV6 as b, DatasetV6Schema as c };
