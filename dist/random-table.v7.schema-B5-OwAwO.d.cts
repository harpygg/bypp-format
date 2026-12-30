import { d as RandomTableRowUid, R as RandomTableUid } from './scene.v2.schema-CNpyUn91.cjs';
import { z } from 'zod/v3';

/**
 * Random table row — v7 replaces the single optional `randomTableUid`
 * nested-table reference with an explicit placeholder map. Each key is a
 * **placeholder token that appears literally in `content`** (e.g. `"$1"` or
 * `"$weapon"`); its value is the table rolled in its place. When a row comes
 * up, a reader rolls every referenced table and substitutes each result for
 * its placeholder token in `content`.
 *
 * The mapping is explicit on purpose: a reader replaces by token, not by
 * position, so it never has to assume any particular `$N` numbering
 * convention. See {@link "./random-table.v1.schema"} for the conceptual model
 * of nested rolls.
 */
declare const RandomTableRowV7Schema: z.ZodObject<{
    uid: z.ZodType<RandomTableRowUid, z.ZodTypeDef, RandomTableRowUid>;
    range: z.ZodDefault<z.ZodNumber>;
    content: z.ZodString;
    randomTableRefs: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<RandomTableUid, z.ZodTypeDef, RandomTableUid>>>;
}, "strip", z.ZodTypeAny, {
    uid: string & {
        readonly __bypp_flavor?: "RandomTableRowUid" | undefined;
    };
    content: string;
    range: number;
    randomTableRefs?: Record<string, RandomTableUid> | undefined;
}, {
    uid: string & {
        readonly __bypp_flavor?: "RandomTableRowUid" | undefined;
    };
    content: string;
    range?: number | undefined;
    randomTableRefs?: Record<string, RandomTableUid> | undefined;
}>;
type RandomTableRowV7 = z.infer<typeof RandomTableRowV7Schema>;
/**
 * Random table — v7 adds an optional `diceFormula` override. When set it
 * constrains the roll (an `XdY` notation in the producer); when unset, readers
 * derive the formula from the rows (`1d<sum of (range + 1)>`). Kept as a loose
 * string (not a regex) for forward-compatibility, like other reader-hint
 * fields.
 */
declare const RandomTableV7Schema: z.ZodObject<{
    uid: z.ZodType<RandomTableUid, z.ZodTypeDef, RandomTableUid>;
    title: z.ZodString;
    rows: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<RandomTableRowUid, z.ZodTypeDef, RandomTableRowUid>;
        range: z.ZodDefault<z.ZodNumber>;
        content: z.ZodString;
        randomTableRefs: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<RandomTableUid, z.ZodTypeDef, RandomTableUid>>>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "RandomTableRowUid" | undefined;
        };
        content: string;
        range: number;
        randomTableRefs?: Record<string, RandomTableUid> | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "RandomTableRowUid" | undefined;
        };
        content: string;
        range?: number | undefined;
        randomTableRefs?: Record<string, RandomTableUid> | undefined;
    }>, "many">>;
    diceFormula: z.ZodOptional<z.ZodString>;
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
        randomTableRefs?: Record<string, RandomTableUid> | undefined;
    }[] | undefined;
}>;
type RandomTableV7 = z.infer<typeof RandomTableV7Schema>;

export { type RandomTableRowV7 as R, RandomTableRowV7Schema as a, type RandomTableV7 as b, RandomTableV7Schema as c };
