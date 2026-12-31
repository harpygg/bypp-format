import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV49Schema } from "./schemas/bypp.v49.schema";
import { BeyondPaperV50Schema } from "./schemas/bypp.v50.schema";

/**
 * v50: a variable may be left out of what an entity can do and use. The
 * Fighter's "Class level" is there for the formulas, not to be read in play.
 */

const classLevel = {
  uid: "class-level",
  type: "number",
  name: "Class level",
  datasetsUids: ["class"],
};

const hidden = { ...classLevel, isHiddenFromAbilities: true };

/** One of each type, with the least each needs. */
const everyType = [
  { type: "number" },
  { type: "text" },
  { type: "boolean" },
  { type: "choice", options: [] },
  { type: "formula", formula: "1 + 1" },
  { type: "roll", formula: "1d20" },
  { type: "dataTableRef", dataTableUid: "classes" },
  {
    type: "dataTableLookup",
    refVariableUid: "class",
    columnUid: "hit-die",
    defaultValue: "",
  },
  { type: "image" },
  {
    type: "dataTableDirectLookup",
    dataTableUid: "classes",
    rowUid: "fighter",
    columnUid: "hit-die",
  },
  { type: "entityRef" },
  { type: "entityLookup", refVariableUid: "class", variableUid: "hit-die" },
  { type: "entitySpawnRef" },
];

const document = (version: number, variables: unknown[]) => ({
  version,
  format: "bypp",
  name: "Test Bundle",
  exportedAt: "2026-12-31T12:00:00.000Z",
  bundleVersion: "1.0.0",
  license: "CC-BY",
  licenseVersion: "4.0",
  attribution: { authorName: "Alice" },
  variables,
});

const parseV50 = (variable: unknown) =>
  BeyondPaperV50Schema.parse(document(50, [variable])).variables[0];

describe("v50 isHiddenFromAbilities", () => {
  it.each(everyType)("is carried by a $type", (own) => {
    expect(
      parseV50({ ...classLevel, ...own, isHiddenFromAbilities: true }),
    ).toMatchObject({ type: own.type, isHiddenFromAbilities: true });
  });

  it("is absent unless written", () => {
    expect(parseV50(classLevel)).not.toHaveProperty("isHiddenFromAbilities");
    expect(
      parseV50({ ...classLevel, isHiddenFromAbilities: false }),
    ).toMatchObject({ isHiddenFromAbilities: false });
  });

  it("says nothing of the sheet", () => {
    expect(parseV50({ ...hidden, isHiddenFromSheet: false })).toMatchObject({
      isHiddenFromSheet: false,
      isHiddenFromAbilities: true,
    });
  });

  it.each([["a text", "true"], ["a number", 1], ["null", null]])(
    "refuses %s",
    (_, isHiddenFromAbilities) => {
      expect(
        BeyondPaperV50Schema.safeParse(
          document(50, [{ ...classLevel, isHiddenFromAbilities }]),
        ).success,
      ).toBe(false);
    },
  );
});

describe("v49 ↔ v50", () => {
  it("v49 → v50 hides nothing, not even what the sheet hides", () => {
    const variable = { ...classLevel, isHiddenFromSheet: true };
    const up = migrate(document(49, [variable]), 50);
    expect(BeyondPaperV50Schema.parse(up).variables).toEqual(
      BeyondPaperV49Schema.parse(document(49, [variable])).variables,
    );
  });

  it.each(everyType)("v50 → v49 takes it off a $type, and only it", (own) => {
    const variable = { ...classLevel, ...own };
    const down = migrate(
      document(50, [{ ...variable, isHiddenFromAbilities: true }]),
      49,
    );
    expect(JSON.stringify(down)).not.toContain("isHiddenFromAbilities");
    expect(BeyondPaperV49Schema.parse(down)).toEqual(
      BeyondPaperV49Schema.parse(document(49, [variable])),
    );
  });
});
