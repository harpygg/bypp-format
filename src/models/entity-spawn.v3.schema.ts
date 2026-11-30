/**
 * Entity spawn schema as of **bypp format v35**: v2 with what a spawn picked
 * where its modes let it choose.
 *
 *  - `choices` — by the `key` of a mode's `choose` line (`entity-mode.v35`),
 *    the options it picked: Bobby's Fighter,
 *    `{ "fighter-skills": ["athletics", "intimidation"] }`. Absent, it has
 *    picked nothing yet.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { ListOptionV35Schema } from "./entity-mode.v35.schema";
import { EntitySpawnV2Schema } from "./entity-spawn.v2.schema";

export const EntitySpawnV3Schema = EntitySpawnV2Schema.extend({
  choices: z.record(z.string(), z.array(ListOptionV35Schema)).optional(),
});

export type EntitySpawnV3 = z.infer<typeof EntitySpawnV3Schema>;
