/**
 * An entity's mode, as of **bypp format v35**: v31 with lines on list
 * attributes beside its formulas.
 *
 * A formula sets a number or a text; a list attribute (a multiple `choice`, a
 * multiple `dataTableRef`) is given options instead. The Fighter's "Level 1"
 * has three such lines:
 *
 *  - `{ kind: "add", variableUid: "saving-throws", options: ["str", "con"] }`
 *    — its bearer has STR and CON among its saving throws while it is checked.
 *  - `{ kind: "remove", … }` — takes back options another mode added.
 *  - `{ kind: "choose", key: "fighter-skills", variableUid: "skills",
 *    count: 2, options: [ …eight skills ] }` — each spawn picks its own two
 *    among the eight; what it picked is on the spawn, under `key`
 *    (`entity-spawn.v3`). `options` empty: among all of the attribute's.
 *
 * An option is a uid: one of a `choice` variable's options, or a row of the
 * data-table a `dataTableRef` points at. `key` never changes once written. A
 * reader keeps a pick within `count`; the format does not.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import {
  DataTableRowUidSchema,
  VariableChoiceUidSchema,
  VariableUidSchema,
} from "../uid";
import { EntityModeV31Schema } from "./entity-mode.v31.schema";

export const ListOptionV35Schema = z.union([
  VariableChoiceUidSchema,
  DataTableRowUidSchema,
]);

export type ListOptionV35 = z.infer<typeof ListOptionV35Schema>;

export const ModeListUpdateV35Schema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("add"),
    variableUid: VariableUidSchema,
    options: z.array(ListOptionV35Schema),
  }),
  z.object({
    kind: z.literal("remove"),
    variableUid: VariableUidSchema,
    options: z.array(ListOptionV35Schema),
  }),
  z.object({
    kind: z.literal("choose"),
    key: z.string(),
    variableUid: VariableUidSchema,
    count: z.number().int().positive(),
    options: z.array(ListOptionV35Schema),
  }),
]);

export type ModeListUpdateV35 = z.infer<typeof ModeListUpdateV35Schema>;

export const EntityModeV35Schema = EntityModeV31Schema.extend({
  lists: z.array(ModeListUpdateV35Schema).optional(),
});

export type EntityModeV35 = z.infer<typeof EntityModeV35Schema>;
