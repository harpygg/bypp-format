/**
 * Widget models, as of **bypp format v40**: a widget shows in play by its
 * `slot`, apart from any sheet, as an attributes set's (`attributes-set.v40`).
 * Every variant is v17's, without `lane` (a dataset's lanes are gone) and
 * with that optional field.
 *
 * A slot is where in play, and how:
 *
 *  - `kind` — `"lane"` (one of its set's lanes, `laneUid`), `"portrait"` (the
 *    selected character's round portrait, `place`: `"main"`, its band, or an
 *    arc: `"top-left"`, `"top-right"`, `"bottom"`), `"strip"` (under a
 *    present's square in the presents strip) or `"token"` (by the token on
 *    the map). A loose string: a reader skips a kind it does not know.
 *  - `weight` — its place among everything in the same slot, every set's
 *    mixed, lightest first.
 *  - `visibility` — in the strip and by the token, `"always"` or `"hover"`.
 *  - `audience` — who sees it there: `"gm"`, `"controller"` or `"all"`.
 *
 * What each slot draws: anything on a lane; on the portrait, the value alone
 * (`bigNumber`); in the strip and by the token, a `bar` or `pips`.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { AttributesSetLaneUidSchema } from "../uid";
import {
  WidgetActionRollV17Schema,
  WidgetEntityGridV17Schema,
  WidgetPipsV17Schema,
  WidgetV17Schema,
} from "./widget.v17.schema";

export const WidgetSlotV18Schema = z.object({
  kind: z.string(),
  weight: z.number(),
  laneUid: AttributesSetLaneUidSchema.optional(),
  place: z.string().optional(),
  visibility: z.string().optional(),
  audience: z.string().optional(),
});

export type WidgetSlotV18 = z.infer<typeof WidgetSlotV18Schema>;

const WITH_SLOT = { slot: WidgetSlotV18Schema.optional() };
const NO_LANE = { lane: true } as const;

const [
  empty,
  bigNumber,
  plainText,
  toggle,
  bulletList,
  inlineList,
  ,
  bar,
  entityImage,
  wheel,
] = WidgetV17Schema.options;

export const WidgetPipsV18Schema = WidgetPipsV17Schema.omit(NO_LANE).extend(
  WITH_SLOT,
);

export type WidgetPipsV18 = z.infer<typeof WidgetPipsV18Schema>;

export const WidgetActionRollV18Schema =
  WidgetActionRollV17Schema.omit(NO_LANE).extend(WITH_SLOT);

export type WidgetActionRollV18 = z.infer<typeof WidgetActionRollV18Schema>;

export const WidgetEntityGridV18Schema =
  WidgetEntityGridV17Schema.omit(NO_LANE).extend(WITH_SLOT);

export type WidgetEntityGridV18 = z.infer<typeof WidgetEntityGridV18Schema>;

export const WidgetV18Schema = z.discriminatedUnion("type", [
  empty.omit(NO_LANE).extend(WITH_SLOT),
  bigNumber.omit(NO_LANE).extend(WITH_SLOT),
  plainText.omit(NO_LANE).extend(WITH_SLOT),
  toggle.omit(NO_LANE).extend(WITH_SLOT),
  bulletList.omit(NO_LANE).extend(WITH_SLOT),
  inlineList.omit(NO_LANE).extend(WITH_SLOT),
  WidgetPipsV18Schema,
  bar.omit(NO_LANE).extend(WITH_SLOT),
  entityImage.omit(NO_LANE).extend(WITH_SLOT),
  wheel.omit(NO_LANE).extend(WITH_SLOT),
  WidgetActionRollV18Schema,
  WidgetEntityGridV18Schema,
]);

export type WidgetV18 = z.infer<typeof WidgetV18Schema>;
