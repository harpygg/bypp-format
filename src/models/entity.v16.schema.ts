/**
 * Entity models, as of **bypp format v45**: an entity's own actions may
 * branch on what they rolled (`entity-action.v6`), the Sword's "Strike"
 * going to "Hit" or "Miss". Nothing else changes: every variant is v15's
 * with `actions` re-typed.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { EntityActionV6Schema } from "./entity-action.v6.schema";
import {
  AbilityEntityV13Schema,
  CharacterEntityV13Schema,
  EntityBaseV13Schema,
  EventEntityV13Schema,
  GroupEntityV13Schema,
  NoteEntityV13Schema,
  PlaceEntityV13Schema,
  StoryEntityV13Schema,
} from "./entity.v13.schema";
import {
  AspectEntityV14Schema,
  CreatureEntityV14Schema,
  ItemEntityV14Schema,
  VehicleEntityV14Schema,
} from "./entity.v14.schema";

const actions = { actions: z.array(EntityActionV6Schema).default([]) };

export const EntityBaseV16Schema = EntityBaseV13Schema.extend(actions);
export type EntityBaseV16 = z.infer<typeof EntityBaseV16Schema>;

export const CharacterEntityV16Schema = CharacterEntityV13Schema.extend(actions);
export const CreatureEntityV16Schema = CreatureEntityV14Schema.extend(actions);
export const GroupEntityV16Schema = GroupEntityV13Schema.extend(actions);
export const PlaceEntityV16Schema = PlaceEntityV13Schema.extend(actions);
export const ItemEntityV16Schema = ItemEntityV14Schema.extend(actions);
export const NoteEntityV16Schema = NoteEntityV13Schema.extend(actions);
export const AbilityEntityV16Schema = AbilityEntityV13Schema.extend(actions);
export const AspectEntityV16Schema = AspectEntityV14Schema.extend(actions);
export const VehicleEntityV16Schema = VehicleEntityV14Schema.extend(actions);
export const StoryEntityV16Schema = StoryEntityV13Schema.extend(actions);
export const EventEntityV16Schema = EventEntityV13Schema.extend(actions);

export type CharacterEntityV16 = z.infer<typeof CharacterEntityV16Schema>;
export type CreatureEntityV16 = z.infer<typeof CreatureEntityV16Schema>;
export type GroupEntityV16 = z.infer<typeof GroupEntityV16Schema>;
export type PlaceEntityV16 = z.infer<typeof PlaceEntityV16Schema>;
export type ItemEntityV16 = z.infer<typeof ItemEntityV16Schema>;
export type NoteEntityV16 = z.infer<typeof NoteEntityV16Schema>;
export type AbilityEntityV16 = z.infer<typeof AbilityEntityV16Schema>;
export type AspectEntityV16 = z.infer<typeof AspectEntityV16Schema>;
export type VehicleEntityV16 = z.infer<typeof VehicleEntityV16Schema>;
export type StoryEntityV16 = z.infer<typeof StoryEntityV16Schema>;
export type EventEntityV16 = z.infer<typeof EventEntityV16Schema>;

export const EntityV16Schema = z.discriminatedUnion("type", [
  CharacterEntityV16Schema,
  CreatureEntityV16Schema,
  GroupEntityV16Schema,
  PlaceEntityV16Schema,
  ItemEntityV16Schema,
  NoteEntityV16Schema,
  AbilityEntityV16Schema,
  AspectEntityV16Schema,
  VehicleEntityV16Schema,
  StoryEntityV16Schema,
  EventEntityV16Schema,
]);

export type EntityV16 = z.infer<typeof EntityV16Schema>;
