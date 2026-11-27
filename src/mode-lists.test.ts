import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV34Schema } from "./schemas/bypp.v34.schema";
import { BeyondPaperV35Schema } from "./schemas/bypp.v35.schema";

/**
 * v35 carries a mode's lines on list attributes, and what each spawn picked
 * where a mode lets it choose: the Fighter's "Level 1" gives STR and CON
 * saving throws and two skills among eight; Bobby's Fighter took Athletics
 * and Intimidation.
 */

const document = (
  entities: unknown[],
  entitySpawns: unknown[],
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
  entities,
  entitySpawns,
});

const level1 = {
  uid: "level-1",
  label: { en: "Level 1" },
  arrival: "on",
  updates: [{ variableUid: "hp", formula: "$<HP + 10" }],
};

const lists = [
  { kind: "add", variableUid: "saving-throws", options: ["str", "con"] },
  { kind: "remove", variableUid: "languages", options: ["elvish"] },
  {
    kind: "choose",
    key: "fighter-skills",
    variableUid: "skills",
    count: 2,
    options: ["athletics", "intimidation", "perception"],
  },
];

const fighter = (mode: object) => ({
  uid: "fighter",
  type: "ability",
  name: "Fighter",
  modes: [mode],
});

const bobbysFighter = {
  uid: "bobbys-fighter",
  entityUid: "fighter",
  choices: { "fighter-skills": ["athletics", "intimidation"] },
};

describe("mode lists (v35)", () => {
  it("parses a mode's lines on list attributes, each of its kind", () => {
    const parsed = BeyondPaperV35Schema.parse(
      document([fighter({ ...level1, lists })], [], 35),
    );
    expect(parsed.entities[0]?.modes[0]?.lists).toEqual(lists);
  });

  it("parses a choice among all of the attribute's options", () => {
    const among = { ...lists[2], options: [] };
    const parsed = BeyondPaperV35Schema.parse(
      document([fighter({ ...level1, lists: [among] })], [], 35),
    );
    expect(parsed.entities[0]?.modes[0]?.lists).toEqual([among]);
  });

  it("refuses a choice of nothing, and one with no key", () => {
    const { key: _key, ...keyless } = lists[2];
    for (const line of [{ ...lists[2], count: 0 }, keyless]) {
      expect(() =>
        BeyondPaperV35Schema.parse(
          document([fighter({ ...level1, lists: [line] })], [], 35),
        ),
      ).toThrow();
    }
  });

  it("parses a mode with formulas only, as every v34 one", () => {
    const parsed = BeyondPaperV35Schema.parse(
      document([fighter(level1)], [], 35),
    );
    expect(parsed.entities[0]?.modes[0]).not.toHaveProperty("lists");
  });

  it("parses what a spawn picked, by the line's key", () => {
    const parsed = BeyondPaperV35Schema.parse(
      document([fighter({ ...level1, lists })], [bobbysFighter], 35),
    );
    expect(parsed.entitySpawns[0]?.choices).toEqual({
      "fighter-skills": ["athletics", "intimidation"],
    });
  });

  it("upgrades v34 without synthesizing lines nor picks", () => {
    const upgraded = BeyondPaperV35Schema.parse(
      migrate(
        document(
          [fighter(level1)],
          [{ uid: "bobbys-fighter", entityUid: "fighter" }],
          34,
        ),
        35,
      ),
    );
    expect(upgraded.version).toBe(35);
    expect(upgraded.entities[0]?.modes[0]).not.toHaveProperty("lists");
    expect(upgraded.entitySpawns[0]).not.toHaveProperty("choices");
  });

  it("drops lines and picks going back to v34, and keeps the formulas", () => {
    const downgraded = BeyondPaperV34Schema.parse(
      migrate(
        document([fighter({ ...level1, lists })], [bobbysFighter], 35),
        34,
      ),
    );
    expect(downgraded.version).toBe(34);
    expect(downgraded.entities[0]?.modes[0]).toEqual(level1);
    expect(downgraded.entitySpawns[0]).toEqual({
      uid: "bobbys-fighter",
      entityUid: "fighter",
    });
  });
});
