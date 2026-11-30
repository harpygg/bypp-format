/**
 * Widget models, as of **bypp format v36**: a widget may show in play, in a
 * lane (`lane`). Every variant is v16's, plus that optional field.
 *
 * In play, three lanes are stacked over the bar of the selected character,
 * top first. The widgets in them are a dataset's own (its `laneWidgetUids`,
 * `dataset.v5`), entirely apart from its sheet's widgets:
 *
 *  - a widget listed in a dataset's `laneWidgetUids` carries a `lane` and is
 *    never listed in any sheet's `widgetUids`;
 *  - a widget in a sheet's `widgetUids` has no `lane`.
 *
 * A lane's widgets sit beside those of every other dataset of the same
 * character, ordered by `weight`: a weight rather than an index, because two
 * characters don't have the same datasets, so no index could hold for both.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import {
  WidgetActionRollV16Schema,
  WidgetEntityGridV16Schema,
  WidgetPipsV16Schema,
  WidgetV16Schema,
} from "./widget.v16.schema";

/**
 * Where a widget shows in play.
 *
 *  - `index` — which lane: `0`, `1` or `2`, top first.
 *  - `weight` — its place among the lane's widgets of every dataset of the
 *    same character, lightest first.
 *  - `audience` — who sees it: `"gm"`, `"controller"` (whoever plays the
 *    character) or `"all"`. Absent: a reader's own default. A loose string,
 *    so that a reader skips a value it does not know.
 *  - `grow` — its width. Absent, its own natural width; present, its share
 *    of the room the natural-width widgets of its lane leave: two widgets
 *    at `3` and `1` split it three to one.
 */
export const WidgetLaneV17Schema = z.object({
  index: z.number().int().nonnegative(),
  weight: z.number(),
  audience: z.string().optional(),
  grow: z.number().positive().optional(),
});

export type WidgetLaneV17 = z.infer<typeof WidgetLaneV17Schema>;

const WITH_LANE = { lane: WidgetLaneV17Schema.optional() };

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
] = WidgetV16Schema.options;

export const WidgetPipsV17Schema = WidgetPipsV16Schema.extend(WITH_LANE);

export type WidgetPipsV17 = z.infer<typeof WidgetPipsV17Schema>;

export const WidgetActionRollV17Schema =
  WidgetActionRollV16Schema.extend(WITH_LANE);

export type WidgetActionRollV17 = z.infer<typeof WidgetActionRollV17Schema>;

export const WidgetEntityGridV17Schema =
  WidgetEntityGridV16Schema.extend(WITH_LANE);

export type WidgetEntityGridV17 = z.infer<typeof WidgetEntityGridV17Schema>;

export const WidgetV17Schema = z.discriminatedUnion("type", [
  empty.extend(WITH_LANE),
  bigNumber.extend(WITH_LANE),
  plainText.extend(WITH_LANE),
  toggle.extend(WITH_LANE),
  bulletList.extend(WITH_LANE),
  inlineList.extend(WITH_LANE),
  WidgetPipsV17Schema,
  bar.extend(WITH_LANE),
  entityImage.extend(WITH_LANE),
  wheel.extend(WITH_LANE),
  WidgetActionRollV17Schema,
  WidgetEntityGridV17Schema,
]);

export type WidgetV17 = z.infer<typeof WidgetV17Schema>;
