import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV45Schema } from "./schemas/bypp.v45.schema";
import { BeyondPaperV46Schema } from "./schemas/bypp.v46.schema";

/**
 * v46 shows a data table in a page: "Exotic languages" shows the Languages
 * table, three of its columns, only the rows whose Exotic is Yes.
 */

const languages = {
  uid: "languages",
  name: { fr: "Langues", en: "Languages" },
  columns: [
    { uid: "name", label: { en: "Name" }, type: "text" },
    { uid: "speakers", label: { en: "Speakers" }, type: "text" },
    { uid: "script", label: { en: "Script" }, type: "text" },
    { uid: "exotic", label: { en: "Exotic" }, type: "boolean" },
  ],
  rows: [{ uid: "abyssal", data: { name: "Abyssal", exotic: true } }],
};

const exotic = {
  uid: "exotic-languages",
  type: "dataTable",
  name: "Exotic languages",
  headingLevel: 3,
  dataTableUid: "languages",
  columnUids: ["name", "speakers", "script"],
  onlyRows: [{ columnUid: "exotic", values: [true] }],
};

const document = (
  chunks: unknown[],
  version: number,
  dataTables: unknown[] = [languages],
) => ({
  version,
  format: "bypp",
  name: "Test Bundle",
  exportedAt: "2026-03-22T12:00:00.000Z",
  bundleVersion: "1.0.0",
  license: "CC-BY",
  licenseVersion: "4.0",
  attribution: { authorName: "Alice" },
  chunks,
  dataTables,
});

const parseV46 = (chunk: unknown) =>
  BeyondPaperV46Schema.parse(document([chunk], 46)).chunks[0];

const downToV45 = (chunk: unknown, dataTables?: unknown[]) =>
  BeyondPaperV45Schema.parse(migrate(document([chunk], 46, dataTables), 45))
    .chunks[0];

describe("v46 data table block", () => {
  it("carries its table, its columns and its filter", () => {
    expect(parseV46(exotic)).toEqual(exotic);
  });

  it("shows the whole table with neither columns nor filter", () => {
    const whole = { uid: "all", type: "dataTable", dataTableUid: "languages" };
    expect(parseV46(whole)).toEqual(whole);
  });

  it("filters on a yes/no, on options and on rows of another table", () => {
    const filtered = {
      ...exotic,
      onlyRows: [
        { columnUid: "exotic", values: [false] },
        { columnUid: "rarity", values: ["rare", "unique"] },
        { columnUid: "origin", values: ["row-abyss"] },
        { columnUid: "gone", values: [] },
      ],
    };
    expect(parseV46(filtered)).toEqual(filtered);
  });

  it.each([
    ["a block without its table", { uid: "a", type: "dataTable" }],
    [
      "a filter on a number",
      { ...exotic, onlyRows: [{ columnUid: "level", values: [3] }] },
    ],
    [
      "a line of filter without its column",
      { ...exotic, onlyRows: [{ values: [true] }] },
    ],
  ])("refuses %s", (_, chunk) => {
    expect(BeyondPaperV46Schema.safeParse(document([chunk], 46)).success).toBe(
      false,
    );
  });

  it("v45 → v46 leaves every block as it was", () => {
    const markdown = { uid: "m", type: "markdown", content: "# Languages" };
    expect(
      BeyondPaperV46Schema.parse(migrate(document([markdown], 45), 46)).chunks,
    ).toEqual([markdown]);
  });

  it("v46 → v45 names the table in a markdown block, under its own name", () => {
    expect(downToV45(exotic)).toEqual({
      uid: "exotic-languages",
      type: "markdown",
      name: "Exotic languages",
      headingLevel: 3,
      content: "Languages",
    });
  });

  it("v46 → v45 names a table that has no English name", () => {
    expect(
      downToV45(exotic, [{ ...languages, name: { fr: "Langues" } }]),
    ).toMatchObject({ content: "Langues" });
  });

  it("v46 → v45 keeps the block of a table the document does not carry", () => {
    expect(downToV45(exotic, [])).toMatchObject({
      uid: "exotic-languages",
      type: "markdown",
      content: "",
    });
  });
});
