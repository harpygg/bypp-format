import { z } from "zod/v3";
import { CcLicenseV3Schema } from "../schemas/bypp.v3.schema";
import { ArtistUidSchema } from "../uid";

/**
 * Who made one media file, by reference to an artist of the document's
 * `artists[]` (see `artist.v33.schema`), as **introduced in bypp format v33**.
 *
 *  - `artistUid` — an entry of `artists[]`. Required whenever the block is
 *    present: a credit without an artist credits nobody.
 *  - `license` — the licence of THIS FILE when it differs from the artist's
 *    own. Absent means "the artist's licence", or, when the artist has none,
 *    the bundle's.
 *
 * Why a reference and not the name written out (the v13 `credit`): a bundle of
 * 120 illustrations by one artist said who they were 120 times, and a reader
 * could not tell two files by the same person from two files by two people of
 * the same name. The artist is written once; each file points at them.
 */
export const ArtistCreditV1Schema = z.object({
  artistUid: ArtistUidSchema,
  license: CcLicenseV3Schema.optional(),
});

export type ArtistCreditV1 = z.infer<typeof ArtistCreditV1Schema>;

/** Mixin: an optional per-file `artistCredit`. Replaces v13's `credit`. */
export const WithArtistCreditV1Schema = z.object({
  artistCredit: ArtistCreditV1Schema.optional(),
});

export type WithArtistCreditV1 = z.infer<typeof WithArtistCreditV1Schema>;
