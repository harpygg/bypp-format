/**
 * An action an entity carries itself, as **introduced in bypp format v42** —
 * v3 with `lists` and `entityLists`: the same sections as a `roll` variable's
 * (`variable.v18.schema`), one vocabulary.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { EntityActionV3Schema } from "./entity-action.v3.schema";
import {
  ActionEntityListLineV42Schema,
  ActionListLineV42Schema,
} from "./variable.v18.schema";

export const EntityActionV4Schema = EntityActionV3Schema.extend({
  lists: z.array(ActionListLineV42Schema).optional(),
  entityLists: z.array(ActionEntityListLineV42Schema).optional(),
});

export type EntityActionV4 = z.infer<typeof EntityActionV4Schema>;
