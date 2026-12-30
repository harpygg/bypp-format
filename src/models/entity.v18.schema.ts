/**
 * Entity models, as of **bypp format v48**: an entity's own actions may roll
 * a random table (`entity-action.v7`), the Wand's "Zap" drawing its effect.
 * Nothing else changes: every variant is v17's with `actions` re-typed.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { EntityActionV7Schema } from "./entity-action.v7.schema";
import {
  AbilityEntityV17Schema,
  AspectEntityV17Schema,
  CharacterEntityV17Schema,
  CreatureEntityV17Schema,
  EntityBaseV17Schema,
  EventEntityV17Schema,
  GroupEntityV17Schema,
  ItemEntityV17Schema,
  NoteEntityV17Schema,
  PlaceEntityV17Schema,
  StoryEntityV17Schema,
  VehicleEntityV17Schema,
} from "./entity.v17.schema";

const actions = { actions: z.array(EntityActionV7Schema).default([]) };

export const EntityBaseV18Schema = EntityBaseV17Schema.extend(actions);
export type EntityBaseV18 = z.infer<typeof EntityBaseV18Schema>;

export const CharacterEntityV18Schema = CharacterEntityV17Schema.extend(actions);
export const CreatureEntityV18Schema = CreatureEntityV17Schema.extend(actions);
export const GroupEntityV18Schema = GroupEntityV17Schema.extend(actions);
export const PlaceEntityV18Schema = PlaceEntityV17Schema.extend(actions);
export const ItemEntityV18Schema = ItemEntityV17Schema.extend(actions);
export const NoteEntityV18Schema = NoteEntityV17Schema.extend(actions);
export const AbilityEntityV18Schema = AbilityEntityV17Schema.extend(actions);
export const AspectEntityV18Schema = AspectEntityV17Schema.extend(actions);
export const VehicleEntityV18Schema = VehicleEntityV17Schema.extend(actions);
export const StoryEntityV18Schema = StoryEntityV17Schema.extend(actions);
export const EventEntityV18Schema = EventEntityV17Schema.extend(actions);

export type CharacterEntityV18 = z.infer<typeof CharacterEntityV18Schema>;
export type CreatureEntityV18 = z.infer<typeof CreatureEntityV18Schema>;
export type GroupEntityV18 = z.infer<typeof GroupEntityV18Schema>;
export type PlaceEntityV18 = z.infer<typeof PlaceEntityV18Schema>;
export type ItemEntityV18 = z.infer<typeof ItemEntityV18Schema>;
export type NoteEntityV18 = z.infer<typeof NoteEntityV18Schema>;
export type AbilityEntityV18 = z.infer<typeof AbilityEntityV18Schema>;
export type AspectEntityV18 = z.infer<typeof AspectEntityV18Schema>;
export type VehicleEntityV18 = z.infer<typeof VehicleEntityV18Schema>;
export type StoryEntityV18 = z.infer<typeof StoryEntityV18Schema>;
export type EventEntityV18 = z.infer<typeof EventEntityV18Schema>;

export const EntityV18Schema = z.discriminatedUnion("type", [
  CharacterEntityV18Schema,
  CreatureEntityV18Schema,
  GroupEntityV18Schema,
  PlaceEntityV18Schema,
  ItemEntityV18Schema,
  NoteEntityV18Schema,
  AbilityEntityV18Schema,
  AspectEntityV18Schema,
  VehicleEntityV18Schema,
  StoryEntityV18Schema,
  EventEntityV18Schema,
]);

export type EntityV18 = z.infer<typeof EntityV18Schema>;
