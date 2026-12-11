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

import { z } from "zod/v3";

export const ActionPromptOptionKeyV44Schema = z
  .string()
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);

export const ActionPromptOptionV44Schema = z.object({
  key: ActionPromptOptionKeyV44Schema,
  label: z.string(),
});

export type ActionPromptOptionV44 = z.infer<typeof ActionPromptOptionV44Schema>;

const base = { key: z.string().min(1), label: z.string() };

export const ActionPromptV44Schema = z.discriminatedUnion("kind", [
  z.object({
    ...base,
    kind: z.literal("number"),
    defaultNumber: z.number().optional(),
  }),
  z.object({
    ...base,
    kind: z.literal("boolean"),
    defaultBoolean: z.boolean().optional(),
  }),
  z.object({
    ...base,
    kind: z.literal("text"),
    defaultValue: z.string().optional(),
  }),
  z.object({
    ...base,
    kind: z.literal("choice"),
    options: z.array(ActionPromptOptionV44Schema),
  }),
]);

export type ActionPromptV44 = z.infer<typeof ActionPromptV44Schema>;
