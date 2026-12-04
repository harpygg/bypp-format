/**
 * Variable schema as **introduced in bypp format v42** — v17 with an action
 * that gives options and entities.
 *
 * Up to v41 an action set attributes to what a formula computes. A list
 * attribute takes no formula: "Learn" that adds Athletics to Rana's skills,
 * "Eat" on a Mushroom that gives Poisoned to her Conditions, had nowhere to live
 * and were dropped on export.
 *
 * The `roll` variant gains two optional sections, run after `updates`:
 *
 *  - `lists[]` — one entry per line on a list attribute (a `choice`, a
 *    `dataTableRef`): `{ kind: "add" | "remove", variableUid, options }`.
 *    An option is a uid, one of the choice's options or a row of the
 *    data-table, as on a mode's lines (`entity-mode.v35`). On an attribute
 *    of one option, "add" sets it and "remove" clears it.
 *  - `entityLists[]` — one entry per line on an attribute of entities:
 *    `{ kind: "add" | "remove", variableUid, entityUids }`. On an
 *    `entitySpawnRef`, an entity given becomes one spawn there, never two,
 *    and taken back every spawn of it there goes. On an `entityRef`, it is
 *    listed once, or unlisted.
 *
 * Unlike a mode's, these lines act for good: what an action adds stays once
 * it has run. Whose attribute `variableUid` names, the holder's own or that
 * of the entity using it, is not stored, as for `updates`.
 *
 * Every other variant is re-used unchanged from v16/v17; only `roll` moves
 * and the union is re-declared.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { EntityUidSchema, VariableUidSchema } from "../uid";
import { ListOptionV35Schema } from "./entity-mode.v35.schema";
import { ActionSectionsV26Schema } from "./variable.v10.schema";
import {
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  DataTableLookupVariableV16Schema,
  DataTableRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntitySpawnRefVariableV16Schema,
  ImageVariableV16Schema,
  RollVariableV16Schema,
  TextVariableV16Schema,
} from "./variable.v16.schema";
import {
  FormulaVariableV17Schema,
  NumberVariableV17Schema,
} from "./variable.v17.schema";

export const ActionListLineV42Schema = z.object({
  kind: z.enum(["add", "remove"]),
  variableUid: VariableUidSchema,
  options: z.array(ListOptionV35Schema),
});

export type ActionListLineV42 = z.infer<typeof ActionListLineV42Schema>;

export const ActionEntityListLineV42Schema = z.object({
  kind: z.enum(["add", "remove"]),
  variableUid: VariableUidSchema,
  entityUids: z.array(EntityUidSchema),
});

export type ActionEntityListLineV42 = z.infer<typeof ActionEntityListLineV42Schema>;

/** What an action does as of v42: v26's sections, then lists and entityLists. */
export const ActionSectionsV42Schema = ActionSectionsV26Schema.extend({
  lists: z.array(ActionListLineV42Schema).optional(),
  entityLists: z.array(ActionEntityListLineV42Schema).optional(),
});

export type ActionSectionsV42 = z.infer<typeof ActionSectionsV42Schema>;

export const RollVariableV18Schema = RollVariableV16Schema.extend({
  lists: z.array(ActionListLineV42Schema).optional(),
  entityLists: z.array(ActionEntityListLineV42Schema).optional(),
});

export type RollVariableV18 = z.infer<typeof RollVariableV18Schema>;

/**
 * Discriminated union of all variable variants as of bypp v42. Narrow with
 * `variable.type`.
 */
export const VariableV18Schema = z.discriminatedUnion("type", [
  NumberVariableV17Schema,
  TextVariableV16Schema,
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  FormulaVariableV17Schema,
  RollVariableV18Schema,
  DataTableRefVariableV16Schema,
  DataTableLookupVariableV16Schema,
  ImageVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntitySpawnRefVariableV16Schema,
]);

export type VariableV18 = z.infer<typeof VariableV18Schema>;
