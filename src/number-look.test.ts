import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV40Schema } from "./schemas/bypp.v40.schema";
import { BeyondPaperV41Schema } from "./schemas/bypp.v41.schema";

/**
 * How a number looks in play (v41): Rana's HP red, AC behind a shield, as
 * the preset's « Combat » widgets say, never the numbers themselves.
 */

const document = (
  version: number,
  variables: unknown[],
  widgets: unknown[] = [],
  attributesSets: unknown[] = [],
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
  widgets,
  attributesSets,
});

const number = (uid: string, gameDisplay?: unknown) => ({
  uid,
  name: uid,
  datasetsUids: [],
  type: "number",
  ...(gameDisplay ? { gameDisplay } : {}),
});
const widget = (
  uid: string,
  type: string,
  variableUid: string,
  extra = {},
) => ({
  uid,
  name: uid,
  type,
  variableUid,
  slot: { kind: "strip", weight: 0, visibility: "always" },
  ...extra,
});
const combat = (widgetUids: string[]) => ({
  uid: "combat",
  name: "Combat",
  targets: ["character"],
  lanes: [],
  widgetUids,
});

describe("a number's look (v41)", () => {
  it("v40 → v41 dresses each set's widget with its number's look", () => {
    const v40 = BeyondPaperV40Schema.parse(
      document(
        40,
        [
          number("hp", {
            color: "#d33",
            strip: { kind: "bar", visibility: "always" },
          }),
          number("ac", { color: "#39c", icon: "shield" }),
          number("saves", { color: "#888", pipsIcon: "diamond" }),
        ],
        [
          widget("hp-bar", "bar", "hp"),
          widget("ac-value", "bigNumber", "ac"),
          widget("saves-pips", "pips", "saves"),
        ],
        [combat(["hp-bar", "ac-value", "saves-pips"])],
      ),
    );
    const v41 = BeyondPaperV41Schema.parse(migrate(v40, 41));
    expect(v41.variables.every((v) => !("gameDisplay" in v))).toBe(true);
    expect(v41.widgets).toMatchObject([
      { uid: "hp-bar", barColor: "#d33" },
      { uid: "ac-value", icon: "shield", style: { color: "#39c" } },
      { uid: "saves-pips", icon: "diamond", style: { color: "#888" } },
    ]);
  });

  it("v40 → v41 keeps what a widget says of its own, and Ki points' max", () => {
    const v40 = BeyondPaperV40Schema.parse(
      document(
        40,
        [
          number("hp", { color: "#d33" }),
          {
            uid: "ki",
            name: "Ki",
            datasetsUids: [],
            type: "formula",
            formula: "{level}",
            gameDisplay: { color: "#38a", max: 8 },
          },
        ],
        [
          widget("hp-bar", "bar", "hp", { barColor: "#0a0" }),
          widget("ki-pips", "pips", "ki"),
        ],
        [combat(["hp-bar", "ki-pips"])],
      ),
    );
    const v41 = BeyondPaperV41Schema.parse(migrate(v40, 41));
    expect(v41.widgets).toMatchObject([
      { uid: "hp-bar", barColor: "#0a0" },
      { uid: "ki-pips", max: 8, style: { color: "#38a" } },
    ]);
  });

  it("v40 → v41 leaves a sheet's widget and a spawn ref's states alone", () => {
    const conditions = {
      uid: "conditions",
      name: "Conditions",
      datasetsUids: [],
      type: "entitySpawnRef",
      gameDisplay: { places: { strip: "always" }, audience: "all" },
    };
    const v40 = BeyondPaperV40Schema.parse(
      document(
        40,
        [number("hp", { color: "#d33" }), conditions],
        [widget("hp-sheet", "bar", "hp")],
      ),
    );
    const v41 = BeyondPaperV41Schema.parse(migrate(v40, 41));
    expect(v41.widgets[0]).not.toHaveProperty("barColor");
    expect(v41.variables[1]).toMatchObject({
      gameDisplay: conditions.gameDisplay,
    });
  });

  it("v41 → v40 drops a big number's icon", () => {
    const v41 = BeyondPaperV41Schema.parse(
      document(
        41,
        [number("ac")],
        [widget("ac-value", "bigNumber", "ac", { icon: "shield" })],
      ),
    );
    const v40 = BeyondPaperV40Schema.parse(migrate(v41, 40));
    expect(v40.widgets[0]).not.toHaveProperty("icon");
  });
});
