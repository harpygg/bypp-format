/**
 * An action an entity carries itself, as of **bypp format v51**: v7 whose
 * lines on entities may say how many (`action-outcome.v51.schema`), the same
 * sections as a `roll` variable's (`variable.v23.schema`), one vocabulary.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { withEntityQuantityV51 } from "./action-outcome.v51.schema";
import { EntityActionV7Schema } from "./entity-action.v7.schema";

export const EntityActionV8Schema = EntityActionV7Schema.extend(
  withEntityQuantityV51,
);

export type EntityActionV8 = z.infer<typeof EntityActionV8Schema>;
