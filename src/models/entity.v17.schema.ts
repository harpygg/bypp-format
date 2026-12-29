/**
 * Entity models, as of **bypp format v47**: a countable item may be a
 * currency (`item-kind.v47`), the Gold piece. Nothing else changes: every
 * variant is v16's with `item` re-typed.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import {
  AbilityEntityV16Schema,
  AspectEntityV16Schema,
  CharacterEntityV16Schema,
  CreatureEntityV16Schema,
  EntityBaseV16Schema,
  EventEntityV16Schema,
  GroupEntityV16Schema,
  ItemEntityV16Schema,
  NoteEntityV16Schema,
  PlaceEntityV16Schema,
  StoryEntityV16Schema,
  VehicleEntityV16Schema,
} from "./entity.v16.schema";
import { ItemKindV47Schema } from "./item-kind.v47.schema";

const item = { item: ItemKindV47Schema.optional() };

export const EntityBaseV17Schema = EntityBaseV16Schema.extend(item);
export type EntityBaseV17 = z.infer<typeof EntityBaseV17Schema>;

export const CharacterEntityV17Schema = CharacterEntityV16Schema.extend(item);
export const CreatureEntityV17Schema = CreatureEntityV16Schema.extend(item);
export const GroupEntityV17Schema = GroupEntityV16Schema.extend(item);
export const PlaceEntityV17Schema = PlaceEntityV16Schema.extend(item);
export const ItemEntityV17Schema = ItemEntityV16Schema.extend(item);
export const NoteEntityV17Schema = NoteEntityV16Schema.extend(item);
export const AbilityEntityV17Schema = AbilityEntityV16Schema.extend(item);
export const AspectEntityV17Schema = AspectEntityV16Schema.extend(item);
export const VehicleEntityV17Schema = VehicleEntityV16Schema.extend(item);
export const StoryEntityV17Schema = StoryEntityV16Schema.extend(item);
export const EventEntityV17Schema = EventEntityV16Schema.extend(item);

export type CharacterEntityV17 = z.infer<typeof CharacterEntityV17Schema>;
export type CreatureEntityV17 = z.infer<typeof CreatureEntityV17Schema>;
export type GroupEntityV17 = z.infer<typeof GroupEntityV17Schema>;
export type PlaceEntityV17 = z.infer<typeof PlaceEntityV17Schema>;
export type ItemEntityV17 = z.infer<typeof ItemEntityV17Schema>;
export type NoteEntityV17 = z.infer<typeof NoteEntityV17Schema>;
export type AbilityEntityV17 = z.infer<typeof AbilityEntityV17Schema>;
export type AspectEntityV17 = z.infer<typeof AspectEntityV17Schema>;
export type VehicleEntityV17 = z.infer<typeof VehicleEntityV17Schema>;
export type StoryEntityV17 = z.infer<typeof StoryEntityV17Schema>;
export type EventEntityV17 = z.infer<typeof EventEntityV17Schema>;

export const EntityV17Schema = z.discriminatedUnion("type", [
  CharacterEntityV17Schema,
  CreatureEntityV17Schema,
  GroupEntityV17Schema,
  PlaceEntityV17Schema,
  ItemEntityV17Schema,
  NoteEntityV17Schema,
  AbilityEntityV17Schema,
  AspectEntityV17Schema,
  VehicleEntityV17Schema,
  StoryEntityV17Schema,
  EventEntityV17Schema,
]);

export type EntityV17 = z.infer<typeof EntityV17Schema>;
