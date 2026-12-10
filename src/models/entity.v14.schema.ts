/**
 * Entity models, as of **bypp format v43**: two new types, and an entity that
 * may be one of a kind.
 *
 *   • `aspect` — what someone is or what befalls them, played in copies:
 *     Fighter, Elf, Poisoned. Up to v42 these were notes.
 *   • `vehicle` — a token and a hold (its inventory): the Millennium Falcon, a
 *     speeder. Only a unique one has scenes, and being aboard is being on one
 *     of them; a vehicle in copies carries none.
 *   • `unique: true` on a `creature`, an `item` or a `vehicle` — one of a
 *     kind: its sheet is its state, no copy behind it (Smaug, the One Ring,
 *     the Falcon). Absent, it is played in copies. Every other type is one or
 *     the other by nature.
 *
 * The type names follow (`EntityTypeV14Schema`): a sub-type sits on an
 * aspect (Class, Species, Condition), a sheet targets vehicles.
 *
 * Every other variant is v13's.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { WithScenesV2Schema } from "../mixins/with-scenes.v2.schema";
import { EntityTypeV1Schema } from "./entity.v1.schema";
import {
  AbilityEntityV13Schema,
  CharacterEntityV13Schema,
  CreatureEntityV13Schema,
  EntityBaseV13Schema,
  EventEntityV13Schema,
  GroupEntityV13Schema,
  ItemEntityV13Schema,
  NoteEntityV13Schema,
  PlaceEntityV13Schema,
  StoryEntityV13Schema,
} from "./entity.v13.schema";

export const EntityTypeV14Schema = z.enum([
  ...EntityTypeV1Schema.options,
  "aspect",
  "vehicle",
]);
export type EntityTypeV14 = z.infer<typeof EntityTypeV14Schema>;

const unique = { unique: z.literal(true).optional() };

export const CreatureEntityV14Schema = CreatureEntityV13Schema.extend(unique);
export type CreatureEntityV14 = z.infer<typeof CreatureEntityV14Schema>;

export const ItemEntityV14Schema = ItemEntityV13Schema.extend(unique);
export type ItemEntityV14 = z.infer<typeof ItemEntityV14Schema>;

export const AspectEntityV14Schema = EntityBaseV13Schema.extend({
  type: z.literal("aspect"),
});
export type AspectEntityV14 = z.infer<typeof AspectEntityV14Schema>;

export const VehicleEntityV14Schema = EntityBaseV13Schema.merge(
  WithScenesV2Schema,
).extend({ type: z.literal("vehicle"), ...unique });
export type VehicleEntityV14 = z.infer<typeof VehicleEntityV14Schema>;

export const EntityV14Schema = z.discriminatedUnion("type", [
  CharacterEntityV13Schema,
  CreatureEntityV14Schema,
  GroupEntityV13Schema,
  PlaceEntityV13Schema,
  ItemEntityV14Schema,
  NoteEntityV13Schema,
  AbilityEntityV13Schema,
  AspectEntityV14Schema,
  VehicleEntityV14Schema,
  StoryEntityV13Schema,
  EventEntityV13Schema,
]);

export type EntityV14 = z.infer<typeof EntityV14Schema>;
