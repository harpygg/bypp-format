import { C as ChunkUid, E as EntityUid, A as AssetUid, R as RandomTableUid, h as DataTableUid, i as DataTableColumnUid, b as VariableChoiceUid, j as DataTableRowUid } from './scene.v2.schema-CNpyUn91.cjs';
import { z } from 'zod/v3';

/**
 * Chunk — as introduced in bypp format v49: v46, whose **dataTable** block
 * also filters its rows on a number. A shop shows the Weapons table, only the
 * weapons whose Price is below 50.
 *
 * This file MUST NOT be modified once shipped.
 */
/** Those of an outcome's requirement, but `contains`, which reads a list. */
declare const DataTableComparatorV49Schema: z.ZodEnum<["eq", "ne", "lt", "le", "gt", "ge"]>;
type DataTableComparatorV49 = z.infer<typeof DataTableComparatorV49Schema>;
/**
 * One line of the filter, on a `number` column: the row's cell `comparator`
 * `value`, "Price < 50".
 *
 * An empty cell holds for no comparator, `ne` included, whatever the column's
 * default: a weapon without a price is neither below 50 nor other than 50. A
 * line whose column the table no longer has, or whose column is not a
 * `number`, is legal, kept verbatim, and lets no row through.
 */
declare const DataTableNumberConditionV49Schema: z.ZodObject<{
    columnUid: z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>;
    comparator: z.ZodEnum<["eq", "ne", "lt", "le", "gt", "ge"]>;
    value: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    value: number;
    columnUid: string & {
        readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
    };
    comparator: "eq" | "ne" | "lt" | "le" | "gt" | "ge";
}, {
    value: number;
    columnUid: string & {
        readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
    };
    comparator: "eq" | "ne" | "lt" | "le" | "gt" | "ge";
}>;
type DataTableNumberConditionV49 = z.infer<typeof DataTableNumberConditionV49Schema>;
/**
 * One line of the filter: a comparison to a number, or the v46 line, which
 * names `values`. Never both: a line that carries both, or any other key, is
 * refused, since dropping what is not understood would show more rows.
 */
