/**
 * Widget schema as **introduced in bypp format v46** — v19 with a
 * `bigNumber`'s `showMax`.
 *
 * A big number whose value has a maximum reads "12 / 20". `showMax: false`
 * hides the maximum: "12". Absent or `true`: a reader shows it.
 *
 * Every other variant is v19's.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { WidgetBigNumberV19Schema, WidgetV19Schema } from "./widget.v19.schema";

const [
  empty,
  ,
  plainText,
  toggle,
  bulletList,
  inlineList,
  pips,
  bar,
  entityImage,
  wheel,
  actionRoll,
  entityGrid,
] = WidgetV19Schema.options;

export const WidgetBigNumberV46Schema = WidgetBigNumberV19Schema.extend({
  showMax: z.boolean().optional(),
});
export type WidgetBigNumberV46 = z.infer<typeof WidgetBigNumberV46Schema>;

export const WidgetV46Schema = z.discriminatedUnion("type", [
  empty,
  WidgetBigNumberV46Schema,
  plainText,
  toggle,
  bulletList,
  inlineList,
  pips,
  bar,
  entityImage,
  wheel,
  actionRoll,
  entityGrid,
]);
export type WidgetV46 = z.infer<typeof WidgetV46Schema>;
