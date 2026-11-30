/**
 * Entity models, as of **bypp format v34**: an entity may name its own icon
 * and that icon's tint, what a reader draws for it when it has no image —
 * the blade of Blinchester's lightning, orange, rather than the generic look
 * of its type. Nothing else changes.
 *
 *  - `icon` — an icon NAME (see `with-icon.v1.schema`), never a file.
 *  - `hue` — the icon's tint, an angle on the colour wheel (0..360), the same
 *    convention as an action's `hue`. `null` or absent: the reader's default
 *    colour.
 *
 * An entity's image, when it has one, still comes first: these two only say
 * what to show without it.
 */

import { z } from "zod/v3";
import { WithIconV1Schema } from "../mixins/with-icon.v1.schema";
import { WithScenesV2Schema } from "../mixins/with-scenes.v2.schema";
import { EntityUidSchema } from "../uid";
import { GroupRankV1Schema } from "./entity.v1.schema";
import { EntityBaseV9Schema } from "./entity.v9.schema";

export const EntityBaseV10Schema = EntityBaseV9Schema.merge(
  WithIconV1Schema,
).extend({
  hue: z.number().nullable().optional(),
});

export type EntityBaseV10 = z.infer<typeof EntityBaseV10Schema>;

export const CharacterEntityV10Schema = EntityBaseV10Schema.extend({
  type: z.literal("character"),
});
export type CharacterEntityV10 = z.infer<typeof CharacterEntityV10Schema>;

export const CreatureEntityV10Schema = EntityBaseV10Schema.extend({
  type: z.literal("creature"),
});
export type CreatureEntityV10 = z.infer<typeof CreatureEntityV10Schema>;

export const GroupEntityV10Schema = EntityBaseV10Schema.extend({
  type: z.literal("group"),
  ranks: z.array(GroupRankV1Schema).default([]),
  charactersUids: z.array(EntityUidSchema).default([]),
});
export type GroupEntityV10 = z.infer<typeof GroupEntityV10Schema>;

export const PlaceEntityV10Schema = EntityBaseV10Schema.merge(
  WithScenesV2Schema,
).extend({ type: z.literal("place") });
export type PlaceEntityV10 = z.infer<typeof PlaceEntityV10Schema>;

export const ItemEntityV10Schema = EntityBaseV10Schema.extend({
  type: z.literal("item"),
});

export const NoteEntityV10Schema = EntityBaseV10Schema.extend({
  type: z.literal("note"),
});

export const AbilityEntityV10Schema = EntityBaseV10Schema.extend({
  type: z.literal("ability"),
});

export const StoryEntityV10Schema = EntityBaseV10Schema.extend({
  type: z.literal("story"),
});

export const EventEntityV10Schema = EntityBaseV10Schema.extend({
  type: z.literal("event"),
});

export const EntityV10Schema = z.discriminatedUnion("type", [
  CharacterEntityV10Schema,
  CreatureEntityV10Schema,
  GroupEntityV10Schema,
  PlaceEntityV10Schema,
  ItemEntityV10Schema,
  NoteEntityV10Schema,
  AbilityEntityV10Schema,
  StoryEntityV10Schema,
  EventEntityV10Schema,
]);

export type EntityV10 = z.infer<typeof EntityV10Schema>;
