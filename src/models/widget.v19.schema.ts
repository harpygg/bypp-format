/**
 * Widget schema as **introduced in bypp format v41** — v18 with a
 * `bigNumber`'s `icon`.
 *
 * From v41 how a number looks in play is its attributes set's widget's (see
 * `variable.v17.schema`): a bar's `barColor`, pips' `icon` and
 * `style.color`, a big number's `style.color` and now its `icon`, an icon
 * name drawn before its value (AC behind a shield). A reader draws what it
 * knows of it.
 *
 * Every other variant is v18's.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import {
  WidgetActionRollV18Schema,
  WidgetEntityGridV18Schema,
  WidgetPipsV18Schema,
  WidgetV18Schema,
} from "./widget.v18.schema";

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
] = WidgetV18Schema.options;

export const WidgetBigNumberV19Schema = bigNumber.extend({
  icon: z.string().optional(),
});
export type WidgetBigNumberV19 = z.infer<typeof WidgetBigNumberV19Schema>;

export const WidgetV19Schema = z.discriminatedUnion("type", [
  empty,
  WidgetBigNumberV19Schema,
  plainText,
  toggle,
  bulletList,
  inlineList,
  WidgetPipsV18Schema,
  bar,
  entityImage,
  wheel,
  WidgetActionRollV18Schema,
  WidgetEntityGridV18Schema,
]);
export type WidgetV19 = z.infer<typeof WidgetV19Schema>;
