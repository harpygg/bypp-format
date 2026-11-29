import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV38Schema } from "./schemas/bypp.v38.schema";
import { BeyondPaperV39Schema } from "./schemas/bypp.v39.schema";

/**
 * A character's own modes checked on itself (v39): Beau's "Raging", and what
 * a v38 reader keeps of it.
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

const raging = {
  uid: "raging",
  label: { en: "Raging" },
  arrival: "off",
  updates: [{ variableUid: "str", formula: "<p>$Strength + 2</p>" }],
};

const beau = {
  uid: "beau",
  type: "character",
  name: "Beau",
  modes: [raging],
  activeModes: ["raging"],
};

const v39 = { ...base(39), entities: [beau] };

describe("a character's checked modes (v39)", () => {
  it("keeps the modes a character checks on itself", () => {
    const parsed = BeyondPaperV39Schema.parse(v39);
    const [entity] = parsed.entities;
    expect(entity?.type === "character" && entity.activeModes).toEqual([
      "raging",
    ]);
  });

  it("reads a character without activeModes as in its arrival state", () => {
    const { activeModes: _activeModes, ...plain } = beau;
    const parsed = BeyondPaperV39Schema.parse({ ...v39, entities: [plain] });
    const [entity] = parsed.entities;
    expect(entity?.type === "character" && entity.activeModes).toBeUndefined();
  });

  it("carries no activeModes on another type: they live on its spawns", () => {
    const parsed = BeyondPaperV39Schema.parse({
      ...v39,
      entities: [{ ...beau, uid: "goblin", type: "creature" }],
    });
    expect(parsed.entities[0]).not.toHaveProperty("activeModes");
  });

  it("goes down to v38 without the checks, the modes kept", () => {
    const v38 = BeyondPaperV38Schema.parse(migrate(structuredClone(v39), 38));
    expect(v38.entities[0]).not.toHaveProperty("activeModes");
    expect(v38.entities[0]?.modes).toEqual([raging]);
  });

  it("comes up from v38 unchanged", () => {
    const { activeModes: _activeModes, ...plain } = beau;
    const v38 = { ...base(38), entities: [plain] };
    const up = BeyondPaperV39Schema.parse(migrate(structuredClone(v38), 39));
    expect(up.entities[0]).not.toHaveProperty("activeModes");
  });
});
