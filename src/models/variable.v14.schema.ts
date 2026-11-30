/**
 * Variable schema as **introduced in bypp format v36** — v13 with how a
 * `number`, a `formula` and an `entitySpawnRef` show in play (`gameDisplay`).
 *
 * A number may say where it shows around a character in play: a red HP bar
 * under the character's square in the row of characters present in the
 * scene and over its token on the map, its value on the band of the selected
 * character's round portrait. An `entitySpawnRef` may show the spawns it
 * holds as states (Conditions) in the same places. A formula shows as a
 * number does, with a maximum of its own for its bar and pips.
 *
 * Every hint is a loose string, so that a reader skips a value it does not
 * know. Absent `gameDisplay`: the attribute shows nowhere in play.
 *
 * Every other variant is re-used unchanged from v13.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import {
  BooleanVariableV11Schema,
  ChoiceVariableV11Schema,
  DataTableDirectLookupVariableV11Schema,
  DataTableLookupVariableV11Schema,
  DataTableRefVariableV11Schema,
  EntityLookupVariableV11Schema,
  EntityRefVariableV11Schema,
  FormulaVariableV11Schema,
  ImageVariableV11Schema,
  RollVariableV11Schema,
  TextVariableV11Schema,
} from "./variable.v11.schema";
import { EntitySpawnRefVariableV12Schema } from "./variable.v12.schema";
import { NumberVariableV13Schema } from "./variable.v13.schema";
import { VariableUidSchema } from "../uid";

/**
 * How a number draws in one place: `kind` is `"bar"` or `"pips"`,
 * `visibility` is `"always"` or `"hover"` (only while the pointer is on it).
 */
export const GameDisplayShapeV14Schema = z.object({
  kind: z.string(),
  visibility: z.string(),
});

export type GameDisplayShapeV14 = z.infer<typeof GameDisplayShapeV14Schema>;

/**
 * Where a number shows on the selected character's round portrait: `kind`
 * is `"value"`; `place` is `"main"` (the band at its bottom) or one of three
 * arcs, `"top-left"`, `"top-right"`, `"bottom"`.
 */
export const GameDisplayPortraitV14Schema = z.object({
  kind: z.string(),
  place: z.string(),
});

export type GameDisplayPortraitV14 = z.infer<
  typeof GameDisplayPortraitV14Schema
>;

/**
 * How a number shows in play.
 *
 *  - `color` — a CSS color for its bar, pips and value.
 *  - `icon` — an icon name, of the same vocabulary as `variables[].icon`.
 *  - `audience` — who sees it: `"gm"`, `"controller"` (whoever plays the
 *    character) or `"all"`. Absent: a reader's own default.
 *  - `pipsIcon` — the icon name of one pip, when a place draws pips.
 *  - `strip` — under the character's square in the row of characters present
 *    in the scene.
 *  - `token` — over the character's token on the map.
 *  - `portrait` — on the selected character's round portrait.
 *
 * A place left out shows nothing there.
 */
export const NumberGameDisplayV14Schema = z.object({
  color: z.string(),
  icon: z.string().optional(),
  audience: z.string().optional(),
  pipsIcon: z.string().optional(),
  strip: GameDisplayShapeV14Schema.optional(),
  token: GameDisplayShapeV14Schema.optional(),
  portrait: GameDisplayPortraitV14Schema.optional(),
});

export type NumberGameDisplayV14 = z.infer<typeof NumberGameDisplayV14Schema>;

/**
 * How a formula shows in play: as a number does, and, having no bounds of
 * its own, the maximum its bar and pips are drawn against.
 *
 *  - `max` — a number: Ki points out of 8.
 *  - `maxVariable` — another variable whose value is the maximum, used when
 *    `max` is absent: Ki points out of Ki max.
 *
 * Neither: a bar is drawn full, pips as many as the value.
 */
export const FormulaGameDisplayV14Schema = NumberGameDisplayV14Schema.extend({
  max: z.number().optional(),
  maxVariable: VariableUidSchema.optional(),
});

export type FormulaGameDisplayV14 = z.infer<typeof FormulaGameDisplayV14Schema>;

/**
 * How an `entitySpawnRef` shows the spawns it holds in play, as states.
 *
 *  - `places.strip` / `places.token` — `"always"` or `"hover"`, under the
 *    character's square in the row of characters present in the scene and
 *    over its token on the map. Absent: not there.
 *  - `places.portrait` — `true` to show them on the selected character's
 *    round portrait.
 *  - `audience` — who sees them, as on a number.
 */
export const SpawnRefGameDisplayV14Schema = z.object({
  places: z
    .object({
      strip: z.string().optional(),
      token: z.string().optional(),
      portrait: z.boolean().optional(),
    })
    .optional(),
  audience: z.string().optional(),
});

export type SpawnRefGameDisplayV14 = z.infer<
  typeof SpawnRefGameDisplayV14Schema
>;

export const NumberVariableV14Schema = NumberVariableV13Schema.extend({
  gameDisplay: NumberGameDisplayV14Schema.optional(),
});

export type NumberVariableV14 = z.infer<typeof NumberVariableV14Schema>;

export const FormulaVariableV14Schema = FormulaVariableV11Schema.extend({
  gameDisplay: FormulaGameDisplayV14Schema.optional(),
});

export type FormulaVariableV14 = z.infer<typeof FormulaVariableV14Schema>;

export const EntitySpawnRefVariableV14Schema =
  EntitySpawnRefVariableV12Schema.extend({
    gameDisplay: SpawnRefGameDisplayV14Schema.optional(),
  });

export type EntitySpawnRefVariableV14 = z.infer<
  typeof EntitySpawnRefVariableV14Schema
>;

/**
 * Discriminated union of all variable variants as of bypp v36. Narrow with
 * `variable.type`.
 */
export const VariableV14Schema = z.discriminatedUnion("type", [
  NumberVariableV14Schema,
  TextVariableV11Schema,
  BooleanVariableV11Schema,
  ChoiceVariableV11Schema,
  FormulaVariableV14Schema,
  RollVariableV11Schema,
  DataTableRefVariableV11Schema,
  DataTableLookupVariableV11Schema,
  ImageVariableV11Schema,
  DataTableDirectLookupVariableV11Schema,
  EntityRefVariableV11Schema,
  EntityLookupVariableV11Schema,
  EntitySpawnRefVariableV14Schema,
]);

export type VariableV14 = z.infer<typeof VariableV14Schema>;
