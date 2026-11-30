/**
 * Entity models, as of **bypp format v33**: an entity credits its image by
 * reference to an artist (`artistCredit`, see `with-artist-credit.v1.schema`)
 * instead of v8's written-out `credit`. Nothing else changes.
 */

import { z } from "zod/v3";
import { WithArtistCreditV1Schema } from "../mixins/with-artist-credit.v1.schema";
import { WithScenesV2Schema } from "../mixins/with-scenes.v2.schema";
import { EntityUidSchema } from "../uid";
import { GroupRankV1Schema } from "./entity.v1.schema";
import { EntityBaseV8Schema } from "./entity.v8.schema";

export const EntityBaseV9Schema = EntityBaseV8Schema.omit({
  credit: true,
}).merge(WithArtistCreditV1Schema);

export type EntityBaseV9 = z.infer<typeof EntityBaseV9Schema>;

export const CharacterEntityV9Schema = EntityBaseV9Schema.extend({
  type: z.literal("character"),
});
export type CharacterEntityV9 = z.infer<typeof CharacterEntityV9Schema>;

export const CreatureEntityV9Schema = EntityBaseV9Schema.extend({
  type: z.literal("creature"),
});
export type CreatureEntityV9 = z.infer<typeof CreatureEntityV9Schema>;

export const GroupEntityV9Schema = EntityBaseV9Schema.extend({
  type: z.literal("group"),
  ranks: z.array(GroupRankV1Schema).default([]),
  charactersUids: z.array(EntityUidSchema).default([]),
});
export type GroupEntityV9 = z.infer<typeof GroupEntityV9Schema>;

export const PlaceEntityV9Schema = EntityBaseV9Schema.merge(
  WithScenesV2Schema,
).extend({ type: z.literal("place") });
export type PlaceEntityV9 = z.infer<typeof PlaceEntityV9Schema>;

export const ItemEntityV9Schema = EntityBaseV9Schema.extend({
  type: z.literal("item"),
});

export const NoteEntityV9Schema = EntityBaseV9Schema.extend({
  type: z.literal("note"),
});

export const AbilityEntityV9Schema = EntityBaseV9Schema.extend({
  type: z.literal("ability"),
});

export const StoryEntityV9Schema = EntityBaseV9Schema.extend({
  type: z.literal("story"),
});

export const EventEntityV9Schema = EntityBaseV9Schema.extend({
  type: z.literal("event"),
});

export const EntityV9Schema = z.discriminatedUnion("type", [
  CharacterEntityV9Schema,
  CreatureEntityV9Schema,
  GroupEntityV9Schema,
  PlaceEntityV9Schema,
  ItemEntityV9Schema,
  NoteEntityV9Schema,
  AbilityEntityV9Schema,
  StoryEntityV9Schema,
  EventEntityV9Schema,
]);

export type EntityV9 = z.infer<typeof EntityV9Schema>;
