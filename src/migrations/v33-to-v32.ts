import type { CreditV1 } from "../mixins/with-credit.v1.schema";
import type { ArtistCreditV1 } from "../mixins/with-artist-credit.v1.schema";
import type { ArtistV33 } from "../models/artist.v33.schema";
import type { BeyondPaperV32 } from "../schemas/bypp.v32.schema";
import type { BeyondPaperV33 } from "../schemas/bypp.v33.schema";
import type { Migrator } from "./types";

/**
 * v33 → v32 (downgrade): mirror of `v32-to-v33`. **Lossy** only in form.
 *
 * v32 knows no `artists[]`: each file's `artistCredit` is written out again
 * as a `credit` (the artist's name and link, the file's licence or else the
 * artist's), and `artists[]` is dropped. Who is the same person across files
 * is no longer said, only shown by equal names and links.
 */
export const v33ToV32: Migrator<BeyondPaperV33, BeyondPaperV32> = (v33) => {
  const artistsByUid = new Map<string, ArtistV33>(
    v33.artists.map((artist) => [artist.uid, artist]),
  );
  const toCredit = (artistCredit: ArtistCreditV1): CreditV1 | null => {
    const artist = artistsByUid.get(artistCredit.artistUid);
    if (!artist) {
      return null;
    }
    const license = artistCredit.license ?? artist.license;
    return {
      name: artist.name,
      ...(artist.url ? { url: artist.url } : {}),
      ...(license ? { license } : {}),
    };
  };
  // A file's `artistCredit` written out as its `credit`; none, none.
  const creditOf = (artistCredit: ArtistCreditV1 | undefined) => {
    const credit = artistCredit ? toCredit(artistCredit) : null;
    return credit ? { credit } : {};
  };
  const { artists: _artists, image, ...rest } = v33;

  return {
    ...rest,
    version: 32,
    ...(image
      ? (({ artistCredit, ...cover }) => ({
          image: { ...cover, ...creditOf(artistCredit) },
        }))(image)
      : {}),
    assets: v33.assets.map(({ artistCredit, ...file }) => ({
      ...file,
      ...creditOf(artistCredit),
    })),
    entities: v33.entities.map(({ artistCredit, ...file }) => ({
      ...file,
      ...creditOf(artistCredit),
    })),
    sheets: v33.sheets.map(({ artistCredit, ...file }) => ({
      ...file,
      ...creditOf(artistCredit),
    })),
    widgets: v33.widgets.map(({ artistCredit, ...file }) => ({
      ...file,
      ...creditOf(artistCredit),
    })),
    sceneMaps: v33.sceneMaps.map(({ artistCredit, ...file }) => ({
      ...file,
      ...creditOf(artistCredit),
    })),
    sceneBackgrounds: v33.sceneBackgrounds.map(({ artistCredit, ...file }) => ({
      ...file,
      ...creditOf(artistCredit),
    })),
  };
};
