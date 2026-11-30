/**
 * The bundle's cover, as of **bypp format v33**: credited by reference to an
 * artist (`artistCredit`, see `with-artist-credit.v1.schema`) instead of
 * v14's written-out `credit`.
 */

import type { z } from "zod/v3";
import { WithArtistCreditV1Schema } from "../mixins/with-artist-credit.v1.schema";
import { WithImagesUrlsV3Schema } from "../mixins/with-images-urls.v3.schema";

export const BundleImageV15Schema = WithImagesUrlsV3Schema.merge(
  WithArtistCreditV1Schema,
);

export type BundleImageV15 = z.infer<typeof BundleImageV15Schema>;
