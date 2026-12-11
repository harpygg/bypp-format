import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV44Schema } from "./schemas/bypp.v44.schema";
import { BeyondPaperV45Schema } from "./schemas/bypp.v45.schema";

/**
 * v45 lets an action branch on what it rolled: the Attack rolls 1d20, then
 * "Hit" on 12 or more with its damage and a "Critical" inside it, otherwise
 * "Miss"; a "Smoke" message always follows.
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

const attack = { key: "atk", label: "Attack", diceFormula: "<p>1d20</p>" };
const result = '<p><span data-variable="system-action-result-atk">$Attack</span></p>';

const zone = {
  roll: attack,
  outcomes: [
    {
      label: { en: "Hit", fr: "Touché" },
      kind: "requirements",
      requirements: [{ left: result, comparator: "ge", right: "<p>12</p>" }],
      zone: {
        roll: { key: "dmg", label: "Damage", diceFormula: "<p>1d8</p>" },
        outcomes: [
          {
            label: { en: "Critical" },
            kind: "requirements",
            requirements: [
              { left: result, comparator: "ge", right: "<p>18</p>", hidden: true },
            ],
            zone: { log: "<p>Critical!</p>" },
          },
        ],
      },
    },
    { label: { en: "Miss" }, kind: "otherwise", zone: { log: "<p>Miss</p>" } },
    { kind: "always", zone: { log: "<p>Smoke</p>" } },
  ],
};

const strike = (withZone: boolean) => ({
  uid: "strike",
  name: "Strike",
  datasetsUids: [],
  type: "roll",
  diceFormula: attack.diceFormula,
  rolls: [attack],
  ...(withZone ? { zone } : {}),
});

const sword = (withZone: boolean) => ({
  uid: "sword",
  type: "item",
  name: "Sword",
  modes: [],
  isArchived: false,
  pagesOrder: [],
  tagsUid: [],
  actions: [
    {
      uid: "swing",
      label: { en: "Swing" },
      diceFormula: attack.diceFormula,
      rolls: [attack],
      ...(withZone ? { zone } : {}),
    },
  ],
});

describe("v45 outcomes", () => {
  it("an action and an entity's own action carry their outcomes, nested", () => {
    const parsed = BeyondPaperV45Schema.parse(
      document([strike(true)], [sword(true)], 45),
    );
    const [variable] = parsed.variables;
    expect(variable?.type === "roll" ? variable.zone : null).toEqual(zone);
    expect(parsed.entities[0]?.actions[0]?.zone).toEqual(zone);
  });

  it("an action without outcomes leaves zone out", () => {
    const [variable] = BeyondPaperV45Schema.parse(
      document([strike(false)], [], 45),
    ).variables;
    expect(variable).not.toHaveProperty("zone");
  });

  it.each([
    ["an unknown kind", { kind: "sometimes", zone: {} }],
    ["an unknown comparator", {
      kind: "requirements",
      requirements: [{ left: result, comparator: "approx", right: "<p>12</p>" }],
      zone: {},
    }],
    ["an outcome without its zone", { kind: "always" }],
  ])("refuses %s", (_, outcome) => {
    expect(
      BeyondPaperV45Schema.safeParse(
        document([{ ...strike(false), zone: { outcomes: [outcome] } }], [], 45),
      ).success,
    ).toBe(false);
  });

  it("v44 → v45 has no outcome", () => {
    const up = migrate(document([strike(false)], [], 44), 45);
    expect(BeyondPaperV45Schema.parse(up).variables[0]).not.toHaveProperty(
      "zone",
    );
  });

  it("v45 → v44 drops the outcomes and keeps the top written flat", () => {
    const down = BeyondPaperV44Schema.parse(
      migrate(document([strike(true)], [sword(true)], 45), 44),
    );
    const [variable] = down.variables;
    expect(variable).not.toHaveProperty("zone");
    expect(variable?.type === "roll" ? variable.rolls : null).toEqual([attack]);
    expect(down.entities[0]?.actions[0]).not.toHaveProperty("zone");
  });
});
