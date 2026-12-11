/**
 * An action an entity carries itself, as **introduced in bypp format v45** —
 * v5 with `zone`, its outcomes (`action-outcome.v45.schema`): the same
 * sections as a `roll` variable's (`variable.v20.schema`), one vocabulary.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { withActionZoneV45 } from "./action-outcome.v45.schema";
import { EntityActionV5Schema } from "./entity-action.v5.schema";

export const EntityActionV6Schema = EntityActionV5Schema.extend(withActionZoneV45);

export type EntityActionV6 = z.infer<typeof EntityActionV6Schema>;
