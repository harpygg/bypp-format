import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV47Schema } from "./schemas/bypp.v47.schema";
import { BeyondPaperV48Schema } from "./schemas/bypp.v48.schema";

/** v48: a dataset ranks its variables, Strength first, as in the rulebook. */

const character = {
  uid: "character",
  name: "Character",
  targets: ["character"],
  targetTagsGroup: "some",
  targetsSubtypes: [],
  categories: [{ uid: "abilities", name: "Abilities", icon: "star" }],
};

const document = (version: number, dataset: object) => ({
  version,
  format: "bypp",
  name: "Test Bundle",
  exportedAt: "2026-03-22T12:00:00.000Z",
  bundleVersion: "1.0.0",
  license: "CC-BY",
  licenseVersion: "4.0",
  attribution: { authorName: "Alice" },
  datasets: [dataset],
});

describe("v48 variables order", () => {
  it("carries the order chosen, and reads none as an empty list", () => {
    const variablesOrder = ["strength", "dexterity", "constitution"];
    const ranked = { ...character, variablesOrder };
    expect(
      BeyondPaperV48Schema.parse(document(48, ranked)).datasets[0],
    ).toMatchObject(ranked);
    expect(
      BeyondPaperV48Schema.parse(document(48, character)).datasets[0]
        ?.variablesOrder,
    ).toEqual([]);
  });

  it("an unknown uid or one written twice is no error", () => {
    const variablesOrder = ["strength", "gone", "strength"];
    expect(
      BeyondPaperV48Schema.safeParse(
        document(48, { ...character, variablesOrder }),
      ).success,
    ).toBe(true);
  });

  it("v47 → v48 ranks nothing", () => {
    const up = migrate(document(47, character), 48);
    expect(BeyondPaperV48Schema.parse(up).datasets[0]?.variablesOrder).toEqual(
      [],
    );
  });

  it("v48 → v47 drops the order and keeps the dataset", () => {
    const down = migrate(
      document(48, { ...character, variablesOrder: ["strength"] }),
      47,
    );
    expect(BeyondPaperV47Schema.parse(down)).toEqual(
      BeyondPaperV47Schema.parse(document(47, character)),
    );
    expect(JSON.stringify(down)).not.toContain("variablesOrder");
  });
});
