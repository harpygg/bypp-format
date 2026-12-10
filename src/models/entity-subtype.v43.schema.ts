/**
 * An entity sub-type, as of **bypp format v43**: v30's, on one of the eleven
 * entity types. Class, Species and Condition sit on `aspect`.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { EntitySubtypeV30Schema } from "./entity-subtype.v30.schema";
import { EntityTypeV14Schema } from "./entity.v14.schema";

export const EntitySubtypeV43Schema = EntitySubtypeV30Schema.extend({
  baseType: EntityTypeV14Schema,
});

export type EntitySubtypeV43 = z.infer<typeof EntitySubtypeV43Schema>;
