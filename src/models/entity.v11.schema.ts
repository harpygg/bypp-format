/**
 * Entity models, as of **bypp format v35**: an entity's modes may carry lines
 * on list attributes (`entity-mode.v35`), the Fighter's "Level 1" adding STR
 * and CON to its bearer's saving throws. Nothing else changes.
 */

import { z } from "zod/v3";
import { WithScenesV2Schema } from "../mixins/with-scenes.v2.schema";
import { EntityUidSchema } from "../uid";
import { GroupRankV1Schema } from "./entity.v1.schema";
import { EntityModeV35Schema } from "./entity-mode.v35.schema";
import { EntityBaseV10Schema } from "./entity.v10.schema";

export const EntityBaseV11Schema = EntityBaseV10Schema.extend({
  modes: z.array(EntityModeV35Schema).default([]),
});

export type EntityBaseV11 = z.infer<typeof EntityBaseV11Schema>;

export const CharacterEntityV11Schema = EntityBaseV11Schema.extend({
  type: z.literal("character"),
});
export type CharacterEntityV11 = z.infer<typeof CharacterEntityV11Schema>;

export const CreatureEntityV11Schema = EntityBaseV11Schema.extend({
  type: z.literal("creature"),
});
export type CreatureEntityV11 = z.infer<typeof CreatureEntityV11Schema>;

export const GroupEntityV11Schema = EntityBaseV11Schema.extend({
  type: z.literal("group"),
  ranks: z.array(GroupRankV1Schema).default([]),
  charactersUids: z.array(EntityUidSchema).default([]),
});
export type GroupEntityV11 = z.infer<typeof GroupEntityV11Schema>;

export const PlaceEntityV11Schema = EntityBaseV11Schema.merge(
  WithScenesV2Schema,
).extend({ type: z.literal("place") });
export type PlaceEntityV11 = z.infer<typeof PlaceEntityV11Schema>;

export const ItemEntityV11Schema = EntityBaseV11Schema.extend({
  type: z.literal("item"),
});

export const NoteEntityV11Schema = EntityBaseV11Schema.extend({
  type: z.literal("note"),
});

export const AbilityEntityV11Schema = EntityBaseV11Schema.extend({
  type: z.literal("ability"),
});

export const StoryEntityV11Schema = EntityBaseV11Schema.extend({
  type: z.literal("story"),
});

export const EventEntityV11Schema = EntityBaseV11Schema.extend({
  type: z.literal("event"),
});

export const EntityV11Schema = z.discriminatedUnion("type", [
  CharacterEntityV11Schema,
  CreatureEntityV11Schema,
  GroupEntityV11Schema,
  PlaceEntityV11Schema,
  ItemEntityV11Schema,
  NoteEntityV11Schema,
  AbilityEntityV11Schema,
  StoryEntityV11Schema,
  EventEntityV11Schema,
]);

export type EntityV11 = z.infer<typeof EntityV11Schema>;
