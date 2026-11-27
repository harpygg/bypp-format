import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV32Schema } from "./schemas/bypp.v32.schema";
import { BeyondPaperV33Schema } from "./schemas/bypp.v33.schema";

/**
 * v33 credits media files by reference: `artists[]` lists who made them, once
 * each, and a file's `artistCredit` points into it. The v13 written-out
 * `credit` is gone from the files.
 */

const document = (content: Record<string, unknown>, version: number) => ({
  version,
  format: "bypp",
  name: "Test Bundle",
  exportedAt: "2026-03-22T12:00:00.000Z",
  bundleVersion: "1.0.0",
  license: "CC-BY",
  licenseVersion: "4.0",
  attribution: { authorName: "Alice" },
  ...content,
});

const image = (uid: string, credit?: Record<string, unknown>) => ({
  uid,
  name: uid,
  type: "image",
  dimensions: { width: 100, height: 100 },
  ...(credit ? { credit } : {}),
});

const carlos = {
  name: "Carlos Castilho",
  url: "https://www.artstation.com/carloscastilho",
};

type V33 = ReturnType<typeof BeyondPaperV33Schema.parse>;
const upgrade = (assets: unknown[]): V33 =>
  BeyondPaperV33Schema.parse(migrate(document({ assets }, 32), 33));

describe("artists (v33)", () => {
  it("parses a file credited by reference to a listed artist", () => {
    const parsed = BeyondPaperV33Schema.parse(
      document(
        {
          artists: [{ uid: "a1", ...carlos, license: "ARR" }],
          assets: [
            {
              ...image("abacus"),
              artistCredit: { artistUid: "a1", license: "CC-BY" },
            },
          ],
        },
        33,
      ),
    );
    expect(parsed.artists[0]?.name).toBe("Carlos Castilho");
    expect(parsed.assets[0]?.artistCredit).toEqual({
      artistUid: "a1",
      license: "CC-BY",
    });
  });

  it("reads a document without artists as listing none", () => {
    expect(BeyondPaperV33Schema.parse(document({}, 33)).artists).toEqual([]);
  });

  it("drops a written-out credit from a v33 file", () => {
    const parsed = BeyondPaperV33Schema.parse(
      document({ assets: [image("abacus", carlos)] }, 33),
    );
    expect(parsed.assets[0]).not.toHaveProperty("credit");
  });

  it("rejects an artist with no name", () => {
    const result = BeyondPaperV33Schema.safeParse(
      document({ artists: [{ uid: "a1", name: "" }] }, 33),
    );
    expect(result.success).toBe(false);
  });
});

describe("v32 → v33", () => {
  it("lists an artist once however many files name them", () => {
    const v33 = upgrade([
      image("abacus", carlos),
      image("amulet", carlos),
      image("basket", carlos),
    ]);
    expect(v33.artists).toHaveLength(1);
    const [artist] = v33.artists;
    expect(v33.assets.map((asset) => asset.artistCredit?.artistUid)).toEqual([
      artist?.uid,
      artist?.uid,
      artist?.uid,
    ]);
  });

  it("is the same artist whatever the case and surrounding spaces of the name", () => {
    const v33 = upgrade([
      image("abacus", carlos),
      image("amulet", { ...carlos, name: "  carlos castilho " }),
    ]);
    expect(v33.artists).toHaveLength(1);
  });

  it("keeps two people of one name apart when their links differ", () => {
    const v33 = upgrade([
      image("abacus", { name: "Jane", url: "https://jane.one" }),
      image("amulet", { name: "Jane", url: "https://jane.two" }),
    ]);
    expect(v33.artists).toHaveLength(2);
  });

  it("takes two missing links for the same person", () => {
    const v33 = upgrade([
      image("abacus", { name: "Jane" }),
      image("amulet", { name: "Jane" }),
    ]);
    expect(v33.artists).toHaveLength(1);
  });

  it("gives the artist a licence when all their files share it", () => {
    const v33 = upgrade([
      image("abacus", { ...carlos, license: "ARR" }),
      image("amulet", { ...carlos, license: "ARR" }),
    ]);
    expect(v33.artists[0]?.license).toBe("ARR");
    expect(v33.assets.map((asset) => asset.artistCredit?.license)).toEqual([
      undefined,
      undefined,
    ]);
  });

  it("leaves each file its own licence when they differ, and none the bundle's", () => {
    const v33 = upgrade([
      image("abacus", { ...carlos, license: "ARR" }),
      image("amulet", { ...carlos, license: "CC-BY" }),
      image("basket", carlos),
    ]);
    expect(v33.artists[0]?.license).toBeUndefined();
    expect(v33.assets.map((asset) => asset.artistCredit?.license)).toEqual([
      "ARR",
      "CC-BY",
      undefined,
    ]);
  });

  it("credits nobody on a file that credited nobody", () => {
    const v33 = upgrade([image("abacus")]);
    expect(v33.artists).toEqual([]);
    expect(v33.assets[0]).not.toHaveProperty("artistCredit");
  });

  it("swaps the credit on every media-bearing category, the cover included", () => {
    const v33 = BeyondPaperV33Schema.parse(
      migrate(
        document(
          {
            image: { small: "https://x/s.webp", credit: carlos },
            entities: [{ uid: "e1", type: "item", name: "Abacus", credit: carlos }],
            sheets: [{ uid: "s1", widgetUids: [], credit: carlos }],
          },
          32,
        ),
        33,
      ),
    );
    expect(v33.artists).toHaveLength(1);
    expect(v33.image?.artistCredit?.artistUid).toBe(v33.artists[0]?.uid);
    expect(v33.entities[0]?.artistCredit?.artistUid).toBe(v33.artists[0]?.uid);
    expect(v33.sheets[0]?.artistCredit?.artistUid).toBe(v33.artists[0]?.uid);
  });
});

describe("v33 → v32", () => {
  it("writes each file's credit out again: the artist's name and link, its licence or else theirs", () => {
    const v32 = BeyondPaperV32Schema.parse(
      migrate(
        document(
          {
            artists: [{ uid: "a1", ...carlos, license: "ARR" }],
            assets: [
              { ...image("abacus"), artistCredit: { artistUid: "a1" } },
              {
                ...image("amulet"),
                artistCredit: { artistUid: "a1", license: "CC-BY" },
              },
            ],
          },
          33,
        ),
        32,
      ),
    );
    expect(v32).not.toHaveProperty("artists");
    expect(v32.assets.map((asset) => asset.credit)).toEqual([
      { ...carlos, license: "ARR" },
      { ...carlos, license: "CC-BY" },
    ]);
  });

  it("round-trips v32 → v33 → v32 unchanged", () => {
    const assets = [
      image("abacus", { ...carlos, license: "ARR" }),
      image("amulet", { ...carlos, license: "CC-BY" }),
      image("basket", { name: "Jane" }),
      image("chalk"),
    ];
    const back = BeyondPaperV32Schema.parse(
      migrate(migrate(document({ assets }, 32), 33), 32),
    );
    expect(back.assets).toEqual(BeyondPaperV32Schema.parse(document({ assets }, 32)).assets);
  });
});
