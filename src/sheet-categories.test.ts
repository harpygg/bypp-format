import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV37Schema } from "./schemas/bypp.v37.schema";
import { BeyondPaperV38Schema } from "./schemas/bypp.v38.schema";

/**
 * v38 carries a sheet's categories: Character ranks Strength save in
 * « Saving throws », Stealth in « Skills ». Up to v37, a variable's icon was
 * its group, nameless and the same in every dataset.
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

const sheet = (uid: string, name: string) => ({
  uid,
  name,
  weight: 1,
  targets: ["character"],
  targetTagsGroup: "some",
  targetsSubtypes: [],
});

const character = sheet("character", "Character");
const monster = sheet("monster", "Monster");

const number = (uid: string, name: string, datasetsUids: string[]) => ({
  uid,
  name,
  datasetsUids,
  type: "number",
  defaultValue: 0,
});

const saves = { uid: "saves", name: "Saving throws", icon: "shield-halved" };
const skills = { uid: "skills", name: "Skills", icon: "star" };

describe("sheet categories (v38)", () => {
  it("parses a dataset's categories and where a variable is ranked", () => {
    const parsed = BeyondPaperV38Schema.parse(
      document(
        [
          {
            ...number("strength-save", "Strength save", ["character"]),
            categoryByDataset: { character: "saves" },
          },
        ],
        [{ ...character, categories: [saves, skills] }],
        38,
      ),
    );
    expect(parsed.datasets[0]?.categories).toEqual([saves, skills]);
    expect(parsed.variables[0]).toMatchObject({
      categoryByDataset: { character: "saves" },
    });
  });

  it("keeps a rank in a category its dataset does not have, verbatim", () => {
    const parsed = BeyondPaperV38Schema.parse(
      document(
        [
          {
            ...number("level", "Level", ["character"]),
            categoryByDataset: { character: "gone" },
          },
        ],
        [{ ...character, categories: [saves] }],
        38,
      ),
    );
    expect(parsed.variables[0]).toMatchObject({
      categoryByDataset: { character: "gone" },
    });
  });

  it("refuses a category with no name", () => {
    expect(() =>
      BeyondPaperV38Schema.parse(
        document(
          [],
          [{ ...character, categories: [{ uid: "x", icon: "star" }] }],
          38,
        ),
      ),
    ).toThrow();
  });

  it("carries no icon on a variable", () => {
    const parsed = BeyondPaperV38Schema.parse(
      document(
        [{ ...number("level", "Level", ["character"]), icon: "star" }],
        [character],
        38,
      ),
    );
    expect(parsed.variables[0]).not.toHaveProperty("icon");
  });

  it("upgrades v37: each icon a dataset's variables share becomes one of its categories", () => {
    const upgraded = BeyondPaperV38Schema.parse(
      migrate(
        document(
          [
            {
              ...number("strength-save", "Strength save", ["character"]),
              icon: "shield-halved",
            },
            {
              ...number("strength", "Strength", ["character", "monster"]),
              icon: "hand-fist",
            },
            number("level", "Level", ["character"]),
          ],
          [character, monster],
          37,
        ),
        38,
      ),
    );
    expect(upgraded.version).toBe(38);
    expect(upgraded.datasets[0]?.categories).toEqual([
      { uid: "shield-halved", name: "Shield halved", icon: "shield-halved" },
      { uid: "hand-fist", name: "Hand fist", icon: "hand-fist" },
    ]);
    expect(upgraded.datasets[1]?.categories).toEqual([
      { uid: "hand-fist", name: "Hand fist", icon: "hand-fist" },
    ]);
    expect(upgraded.variables[0]).toMatchObject({
      categoryByDataset: { character: "shield-halved" },
    });
    expect(upgraded.variables[1]).toMatchObject({
      categoryByDataset: { character: "hand-fist", monster: "hand-fist" },
    });
    expect(upgraded.variables[2]).not.toHaveProperty("categoryByDataset");
    expect(upgraded.variables.some((v) => "icon" in v)).toBe(false);
  });

  it("upgrades a dataset none of whose variables has an icon unchanged", () => {
    const upgraded = BeyondPaperV38Schema.parse(
      migrate(
        document([number("level", "Level", ["character"])], [character], 37),
        38,
      ),
    );
    expect(upgraded.datasets).toEqual([character]);
  });

  it("downgrades to v37: a variable's icon is its category's, in its first dataset that ranks it", () => {
    const downgraded = BeyondPaperV37Schema.parse(
      migrate(
        document(
          [
            {
              ...number("strength", "Strength", ["monster", "character"]),
              categoryByDataset: { character: "saves" },
            },
            number("level", "Level", ["character"]),
          ],
          [{ ...character, categories: [saves, skills] }, monster],
          38,
        ),
        37,
      ),
    );
    expect(downgraded.version).toBe(37);
    expect(downgraded.datasets).toEqual([character, monster]);
    expect(downgraded.variables[0]).toMatchObject({ icon: "shield-halved" });
    expect(downgraded.variables[0]).not.toHaveProperty("categoryByDataset");
    expect(downgraded.variables[1]).not.toHaveProperty("icon");
  });

  it("round-trips a v37 document through v38 unchanged", () => {
    const v37 = BeyondPaperV37Schema.parse(
      document(
        [
          {
            ...number("strength-save", "Strength save", ["character"]),
            icon: "shield-halved",
          },
          number("level", "Level", ["character"]),
        ],
        [character],
        37,
      ),
    );
    expect(migrate(migrate(v37, 38), 37)).toEqual(v37);
  });
});
