/**
 * Widget models, as of **bypp format v33**: every widget credits its image by
 * reference to an artist (`artistCredit`, see `with-artist-credit.v1.schema`)
 * instead of v15's written-out `credit`. Nothing else changes: each variant
 * is v15's, its `credit` swapped.
 */

import { z } from "zod/v3";
import { WithArtistCreditV1Schema } from "../mixins/with-artist-credit.v1.schema";
import { WidgetPipsV15Schema, WidgetV15Schema } from "./widget.v15.schema";

const NO_CREDIT = { credit: true } as const;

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
  actionRoll,
  entityGrid,
] = WidgetV15Schema.options;

export const WidgetPipsV16Schema = WidgetPipsV15Schema.omit(NO_CREDIT).merge(
  WithArtistCreditV1Schema,
);

export type WidgetPipsV16 = z.infer<typeof WidgetPipsV16Schema>;

export const WidgetActionRollV16Schema = actionRoll
  .omit(NO_CREDIT)
  .merge(WithArtistCreditV1Schema);

export type WidgetActionRollV16 = z.infer<typeof WidgetActionRollV16Schema>;

export const WidgetEntityGridV16Schema = entityGrid
  .omit(NO_CREDIT)
  .merge(WithArtistCreditV1Schema);

export type WidgetEntityGridV16 = z.infer<typeof WidgetEntityGridV16Schema>;

export const WidgetV16Schema = z.discriminatedUnion("type", [
  empty.omit(NO_CREDIT).merge(WithArtistCreditV1Schema),
  bigNumber.omit(NO_CREDIT).merge(WithArtistCreditV1Schema),
  plainText.omit(NO_CREDIT).merge(WithArtistCreditV1Schema),
  toggle.omit(NO_CREDIT).merge(WithArtistCreditV1Schema),
  bulletList.omit(NO_CREDIT).merge(WithArtistCreditV1Schema),
  inlineList.omit(NO_CREDIT).merge(WithArtistCreditV1Schema),
  WidgetPipsV16Schema,
  bar.omit(NO_CREDIT).merge(WithArtistCreditV1Schema),
  entityImage.omit(NO_CREDIT).merge(WithArtistCreditV1Schema),
  wheel.omit(NO_CREDIT).merge(WithArtistCreditV1Schema),
  WidgetActionRollV16Schema,
  WidgetEntityGridV16Schema,
]);

export type WidgetV16 = z.infer<typeof WidgetV16Schema>;
