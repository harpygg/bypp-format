import { z } from 'zod/v3';

/**
 * What an action asks once, at the click, as **introduced in bypp format
 * v44**: a value every formula of the action reads behind `$?`. "Grip" on a
 * sword, "One hand" or "Two hands"; "Advantage", yes or no; "Modifier", a
 * number, negative too; "Words", a text.
 *
 * `key` names the prompt inside its action: a formula reads it through a
 * reference span whose `data-variable` is `system-action-prompt-<key>`. It is
 * an id, not a word to show.
 *
 * A `choice` offers `options`, the first one picked already. A formula
 * compares the picked option to its `key`, the same in every language
 * (`IF($?Grip = "two-hands", …)`), so a key is lowercase latin letters and
 * digits joined by single dashes. `label` is what the player reads.
 *
 * This file MUST NOT be modified once shipped.
 */

declare const ActionPromptOptionKeyV44Schema: z.ZodString;
declare const ActionPromptOptionV44Schema: z.ZodObject<{
    key: z.ZodString;
    label: z.ZodString;
}, "strip", z.ZodTypeAny, {
    label: string;
    key: string;
}, {
    label: string;
    key: string;
}>;
type ActionPromptOptionV44 = z.infer<typeof ActionPromptOptionV44Schema>;
declare const ActionPromptV44Schema: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
}>]>;
type ActionPromptV44 = z.infer<typeof ActionPromptV44Schema>;

export { type ActionPromptV44 as A, type ActionPromptOptionV44 as a, ActionPromptOptionKeyV44Schema as b, ActionPromptOptionV44Schema as c, ActionPromptV44Schema as d };
