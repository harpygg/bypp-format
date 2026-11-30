/**
 * Sheet model, as of **bypp format v33**: a sheet credits its background
 * image by reference to an artist (`artistCredit`, see
 * `with-artist-credit.v1.schema`) instead of v8's written-out `credit`.
 */

import type { z } from "zod/v3";
import { WithArtistCreditV1Schema } from "../mixins/with-artist-credit.v1.schema";
import { SheetV8Schema } from "./sheet.v8.schema";

export const SheetV9Schema = SheetV8Schema.omit({ credit: true }).merge(
  WithArtistCreditV1Schema,
);

export type SheetV9 = z.infer<typeof SheetV9Schema>;
