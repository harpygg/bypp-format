/**
 * Entity models, as of **bypp format v51**: an entity's own actions may say
 * how many of an item they give or take (`entity-action.v8`). Nothing else
 * changes: every variant is v18's with `actions` re-typed.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { EntityActionV8Schema } from "./entity-action.v8.schema";
import {
  AbilityEntityV18Schema,
  AspectEntityV18Schema,
  CharacterEntityV18Schema,
  CreatureEntityV18Schema,
  EntityBaseV18Schema,
  EventEntityV18Schema,
  GroupEntityV18Schema,
  ItemEntityV18Schema,
  NoteEntityV18Schema,
  PlaceEntityV18Schema,
  StoryEntityV18Schema,
  VehicleEntityV18Schema,
} from "./entity.v18.schema";

const actions = { actions: z.array(EntityActionV8Schema).default([]) };

export const EntityBaseV19Schema = EntityBaseV18Schema.extend(actions);
export type EntityBaseV19 = z.infer<typeof EntityBaseV19Schema>;

export const CharacterEntityV19Schema = CharacterEntityV18Schema.extend(actions);
export const CreatureEntityV19Schema = CreatureEntityV18Schema.extend(actions);
export const GroupEntityV19Schema = GroupEntityV18Schema.extend(actions);
export const PlaceEntityV19Schema = PlaceEntityV18Schema.extend(actions);
export const ItemEntityV19Schema = ItemEntityV18Schema.extend(actions);
export const NoteEntityV19Schema = NoteEntityV18Schema.extend(actions);
export const AbilityEntityV19Schema = AbilityEntityV18Schema.extend(actions);
export const AspectEntityV19Schema = AspectEntityV18Schema.extend(actions);
export const VehicleEntityV19Schema = VehicleEntityV18Schema.extend(actions);
export const StoryEntityV19Schema = StoryEntityV18Schema.extend(actions);
export const EventEntityV19Schema = EventEntityV18Schema.extend(actions);

export type CharacterEntityV19 = z.infer<typeof CharacterEntityV19Schema>;
export type CreatureEntityV19 = z.infer<typeof CreatureEntityV19Schema>;
export type GroupEntityV19 = z.infer<typeof GroupEntityV19Schema>;
export type PlaceEntityV19 = z.infer<typeof PlaceEntityV19Schema>;
export type ItemEntityV19 = z.infer<typeof ItemEntityV19Schema>;
export type NoteEntityV19 = z.infer<typeof NoteEntityV19Schema>;
export type AbilityEntityV19 = z.infer<typeof AbilityEntityV19Schema>;
export type AspectEntityV19 = z.infer<typeof AspectEntityV19Schema>;
export type VehicleEntityV19 = z.infer<typeof VehicleEntityV19Schema>;
export type StoryEntityV19 = z.infer<typeof StoryEntityV19Schema>;
export type EventEntityV19 = z.infer<typeof EventEntityV19Schema>;

export const EntityV19Schema = z.discriminatedUnion("type", [
  CharacterEntityV19Schema,
  CreatureEntityV19Schema,
  GroupEntityV19Schema,
  PlaceEntityV19Schema,
  ItemEntityV19Schema,
  NoteEntityV19Schema,
  AbilityEntityV19Schema,
  AspectEntityV19Schema,
  VehicleEntityV19Schema,
  StoryEntityV19Schema,
  EventEntityV19Schema,
]);

export type EntityV19 = z.infer<typeof EntityV19Schema>;
