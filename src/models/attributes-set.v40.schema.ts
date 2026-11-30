/**
 * Attributes set schema, as **introduced in bypp format v40**: what a bundle
 * shows of a character in play, apart from its datasets. The preset's
 * « Combat »: the HP as a bar and the AC on a lane of its own, the AC again
 * on the round portrait's top-left arc.
 *
 *  - `name` — what the set is called: « Combat ».
 *  - `targets`, `targetsSubtypes`, `targetTagsGroup`, `onlyIf` — which
 *    entities it is for, read exactly as a dataset's (`dataset.v3`,
 *    `dataset.v6`): the characters; the Monk's set, only if their Class
 *    holds the Monk.
 *  - `lanes` — its own lanes over the character's bar, each a `uid` unique
 *    within the set and a `weight`. The lanes of every set a character
 *    takes show together, lightest first; a lane is never shared between
 *    two sets.
 *  - `widgetUids` — the widgets it shows, each placed by its `slot`
 *    (`widget.v18`). They are its own: never listed by a sheet.
 *
 * A reader showing a set's widget on an attribute the entity lacks shows
 * nothing.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import {
  AttributesSetLaneUidSchema,
  AttributesSetUidSchema,
  EntitySubtypeUidSchema,
  WidgetUidSchema,
} from "../uid";
import { DatasetTargetV2Schema } from "./dataset.v2.schema";
import { DatasetConditionV6Schema } from "./dataset.v6.schema";

export const AttributesSetLaneV40Schema = z.object({
  uid: AttributesSetLaneUidSchema,
  weight: z.number(),
});

export type AttributesSetLaneV40 = z.infer<typeof AttributesSetLaneV40Schema>;

export const AttributesSetV40Schema = z.object({
  uid: AttributesSetUidSchema,
  name: z.string(),
  targets: z.array(DatasetTargetV2Schema).default([]),
  targetsSubtypes: z.array(EntitySubtypeUidSchema).default([]),
  targetTagsGroup: z.enum(["every", "some"]).optional(),
  onlyIf: z.array(DatasetConditionV6Schema).optional(),
  lanes: z.array(AttributesSetLaneV40Schema).default([]),
  widgetUids: z.array(WidgetUidSchema).default([]),
});

export type AttributesSetV40 = z.infer<typeof AttributesSetV40Schema>;
