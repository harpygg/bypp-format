/**
 * An action an entity carries itself, as **introduced in bypp format v44** —
 * v4 with `prompts`: the same sections as a `roll` variable's
 * (`variable.v19.schema`), one vocabulary.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { ActionPromptV44Schema } from "./action-prompt.v44.schema";
import { EntityActionV4Schema } from "./entity-action.v4.schema";

export const EntityActionV5Schema = EntityActionV4Schema.extend({
  prompts: z.array(ActionPromptV44Schema).optional(),
});

export type EntityActionV5 = z.infer<typeof EntityActionV5Schema>;
