/**
 * An action an entity carries itself, as of **bypp format v48**: v6 with its
 * `zone` re-typed (`action-outcome.v48.schema`), which may roll a random
 * table: the same sections as a `roll` variable's (`variable.v21.schema`),
 * one vocabulary.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { withActionZoneV48 } from "./action-outcome.v48.schema";
import { EntityActionV6Schema } from "./entity-action.v6.schema";

export const EntityActionV7Schema = EntityActionV6Schema.extend(withActionZoneV48);

export type EntityActionV7 = z.infer<typeof EntityActionV7Schema>;
