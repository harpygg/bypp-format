import { C as ChunkUid, h as DataTableUid, i as DataTableColumnUid, b as VariableChoiceUid, j as DataTableRowUid, E as EntityUid, A as AssetUid, R as RandomTableUid } from './scene.v2.schema-CNpyUn91.cjs';
import { z } from 'zod/v3';

/**
 * Chunk — as introduced in bypp format v46: v12 plus a **dataTable** block, a
 * data table shown in the middle of a page. "Exotic languages" shows three
 * columns of the Languages table, and only the rows whose Exotic is Yes.
 *
 * The block carries no row of its own: it points at the table, so a language
 * added to the table shows in every page that shows it.
 *
 * This file MUST NOT be modified once shipped.
 */
/**
 * One line of the filter: the row's cell in `columnUid` holds AT LEAST ONE of
 * `values`. A value depends on the column's type:
 *
 *  - `boolean` — `true` or `false`. An empty cell is a `false`, whatever the
 *    column's default;
 *  - `choice` — one of its options' uids;
 *  - `dataTableRef` — a row uid of the table it points at.
 *
 * No other type of column can be filtered on. Empty `values` ask nothing. A
 * line whose column the table no longer has, or whose values match nothing,
 * is legal, kept verbatim, and lets no row through.
 */
declare const DataTableConditionV46Schema: z.ZodObject<{
    columnUid: z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>;
    values: z.ZodArray<z.ZodUnion<[z.ZodBoolean, z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
}, "strip", z.ZodTypeAny, {
    values: (boolean | VariableChoiceUid | DataTableRowUid)[];
    columnUid: string & {
        readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
    };
}, {
    values: (boolean | VariableChoiceUid | DataTableRowUid)[];
    columnUid: string & {
        readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
    };
}>;
type DataTableConditionV46 = z.infer<typeof DataTableConditionV46Schema>;
declare const ChunkDataTableV46Schema: z.ZodObject<{
    uid: z.ZodType<ChunkUid, z.ZodTypeDef, ChunkUid>;
    name: z.ZodOptional<z.ZodString>;
    blockStyle: z.ZodOptional<z.ZodEnum<["gm-tips", "more-info", "warning", "quote", "note", "tip", "info", "rule"]>>;
    headingLevel: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
    headingMode: z.ZodOptional<z.ZodEnum<["inside", "outside"]>>;
} & {
    type: z.ZodLiteral<"dataTable">;
    /** In this document, or in a bundle its `requires` names. */
    dataTableUid: z.ZodType<DataTableUid, z.ZodTypeDef, DataTableUid>;
    /**
     * The columns to show; absent: every one. They show in the TABLE's order,
     * not this list's. A column the table no longer has is skipped; when none
     * is left, a reader shows an empty block, never the whole table.
     */
    columnUids: z.ZodOptional<z.ZodArray<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>, "many">>;
    /** Every line must hold, for a row to show. Absent or empty: every row. */
    onlyRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        columnUid: z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>;
        values: z.ZodArray<z.ZodUnion<[z.ZodBoolean, z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
    }, "strip", z.ZodTypeAny, {
        values: (boolean | VariableChoiceUid | DataTableRowUid)[];
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
    }, {
        values: (boolean | VariableChoiceUid | DataTableRowUid)[];
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
    }>, "many">>;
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
    onlyRows?: {
        values: (boolean | VariableChoiceUid | DataTableRowUid)[];
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
    }[] | undefined;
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
    onlyRows?: {
        values: (boolean | VariableChoiceUid | DataTableRowUid)[];
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
    }[] | undefined;
}>;
type ChunkDataTableV46 = z.infer<typeof ChunkDataTableV46Schema>;
declare const ChunkV46Schema: z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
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
} & {
    type: z.ZodLiteral<"dataTable">;
    /** In this document, or in a bundle its `requires` names. */
    dataTableUid: z.ZodType<DataTableUid, z.ZodTypeDef, DataTableUid>;
    /**
     * The columns to show; absent: every one. They show in the TABLE's order,
     * not this list's. A column the table no longer has is skipped; when none
     * is left, a reader shows an empty block, never the whole table.
     */
    columnUids: z.ZodOptional<z.ZodArray<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>, "many">>;
    /** Every line must hold, for a row to show. Absent or empty: every row. */
    onlyRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        columnUid: z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>;
        values: z.ZodArray<z.ZodUnion<[z.ZodBoolean, z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
    }, "strip", z.ZodTypeAny, {
        values: (boolean | VariableChoiceUid | DataTableRowUid)[];
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
    }, {
        values: (boolean | VariableChoiceUid | DataTableRowUid)[];
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
    }>, "many">>;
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
    onlyRows?: {
        values: (boolean | VariableChoiceUid | DataTableRowUid)[];
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
    }[] | undefined;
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
    onlyRows?: {
        values: (boolean | VariableChoiceUid | DataTableRowUid)[];
        columnUid: string & {
            readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
        };
    }[] | undefined;
}>]>;
type ChunkV46 = z.infer<typeof ChunkV46Schema>;

export { type ChunkDataTableV46 as C, type DataTableConditionV46 as D, ChunkDataTableV46Schema as a, type ChunkV46 as b, ChunkV46Schema as c, DataTableConditionV46Schema as d };
