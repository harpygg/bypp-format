/**
 * Entity models, as of **bypp format v39**: a character may carry the modes
 * it has checked on itself.
 *
 *  - `activeModes` — on a **character** only, the uids of its own modes
 *    (`modes[]`) checked on it: Beau's "Raging", `$Strength + 2`. A character
 *    is never a copy, so its own modes act on itself; every other type acts
 *    through its spawns, each with its own `activeModes`
 *    (`entity-spawn.v2`). Absent: each mode in its arrival state.
 *
 * Every other variant is re-imported unchanged from v11.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { EntityModeUidSchema } from "../uid";
import {
  AbilityEntityV11Schema,
  CharacterEntityV11Schema,
  CreatureEntityV11Schema,
  EventEntityV11Schema,
  GroupEntityV11Schema,
  ItemEntityV11Schema,
  NoteEntityV11Schema,
  PlaceEntityV11Schema,
  StoryEntityV11Schema,
} from "./entity.v11.schema";

export const CharacterEntityV12Schema = CharacterEntityV11Schema.extend({
  activeModes: z.array(EntityModeUidSchema).optional(),
});
export type CharacterEntityV12 = z.infer<typeof CharacterEntityV12Schema>;

export const EntityV12Schema = z.discriminatedUnion("type", [
  CharacterEntityV12Schema,
  CreatureEntityV11Schema,
  GroupEntityV11Schema,
  PlaceEntityV11Schema,
  ItemEntityV11Schema,
  NoteEntityV11Schema,
  AbilityEntityV11Schema,
  StoryEntityV11Schema,
  EventEntityV11Schema,
]);

export type EntityV12 = z.infer<typeof EntityV12Schema>;
