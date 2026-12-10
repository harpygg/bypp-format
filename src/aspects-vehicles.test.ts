import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV42Schema } from "./schemas/bypp.v42.schema";
import { BeyondPaperV43Schema } from "./schemas/bypp.v43.schema";

/**
 * Aspects, vehicles and one of a kind (v43): Fighter, the Millennium Falcon
 * and its two scenes, a speeder, the One Ring, Smaug; and what a v42 reader
 * keeps.
 */

const base = (version: number) => ({
  version,
  format: "bypp",
  name: "Test Bundle",
  exportedAt: "2026-03-22T12:00:00.000Z",
  bundleVersion: "1.0.0",
  license: "CC-BY",
  licenseVersion: "4.0",
  attribution: { authorName: "Alice" },
});

const fighter = { uid: "fighter", type: "aspect", name: "Fighter" };
const falcon = {
  uid: "falcon",
  type: "vehicle",
  name: "Millennium Falcon",
  unique: true,
  scenesUids: ["cockpit", "hold"],
};
const speeder = { uid: "speeder", type: "vehicle", name: "Speeder" };
const ring = { uid: "ring", type: "item", name: "The One Ring", unique: true };
const smaug = { uid: "smaug", type: "creature", name: "Smaug", unique: true };

const v43 = {
  ...base(43),
  entities: [fighter, falcon, speeder, ring, smaug],
  entitySubtypes: [
    { uid: "class", name: { en: "Class" }, baseType: "aspect" },
    { uid: "starships", name: { en: "Starships" }, baseType: "vehicle" },
  ],
  datasets: [
    { uid: "d1", name: "Ship", targets: ["vehicle", "place"] },
    { uid: "d2", name: "Class", targets: ["aspect"] },
  ],
  variables: [
    {
      uid: "v1",
      name: "Class",
      type: "entitySpawnRef",
      datasetsUids: ["d1"],
      targetsTypes: ["aspect", "class"],
    },
  ],
};

describe("aspects and vehicles (v43)", () => {
  it("reads an aspect, a unique vehicle with its scenes, a speeder in copies, Smaug", () => {
    const { entities } = BeyondPaperV43Schema.parse(v43);
    expect(entities.map((entity) => entity.type)).toEqual([
      "aspect",
      "vehicle",
      "vehicle",
      "item",
      "creature",
    ]);
    const [, parsedFalcon, parsedSpeeder, parsedRing, parsedSmaug] = entities;
    expect(parsedFalcon?.type === "vehicle" && parsedFalcon.scenesUids).toEqual([
      "cockpit",
      "hold",
    ]);
    expect(parsedSpeeder?.type === "vehicle" && parsedSpeeder.unique).toBeUndefined();
    expect(parsedRing?.type === "item" && parsedRing.unique).toBe(true);
    expect(parsedSmaug?.type === "creature" && parsedSmaug.unique).toBe(true);
  });

  it("refuses unique: false: absent is the only way to say copies", () => {
    const parsed = BeyondPaperV43Schema.safeParse({
      ...v43,
      entities: [{ ...ring, unique: false }],
    });
    expect(parsed.success).toBe(false);
  });

  it("keeps unique off every other type", () => {
    const { entities } = BeyondPaperV43Schema.parse({
      ...v43,
      entities: [{ uid: "bobby", type: "character", name: "Bobby", unique: true }],
    });
    expect(entities[0]).not.toHaveProperty("unique");
  });

  it("puts a sub-type on an aspect", () => {
    const { entitySubtypes } = BeyondPaperV43Schema.parse(v43);
    expect(entitySubtypes.map((subtype) => subtype.baseType)).toEqual([
      "aspect",
      "vehicle",
    ]);
  });

  it("refuses an aspect in v42", () => {
    const parsed = BeyondPaperV42Schema.safeParse({
      ...base(42),
      entities: [fighter],
    });
    expect(parsed.success).toBe(false);
  });
});

describe("v43 → v42", () => {
  const v42 = BeyondPaperV42Schema.parse(
    migrate(BeyondPaperV43Schema.parse(v43), 42),
  );

  it("turns an aspect into a note", () => {
    expect(v42.entities[0]).toMatchObject({ uid: "fighter", type: "note" });
  });

  it("turns the unique Falcon into a place that keeps its scenes", () => {
    expect(v42.entities[1]).toMatchObject({
      uid: "falcon",
      type: "place",
      scenesUids: ["cockpit", "hold"],
    });
    expect(v42.entities[1]).not.toHaveProperty("unique");
  });

  it("turns the speeder into a creature, with no scenes", () => {
    expect(v42.entities[2]).toMatchObject({ uid: "speeder", type: "creature" });
    expect(v42.entities[2]).not.toHaveProperty("scenesUids");
  });

  it("plays the One Ring in copies again", () => {
    expect(v42.entities[3]).toEqual(expect.objectContaining({ type: "item" }));
    expect(v42.entities[3]).not.toHaveProperty("unique");
  });

  it("plays Smaug in copies again", () => {
    expect(v42.entities[4]).toMatchObject({ uid: "smaug", type: "creature" });
    expect(v42.entities[4]).not.toHaveProperty("unique");
  });

  it("moves Class to notes and drops the sub-type on vehicles", () => {
    expect(v42.entitySubtypes).toEqual([
      expect.objectContaining({ uid: "class", baseType: "note" }),
    ]);
  });

  it("renames aspect and drops vehicle where a type is named", () => {
    expect(v42.datasets.map((dataset) => dataset.targets)).toEqual([
      ["place"],
      ["note"],
    ]);
    const [variable] = v42.variables;
    expect(variable && "targetsTypes" in variable && variable.targetsTypes).toEqual([
      "note",
      "class",
    ]);
  });
});

describe("v42 → v43", () => {
  it("infers nothing: a note stays a note, an item stays in copies", () => {
    const v42 = BeyondPaperV42Schema.parse({
      ...base(42),
      entities: [
        { uid: "fighter", type: "note", name: "Fighter" },
        { uid: "ring", type: "item", name: "The One Ring" },
      ],
    });
    const upgraded = BeyondPaperV43Schema.parse(migrate(v42, 43));
    expect(upgraded.entities.map((entity) => entity.type)).toEqual(["note", "item"]);
    expect(upgraded.entities[1]).not.toHaveProperty("unique");
  });
});
