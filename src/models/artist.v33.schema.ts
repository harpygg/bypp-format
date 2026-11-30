/**
 * Someone credited on the document's media files, as **introduced in bypp
 * format v33**:
 *
 *   { uid: "a1", name: "Carlos Castilho",
 *     url: "https://www.artstation.com/carloscastilho", license: "ARR" }
 *
 *  - `name` — who to credit.
 *  - `url` — where to find them (portfolio, shop, profile page).
 *  - `license` — the licence their files are under, unless a file's own
 *    `artistCredit.license` says otherwise. Absent means "the bundle's".
 *
 * Listed once at the root (`artists[]`); files point at them through
 * `artistCredit` (see `with-artist-credit.v1.schema`).
 */

import { z } from "zod/v3";
import { CcLicenseV3Schema } from "../schemas/bypp.v3.schema";
import { ArtistUidSchema } from "../uid";

export const ArtistV33Schema = z.object({
  uid: ArtistUidSchema,
  name: z.string().min(1),
  url: z.string().url().optional(),
  license: CcLicenseV3Schema.optional(),
});

export type ArtistV33 = z.infer<typeof ArtistV33Schema>;
