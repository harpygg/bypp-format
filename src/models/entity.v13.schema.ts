/**
 * Entity models, as of **bypp format v42**: an entity's own actions may give
 * options and entities (`entity-action.v4`), the Mushroom's "Eat" giving
 * Poisoned to whoever carries it. Nothing else changes: every variant is v12's
 * (v11's for all but a character) with `actions` re-typed.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { EntityActionV4Schema } from "./entity-action.v4.schema";
import {
  AbilityEntityV11Schema,
  CreatureEntityV11Schema,
  EntityBaseV11Schema,
  EventEntityV11Schema,
  GroupEntityV11Schema,
  ItemEntityV11Schema,
  NoteEntityV11Schema,
  PlaceEntityV11Schema,
  StoryEntityV11Schema,
} from "./entity.v11.schema";
import { CharacterEntityV12Schema } from "./entity.v12.schema";

const actions = { actions: z.array(EntityActionV4Schema).default([]) };

export const EntityBaseV13Schema = EntityBaseV11Schema.extend(actions);
export type EntityBaseV13 = z.infer<typeof EntityBaseV13Schema>;

export const CharacterEntityV13Schema = CharacterEntityV12Schema.extend(actions);
export const CreatureEntityV13Schema = CreatureEntityV11Schema.extend(actions);
export const GroupEntityV13Schema = GroupEntityV11Schema.extend(actions);
export const PlaceEntityV13Schema = PlaceEntityV11Schema.extend(actions);
export const ItemEntityV13Schema = ItemEntityV11Schema.extend(actions);
export const NoteEntityV13Schema = NoteEntityV11Schema.extend(actions);
export const AbilityEntityV13Schema = AbilityEntityV11Schema.extend(actions);
export const StoryEntityV13Schema = StoryEntityV11Schema.extend(actions);
export const EventEntityV13Schema = EventEntityV11Schema.extend(actions);

export type CharacterEntityV13 = z.infer<typeof CharacterEntityV13Schema>;
export type CreatureEntityV13 = z.infer<typeof CreatureEntityV13Schema>;
export type GroupEntityV13 = z.infer<typeof GroupEntityV13Schema>;
export type PlaceEntityV13 = z.infer<typeof PlaceEntityV13Schema>;

export const EntityV13Schema = z.discriminatedUnion("type", [
  CharacterEntityV13Schema,
  CreatureEntityV13Schema,
  GroupEntityV13Schema,
  PlaceEntityV13Schema,
  ItemEntityV13Schema,
  NoteEntityV13Schema,
  AbilityEntityV13Schema,
  StoryEntityV13Schema,
  EventEntityV13Schema,
]);

export type EntityV13 = z.infer<typeof EntityV13Schema>;
