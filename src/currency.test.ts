import { describe, expect, it, test } from "vitest";
import { migrate } from "./migrations";
import { SystemVariableUidV47Schema } from "./models/system-variable.v47.schema";
import { BeyondPaperV46Schema } from "./schemas/bypp.v46.schema";
import { BeyondPaperV47Schema } from "./schemas/bypp.v47.schema";

/** v47: a countable item may be a currency, an item has a price, a character summons. */

const currency = { abbreviation: "gp", position: "after", writesPrices: true };

const goldPiece = {
  uid: "gold",
  type: "item",
  name: "Gold piece",
  item: { kind: "countable", currency },
  data: { "system-price": 100 },
};
const longsword = {
  uid: "longsword",
  type: "item",
  name: "Longsword",
  data: { "system-price": 1500 },
};
const arrows = {
  uid: "arrows",
  type: "item",
  name: "Arrow",
  item: { kind: "countable" },
};
const ranasGold = {
  uid: "ranas-gold",
  entityUid: "gold",
  owner: { kind: "entity", uid: "rana" },
  data: { "system-quantity": 37 },
};

const document = (version: number, entities: unknown[]) => ({
  version,
  format: "bypp",
  name: "Test Bundle",
  exportedAt: "2026-03-22T12:00:00.000Z",
  bundleVersion: "1.0.0",
  license: "CC-BY",
  licenseVersion: "4.0",
  attribution: { authorName: "Alice" },
  entities,
  entitySpawns: [ranasGold],
});

describe("v47 currency", () => {
  it("carries a currency, its value and how many Rana has", () => {
    const parsed = BeyondPaperV47Schema.parse(document(47, [goldPiece]));
    expect(parsed.entities[0]).toMatchObject(goldPiece);
    expect(parsed.entitySpawns[0]?.data).toEqual({ "system-quantity": 37 });
  });

  it("leaves a countable item that is not money as it is", () => {
    const parsed = BeyondPaperV47Schema.parse(document(47, [arrows]));
    expect(parsed.entities[0]?.item).toEqual({ kind: "countable" });
  });

  test.each([
    ["an empty abbreviation", { ...currency, abbreviation: "" }],
    ["a blank abbreviation", { ...currency, abbreviation: " " }],
    ["an unknown position", { ...currency, position: "above" }],
    ["no word on writing prices", { abbreviation: "gp", position: "after" }],
  ])("refuses %s", (_, broken) => {
    const item = { kind: "countable", currency: broken };
    expect(
      BeyondPaperV47Schema.safeParse(document(47, [{ ...goldPiece, item }]))
        .success,
    ).toBe(false);
  });

  it("a chipped longsword has its own price", () => {
    const chipped = {
      uid: "ranas-longsword",
      entityUid: "longsword",
      owner: { kind: "entity", uid: "rana" },
      data: { "system-price": 800 },
    };
    const doc = { ...document(47, [longsword]), entitySpawns: [chipped] };
    expect(BeyondPaperV47Schema.parse(doc).entitySpawns[0]).toMatchObject(
      chipped,
    );
    const down = BeyondPaperV46Schema.parse(migrate(doc, 46));
    expect(down.entitySpawns[0]?.data).toEqual({ "system-price": 800 });
  });

  it("Rana's summons are entities, kept both ways", () => {
    const data = { "system-summons": ["wolf", "bear"] };
    const rana = { uid: "rana", type: "character", name: "Rana", data };
    const down = migrate(document(47, [rana]), 46);
    expect(BeyondPaperV46Schema.parse(down).entities[0]?.data).toEqual(data);
    const up = BeyondPaperV47Schema.parse(migrate(document(46, [rana]), 47));
    expect(up.entities[0]?.data).toEqual(data);
  });

  it("reserves system-price and system-summons beside the uids it had", () => {
    expect(SystemVariableUidV47Schema.options).toContain("system-price");
    expect(SystemVariableUidV47Schema.options).toContain("system-summons");
    expect(SystemVariableUidV47Schema.options).toContain("system-weight");
  });

  it("v46 → v47 makes no coin of a countable item", () => {
    const up = BeyondPaperV47Schema.parse(migrate(document(46, [arrows]), 47));
    expect(up.entities[0]?.item).toEqual({ kind: "countable" });
  });

  it("v47 → v46 keeps the count and the numbers, not what made it money", () => {
    const down = BeyondPaperV46Schema.parse(
      migrate(document(47, [goldPiece, longsword]), 46),
    );
    expect(down.entities[0]?.item).toEqual({ kind: "countable" });
    expect(down.entities[0]?.data).toEqual({ "system-price": 100 });
    expect(down.entities[1]?.data).toEqual({ "system-price": 1500 });
    expect(down.entitySpawns[0]?.data).toEqual({ "system-quantity": 37 });
  });
});
