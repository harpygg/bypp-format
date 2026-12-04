import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV41Schema } from "./schemas/bypp.v41.schema";
import { BeyondPaperV42Schema } from "./schemas/bypp.v42.schema";

/**
 * v42 lets an action give options and entities, for good: "Learn" adds
 * Athletics to Rana's skills, "Eat" on the Mushroom she carries gives
 * Poisoned to her Conditions, "Swear loyalty" lists the Order among her
 * allies.
 */

const document = (
  variables: unknown[],
  entities: unknown[],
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
  variables,
  entities,
});

const lists = [
  { kind: "add", variableUid: "skills", options: ["athletics"] },
  { kind: "remove", variableUid: "languages", options: ["elvish"] },
];

const entityLists = [
  { kind: "add", variableUid: "conditions", entityUids: ["poisoned"] },
  { kind: "remove", variableUid: "allies", entityUids: ["order"] },
];

const learn = {
  uid: "learn",
  name: "Learn",
  datasetsUids: [],
  type: "roll",
  updates: [{ variableUid: "xp", formula: "$XP - 10" }],
  lists,
  entityLists,
};

const mushroom = (action: object) => ({
  uid: "mushroom",
  type: "item",
  name: "Mushroom",
  actions: [action],
});

const eat = {
  uid: "eat",
  label: { en: "Eat" },
  rolls: [{ key: "atk", label: "Attack", diceFormula: "1d20" }],
  lists,
  entityLists,
};

describe("action lists (v42)", () => {
  it("parses a roll's lines on lists and on entities", () => {
    const parsed = BeyondPaperV42Schema.parse(document([learn], [], 42));
    expect(parsed.variables[0]).toMatchObject({ lists, entityLists });
  });

  it("parses an entity's own action with the same lines", () => {
    const parsed = BeyondPaperV42Schema.parse(document([], [mushroom(eat)], 42));
    expect(parsed.entities[0]?.actions[0]).toMatchObject({ lists, entityLists });
  });

  it("refuses a line that neither adds nor removes", () => {
    const line = { ...entityLists[0], kind: "choose" };
    expect(() =>
      BeyondPaperV42Schema.parse(
        document([{ ...learn, entityLists: [line] }], [], 42),
      ),
    ).toThrow();
  });

  it("parses an action with neither, as every v41 one", () => {
    const { lists: _l, entityLists: _g, ...plain } = learn;
    const parsed = BeyondPaperV42Schema.parse(document([plain], [], 42));
    expect(parsed.variables[0]).not.toHaveProperty("lists");
  });

  it("migrates up untouched", () => {
    const { lists: _l, entityLists: _g, ...plain } = learn;
    const up = migrate(document([plain], [], 41), 42);
    expect(BeyondPaperV42Schema.parse(up).variables[0]).toMatchObject(plain);
  });

  it("migrates down without the lines, keeping the rest of the action", () => {
    const down = migrate(
      BeyondPaperV42Schema.parse(document([learn], [mushroom(eat)], 42)),
      41,
    );
    const parsed = BeyondPaperV41Schema.parse(down);
    expect(parsed.variables[0]).not.toHaveProperty("lists");
    expect(parsed.variables[0]).not.toHaveProperty("entityLists");
    expect(parsed.variables[0]).toMatchObject({ updates: learn.updates });
    expect(parsed.entities[0]?.actions[0]).not.toHaveProperty("entityLists");
    expect(parsed.entities[0]?.actions[0]).toMatchObject({ rolls: eat.rolls });
  });
});
