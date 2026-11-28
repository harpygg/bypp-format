import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV35Schema } from "./schemas/bypp.v35.schema";
import { BeyondPaperV36Schema } from "./schemas/bypp.v36.schema";

/**
 * v36 carries what shows in play: Rana's HP as a red bar under her square and
 * over her token, its value on her portrait's band; her Conditions as states;
 * her HP widget both on her sheet and in the top lane, and her Rage counter in
 * the middle lane only.
 */

const document = (
  variables: unknown[],
  widgets: unknown[],
  sheets: unknown[],
  version: number,
  datasets: unknown[] = [],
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
  widgets,
  sheets,
});

const hpDisplay = {
  color: "#d33",
  icon: "heart",
  audience: "all",
  strip: { kind: "bar", visibility: "always" },
  token: { kind: "bar", visibility: "hover" },
  portrait: { kind: "value", place: "main" },
};

const hp = {
  uid: "hp",
  name: "HP",
  datasetsUids: [],
  type: "number",
  defaultValue: 10,
};

const conditionsDisplay = {
  places: { strip: "always", token: "hover", portrait: true },
  audience: "gm",
};

const conditions = {
  uid: "conditions",
  name: "Conditions",
  datasetsUids: [],
  type: "entitySpawnRef",
};

const hpBar = {
  uid: "hp-bar",
  name: "HP bar",
  type: "bar",
  variableUid: "hp",
  position: { left: 10, top: 20 },
};

const hpLane = {
  uid: "hp-lane",
  name: "HP",
  type: "bar",
  variableUid: "hp",
  lane: { index: 0, weight: 1, audience: "controller" },
};

const rage = {
  uid: "rage",
  name: "Rage",
  type: "bigNumber",
  variableUid: "hp",
  lane: { index: 1, weight: 0.5 },
};

const sheet = { uid: "sheet", widgetUids: ["hp-bar"] };

const dataset = {
  uid: "character",
  name: "Character",
  weight: 0,
  targets: ["character"],
  targetTagsGroup: "some",
  targetsSubtypes: [],
};

const inPlay = { ...dataset, laneWidgetUids: ["hp-lane", "rage"] };

const displayed = [
  { ...hp, gameDisplay: hpDisplay },
  { ...conditions, gameDisplay: conditionsDisplay },
];

describe("game display (v36)", () => {
  it("parses a number's and a spawn ref's game display", () => {
    const parsed = BeyondPaperV36Schema.parse(document(displayed, [], [], 36));
    expect(parsed.variables[0]).toMatchObject({ gameDisplay: hpDisplay });
    expect(parsed.variables[1]).toMatchObject({
      gameDisplay: conditionsDisplay,
    });
  });

  it("keeps a hint it does not know, as a string", () => {
    const parsed = BeyondPaperV36Schema.parse(
      document(
        [
          {
            ...hp,
            gameDisplay: {
              color: "#d33",
              strip: { kind: "ring", visibility: "pinned" },
            },
          },
        ],
        [],
        [],
        36,
      ),
    );
    expect(parsed.variables[0]).toMatchObject({
      gameDisplay: { strip: { kind: "ring", visibility: "pinned" } },
    });
  });

  it("parses a formula's game display with its maximum", () => {
    const ki = {
      ...hp,
      uid: "ki",
      type: "formula",
      formula: "2 + 3",
      gameDisplay: { ...hpDisplay, maxVariable: "ki-max" },
    };
    const parsed = BeyondPaperV36Schema.parse(document([ki], [], [], 36));
    expect(parsed.variables[0]).toMatchObject({
      gameDisplay: { maxVariable: "ki-max" },
    });
  });

  it("refuses a number's game display with no color", () => {
    const { color: _color, ...colorless } = hpDisplay;
    expect(() =>
      BeyondPaperV36Schema.parse(
        document([{ ...hp, gameDisplay: colorless }], [], [], 36),
      ),
    ).toThrow();
  });

  it("parses a dataset's lane widgets, apart from its sheet's", () => {
    const parsed = BeyondPaperV36Schema.parse(
      document([hp], [hpBar, hpLane, rage], [sheet], 36, [inPlay]),
    );
    expect(parsed.datasets[0]?.laneWidgetUids).toEqual(["hp-lane", "rage"]);
    expect(parsed.widgets.map((widget) => widget.lane)).toEqual([
      undefined,
      { index: 0, weight: 1, audience: "controller" },
      { index: 1, weight: 0.5 },
    ]);
  });

  it("parses a dataset with lane widgets and no sheet", () => {
    const parsed = BeyondPaperV36Schema.parse(
      document([hp], [hpLane, rage], [], 36, [inPlay]),
    );
    expect(parsed.sheets).toEqual([]);
    expect(parsed.datasets[0]?.laneWidgetUids).toEqual(["hp-lane", "rage"]);
  });

  it("refuses a lane with no weight", () => {
    expect(() =>
      BeyondPaperV36Schema.parse(
        document([hp], [{ ...rage, lane: { index: 1 } }], [], 36),
      ),
    ).toThrow();
  });

  it("upgrades v35 without synthesizing a lane nor a game display", () => {
    const upgraded = BeyondPaperV36Schema.parse(
      migrate(document([hp, conditions], [hpBar], [sheet], 35, [dataset]), 36),
    );
    expect(upgraded.version).toBe(36);
    expect(upgraded.datasets[0]).not.toHaveProperty("laneWidgetUids");
    expect(upgraded.widgets[0]).not.toHaveProperty("lane");
    for (const variable of upgraded.variables) {
      expect(variable).not.toHaveProperty("gameDisplay");
    }
  });

  it("drops lane widgets, laneWidgetUids and game displays going back to v35", () => {
    const downgraded = BeyondPaperV35Schema.parse(
      migrate(
        document(displayed, [hpBar, hpLane, rage], [sheet], 36, [inPlay]),
        35,
      ),
    );
    expect(downgraded.version).toBe(35);
    expect(downgraded.widgets).toEqual([hpBar]);
    expect(downgraded.sheets[0]?.widgetUids).toEqual(["hp-bar"]);
    expect(downgraded.datasets).toEqual([dataset]);
    expect(downgraded.variables).toEqual([hp, conditions]);
  });
});
