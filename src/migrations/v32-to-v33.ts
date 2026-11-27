import type { CreditV1 } from "../mixins/with-credit.v1.schema";
import type { ArtistCreditV1 } from "../mixins/with-artist-credit.v1.schema";
import type { ArtistV33 } from "../models/artist.v33.schema";
import type { BeyondPaperV32 } from "../schemas/bypp.v32.schema";
import type { BeyondPaperV33 } from "../schemas/bypp.v33.schema";
import type { Migrator } from "./types";

// One artist per name (case and surrounding spaces aside) and link, two
// missing links being the same: never two people folded into one.
const artistKey = (credit: CreditV1) =>
  `${credit.name.trim().toLowerCase()}\u0000${credit.url ?? ""}`;

/**
 * Lists every written-out credit of a v32 document as artists, once each.
 * An artist takes a licence only when every file of theirs has the same one;
 * otherwise each file keeps its own, so that a file with none still means
 * "the bundle's licence".
 */
export const artistsFromCredits = (credits: readonly CreditV1[]) => {
  const byKey = new Map<string, { artist: ArtistV33; licenses: Set<string> }>();
  for (const credit of credits) {
    const key = artistKey(credit);
    const known = byKey.get(key);
    if (known) {
      known.licenses.add(credit.license ?? "");
      continue;
    }
    byKey.set(key, {
      artist: {
        uid: `artist-${byKey.size + 1}`,
        name: credit.name.trim(),
        ...(credit.url ? { url: credit.url } : {}),
      },
      licenses: new Set([credit.license ?? ""]),
    });
  }
  const artists = [...byKey.values()].map(({ artist, licenses }) => {
    const [only] = licenses;
    return licenses.size === 1 && only
      ? { ...artist, license: credits.find((c) => c.license === only)?.license }
      : artist;
  });
  const toArtistCredit = (credit: CreditV1): ArtistCreditV1 => {
    const index = [...byKey.keys()].indexOf(artistKey(credit));
    const artist = artists[index];
    if (!artist) {
      throw new Error("v32-to-v33: a credit lost its artist");
    }
    return {
      artistUid: artist.uid,
      ...(credit.license && !artist.license
        ? { license: credit.license }
        : {}),
    };
  };
  return { artists, toArtistCredit };
};

/**
 * v32 → v33 (upgrade). **Non-lossy.**
 *
 * Every written-out `credit` (assets, entities, sheets, widgets, scene maps
 * and backgrounds, the cover) becomes an artist of `artists[]`, listed once
 * however many files name them, and an `artistCredit` on each file, keeping
 * the file's licence when it is not the artist's.
 */
export const v32ToV33: Migrator<BeyondPaperV32, BeyondPaperV33> = (v32) => {
  const credits = [
    v32.image?.credit,
    ...v32.assets.map((file) => file.credit),
    ...v32.entities.map((file) => file.credit),
    ...v32.sheets.map((file) => file.credit),
    ...v32.widgets.map((file) => file.credit),
    ...v32.sceneMaps.map((file) => file.credit),
    ...v32.sceneBackgrounds.map((file) => file.credit),
  ].filter((credit): credit is CreditV1 => !!credit);
  const { artists, toArtistCredit } = artistsFromCredits(credits);
  // A file's `credit` swapped for its `artistCredit`; none, none.
  const artistCreditOf = (credit: CreditV1 | undefined) =>
    credit ? { artistCredit: toArtistCredit(credit) } : {};

  return {
    ...v32,
    version: 33,
    artists,
    ...(v32.image
      ? (({ credit, ...image }) => ({
          image: { ...image, ...artistCreditOf(credit) },
        }))(v32.image)
      : {}),
    assets: v32.assets.map(({ credit, ...file }) => ({
      ...file,
      ...artistCreditOf(credit),
    })),
    entities: v32.entities.map(({ credit, ...file }) => ({
      ...file,
      ...artistCreditOf(credit),
    })),
    sheets: v32.sheets.map(({ credit, ...file }) => ({
      ...file,
      ...artistCreditOf(credit),
    })),
    widgets: v32.widgets.map(({ credit, ...file }) => ({
      ...file,
      ...artistCreditOf(credit),
    })),
    sceneMaps: v32.sceneMaps.map(({ credit, ...file }) => ({
      ...file,
      ...artistCreditOf(credit),
    })),
    sceneBackgrounds: v32.sceneBackgrounds.map(({ credit, ...file }) => ({
      ...file,
      ...artistCreditOf(credit),
    })),
  };
};