declare const DataTableConditionV49Schema: z.ZodUnion<[z.ZodObject<{
    columnUid: z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>;
    comparator: z.ZodEnum<["eq", "ne", "lt", "le", "gt", "ge"]>;
    value: z.ZodNumber;
}, "strict", z.ZodTypeAny, {
    value: number;
    columnUid: string & {
        readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
    };
    comparator: "eq" | "ne" | "lt" | "le" | "gt" | "ge";
}, {
    value: number;
    columnUid: string & {
        readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
    };
    comparator: "eq" | "ne" | "lt" | "le" | "gt" | "ge";
}>, z.ZodObject<{
    columnUid: z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>;
    values: z.ZodArray<z.ZodUnion<[z.ZodBoolean, z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
}, "strict", z.ZodTypeAny, {
    values: (boolean | VariableChoiceUid | DataTableRowUid)[];
    columnUid: string & {
        readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
    };
}, {
    values: (boolean | VariableChoiceUid | DataTableRowUid)[];
    columnUid: string & {
        readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
    };
}>]>;
type DataTableConditionV49 = z.infer<typeof DataTableConditionV49Schema>;
declare const ChunkDataTableV49Schema: z.ZodObject<{
    uid: z.ZodType<ChunkUid, z.ZodTypeDef, ChunkUid>;
    name: z.ZodOptional<z.ZodString>;
    blockStyle: z.ZodOptional<z.ZodEnum<["gm-tips", "more-info", "warning", "quote", "note", "tip", "info", "rule"]>>;
    headingLevel: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
    headingMode: z.ZodOptional<z.ZodEnum<["inside", "outside"]>>;
    type: z.ZodLiteral<"dataTable">;
    dataTableUid: z.ZodType<DataTableUid, z.ZodTypeDef, DataTableUid>;
    columnUids: z.ZodOptional<z.ZodArray<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>, "many">>;
} & {
    onlyRows: z.ZodOptional<z.ZodArray<z.ZodUnion<[z.ZodObject<{
        columnUid: z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>;
        comparator: z.ZodEnum<["eq", "ne", "lt", "le", "gt", "ge"]>;
        value: z.ZodNumber;
    }, "strict", z.ZodTypeAny, {
        value: number;
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
        comparator: "eq" | "ne" | "lt" | "le" | "gt" | "ge";
    }, {
        value: number;
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
        comparator: "eq" | "ne" | "lt" | "le" | "gt" | "ge";
    }>, z.ZodObject<{
        columnUid: z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>;
        values: z.ZodArray<z.ZodUnion<[z.ZodBoolean, z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
    }, "strict", z.ZodTypeAny, {
        values: (boolean | VariableChoiceUid | DataTableRowUid)[];
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
    }, {
        values: (boolean | VariableChoiceUid | DataTableRowUid)[];
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
    }>]>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "dataTable";
    uid: string & {
        readonly __bypp_flavor?: "ChunkUid" | undefined;
    };
    dataTableUid: string & {
        readonly __bypp_flavor?: "DataTableUid" | undefined;
    };
    name?: string | undefined;
    blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
    headingLevel?: 2 | 1 | 3 | 4 | undefined;
    headingMode?: "inside" | "outside" | undefined;
    columnUids?: DataTableColumnUid[] | undefined;
    onlyRows?: ({
        values: (boolean | VariableChoiceUid | DataTableRowUid)[];
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
    } | {
        value: number;
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
        comparator: "eq" | "ne" | "lt" | "le" | "gt" | "ge";
    })[] | undefined;
}, {
    type: "dataTable";
    uid: string & {
        readonly __bypp_flavor?: "ChunkUid" | undefined;
    };
    dataTableUid: string & {
        readonly __bypp_flavor?: "DataTableUid" | undefined;
    };
    name?: string | undefined;
    blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
    headingLevel?: 2 | 1 | 3 | 4 | undefined;
    headingMode?: "inside" | "outside" | undefined;
    columnUids?: DataTableColumnUid[] | undefined;
    onlyRows?: ({
        values: (boolean | VariableChoiceUid | DataTableRowUid)[];
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
    } | {
        value: number;
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
        comparator: "eq" | "ne" | "lt" | "le" | "gt" | "ge";
    })[] | undefined;
}>;
type ChunkDataTableV49 = z.infer<typeof ChunkDataTableV49Schema>;
declare const ChunkV49Schema: z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
    uid: z.ZodType<ChunkUid, z.ZodTypeDef, ChunkUid>;
    name: z.ZodOptional<z.ZodString>;
    blockStyle: z.ZodOptional<z.ZodEnum<["gm-tips", "more-info", "warning", "quote", "note", "tip", "info", "rule"]>>;
    headingLevel: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
    headingMode: z.ZodOptional<z.ZodEnum<["inside", "outside"]>>;
} & {
    type: z.ZodLiteral<"text">;
    content: z.ZodString;
    mentionedEntitiesUids: z.ZodOptional<z.ZodArray<z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>, "many">>;
    wrappedInEntityUid: z.ZodOptional<z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>>;
}, "strip", z.ZodTypeAny, {
    type: "text";
    uid: string & {
        readonly __bypp_flavor?: "ChunkUid" | undefined;
    };
    content: string;
    name?: string | undefined;
    blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
    headingLevel?: 2 | 1 | 3 | 4 | undefined;
    headingMode?: "inside" | "outside" | undefined;
    mentionedEntitiesUids?: EntityUid[] | undefined;
    wrappedInEntityUid?: EntityUid | undefined;
}, {
    type: "text";
    uid: string & {
        readonly __bypp_flavor?: "ChunkUid" | undefined;
    };
    content: string;
    name?: string | undefined;
    blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
    headingLevel?: 2 | 1 | 3 | 4 | undefined;
    headingMode?: "inside" | "outside" | undefined;
    mentionedEntitiesUids?: EntityUid[] | undefined;
    wrappedInEntityUid?: EntityUid | undefined;
}>, z.ZodObject<{
    uid: z.ZodType<ChunkUid, z.ZodTypeDef, ChunkUid>;
    name: z.ZodOptional<z.ZodString>;
    blockStyle: z.ZodOptional<z.ZodEnum<["gm-tips", "more-info", "warning", "quote", "note", "tip", "info", "rule"]>>;
    headingLevel: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
    headingMode: z.ZodOptional<z.ZodEnum<["inside", "outside"]>>;
} & {
    type: z.ZodLiteral<"gallery">;
    assetUids: z.ZodDefault<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "gallery";
    uid: string & {
        readonly __bypp_flavor?: "ChunkUid" | undefined;
    };
    assetUids: AssetUid[];
    name?: string | undefined;
    blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
    headingLevel?: 2 | 1 | 3 | 4 | undefined;
    headingMode?: "inside" | "outside" | undefined;
}, {
    type: "gallery";
    uid: string & {
        readonly __bypp_flavor?: "ChunkUid" | undefined;
    };
    name?: string | undefined;
    blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
    headingLevel?: 2 | 1 | 3 | 4 | undefined;
    headingMode?: "inside" | "outside" | undefined;
    assetUids?: AssetUid[] | undefined;
}>, z.ZodObject<{
    uid: z.ZodType<ChunkUid, z.ZodTypeDef, ChunkUid>;
    name: z.ZodOptional<z.ZodString>;
    blockStyle: z.ZodOptional<z.ZodEnum<["gm-tips", "more-info", "warning", "quote", "note", "tip", "info", "rule"]>>;
    headingLevel: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
    headingMode: z.ZodOptional<z.ZodEnum<["inside", "outside"]>>;
} & {
    type: z.ZodLiteral<"random">;
    randomTableUid: z.ZodType<RandomTableUid, z.ZodTypeDef, RandomTableUid>;
    folded: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "random";
    uid: string & {
        readonly __bypp_flavor?: "ChunkUid" | undefined;
    };
    randomTableUid: string & {
        readonly __bypp_flavor?: "RandomTableUid" | undefined;
    };
    name?: string | undefined;
    blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
    headingLevel?: 2 | 1 | 3 | 4 | undefined;
    headingMode?: "inside" | "outside" | undefined;
    folded?: boolean | undefined;
}, {
    type: "random";
    uid: string & {
        readonly __bypp_flavor?: "ChunkUid" | undefined;
    };
    randomTableUid: string & {
        readonly __bypp_flavor?: "RandomTableUid" | undefined;
    };
    name?: string | undefined;
    blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
    headingLevel?: 2 | 1 | 3 | 4 | undefined;
    headingMode?: "inside" | "outside" | undefined;
    folded?: boolean | undefined;
}>, z.ZodObject<{
    uid: z.ZodType<ChunkUid, z.ZodTypeDef, ChunkUid>;
    name: z.ZodOptional<z.ZodString>;
    blockStyle: z.ZodOptional<z.ZodEnum<["gm-tips", "more-info", "warning", "quote", "note", "tip", "info", "rule"]>>;
    headingLevel: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
    headingMode: z.ZodOptional<z.ZodEnum<["inside", "outside"]>>;
} & {
    type: z.ZodLiteral<"markdown">;
    content: z.ZodString;
}, "strip", z.ZodTypeAny, {
    type: "markdown";
    uid: string & {
        readonly __bypp_flavor?: "ChunkUid" | undefined;
    };
    content: string;
    name?: string | undefined;
    blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
    headingLevel?: 2 | 1 | 3 | 4 | undefined;
    headingMode?: "inside" | "outside" | undefined;
}, {
    type: "markdown";
    uid: string & {
        readonly __bypp_flavor?: "ChunkUid" | undefined;
    };
    content: string;
    name?: string | undefined;
    blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
    headingLevel?: 2 | 1 | 3 | 4 | undefined;
    headingMode?: "inside" | "outside" | undefined;
}>, z.ZodObject<{
    uid: z.ZodType<ChunkUid, z.ZodTypeDef, ChunkUid>;
    name: z.ZodOptional<z.ZodString>;
    blockStyle: z.ZodOptional<z.ZodEnum<["gm-tips", "more-info", "warning", "quote", "note", "tip", "info", "rule"]>>;
    headingLevel: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
    headingMode: z.ZodOptional<z.ZodEnum<["inside", "outside"]>>;
    type: z.ZodLiteral<"dataTable">;
    dataTableUid: z.ZodType<DataTableUid, z.ZodTypeDef, DataTableUid>;
    columnUids: z.ZodOptional<z.ZodArray<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>, "many">>;
} & {
    onlyRows: z.ZodOptional<z.ZodArray<z.ZodUnion<[z.ZodObject<{
        columnUid: z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>;
        comparator: z.ZodEnum<["eq", "ne", "lt", "le", "gt", "ge"]>;
        value: z.ZodNumber;
    }, "strict", z.ZodTypeAny, {
        value: number;
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
        comparator: "eq" | "ne" | "lt" | "le" | "gt" | "ge";
    }, {
        value: number;
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
        comparator: "eq" | "ne" | "lt" | "le" | "gt" | "ge";
    }>, z.ZodObject<{
        columnUid: z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>;
        values: z.ZodArray<z.ZodUnion<[z.ZodBoolean, z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
    }, "strict", z.ZodTypeAny, {
        values: (boolean | VariableChoiceUid | DataTableRowUid)[];
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
    }, {
        values: (boolean | VariableChoiceUid | DataTableRowUid)[];
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
    }>]>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "dataTable";
    uid: string & {
        readonly __bypp_flavor?: "ChunkUid" | undefined;
    };
    dataTableUid: string & {
        readonly __bypp_flavor?: "DataTableUid" | undefined;
    };
    name?: string | undefined;
    blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
    headingLevel?: 2 | 1 | 3 | 4 | undefined;
    headingMode?: "inside" | "outside" | undefined;
    columnUids?: DataTableColumnUid[] | undefined;
    onlyRows?: ({
        values: (boolean | VariableChoiceUid | DataTableRowUid)[];
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
    } | {
        value: number;
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
        comparator: "eq" | "ne" | "lt" | "le" | "gt" | "ge";
    })[] | undefined;
}, {
    type: "dataTable";
    uid: string & {
        readonly __bypp_flavor?: "ChunkUid" | undefined;
    };
    dataTableUid: string & {
        readonly __bypp_flavor?: "DataTableUid" | undefined;
    };
    name?: string | undefined;
    blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
    headingLevel?: 2 | 1 | 3 | 4 | undefined;
    headingMode?: "inside" | "outside" | undefined;
    columnUids?: DataTableColumnUid[] | undefined;
    onlyRows?: ({
        values: (boolean | VariableChoiceUid | DataTableRowUid)[];
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
    } | {
        value: number;
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
        comparator: "eq" | "ne" | "lt" | "le" | "gt" | "ge";
    })[] | undefined;
}>]>;
type ChunkV49 = z.infer<typeof ChunkV49Schema>;

export { type ChunkV49 as C, type DataTableComparatorV49 as D, type ChunkDataTableV49 as a, type DataTableConditionV49 as b, type DataTableNumberConditionV49 as c, ChunkDataTableV49Schema as d, ChunkV49Schema as e, DataTableComparatorV49Schema as f, DataTableConditionV49Schema as g, DataTableNumberConditionV49Schema as h };
