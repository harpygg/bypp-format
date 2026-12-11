/**
 * Entity models, as of **bypp format v44**: an entity's own actions may ask
 * before they roll (`entity-action.v5`), the Sword's "Strike" asking "One
 * hand" or "Two hands". Nothing else changes: every variant is v14's (v13's
 * where v43 left it) with `actions` re-typed.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { EntityActionV5Schema } from "./entity-action.v5.schema";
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

const actions = { actions: z.array(EntityActionV5Schema).default([]) };

export const EntityBaseV15Schema = EntityBaseV13Schema.extend(actions);
export type EntityBaseV15 = z.infer<typeof EntityBaseV15Schema>;

export const CharacterEntityV15Schema = CharacterEntityV13Schema.extend(actions);
export const CreatureEntityV15Schema = CreatureEntityV14Schema.extend(actions);
export const GroupEntityV15Schema = GroupEntityV13Schema.extend(actions);
export const PlaceEntityV15Schema = PlaceEntityV13Schema.extend(actions);
export const ItemEntityV15Schema = ItemEntityV14Schema.extend(actions);
export const NoteEntityV15Schema = NoteEntityV13Schema.extend(actions);
export const AbilityEntityV15Schema = AbilityEntityV13Schema.extend(actions);
export const AspectEntityV15Schema = AspectEntityV14Schema.extend(actions);
export const VehicleEntityV15Schema = VehicleEntityV14Schema.extend(actions);
export const StoryEntityV15Schema = StoryEntityV13Schema.extend(actions);
export const EventEntityV15Schema = EventEntityV13Schema.extend(actions);

export type CharacterEntityV15 = z.infer<typeof CharacterEntityV15Schema>;
export type CreatureEntityV15 = z.infer<typeof CreatureEntityV15Schema>;
export type GroupEntityV15 = z.infer<typeof GroupEntityV15Schema>;
export type PlaceEntityV15 = z.infer<typeof PlaceEntityV15Schema>;
export type ItemEntityV15 = z.infer<typeof ItemEntityV15Schema>;
export type NoteEntityV15 = z.infer<typeof NoteEntityV15Schema>;
export type AbilityEntityV15 = z.infer<typeof AbilityEntityV15Schema>;
export type AspectEntityV15 = z.infer<typeof AspectEntityV15Schema>;
export type VehicleEntityV15 = z.infer<typeof VehicleEntityV15Schema>;
export type StoryEntityV15 = z.infer<typeof StoryEntityV15Schema>;
export type EventEntityV15 = z.infer<typeof EventEntityV15Schema>;

export const EntityV15Schema = z.discriminatedUnion("type", [
  CharacterEntityV15Schema,
  CreatureEntityV15Schema,
  GroupEntityV15Schema,
  PlaceEntityV15Schema,
  ItemEntityV15Schema,
  NoteEntityV15Schema,
  AbilityEntityV15Schema,
  AspectEntityV15Schema,
  VehicleEntityV15Schema,
  StoryEntityV15Schema,
  EventEntityV15Schema,
]);

export type EntityV15 = z.infer<typeof EntityV15Schema>;
