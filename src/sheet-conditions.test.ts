import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV36Schema } from "./schemas/bypp.v36.schema";
import { BeyondPaperV37Schema } from "./schemas/bypp.v37.schema";

/**
 * v37 carries a sheet's conditions and a number's refresh at each round: the
 * Monk sheet applies only to a character whose Class holds Monk, whose Ki is
 * over 0; the Reaction refills at each round, the Attacks counter empties.
 */

const document = (
  variables: unknown[],
  datasets: unknown[],
  version: number,
) => ({
  version,
  format: "bypp",
  name: "Test Bundle",
  exportedAt: "2026-03-22T12:00:00.000Z",
  bundleVersion: "1.0.0",
  license: "CC-BY",
  licenseVersion: "4.0",
  attribution: { authorName: "Alice" },
  datasets,
  variables,
});

const reaction = {
  uid: "reaction",
  name: "Reaction",
  datasetsUids: [],
  type: "number",
  defaultValue: 1,
  max: 1,
};

const attacks = {
  uid: "attacks",
  name: "Attacks this round",
  datasetsUids: [],
  type: "number",
  defaultValue: 0,
};

const klass = {
  uid: "class",
  name: "Class",
  datasetsUids: [],
  type: "dataTableRef",
  dataTableUid: "classes",
};

const monk = {
  uid: "monk",
  name: "Monk",
  weight: 1,
  targets: ["character"],
  targetTagsGroup: "some",
  targetsSubtypes: [],
};

const onlyIf = [
  { variableUid: "class", values: ["row-monk", "entity-monk"] },
  { variableUid: "stance", values: ["choice-patient"] },
];

const conditioned = { ...monk, onlyIf };

const refreshed = [
  { ...reaction, refresh: "fill" },
  { ...attacks, refresh: "empty" },
  klass,
];

describe("sheet conditions and round refresh (v37)", () => {
  it("parses a dataset's conditions and a number's refresh", () => {
    const parsed = BeyondPaperV37Schema.parse(
      document(refreshed, [conditioned], 37),
    );
    expect(parsed.datasets[0]?.onlyIf).toEqual(onlyIf);
    expect(parsed.variables[0]).toMatchObject({ refresh: "fill" });
    expect(parsed.variables[1]).toMatchObject({ refresh: "empty" });
  });

  it("keeps a value that matches nothing, verbatim", () => {
    const dangling = [{ variableUid: "class", values: ["no-such-row"] }];
    const parsed = BeyondPaperV37Schema.parse(
      document([klass], [{ ...monk, onlyIf: dangling }], 37),
    );
    expect(parsed.datasets[0]?.onlyIf).toEqual(dangling);
  });

  it("keeps a refresh it does not know, as a string", () => {
    const parsed = BeyondPaperV37Schema.parse(
      document([{ ...reaction, refresh: "halve" }], [], 37),
    );
    expect(parsed.variables[0]).toMatchObject({ refresh: "halve" });
  });

  it("refuses a condition with no variable", () => {
    expect(() =>
      BeyondPaperV37Schema.parse(
        document([], [{ ...monk, onlyIf: [{ values: ["row-monk"] }] }], 37),
      ),
    ).toThrow();
  });

  it("upgrades v36 without synthesizing a condition nor a refresh", () => {
    const upgraded = BeyondPaperV37Schema.parse(
      migrate(document([reaction, attacks, klass], [monk], 36), 37),
    );
    expect(upgraded.version).toBe(37);
    expect(upgraded.datasets).toEqual([monk]);
    expect(upgraded.variables).toEqual([reaction, attacks, klass]);
  });

  it("drops conditions and refreshes going back to v36", () => {
    const downgraded = BeyondPaperV36Schema.parse(
      migrate(document(refreshed, [conditioned], 37), 36),
    );
    expect(downgraded.version).toBe(36);
    expect(downgraded.datasets).toEqual([monk]);
    expect(downgraded.variables).toEqual([reaction, attacks, klass]);
  });

  it("round-trips a v36 document through v37 unchanged", () => {
    const v36 = BeyondPaperV36Schema.parse(
      document([reaction, attacks, klass], [monk], 36),
    );
    expect(migrate(migrate(v36, 37), 36)).toEqual(v36);
  });
});
