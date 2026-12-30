import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV48Schema } from "./schemas/bypp.v48.schema";
import { BeyondPaperV49Schema } from "./schemas/bypp.v49.schema";

/**
 * v49 filters the rows of a data table on a number: a shop shows the Weapons
 * table, only those whose Price is below 50.
 */

const weapons = {
  uid: "weapons",
  name: { en: "Weapons" },
  columns: [
    { uid: "name", label: { en: "Name" }, type: "text" },
    { uid: "price", label: { en: "Price" }, type: "number" },
    { uid: "magic", label: { en: "Magic" }, type: "boolean" },
  ],
  rows: [{ uid: "dagger", data: { name: "Dagger", price: 2 } }],
};

const below50 = { columnUid: "price", comparator: "lt", value: 50 };

const shop = {
  uid: "shop",
  type: "dataTable",
  name: "The shop",
  headingLevel: 3,
  dataTableUid: "weapons",
  columnUids: ["name", "price"],
  onlyRows: [below50],
};

const document = (chunks: unknown[], version: number) => ({
  version,
  format: "bypp",
  name: "Test Bundle",
  exportedAt: "2026-12-30T12:00:00.000Z",
  bundleVersion: "1.0.0",
  license: "CC-BY",
  licenseVersion: "4.0",
  attribution: { authorName: "Alice" },
  chunks,
  dataTables: [weapons],
});

const isV49 = (chunk: unknown) =>
  BeyondPaperV49Schema.safeParse(document([chunk], 49)).success;

const parseV49 = (chunk: unknown) =>
  BeyondPaperV49Schema.parse(document([chunk], 49)).chunks[0];

const downToV48 = (chunk: unknown) =>
  BeyondPaperV48Schema.parse(migrate(document([chunk], 49), 48)).chunks[0];

describe("v49 filter on a number", () => {
  it.each(["eq", "ne", "lt", "le", "gt", "ge"])("compares with %s", (comparator) => {
    const chunk = { ...shop, onlyRows: [{ ...below50, comparator }] };
    expect(parseV49(chunk)).toEqual(chunk);
  });

  it.each([0, -5, 0.5])("compares to %d", (value) => {
    const chunk = { ...shop, onlyRows: [{ ...below50, value }] };
    expect(parseV49(chunk)).toEqual(chunk);
  });

  it("stands beside the other lines, and beside itself: from 10 to 50", () => {
    const chunk = {
      ...shop,
      onlyRows: [
        { columnUid: "price", comparator: "ge", value: 10 },
        { columnUid: "price", comparator: "le", value: 50 },
        { columnUid: "magic", values: [false] },
        { columnUid: "rarity", values: ["common", "rare"] },
        { columnUid: "gone", values: [] },
      ],
    };
    expect(parseV49(chunk)).toEqual(chunk);
  });

  it.each([
    ["contains", { ...below50, comparator: "contains" }],
    ["an unknown comparator", { ...below50, comparator: "<" }],
    ["no comparator", { columnUid: "price", value: 50 }],
    ["no number", { columnUid: "price", comparator: "lt" }],
    ["null for a number", { ...below50, value: null }],
    ["a number written as a text", { ...below50, value: "50" }],
    ["no column", { comparator: "lt", value: 50 }],
    ["a number among the values", { columnUid: "price", values: [50] }],
    // Read as its values alone, the first would show every row.
    ["values beside a comparison", { ...below50, values: [] }],
    ["values beside a badly written one", { ...below50, value: "5", values: [] }],
    ["values beside a lone comparator", { columnUid: "price", values: [true], comparator: "contains" }],
    ["values beside a lone number", { columnUid: "price", values: [true], value: 5 }],
  ])("refuses %s", (_, line) => {
    expect(isV49({ ...shop, onlyRows: [line] })).toBe(false);
  });
});

describe("v48 ↔ v49", () => {
  it("v48 → v49 leaves every filter as it was", () => {
    const chunk = {
      ...shop,
      onlyRows: [{ columnUid: "magic", values: [true] }],
    };
    expect(
      BeyondPaperV49Schema.parse(migrate(document([chunk], 48), 49)).chunks,
    ).toEqual([chunk]);
  });

  it("v49 → v48 lets no row through rather than all, and keeps the block", () => {
    expect(downToV48(shop)).toEqual({
      ...shop,
      onlyRows: [{ columnUid: "price", values: ["no-row"] }],
    });
  });

  it("v49 → v48 leaves the lines v48 can read", () => {
    const magic = { columnUid: "magic", values: [true] };
    expect(downToV48({ ...shop, onlyRows: [magic, below50] })).toMatchObject({
      onlyRows: [magic, { columnUid: "price", values: ["no-row"] }],
    });
  });

  it("v49 → v48 leaves alone a block without a filter, and the other blocks", () => {
    const { onlyRows: _onlyRows, ...whole } = shop;
    const markdown = { uid: "m", type: "markdown", content: "# Shop" };
    expect(downToV48(whole)).toEqual(whole);
    expect(downToV48(markdown)).toEqual(markdown);
  });
});
